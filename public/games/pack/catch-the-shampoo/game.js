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
'Loading':'Loading...','LogoLine1':'Some\x20text\x20here','LogoLine2':'','LogoLine3':'none','TapToStart':'TAP\x20TO\x20START'
},'Game':{
'title':'Catch\x20The\x20Shampoo','pause':'','setting':'','starttutor':'Learn\x20how\x20to\x20play?','yes':'YES','no':'NO','on':'','off':'','gameover':'','score':'Score','highscore':'High\x20Score','tutorTitle':'HOW\x20TO\x20PLAY','tutor1':'Tap\x20and\x20drag\x20the\x20head\x20sideways','instruction':[{
'text':'To\x20earn\x20points,\x20catch\x20as\x20many\x20shampoo\x20bottles\x20from\x20the\x20above\x20list.','fill':'black'
},{
'text':'Don\x27t\x20catch\x20the\x20wrong\x20shampoo!','fill':'black'
}],'endtutor':'BEGIN'
}
},fontReady=!0x1,fonts={
'font1':'asap','font2':'holiday','font3':'lobster','font4':'coolvetica'
},_t=function(_0x4a5b3c){
for(var _0x465c83=_0x4a5b3c,_0x4c84ba=0x1;
_0x4c84ba<arguments['length'];
_0x4c84ba++)for(var _0xe7dd01=!0x1;
!_0xe7dd01;
){
var _0x1cceb5=_0x465c83['replace']('%'+_0x4c84ba,arguments[_0x4c84ba]);
_0x1cceb5!=_0x465c83?_0x465c83=_0x1cceb5:_0xe7dd01=!0x0;

}return _0x465c83;

},curState=function(){
return ig['game']['controller'];

},csound={
'sfxPlay':function(_0x167477){
try{
return ig['soundHandler']['sfxPlayer']['play'](_0x167477);

}catch(_0x50b827){

}
},'sfxStop':function(_0x5484c5){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x5484c5]['stop']();

},'sfxIsPlaying':function(_0x2bcc75){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x2bcc75]['playing']();

},'sfxVol':function(_0x46bc77,_0x2a026d){
ig['soundHandler']['sfxPlayer']['soundList'][_0x46bc77]['volume'](_0x2a026d);

}
},stringToFunction=function(_0x3fcba0){
_0x3fcba0=_0x3fcba0['split']('.');
for(var _0x3984c7=window||this,_0x5dbefe=0x0,_0x3fbd90=_0x3fcba0['length'];
_0x5dbefe<_0x3fbd90;
_0x5dbefe++)_0x3984c7=_0x3984c7[_0x3fcba0[_0x5dbefe]];
if('function'!==typeof _0x3984c7)throw Error('function\x20not\x20found');
return _0x3984c7;

},jsonCache={

},imgCache={

},imageCache={

},passSplash=!0x1,LZString=function(){
function _0x1889d9(_0x3b7785,_0x2337c4){
if(!_0xfbce6b[_0x3b7785]){
_0xfbce6b[_0x3b7785]={

};
for(var _0x2a6978=0x0;
_0x2a6978<_0x3b7785['length'];
_0x2a6978++)_0xfbce6b[_0x3b7785][_0x3b7785['charAt'](_0x2a6978)]=_0x2a6978;

}return _0xfbce6b[_0x3b7785][_0x2337c4];

}var _0x588fc5=String['fromCharCode'],_0xfbce6b={

},_0x5d1903={
'compressToBase64':function(_0x3a7913){
if(null==_0x3a7913)return'';
_0x3a7913=_0x5d1903['_compress'](_0x3a7913,0x6,function(_0x1fb6c7){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='['charAt'](_0x1fb6c7);

});
switch(_0x3a7913['length']%0x4){
default:case 0x0:return _0x3a7913;
case 0x1:return _0x3a7913+'===';
case 0x2:return _0x3a7913+'==';
case 0x3:return _0x3a7913+'=';

}
},'decompressFromBase64':function(_0x5ca4f1){
return null==_0x5ca4f1?'':''==_0x5ca4f1?null:_0x5d1903['_decompress'](_0x5ca4f1['length'],0x20,function(_0x82bc67){
return _0x1889d9('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=',_0x5ca4f1['charAt'](_0x82bc67));

});

},'compressToUTF16':function(_0x3295bf){
return null==_0x3295bf?'':_0x5d1903['_compress'](_0x3295bf,0xf,function(_0x4c1415){
return _0x588fc5(_0x4c1415+0x20);

})+'\x20';

},'decompressFromUTF16':function(_0x21fe31){
return null==_0x21fe31?'':''==_0x21fe31?null:_0x5d1903['_decompress'](_0x21fe31['length'],0x4000,function(_0x4a67e4){
return _0x21fe31['charCodeAt'](_0x4a67e4)-0x20;

});

},'compressToUint8Array':function(_0x10b844){
_0x10b844=_0x5d1903['compress'](_0x10b844);
for(var _0x31a3b0=new Uint8Array(0x2*_0x10b844['length']),_0x213735=0x0,_0x3c8279=_0x10b844['length'];
_0x3c8279>_0x213735;
_0x213735++){
var _0x14b17b=_0x10b844['charCodeAt'](_0x213735);
_0x31a3b0[0x2*_0x213735]=_0x14b17b>>>0x8;
_0x31a3b0[0x2*_0x213735+0x1]=_0x14b17b%0x100;

}return _0x31a3b0;

},'decompressFromUint8Array':function(_0x4ccd27){
if(null===_0x4ccd27||void 0x0===_0x4ccd27)return _0x5d1903['decompress'](_0x4ccd27);
for(var _0x39eae7=Array(_0x4ccd27['length']/0x2),_0x5d0308=0x0,_0x350633=_0x39eae7['length'];
_0x350633>_0x5d0308;
_0x5d0308++)_0x39eae7[_0x5d0308]=0x100*_0x4ccd27[0x2*_0x5d0308]+_0x4ccd27[0x2*_0x5d0308+0x1];
var _0x4574f5=[];
return _0x39eae7['forEach'](function(_0x174831){
_0x4574f5['push'](_0x588fc5(_0x174831));

}),_0x5d1903['decompress'](_0x4574f5['join'](''));

},'compressToEncodedURIComponent':function(_0x35131f){
return null==_0x35131f?'':_0x5d1903['_compress'](_0x35131f,0x6,function(_0x4ba55e){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$'['charAt'](_0x4ba55e);

});

},'decompressFromEncodedURIComponent':function(_0x598547){
return null==_0x598547?'':''==_0x598547?null:(_0x598547=_0x598547['replace'](/ /g,'+'),_0x5d1903['_decompress'](_0x598547['length'],0x20,function(_0x5cc0cf){
return _0x1889d9('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$',_0x598547['charAt'](_0x5cc0cf));

}));

},'compress':function(_0x4fc62c){
return _0x5d1903['_compress'](_0x4fc62c,0x10,function(_0x7fd6c2){
return _0x588fc5(_0x7fd6c2);

});

},'_compress':function(_0x57fdc1,_0x4a0164,_0x2e5224){
if(null==_0x57fdc1)return'';
var _0x282722,_0x20653e,_0x4a3e3c,_0x3f13d2={

},_0x33a9e6={

},_0x9f4b37='',_0x3c3594='',_0x4e4682='',_0x14cd44=0x2,_0x4b7ad2=0x3,_0x2d0d05=0x2,_0x2dd505=[],_0x1f6ef4=0x0,_0x461a21=0x0;
for(_0x4a3e3c=0x0;
_0x4a3e3c<_0x57fdc1['length'];
_0x4a3e3c+=0x1)if(_0x9f4b37=_0x57fdc1['charAt'](_0x4a3e3c),Object['prototype']['hasOwnProperty']['call'](_0x3f13d2,_0x9f4b37)||(_0x3f13d2[_0x9f4b37]=_0x4b7ad2++,_0x33a9e6[_0x9f4b37]=!0x0),_0x3c3594=_0x4e4682+_0x9f4b37,Object['prototype']['hasOwnProperty']['call'](_0x3f13d2,_0x3c3594))_0x4e4682=_0x3c3594;
else{
if(Object['prototype']['hasOwnProperty']['call'](_0x33a9e6,_0x4e4682)){
if(0x100>_0x4e4682['charCodeAt'](0x0)){
for(_0x282722=0x0;
_0x2d0d05>_0x282722;
_0x282722++)_0x1f6ef4<<=0x1,_0x461a21==_0x4a0164-0x1?(_0x461a21=0x0,_0x2dd505['push'](_0x2e5224(_0x1f6ef4)),_0x1f6ef4=0x0):_0x461a21++;
_0x20653e=_0x4e4682['charCodeAt'](0x0);
for(_0x282722=0x0;
0x8>_0x282722;
_0x282722++)_0x1f6ef4=_0x1f6ef4<<0x1|0x1&_0x20653e,_0x461a21==_0x4a0164-0x1?(_0x461a21=0x0,_0x2dd505['push'](_0x2e5224(_0x1f6ef4)),_0x1f6ef4=0x0):_0x461a21++,_0x20653e>>=0x1;

}else{
_0x20653e=0x1;
for(_0x282722=0x0;
_0x2d0d05>_0x282722;
_0x282722++)_0x1f6ef4=_0x1f6ef4<<0x1|_0x20653e,_0x461a21==_0x4a0164-0x1?(_0x461a21=0x0,_0x2dd505['push'](_0x2e5224(_0x1f6ef4)),_0x1f6ef4=0x0):_0x461a21++,_0x20653e=0x0;
_0x20653e=_0x4e4682['charCodeAt'](0x0);
for(_0x282722=0x0;
0x10>_0x282722;
_0x282722++)_0x1f6ef4=_0x1f6ef4<<0x1|0x1&_0x20653e,_0x461a21==_0x4a0164-0x1?(_0x461a21=0x0,_0x2dd505['push'](_0x2e5224(_0x1f6ef4)),_0x1f6ef4=0x0):_0x461a21++,_0x20653e>>=0x1;

}_0x14cd44--;
0x0==_0x14cd44&&(_0x14cd44=Math['pow'](0x2,_0x2d0d05),_0x2d0d05++);
delete _0x33a9e6[_0x4e4682];

}else{
_0x20653e=_0x3f13d2[_0x4e4682];
for(_0x282722=0x0;
_0x2d0d05>_0x282722;
_0x282722++)_0x1f6ef4=_0x1f6ef4<<0x1|0x1&_0x20653e,_0x461a21==_0x4a0164-0x1?(_0x461a21=0x0,_0x2dd505['push'](_0x2e5224(_0x1f6ef4)),_0x1f6ef4=0x0):_0x461a21++,_0x20653e>>=0x1;

}_0x14cd44--;
0x0==_0x14cd44&&(_0x14cd44=Math['pow'](0x2,_0x2d0d05),_0x2d0d05++);
_0x3f13d2[_0x3c3594]=_0x4b7ad2++;
_0x4e4682=String(_0x9f4b37);

}if(''!==_0x4e4682){
if(Object['prototype']['hasOwnProperty']['call'](_0x33a9e6,_0x4e4682)){
if(0x100>_0x4e4682['charCodeAt'](0x0)){
for(_0x282722=0x0;
_0x2d0d05>_0x282722;
_0x282722++)_0x1f6ef4<<=0x1,_0x461a21==_0x4a0164-0x1?(_0x461a21=0x0,_0x2dd505['push'](_0x2e5224(_0x1f6ef4)),_0x1f6ef4=0x0):_0x461a21++;
_0x20653e=_0x4e4682['charCodeAt'](0x0);
for(_0x282722=0x0;
0x8>_0x282722;
_0x282722++)_0x1f6ef4=_0x1f6ef4<<0x1|0x1&_0x20653e,_0x461a21==_0x4a0164-0x1?(_0x461a21=0x0,_0x2dd505['push'](_0x2e5224(_0x1f6ef4)),_0x1f6ef4=0x0):_0x461a21++,_0x20653e>>=0x1;

}else{
_0x20653e=0x1;
for(_0x282722=0x0;
_0x2d0d05>_0x282722;
_0x282722++)_0x1f6ef4=_0x1f6ef4<<0x1|_0x20653e,_0x461a21==_0x4a0164-0x1?(_0x461a21=0x0,_0x2dd505['push'](_0x2e5224(_0x1f6ef4)),_0x1f6ef4=0x0):_0x461a21++,_0x20653e=0x0;
_0x20653e=_0x4e4682['charCodeAt'](0x0);
for(_0x282722=0x0;
0x10>_0x282722;
_0x282722++)_0x1f6ef4=_0x1f6ef4<<0x1|0x1&_0x20653e,_0x461a21==_0x4a0164-0x1?(_0x461a21=0x0,_0x2dd505['push'](_0x2e5224(_0x1f6ef4)),_0x1f6ef4=0x0):_0x461a21++,_0x20653e>>=0x1;

}_0x14cd44--;
0x0==_0x14cd44&&(_0x14cd44=Math['pow'](0x2,_0x2d0d05),_0x2d0d05++);
delete _0x33a9e6[_0x4e4682];

}else{
_0x20653e=_0x3f13d2[_0x4e4682];
for(_0x282722=0x0;
_0x2d0d05>_0x282722;
_0x282722++)_0x1f6ef4=_0x1f6ef4<<0x1|0x1&_0x20653e,_0x461a21==_0x4a0164-0x1?(_0x461a21=0x0,_0x2dd505['push'](_0x2e5224(_0x1f6ef4)),_0x1f6ef4=0x0):_0x461a21++,_0x20653e>>=0x1;

}_0x14cd44--;
0x0==_0x14cd44&&(Math['pow'](0x2,_0x2d0d05),_0x2d0d05++);

}_0x20653e=0x2;
for(_0x282722=0x0;
_0x2d0d05>_0x282722;
_0x282722++)_0x1f6ef4=_0x1f6ef4<<0x1|0x1&_0x20653e,_0x461a21==_0x4a0164-0x1?(_0x461a21=0x0,_0x2dd505['push'](_0x2e5224(_0x1f6ef4)),_0x1f6ef4=0x0):_0x461a21++,_0x20653e>>=0x1;
for(;
){
if(_0x1f6ef4<<=0x1,_0x461a21==_0x4a0164-0x1){
_0x2dd505['push'](_0x2e5224(_0x1f6ef4));
break;

}_0x461a21++;

}return _0x2dd505['join']('');

},'decompress':function(_0x2b33bc){
return null==_0x2b33bc?'':''==_0x2b33bc?null:_0x5d1903['_decompress'](_0x2b33bc['length'],0x8000,function(_0x356a2b){
return _0x2b33bc['charCodeAt'](_0x356a2b);

});

},'_decompress':function(_0x1d0c8c,_0x436188,_0x539c81){
var _0x17f8bc,_0x334374,_0x177e8a,_0x183fa3,_0x2e40d6,_0x342619,_0x3ff107=[],_0x2800dc=0x4,_0x5aed08=0x4,_0xf29fb2=0x3;
_0x334374='';
var _0x282ff0=[],_0x577290=_0x539c81(0x0),_0x981968=_0x436188,_0x2acc7d=0x1;
for(_0x17f8bc=0x0;
0x3>_0x17f8bc;
_0x17f8bc+=0x1)_0x3ff107[_0x17f8bc]=_0x17f8bc;
_0x334374=0x0;
_0x183fa3=Math['pow'](0x2,0x2);
for(_0x2e40d6=0x1;
_0x2e40d6!=_0x183fa3;
)_0x177e8a=_0x577290&_0x981968,_0x981968>>=0x1,0x0==_0x981968&&(_0x981968=_0x436188,_0x577290=_0x539c81(_0x2acc7d++)),_0x334374|=(0x0<_0x177e8a?0x1:0x0)*_0x2e40d6,_0x2e40d6<<=0x1;
switch(_0x334374){
case 0x0:_0x334374=0x0;
_0x183fa3=Math['pow'](0x2,0x8);
for(_0x2e40d6=0x1;
_0x2e40d6!=_0x183fa3;
)_0x177e8a=_0x577290&_0x981968,_0x981968>>=0x1,0x0==_0x981968&&(_0x981968=_0x436188,_0x577290=_0x539c81(_0x2acc7d++)),_0x334374|=(0x0<_0x177e8a?0x1:0x0)*_0x2e40d6,_0x2e40d6<<=0x1;
_0x342619=_0x588fc5(_0x334374);
break;
case 0x1:_0x334374=0x0;
_0x183fa3=Math['pow'](0x2,0x10);
for(_0x2e40d6=0x1;
_0x2e40d6!=_0x183fa3;
)_0x177e8a=_0x577290&_0x981968,_0x981968>>=0x1,0x0==_0x981968&&(_0x981968=_0x436188,_0x577290=_0x539c81(_0x2acc7d++)),_0x334374|=(0x0<_0x177e8a?0x1:0x0)*_0x2e40d6,_0x2e40d6<<=0x1;
_0x342619=_0x588fc5(_0x334374);
break;
case 0x2:return'';

}_0x17f8bc=_0x3ff107[0x3]=_0x342619;
for(_0x282ff0['push'](_0x342619);
){
if(_0x2acc7d>_0x1d0c8c)return'';
_0x334374=0x0;
_0x183fa3=Math['pow'](0x2,_0xf29fb2);
for(_0x2e40d6=0x1;
_0x2e40d6!=_0x183fa3;
)_0x177e8a=_0x577290&_0x981968,_0x981968>>=0x1,0x0==_0x981968&&(_0x981968=_0x436188,_0x577290=_0x539c81(_0x2acc7d++)),_0x334374|=(0x0<_0x177e8a?0x1:0x0)*_0x2e40d6,_0x2e40d6<<=0x1;
switch(_0x342619=_0x334374){
case 0x0:_0x334374=0x0;
_0x183fa3=Math['pow'](0x2,0x8);
for(_0x2e40d6=0x1;
_0x2e40d6!=_0x183fa3;
)_0x177e8a=_0x577290&_0x981968,_0x981968>>=0x1,0x0==_0x981968&&(_0x981968=_0x436188,_0x577290=_0x539c81(_0x2acc7d++)),_0x334374|=(0x0<_0x177e8a?0x1:0x0)*_0x2e40d6,_0x2e40d6<<=0x1;
_0x3ff107[_0x5aed08++]=_0x588fc5(_0x334374);
_0x342619=_0x5aed08-0x1;
_0x2800dc--;
break;
case 0x1:_0x334374=0x0;
_0x183fa3=Math['pow'](0x2,0x10);
for(_0x2e40d6=0x1;
_0x2e40d6!=_0x183fa3;
)_0x177e8a=_0x577290&_0x981968,_0x981968>>=0x1,0x0==_0x981968&&(_0x981968=_0x436188,_0x577290=_0x539c81(_0x2acc7d++)),_0x334374|=(0x0<_0x177e8a?0x1:0x0)*_0x2e40d6,_0x2e40d6<<=0x1;
_0x3ff107[_0x5aed08++]=_0x588fc5(_0x334374);
_0x342619=_0x5aed08-0x1;
_0x2800dc--;
break;
case 0x2:return _0x282ff0['join']('');

}if(0x0==_0x2800dc&&(_0x2800dc=Math['pow'](0x2,_0xf29fb2),_0xf29fb2++),_0x3ff107[_0x342619])_0x334374=_0x3ff107[_0x342619];
else{
if(_0x342619!==_0x5aed08)return null;
_0x334374=_0x17f8bc+_0x17f8bc['charAt'](0x0);

}_0x282ff0['push'](_0x334374);
_0x3ff107[_0x5aed08++]=_0x17f8bc+_0x334374['charAt'](0x0);
_0x2800dc--;
_0x17f8bc=_0x334374;
0x0==_0x2800dc&&(_0x2800dc=Math['pow'](0x2,_0xf29fb2),_0xf29fb2++);

}
}
};
return _0x5d1903;

}();
'function'==typeof define&&define['amd']?define(function(){
return LZString;

}):'undefined'!=typeof module&&null!=module&&(module['exports']=LZString);
var FontDetect=function(){
function _0x282717(){
if(!_0x3fe180){
_0x3fe180=!0x0;
var _0x7a13e2=document['body'],_0xced615=document['body']['firstChild'],_0x5caf08=document['createElement']('div');
_0x5caf08['id']='fontdetectHelper';
_0x18258a=document['createElement']('span');
_0x18258a['innerText']='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
_0x5caf08['appendChild'](_0x18258a);
_0x7a13e2['insertBefore'](_0x5caf08,_0xced615);
_0x5caf08['style']['position']='absolute';
_0x5caf08['style']['visibility']='hidden';
_0x5caf08['style']['top']='-200px';
_0x5caf08['style']['left']='-100000px';
_0x5caf08['style']['width']='100000px';
_0x5caf08['style']['height']='200px';
_0x5caf08['style']['fontSize']='100px';

}
}var _0x3fe180=!0x1,_0x11b85f=['serif','sans-serif','monospace','cursive','fantasy'],_0x18258a=null;
return{
'onFontLoaded':function(_0x2c8b64,_0x179b48,_0x1b57f4,_0x17f64b){
if(_0x2c8b64){
var _0x2e45af=_0x17f64b&&_0x17f64b['msInterval']?_0x17f64b['msInterval']:0x64,_0x54f2ca=_0x17f64b&&_0x17f64b['msTimeout']?_0x17f64b['msTimeout']:0x7d0;
if(_0x179b48||_0x1b57f4){
if(_0x3fe180||_0x282717(),this['isFontLoaded'](_0x2c8b64))return void(_0x179b48&&_0x179b48(_0x2c8b64));
var _0x1def7a=this,_0x4642b7=new Date()['getTime'](),_0x485b69=setInterval(function(){
if(_0x1def7a['isFontLoaded'](_0x2c8b64))return clearInterval(_0x485b69),void _0x179b48(_0x2c8b64);
new Date()['getTime']()-_0x4642b7>_0x54f2ca&&(clearInterval(_0x485b69),_0x1b57f4&&_0x1b57f4(_0x2c8b64));

},_0x2e45af);

}
}
},'isFontLoaded':function(_0x1bba91){
var _0x5ec5d6=0x0,_0x27d458=0x0;
_0x3fe180||_0x282717();
for(var _0x2bb0dc=0x0;
_0x2bb0dc<_0x11b85f['length'];
++_0x2bb0dc){
if(_0x18258a['style']['fontFamily']='\x22'+_0x1bba91+'\x22,'+_0x11b85f[_0x2bb0dc],_0x5ec5d6=_0x18258a['offsetWidth'],0x0<_0x2bb0dc&&_0x5ec5d6!=_0x27d458)return!0x1;
_0x27d458=_0x5ec5d6;

}return!0x0;

},'whichFont':function(_0xec3474){
_0xec3474=(_0xec3474 instanceof Element?window['getComputedStyle'](_0xec3474)['getPropertyValue']('font-family'):window['jQuery']?$(_0xec3474)['css']('font-family'):'')['split'](',');
for(var _0x2fe61d=_0xec3474['shift']();
_0x2fe61d;
){
for(var _0x2fe61d=_0x2fe61d['replace'](/^\s*['"]?\s*([^'"]*)\s*['"]?\s*$/,'$1'),_0x3925d2=0x0;
_0x3925d2<_0x11b85f['length'];
_0x3925d2++)if(_0x2fe61d==_0x11b85f[_0x3925d2])return _0x2fe61d;
if(this['isFontLoaded'](_0x2fe61d))return _0x2fe61d;
_0x2fe61d=_0xec3474['shift']();

}return null;

}
};

}();
var _SPRITESHEET={
'ingame':{
'frames':[{
'frame':{
'y':0x588,'x':0x0,'w':0x19a,'h':0x19a
},'rotated':!0x1,'filename':'ingame/game/basket','trimmed':!0x1,'sourceSize':{
'h':0x19a,'w':0x19a
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x19a,'h':0x19a
}
},{
'frame':{
'y':0x0,'x':0x0,'w':0x2d,'h':0x2e
},'rotated':!0x1,'filename':'ingame/game/bubble','trimmed':!0x1,'sourceSize':{
'h':0x2e,'w':0x2d
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x2d,'h':0x2e
}
},{
'frame':{
'y':0x280,'x':0x0,'w':0x96,'h':0x184
},'rotated':!0x1,'filename':'ingame/game/gifts/gift\x2001','trimmed':!0x1,'sourceSize':{
'h':0x184,'w':0x96
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x96,'h':0x184
}
},{
'frame':{
'y':0x280,'x':0x96,'w':0x96,'h':0x184
},'rotated':!0x1,'filename':'ingame/game/gifts/gift\x2002','trimmed':!0x1,'sourceSize':{
'h':0x184,'w':0x96
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x96,'h':0x184
}
},{
'frame':{
'y':0x280,'x':0x12c,'w':0x96,'h':0x184
},'rotated':!0x1,'filename':'ingame/game/gifts/gift\x2003','trimmed':!0x1,'sourceSize':{
'h':0x184,'w':0x96
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x96,'h':0x184
}
},{
'frame':{
'y':0x404,'x':0x0,'w':0x96,'h':0x184
},'rotated':!0x1,'filename':'ingame/game/gifts/gift\x2004','trimmed':!0x1,'sourceSize':{
'h':0x184,'w':0x96
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x96,'h':0x184
}
},{
'frame':{
'y':0x404,'x':0x96,'w':0x96,'h':0x184
},'rotated':!0x1,'filename':'ingame/game/gifts/gift\x2005','trimmed':!0x1,'sourceSize':{
'h':0x184,'w':0x96
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x96,'h':0x184
}
},{
'frame':{
'y':0x404,'x':0x12c,'w':0x96,'h':0x184
},'rotated':!0x1,'filename':'ingame/game/gifts/gift\x2006','trimmed':!0x1,'sourceSize':{
'h':0x184,'w':0x96
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x96,'h':0x184
}
},{
'frame':{
'y':0x0,'x':0x110,'w':0x3c,'h':0x3c
},'rotated':!0x1,'filename':'ingame/game/gifts/icon_1','trimmed':!0x1,'sourceSize':{
'h':0x3c,'w':0x3c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3c,'h':0x3c
}
},{
'frame':{
'y':0x0,'x':0x14c,'w':0x3c,'h':0x3c
},'rotated':!0x1,'filename':'ingame/game/gifts/icon_2','trimmed':!0x1,'sourceSize':{
'h':0x3c,'w':0x3c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3c,'h':0x3c
}
},{
'frame':{
'y':0x0,'x':0x99,'w':0x3b,'h':0x3b
},'rotated':!0x1,'filename':'ingame/game/gifts/icon_3','trimmed':!0x1,'sourceSize':{
'h':0x3b,'w':0x3b
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3b,'h':0x3b
}
},{
'frame':{
'y':0x0,'x':0x188,'w':0x3c,'h':0x3c
},'rotated':!0x1,'filename':'ingame/game/gifts/icon_4','trimmed':!0x1,'sourceSize':{
'h':0x3c,'w':0x3c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3c,'h':0x3c
}
},{
'frame':{
'y':0x0,'x':0xd4,'w':0x3c,'h':0x3b
},'rotated':!0x1,'filename':'ingame/game/gifts/icon_5','trimmed':!0x1,'sourceSize':{
'h':0x3b,'w':0x3c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3c,'h':0x3b
}
},{
'frame':{
'y':0x3c,'x':0x0,'w':0x3c,'h':0x3c
},'rotated':!0x1,'filename':'ingame/game/gifts/icon_6','trimmed':!0x1,'sourceSize':{
'h':0x3c,'w':0x3c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3c,'h':0x3c
}
},{
'frame':{
'y':0x18e,'x':0x8a,'w':0x104,'h':0xf2
},'rotated':!0x1,'filename':'ingame/game/hand','trimmed':!0x1,'sourceSize':{
'h':0xf2,'w':0x104
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x104,'h':0xf2
}
},{
'frame':{
'y':0x3c,'x':0x3c,'w':0x40,'h':0x3e
},'rotated':!0x1,'filename':'ingame/game/star','trimmed':!0x1,'sourceSize':{
'h':0x3e,'w':0x40
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x40,'h':0x3e
}
},{
'frame':{
'y':0x0,'x':0x2d,'w':0x32,'h':0x3a
},'rotated':!0x1,'filename':'ingame/game/timer','trimmed':!0x1,'sourceSize':{
'h':0x3a,'w':0x32
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x32,'h':0x3a
}
},{
'frame':{
'y':0x8a,'x':0xd6,'w':0x7e,'h':0x7e
},'rotated':!0x1,'filename':'ingame/ui/btn-back','trimmed':!0x1,'sourceSize':{
'h':0x7e,'w':0x7e
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7e,'h':0x7e
}
},{
'frame':{
'y':0x108,'x':0x0,'w':0x82,'h':0x82
},'rotated':!0x1,'filename':'ingame/ui/btn-home','trimmed':!0x1,'sourceSize':{
'h':0x82,'w':0x82
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x82,'h':0x82
}
},{
'frame':{
'y':0x108,'x':0x104,'w':0x86,'h':0x86
},'rotated':!0x1,'filename':'ingame/ui/btn-moregames','trimmed':!0x1,'sourceSize':{
'h':0x86,'w':0x86
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x86,'h':0x86
}
},{
'frame':{
'y':0x3c,'x':0xfe,'w':0xd6,'h':0x4e
},'rotated':!0x1,'filename':'ingame/ui/btn-off','trimmed':!0x1,'sourceSize':{
'h':0x4e,'w':0xd6
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0xd6,'h':0x4e
}
},{
'frame':{
'y':0x8a,'x':0x0,'w':0xd6,'h':0x4e
},'rotated':!0x1,'filename':'ingame/ui/btn-on','trimmed':!0x1,'sourceSize':{
'h':0x4e,'w':0xd6
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0xd6,'h':0x4e
}
},{
'frame':{
'y':0x3c,'x':0xbc,'w':0x42,'h':0x42
},'rotated':!0x1,'filename':'ingame/ui/btn-paused','trimmed':!0x1,'sourceSize':{
'h':0x42,'w':0x42
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x42,'h':0x42
}
},{
'frame':{
'y':0x18e,'x':0x0,'w':0x8a,'h':0x8a
},'rotated':!0x1,'filename':'ingame/ui/btn-play','trimmed':!0x1,'sourceSize':{
'h':0x8a,'w':0x8a
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x8a,'h':0x8a
}
},{
'frame':{
'y':0x8a,'x':0x154,'w':0x7e,'h':0x7e
},'rotated':!0x1,'filename':'ingame/ui/btn-resume','trimmed':!0x1,'sourceSize':{
'h':0x7e,'w':0x7e
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7e,'h':0x7e
}
},{
'frame':{
'y':0x3c,'x':0x7c,'w':0x40,'h':0x3e
},'rotated':!0x1,'filename':'ingame/ui/music-icon','trimmed':!0x1,'sourceSize':{
'h':0x3e,'w':0x40
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x40,'h':0x3e
}
},{
'frame':{
'y':0x108,'x':0x82,'w':0x82,'h':0x82
},'rotated':!0x1,'filename':'ingame/ui/settings','trimmed':!0x1,'sourceSize':{
'h':0x82,'w':0x82
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x82,'h':0x82
}
},{
'frame':{
'y':0x0,'x':0x5f,'w':0x3a,'h':0x3a
},'rotated':!0x1,'filename':'ingame/ui/sound-icon','trimmed':!0x1,'sourceSize':{
'h':0x3a,'w':0x3a
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3a,'h':0x3a
}
}]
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
},'AllowFullscreen':{
'Enabled':!0x1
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
var _0x3d5df9=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x1b5e3a=_0x3d5df9['MobileAdInGamePreroll'],_0x289f51=_0x1b5e3a+_0x3d5df9['MobileAdInGamePreroll2'],_0x3d5df9=_0x289f51+_0x3d5df9['MobileAdInGamePreroll3'],_0x316bb6=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x316bb6);
_0x316bb6<=_0x1b5e3a?this['selectedOverlayName']='MobileAdInGamePreroll':_0x316bb6<=_0x289f51?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x316bb6<=_0x3d5df9&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x26d867){
var _0x2e415e=_0x26d867,_0x3327cb=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x2e415e+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x2e415e--;
0x0>_0x2e415e&&(clearInterval(_0x3327cb),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0xadd9f3=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x44d670=_0xadd9f3['MobileAdInGameHeader'],_0x3030de=_0x44d670+_0xadd9f3['MobileAdInGameHeader2'],_0xadd9f3=_0x3030de+_0xadd9f3['MobileAdInGameHeader3'],_0x55e2f0=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x55e2f0);
_0x55e2f0<=_0x44d670?this['selectedOverlayName']='MobileAdInGameHeader':_0x55e2f0<=_0x3030de?this['selectedOverlayName']='MobileAdInGameHeader2':_0x55e2f0<=_0xadd9f3&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x49a49f){
var _0xe5fd22=setInterval(function(){
_0x49a49f--;
0x0>_0x49a49f&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0xe5fd22));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x90bb23=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x4d4b07=_0x90bb23['MobileAdInGameFooter'],_0xf0d041=_0x4d4b07+_0x90bb23['MobileAdInGameFooter2'],_0x90bb23=_0xf0d041+_0x90bb23['MobileAdInGameFooter3'],_0x3991da=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3991da);
_0x3991da<=_0x4d4b07?this['selectedOverlayName']='MobileAdInGameFooter':_0x3991da<=_0xf0d041?this['selectedOverlayName']='MobileAdInGameFooter2':_0x3991da<=_0x90bb23&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4fd571){
var _0x114bf2=setInterval(function(){
_0x4fd571--;
0x0>_0x4fd571&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x114bf2));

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
var _0x7ab70f=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x54fd54=_0x7ab70f['MobileAdInGameEnd'],_0x20dd1f=_0x54fd54+_0x7ab70f['MobileAdInGameEnd2'],_0x7ab70f=_0x20dd1f+_0x7ab70f['MobileAdInGameEnd3'],_0x317908=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x317908);
_0x317908<=_0x54fd54?this['selectedOverlayName']='MobileAdInGameEnd':_0x317908<=_0x20dd1f?this['selectedOverlayName']='MobileAdInGameEnd2':_0x317908<=_0x7ab70f&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x57a5c4){
var _0x559fc5=_0x57a5c4,_0x83ceb7=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x559fc5+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x559fc5--;
0x0>_0x559fc5&&(clearInterval(_0x83ceb7),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x4eae2c,_0x366c2c){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x4eae2c['document']?_0x366c2c(_0x4eae2c,!0x0):function(_0x31dc8c){
if(!_0x31dc8c['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x366c2c(_0x31dc8c);

}:_0x366c2c(_0x4eae2c);

}('undefined'!=typeof window?window:this,function(_0x487e8e,_0x7b1474){
function _0x3fecf9(_0x296ae6,_0xd13d0){
_0xd13d0=_0xd13d0||_0x433c0e;
var _0x51de1b=_0xd13d0['createElement']('script');
_0x51de1b['text']=_0x296ae6;
_0xd13d0['head']['appendChild'](_0x51de1b)['parentNode']['removeChild'](_0x51de1b);

}function _0x1f90e8(_0x395c0a){
var _0x4010e2=!!_0x395c0a&&'length'in _0x395c0a&&_0x395c0a['length'],_0x44cc6e=_0x1804bf['type'](_0x395c0a);
return'function'!==_0x44cc6e&&!_0x1804bf['isWindow'](_0x395c0a)&&('array'===_0x44cc6e||0x0===_0x4010e2||'number'==typeof _0x4010e2&&0x0<_0x4010e2&&_0x4010e2-0x1 in _0x395c0a);

}function _0x510157(_0x54b812,_0x40624c){
return _0x54b812['nodeName']&&_0x54b812['nodeName']['toLowerCase']()===_0x40624c['toLowerCase']();

}function _0x57eeca(_0x49919f,_0xe64ec0,_0x57de0d){
return _0x1804bf['isFunction'](_0xe64ec0)?_0x1804bf['grep'](_0x49919f,function(_0x171571,_0x3d5bee){
return!!_0xe64ec0['call'](_0x171571,_0x3d5bee,_0x171571)!==_0x57de0d;

}):_0xe64ec0['nodeType']?_0x1804bf['grep'](_0x49919f,function(_0x3ca60d){
return _0x3ca60d===_0xe64ec0!==_0x57de0d;

}):'string'!=typeof _0xe64ec0?_0x1804bf['grep'](_0x49919f,function(_0x383214){
return-0x1<_0x399d44['call'](_0xe64ec0,_0x383214)!==_0x57de0d;

}):_0x784c79['test'](_0xe64ec0)?_0x1804bf['filter'](_0xe64ec0,_0x49919f,_0x57de0d):(_0xe64ec0=_0x1804bf['filter'](_0xe64ec0,_0x49919f),_0x1804bf['grep'](_0x49919f,function(_0x5b49a1){
return-0x1<_0x399d44['call'](_0xe64ec0,_0x5b49a1)!==_0x57de0d&&0x1===_0x5b49a1['nodeType'];

}));

}function _0x45e5ea(_0x342f9c,_0xd49f1){
for(;
(_0x342f9c=_0x342f9c[_0xd49f1])&&0x1!==_0x342f9c['nodeType'];
);
return _0x342f9c;

}function _0x19614f(_0x27d97d){
return _0x27d97d;

}function _0x2441d2(_0x313012){
throw _0x313012;

}function _0x1a8526(_0x1d63fc,_0x31f2f3,_0x16ebc2,_0x193aa7){
var _0x23d4fd;
try{
_0x1d63fc&&_0x1804bf['isFunction'](_0x23d4fd=_0x1d63fc['promise'])?_0x23d4fd['call'](_0x1d63fc)['done'](_0x31f2f3)['fail'](_0x16ebc2):_0x1d63fc&&_0x1804bf['isFunction'](_0x23d4fd=_0x1d63fc['then'])?_0x23d4fd['call'](_0x1d63fc,_0x31f2f3,_0x16ebc2):_0x31f2f3['apply'](void 0x0,[_0x1d63fc]['slice'](_0x193aa7));

}catch(_0xf1df5a){
_0x16ebc2['apply'](void 0x0,[_0xf1df5a]);

}
}function _0x76efe5(){
_0x433c0e['removeEventListener']('DOMContentLoaded',_0x76efe5);
_0x487e8e['removeEventListener']('load',_0x76efe5);
_0x1804bf['ready']();

}function _0x3de287(){
this['expando']=_0x1804bf['expando']+_0x3de287['uid']++;

}function _0x309a36(_0x17b45b,_0x4edb87,_0x21bdfc){
var _0x1faa04;
if(void 0x0===_0x21bdfc&&0x1===_0x17b45b['nodeType'])if(_0x1faa04='data-'+_0x4edb87['replace'](_0x835896,'-$&')['toLowerCase'](),_0x21bdfc=_0x17b45b['getAttribute'](_0x1faa04),'string'==typeof _0x21bdfc){
try{
_0x21bdfc='true'===_0x21bdfc||'false'!==_0x21bdfc&&('null'===_0x21bdfc?null:_0x21bdfc===+_0x21bdfc+''?+_0x21bdfc:_0x2a4739['test'](_0x21bdfc)?JSON['parse'](_0x21bdfc):_0x21bdfc);

}catch(_0x3f6333){

}_0x599037['set'](_0x17b45b,_0x4edb87,_0x21bdfc);

}else _0x21bdfc=void 0x0;
return _0x21bdfc;

}function _0x591aaf(_0x58fb0e,_0x33b8f0,_0x4fb40a,_0x3c70eb){
var _0x401ceb,_0x4f9b39=0x1,_0x16134e=0x14,_0x3f6ccb=_0x3c70eb?function(){
return _0x3c70eb['cur']();

}:function(){
return _0x1804bf['css'](_0x58fb0e,_0x33b8f0,'');

},_0x1177a4=_0x3f6ccb(),_0x25e4ae=_0x4fb40a&&_0x4fb40a[0x3]||(_0x1804bf['cssNumber'][_0x33b8f0]?'':'px'),_0x4bd6d0=(_0x1804bf['cssNumber'][_0x33b8f0]||'px'!==_0x25e4ae&&+_0x1177a4)&&_0x212871['exec'](_0x1804bf['css'](_0x58fb0e,_0x33b8f0));
if(_0x4bd6d0&&_0x4bd6d0[0x3]!==_0x25e4ae){
_0x25e4ae=_0x25e4ae||_0x4bd6d0[0x3];
_0x4fb40a=_0x4fb40a||[];
_0x4bd6d0=+_0x1177a4||0x1;
do _0x4f9b39=_0x4f9b39||'.5',_0x4bd6d0/=_0x4f9b39,_0x1804bf['style'](_0x58fb0e,_0x33b8f0,_0x4bd6d0+_0x25e4ae);
while(_0x4f9b39!==(_0x4f9b39=_0x3f6ccb()/_0x1177a4)&&0x1!==_0x4f9b39&&--_0x16134e);

}return _0x4fb40a&&(_0x4bd6d0=+_0x4bd6d0||+_0x1177a4||0x0,_0x401ceb=_0x4fb40a[0x1]?_0x4bd6d0+(_0x4fb40a[0x1]+0x1)*_0x4fb40a[0x2]:+_0x4fb40a[0x2],_0x3c70eb&&(_0x3c70eb['unit']=_0x25e4ae,_0x3c70eb['start']=_0x4bd6d0,_0x3c70eb['end']=_0x401ceb)),_0x401ceb;

}function _0x2d7dcf(_0x176402,_0x1ce3f1){
for(var _0x22a0c0,_0x4862b3,_0x590545=[],_0x107fd1=0x0,_0x4b4c77=_0x176402['length'];
_0x107fd1<_0x4b4c77;
_0x107fd1++)if(_0x4862b3=_0x176402[_0x107fd1],_0x4862b3['style'])if(_0x22a0c0=_0x4862b3['style']['display'],_0x1ce3f1){
if('none'===_0x22a0c0&&(_0x590545[_0x107fd1]=_0x5784cd['get'](_0x4862b3,'display')||null,_0x590545[_0x107fd1]||(_0x4862b3['style']['display']='')),''===_0x4862b3['style']['display']&&_0x1993be(_0x4862b3)){
_0x22a0c0=_0x590545;
var _0x2dbb41=_0x107fd1,_0xb7178e,_0x37bfe5=void 0x0;
_0xb7178e=_0x4862b3['ownerDocument'];
var _0x5d3f39=_0x4862b3['nodeName'];
_0xb7178e=(_0x4862b3=_0x358885[_0x5d3f39])?_0x4862b3:(_0x37bfe5=_0xb7178e['body']['appendChild'](_0xb7178e['createElement'](_0x5d3f39)),_0x4862b3=_0x1804bf['css'](_0x37bfe5,'display'),_0x37bfe5['parentNode']['removeChild'](_0x37bfe5),'none'===_0x4862b3&&(_0x4862b3='block'),_0x358885[_0x5d3f39]=_0x4862b3,_0x4862b3);
_0x22a0c0[_0x2dbb41]=_0xb7178e;

}
}else'none'!==_0x22a0c0&&(_0x590545[_0x107fd1]='none',_0x5784cd['set'](_0x4862b3,'display',_0x22a0c0));
for(_0x107fd1=0x0;
_0x107fd1<_0x4b4c77;
_0x107fd1++)null!=_0x590545[_0x107fd1]&&(_0x176402[_0x107fd1]['style']['display']=_0x590545[_0x107fd1]);
return _0x176402;

}function _0x2f61f4(_0x26bc2f,_0x135381){
var _0x360c40;
return _0x360c40='undefined'!=typeof _0x26bc2f['getElementsByTagName']?_0x26bc2f['getElementsByTagName'](_0x135381||'*'):'undefined'!=typeof _0x26bc2f['querySelectorAll']?_0x26bc2f['querySelectorAll'](_0x135381||'*'):[],void 0x0===_0x135381||_0x135381&&_0x510157(_0x26bc2f,_0x135381)?_0x1804bf['merge']([_0x26bc2f],_0x360c40):_0x360c40;

}function _0x107d65(_0x4bec1d,_0x3a3ad1){
for(var _0x52f1ce=0x0,_0x5c70fd=_0x4bec1d['length'];
_0x52f1ce<_0x5c70fd;
_0x52f1ce++)_0x5784cd['set'](_0x4bec1d[_0x52f1ce],'globalEval',!_0x3a3ad1||_0x5784cd['get'](_0x3a3ad1[_0x52f1ce],'globalEval'));

}function _0x1ab115(_0x1175e3,_0x3349a8,_0x3cce65,_0x3a288e,_0x127b00){
for(var _0x366bbb,_0xfc7a49,_0x560d90,_0x1cd914,_0x4ec0be=_0x3349a8['createDocumentFragment'](),_0x56ddad=[],_0x1f0720=0x0,_0x4d7ccc=_0x1175e3['length'];
_0x1f0720<_0x4d7ccc;
_0x1f0720++)if(_0x366bbb=_0x1175e3[_0x1f0720],_0x366bbb||0x0===_0x366bbb)if('object'===_0x1804bf['type'](_0x366bbb))_0x1804bf['merge'](_0x56ddad,_0x366bbb['nodeType']?[_0x366bbb]:_0x366bbb);
else if(_0x568e04['test'](_0x366bbb)){
_0xfc7a49=_0xfc7a49||_0x4ec0be['appendChild'](_0x3349a8['createElement']('div'));
_0x560d90=(_0x58e5d6['exec'](_0x366bbb)||['',''])[0x1]['toLowerCase']();
_0x560d90=_0x5d55fb[_0x560d90]||_0x5d55fb['_default'];
_0xfc7a49['innerHTML']=_0x560d90[0x1]+_0x1804bf['htmlPrefilter'](_0x366bbb)+_0x560d90[0x2];
for(_0x560d90=_0x560d90[0x0];
_0x560d90--;
)_0xfc7a49=_0xfc7a49['lastChild'];
_0x1804bf['merge'](_0x56ddad,_0xfc7a49['childNodes']);
_0xfc7a49=_0x4ec0be['firstChild'];
_0xfc7a49['textContent']='';

}else _0x56ddad['push'](_0x3349a8['createTextNode'](_0x366bbb));
_0x4ec0be['textContent']='';
for(_0x1f0720=0x0;
_0x366bbb=_0x56ddad[_0x1f0720++];
)if(_0x3a288e&&-0x1<_0x1804bf['inArray'](_0x366bbb,_0x3a288e))_0x127b00&&_0x127b00['push'](_0x366bbb);
else if(_0x1cd914=_0x1804bf['contains'](_0x366bbb['ownerDocument'],_0x366bbb),_0xfc7a49=_0x2f61f4(_0x4ec0be['appendChild'](_0x366bbb),'script'),_0x1cd914&&_0x107d65(_0xfc7a49),_0x3cce65)for(_0x560d90=0x0;
_0x366bbb=_0xfc7a49[_0x560d90++];
)_0x4b1149['test'](_0x366bbb['type']||'')&&_0x3cce65['push'](_0x366bbb);
return _0x4ec0be;

}function _0x580fff(){
return!0x0;

}function _0x3617f4(){
return!0x1;

}function _0x4a0e3e(){
try{
return _0x433c0e['activeElement'];

}catch(_0x163e04){

}
}function _0x3850ba(_0x42fcec,_0x26f307,_0x1976d6,_0xa20828,_0xbaeb61,_0x37bdc0){
var _0x13482f,_0x4913fb;
if('object'==typeof _0x26f307){
'string'!=typeof _0x1976d6&&(_0xa20828=_0xa20828||_0x1976d6,_0x1976d6=void 0x0);
for(_0x4913fb in _0x26f307)_0x3850ba(_0x42fcec,_0x4913fb,_0x1976d6,_0xa20828,_0x26f307[_0x4913fb],_0x37bdc0);
return _0x42fcec;

}if(null==_0xa20828&&null==_0xbaeb61?(_0xbaeb61=_0x1976d6,_0xa20828=_0x1976d6=void 0x0):null==_0xbaeb61&&('string'==typeof _0x1976d6?(_0xbaeb61=_0xa20828,_0xa20828=void 0x0):(_0xbaeb61=_0xa20828,_0xa20828=_0x1976d6,_0x1976d6=void 0x0)),!0x1===_0xbaeb61)_0xbaeb61=_0x3617f4;
else if(!_0xbaeb61)return _0x42fcec;
return 0x1===_0x37bdc0&&(_0x13482f=_0xbaeb61,_0xbaeb61=function(_0x5f0123){
return _0x1804bf()['off'](_0x5f0123),_0x13482f['apply'](this,arguments);

},_0xbaeb61['guid']=_0x13482f['guid']||(_0x13482f['guid']=_0x1804bf['guid']++)),_0x42fcec['each'](function(){
_0x1804bf['event']['add'](this,_0x26f307,_0xbaeb61,_0xa20828,_0x1976d6);

});

}function _0x6e369f(_0x5a3721,_0x3a340f){
return _0x510157(_0x5a3721,'table')&&_0x510157(0xb!==_0x3a340f['nodeType']?_0x3a340f:_0x3a340f['firstChild'],'tr')?_0x1804bf('>tbody',_0x5a3721)[0x0]||_0x5a3721:_0x5a3721;

}function _0x230c4f(_0x1bc49e){
return _0x1bc49e['type']=(null!==_0x1bc49e['getAttribute']('type'))+'/'+_0x1bc49e['type'],_0x1bc49e;

}function _0x542c80(_0x2129d2){
var _0x1c4701=_0x4330e4['exec'](_0x2129d2['type']);
return _0x1c4701?_0x2129d2['type']=_0x1c4701[0x1]:_0x2129d2['removeAttribute']('type'),_0x2129d2;

}function _0x2897ed(_0x239a3f,_0x1a3879){
var _0x425c44,_0x5273f6,_0x2ce4d1,_0x303a94,_0x27aed3,_0x593523;
if(0x1===_0x1a3879['nodeType']){
if(_0x5784cd['hasData'](_0x239a3f)&&(_0x425c44=_0x5784cd['access'](_0x239a3f),_0x5273f6=_0x5784cd['set'](_0x1a3879,_0x425c44),_0x593523=_0x425c44['events']))for(_0x2ce4d1 in(delete _0x5273f6['handle'],_0x5273f6['events']={

},_0x593523)){
_0x425c44=0x0;
for(_0x5273f6=_0x593523[_0x2ce4d1]['length'];
_0x425c44<_0x5273f6;
_0x425c44++)_0x1804bf['event']['add'](_0x1a3879,_0x2ce4d1,_0x593523[_0x2ce4d1][_0x425c44]);

}_0x599037['hasData'](_0x239a3f)&&(_0x303a94=_0x599037['access'](_0x239a3f),_0x27aed3=_0x1804bf['extend']({

},_0x303a94),_0x599037['set'](_0x1a3879,_0x27aed3));

}
}function _0x59dd66(_0x5811c8,_0x12be50,_0x4c2e39,_0x2be1e5){
_0x12be50=_0x4676d9['apply']([],_0x12be50);
var _0xe7aa49,_0x31b563,_0x330997,_0x126cc9,_0x2bdaab=0x0,_0x2137ff=_0x5811c8['length'],_0x116ac9=_0x2137ff-0x1,_0x1d854b=_0x12be50[0x0],_0x5abd8f=_0x1804bf['isFunction'](_0x1d854b);
if(_0x5abd8f||0x1<_0x2137ff&&'string'==typeof _0x1d854b&&!_0x3f4fd2['checkClone']&&_0x323085['test'](_0x1d854b))return _0x5811c8['each'](function(_0x30b6f4){
var _0x5b8b99=_0x5811c8['eq'](_0x30b6f4);
_0x5abd8f&&(_0x12be50[0x0]=_0x1d854b['call'](this,_0x30b6f4,_0x5b8b99['html']()));
_0x59dd66(_0x5b8b99,_0x12be50,_0x4c2e39,_0x2be1e5);

});
if(_0x2137ff&&(_0xe7aa49=_0x1ab115(_0x12be50,_0x5811c8[0x0]['ownerDocument'],!0x1,_0x5811c8,_0x2be1e5),_0x31b563=_0xe7aa49['firstChild'],0x1===_0xe7aa49['childNodes']['length']&&(_0xe7aa49=_0x31b563),_0x31b563||_0x2be1e5)){
_0x31b563=_0x1804bf['map'](_0x2f61f4(_0xe7aa49,'script'),_0x230c4f);
for(_0x330997=_0x31b563['length'];
_0x2bdaab<_0x2137ff;
_0x2bdaab++)_0x126cc9=_0xe7aa49,_0x2bdaab!==_0x116ac9&&(_0x126cc9=_0x1804bf['clone'](_0x126cc9,!0x0,!0x0),_0x330997&&_0x1804bf['merge'](_0x31b563,_0x2f61f4(_0x126cc9,'script'))),_0x4c2e39['call'](_0x5811c8[_0x2bdaab],_0x126cc9,_0x2bdaab);
if(_0x330997){
_0xe7aa49=_0x31b563[_0x31b563['length']-0x1]['ownerDocument'];
_0x1804bf['map'](_0x31b563,_0x542c80);
for(_0x2bdaab=0x0;
_0x2bdaab<_0x330997;
_0x2bdaab++)_0x126cc9=_0x31b563[_0x2bdaab],_0x4b1149['test'](_0x126cc9['type']||'')&&!_0x5784cd['access'](_0x126cc9,'globalEval')&&_0x1804bf['contains'](_0xe7aa49,_0x126cc9)&&(_0x126cc9['src']?_0x1804bf['_evalUrl']&&_0x1804bf['_evalUrl'](_0x126cc9['src']):_0x3fecf9(_0x126cc9['textContent']['replace'](_0x21f554,''),_0xe7aa49));

}
}return _0x5811c8;

}function _0x44cfbf(_0x518560,_0x1382f8,_0x255ca8){
for(var _0x20ce64=_0x1382f8?_0x1804bf['filter'](_0x1382f8,_0x518560):_0x518560,_0x383f6c=0x0;
null!=(_0x1382f8=_0x20ce64[_0x383f6c]);
_0x383f6c++)_0x255ca8||0x1!==_0x1382f8['nodeType']||_0x1804bf['cleanData'](_0x2f61f4(_0x1382f8)),_0x1382f8['parentNode']&&(_0x255ca8&&_0x1804bf['contains'](_0x1382f8['ownerDocument'],_0x1382f8)&&_0x107d65(_0x2f61f4(_0x1382f8,'script')),_0x1382f8['parentNode']['removeChild'](_0x1382f8));
return _0x518560;

}function _0x1ca3da(_0x9b90b2,_0x348136,_0x2f6ff0){
var _0x86e17a,_0x48f971,_0x3e9754,_0x3d4c8c,_0x39f553=_0x9b90b2['style'];
return _0x2f6ff0=_0x2f6ff0||_0x4f6e5e(_0x9b90b2),_0x2f6ff0&&(_0x3d4c8c=_0x2f6ff0['getPropertyValue'](_0x348136)||_0x2f6ff0[_0x348136],''!==_0x3d4c8c||_0x1804bf['contains'](_0x9b90b2['ownerDocument'],_0x9b90b2)||(_0x3d4c8c=_0x1804bf['style'](_0x9b90b2,_0x348136)),!_0x3f4fd2['pixelMarginRight']()&&_0x3e5f91['test'](_0x3d4c8c)&&_0x14420a['test'](_0x348136)&&(_0x86e17a=_0x39f553['width'],_0x48f971=_0x39f553['minWidth'],_0x3e9754=_0x39f553['maxWidth'],_0x39f553['minWidth']=_0x39f553['maxWidth']=_0x39f553['width']=_0x3d4c8c,_0x3d4c8c=_0x2f6ff0['width'],_0x39f553['width']=_0x86e17a,_0x39f553['minWidth']=_0x48f971,_0x39f553['maxWidth']=_0x3e9754)),void 0x0!==_0x3d4c8c?_0x3d4c8c+'':_0x3d4c8c;

}function _0x47bd21(_0x14ad83,_0x1f0a71){
return{
'get':function(){
return _0x14ad83()?void delete this['get']:(this['get']=_0x1f0a71)['apply'](this,arguments);

}
};

}function _0x76eb52(_0x40d9f0){
var _0x2e671e=_0x1804bf['cssProps'][_0x40d9f0];
if(!_0x2e671e){
var _0x2e671e=_0x1804bf['cssProps'],_0x257b64;
_0x4965ff:if(_0x257b64=_0x40d9f0,!(_0x257b64 in _0x57ebe0)){
for(var _0xde7e75=_0x257b64[0x0]['toUpperCase']()+_0x257b64['slice'](0x1),_0x4703e7=_0x5b147e['length'];
_0x4703e7--;
)if(_0x257b64=_0x5b147e[_0x4703e7]+_0xde7e75,_0x257b64 in _0x57ebe0)break _0x4965ff;
_0x257b64=void 0x0;

}_0x2e671e=_0x2e671e[_0x40d9f0]=_0x257b64||_0x40d9f0;

}return _0x2e671e;

}function _0x189b04(_0x1714c1,_0x528b82,_0x5577fa){
return(_0x1714c1=_0x212871['exec'](_0x528b82))?Math['max'](0x0,_0x1714c1[0x2]-(_0x5577fa||0x0))+(_0x1714c1[0x3]||'px'):_0x528b82;

}function _0x39af37(_0x810ba0,_0xaca379,_0x1fb7a9,_0x19760c,_0x4ae2fb){
var _0x4dbff0=0x0;
for(_0xaca379=_0x1fb7a9===(_0x19760c?'border':'content')?0x4:'width'===_0xaca379?0x1:0x0;
0x4>_0xaca379;
_0xaca379+=0x2)'margin'===_0x1fb7a9&&(_0x4dbff0+=_0x1804bf['css'](_0x810ba0,_0x1fb7a9+_0x47c5a6[_0xaca379],!0x0,_0x4ae2fb)),_0x19760c?('content'===_0x1fb7a9&&(_0x4dbff0-=_0x1804bf['css'](_0x810ba0,'padding'+_0x47c5a6[_0xaca379],!0x0,_0x4ae2fb)),'margin'!==_0x1fb7a9&&(_0x4dbff0-=_0x1804bf['css'](_0x810ba0,'border'+_0x47c5a6[_0xaca379]+'Width',!0x0,_0x4ae2fb))):(_0x4dbff0+=_0x1804bf['css'](_0x810ba0,'padding'+_0x47c5a6[_0xaca379],!0x0,_0x4ae2fb),'padding'!==_0x1fb7a9&&(_0x4dbff0+=_0x1804bf['css'](_0x810ba0,'border'+_0x47c5a6[_0xaca379]+'Width',!0x0,_0x4ae2fb)));
return _0x4dbff0;

}function _0x519b46(_0x2c7cc5,_0x5dd53,_0x43f07e){
var _0x5a109f,_0x3d8577=_0x4f6e5e(_0x2c7cc5),_0x4b0298=_0x1ca3da(_0x2c7cc5,_0x5dd53,_0x3d8577),_0x2f08cf='border-box'===_0x1804bf['css'](_0x2c7cc5,'boxSizing',!0x1,_0x3d8577);
return _0x3e5f91['test'](_0x4b0298)?_0x4b0298:(_0x5a109f=_0x2f08cf&&(_0x3f4fd2['boxSizingReliable']()||_0x4b0298===_0x2c7cc5['style'][_0x5dd53]),'auto'===_0x4b0298&&(_0x4b0298=_0x2c7cc5['offset'+_0x5dd53[0x0]['toUpperCase']()+_0x5dd53['slice'](0x1)]),_0x4b0298=parseFloat(_0x4b0298)||0x0,_0x4b0298+_0x39af37(_0x2c7cc5,_0x5dd53,_0x43f07e||(_0x2f08cf?'border':'content'),_0x5a109f,_0x3d8577)+'px');

}function _0x32fde9(_0x4a8ae1,_0x395121,_0x2782e3,_0x24d651,_0x3c1059){
return new _0x32fde9['prototype']['init'](_0x4a8ae1,_0x395121,_0x2782e3,_0x24d651,_0x3c1059);

}function _0x525aa0(){
_0x346bcd&&(!0x1===_0x433c0e['hidden']&&_0x487e8e['requestAnimationFrame']?_0x487e8e['requestAnimationFrame'](_0x525aa0):_0x487e8e['setTimeout'](_0x525aa0,_0x1804bf['fx']['interval']),_0x1804bf['fx']['tick']());

}function _0x2d7883(){
return _0x487e8e['setTimeout'](function(){
_0x3fb080=void 0x0;

}),_0x3fb080=_0x1804bf['now']();

}function _0x5c715f(_0x3a1114,_0xfccdcb){
var _0x432a3a,_0xa372e2=0x0,_0x2219ef={
'height':_0x3a1114
};
for(_0xfccdcb=_0xfccdcb?0x1:0x0;
0x4>_0xa372e2;
_0xa372e2+=0x2-_0xfccdcb)_0x432a3a=_0x47c5a6[_0xa372e2],_0x2219ef['margin'+_0x432a3a]=_0x2219ef['padding'+_0x432a3a]=_0x3a1114;
return _0xfccdcb&&(_0x2219ef['opacity']=_0x2219ef['width']=_0x3a1114),_0x2219ef;

}function _0xa3dfde(_0x4afb7b,_0x1243d5,_0x71493d){
for(var _0x181909,_0x532487=(_0x1f1f7b['tweeners'][_0x1243d5]||[])['concat'](_0x1f1f7b['tweeners']['*']),_0x3bae77=0x0,_0x383e17=_0x532487['length'];
_0x3bae77<_0x383e17;
_0x3bae77++)if(_0x181909=_0x532487[_0x3bae77]['call'](_0x71493d,_0x1243d5,_0x4afb7b))return _0x181909;

}function _0x1f1f7b(_0x462190,_0x47cee0,_0x8f384e){
var _0x432f1a,_0xccaedd,_0x25217e=0x0,_0x5c19e3=_0x1f1f7b['prefilters']['length'],_0x167fab=_0x1804bf['Deferred']()['always'](function(){
delete _0x1eb3d3['elem'];

}),_0x1eb3d3=function(){
if(_0xccaedd)return!0x1;
for(var _0x1fadc0=_0x3fb080||_0x2d7883(),_0x1fadc0=Math['max'](0x0,_0xef4432['startTime']+_0xef4432['duration']-_0x1fadc0),_0x11d66f=0x1-(_0x1fadc0/_0xef4432['duration']||0x0),_0x3247a6=0x0,_0x2464cd=_0xef4432['tweens']['length'];
_0x3247a6<_0x2464cd;
_0x3247a6++)_0xef4432['tweens'][_0x3247a6]['run'](_0x11d66f);
return _0x167fab['notifyWith'](_0x462190,[_0xef4432,_0x11d66f,_0x1fadc0]),0x1>_0x11d66f&&_0x2464cd?_0x1fadc0:(_0x2464cd||_0x167fab['notifyWith'](_0x462190,[_0xef4432,0x1,0x0]),_0x167fab['resolveWith'](_0x462190,[_0xef4432]),!0x1);

},_0xef4432=_0x167fab['promise']({
'elem':_0x462190,'props':_0x1804bf['extend']({

},_0x47cee0),'opts':_0x1804bf['extend'](!0x0,{
'specialEasing':{

},'easing':_0x1804bf['easing']['_default']
},_0x8f384e),'originalProperties':_0x47cee0,'originalOptions':_0x8f384e,'startTime':_0x3fb080||_0x2d7883(),'duration':_0x8f384e['duration'],'tweens':[],'createTween':function(_0x57152d,_0x13d820){
var _0x5f0030=_0x1804bf['Tween'](_0x462190,_0xef4432['opts'],_0x57152d,_0x13d820,_0xef4432['opts']['specialEasing'][_0x57152d]||_0xef4432['opts']['easing']);
return _0xef4432['tweens']['push'](_0x5f0030),_0x5f0030;

},'stop':function(_0x36aa4a){
var _0x42f20b=0x0,_0x2019e3=_0x36aa4a?_0xef4432['tweens']['length']:0x0;
if(_0xccaedd)return this;
for(_0xccaedd=!0x0;
_0x42f20b<_0x2019e3;
_0x42f20b++)_0xef4432['tweens'][_0x42f20b]['run'](0x1);
return _0x36aa4a?(_0x167fab['notifyWith'](_0x462190,[_0xef4432,0x1,0x0]),_0x167fab['resolveWith'](_0x462190,[_0xef4432,_0x36aa4a])):_0x167fab['rejectWith'](_0x462190,[_0xef4432,_0x36aa4a]),this;

}
});
_0x47cee0=_0xef4432['props'];
_0x8f384e=_0xef4432['opts']['specialEasing'];
var _0x5c26cc,_0x52a8f5,_0x3ad74b,_0x3cc836;
for(_0x432f1a in _0x47cee0)if(_0x5c26cc=_0x1804bf['camelCase'](_0x432f1a),_0x52a8f5=_0x8f384e[_0x5c26cc],_0x3ad74b=_0x47cee0[_0x432f1a],Array['isArray'](_0x3ad74b)&&(_0x52a8f5=_0x3ad74b[0x1],_0x3ad74b=_0x47cee0[_0x432f1a]=_0x3ad74b[0x0]),_0x432f1a!==_0x5c26cc&&(_0x47cee0[_0x5c26cc]=_0x3ad74b,delete _0x47cee0[_0x432f1a]),_0x3cc836=_0x1804bf['cssHooks'][_0x5c26cc],_0x3cc836&&'expand'in _0x3cc836)for(_0x432f1a in(_0x3ad74b=_0x3cc836['expand'](_0x3ad74b),delete _0x47cee0[_0x5c26cc],_0x3ad74b))_0x432f1a in _0x47cee0||(_0x47cee0[_0x432f1a]=_0x3ad74b[_0x432f1a],_0x8f384e[_0x432f1a]=_0x52a8f5);
else _0x8f384e[_0x5c26cc]=_0x52a8f5;
for(;
_0x25217e<_0x5c19e3;
_0x25217e++)if(_0x432f1a=_0x1f1f7b['prefilters'][_0x25217e]['call'](_0xef4432,_0x462190,_0x47cee0,_0xef4432['opts']))return _0x1804bf['isFunction'](_0x432f1a['stop'])&&(_0x1804bf['_queueHooks'](_0xef4432['elem'],_0xef4432['opts']['queue'])['stop']=_0x1804bf['proxy'](_0x432f1a['stop'],_0x432f1a)),_0x432f1a;
return _0x1804bf['map'](_0x47cee0,_0xa3dfde,_0xef4432),_0x1804bf['isFunction'](_0xef4432['opts']['start'])&&_0xef4432['opts']['start']['call'](_0x462190,_0xef4432),_0xef4432['progress'](_0xef4432['opts']['progress'])['done'](_0xef4432['opts']['done'],_0xef4432['opts']['complete'])['fail'](_0xef4432['opts']['fail'])['always'](_0xef4432['opts']['always']),_0x1804bf['fx']['timer'](_0x1804bf['extend'](_0x1eb3d3,{
'elem':_0x462190,'anim':_0xef4432,'queue':_0xef4432['opts']['queue']
})),_0xef4432;

}function _0xdd2195(_0x21acda){
return(_0x21acda['match'](_0x26fc30)||[])['join']('\x20');

}function _0x2a41aa(_0x2fe6c3){
return _0x2fe6c3['getAttribute']&&_0x2fe6c3['getAttribute']('class')||'';

}function _0x232549(_0x5307e8,_0x5a01bb,_0x367e45,_0x5c50d9){
var _0x4dd405;
if(Array['isArray'](_0x5a01bb))_0x1804bf['each'](_0x5a01bb,function(_0x28974e,_0x3ea25a){
_0x367e45||_0x57e449['test'](_0x5307e8)?_0x5c50d9(_0x5307e8,_0x3ea25a):_0x232549(_0x5307e8+'['+('object'==typeof _0x3ea25a&&null!=_0x3ea25a?_0x28974e:'')+']',_0x3ea25a,_0x367e45,_0x5c50d9);

});
else if(_0x367e45||'object'!==_0x1804bf['type'](_0x5a01bb))_0x5c50d9(_0x5307e8,_0x5a01bb);
else for(_0x4dd405 in _0x5a01bb)_0x232549(_0x5307e8+'['+_0x4dd405+']',_0x5a01bb[_0x4dd405],_0x367e45,_0x5c50d9);

}function _0x1d0ac1(_0x3b11db){
return function(_0x517257,_0x3a984c){
'string'!=typeof _0x517257&&(_0x3a984c=_0x517257,_0x517257='*');
var _0x1f6580,_0x422197=0x0,_0x313ba7=_0x517257['toLowerCase']()['match'](_0x26fc30)||[];
if(_0x1804bf['isFunction'](_0x3a984c))for(;
_0x1f6580=_0x313ba7[_0x422197++];
)'+'===_0x1f6580[0x0]?(_0x1f6580=_0x1f6580['slice'](0x1)||'*',(_0x3b11db[_0x1f6580]=_0x3b11db[_0x1f6580]||[])['unshift'](_0x3a984c)):(_0x3b11db[_0x1f6580]=_0x3b11db[_0x1f6580]||[])['push'](_0x3a984c);

};

}function _0x48e9c4(_0xe5c221,_0x2e0c92,_0x57d606,_0x596b43){
function _0x45744d(_0x47d60b){
var _0x5a0afa;
return _0x340d65[_0x47d60b]=!0x0,_0x1804bf['each'](_0xe5c221[_0x47d60b]||[],function(_0x260f18,_0x365aee){
var _0x2f5854=_0x365aee(_0x2e0c92,_0x57d606,_0x596b43);
return'string'!=typeof _0x2f5854||_0x460235||_0x340d65[_0x2f5854]?_0x460235?!(_0x5a0afa=_0x2f5854):void 0x0:(_0x2e0c92['dataTypes']['unshift'](_0x2f5854),_0x45744d(_0x2f5854),!0x1);

}),_0x5a0afa;

}var _0x340d65={

},_0x460235=_0xe5c221===_0x2affc7;
return _0x45744d(_0x2e0c92['dataTypes'][0x0])||!_0x340d65['*']&&_0x45744d('*');

}function _0x5b900a(_0x3f0b4b,_0xd83f3){
var _0x22134c,_0x38aca8,_0x4cbd6a=_0x1804bf['ajaxSettings']['flatOptions']||{

};
for(_0x22134c in _0xd83f3)void 0x0!==_0xd83f3[_0x22134c]&&((_0x4cbd6a[_0x22134c]?_0x3f0b4b:_0x38aca8||(_0x38aca8={

}))[_0x22134c]=_0xd83f3[_0x22134c]);
return _0x38aca8&&_0x1804bf['extend'](!0x0,_0x3f0b4b,_0x38aca8),_0x3f0b4b;

}var _0x2f5803=[],_0x433c0e=_0x487e8e['document'],_0x247354=Object['getPrototypeOf'],_0x5dc408=_0x2f5803['slice'],_0x4676d9=_0x2f5803['concat'],_0x325099=_0x2f5803['push'],_0x399d44=_0x2f5803['indexOf'],_0x6d34f6={

},_0x37a85d=_0x6d34f6['toString'],_0x178ef2=_0x6d34f6['hasOwnProperty'],_0x728c3d=_0x178ef2['toString'],_0x598cb2=_0x728c3d['call'](Object),_0x3f4fd2={

},_0x1804bf=function(_0x18a5d2,_0x5acd74){
return new _0x1804bf['fn']['init'](_0x18a5d2,_0x5acd74);

},_0x30c424=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x4b153a=/^-ms-/,_0x3c26bc=/-([a-z])/g,_0x23ee65=function(_0x3232db,_0x49bd0e){
return _0x49bd0e['toUpperCase']();

};
_0x1804bf['fn']=_0x1804bf['prototype']={
'jquery':'3.2.1','constructor':_0x1804bf,'length':0x0,'toArray':function(){
return _0x5dc408['call'](this);

},'get':function(_0xcdd4a){
return null==_0xcdd4a?_0x5dc408['call'](this):0x0>_0xcdd4a?this[_0xcdd4a+this['length']]:this[_0xcdd4a];

},'pushStack':function(_0xba939a){
_0xba939a=_0x1804bf['merge'](this['constructor'](),_0xba939a);
return _0xba939a['prevObject']=this,_0xba939a;

},'each':function(_0x3d1fdb){
return _0x1804bf['each'](this,_0x3d1fdb);

},'map':function(_0x36eb94){
return this['pushStack'](_0x1804bf['map'](this,function(_0x4b6046,_0x1ee21c){
return _0x36eb94['call'](_0x4b6046,_0x1ee21c,_0x4b6046);

}));

},'slice':function(){
return this['pushStack'](_0x5dc408['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x1dc5b0){
var _0x361c87=this['length'];
_0x1dc5b0=+_0x1dc5b0+(0x0>_0x1dc5b0?_0x361c87:0x0);
return this['pushStack'](0x0<=_0x1dc5b0&&_0x1dc5b0<_0x361c87?[this[_0x1dc5b0]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x325099,'sort':_0x2f5803['sort'],'splice':_0x2f5803['splice']
};
_0x1804bf['extend']=_0x1804bf['fn']['extend']=function(){
var _0x27ac96,_0x5b5fd8,_0x5afaab,_0x5a0ce7,_0x2e9e5a,_0x128140,_0x11ca5e=arguments[0x0]||{

},_0x5c68a4=0x1,_0x57a111=arguments['length'],_0x1c3d12=!0x1;
'boolean'==typeof _0x11ca5e&&(_0x1c3d12=_0x11ca5e,_0x11ca5e=arguments[_0x5c68a4]||{

},_0x5c68a4++);
'object'==typeof _0x11ca5e||_0x1804bf['isFunction'](_0x11ca5e)||(_0x11ca5e={

});
for(_0x5c68a4===_0x57a111&&(_0x11ca5e=this,_0x5c68a4--);
_0x5c68a4<_0x57a111;
_0x5c68a4++)if(null!=(_0x27ac96=arguments[_0x5c68a4]))for(_0x5b5fd8 in _0x27ac96)_0x5afaab=_0x11ca5e[_0x5b5fd8],_0x5a0ce7=_0x27ac96[_0x5b5fd8],_0x11ca5e!==_0x5a0ce7&&(_0x1c3d12&&_0x5a0ce7&&(_0x1804bf['isPlainObject'](_0x5a0ce7)||(_0x2e9e5a=Array['isArray'](_0x5a0ce7)))?(_0x2e9e5a?(_0x2e9e5a=!0x1,_0x128140=_0x5afaab&&Array['isArray'](_0x5afaab)?_0x5afaab:[]):_0x128140=_0x5afaab&&_0x1804bf['isPlainObject'](_0x5afaab)?_0x5afaab:{

},_0x11ca5e[_0x5b5fd8]=_0x1804bf['extend'](_0x1c3d12,_0x128140,_0x5a0ce7)):void 0x0!==_0x5a0ce7&&(_0x11ca5e[_0x5b5fd8]=_0x5a0ce7));
return _0x11ca5e;

};
_0x1804bf['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0xcad16c){
throw Error(_0xcad16c);

},'noop':function(){

},'isFunction':function(_0x6569af){
return'function'===_0x1804bf['type'](_0x6569af);

},'isWindow':function(_0x2c8324){
return null!=_0x2c8324&&_0x2c8324===_0x2c8324['window'];

},'isNumeric':function(_0x52efdc){
var _0x4e734e=_0x1804bf['type'](_0x52efdc);
return('number'===_0x4e734e||'string'===_0x4e734e)&&!isNaN(_0x52efdc-parseFloat(_0x52efdc));

},'isPlainObject':function(_0x3ca5d1){
var _0x123bf2,_0x178f21;
return!(!_0x3ca5d1||'[object\x20Object]'!==_0x37a85d['call'](_0x3ca5d1))&&(!(_0x123bf2=_0x247354(_0x3ca5d1))||(_0x178f21=_0x178ef2['call'](_0x123bf2,'constructor')&&_0x123bf2['constructor'],'function'==typeof _0x178f21&&_0x728c3d['call'](_0x178f21)===_0x598cb2));

},'isEmptyObject':function(_0xf0afa4){
for(var _0x590b2c in _0xf0afa4)return!0x1;
return!0x0;

},'type':function(_0x33935b){
return null==_0x33935b?_0x33935b+'':'object'==typeof _0x33935b||'function'==typeof _0x33935b?_0x6d34f6[_0x37a85d['call'](_0x33935b)]||'object':typeof _0x33935b;

},'globalEval':function(_0x3b0dbd){
_0x3fecf9(_0x3b0dbd);

},'camelCase':function(_0x301263){
return _0x301263['replace'](_0x4b153a,'ms-')['replace'](_0x3c26bc,_0x23ee65);

},'each':function(_0xcb3fe7,_0x5dc378){
var _0x23bf43,_0x3cafbd=0x0;
if(_0x1f90e8(_0xcb3fe7))for(_0x23bf43=_0xcb3fe7['length'];
_0x3cafbd<_0x23bf43&&!0x1!==_0x5dc378['call'](_0xcb3fe7[_0x3cafbd],_0x3cafbd,_0xcb3fe7[_0x3cafbd]);
_0x3cafbd++);
else for(_0x3cafbd in _0xcb3fe7)if(!0x1===_0x5dc378['call'](_0xcb3fe7[_0x3cafbd],_0x3cafbd,_0xcb3fe7[_0x3cafbd]))break;
return _0xcb3fe7;

},'trim':function(_0x59b87b){
return null==_0x59b87b?'':(_0x59b87b+'')['replace'](_0x30c424,'');

},'makeArray':function(_0x3c7a78,_0x2229ff){
var _0x24fa58=_0x2229ff||[];
return null!=_0x3c7a78&&(_0x1f90e8(Object(_0x3c7a78))?_0x1804bf['merge'](_0x24fa58,'string'==typeof _0x3c7a78?[_0x3c7a78]:_0x3c7a78):_0x325099['call'](_0x24fa58,_0x3c7a78)),_0x24fa58;

},'inArray':function(_0x345557,_0x127aa,_0x711557){
return null==_0x127aa?-0x1:_0x399d44['call'](_0x127aa,_0x345557,_0x711557);

},'merge':function(_0x5d3627,_0x49d591){
for(var _0xe3147e=+_0x49d591['length'],_0x338ff9=0x0,_0x15864d=_0x5d3627['length'];
_0x338ff9<_0xe3147e;
_0x338ff9++)_0x5d3627[_0x15864d++]=_0x49d591[_0x338ff9];
return _0x5d3627['length']=_0x15864d,_0x5d3627;

},'grep':function(_0xff74b,_0x29c1fc,_0x457085){
for(var _0x578509=[],_0x4a7fd1=0x0,_0x551a6f=_0xff74b['length'],_0x2e05e0=!_0x457085;
_0x4a7fd1<_0x551a6f;
_0x4a7fd1++)_0x457085=!_0x29c1fc(_0xff74b[_0x4a7fd1],_0x4a7fd1),_0x457085!==_0x2e05e0&&_0x578509['push'](_0xff74b[_0x4a7fd1]);
return _0x578509;

},'map':function(_0x25fca5,_0x462fb9,_0x3dd9f8){
var _0x2c37a8,_0x158c30,_0x17dc1d=0x0,_0x4baddd=[];
if(_0x1f90e8(_0x25fca5))for(_0x2c37a8=_0x25fca5['length'];
_0x17dc1d<_0x2c37a8;
_0x17dc1d++)_0x158c30=_0x462fb9(_0x25fca5[_0x17dc1d],_0x17dc1d,_0x3dd9f8),null!=_0x158c30&&_0x4baddd['push'](_0x158c30);
else for(_0x17dc1d in _0x25fca5)_0x158c30=_0x462fb9(_0x25fca5[_0x17dc1d],_0x17dc1d,_0x3dd9f8),null!=_0x158c30&&_0x4baddd['push'](_0x158c30);
return _0x4676d9['apply']([],_0x4baddd);

},'guid':0x1,'proxy':function(_0x2b9889,_0x287712){
var _0x46ab7e,_0x29ab55,_0x3bcdcf;
if('string'==typeof _0x287712&&(_0x46ab7e=_0x2b9889[_0x287712],_0x287712=_0x2b9889,_0x2b9889=_0x46ab7e),_0x1804bf['isFunction'](_0x2b9889))return _0x29ab55=_0x5dc408['call'](arguments,0x2),_0x3bcdcf=function(){
return _0x2b9889['apply'](_0x287712||this,_0x29ab55['concat'](_0x5dc408['call'](arguments)));

},_0x3bcdcf['guid']=_0x2b9889['guid']=_0x2b9889['guid']||_0x1804bf['guid']++,_0x3bcdcf;

},'now':Date['now'],'support':_0x3f4fd2
});
'function'==typeof Symbol&&(_0x1804bf['fn'][Symbol['iterator']]=_0x2f5803[Symbol['iterator']]);
_0x1804bf['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x3eebe7,_0x4d9b7d){
_0x6d34f6['[object\x20'+_0x4d9b7d+']']=_0x4d9b7d['toLowerCase']();

});
var _0xac4ce3,_0x102cf8=_0x487e8e,_0x1041ac=function(_0x8b513a,_0x17da19,_0x19d811,_0x26da75){
var _0x15ac9f,_0x2ac315,_0x86304a,_0x500606,_0x3c23ee,_0x436a5f=_0x17da19&&_0x17da19['ownerDocument'],_0x501f35=_0x17da19?_0x17da19['nodeType']:0x9;
if(_0x19d811=_0x19d811||[],'string'!=typeof _0x8b513a||!_0x8b513a||0x1!==_0x501f35&&0x9!==_0x501f35&&0xb!==_0x501f35)return _0x19d811;
if(!_0x26da75&&((_0x17da19?_0x17da19['ownerDocument']||_0x17da19:_0xc8f211)!==_0x36a670&&_0x4e8e70(_0x17da19),_0x17da19=_0x17da19||_0x36a670,_0x5d6e3d)){
if(0xb!==_0x501f35&&(_0x500606=_0x1355ca['exec'](_0x8b513a)))if(_0x15ac9f=_0x500606[0x1])if(0x9===_0x501f35){
if(!(_0x2ac315=_0x17da19['getElementById'](_0x15ac9f)))return _0x19d811;
if(_0x2ac315['id']===_0x15ac9f)return _0x19d811['push'](_0x2ac315),_0x19d811;

}else{
if(_0x436a5f&&(_0x2ac315=_0x436a5f['getElementById'](_0x15ac9f))&&_0x113cdf(_0x17da19,_0x2ac315)&&_0x2ac315['id']===_0x15ac9f)return _0x19d811['push'](_0x2ac315),_0x19d811;

}else{
if(_0x500606[0x2])return _0x47a385['apply'](_0x19d811,_0x17da19['getElementsByTagName'](_0x8b513a)),_0x19d811;
if((_0x15ac9f=_0x500606[0x3])&&_0x3395b6['getElementsByClassName']&&_0x17da19['getElementsByClassName'])return _0x47a385['apply'](_0x19d811,_0x17da19['getElementsByClassName'](_0x15ac9f)),_0x19d811;

}if(_0x3395b6['qsa']&&!_0x3cf6e1[_0x8b513a+'\x20']&&(!_0x1f7883||!_0x1f7883['test'](_0x8b513a))){
if(0x1!==_0x501f35)_0x436a5f=_0x17da19,_0x3c23ee=_0x8b513a;
else if('object'!==_0x17da19['nodeName']['toLowerCase']()){
(_0x86304a=_0x17da19['getAttribute']('id'))?_0x86304a=_0x86304a['replace'](_0x5c9de7,_0x429d31):_0x17da19['setAttribute']('id',_0x86304a=_0x1b1ad4);
_0x2ac315=_0x21bff7(_0x8b513a);
for(_0x15ac9f=_0x2ac315['length'];
_0x15ac9f--;
)_0x2ac315[_0x15ac9f]='#'+_0x86304a+'\x20'+_0x413cc8(_0x2ac315[_0x15ac9f]);
_0x3c23ee=_0x2ac315['join'](',');
_0x436a5f=_0x406341['test'](_0x8b513a)&&_0x3bb29b(_0x17da19['parentNode'])||_0x17da19;

}if(_0x3c23ee)try{
return _0x47a385['apply'](_0x19d811,_0x436a5f['querySelectorAll'](_0x3c23ee)),_0x19d811;

}catch(_0x1bb228){

}finally{
_0x86304a===_0x1b1ad4&&_0x17da19['removeAttribute']('id');

}
}
}return _0x984d92(_0x8b513a['replace'](_0x1a7562,'$1'),_0x17da19,_0x19d811,_0x26da75);

},_0x3633c8=function(){
function _0x2b4368(_0x3e0e58,_0x5382f9){
return _0x1b6643['push'](_0x3e0e58+'\x20')>_0x4fb4cb['cacheLength']&&delete _0x2b4368[_0x1b6643['shift']()],_0x2b4368[_0x3e0e58+'\x20']=_0x5382f9;

}var _0x1b6643=[];
return _0x2b4368;

},_0x18e12c=function(_0x50c861){
return _0x50c861[_0x1b1ad4]=!0x0,_0x50c861;

},_0x34f1a4=function(_0x46aac3){
var _0x36d0d8=_0x36a670['createElement']('fieldset');
try{
return!!_0x46aac3(_0x36d0d8);

}catch(_0x4478c0){
return!0x1;

}finally{
_0x36d0d8['parentNode']&&_0x36d0d8['parentNode']['removeChild'](_0x36d0d8);

}
},_0x3aeb40=function(_0x4c4761,_0x53fa49){
for(var _0x1bdec6=_0x4c4761['split']('|'),_0x2953b5=_0x1bdec6['length'];
_0x2953b5--;
)_0x4fb4cb['attrHandle'][_0x1bdec6[_0x2953b5]]=_0x53fa49;

},_0x167815=function(_0x40a04b,_0x10ac2a){
var _0x3eceef=_0x10ac2a&&_0x40a04b,_0x1a3d25=_0x3eceef&&0x1===_0x40a04b['nodeType']&&0x1===_0x10ac2a['nodeType']&&_0x40a04b['sourceIndex']-_0x10ac2a['sourceIndex'];
if(_0x1a3d25)return _0x1a3d25;
if(_0x3eceef)for(;
_0x3eceef=_0x3eceef['nextSibling'];
)if(_0x3eceef===_0x10ac2a)return-0x1;
return _0x40a04b?0x1:-0x1;

},_0x54e298=function(_0x2ca9ce){
return function(_0x7e4014){
return'input'===_0x7e4014['nodeName']['toLowerCase']()&&_0x7e4014['type']===_0x2ca9ce;

};

},_0x2f8189=function(_0xa27a29){
return function(_0x164809){
var _0x2224d3=_0x164809['nodeName']['toLowerCase']();
return('input'===_0x2224d3||'button'===_0x2224d3)&&_0x164809['type']===_0xa27a29;

};

},_0x2df928=function(_0x339f40){
return function(_0xc36b0e){
return'form'in _0xc36b0e?_0xc36b0e['parentNode']&&!0x1===_0xc36b0e['disabled']?'label'in _0xc36b0e?'label'in _0xc36b0e['parentNode']?_0xc36b0e['parentNode']['disabled']===_0x339f40:_0xc36b0e['disabled']===_0x339f40:_0xc36b0e['isDisabled']===_0x339f40||_0xc36b0e['isDisabled']!==!_0x339f40&&_0x1eb434(_0xc36b0e)===_0x339f40:_0xc36b0e['disabled']===_0x339f40:'label'in _0xc36b0e&&_0xc36b0e['disabled']===_0x339f40;

};

},_0x2a93b3=function(_0x58cd06){
return _0x18e12c(function(_0x480f1d){
return _0x480f1d=+_0x480f1d,_0x18e12c(function(_0x4427e7,_0x3ca492){
for(var _0x4efc59,_0x4af41f=_0x58cd06([],_0x4427e7['length'],_0x480f1d),_0x14ab99=_0x4af41f['length'];
_0x14ab99--;
)_0x4427e7[_0x4efc59=_0x4af41f[_0x14ab99]]&&(_0x4427e7[_0x4efc59]=!(_0x3ca492[_0x4efc59]=_0x4427e7[_0x4efc59]));

});

});

},_0x3bb29b=function(_0xcae58b){
return _0xcae58b&&'undefined'!=typeof _0xcae58b['getElementsByTagName']&&_0xcae58b;

},_0x154d71=function(){

},_0x413cc8=function(_0xd0ecf3){
for(var _0x136ee5=0x0,_0x541923=_0xd0ecf3['length'],_0x3ad551='';
_0x136ee5<_0x541923;
_0x136ee5++)_0x3ad551+=_0xd0ecf3[_0x136ee5]['value'];
return _0x3ad551;

},_0xce0c6b=function(_0x4c44a1,_0x46ed7c,_0x1f782e){
var _0x135158=_0x46ed7c['dir'],_0x17caa0=_0x46ed7c['next'],_0x37998a=_0x17caa0||_0x135158,_0x119e86=_0x1f782e&&'parentNode'===_0x37998a,_0x23fad0=_0x49f096++;
return _0x46ed7c['first']?function(_0x4860da,_0x2dac86,_0x17d0dd){
for(;
_0x4860da=_0x4860da[_0x135158];
)if(0x1===_0x4860da['nodeType']||_0x119e86)return _0x4c44a1(_0x4860da,_0x2dac86,_0x17d0dd);
return!0x1;

}:function(_0x32f7bc,_0x67574a,_0x3f19c7){
var _0x5ae682,_0x23fd6b,_0xd3b0c6,_0xb5760a=[_0x16d0f5,_0x23fad0];
if(_0x3f19c7)for(;
_0x32f7bc=_0x32f7bc[_0x135158];
){
if((0x1===_0x32f7bc['nodeType']||_0x119e86)&&_0x4c44a1(_0x32f7bc,_0x67574a,_0x3f19c7))return!0x0;

}else for(;
_0x32f7bc=_0x32f7bc[_0x135158];
)if(0x1===_0x32f7bc['nodeType']||_0x119e86)if(_0xd3b0c6=_0x32f7bc[_0x1b1ad4]||(_0x32f7bc[_0x1b1ad4]={

}),_0x23fd6b=_0xd3b0c6[_0x32f7bc['uniqueID']]||(_0xd3b0c6[_0x32f7bc['uniqueID']]={

}),_0x17caa0&&_0x17caa0===_0x32f7bc['nodeName']['toLowerCase']())_0x32f7bc=_0x32f7bc[_0x135158]||_0x32f7bc;
else{
if((_0x5ae682=_0x23fd6b[_0x37998a])&&_0x5ae682[0x0]===_0x16d0f5&&_0x5ae682[0x1]===_0x23fad0)return _0xb5760a[0x2]=_0x5ae682[0x2];
if(_0x23fd6b[_0x37998a]=_0xb5760a,_0xb5760a[0x2]=_0x4c44a1(_0x32f7bc,_0x67574a,_0x3f19c7))return!0x0;

}return!0x1;

};

},_0x2a929d=function(_0x591eaf){
return 0x1<_0x591eaf['length']?function(_0x54b538,_0x5ca840,_0x27520a){
for(var _0x190215=_0x591eaf['length'];
_0x190215--;
)if(!_0x591eaf[_0x190215](_0x54b538,_0x5ca840,_0x27520a))return!0x1;
return!0x0;

}:_0x591eaf[0x0];

},_0xeab93c=function(_0xa01833,_0x5bdbfc,_0x341615,_0x449e6f,_0x96c9ea){
for(var _0x38bb1e,_0x3793b3=[],_0x83d35d=0x0,_0x2cd28c=_0xa01833['length'],_0xbb7c30=null!=_0x5bdbfc;
_0x83d35d<_0x2cd28c;
_0x83d35d++)(_0x38bb1e=_0xa01833[_0x83d35d])&&(_0x341615&&!_0x341615(_0x38bb1e,_0x449e6f,_0x96c9ea)||(_0x3793b3['push'](_0x38bb1e),_0xbb7c30&&_0x5bdbfc['push'](_0x83d35d)));
return _0x3793b3;

},_0x49a358=function(_0x5827e8,_0xd9fc07,_0x61cf88,_0x325392,_0x425777,_0x2bdc9f){
return _0x325392&&!_0x325392[_0x1b1ad4]&&(_0x325392=_0x49a358(_0x325392)),_0x425777&&!_0x425777[_0x1b1ad4]&&(_0x425777=_0x49a358(_0x425777,_0x2bdc9f)),_0x18e12c(function(_0x5200a2,_0x9b0753,_0x48630d,_0x23e0cc){
var _0x17bfe1,_0x1cc72a,_0x400175=[],_0x2b2436=[],_0x274624=_0x9b0753['length'],_0x290468;
if(!(_0x290468=_0x5200a2)){
_0x290468=_0xd9fc07||'*';
for(var _0x27f303=_0x48630d['nodeType']?[_0x48630d]:_0x48630d,_0x97ba36=[],_0x514223=0x0,_0x151440=_0x27f303['length'];
_0x514223<_0x151440;
_0x514223++)_0x1041ac(_0x290468,_0x27f303[_0x514223],_0x97ba36);
_0x290468=_0x97ba36;

}_0x290468=!_0x5827e8||!_0x5200a2&&_0xd9fc07?_0x290468:_0xeab93c(_0x290468,_0x400175,_0x5827e8,_0x48630d,_0x23e0cc);
_0x27f303=_0x61cf88?_0x425777||(_0x5200a2?_0x5827e8:_0x274624||_0x325392)?[]:_0x9b0753:_0x290468;
if(_0x61cf88&&_0x61cf88(_0x290468,_0x27f303,_0x48630d,_0x23e0cc),_0x325392){
_0x17bfe1=_0xeab93c(_0x27f303,_0x2b2436);
_0x325392(_0x17bfe1,[],_0x48630d,_0x23e0cc);
for(_0x48630d=_0x17bfe1['length'];
_0x48630d--;
)(_0x1cc72a=_0x17bfe1[_0x48630d])&&(_0x27f303[_0x2b2436[_0x48630d]]=!(_0x290468[_0x2b2436[_0x48630d]]=_0x1cc72a));

}if(_0x5200a2){
if(_0x425777||_0x5827e8){
if(_0x425777){
_0x17bfe1=[];
for(_0x48630d=_0x27f303['length'];
_0x48630d--;
)(_0x1cc72a=_0x27f303[_0x48630d])&&_0x17bfe1['push'](_0x290468[_0x48630d]=_0x1cc72a);
_0x425777(null,_0x27f303=[],_0x17bfe1,_0x23e0cc);

}for(_0x48630d=_0x27f303['length'];
_0x48630d--;
)(_0x1cc72a=_0x27f303[_0x48630d])&&-0x1<(_0x17bfe1=_0x425777?_0x15bdb6(_0x5200a2,_0x1cc72a):_0x400175[_0x48630d])&&(_0x5200a2[_0x17bfe1]=!(_0x9b0753[_0x17bfe1]=_0x1cc72a));

}
}else _0x27f303=_0xeab93c(_0x27f303===_0x9b0753?_0x27f303['splice'](_0x274624,_0x27f303['length']):_0x27f303),_0x425777?_0x425777(null,_0x9b0753,_0x27f303,_0x23e0cc):_0x47a385['apply'](_0x9b0753,_0x27f303);

});

},_0x2dddba=function(_0x268d70){
var _0x4de3de,_0x28baae,_0xfe4895,_0x3cb7ac=_0x268d70['length'],_0x5a08a3=_0x4fb4cb['relative'][_0x268d70[0x0]['type']];
_0x28baae=_0x5a08a3||_0x4fb4cb['relative']['\x20'];
for(var _0x12309f=_0x5a08a3?0x1:0x0,_0x5814a3=_0xce0c6b(function(_0x3fdc8a){
return _0x3fdc8a===_0x4de3de;

},_0x28baae,!0x0),_0x132dd4=_0xce0c6b(function(_0x415c35){
return-0x1<_0x15bdb6(_0x4de3de,_0x415c35);

},_0x28baae,!0x0),_0xfca13=[function(_0x40ff5a,_0x302752,_0x49b3ad){
_0x40ff5a=!_0x5a08a3&&(_0x49b3ad||_0x302752!==_0x300b0c)||((_0x4de3de=_0x302752)['nodeType']?_0x5814a3(_0x40ff5a,_0x302752,_0x49b3ad):_0x132dd4(_0x40ff5a,_0x302752,_0x49b3ad));
return _0x4de3de=null,_0x40ff5a;

}];
_0x12309f<_0x3cb7ac;
_0x12309f++)if(_0x28baae=_0x4fb4cb['relative'][_0x268d70[_0x12309f]['type']])_0xfca13=[_0xce0c6b(_0x2a929d(_0xfca13),_0x28baae)];
else{
if(_0x28baae=_0x4fb4cb['filter'][_0x268d70[_0x12309f]['type']]['apply'](null,_0x268d70[_0x12309f]['matches']),_0x28baae[_0x1b1ad4]){
for(_0xfe4895=++_0x12309f;
_0xfe4895<_0x3cb7ac&&!_0x4fb4cb['relative'][_0x268d70[_0xfe4895]['type']];
_0xfe4895++);
return _0x49a358(0x1<_0x12309f&&_0x2a929d(_0xfca13),0x1<_0x12309f&&_0x413cc8(_0x268d70['slice'](0x0,_0x12309f-0x1)['concat']({
'value':'\x20'===_0x268d70[_0x12309f-0x2]['type']?'*':''
}))['replace'](_0x1a7562,'$1'),_0x28baae,_0x12309f<_0xfe4895&&_0x2dddba(_0x268d70['slice'](_0x12309f,_0xfe4895)),_0xfe4895<_0x3cb7ac&&_0x2dddba(_0x268d70=_0x268d70['slice'](_0xfe4895)),_0xfe4895<_0x3cb7ac&&_0x413cc8(_0x268d70));

}_0xfca13['push'](_0x28baae);

}return _0x2a929d(_0xfca13);

},_0x18f1b3,_0x3395b6,_0x4fb4cb,_0x15261d,_0x5410cd,_0x21bff7,_0x56f984,_0x984d92,_0x300b0c,_0x533d78,_0x16dc61,_0x4e8e70,_0x36a670,_0x298c49,_0x5d6e3d,_0x1f7883,_0x2c0769,_0x3d8280,_0x113cdf,_0x1b1ad4='sizzle'+0x1*new Date(),_0xc8f211=_0x102cf8['document'],_0x16d0f5=0x0,_0x49f096=0x0,_0x26de97=_0x3633c8(),_0x2156e7=_0x3633c8(),_0x3cf6e1=_0x3633c8(),_0x5da8d1=function(_0x1a9392,_0x5873d1){
return _0x1a9392===_0x5873d1&&(_0x16dc61=!0x0),0x0;

},_0x5b9553={

}['hasOwnProperty'],_0x3e9047=[],_0x285843=_0x3e9047['pop'],_0x1cf7e3=_0x3e9047['push'],_0x47a385=_0x3e9047['push'],_0x535b0a=_0x3e9047['slice'],_0x15bdb6=function(_0x16b55e,_0x22849e){
for(var _0x400ff9=0x0,_0x4606d9=_0x16b55e['length'];
_0x400ff9<_0x4606d9;
_0x400ff9++)if(_0x16b55e[_0x400ff9]===_0x22849e)return _0x400ff9;
return-0x1;

},_0x42d370=/[\x20\t\r\n\f]+/g,_0x1a7562=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x486b9a=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x3c7fcc=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x12372e=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x782c19=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x3b1aac=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x102ba4={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x449b72=/^(?:input|select|textarea|button)$/i,_0x1fba2c=/^h\d$/i,_0x2fba98=/^[^{
]+\{
\s*\[native \w/,_0x1355ca=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x406341=/[+~]/,_0x14cde5=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x3bf603=function(_0x20d614,_0x341e64,_0x288e44){
_0x20d614='0x'+_0x341e64-0x10000;
return _0x20d614!==_0x20d614||_0x288e44?_0x341e64:0x0>_0x20d614?String['fromCharCode'](_0x20d614+0x10000):String['fromCharCode'](_0x20d614>>0xa|0xd800,0x3ff&_0x20d614|0xdc00);

},_0x5c9de7=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x429d31=function(_0x1223b6,_0x2148a1){
return _0x2148a1?' '===_0x1223b6?'�':_0x1223b6['slice'](0x0,-0x1)+'\x5c'+_0x1223b6['charCodeAt'](_0x1223b6['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x1223b6;

},_0x5b0f99=function(){
_0x4e8e70();

},_0x1eb434=_0xce0c6b(function(_0x5ed411){
return!0x0===_0x5ed411['disabled']&&('form'in _0x5ed411||'label'in _0x5ed411);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x47a385['apply'](_0x3e9047=_0x535b0a['call'](_0xc8f211['childNodes']),_0xc8f211['childNodes']),_0x3e9047[_0xc8f211['childNodes']['length']]['nodeType'];

}catch(_0x49c34f){
_0x47a385={
'apply':_0x3e9047['length']?function(_0x28169b,_0x20684d){
_0x1cf7e3['apply'](_0x28169b,_0x535b0a['call'](_0x20684d));

}:function(_0x45f95b,_0x4a120e){
for(var _0x2b8719=_0x45f95b['length'],_0x2d252c=0x0;
_0x45f95b[_0x2b8719++]=_0x4a120e[_0x2d252c++];
);
_0x45f95b['length']=_0x2b8719-0x1;

}
};

}_0x3395b6=_0x1041ac['support']={

};
_0x5410cd=_0x1041ac['isXML']=function(_0x4a33e3){
_0x4a33e3=_0x4a33e3&&(_0x4a33e3['ownerDocument']||_0x4a33e3)['documentElement'];
return!!_0x4a33e3&&'HTML'!==_0x4a33e3['nodeName'];

};
_0x4e8e70=_0x1041ac['setDocument']=function(_0x53f70b){
var _0x1a524e,_0x559e30;
_0x53f70b=_0x53f70b?_0x53f70b['ownerDocument']||_0x53f70b:_0xc8f211;
return _0x53f70b!==_0x36a670&&0x9===_0x53f70b['nodeType']&&_0x53f70b['documentElement']?(_0x36a670=_0x53f70b,_0x298c49=_0x36a670['documentElement'],_0x5d6e3d=!_0x5410cd(_0x36a670),_0xc8f211!==_0x36a670&&(_0x559e30=_0x36a670['defaultView'])&&_0x559e30['top']!==_0x559e30&&(_0x559e30['addEventListener']?_0x559e30['addEventListener']('unload',_0x5b0f99,!0x1):_0x559e30['attachEvent']&&_0x559e30['attachEvent']('onunload',_0x5b0f99)),_0x3395b6['attributes']=_0x34f1a4(function(_0x36c6d3){
return _0x36c6d3['className']='i',!_0x36c6d3['getAttribute']('className');

}),_0x3395b6['getElementsByTagName']=_0x34f1a4(function(_0x4d9063){
return _0x4d9063['appendChild'](_0x36a670['createComment']('')),!_0x4d9063['getElementsByTagName']('*')['length'];

}),_0x3395b6['getElementsByClassName']=_0x2fba98['test'](_0x36a670['getElementsByClassName']),_0x3395b6['getById']=_0x34f1a4(function(_0x5e0df9){
return _0x298c49['appendChild'](_0x5e0df9)['id']=_0x1b1ad4,!_0x36a670['getElementsByName']||!_0x36a670['getElementsByName'](_0x1b1ad4)['length'];

}),_0x3395b6['getById']?(_0x4fb4cb['filter']['ID']=function(_0x56ca64){
var _0x5f8659=_0x56ca64['replace'](_0x14cde5,_0x3bf603);
return function(_0x124440){
return _0x124440['getAttribute']('id')===_0x5f8659;

};

},_0x4fb4cb['find']['ID']=function(_0x315afd,_0x4424a6){
if('undefined'!=typeof _0x4424a6['getElementById']&&_0x5d6e3d){
var _0x3198c8=_0x4424a6['getElementById'](_0x315afd);
return _0x3198c8?[_0x3198c8]:[];

}
}):(_0x4fb4cb['filter']['ID']=function(_0x526d36){
var _0xc2fe2b=_0x526d36['replace'](_0x14cde5,_0x3bf603);
return function(_0x5ee363){
return(_0x5ee363='undefined'!=typeof _0x5ee363['getAttributeNode']&&_0x5ee363['getAttributeNode']('id'))&&_0x5ee363['value']===_0xc2fe2b;

};

},_0x4fb4cb['find']['ID']=function(_0x1c1717,_0x2acbe7){
if('undefined'!=typeof _0x2acbe7['getElementById']&&_0x5d6e3d){
var _0x4666e4,_0x60bc40,_0x3804f7,_0x52e244=_0x2acbe7['getElementById'](_0x1c1717);
if(_0x52e244){
if(_0x4666e4=_0x52e244['getAttributeNode']('id'),_0x4666e4&&_0x4666e4['value']===_0x1c1717)return[_0x52e244];
_0x3804f7=_0x2acbe7['getElementsByName'](_0x1c1717);
for(_0x60bc40=0x0;
_0x52e244=_0x3804f7[_0x60bc40++];
)if(_0x4666e4=_0x52e244['getAttributeNode']('id'),_0x4666e4&&_0x4666e4['value']===_0x1c1717)return[_0x52e244];

}return[];

}
}),_0x4fb4cb['find']['TAG']=_0x3395b6['getElementsByTagName']?function(_0x3047c1,_0x247f61){
return'undefined'!=typeof _0x247f61['getElementsByTagName']?_0x247f61['getElementsByTagName'](_0x3047c1):_0x3395b6['qsa']?_0x247f61['querySelectorAll'](_0x3047c1):void 0x0;

}:function(_0x776375,_0x215078){
var _0x1b53f9,_0x398bba=[],_0x562a25=0x0,_0x4bb296=_0x215078['getElementsByTagName'](_0x776375);
if('*'===_0x776375){
for(;
_0x1b53f9=_0x4bb296[_0x562a25++];
)0x1===_0x1b53f9['nodeType']&&_0x398bba['push'](_0x1b53f9);
return _0x398bba;

}return _0x4bb296;

},_0x4fb4cb['find']['CLASS']=_0x3395b6['getElementsByClassName']&&function(_0x2b7493,_0x299b1e){
if('undefined'!=typeof _0x299b1e['getElementsByClassName']&&_0x5d6e3d)return _0x299b1e['getElementsByClassName'](_0x2b7493);

},_0x2c0769=[],_0x1f7883=[],(_0x3395b6['qsa']=_0x2fba98['test'](_0x36a670['querySelectorAll']))&&(_0x34f1a4(function(_0x45b789){
_0x298c49['appendChild'](_0x45b789)['innerHTML']='<a\x20id=\x27'+_0x1b1ad4+'\x27></a><select\x20id=\x27'+_0x1b1ad4+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x45b789['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x1f7883['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x45b789['querySelectorAll']('[selected]')['length']||_0x1f7883['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x45b789['querySelectorAll']('[id~='+_0x1b1ad4+'-]')['length']||_0x1f7883['push']('~=');
_0x45b789['querySelectorAll'](':checked')['length']||_0x1f7883['push'](':checked');
_0x45b789['querySelectorAll']('a#'+_0x1b1ad4+'+*')['length']||_0x1f7883['push']('.#.+[+~]');

}),_0x34f1a4(function(_0x10b4f1){
_0x10b4f1['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x5db52a=_0x36a670['createElement']('input');
_0x5db52a['setAttribute']('type','hidden');
_0x10b4f1['appendChild'](_0x5db52a)['setAttribute']('name','D');
_0x10b4f1['querySelectorAll']('[name=d]')['length']&&_0x1f7883['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x10b4f1['querySelectorAll'](':enabled')['length']&&_0x1f7883['push'](':enabled',':disabled');
_0x298c49['appendChild'](_0x10b4f1)['disabled']=!0x0;
0x2!==_0x10b4f1['querySelectorAll'](':disabled')['length']&&_0x1f7883['push'](':enabled',':disabled');
_0x10b4f1['querySelectorAll']('*,:x');
_0x1f7883['push'](',.*:');

})),(_0x3395b6['matchesSelector']=_0x2fba98['test'](_0x3d8280=_0x298c49['matches']||_0x298c49['webkitMatchesSelector']||_0x298c49['mozMatchesSelector']||_0x298c49['oMatchesSelector']||_0x298c49['msMatchesSelector']))&&_0x34f1a4(function(_0x54450){
_0x3395b6['disconnectedMatch']=_0x3d8280['call'](_0x54450,'*');
_0x3d8280['call'](_0x54450,'[s!=\x27\x27]:x');
_0x2c0769['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x1f7883=_0x1f7883['length']&&RegExp(_0x1f7883['join']('|')),_0x2c0769=_0x2c0769['length']&&RegExp(_0x2c0769['join']('|')),_0x1a524e=_0x2fba98['test'](_0x298c49['compareDocumentPosition']),_0x113cdf=_0x1a524e||_0x2fba98['test'](_0x298c49['contains'])?function(_0x53fae3,_0x1f8f98){
var _0x39392e=0x9===_0x53fae3['nodeType']?_0x53fae3['documentElement']:_0x53fae3,_0x5e8b50=_0x1f8f98&&_0x1f8f98['parentNode'];
return _0x53fae3===_0x5e8b50||!(!_0x5e8b50||0x1!==_0x5e8b50['nodeType']||!(_0x39392e['contains']?_0x39392e['contains'](_0x5e8b50):_0x53fae3['compareDocumentPosition']&&0x10&_0x53fae3['compareDocumentPosition'](_0x5e8b50)));

}:function(_0x397d9e,_0x552a2a){
if(_0x552a2a)for(;
_0x552a2a=_0x552a2a['parentNode'];
)if(_0x552a2a===_0x397d9e)return!0x0;
return!0x1;

},_0x5da8d1=_0x1a524e?function(_0x19bd06,_0x373745){
if(_0x19bd06===_0x373745)return _0x16dc61=!0x0,0x0;
var _0x4dff40=!_0x19bd06['compareDocumentPosition']-!_0x373745['compareDocumentPosition'];
return _0x4dff40?_0x4dff40:(_0x4dff40=(_0x19bd06['ownerDocument']||_0x19bd06)===(_0x373745['ownerDocument']||_0x373745)?_0x19bd06['compareDocumentPosition'](_0x373745):0x1,0x1&_0x4dff40||!_0x3395b6['sortDetached']&&_0x373745['compareDocumentPosition'](_0x19bd06)===_0x4dff40?_0x19bd06===_0x36a670||_0x19bd06['ownerDocument']===_0xc8f211&&_0x113cdf(_0xc8f211,_0x19bd06)?-0x1:_0x373745===_0x36a670||_0x373745['ownerDocument']===_0xc8f211&&_0x113cdf(_0xc8f211,_0x373745)?0x1:_0x533d78?_0x15bdb6(_0x533d78,_0x19bd06)-_0x15bdb6(_0x533d78,_0x373745):0x0:0x4&_0x4dff40?-0x1:0x1);

}:function(_0x142856,_0x367b77){
if(_0x142856===_0x367b77)return _0x16dc61=!0x0,0x0;
var _0x4dd5b1,_0x5d1fbd=0x0;
_0x4dd5b1=_0x142856['parentNode'];
var _0x5de6a4=_0x367b77['parentNode'],_0x2a98e1=[_0x142856],_0x32491e=[_0x367b77];
if(!_0x4dd5b1||!_0x5de6a4)return _0x142856===_0x36a670?-0x1:_0x367b77===_0x36a670?0x1:_0x4dd5b1?-0x1:_0x5de6a4?0x1:_0x533d78?_0x15bdb6(_0x533d78,_0x142856)-_0x15bdb6(_0x533d78,_0x367b77):0x0;
if(_0x4dd5b1===_0x5de6a4)return _0x167815(_0x142856,_0x367b77);
for(_0x4dd5b1=_0x142856;
_0x4dd5b1=_0x4dd5b1['parentNode'];
)_0x2a98e1['unshift'](_0x4dd5b1);
for(_0x4dd5b1=_0x367b77;
_0x4dd5b1=_0x4dd5b1['parentNode'];
)_0x32491e['unshift'](_0x4dd5b1);
for(;
_0x2a98e1[_0x5d1fbd]===_0x32491e[_0x5d1fbd];
)_0x5d1fbd++;
return _0x5d1fbd?_0x167815(_0x2a98e1[_0x5d1fbd],_0x32491e[_0x5d1fbd]):_0x2a98e1[_0x5d1fbd]===_0xc8f211?-0x1:_0x32491e[_0x5d1fbd]===_0xc8f211?0x1:0x0;

},_0x36a670):_0x36a670;

};
_0x1041ac['matches']=function(_0x420565,_0x43d33d){
return _0x1041ac(_0x420565,null,null,_0x43d33d);

};
_0x1041ac['matchesSelector']=function(_0x1bdbaf,_0x1d429e){
if((_0x1bdbaf['ownerDocument']||_0x1bdbaf)!==_0x36a670&&_0x4e8e70(_0x1bdbaf),_0x1d429e=_0x1d429e['replace'](_0x12372e,'=\x27$1\x27]'),_0x3395b6['matchesSelector']&&_0x5d6e3d&&!_0x3cf6e1[_0x1d429e+'\x20']&&(!_0x2c0769||!_0x2c0769['test'](_0x1d429e))&&(!_0x1f7883||!_0x1f7883['test'](_0x1d429e)))try{
var _0x11ebfc=_0x3d8280['call'](_0x1bdbaf,_0x1d429e);
if(_0x11ebfc||_0x3395b6['disconnectedMatch']||_0x1bdbaf['document']&&0xb!==_0x1bdbaf['document']['nodeType'])return _0x11ebfc;

}catch(_0x5ce86a){

}return 0x0<_0x1041ac(_0x1d429e,_0x36a670,null,[_0x1bdbaf])['length'];

};
_0x1041ac['contains']=function(_0x5083f6,_0x331517){
return(_0x5083f6['ownerDocument']||_0x5083f6)!==_0x36a670&&_0x4e8e70(_0x5083f6),_0x113cdf(_0x5083f6,_0x331517);

};
_0x1041ac['attr']=function(_0x435a74,_0x624ba0){
(_0x435a74['ownerDocument']||_0x435a74)!==_0x36a670&&_0x4e8e70(_0x435a74);
var _0x259a8f=_0x4fb4cb['attrHandle'][_0x624ba0['toLowerCase']()],_0x259a8f=_0x259a8f&&_0x5b9553['call'](_0x4fb4cb['attrHandle'],_0x624ba0['toLowerCase']())?_0x259a8f(_0x435a74,_0x624ba0,!_0x5d6e3d):void 0x0;
return void 0x0!==_0x259a8f?_0x259a8f:_0x3395b6['attributes']||!_0x5d6e3d?_0x435a74['getAttribute'](_0x624ba0):(_0x259a8f=_0x435a74['getAttributeNode'](_0x624ba0))&&_0x259a8f['specified']?_0x259a8f['value']:null;

};
_0x1041ac['escape']=function(_0xe7de1f){
return(_0xe7de1f+'')['replace'](_0x5c9de7,_0x429d31);

};
_0x1041ac['error']=function(_0x3e4266){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x3e4266);

};
_0x1041ac['uniqueSort']=function(_0x5041b2){
var _0x8df355,_0x321e3f=[],_0x3bd6e9=0x0,_0x52a929=0x0;
if(_0x16dc61=!_0x3395b6['detectDuplicates'],_0x533d78=!_0x3395b6['sortStable']&&_0x5041b2['slice'](0x0),_0x5041b2['sort'](_0x5da8d1),_0x16dc61){
for(;
_0x8df355=_0x5041b2[_0x52a929++];
)_0x8df355===_0x5041b2[_0x52a929]&&(_0x3bd6e9=_0x321e3f['push'](_0x52a929));
for(;
_0x3bd6e9--;
)_0x5041b2['splice'](_0x321e3f[_0x3bd6e9],0x1);

}return _0x533d78=null,_0x5041b2;

};
_0x15261d=_0x1041ac['getText']=function(_0x514e94){
var _0x56b889,_0x3d8665='',_0xbe6af7=0x0;
if(_0x56b889=_0x514e94['nodeType'])if(0x1===_0x56b889||0x9===_0x56b889||0xb===_0x56b889){
if('string'==typeof _0x514e94['textContent'])return _0x514e94['textContent'];
for(_0x514e94=_0x514e94['firstChild'];
_0x514e94;
_0x514e94=_0x514e94['nextSibling'])_0x3d8665+=_0x15261d(_0x514e94);

}else{
if(0x3===_0x56b889||0x4===_0x56b889)return _0x514e94['nodeValue'];

}else for(;
_0x56b889=_0x514e94[_0xbe6af7++];
)_0x3d8665+=_0x15261d(_0x56b889);
return _0x3d8665;

};
_0x4fb4cb=_0x1041ac['selectors']={
'cacheLength':0x32,'createPseudo':_0x18e12c,'match':_0x102ba4,'attrHandle':{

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
'ATTR':function(_0x1e7540){
return _0x1e7540[0x1]=_0x1e7540[0x1]['replace'](_0x14cde5,_0x3bf603),_0x1e7540[0x3]=(_0x1e7540[0x3]||_0x1e7540[0x4]||_0x1e7540[0x5]||'')['replace'](_0x14cde5,_0x3bf603),'~='===_0x1e7540[0x2]&&(_0x1e7540[0x3]='\x20'+_0x1e7540[0x3]+'\x20'),_0x1e7540['slice'](0x0,0x4);

},'CHILD':function(_0x239511){
return _0x239511[0x1]=_0x239511[0x1]['toLowerCase'](),'nth'===_0x239511[0x1]['slice'](0x0,0x3)?(_0x239511[0x3]||_0x1041ac['error'](_0x239511[0x0]),_0x239511[0x4]=+(_0x239511[0x4]?_0x239511[0x5]+(_0x239511[0x6]||0x1):0x2*('even'===_0x239511[0x3]||'odd'===_0x239511[0x3])),_0x239511[0x5]=+(_0x239511[0x7]+_0x239511[0x8]||'odd'===_0x239511[0x3])):_0x239511[0x3]&&_0x1041ac['error'](_0x239511[0x0]),_0x239511;

},'PSEUDO':function(_0x2fc273){
var _0x5936d0,_0x58706d=!_0x2fc273[0x6]&&_0x2fc273[0x2];
return _0x102ba4['CHILD']['test'](_0x2fc273[0x0])?null:(_0x2fc273[0x3]?_0x2fc273[0x2]=_0x2fc273[0x4]||_0x2fc273[0x5]||'':_0x58706d&&_0x782c19['test'](_0x58706d)&&(_0x5936d0=_0x21bff7(_0x58706d,!0x0))&&(_0x5936d0=_0x58706d['indexOf'](')',_0x58706d['length']-_0x5936d0)-_0x58706d['length'])&&(_0x2fc273[0x0]=_0x2fc273[0x0]['slice'](0x0,_0x5936d0),_0x2fc273[0x2]=_0x58706d['slice'](0x0,_0x5936d0)),_0x2fc273['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x5d8cc7){
var _0x2a3d0e=_0x5d8cc7['replace'](_0x14cde5,_0x3bf603)['toLowerCase']();
return'*'===_0x5d8cc7?function(){
return!0x0;

}:function(_0xabc731){
return _0xabc731['nodeName']&&_0xabc731['nodeName']['toLowerCase']()===_0x2a3d0e;

};

},'CLASS':function(_0x3f1ea1){
var _0x1d6029=_0x26de97[_0x3f1ea1+'\x20'];
return _0x1d6029||(_0x1d6029=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x3f1ea1+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x26de97(_0x3f1ea1,function(_0x23a15f){
return _0x1d6029['test']('string'==typeof _0x23a15f['className']&&_0x23a15f['className']||'undefined'!=typeof _0x23a15f['getAttribute']&&_0x23a15f['getAttribute']('class')||'');

});

},'ATTR':function(_0x390065,_0x1a3c38,_0x3724ad){
return function(_0x5ce461){
_0x5ce461=_0x1041ac['attr'](_0x5ce461,_0x390065);
return null==_0x5ce461?'!='===_0x1a3c38:!_0x1a3c38||(_0x5ce461+='','='===_0x1a3c38?_0x5ce461===_0x3724ad:'!='===_0x1a3c38?_0x5ce461!==_0x3724ad:'^='===_0x1a3c38?_0x3724ad&&0x0===_0x5ce461['indexOf'](_0x3724ad):'*='===_0x1a3c38?_0x3724ad&&-0x1<_0x5ce461['indexOf'](_0x3724ad):'$='===_0x1a3c38?_0x3724ad&&_0x5ce461['slice'](-_0x3724ad['length'])===_0x3724ad:'~='===_0x1a3c38?-0x1<('\x20'+_0x5ce461['replace'](_0x42d370,'\x20')+'\x20')['indexOf'](_0x3724ad):'|='===_0x1a3c38&&(_0x5ce461===_0x3724ad||_0x5ce461['slice'](0x0,_0x3724ad['length']+0x1)===_0x3724ad+'-'));

};

},'CHILD':function(_0x4fdb4c,_0x570ad7,_0x7d8301,_0x5cc4d9,_0x3a442e){
var _0x5ec356='nth'!==_0x4fdb4c['slice'](0x0,0x3),_0x3d24c3='last'!==_0x4fdb4c['slice'](-0x4),_0xe9dbb3='of-type'===_0x570ad7;
return 0x1===_0x5cc4d9&&0x0===_0x3a442e?function(_0x439c5d){
return!!_0x439c5d['parentNode'];

}:function(_0x4c3088,_0x34cb7a,_0x420404){
var _0x531e4d,_0x249d9d,_0x568d5e,_0x220ffb,_0x37d594,_0x2d48c2;
_0x34cb7a=_0x5ec356!==_0x3d24c3?'nextSibling':'previousSibling';
var _0x215bc1=_0x4c3088['parentNode'],_0x548c8f=_0xe9dbb3&&_0x4c3088['nodeName']['toLowerCase']();
_0x420404=!_0x420404&&!_0xe9dbb3;
var _0x52cfaf=!0x1;
if(_0x215bc1){
if(_0x5ec356){
for(;
_0x34cb7a;
){
for(_0x220ffb=_0x4c3088;
_0x220ffb=_0x220ffb[_0x34cb7a];
)if(_0xe9dbb3?_0x220ffb['nodeName']['toLowerCase']()===_0x548c8f:0x1===_0x220ffb['nodeType'])return!0x1;
_0x2d48c2=_0x34cb7a='only'===_0x4fdb4c&&!_0x2d48c2&&'nextSibling';

}return!0x0;

}if(_0x2d48c2=[_0x3d24c3?_0x215bc1['firstChild']:_0x215bc1['lastChild']],_0x3d24c3&&_0x420404){
_0x220ffb=_0x215bc1;
_0x568d5e=_0x220ffb[_0x1b1ad4]||(_0x220ffb[_0x1b1ad4]={

});
_0x249d9d=_0x568d5e[_0x220ffb['uniqueID']]||(_0x568d5e[_0x220ffb['uniqueID']]={

});
_0x531e4d=_0x249d9d[_0x4fdb4c]||[];
_0x52cfaf=(_0x37d594=_0x531e4d[0x0]===_0x16d0f5&&_0x531e4d[0x1])&&_0x531e4d[0x2];
for(_0x220ffb=_0x37d594&&_0x215bc1['childNodes'][_0x37d594];
_0x220ffb=++_0x37d594&&_0x220ffb&&_0x220ffb[_0x34cb7a]||(_0x52cfaf=_0x37d594=0x0)||_0x2d48c2['pop']();
)if(0x1===_0x220ffb['nodeType']&&++_0x52cfaf&&_0x220ffb===_0x4c3088){
_0x249d9d[_0x4fdb4c]=[_0x16d0f5,_0x37d594,_0x52cfaf];
break;

}
}else if(_0x420404&&(_0x220ffb=_0x4c3088,_0x568d5e=_0x220ffb[_0x1b1ad4]||(_0x220ffb[_0x1b1ad4]={

}),_0x249d9d=_0x568d5e[_0x220ffb['uniqueID']]||(_0x568d5e[_0x220ffb['uniqueID']]={

}),_0x531e4d=_0x249d9d[_0x4fdb4c]||[],_0x37d594=_0x531e4d[0x0]===_0x16d0f5&&_0x531e4d[0x1],_0x52cfaf=_0x37d594),!0x1===_0x52cfaf)for(;
(_0x220ffb=++_0x37d594&&_0x220ffb&&_0x220ffb[_0x34cb7a]||(_0x52cfaf=_0x37d594=0x0)||_0x2d48c2['pop']())&&(!(_0xe9dbb3?_0x220ffb['nodeName']['toLowerCase']()===_0x548c8f:0x1===_0x220ffb['nodeType'])||!++_0x52cfaf||!(_0x420404&&(_0x568d5e=_0x220ffb[_0x1b1ad4]||(_0x220ffb[_0x1b1ad4]={

}),_0x249d9d=_0x568d5e[_0x220ffb['uniqueID']]||(_0x568d5e[_0x220ffb['uniqueID']]={

}),_0x249d9d[_0x4fdb4c]=[_0x16d0f5,_0x52cfaf]),_0x220ffb===_0x4c3088));
);
return _0x52cfaf-=_0x3a442e,_0x52cfaf===_0x5cc4d9||0x0===_0x52cfaf%_0x5cc4d9&&0x0<=_0x52cfaf/_0x5cc4d9;

}
};

},'PSEUDO':function(_0x47173b,_0x54c4e0){
var _0x6b8310,_0xa7b20b=_0x4fb4cb['pseudos'][_0x47173b]||_0x4fb4cb['setFilters'][_0x47173b['toLowerCase']()]||_0x1041ac['error']('unsupported\x20pseudo:\x20'+_0x47173b);
return _0xa7b20b[_0x1b1ad4]?_0xa7b20b(_0x54c4e0):0x1<_0xa7b20b['length']?(_0x6b8310=[_0x47173b,_0x47173b,'',_0x54c4e0],_0x4fb4cb['setFilters']['hasOwnProperty'](_0x47173b['toLowerCase']())?_0x18e12c(function(_0x1ac0e4,_0x3df827){
for(var _0xca3574,_0x1fd916=_0xa7b20b(_0x1ac0e4,_0x54c4e0),_0x2782e2=_0x1fd916['length'];
_0x2782e2--;
)_0xca3574=_0x15bdb6(_0x1ac0e4,_0x1fd916[_0x2782e2]),_0x1ac0e4[_0xca3574]=!(_0x3df827[_0xca3574]=_0x1fd916[_0x2782e2]);

}):function(_0x5a5e4a){
return _0xa7b20b(_0x5a5e4a,0x0,_0x6b8310);

}):_0xa7b20b;

}
},'pseudos':{
'not':_0x18e12c(function(_0x23c4bd){
var _0x3cb1ef=[],_0x36c07e=[],_0xe1df2c=_0x56f984(_0x23c4bd['replace'](_0x1a7562,'$1'));
return _0xe1df2c[_0x1b1ad4]?_0x18e12c(function(_0x27281c,_0x444ff3,_0xd72e5e,_0x4a5f49){
var _0x1ed74d;
_0xd72e5e=_0xe1df2c(_0x27281c,null,_0x4a5f49,[]);
for(_0x4a5f49=_0x27281c['length'];
_0x4a5f49--;
)(_0x1ed74d=_0xd72e5e[_0x4a5f49])&&(_0x27281c[_0x4a5f49]=!(_0x444ff3[_0x4a5f49]=_0x1ed74d));

}):function(_0x9388bc,_0x22c8a2,_0x59760b){
return _0x3cb1ef[0x0]=_0x9388bc,_0xe1df2c(_0x3cb1ef,null,_0x59760b,_0x36c07e),_0x3cb1ef[0x0]=null,!_0x36c07e['pop']();

};

}),'has':_0x18e12c(function(_0x5891b0){
return function(_0x560841){
return 0x0<_0x1041ac(_0x5891b0,_0x560841)['length'];

};

}),'contains':_0x18e12c(function(_0x5bb177){
return _0x5bb177=_0x5bb177['replace'](_0x14cde5,_0x3bf603),function(_0x2d24a7){
return-0x1<(_0x2d24a7['textContent']||_0x2d24a7['innerText']||_0x15261d(_0x2d24a7))['indexOf'](_0x5bb177);

};

}),'lang':_0x18e12c(function(_0x5512a6){
return _0x3b1aac['test'](_0x5512a6||'')||_0x1041ac['error']('unsupported\x20lang:\x20'+_0x5512a6),_0x5512a6=_0x5512a6['replace'](_0x14cde5,_0x3bf603)['toLowerCase'](),function(_0x105e0e){
var _0x1b3009;
do if(_0x1b3009=_0x5d6e3d?_0x105e0e['lang']:_0x105e0e['getAttribute']('xml:lang')||_0x105e0e['getAttribute']('lang'))return _0x1b3009=_0x1b3009['toLowerCase'](),_0x1b3009===_0x5512a6||0x0===_0x1b3009['indexOf'](_0x5512a6+'-');
while((_0x105e0e=_0x105e0e['parentNode'])&&0x1===_0x105e0e['nodeType']);
return!0x1;

};

}),'target':function(_0x3ac9d2){
var _0x5a4747=_0x102cf8['location']&&_0x102cf8['location']['hash'];
return _0x5a4747&&_0x5a4747['slice'](0x1)===_0x3ac9d2['id'];

},'root':function(_0x3de6e2){
return _0x3de6e2===_0x298c49;

},'focus':function(_0x23cfe1){
return _0x23cfe1===_0x36a670['activeElement']&&(!_0x36a670['hasFocus']||_0x36a670['hasFocus']())&&!(!_0x23cfe1['type']&&!_0x23cfe1['href']&&!~_0x23cfe1['tabIndex']);

},'enabled':_0x2df928(!0x1),'disabled':_0x2df928(!0x0),'checked':function(_0xebfb24){
var _0x2579c6=_0xebfb24['nodeName']['toLowerCase']();
return'input'===_0x2579c6&&!!_0xebfb24['checked']||'option'===_0x2579c6&&!!_0xebfb24['selected'];

},'selected':function(_0x1d9b2e){
return _0x1d9b2e['parentNode']&&_0x1d9b2e['parentNode']['selectedIndex'],!0x0===_0x1d9b2e['selected'];

},'empty':function(_0xdf6026){
for(_0xdf6026=_0xdf6026['firstChild'];
_0xdf6026;
_0xdf6026=_0xdf6026['nextSibling'])if(0x6>_0xdf6026['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x2256d2){
return!_0x4fb4cb['pseudos']['empty'](_0x2256d2);

},'header':function(_0x1d3591){
return _0x1fba2c['test'](_0x1d3591['nodeName']);

},'input':function(_0x1dc098){
return _0x449b72['test'](_0x1dc098['nodeName']);

},'button':function(_0x47ba61){
var _0x4170fa=_0x47ba61['nodeName']['toLowerCase']();
return'input'===_0x4170fa&&'button'===_0x47ba61['type']||'button'===_0x4170fa;

},'text':function(_0x243a7c){
var _0x2ac06b;
return'input'===_0x243a7c['nodeName']['toLowerCase']()&&'text'===_0x243a7c['type']&&(null==(_0x2ac06b=_0x243a7c['getAttribute']('type'))||'text'===_0x2ac06b['toLowerCase']());

},'first':_0x2a93b3(function(){
return[0x0];

}),'last':_0x2a93b3(function(_0x579005,_0x40a7c7){
return[_0x40a7c7-0x1];

}),'eq':_0x2a93b3(function(_0x1493b6,_0x22f178,_0x4d16d6){
return[0x0>_0x4d16d6?_0x4d16d6+_0x22f178:_0x4d16d6];

}),'even':_0x2a93b3(function(_0x3d919b,_0x1ff9e1){
for(var _0xd29b76=0x0;
_0xd29b76<_0x1ff9e1;
_0xd29b76+=0x2)_0x3d919b['push'](_0xd29b76);
return _0x3d919b;

}),'odd':_0x2a93b3(function(_0x33c06f,_0x4bc72f){
for(var _0x208747=0x1;
_0x208747<_0x4bc72f;
_0x208747+=0x2)_0x33c06f['push'](_0x208747);
return _0x33c06f;

}),'lt':_0x2a93b3(function(_0xe571e5,_0x323a82,_0x54fcbc){
for(_0x323a82=0x0>_0x54fcbc?_0x54fcbc+_0x323a82:_0x54fcbc;
0x0<=--_0x323a82;
)_0xe571e5['push'](_0x323a82);
return _0xe571e5;

}),'gt':_0x2a93b3(function(_0xf03274,_0x484756,_0x116644){
for(_0x116644=0x0>_0x116644?_0x116644+_0x484756:_0x116644;
++_0x116644<_0x484756;
)_0xf03274['push'](_0x116644);
return _0xf03274;

})
}
};
_0x4fb4cb['pseudos']['nth']=_0x4fb4cb['pseudos']['eq'];
for(_0x18f1b3 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x4fb4cb['pseudos'][_0x18f1b3]=_0x54e298(_0x18f1b3);
for(_0x18f1b3 in{
'submit':!0x0,'reset':!0x0
})_0x4fb4cb['pseudos'][_0x18f1b3]=_0x2f8189(_0x18f1b3);
_0x154d71['prototype']=_0x4fb4cb['filters']=_0x4fb4cb['pseudos'];
_0x4fb4cb['setFilters']=new _0x154d71();
_0x21bff7=_0x1041ac['tokenize']=function(_0x523789,_0x4af36f){
var _0x490ce4,_0x2f3e95,_0x58714c,_0xebed03,_0x2911bd,_0x2efcc4,_0x22e941;
if(_0x2911bd=_0x2156e7[_0x523789+'\x20'])return _0x4af36f?0x0:_0x2911bd['slice'](0x0);
_0x2911bd=_0x523789;
_0x2efcc4=[];
for(_0x22e941=_0x4fb4cb['preFilter'];
_0x2911bd;
){
_0x490ce4&&!(_0x2f3e95=_0x486b9a['exec'](_0x2911bd))||(_0x2f3e95&&(_0x2911bd=_0x2911bd['slice'](_0x2f3e95[0x0]['length'])||_0x2911bd),_0x2efcc4['push'](_0x58714c=[]));
_0x490ce4=!0x1;
(_0x2f3e95=_0x3c7fcc['exec'](_0x2911bd))&&(_0x490ce4=_0x2f3e95['shift'](),_0x58714c['push']({
'value':_0x490ce4,'type':_0x2f3e95[0x0]['replace'](_0x1a7562,'\x20')
}),_0x2911bd=_0x2911bd['slice'](_0x490ce4['length']));
for(_0xebed03 in _0x4fb4cb['filter'])!(_0x2f3e95=_0x102ba4[_0xebed03]['exec'](_0x2911bd))||_0x22e941[_0xebed03]&&!(_0x2f3e95=_0x22e941[_0xebed03](_0x2f3e95))||(_0x490ce4=_0x2f3e95['shift'](),_0x58714c['push']({
'value':_0x490ce4,'type':_0xebed03,'matches':_0x2f3e95
}),_0x2911bd=_0x2911bd['slice'](_0x490ce4['length']));
if(!_0x490ce4)break;

}return _0x4af36f?_0x2911bd['length']:_0x2911bd?_0x1041ac['error'](_0x523789):_0x2156e7(_0x523789,_0x2efcc4)['slice'](0x0);

};
_0xac4ce3=(_0x56f984=_0x1041ac['compile']=function(_0x3b51a7,_0x1fa929){
var _0x553533,_0x26ef8c=[],_0x2989a8=[],_0x2022cc=_0x3cf6e1[_0x3b51a7+'\x20'];
if(!_0x2022cc){
_0x1fa929||(_0x1fa929=_0x21bff7(_0x3b51a7));
for(_0x553533=_0x1fa929['length'];
_0x553533--;
)_0x2022cc=_0x2dddba(_0x1fa929[_0x553533]),_0x2022cc[_0x1b1ad4]?_0x26ef8c['push'](_0x2022cc):_0x2989a8['push'](_0x2022cc);
_0x553533=_0x3cf6e1;
var _0x284871=0x0<_0x26ef8c['length'],_0x5b3afb=0x0<_0x2989a8['length'],_0x2022cc=function(_0x2de93c,_0x373ad7,_0x84518e,_0x30f187,_0x2e898e){
var _0xe08f41,_0x284b6d,_0x3ca499,_0x1bd9f2=0x0,_0x10d506='0',_0xfa82a0=_0x2de93c&&[],_0x389051=[],_0x44c00a=_0x300b0c,_0x3131b6=_0x2de93c||_0x5b3afb&&_0x4fb4cb['find']['TAG']('*',_0x2e898e),_0x5944e5=_0x16d0f5+=null==_0x44c00a?0x1:Math['random']()||0.1,_0x4dfbea=_0x3131b6['length'];
for(_0x2e898e&&(_0x300b0c=_0x373ad7===_0x36a670||_0x373ad7||_0x2e898e);
_0x10d506!==_0x4dfbea&&null!=(_0xe08f41=_0x3131b6[_0x10d506]);
_0x10d506++){
if(_0x5b3afb&&_0xe08f41){
_0x284b6d=0x0;
for(_0x373ad7||_0xe08f41['ownerDocument']===_0x36a670||(_0x4e8e70(_0xe08f41),_0x84518e=!_0x5d6e3d);
_0x3ca499=_0x2989a8[_0x284b6d++];
)if(_0x3ca499(_0xe08f41,_0x373ad7||_0x36a670,_0x84518e)){
_0x30f187['push'](_0xe08f41);
break;

}_0x2e898e&&(_0x16d0f5=_0x5944e5);

}_0x284871&&((_0xe08f41=!_0x3ca499&&_0xe08f41)&&_0x1bd9f2--,_0x2de93c&&_0xfa82a0['push'](_0xe08f41));

}if(_0x1bd9f2+=_0x10d506,_0x284871&&_0x10d506!==_0x1bd9f2){
for(_0x284b6d=0x0;
_0x3ca499=_0x26ef8c[_0x284b6d++];
)_0x3ca499(_0xfa82a0,_0x389051,_0x373ad7,_0x84518e);
if(_0x2de93c){
if(0x0<_0x1bd9f2)for(;
_0x10d506--;
)_0xfa82a0[_0x10d506]||_0x389051[_0x10d506]||(_0x389051[_0x10d506]=_0x285843['call'](_0x30f187));
_0x389051=_0xeab93c(_0x389051);

}_0x47a385['apply'](_0x30f187,_0x389051);
_0x2e898e&&!_0x2de93c&&0x0<_0x389051['length']&&0x1<_0x1bd9f2+_0x26ef8c['length']&&_0x1041ac['uniqueSort'](_0x30f187);

}return _0x2e898e&&(_0x16d0f5=_0x5944e5,_0x300b0c=_0x44c00a),_0xfa82a0;

},_0x2022cc=_0x284871?_0x18e12c(_0x2022cc):_0x2022cc,_0x2022cc=_0x553533(_0x3b51a7,_0x2022cc);
_0x2022cc['selector']=_0x3b51a7;

}return _0x2022cc;

},_0x984d92=_0x1041ac['select']=function(_0x47fbba,_0x2179cd,_0x1fadc1,_0x1550d0){
var _0x13ba4f,_0x4f0f22,_0x108ba3,_0x158e30,_0x510ff1,_0x47dd2a='function'==typeof _0x47fbba&&_0x47fbba,_0x1868c7=!_0x1550d0&&_0x21bff7(_0x47fbba=_0x47dd2a['selector']||_0x47fbba);
if(_0x1fadc1=_0x1fadc1||[],0x1===_0x1868c7['length']){
if(_0x4f0f22=_0x1868c7[0x0]=_0x1868c7[0x0]['slice'](0x0),0x2<_0x4f0f22['length']&&'ID'===(_0x108ba3=_0x4f0f22[0x0])['type']&&0x9===_0x2179cd['nodeType']&&_0x5d6e3d&&_0x4fb4cb['relative'][_0x4f0f22[0x1]['type']]){
if(_0x2179cd=(_0x4fb4cb['find']['ID'](_0x108ba3['matches'][0x0]['replace'](_0x14cde5,_0x3bf603),_0x2179cd)||[])[0x0],!_0x2179cd)return _0x1fadc1;
_0x47dd2a&&(_0x2179cd=_0x2179cd['parentNode']);
_0x47fbba=_0x47fbba['slice'](_0x4f0f22['shift']()['value']['length']);

}for(_0x13ba4f=_0x102ba4['needsContext']['test'](_0x47fbba)?0x0:_0x4f0f22['length'];
_0x13ba4f--&&!(_0x108ba3=_0x4f0f22[_0x13ba4f],_0x4fb4cb['relative'][_0x158e30=_0x108ba3['type']]);
)if((_0x510ff1=_0x4fb4cb['find'][_0x158e30])&&(_0x1550d0=_0x510ff1(_0x108ba3['matches'][0x0]['replace'](_0x14cde5,_0x3bf603),_0x406341['test'](_0x4f0f22[0x0]['type'])&&_0x3bb29b(_0x2179cd['parentNode'])||_0x2179cd))){
if(_0x4f0f22['splice'](_0x13ba4f,0x1),_0x47fbba=_0x1550d0['length']&&_0x413cc8(_0x4f0f22),!_0x47fbba)return _0x47a385['apply'](_0x1fadc1,_0x1550d0),_0x1fadc1;
break;

}
}return(_0x47dd2a||_0x56f984(_0x47fbba,_0x1868c7))(_0x1550d0,_0x2179cd,!_0x5d6e3d,_0x1fadc1,!_0x2179cd||_0x406341['test'](_0x47fbba)&&_0x3bb29b(_0x2179cd['parentNode'])||_0x2179cd),_0x1fadc1;

},_0x3395b6['sortStable']=_0x1b1ad4['split']('')['sort'](_0x5da8d1)['join']('')===_0x1b1ad4,_0x3395b6['detectDuplicates']=!!_0x16dc61,_0x4e8e70(),_0x3395b6['sortDetached']=_0x34f1a4(function(_0x2b4879){
return 0x1&_0x2b4879['compareDocumentPosition'](_0x36a670['createElement']('fieldset'));

}),_0x34f1a4(function(_0x478696){
return _0x478696['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x478696['firstChild']['getAttribute']('href');

})||_0x3aeb40('type|href|height|width',function(_0x491f5f,_0x8ce9eb,_0x343858){
if(!_0x343858)return _0x491f5f['getAttribute'](_0x8ce9eb,'type'===_0x8ce9eb['toLowerCase']()?0x1:0x2);

}),_0x3395b6['attributes']&&_0x34f1a4(function(_0x21576e){
return _0x21576e['innerHTML']='<input/>',_0x21576e['firstChild']['setAttribute']('value',''),''===_0x21576e['firstChild']['getAttribute']('value');

})||_0x3aeb40('value',function(_0x5b8ffa,_0x58e08d,_0x4e92fa){
if(!_0x4e92fa&&'input'===_0x5b8ffa['nodeName']['toLowerCase']())return _0x5b8ffa['defaultValue'];

}),_0x34f1a4(function(_0x4d2c4c){
return null==_0x4d2c4c['getAttribute']('disabled');

})||_0x3aeb40('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x1aa5ca,_0x506dd9,_0x3844a8){
var _0x5223dd;
if(!_0x3844a8)return!0x0===_0x1aa5ca[_0x506dd9]?_0x506dd9['toLowerCase']():(_0x5223dd=_0x1aa5ca['getAttributeNode'](_0x506dd9))&&_0x5223dd['specified']?_0x5223dd['value']:null;

}),_0x1041ac);
_0x1804bf['find']=_0xac4ce3;
_0x1804bf['expr']=_0xac4ce3['selectors'];
_0x1804bf['expr'][':']=_0x1804bf['expr']['pseudos'];
_0x1804bf['uniqueSort']=_0x1804bf['unique']=_0xac4ce3['uniqueSort'];
_0x1804bf['text']=_0xac4ce3['getText'];
_0x1804bf['isXMLDoc']=_0xac4ce3['isXML'];
_0x1804bf['contains']=_0xac4ce3['contains'];
_0x1804bf['escapeSelector']=_0xac4ce3['escape'];
var _0x163948=function(_0xd2a89,_0xf033d2,_0x2f3650){
for(var _0x3fbe81=[],_0x5866a1=void 0x0!==_0x2f3650;
(_0xd2a89=_0xd2a89[_0xf033d2])&&0x9!==_0xd2a89['nodeType'];
)if(0x1===_0xd2a89['nodeType']){
if(_0x5866a1&&_0x1804bf(_0xd2a89)['is'](_0x2f3650))break;
_0x3fbe81['push'](_0xd2a89);

}return _0x3fbe81;

},_0x366711=function(_0x56193a,_0x374645){
for(var _0x5d669d=[];
_0x56193a;
_0x56193a=_0x56193a['nextSibling'])0x1===_0x56193a['nodeType']&&_0x56193a!==_0x374645&&_0x5d669d['push'](_0x56193a);
return _0x5d669d;

},_0x2d2ea3=_0x1804bf['expr']['match']['needsContext'],_0x396609=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x784c79=/^.[^:#\[\.,]*$/;
_0x1804bf['filter']=function(_0x3ebd54,_0x2e39ad,_0x119842){
var _0x3618fb=_0x2e39ad[0x0];
return _0x119842&&(_0x3ebd54=':not('+_0x3ebd54+')'),0x1===_0x2e39ad['length']&&0x1===_0x3618fb['nodeType']?_0x1804bf['find']['matchesSelector'](_0x3618fb,_0x3ebd54)?[_0x3618fb]:[]:_0x1804bf['find']['matches'](_0x3ebd54,_0x1804bf['grep'](_0x2e39ad,function(_0x2fe01d){
return 0x1===_0x2fe01d['nodeType'];

}));

};
_0x1804bf['fn']['extend']({
'find':function(_0x5cb5ab){
var _0x49972a,_0x521501,_0x329ac8=this['length'],_0x354f2b=this;
if('string'!=typeof _0x5cb5ab)return this['pushStack'](_0x1804bf(_0x5cb5ab)['filter'](function(){
for(_0x49972a=0x0;
_0x49972a<_0x329ac8;
_0x49972a++)if(_0x1804bf['contains'](_0x354f2b[_0x49972a],this))return!0x0;

}));
_0x521501=this['pushStack']([]);
for(_0x49972a=0x0;
_0x49972a<_0x329ac8;
_0x49972a++)_0x1804bf['find'](_0x5cb5ab,_0x354f2b[_0x49972a],_0x521501);
return 0x1<_0x329ac8?_0x1804bf['uniqueSort'](_0x521501):_0x521501;

},'filter':function(_0x24540b){
return this['pushStack'](_0x57eeca(this,_0x24540b||[],!0x1));

},'not':function(_0x4b76da){
return this['pushStack'](_0x57eeca(this,_0x4b76da||[],!0x0));

},'is':function(_0x103a1b){
return!!_0x57eeca(this,'string'==typeof _0x103a1b&&_0x2d2ea3['test'](_0x103a1b)?_0x1804bf(_0x103a1b):_0x103a1b||[],!0x1)['length'];

}
});
var _0x341968,_0x31532e=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x1804bf['fn']['init']=function(_0x582d8f,_0x4a30ea,_0x2e3466){
var _0x2b9b31,_0x12e338;
if(!_0x582d8f)return this;
if(_0x2e3466=_0x2e3466||_0x341968,'string'==typeof _0x582d8f){
if(_0x2b9b31='<'===_0x582d8f[0x0]&&'>'===_0x582d8f[_0x582d8f['length']-0x1]&&0x3<=_0x582d8f['length']?[null,_0x582d8f,null]:_0x31532e['exec'](_0x582d8f),!_0x2b9b31||!_0x2b9b31[0x1]&&_0x4a30ea)return!_0x4a30ea||_0x4a30ea['jquery']?(_0x4a30ea||_0x2e3466)['find'](_0x582d8f):this['constructor'](_0x4a30ea)['find'](_0x582d8f);
if(_0x2b9b31[0x1]){
if(_0x4a30ea=_0x4a30ea instanceof _0x1804bf?_0x4a30ea[0x0]:_0x4a30ea,_0x1804bf['merge'](this,_0x1804bf['parseHTML'](_0x2b9b31[0x1],_0x4a30ea&&_0x4a30ea['nodeType']?_0x4a30ea['ownerDocument']||_0x4a30ea:_0x433c0e,!0x0)),_0x396609['test'](_0x2b9b31[0x1])&&_0x1804bf['isPlainObject'](_0x4a30ea))for(_0x2b9b31 in _0x4a30ea)_0x1804bf['isFunction'](this[_0x2b9b31])?this[_0x2b9b31](_0x4a30ea[_0x2b9b31]):this['attr'](_0x2b9b31,_0x4a30ea[_0x2b9b31]);
return this;

}return _0x12e338=_0x433c0e['getElementById'](_0x2b9b31[0x2]),_0x12e338&&(this[0x0]=_0x12e338,this['length']=0x1),this;

}return _0x582d8f['nodeType']?(this[0x0]=_0x582d8f,this['length']=0x1,this):_0x1804bf['isFunction'](_0x582d8f)?void 0x0!==_0x2e3466['ready']?_0x2e3466['ready'](_0x582d8f):_0x582d8f(_0x1804bf):_0x1804bf['makeArray'](_0x582d8f,this);

})['prototype']=_0x1804bf['fn'];
_0x341968=_0x1804bf(_0x433c0e);
var _0x5eed35=/^(?:parents|prev(?:Until|All))/,_0x5eebd1={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x1804bf['fn']['extend']({
'has':function(_0x55e5ea){
var _0x5cecae=_0x1804bf(_0x55e5ea,this),_0x2023bc=_0x5cecae['length'];
return this['filter'](function(){
for(var _0x1f9a95=0x0;
_0x1f9a95<_0x2023bc;
_0x1f9a95++)if(_0x1804bf['contains'](this,_0x5cecae[_0x1f9a95]))return!0x0;

});

},'closest':function(_0x3546e2,_0x454ea2){
var _0x40d4e8,_0x4b5d08=0x0,_0x46ecc0=this['length'],_0x555171=[],_0x2224d5='string'!=typeof _0x3546e2&&_0x1804bf(_0x3546e2);
if(!_0x2d2ea3['test'](_0x3546e2))for(;
_0x4b5d08<_0x46ecc0;
_0x4b5d08++)for(_0x40d4e8=this[_0x4b5d08];
_0x40d4e8&&_0x40d4e8!==_0x454ea2;
_0x40d4e8=_0x40d4e8['parentNode'])if(0xb>_0x40d4e8['nodeType']&&(_0x2224d5?-0x1<_0x2224d5['index'](_0x40d4e8):0x1===_0x40d4e8['nodeType']&&_0x1804bf['find']['matchesSelector'](_0x40d4e8,_0x3546e2))){
_0x555171['push'](_0x40d4e8);
break;

}return this['pushStack'](0x1<_0x555171['length']?_0x1804bf['uniqueSort'](_0x555171):_0x555171);

},'index':function(_0x158f98){
return _0x158f98?'string'==typeof _0x158f98?_0x399d44['call'](_0x1804bf(_0x158f98),this[0x0]):_0x399d44['call'](this,_0x158f98['jquery']?_0x158f98[0x0]:_0x158f98):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x31d872,_0x32bdae){
return this['pushStack'](_0x1804bf['uniqueSort'](_0x1804bf['merge'](this['get'](),_0x1804bf(_0x31d872,_0x32bdae))));

},'addBack':function(_0x1ab44e){
return this['add'](null==_0x1ab44e?this['prevObject']:this['prevObject']['filter'](_0x1ab44e));

}
});
_0x1804bf['each']({
'parent':function(_0x2335c3){
return(_0x2335c3=_0x2335c3['parentNode'])&&0xb!==_0x2335c3['nodeType']?_0x2335c3:null;

},'parents':function(_0x4b3752){
return _0x163948(_0x4b3752,'parentNode');

},'parentsUntil':function(_0x111fc2,_0x778e13,_0x16c34f){
return _0x163948(_0x111fc2,'parentNode',_0x16c34f);

},'next':function(_0x64920a){
return _0x45e5ea(_0x64920a,'nextSibling');

},'prev':function(_0x3b08b7){
return _0x45e5ea(_0x3b08b7,'previousSibling');

},'nextAll':function(_0x43d264){
return _0x163948(_0x43d264,'nextSibling');

},'prevAll':function(_0x3d236f){
return _0x163948(_0x3d236f,'previousSibling');

},'nextUntil':function(_0x3a56c6,_0x198230,_0x2f7093){
return _0x163948(_0x3a56c6,'nextSibling',_0x2f7093);

},'prevUntil':function(_0xde32eb,_0x13e3cc,_0x204e2b){
return _0x163948(_0xde32eb,'previousSibling',_0x204e2b);

},'siblings':function(_0x4a14aa){
return _0x366711((_0x4a14aa['parentNode']||{

})['firstChild'],_0x4a14aa);

},'children':function(_0x477238){
return _0x366711(_0x477238['firstChild']);

},'contents':function(_0xdd4145){
return _0x510157(_0xdd4145,'iframe')?_0xdd4145['contentDocument']:(_0x510157(_0xdd4145,'template')&&(_0xdd4145=_0xdd4145['content']||_0xdd4145),_0x1804bf['merge']([],_0xdd4145['childNodes']));

}
},function(_0x5d761f,_0x52f040){
_0x1804bf['fn'][_0x5d761f]=function(_0x3327a2,_0x14080b){
var _0x215eaf=_0x1804bf['map'](this,_0x52f040,_0x3327a2);
return'Until'!==_0x5d761f['slice'](-0x5)&&(_0x14080b=_0x3327a2),_0x14080b&&'string'==typeof _0x14080b&&(_0x215eaf=_0x1804bf['filter'](_0x14080b,_0x215eaf)),0x1<this['length']&&(_0x5eebd1[_0x5d761f]||_0x1804bf['uniqueSort'](_0x215eaf),_0x5eed35['test'](_0x5d761f)&&_0x215eaf['reverse']()),this['pushStack'](_0x215eaf);

};

});
var _0x26fc30=/[^\x20\t\r\n\f]+/g;
_0x1804bf['Callbacks']=function(_0x1dff05){
var _0x8d82c4;
if('string'==typeof _0x1dff05){
var _0x168709={

};
_0x8d82c4=(_0x1804bf['each'](_0x1dff05['match'](_0x26fc30)||[],function(_0x1dc2ec,_0x5daf3d){
_0x168709[_0x5daf3d]=!0x0;

}),_0x168709);

}else _0x8d82c4=_0x1804bf['extend']({

},_0x1dff05);
_0x1dff05=_0x8d82c4;
var _0x360dab,_0x56393e,_0x135b1a,_0x521be7,_0x2f6bfe=[],_0x1abff4=[],_0x2e13dd=-0x1,_0x1a7747=function(){
_0x521be7=_0x521be7||_0x1dff05['once'];
for(_0x135b1a=_0x360dab=!0x0;
_0x1abff4['length'];
_0x2e13dd=-0x1)for(_0x56393e=_0x1abff4['shift']();
++_0x2e13dd<_0x2f6bfe['length'];
)!0x1===_0x2f6bfe[_0x2e13dd]['apply'](_0x56393e[0x0],_0x56393e[0x1])&&_0x1dff05['stopOnFalse']&&(_0x2e13dd=_0x2f6bfe['length'],_0x56393e=!0x1);
_0x1dff05['memory']||(_0x56393e=!0x1);
_0x360dab=!0x1;
_0x521be7&&(_0x2f6bfe=_0x56393e?[]:'');

},_0x418f74={
'add':function(){
return _0x2f6bfe&&(_0x56393e&&!_0x360dab&&(_0x2e13dd=_0x2f6bfe['length']-0x1,_0x1abff4['push'](_0x56393e)),function _0x1525d8(_0x3788e8){
_0x1804bf['each'](_0x3788e8,function(_0x30f92b,_0x249047){
_0x1804bf['isFunction'](_0x249047)?_0x1dff05['unique']&&_0x418f74['has'](_0x249047)||_0x2f6bfe['push'](_0x249047):_0x249047&&_0x249047['length']&&'string'!==_0x1804bf['type'](_0x249047)&&_0x1525d8(_0x249047);

});

}(arguments),_0x56393e&&!_0x360dab&&_0x1a7747()),this;

},'remove':function(){
return _0x1804bf['each'](arguments,function(_0x376fbf,_0x21c591){
for(var _0x2f6a8a;
-0x1<(_0x2f6a8a=_0x1804bf['inArray'](_0x21c591,_0x2f6bfe,_0x2f6a8a));
)_0x2f6bfe['splice'](_0x2f6a8a,0x1),_0x2f6a8a<=_0x2e13dd&&_0x2e13dd--;

}),this;

},'has':function(_0x299d7b){
return _0x299d7b?-0x1<_0x1804bf['inArray'](_0x299d7b,_0x2f6bfe):0x0<_0x2f6bfe['length'];

},'empty':function(){
return _0x2f6bfe&&(_0x2f6bfe=[]),this;

},'disable':function(){
return _0x521be7=_0x1abff4=[],_0x2f6bfe=_0x56393e='',this;

},'disabled':function(){
return!_0x2f6bfe;

},'lock':function(){
return _0x521be7=_0x1abff4=[],_0x56393e||_0x360dab||(_0x2f6bfe=_0x56393e=''),this;

},'locked':function(){
return!!_0x521be7;

},'fireWith':function(_0x3575ab,_0x8a4008){
return _0x521be7||(_0x8a4008=_0x8a4008||[],_0x8a4008=[_0x3575ab,_0x8a4008['slice']?_0x8a4008['slice']():_0x8a4008],_0x1abff4['push'](_0x8a4008),_0x360dab||_0x1a7747()),this;

},'fire':function(){
return _0x418f74['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x135b1a;

}
};
return _0x418f74;

};
_0x1804bf['extend']({
'Deferred':function(_0x3d1966){
var _0x493495=[['notify','progress',_0x1804bf['Callbacks']('memory'),_0x1804bf['Callbacks']('memory'),0x2],['resolve','done',_0x1804bf['Callbacks']('once\x20memory'),_0x1804bf['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x1804bf['Callbacks']('once\x20memory'),_0x1804bf['Callbacks']('once\x20memory'),0x1,'rejected']],_0x3c0e4e='pending',_0x3f9217={
'state':function(){
return _0x3c0e4e;

},'always':function(){
return _0x5913bd['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4b1224){
return _0x3f9217['then'](null,_0x4b1224);

},'pipe':function(){
var _0x482d12=arguments;
return _0x1804bf['Deferred'](function(_0x4034a4){
_0x1804bf['each'](_0x493495,function(_0x1bb7fd,_0xa08fe){
var _0x137c34=_0x1804bf['isFunction'](_0x482d12[_0xa08fe[0x4]])&&_0x482d12[_0xa08fe[0x4]];
_0x5913bd[_0xa08fe[0x1]](function(){
var _0x43d8ed=_0x137c34&&_0x137c34['apply'](this,arguments);
_0x43d8ed&&_0x1804bf['isFunction'](_0x43d8ed['promise'])?_0x43d8ed['promise']()['progress'](_0x4034a4['notify'])['done'](_0x4034a4['resolve'])['fail'](_0x4034a4['reject']):_0x4034a4[_0xa08fe[0x0]+'With'](this,_0x137c34?[_0x43d8ed]:arguments);

});

});
_0x482d12=null;

})['promise']();

},'then':function(_0x123e9a,_0x3acab8,_0x1c33a7){
function _0x3eb041(_0x2f28bc,_0x3d3c09,_0x5e82bb,_0x572309){
return function(){
var _0x214e50=this,_0x17e156=arguments,_0x35a583=function(){
var _0x1a67a3,_0x123878;
if(!(_0x2f28bc<_0x4d2fba)){
if(_0x1a67a3=_0x5e82bb['apply'](_0x214e50,_0x17e156),_0x1a67a3===_0x3d3c09['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x123878=_0x1a67a3&&('object'==typeof _0x1a67a3||'function'==typeof _0x1a67a3)&&_0x1a67a3['then'];
_0x1804bf['isFunction'](_0x123878)?_0x572309?_0x123878['call'](_0x1a67a3,_0x3eb041(_0x4d2fba,_0x3d3c09,_0x19614f,_0x572309),_0x3eb041(_0x4d2fba,_0x3d3c09,_0x2441d2,_0x572309)):(_0x4d2fba++,_0x123878['call'](_0x1a67a3,_0x3eb041(_0x4d2fba,_0x3d3c09,_0x19614f,_0x572309),_0x3eb041(_0x4d2fba,_0x3d3c09,_0x2441d2,_0x572309),_0x3eb041(_0x4d2fba,_0x3d3c09,_0x19614f,_0x3d3c09['notifyWith']))):(_0x5e82bb!==_0x19614f&&(_0x214e50=void 0x0,_0x17e156=[_0x1a67a3]),(_0x572309||_0x3d3c09['resolveWith'])(_0x214e50,_0x17e156));

}
},_0x4dea5b=_0x572309?_0x35a583:function(){
try{
_0x35a583();

}catch(_0x25f12e){
_0x1804bf['Deferred']['exceptionHook']&&_0x1804bf['Deferred']['exceptionHook'](_0x25f12e,_0x4dea5b['stackTrace']),_0x2f28bc+0x1>=_0x4d2fba&&(_0x5e82bb!==_0x2441d2&&(_0x214e50=void 0x0,_0x17e156=[_0x25f12e]),_0x3d3c09['rejectWith'](_0x214e50,_0x17e156));

}
};
_0x2f28bc?_0x4dea5b():(_0x1804bf['Deferred']['getStackHook']&&(_0x4dea5b['stackTrace']=_0x1804bf['Deferred']['getStackHook']()),_0x487e8e['setTimeout'](_0x4dea5b));

};

}var _0x4d2fba=0x0;
return _0x1804bf['Deferred'](function(_0x2afd2e){
_0x493495[0x0][0x3]['add'](_0x3eb041(0x0,_0x2afd2e,_0x1804bf['isFunction'](_0x1c33a7)?_0x1c33a7:_0x19614f,_0x2afd2e['notifyWith']));
_0x493495[0x1][0x3]['add'](_0x3eb041(0x0,_0x2afd2e,_0x1804bf['isFunction'](_0x123e9a)?_0x123e9a:_0x19614f));
_0x493495[0x2][0x3]['add'](_0x3eb041(0x0,_0x2afd2e,_0x1804bf['isFunction'](_0x3acab8)?_0x3acab8:_0x2441d2));

})['promise']();

},'promise':function(_0x335a4b){
return null!=_0x335a4b?_0x1804bf['extend'](_0x335a4b,_0x3f9217):_0x3f9217;

}
},_0x5913bd={

};
return _0x1804bf['each'](_0x493495,function(_0x11ba91,_0x26b941){
var _0x5352d3=_0x26b941[0x2],_0x548024=_0x26b941[0x5];
_0x3f9217[_0x26b941[0x1]]=_0x5352d3['add'];
_0x548024&&_0x5352d3['add'](function(){
_0x3c0e4e=_0x548024;

},_0x493495[0x3-_0x11ba91][0x2]['disable'],_0x493495[0x0][0x2]['lock']);
_0x5352d3['add'](_0x26b941[0x3]['fire']);
_0x5913bd[_0x26b941[0x0]]=function(){
return _0x5913bd[_0x26b941[0x0]+'With'](this===_0x5913bd?void 0x0:this,arguments),this;

};
_0x5913bd[_0x26b941[0x0]+'With']=_0x5352d3['fireWith'];

}),_0x3f9217['promise'](_0x5913bd),_0x3d1966&&_0x3d1966['call'](_0x5913bd,_0x5913bd),_0x5913bd;

},'when':function(_0x2343e4){
var _0x177e25=arguments['length'],_0x3cb3b1=_0x177e25,_0x522e71=Array(_0x3cb3b1),_0x420707=_0x5dc408['call'](arguments),_0x3b592e=_0x1804bf['Deferred'](),_0x1c32bc=function(_0x5d18fe){
return function(_0x1054da){
_0x522e71[_0x5d18fe]=this;
_0x420707[_0x5d18fe]=0x1<arguments['length']?_0x5dc408['call'](arguments):_0x1054da;
--_0x177e25||_0x3b592e['resolveWith'](_0x522e71,_0x420707);

};

};
if(0x1>=_0x177e25&&(_0x1a8526(_0x2343e4,_0x3b592e['done'](_0x1c32bc(_0x3cb3b1))['resolve'],_0x3b592e['reject'],!_0x177e25),'pending'===_0x3b592e['state']()||_0x1804bf['isFunction'](_0x420707[_0x3cb3b1]&&_0x420707[_0x3cb3b1]['then'])))return _0x3b592e['then']();
for(;
_0x3cb3b1--;
)_0x1a8526(_0x420707[_0x3cb3b1],_0x1c32bc(_0x3cb3b1),_0x3b592e['reject']);
return _0x3b592e['promise']();

}
});
var _0x3b09d1=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x1804bf['Deferred']['exceptionHook']=function(_0x4b2c98,_0x361548){
_0x487e8e['console']&&_0x487e8e['console']['warn']&&_0x4b2c98&&_0x3b09d1['test'](_0x4b2c98['name'])&&_0x487e8e['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4b2c98['message'],_0x4b2c98['stack'],_0x361548);

};
_0x1804bf['readyException']=function(_0x43e8fe){
_0x487e8e['setTimeout'](function(){
throw _0x43e8fe;

});

};
var _0x5ee7a7=_0x1804bf['Deferred']();
_0x1804bf['fn']['ready']=function(_0x5453b9){
return _0x5ee7a7['then'](_0x5453b9)['catch'](function(_0x2d5765){
_0x1804bf['readyException'](_0x2d5765);

}),this;

};
_0x1804bf['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x726137){
(!0x0===_0x726137?--_0x1804bf['readyWait']:_0x1804bf['isReady'])||(_0x1804bf['isReady']=!0x0,!0x0!==_0x726137&&0x0<--_0x1804bf['readyWait']||_0x5ee7a7['resolveWith'](_0x433c0e,[_0x1804bf]));

}
});
_0x1804bf['ready']['then']=_0x5ee7a7['then'];
'complete'===_0x433c0e['readyState']||'loading'!==_0x433c0e['readyState']&&!_0x433c0e['documentElement']['doScroll']?_0x487e8e['setTimeout'](_0x1804bf['ready']):(_0x433c0e['addEventListener']('DOMContentLoaded',_0x76efe5),_0x487e8e['addEventListener']('load',_0x76efe5));
var _0x5f34d2=function(_0x332a6e,_0x3dd2ef,_0x4e9314,_0xc5b89e,_0x42f4ca,_0x2b1c16,_0x4deec4){
var _0x1eaca3=0x0,_0x49b444=_0x332a6e['length'],_0x7e0d=null==_0x4e9314;
if('object'===_0x1804bf['type'](_0x4e9314))for(_0x1eaca3 in(_0x42f4ca=!0x0,_0x4e9314))_0x5f34d2(_0x332a6e,_0x3dd2ef,_0x1eaca3,_0x4e9314[_0x1eaca3],!0x0,_0x2b1c16,_0x4deec4);
else if(void 0x0!==_0xc5b89e&&(_0x42f4ca=!0x0,_0x1804bf['isFunction'](_0xc5b89e)||(_0x4deec4=!0x0),_0x7e0d&&(_0x4deec4?(_0x3dd2ef['call'](_0x332a6e,_0xc5b89e),_0x3dd2ef=null):(_0x7e0d=_0x3dd2ef,_0x3dd2ef=function(_0x27efca,_0x477ff1,_0x33a496){
return _0x7e0d['call'](_0x1804bf(_0x27efca),_0x33a496);

})),_0x3dd2ef))for(;
_0x1eaca3<_0x49b444;
_0x1eaca3++)_0x3dd2ef(_0x332a6e[_0x1eaca3],_0x4e9314,_0x4deec4?_0xc5b89e:_0xc5b89e['call'](_0x332a6e[_0x1eaca3],_0x1eaca3,_0x3dd2ef(_0x332a6e[_0x1eaca3],_0x4e9314)));
return _0x42f4ca?_0x332a6e:_0x7e0d?_0x3dd2ef['call'](_0x332a6e):_0x49b444?_0x3dd2ef(_0x332a6e[0x0],_0x4e9314):_0x2b1c16;

},_0x194682=function(_0xbc1bda){
return 0x1===_0xbc1bda['nodeType']||0x9===_0xbc1bda['nodeType']||!+_0xbc1bda['nodeType'];

};
_0x3de287['uid']=0x1;
_0x3de287['prototype']={
'cache':function(_0x46a6df){
var _0x3fa562=_0x46a6df[this['expando']];
return _0x3fa562||(_0x3fa562={

},_0x194682(_0x46a6df)&&(_0x46a6df['nodeType']?_0x46a6df[this['expando']]=_0x3fa562:Object['defineProperty'](_0x46a6df,this['expando'],{
'value':_0x3fa562,'configurable':!0x0
}))),_0x3fa562;

},'set':function(_0x1d6610,_0x4d58ba,_0x8db364){
var _0x48624b;
_0x1d6610=this['cache'](_0x1d6610);
if('string'==typeof _0x4d58ba)_0x1d6610[_0x1804bf['camelCase'](_0x4d58ba)]=_0x8db364;
else for(_0x48624b in _0x4d58ba)_0x1d6610[_0x1804bf['camelCase'](_0x48624b)]=_0x4d58ba[_0x48624b];
return _0x1d6610;

},'get':function(_0x43c61a,_0x42a4ec){
return void 0x0===_0x42a4ec?this['cache'](_0x43c61a):_0x43c61a[this['expando']]&&_0x43c61a[this['expando']][_0x1804bf['camelCase'](_0x42a4ec)];

},'access':function(_0x1eec3f,_0x553ab1,_0x3c10df){
return void 0x0===_0x553ab1||_0x553ab1&&'string'==typeof _0x553ab1&&void 0x0===_0x3c10df?this['get'](_0x1eec3f,_0x553ab1):(this['set'](_0x1eec3f,_0x553ab1,_0x3c10df),void 0x0!==_0x3c10df?_0x3c10df:_0x553ab1);

},'remove':function(_0x7b3103,_0x184e88){
var _0x5790f7,_0x4c91eb=_0x7b3103[this['expando']];
if(void 0x0!==_0x4c91eb){
if(void 0x0!==_0x184e88){
Array['isArray'](_0x184e88)?_0x184e88=_0x184e88['map'](_0x1804bf['camelCase']):(_0x184e88=_0x1804bf['camelCase'](_0x184e88),_0x184e88=_0x184e88 in _0x4c91eb?[_0x184e88]:_0x184e88['match'](_0x26fc30)||[]);
for(_0x5790f7=_0x184e88['length'];
_0x5790f7--;
)delete _0x4c91eb[_0x184e88[_0x5790f7]];

}(void 0x0===_0x184e88||_0x1804bf['isEmptyObject'](_0x4c91eb))&&(_0x7b3103['nodeType']?_0x7b3103[this['expando']]=void 0x0:delete _0x7b3103[this['expando']]);

}
},'hasData':function(_0x820f87){
_0x820f87=_0x820f87[this['expando']];
return void 0x0!==_0x820f87&&!_0x1804bf['isEmptyObject'](_0x820f87);

}
};
var _0x5784cd=new _0x3de287(),_0x599037=new _0x3de287(),_0x2a4739=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x835896=/[A-Z]/g;
_0x1804bf['extend']({
'hasData':function(_0x491b56){
return _0x599037['hasData'](_0x491b56)||_0x5784cd['hasData'](_0x491b56);

},'data':function(_0x46ca7e,_0x29c927,_0x5f1033){
return _0x599037['access'](_0x46ca7e,_0x29c927,_0x5f1033);

},'removeData':function(_0x4798f2,_0x220173){
_0x599037['remove'](_0x4798f2,_0x220173);

},'_data':function(_0x535ff9,_0x147eea,_0x19207d){
return _0x5784cd['access'](_0x535ff9,_0x147eea,_0x19207d);

},'_removeData':function(_0x798dd,_0x343817){
_0x5784cd['remove'](_0x798dd,_0x343817);

}
});
_0x1804bf['fn']['extend']({
'data':function(_0x1365a0,_0x47613d){
var _0x2e30ab,_0x2e66eb,_0x2bd3a4,_0x5e3cdb=this[0x0],_0x182fdc=_0x5e3cdb&&_0x5e3cdb['attributes'];
if(void 0x0===_0x1365a0){
if(this['length']&&(_0x2bd3a4=_0x599037['get'](_0x5e3cdb),0x1===_0x5e3cdb['nodeType']&&!_0x5784cd['get'](_0x5e3cdb,'hasDataAttrs'))){
for(_0x2e30ab=_0x182fdc['length'];
_0x2e30ab--;
)_0x182fdc[_0x2e30ab]&&(_0x2e66eb=_0x182fdc[_0x2e30ab]['name'],0x0===_0x2e66eb['indexOf']('data-')&&(_0x2e66eb=_0x1804bf['camelCase'](_0x2e66eb['slice'](0x5)),_0x309a36(_0x5e3cdb,_0x2e66eb,_0x2bd3a4[_0x2e66eb])));
_0x5784cd['set'](_0x5e3cdb,'hasDataAttrs',!0x0);

}return _0x2bd3a4;

}return'object'==typeof _0x1365a0?this['each'](function(){
_0x599037['set'](this,_0x1365a0);

}):_0x5f34d2(this,function(_0x423d27){
var _0x179e32;
if(_0x5e3cdb&&void 0x0===_0x423d27){
if((_0x179e32=_0x599037['get'](_0x5e3cdb,_0x1365a0),void 0x0!==_0x179e32)||(_0x179e32=_0x309a36(_0x5e3cdb,_0x1365a0),void 0x0!==_0x179e32))return _0x179e32;

}else this['each'](function(){
_0x599037['set'](this,_0x1365a0,_0x423d27);

});

},null,_0x47613d,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x1909ff){
return this['each'](function(){
_0x599037['remove'](this,_0x1909ff);

});

}
});
_0x1804bf['extend']({
'queue':function(_0x2ba424,_0x3a5339,_0x1804cc){
var _0x126d2e;
if(_0x2ba424)return _0x3a5339=(_0x3a5339||'fx')+'queue',_0x126d2e=_0x5784cd['get'](_0x2ba424,_0x3a5339),_0x1804cc&&(!_0x126d2e||Array['isArray'](_0x1804cc)?_0x126d2e=_0x5784cd['access'](_0x2ba424,_0x3a5339,_0x1804bf['makeArray'](_0x1804cc)):_0x126d2e['push'](_0x1804cc)),_0x126d2e||[];

},'dequeue':function(_0x814dc,_0x183656){
_0x183656=_0x183656||'fx';
var _0x68ead2=_0x1804bf['queue'](_0x814dc,_0x183656),_0x1867f5=_0x68ead2['length'],_0x2fbc6c=_0x68ead2['shift'](),_0x31e572=_0x1804bf['_queueHooks'](_0x814dc,_0x183656),_0x1d652b=function(){
_0x1804bf['dequeue'](_0x814dc,_0x183656);

};
'inprogress'===_0x2fbc6c&&(_0x2fbc6c=_0x68ead2['shift'](),_0x1867f5--);
_0x2fbc6c&&('fx'===_0x183656&&_0x68ead2['unshift']('inprogress'),delete _0x31e572['stop'],_0x2fbc6c['call'](_0x814dc,_0x1d652b,_0x31e572));
!_0x1867f5&&_0x31e572&&_0x31e572['empty']['fire']();

},'_queueHooks':function(_0x2240cf,_0x1aa76e){
var _0x399fa9=_0x1aa76e+'queueHooks';
return _0x5784cd['get'](_0x2240cf,_0x399fa9)||_0x5784cd['access'](_0x2240cf,_0x399fa9,{
'empty':_0x1804bf['Callbacks']('once\x20memory')['add'](function(){
_0x5784cd['remove'](_0x2240cf,[_0x1aa76e+'queue',_0x399fa9]);

})
});

}
});
_0x1804bf['fn']['extend']({
'queue':function(_0x285839,_0x1e087d){
var _0x44b0c5=0x2;
return'string'!=typeof _0x285839&&(_0x1e087d=_0x285839,_0x285839='fx',_0x44b0c5--),arguments['length']<_0x44b0c5?_0x1804bf['queue'](this[0x0],_0x285839):void 0x0===_0x1e087d?this:this['each'](function(){
var _0x57d77e=_0x1804bf['queue'](this,_0x285839,_0x1e087d);
_0x1804bf['_queueHooks'](this,_0x285839);
'fx'===_0x285839&&'inprogress'!==_0x57d77e[0x0]&&_0x1804bf['dequeue'](this,_0x285839);

});

},'dequeue':function(_0x4087ac){
return this['each'](function(){
_0x1804bf['dequeue'](this,_0x4087ac);

});

},'clearQueue':function(_0x230fe8){
return this['queue'](_0x230fe8||'fx',[]);

},'promise':function(_0x3ad429,_0x1e67f8){
var _0x253ae4,_0x3cdef4=0x1,_0x596890=_0x1804bf['Deferred'](),_0x3accce=this,_0x5d8f39=this['length'],_0x3ccef3=function(){
--_0x3cdef4||_0x596890['resolveWith'](_0x3accce,[_0x3accce]);

};
'string'!=typeof _0x3ad429&&(_0x1e67f8=_0x3ad429,_0x3ad429=void 0x0);
for(_0x3ad429=_0x3ad429||'fx';
_0x5d8f39--;
)(_0x253ae4=_0x5784cd['get'](_0x3accce[_0x5d8f39],_0x3ad429+'queueHooks'))&&_0x253ae4['empty']&&(_0x3cdef4++,_0x253ae4['empty']['add'](_0x3ccef3));
return _0x3ccef3(),_0x596890['promise'](_0x1e67f8);

}
});
var _0x587509=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x212871=RegExp('^(?:([+-])=|)('+_0x587509+')([a-z%]*)$','i'),_0x47c5a6=['Top','Right','Bottom','Left'],_0x1993be=function(_0x1aeb6f,_0x32c270){
return _0x1aeb6f=_0x32c270||_0x1aeb6f,'none'===_0x1aeb6f['style']['display']||''===_0x1aeb6f['style']['display']&&_0x1804bf['contains'](_0x1aeb6f['ownerDocument'],_0x1aeb6f)&&'none'===_0x1804bf['css'](_0x1aeb6f,'display');

},_0x49b2b0=function(_0x2d29f5,_0x3d5920,_0x171524,_0x125632){
var _0x29a11b,_0x43503a={

};
for(_0x29a11b in _0x3d5920)_0x43503a[_0x29a11b]=_0x2d29f5['style'][_0x29a11b],_0x2d29f5['style'][_0x29a11b]=_0x3d5920[_0x29a11b];
_0x171524=_0x171524['apply'](_0x2d29f5,_0x125632||[]);
for(_0x29a11b in _0x3d5920)_0x2d29f5['style'][_0x29a11b]=_0x43503a[_0x29a11b];
return _0x171524;

},_0x358885={

};
_0x1804bf['fn']['extend']({
'show':function(){
return _0x2d7dcf(this,!0x0);

},'hide':function(){
return _0x2d7dcf(this);

},'toggle':function(_0xac239c){
return'boolean'==typeof _0xac239c?_0xac239c?this['show']():this['hide']():this['each'](function(){
_0x1993be(this)?_0x1804bf(this)['show']():_0x1804bf(this)['hide']();

});

}
});
var _0x531bf3=/^(?:checkbox|radio)$/i,_0x58e5d6=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x4b1149=/^$|\/(?:java|ecma)script/i,_0x5d55fb={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x5d55fb['optgroup']=_0x5d55fb['option'];
_0x5d55fb['tbody']=_0x5d55fb['tfoot']=_0x5d55fb['colgroup']=_0x5d55fb['caption']=_0x5d55fb['thead'];
_0x5d55fb['th']=_0x5d55fb['td'];
var _0x568e04=/<|&#?\w+;
/,_0xdba57=_0x433c0e['createDocumentFragment']()['appendChild'](_0x433c0e['createElement']('div')),_0x3c7929=_0x433c0e['createElement']('input');
_0x3c7929['setAttribute']('type','radio');
_0x3c7929['setAttribute']('checked','checked');
_0x3c7929['setAttribute']('name','t');
_0xdba57['appendChild'](_0x3c7929);
_0x3f4fd2['checkClone']=_0xdba57['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0xdba57['innerHTML']='<textarea>x</textarea>';
_0x3f4fd2['noCloneChecked']=!!_0xdba57['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x57c605=_0x433c0e['documentElement'],_0x17d6cc=/^key/,_0x2b0789=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x38a4bd=/^([^.]*)(?:\.(.+)|)/;
_0x1804bf['event']={
'global':{

},'add':function(_0x132aef,_0x493ecb,_0x5e4879,_0x34a84e,_0x1455c1){
var _0x357fc7,_0x5e249c,_0xca06e4,_0x11c19c,_0x28b8cd,_0xb1406a,_0x28f3e7,_0x2e9297,_0x3190ae,_0x4f4730;
if(_0x28b8cd=_0x5784cd['get'](_0x132aef)){
_0x5e4879['handler']&&(_0x357fc7=_0x5e4879,_0x5e4879=_0x357fc7['handler'],_0x1455c1=_0x357fc7['selector']);
_0x1455c1&&_0x1804bf['find']['matchesSelector'](_0x57c605,_0x1455c1);
_0x5e4879['guid']||(_0x5e4879['guid']=_0x1804bf['guid']++);
(_0x11c19c=_0x28b8cd['events'])||(_0x11c19c=_0x28b8cd['events']={

});
(_0x5e249c=_0x28b8cd['handle'])||(_0x5e249c=_0x28b8cd['handle']=function(_0x37c05b){
return'undefined'!=typeof _0x1804bf&&_0x1804bf['event']['triggered']!==_0x37c05b['type']?_0x1804bf['event']['dispatch']['apply'](_0x132aef,arguments):void 0x0;

});
_0x493ecb=(_0x493ecb||'')['match'](_0x26fc30)||[''];
for(_0x28b8cd=_0x493ecb['length'];
_0x28b8cd--;
)_0xca06e4=_0x38a4bd['exec'](_0x493ecb[_0x28b8cd])||[],_0x3190ae=_0x4f4730=_0xca06e4[0x1],_0xca06e4=(_0xca06e4[0x2]||'')['split']('.')['sort'](),_0x3190ae&&(_0x28f3e7=_0x1804bf['event']['special'][_0x3190ae]||{

},_0x3190ae=(_0x1455c1?_0x28f3e7['delegateType']:_0x28f3e7['bindType'])||_0x3190ae,_0x28f3e7=_0x1804bf['event']['special'][_0x3190ae]||{

},_0xb1406a=_0x1804bf['extend']({
'type':_0x3190ae,'origType':_0x4f4730,'data':_0x34a84e,'handler':_0x5e4879,'guid':_0x5e4879['guid'],'selector':_0x1455c1,'needsContext':_0x1455c1&&_0x1804bf['expr']['match']['needsContext']['test'](_0x1455c1),'namespace':_0xca06e4['join']('.')
},_0x357fc7),(_0x2e9297=_0x11c19c[_0x3190ae])||(_0x2e9297=_0x11c19c[_0x3190ae]=[],_0x2e9297['delegateCount']=0x0,_0x28f3e7['setup']&&!0x1!==_0x28f3e7['setup']['call'](_0x132aef,_0x34a84e,_0xca06e4,_0x5e249c)||_0x132aef['addEventListener']&&_0x132aef['addEventListener'](_0x3190ae,_0x5e249c)),_0x28f3e7['add']&&(_0x28f3e7['add']['call'](_0x132aef,_0xb1406a),_0xb1406a['handler']['guid']||(_0xb1406a['handler']['guid']=_0x5e4879['guid'])),_0x1455c1?_0x2e9297['splice'](_0x2e9297['delegateCount']++,0x0,_0xb1406a):_0x2e9297['push'](_0xb1406a),_0x1804bf['event']['global'][_0x3190ae]=!0x0);

}
},'remove':function(_0x164041,_0x1176c5,_0x5b422b,_0x3a48cc,_0x2cceb0){
var _0x30b5f0,_0x41f019,_0x2308f7,_0x461dd5,_0x1aaf54,_0x2762c0,_0x17989f,_0x2132e4,_0x202397,_0x21a256,_0xe79661,_0x69ae6d=_0x5784cd['hasData'](_0x164041)&&_0x5784cd['get'](_0x164041);
if(_0x69ae6d&&(_0x461dd5=_0x69ae6d['events'])){
_0x1176c5=(_0x1176c5||'')['match'](_0x26fc30)||[''];
for(_0x1aaf54=_0x1176c5['length'];
_0x1aaf54--;
)if(_0x2308f7=_0x38a4bd['exec'](_0x1176c5[_0x1aaf54])||[],_0x202397=_0xe79661=_0x2308f7[0x1],_0x21a256=(_0x2308f7[0x2]||'')['split']('.')['sort'](),_0x202397){
_0x17989f=_0x1804bf['event']['special'][_0x202397]||{

};
_0x202397=(_0x3a48cc?_0x17989f['delegateType']:_0x17989f['bindType'])||_0x202397;
_0x2132e4=_0x461dd5[_0x202397]||[];
_0x2308f7=_0x2308f7[0x2]&&RegExp('(^|\x5c.)'+_0x21a256['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x41f019=_0x30b5f0=_0x2132e4['length'];
_0x30b5f0--;
)_0x2762c0=_0x2132e4[_0x30b5f0],!_0x2cceb0&&_0xe79661!==_0x2762c0['origType']||_0x5b422b&&_0x5b422b['guid']!==_0x2762c0['guid']||_0x2308f7&&!_0x2308f7['test'](_0x2762c0['namespace'])||_0x3a48cc&&_0x3a48cc!==_0x2762c0['selector']&&('**'!==_0x3a48cc||!_0x2762c0['selector'])||(_0x2132e4['splice'](_0x30b5f0,0x1),_0x2762c0['selector']&&_0x2132e4['delegateCount']--,_0x17989f['remove']&&_0x17989f['remove']['call'](_0x164041,_0x2762c0));
_0x41f019&&!_0x2132e4['length']&&(_0x17989f['teardown']&&!0x1!==_0x17989f['teardown']['call'](_0x164041,_0x21a256,_0x69ae6d['handle'])||_0x1804bf['removeEvent'](_0x164041,_0x202397,_0x69ae6d['handle']),delete _0x461dd5[_0x202397]);

}else for(_0x202397 in _0x461dd5)_0x1804bf['event']['remove'](_0x164041,_0x202397+_0x1176c5[_0x1aaf54],_0x5b422b,_0x3a48cc,!0x0);
_0x1804bf['isEmptyObject'](_0x461dd5)&&_0x5784cd['remove'](_0x164041,'handle\x20events');

}
},'dispatch':function(_0x530099){
var _0x48cc16=_0x1804bf['event']['fix'](_0x530099),_0x5c749f,_0x4d7df2,_0x43df54,_0x4bd8de,_0x4a1a4c,_0x2febbd,_0x3ff25a=Array(arguments['length']);
_0x4d7df2=(_0x5784cd['get'](this,'events')||{

})[_0x48cc16['type']]||[];
var _0x4d8f3e=_0x1804bf['event']['special'][_0x48cc16['type']]||{

};
_0x3ff25a[0x0]=_0x48cc16;
for(_0x5c749f=0x1;
_0x5c749f<arguments['length'];
_0x5c749f++)_0x3ff25a[_0x5c749f]=arguments[_0x5c749f];
if(_0x48cc16['delegateTarget']=this,!_0x4d8f3e['preDispatch']||!0x1!==_0x4d8f3e['preDispatch']['call'](this,_0x48cc16)){
_0x2febbd=_0x1804bf['event']['handlers']['call'](this,_0x48cc16,_0x4d7df2);
for(_0x5c749f=0x0;
(_0x4bd8de=_0x2febbd[_0x5c749f++])&&!_0x48cc16['isPropagationStopped']();
){
_0x48cc16['currentTarget']=_0x4bd8de['elem'];
for(_0x4d7df2=0x0;
(_0x4a1a4c=_0x4bd8de['handlers'][_0x4d7df2++])&&!_0x48cc16['isImmediatePropagationStopped']();
)_0x48cc16['rnamespace']&&!_0x48cc16['rnamespace']['test'](_0x4a1a4c['namespace'])||(_0x48cc16['handleObj']=_0x4a1a4c,_0x48cc16['data']=_0x4a1a4c['data'],_0x43df54=((_0x1804bf['event']['special'][_0x4a1a4c['origType']]||{

})['handle']||_0x4a1a4c['handler'])['apply'](_0x4bd8de['elem'],_0x3ff25a),void 0x0!==_0x43df54&&!0x1===(_0x48cc16['result']=_0x43df54)&&(_0x48cc16['preventDefault'](),_0x48cc16['stopPropagation']()));

}return _0x4d8f3e['postDispatch']&&_0x4d8f3e['postDispatch']['call'](this,_0x48cc16),_0x48cc16['result'];

}
},'handlers':function(_0x1d83bf,_0x4336f3){
var _0xd389c8,_0xe0ee98,_0x143690,_0x4bfea5,_0xb31b70,_0x446a82=[],_0x3fb6b1=_0x4336f3['delegateCount'],_0x270cef=_0x1d83bf['target'];
if(_0x3fb6b1&&_0x270cef['nodeType']&&!('click'===_0x1d83bf['type']&&0x1<=_0x1d83bf['button']))for(;
_0x270cef!==this;
_0x270cef=_0x270cef['parentNode']||this)if(0x1===_0x270cef['nodeType']&&('click'!==_0x1d83bf['type']||!0x0!==_0x270cef['disabled'])){
_0x4bfea5=[];
_0xb31b70={

};
for(_0xd389c8=0x0;
_0xd389c8<_0x3fb6b1;
_0xd389c8++)_0xe0ee98=_0x4336f3[_0xd389c8],_0x143690=_0xe0ee98['selector']+'\x20',void 0x0===_0xb31b70[_0x143690]&&(_0xb31b70[_0x143690]=_0xe0ee98['needsContext']?-0x1<_0x1804bf(_0x143690,this)['index'](_0x270cef):_0x1804bf['find'](_0x143690,this,null,[_0x270cef])['length']),_0xb31b70[_0x143690]&&_0x4bfea5['push'](_0xe0ee98);
_0x4bfea5['length']&&_0x446a82['push']({
'elem':_0x270cef,'handlers':_0x4bfea5
});

}return _0x270cef=this,_0x3fb6b1<_0x4336f3['length']&&_0x446a82['push']({
'elem':_0x270cef,'handlers':_0x4336f3['slice'](_0x3fb6b1)
}),_0x446a82;

},'addProp':function(_0x38eb36,_0x11b52a){
Object['defineProperty'](_0x1804bf['Event']['prototype'],_0x38eb36,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x1804bf['isFunction'](_0x11b52a)?function(){
if(this['originalEvent'])return _0x11b52a(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x38eb36];

},'set':function(_0x1cb3b8){
Object['defineProperty'](this,_0x38eb36,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x1cb3b8
});

}
});

},'fix':function(_0x2e78ff){
return _0x2e78ff[_0x1804bf['expando']]?_0x2e78ff:new _0x1804bf['Event'](_0x2e78ff);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x4a0e3e()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x4a0e3e()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x510157(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x1afbb4){
return _0x510157(_0x1afbb4['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x4fd252){
void 0x0!==_0x4fd252['result']&&_0x4fd252['originalEvent']&&(_0x4fd252['originalEvent']['returnValue']=_0x4fd252['result']);

}
}
}
};
_0x1804bf['removeEvent']=function(_0x111427,_0x44b8bb,_0x43640b){
_0x111427['removeEventListener']&&_0x111427['removeEventListener'](_0x44b8bb,_0x43640b);

};
_0x1804bf['Event']=function(_0x4af892,_0x254bc3){
return this instanceof _0x1804bf['Event']?(_0x4af892&&_0x4af892['type']?(this['originalEvent']=_0x4af892,this['type']=_0x4af892['type'],this['isDefaultPrevented']=_0x4af892['defaultPrevented']||void 0x0===_0x4af892['defaultPrevented']&&!0x1===_0x4af892['returnValue']?_0x580fff:_0x3617f4,this['target']=_0x4af892['target']&&0x3===_0x4af892['target']['nodeType']?_0x4af892['target']['parentNode']:_0x4af892['target'],this['currentTarget']=_0x4af892['currentTarget'],this['relatedTarget']=_0x4af892['relatedTarget']):this['type']=_0x4af892,_0x254bc3&&_0x1804bf['extend'](this,_0x254bc3),this['timeStamp']=_0x4af892&&_0x4af892['timeStamp']||_0x1804bf['now'](),void(this[_0x1804bf['expando']]=!0x0)):new _0x1804bf['Event'](_0x4af892,_0x254bc3);

};
_0x1804bf['Event']['prototype']={
'constructor':_0x1804bf['Event'],'isDefaultPrevented':_0x3617f4,'isPropagationStopped':_0x3617f4,'isImmediatePropagationStopped':_0x3617f4,'isSimulated':!0x1,'preventDefault':function(){
var _0x32a50d=this['originalEvent'];
this['isDefaultPrevented']=_0x580fff;
_0x32a50d&&!this['isSimulated']&&_0x32a50d['preventDefault']();

},'stopPropagation':function(){
var _0x9699c3=this['originalEvent'];
this['isPropagationStopped']=_0x580fff;
_0x9699c3&&!this['isSimulated']&&_0x9699c3['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x416a87=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x580fff;
_0x416a87&&!this['isSimulated']&&_0x416a87['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x1804bf['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x8bfec7){
var _0x344159=_0x8bfec7['button'];
return null==_0x8bfec7['which']&&_0x17d6cc['test'](_0x8bfec7['type'])?null!=_0x8bfec7['charCode']?_0x8bfec7['charCode']:_0x8bfec7['keyCode']:!_0x8bfec7['which']&&void 0x0!==_0x344159&&_0x2b0789['test'](_0x8bfec7['type'])?0x1&_0x344159?0x1:0x2&_0x344159?0x3:0x4&_0x344159?0x2:0x0:_0x8bfec7['which'];

}
},_0x1804bf['event']['addProp']);
_0x1804bf['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x3d835e,_0x4c2622){
_0x1804bf['event']['special'][_0x3d835e]={
'delegateType':_0x4c2622,'bindType':_0x4c2622,'handle':function(_0x34331d){
var _0x4329f4,_0x21a4d7=_0x34331d['relatedTarget'],_0x1e4ee9=_0x34331d['handleObj'];
return _0x21a4d7&&(_0x21a4d7===this||_0x1804bf['contains'](this,_0x21a4d7))||(_0x34331d['type']=_0x1e4ee9['origType'],_0x4329f4=_0x1e4ee9['handler']['apply'](this,arguments),_0x34331d['type']=_0x4c2622),_0x4329f4;

}
};

});
_0x1804bf['fn']['extend']({
'on':function(_0x5ee77b,_0x55c779,_0x4e1285,_0x1eca5c){
return _0x3850ba(this,_0x5ee77b,_0x55c779,_0x4e1285,_0x1eca5c);

},'one':function(_0x4542ec,_0x3506cf,_0xa2a418,_0x2b602f){
return _0x3850ba(this,_0x4542ec,_0x3506cf,_0xa2a418,_0x2b602f,0x1);

},'off':function(_0x592392,_0x4455dd,_0x5e25d1){
var _0x4e0c31,_0x146765;
if(_0x592392&&_0x592392['preventDefault']&&_0x592392['handleObj'])return _0x4e0c31=_0x592392['handleObj'],_0x1804bf(_0x592392['delegateTarget'])['off'](_0x4e0c31['namespace']?_0x4e0c31['origType']+'.'+_0x4e0c31['namespace']:_0x4e0c31['origType'],_0x4e0c31['selector'],_0x4e0c31['handler']),this;
if('object'==typeof _0x592392){
for(_0x146765 in _0x592392)this['off'](_0x146765,_0x4455dd,_0x592392[_0x146765]);
return this;

}return!0x1!==_0x4455dd&&'function'!=typeof _0x4455dd||(_0x5e25d1=_0x4455dd,_0x4455dd=void 0x0),!0x1===_0x5e25d1&&(_0x5e25d1=_0x3617f4),this['each'](function(){
_0x1804bf['event']['remove'](this,_0x592392,_0x5e25d1,_0x4455dd);

});

}
});
var _0x1983ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x91ae78=/<script|<style|<link/i,_0x323085=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x4330e4=/^true\/(.*)/,_0x21f554=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x1804bf['extend']({
'htmlPrefilter':function(_0xec2544){
return _0xec2544['replace'](_0x1983ec,'<$1></$2>');

},'clone':function(_0x721225,_0x1cfee4,_0x214e22){
var _0x4821d6,_0x314359,_0x56e6b7,_0x1b7360,_0x4b14b5=_0x721225['cloneNode'](!0x0),_0x5affc1=_0x1804bf['contains'](_0x721225['ownerDocument'],_0x721225);
if(!_0x3f4fd2['noCloneChecked']&&!(0x1!==_0x721225['nodeType']&&0xb!==_0x721225['nodeType']||_0x1804bf['isXMLDoc'](_0x721225))){
_0x1b7360=_0x2f61f4(_0x4b14b5);
_0x56e6b7=_0x2f61f4(_0x721225);
_0x4821d6=0x0;
for(_0x314359=_0x56e6b7['length'];
_0x4821d6<_0x314359;
_0x4821d6++){
var _0x3f9ff5=_0x56e6b7[_0x4821d6],_0x2c2a7c=_0x1b7360[_0x4821d6],_0x274b37=_0x2c2a7c['nodeName']['toLowerCase']();
'input'===_0x274b37&&_0x531bf3['test'](_0x3f9ff5['type'])?_0x2c2a7c['checked']=_0x3f9ff5['checked']:'input'!==_0x274b37&&'textarea'!==_0x274b37||(_0x2c2a7c['defaultValue']=_0x3f9ff5['defaultValue']);

}
}if(_0x1cfee4)if(_0x214e22){
_0x56e6b7=_0x56e6b7||_0x2f61f4(_0x721225);
_0x1b7360=_0x1b7360||_0x2f61f4(_0x4b14b5);
_0x4821d6=0x0;
for(_0x314359=_0x56e6b7['length'];
_0x4821d6<_0x314359;
_0x4821d6++)_0x2897ed(_0x56e6b7[_0x4821d6],_0x1b7360[_0x4821d6]);

}else _0x2897ed(_0x721225,_0x4b14b5);
return _0x1b7360=_0x2f61f4(_0x4b14b5,'script'),0x0<_0x1b7360['length']&&_0x107d65(_0x1b7360,!_0x5affc1&&_0x2f61f4(_0x721225,'script')),_0x4b14b5;

},'cleanData':function(_0x5e721e){
for(var _0x25ed67,_0x4f9277,_0x3154dd,_0x4fc268=_0x1804bf['event']['special'],_0x496703=0x0;
void 0x0!==(_0x4f9277=_0x5e721e[_0x496703]);
_0x496703++)if(_0x194682(_0x4f9277)){
if(_0x25ed67=_0x4f9277[_0x5784cd['expando']]){
if(_0x25ed67['events'])for(_0x3154dd in _0x25ed67['events'])_0x4fc268[_0x3154dd]?_0x1804bf['event']['remove'](_0x4f9277,_0x3154dd):_0x1804bf['removeEvent'](_0x4f9277,_0x3154dd,_0x25ed67['handle']);
_0x4f9277[_0x5784cd['expando']]=void 0x0;

}_0x4f9277[_0x599037['expando']]&&(_0x4f9277[_0x599037['expando']]=void 0x0);

}
}
});
_0x1804bf['fn']['extend']({
'detach':function(_0x2c3ae5){
return _0x44cfbf(this,_0x2c3ae5,!0x0);

},'remove':function(_0x309202){
return _0x44cfbf(this,_0x309202);

},'text':function(_0x2df94f){
return _0x5f34d2(this,function(_0x394862){
return void 0x0===_0x394862?_0x1804bf['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x394862);

});

},null,_0x2df94f,arguments['length']);

},'append':function(){
return _0x59dd66(this,arguments,function(_0x37abdc){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x6e369f(this,_0x37abdc)['appendChild'](_0x37abdc);

});

},'prepend':function(){
return _0x59dd66(this,arguments,function(_0x2c6fe3){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x517941=_0x6e369f(this,_0x2c6fe3);
_0x517941['insertBefore'](_0x2c6fe3,_0x517941['firstChild']);

}
});

},'before':function(){
return _0x59dd66(this,arguments,function(_0xe9beff){
this['parentNode']&&this['parentNode']['insertBefore'](_0xe9beff,this);

});

},'after':function(){
return _0x59dd66(this,arguments,function(_0x43721c){
this['parentNode']&&this['parentNode']['insertBefore'](_0x43721c,this['nextSibling']);

});

},'empty':function(){
for(var _0x223bbc,_0x47aa6d=0x0;
null!=(_0x223bbc=this[_0x47aa6d]);
_0x47aa6d++)0x1===_0x223bbc['nodeType']&&(_0x1804bf['cleanData'](_0x2f61f4(_0x223bbc,!0x1)),_0x223bbc['textContent']='');
return this;

},'clone':function(_0x47acaa,_0x164978){
return _0x47acaa=null!=_0x47acaa&&_0x47acaa,_0x164978=null==_0x164978?_0x47acaa:_0x164978,this['map'](function(){
return _0x1804bf['clone'](this,_0x47acaa,_0x164978);

});

},'html':function(_0x1d872f){
return _0x5f34d2(this,function(_0x140629){
var _0x49eff6=this[0x0]||{

},_0x3e8770=0x0,_0x1e700c=this['length'];
if(void 0x0===_0x140629&&0x1===_0x49eff6['nodeType'])return _0x49eff6['innerHTML'];
if('string'==typeof _0x140629&&!_0x91ae78['test'](_0x140629)&&!_0x5d55fb[(_0x58e5d6['exec'](_0x140629)||['',''])[0x1]['toLowerCase']()]){
_0x140629=_0x1804bf['htmlPrefilter'](_0x140629);
try{
for(;
_0x3e8770<_0x1e700c;
_0x3e8770++)_0x49eff6=this[_0x3e8770]||{

},0x1===_0x49eff6['nodeType']&&(_0x1804bf['cleanData'](_0x2f61f4(_0x49eff6,!0x1)),_0x49eff6['innerHTML']=_0x140629);
_0x49eff6=0x0;

}catch(_0x2d1865){

}
}_0x49eff6&&this['empty']()['append'](_0x140629);

},null,_0x1d872f,arguments['length']);

},'replaceWith':function(){
var _0x91132a=[];
return _0x59dd66(this,arguments,function(_0x110c55){
var _0x5956a1=this['parentNode'];
0x0>_0x1804bf['inArray'](this,_0x91132a)&&(_0x1804bf['cleanData'](_0x2f61f4(this)),_0x5956a1&&_0x5956a1['replaceChild'](_0x110c55,this));

},_0x91132a);

}
});
_0x1804bf['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x3234ce,_0x2c235d){
_0x1804bf['fn'][_0x3234ce]=function(_0x1b000a){
for(var _0xcca429=[],_0x18ac9e=_0x1804bf(_0x1b000a),_0x270443=_0x18ac9e['length']-0x1,_0x5dfc84=0x0;
_0x5dfc84<=_0x270443;
_0x5dfc84++)_0x1b000a=_0x5dfc84===_0x270443?this:this['clone'](!0x0),_0x1804bf(_0x18ac9e[_0x5dfc84])[_0x2c235d](_0x1b000a),_0x325099['apply'](_0xcca429,_0x1b000a['get']());
return this['pushStack'](_0xcca429);

};

});
var _0x14420a=/^margin/,_0x3e5f91=RegExp('^('+_0x587509+')(?!px)[a-z%]+$','i'),_0x4f6e5e=function(_0x15edb8){
var _0x4a9760=_0x15edb8['ownerDocument']['defaultView'];
return _0x4a9760&&_0x4a9760['opener']||(_0x4a9760=_0x487e8e),_0x4a9760['getComputedStyle'](_0x15edb8);

},_0x326e5f=function(){
if(_0x5ddbe9){
_0x5ddbe9['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x5ddbe9['innerHTML']='';
_0x57c605['appendChild'](_0xa13f6);
var _0x37ce7d=_0x487e8e['getComputedStyle'](_0x5ddbe9);
_0x478e2a='1%'!==_0x37ce7d['top'];
_0x14725a='2px'===_0x37ce7d['marginLeft'];
_0x379f1f='4px'===_0x37ce7d['width'];
_0x5ddbe9['style']['marginRight']='50%';
_0x12268c='4px'===_0x37ce7d['marginRight'];
_0x57c605['removeChild'](_0xa13f6);
_0x5ddbe9=null;

}
},_0x478e2a,_0x379f1f,_0x12268c,_0x14725a,_0xa13f6=_0x433c0e['createElement']('div'),_0x5ddbe9=_0x433c0e['createElement']('div');
_0x5ddbe9['style']&&(_0x5ddbe9['style']['backgroundClip']='content-box',_0x5ddbe9['cloneNode'](!0x0)['style']['backgroundClip']='',_0x3f4fd2['clearCloneStyle']='content-box'===_0x5ddbe9['style']['backgroundClip'],_0xa13f6['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0xa13f6['appendChild'](_0x5ddbe9),_0x1804bf['extend'](_0x3f4fd2,{
'pixelPosition':function(){
return _0x326e5f(),_0x478e2a;

},'boxSizingReliable':function(){
return _0x326e5f(),_0x379f1f;

},'pixelMarginRight':function(){
return _0x326e5f(),_0x12268c;

},'reliableMarginLeft':function(){
return _0x326e5f(),_0x14725a;

}
}));
!0x0;
var _0x161aa9=/^(none|table(?!-c[ea]).+)/,_0x4c2b2b=/^--/,_0x6a2278={
'position':'absolute','visibility':'hidden','display':'block'
},_0x404ac3={
'letterSpacing':'0','fontWeight':'400'
},_0x5b147e=['Webkit','Moz','ms'],_0x57ebe0=_0x433c0e['createElement']('div')['style'];
_0x1804bf['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x3f25ce,_0x2ea958){
if(_0x2ea958){
var _0x20811d=_0x1ca3da(_0x3f25ce,'opacity');
return''===_0x20811d?'1':_0x20811d;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x271fda,_0x494c94,_0x2e8ba5,_0xb363df){
if(_0x271fda&&0x3!==_0x271fda['nodeType']&&0x8!==_0x271fda['nodeType']&&_0x271fda['style']){
var _0x33415a,_0x300d0,_0x29fac9,_0x3a6900=_0x1804bf['camelCase'](_0x494c94),_0x19d6ec=_0x4c2b2b['test'](_0x494c94),_0xe97e72=_0x271fda['style'];
return _0x19d6ec||(_0x494c94=_0x76eb52(_0x3a6900)),_0x29fac9=_0x1804bf['cssHooks'][_0x494c94]||_0x1804bf['cssHooks'][_0x3a6900],void 0x0===_0x2e8ba5?_0x29fac9&&'get'in _0x29fac9&&void 0x0!==(_0x33415a=_0x29fac9['get'](_0x271fda,!0x1,_0xb363df))?_0x33415a:_0xe97e72[_0x494c94]:(_0x300d0=typeof _0x2e8ba5,'string'===_0x300d0&&(_0x33415a=_0x212871['exec'](_0x2e8ba5))&&_0x33415a[0x1]&&(_0x2e8ba5=_0x591aaf(_0x271fda,_0x494c94,_0x33415a),_0x300d0='number'),null!=_0x2e8ba5&&_0x2e8ba5===_0x2e8ba5&&('number'===_0x300d0&&(_0x2e8ba5+=_0x33415a&&_0x33415a[0x3]||(_0x1804bf['cssNumber'][_0x3a6900]?'':'px')),_0x3f4fd2['clearCloneStyle']||''!==_0x2e8ba5||0x0!==_0x494c94['indexOf']('background')||(_0xe97e72[_0x494c94]='inherit'),_0x29fac9&&'set'in _0x29fac9&&void 0x0===(_0x2e8ba5=_0x29fac9['set'](_0x271fda,_0x2e8ba5,_0xb363df))||(_0x19d6ec?_0xe97e72['setProperty'](_0x494c94,_0x2e8ba5):_0xe97e72[_0x494c94]=_0x2e8ba5)),void 0x0);

}
},'css':function(_0x5b054c,_0x3568a3,_0x524a49,_0x34bd0e){
var _0x1a06f6,_0x80046d,_0x5f55f1,_0x1aec73=_0x1804bf['camelCase'](_0x3568a3);
return _0x4c2b2b['test'](_0x3568a3)||(_0x3568a3=_0x76eb52(_0x1aec73)),_0x5f55f1=_0x1804bf['cssHooks'][_0x3568a3]||_0x1804bf['cssHooks'][_0x1aec73],_0x5f55f1&&'get'in _0x5f55f1&&(_0x1a06f6=_0x5f55f1['get'](_0x5b054c,!0x0,_0x524a49)),void 0x0===_0x1a06f6&&(_0x1a06f6=_0x1ca3da(_0x5b054c,_0x3568a3,_0x34bd0e)),'normal'===_0x1a06f6&&_0x3568a3 in _0x404ac3&&(_0x1a06f6=_0x404ac3[_0x3568a3]),''===_0x524a49||_0x524a49?(_0x80046d=parseFloat(_0x1a06f6),!0x0===_0x524a49||isFinite(_0x80046d)?_0x80046d||0x0:_0x1a06f6):_0x1a06f6;

}
});
_0x1804bf['each'](['height','width'],function(_0x50eab6,_0x2c9a4b){
_0x1804bf['cssHooks'][_0x2c9a4b]={
'get':function(_0x430308,_0x4a20be,_0x5277f6){
if(_0x4a20be)return!_0x161aa9['test'](_0x1804bf['css'](_0x430308,'display'))||_0x430308['getClientRects']()['length']&&_0x430308['getBoundingClientRect']()['width']?_0x519b46(_0x430308,_0x2c9a4b,_0x5277f6):_0x49b2b0(_0x430308,_0x6a2278,function(){
return _0x519b46(_0x430308,_0x2c9a4b,_0x5277f6);

});

},'set':function(_0x40e105,_0x6862d3,_0x488e4f){
var _0x145783,_0x280a72=_0x488e4f&&_0x4f6e5e(_0x40e105);
_0x488e4f=_0x488e4f&&_0x39af37(_0x40e105,_0x2c9a4b,_0x488e4f,'border-box'===_0x1804bf['css'](_0x40e105,'boxSizing',!0x1,_0x280a72),_0x280a72);
return _0x488e4f&&(_0x145783=_0x212871['exec'](_0x6862d3))&&'px'!==(_0x145783[0x3]||'px')&&(_0x40e105['style'][_0x2c9a4b]=_0x6862d3,_0x6862d3=_0x1804bf['css'](_0x40e105,_0x2c9a4b)),_0x189b04(_0x40e105,_0x6862d3,_0x488e4f);

}
};

});
_0x1804bf['cssHooks']['marginLeft']=_0x47bd21(_0x3f4fd2['reliableMarginLeft'],function(_0xb25d30,_0x215d10){
if(_0x215d10)return(parseFloat(_0x1ca3da(_0xb25d30,'marginLeft'))||_0xb25d30['getBoundingClientRect']()['left']-_0x49b2b0(_0xb25d30,{
'marginLeft':0x0
},function(){
return _0xb25d30['getBoundingClientRect']()['left'];

}))+'px';

});
_0x1804bf['each']({
'margin':'','padding':'','border':'Width'
},function(_0x46d4e3,_0x3b06ad){
_0x1804bf['cssHooks'][_0x46d4e3+_0x3b06ad]={
'expand':function(_0x3e5a05){
var _0x2d4d1f=0x0,_0x12a171={

};
for(_0x3e5a05='string'==typeof _0x3e5a05?_0x3e5a05['split']('\x20'):[_0x3e5a05];
0x4>_0x2d4d1f;
_0x2d4d1f++)_0x12a171[_0x46d4e3+_0x47c5a6[_0x2d4d1f]+_0x3b06ad]=_0x3e5a05[_0x2d4d1f]||_0x3e5a05[_0x2d4d1f-0x2]||_0x3e5a05[0x0];
return _0x12a171;

}
};
_0x14420a['test'](_0x46d4e3)||(_0x1804bf['cssHooks'][_0x46d4e3+_0x3b06ad]['set']=_0x189b04);

});
_0x1804bf['fn']['extend']({
'css':function(_0xb67446,_0x59c0dd){
return _0x5f34d2(this,function(_0xf75be2,_0x1c4756,_0x400456){
var _0x40a305,_0x57b592={

},_0x4a213a=0x0;
if(Array['isArray'](_0x1c4756)){
_0x400456=_0x4f6e5e(_0xf75be2);
for(_0x40a305=_0x1c4756['length'];
_0x4a213a<_0x40a305;
_0x4a213a++)_0x57b592[_0x1c4756[_0x4a213a]]=_0x1804bf['css'](_0xf75be2,_0x1c4756[_0x4a213a],!0x1,_0x400456);
return _0x57b592;

}return void 0x0!==_0x400456?_0x1804bf['style'](_0xf75be2,_0x1c4756,_0x400456):_0x1804bf['css'](_0xf75be2,_0x1c4756);

},_0xb67446,_0x59c0dd,0x1<arguments['length']);

}
});
_0x1804bf['Tween']=_0x32fde9;
_0x32fde9['prototype']={
'constructor':_0x32fde9,'init':function(_0x3c2d35,_0x205fb7,_0x1fbaa0,_0x1ee297,_0xbe102,_0xfcddb0){
this['elem']=_0x3c2d35;
this['prop']=_0x1fbaa0;
this['easing']=_0xbe102||_0x1804bf['easing']['_default'];
this['options']=_0x205fb7;
this['start']=this['now']=this['cur']();
this['end']=_0x1ee297;
this['unit']=_0xfcddb0||(_0x1804bf['cssNumber'][_0x1fbaa0]?'':'px');

},'cur':function(){
var _0x4f62f1=_0x32fde9['propHooks'][this['prop']];
return _0x4f62f1&&_0x4f62f1['get']?_0x4f62f1['get'](this):_0x32fde9['propHooks']['_default']['get'](this);

},'run':function(_0x20d414){
var _0x36033c,_0x4acee5=_0x32fde9['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x36033c=_0x1804bf['easing'][this['easing']](_0x20d414,this['options']['duration']*_0x20d414,0x0,0x1,this['options']['duration']):this['pos']=_0x36033c=_0x20d414,this['now']=(this['end']-this['start'])*_0x36033c+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x4acee5&&_0x4acee5['set']?_0x4acee5['set'](this):_0x32fde9['propHooks']['_default']['set'](this),this;

}
};
_0x32fde9['prototype']['init']['prototype']=_0x32fde9['prototype'];
_0x32fde9['propHooks']={
'_default':{
'get':function(_0x43207c){
var _0xb5d25c;
return 0x1!==_0x43207c['elem']['nodeType']||null!=_0x43207c['elem'][_0x43207c['prop']]&&null==_0x43207c['elem']['style'][_0x43207c['prop']]?_0x43207c['elem'][_0x43207c['prop']]:(_0xb5d25c=_0x1804bf['css'](_0x43207c['elem'],_0x43207c['prop'],''),_0xb5d25c&&'auto'!==_0xb5d25c?_0xb5d25c:0x0);

},'set':function(_0x127ffa){
_0x1804bf['fx']['step'][_0x127ffa['prop']]?_0x1804bf['fx']['step'][_0x127ffa['prop']](_0x127ffa):0x1!==_0x127ffa['elem']['nodeType']||null==_0x127ffa['elem']['style'][_0x1804bf['cssProps'][_0x127ffa['prop']]]&&!_0x1804bf['cssHooks'][_0x127ffa['prop']]?_0x127ffa['elem'][_0x127ffa['prop']]=_0x127ffa['now']:_0x1804bf['style'](_0x127ffa['elem'],_0x127ffa['prop'],_0x127ffa['now']+_0x127ffa['unit']);

}
}
};
_0x32fde9['propHooks']['scrollTop']=_0x32fde9['propHooks']['scrollLeft']={
'set':function(_0x521568){
_0x521568['elem']['nodeType']&&_0x521568['elem']['parentNode']&&(_0x521568['elem'][_0x521568['prop']]=_0x521568['now']);

}
};
_0x1804bf['easing']={
'linear':function(_0x1827e0){
return _0x1827e0;

},'swing':function(_0x526b2a){
return 0.5-Math['cos'](_0x526b2a*Math['PI'])/0x2;

},'_default':'swing'
};
_0x1804bf['fx']=_0x32fde9['prototype']['init'];
_0x1804bf['fx']['step']={

};
var _0x3fb080,_0x346bcd,_0xf9eaed=/^(?:toggle|show|hide)$/,_0x1324b0=/queueHooks$/;
_0x1804bf['Animation']=_0x1804bf['extend'](_0x1f1f7b,{
'tweeners':{
'*':[function(_0x4709e1,_0x2e9ee2){
var _0x5988c3=this['createTween'](_0x4709e1,_0x2e9ee2);
return _0x591aaf(_0x5988c3['elem'],_0x4709e1,_0x212871['exec'](_0x2e9ee2),_0x5988c3),_0x5988c3;

}]
},'tweener':function(_0x474d3d,_0x1f8d40){
_0x1804bf['isFunction'](_0x474d3d)?(_0x1f8d40=_0x474d3d,_0x474d3d=['*']):_0x474d3d=_0x474d3d['match'](_0x26fc30);
for(var _0x47cf3c,_0x467541=0x0,_0x494b05=_0x474d3d['length'];
_0x467541<_0x494b05;
_0x467541++)_0x47cf3c=_0x474d3d[_0x467541],_0x1f1f7b['tweeners'][_0x47cf3c]=_0x1f1f7b['tweeners'][_0x47cf3c]||[],_0x1f1f7b['tweeners'][_0x47cf3c]['unshift'](_0x1f8d40);

},'prefilters':[function(_0x302cbd,_0x2ae9a8,_0x4fb615){
var _0x5cdf04,_0x3f73c0,_0x2a5bd1,_0x33270e,_0x23ae9a,_0x30725d,_0xdce2df,_0x361ac9,_0x110904='width'in _0x2ae9a8||'height'in _0x2ae9a8,_0x523013=this,_0x4047f3={

},_0x17b132=_0x302cbd['style'],_0x5c61d5=_0x302cbd['nodeType']&&_0x1993be(_0x302cbd),_0x10688f=_0x5784cd['get'](_0x302cbd,'fxshow');
_0x4fb615['queue']||(_0x33270e=_0x1804bf['_queueHooks'](_0x302cbd,'fx'),null==_0x33270e['unqueued']&&(_0x33270e['unqueued']=0x0,_0x23ae9a=_0x33270e['empty']['fire'],_0x33270e['empty']['fire']=function(){
_0x33270e['unqueued']||_0x23ae9a();

}),_0x33270e['unqueued']++,_0x523013['always'](function(){
_0x523013['always'](function(){
_0x33270e['unqueued']--;
_0x1804bf['queue'](_0x302cbd,'fx')['length']||_0x33270e['empty']['fire']();

});

}));
for(_0x5cdf04 in _0x2ae9a8)if(_0x3f73c0=_0x2ae9a8[_0x5cdf04],_0xf9eaed['test'](_0x3f73c0)){
if(delete _0x2ae9a8[_0x5cdf04],_0x2a5bd1=_0x2a5bd1||'toggle'===_0x3f73c0,_0x3f73c0===(_0x5c61d5?'hide':'show')){
if('show'!==_0x3f73c0||!_0x10688f||void 0x0===_0x10688f[_0x5cdf04])continue;
_0x5c61d5=!0x0;

}_0x4047f3[_0x5cdf04]=_0x10688f&&_0x10688f[_0x5cdf04]||_0x1804bf['style'](_0x302cbd,_0x5cdf04);

}if(_0x30725d=!_0x1804bf['isEmptyObject'](_0x2ae9a8),_0x30725d||!_0x1804bf['isEmptyObject'](_0x4047f3))for(_0x5cdf04 in(_0x110904&&0x1===_0x302cbd['nodeType']&&(_0x4fb615['overflow']=[_0x17b132['overflow'],_0x17b132['overflowX'],_0x17b132['overflowY']],_0xdce2df=_0x10688f&&_0x10688f['display'],null==_0xdce2df&&(_0xdce2df=_0x5784cd['get'](_0x302cbd,'display')),_0x361ac9=_0x1804bf['css'](_0x302cbd,'display'),'none'===_0x361ac9&&(_0xdce2df?_0x361ac9=_0xdce2df:(_0x2d7dcf([_0x302cbd],!0x0),_0xdce2df=_0x302cbd['style']['display']||_0xdce2df,_0x361ac9=_0x1804bf['css'](_0x302cbd,'display'),_0x2d7dcf([_0x302cbd]))),('inline'===_0x361ac9||'inline-block'===_0x361ac9&&null!=_0xdce2df)&&'none'===_0x1804bf['css'](_0x302cbd,'float')&&(_0x30725d||(_0x523013['done'](function(){
_0x17b132['display']=_0xdce2df;

}),null==_0xdce2df&&(_0x361ac9=_0x17b132['display'],_0xdce2df='none'===_0x361ac9?'':_0x361ac9)),_0x17b132['display']='inline-block')),_0x4fb615['overflow']&&(_0x17b132['overflow']='hidden',_0x523013['always'](function(){
_0x17b132['overflow']=_0x4fb615['overflow'][0x0];
_0x17b132['overflowX']=_0x4fb615['overflow'][0x1];
_0x17b132['overflowY']=_0x4fb615['overflow'][0x2];

})),_0x30725d=!0x1,_0x4047f3))_0x30725d||(_0x10688f?'hidden'in _0x10688f&&(_0x5c61d5=_0x10688f['hidden']):_0x10688f=_0x5784cd['access'](_0x302cbd,'fxshow',{
'display':_0xdce2df
}),_0x2a5bd1&&(_0x10688f['hidden']=!_0x5c61d5),_0x5c61d5&&_0x2d7dcf([_0x302cbd],!0x0),_0x523013['done'](function(){
_0x5c61d5||_0x2d7dcf([_0x302cbd]);
_0x5784cd['remove'](_0x302cbd,'fxshow');
for(_0x5cdf04 in _0x4047f3)_0x1804bf['style'](_0x302cbd,_0x5cdf04,_0x4047f3[_0x5cdf04]);

})),_0x30725d=_0xa3dfde(_0x5c61d5?_0x10688f[_0x5cdf04]:0x0,_0x5cdf04,_0x523013),_0x5cdf04 in _0x10688f||(_0x10688f[_0x5cdf04]=_0x30725d['start'],_0x5c61d5&&(_0x30725d['end']=_0x30725d['start'],_0x30725d['start']=0x0));

}],'prefilter':function(_0x1e0de9,_0x3ad0e1){
_0x3ad0e1?_0x1f1f7b['prefilters']['unshift'](_0x1e0de9):_0x1f1f7b['prefilters']['push'](_0x1e0de9);

}
});
_0x1804bf['speed']=function(_0x51b5e4,_0x190cc4,_0x5889c4){
var _0xc5e9ba=_0x51b5e4&&'object'==typeof _0x51b5e4?_0x1804bf['extend']({

},_0x51b5e4):{
'complete':_0x5889c4||!_0x5889c4&&_0x190cc4||_0x1804bf['isFunction'](_0x51b5e4)&&_0x51b5e4,'duration':_0x51b5e4,'easing':_0x5889c4&&_0x190cc4||_0x190cc4&&!_0x1804bf['isFunction'](_0x190cc4)&&_0x190cc4
};
return _0x1804bf['fx']['off']?_0xc5e9ba['duration']=0x0:'number'!=typeof _0xc5e9ba['duration']&&(_0xc5e9ba['duration']in _0x1804bf['fx']['speeds']?_0xc5e9ba['duration']=_0x1804bf['fx']['speeds'][_0xc5e9ba['duration']]:_0xc5e9ba['duration']=_0x1804bf['fx']['speeds']['_default']),null!=_0xc5e9ba['queue']&&!0x0!==_0xc5e9ba['queue']||(_0xc5e9ba['queue']='fx'),_0xc5e9ba['old']=_0xc5e9ba['complete'],_0xc5e9ba['complete']=function(){
_0x1804bf['isFunction'](_0xc5e9ba['old'])&&_0xc5e9ba['old']['call'](this);
_0xc5e9ba['queue']&&_0x1804bf['dequeue'](this,_0xc5e9ba['queue']);

},_0xc5e9ba;

};
_0x1804bf['fn']['extend']({
'fadeTo':function(_0x3928ef,_0x57284a,_0x280299,_0x4ae146){
return this['filter'](_0x1993be)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x57284a
},_0x3928ef,_0x280299,_0x4ae146);

},'animate':function(_0x3137f5,_0x351eb4,_0x989a09,_0x350066){
var _0x48e2ab=_0x1804bf['isEmptyObject'](_0x3137f5),_0x175f96=_0x1804bf['speed'](_0x351eb4,_0x989a09,_0x350066);
_0x351eb4=function(){
var _0x344d24=_0x1f1f7b(this,_0x1804bf['extend']({

},_0x3137f5),_0x175f96);
(_0x48e2ab||_0x5784cd['get'](this,'finish'))&&_0x344d24['stop'](!0x0);

};
return _0x351eb4['finish']=_0x351eb4,_0x48e2ab||!0x1===_0x175f96['queue']?this['each'](_0x351eb4):this['queue'](_0x175f96['queue'],_0x351eb4);

},'stop':function(_0x5538f9,_0x25cbfe,_0x55bf80){
var _0x117b71=function(_0x519a3f){
var _0x17577=_0x519a3f['stop'];
delete _0x519a3f['stop'];
_0x17577(_0x55bf80);

};
return'string'!=typeof _0x5538f9&&(_0x55bf80=_0x25cbfe,_0x25cbfe=_0x5538f9,_0x5538f9=void 0x0),_0x25cbfe&&!0x1!==_0x5538f9&&this['queue'](_0x5538f9||'fx',[]),this['each'](function(){
var _0x5c2726=!0x0,_0xb1dcaf=null!=_0x5538f9&&_0x5538f9+'queueHooks',_0x4c16c9=_0x1804bf['timers'],_0x59f0c6=_0x5784cd['get'](this);
if(_0xb1dcaf)_0x59f0c6[_0xb1dcaf]&&_0x59f0c6[_0xb1dcaf]['stop']&&_0x117b71(_0x59f0c6[_0xb1dcaf]);
else for(_0xb1dcaf in _0x59f0c6)_0x59f0c6[_0xb1dcaf]&&_0x59f0c6[_0xb1dcaf]['stop']&&_0x1324b0['test'](_0xb1dcaf)&&_0x117b71(_0x59f0c6[_0xb1dcaf]);
for(_0xb1dcaf=_0x4c16c9['length'];
_0xb1dcaf--;
)_0x4c16c9[_0xb1dcaf]['elem']!==this||null!=_0x5538f9&&_0x4c16c9[_0xb1dcaf]['queue']!==_0x5538f9||(_0x4c16c9[_0xb1dcaf]['anim']['stop'](_0x55bf80),_0x5c2726=!0x1,_0x4c16c9['splice'](_0xb1dcaf,0x1));
!_0x5c2726&&_0x55bf80||_0x1804bf['dequeue'](this,_0x5538f9);

});

},'finish':function(_0x5aa95b){
return!0x1!==_0x5aa95b&&(_0x5aa95b=_0x5aa95b||'fx'),this['each'](function(){
var _0x5787eb,_0x4d35a6=_0x5784cd['get'](this),_0x1053d3=_0x4d35a6[_0x5aa95b+'queue'];
_0x5787eb=_0x4d35a6[_0x5aa95b+'queueHooks'];
var _0x4ad839=_0x1804bf['timers'],_0x5d6b5f=_0x1053d3?_0x1053d3['length']:0x0;
_0x4d35a6['finish']=!0x0;
_0x1804bf['queue'](this,_0x5aa95b,[]);
_0x5787eb&&_0x5787eb['stop']&&_0x5787eb['stop']['call'](this,!0x0);
for(_0x5787eb=_0x4ad839['length'];
_0x5787eb--;
)_0x4ad839[_0x5787eb]['elem']===this&&_0x4ad839[_0x5787eb]['queue']===_0x5aa95b&&(_0x4ad839[_0x5787eb]['anim']['stop'](!0x0),_0x4ad839['splice'](_0x5787eb,0x1));
for(_0x5787eb=0x0;
_0x5787eb<_0x5d6b5f;
_0x5787eb++)_0x1053d3[_0x5787eb]&&_0x1053d3[_0x5787eb]['finish']&&_0x1053d3[_0x5787eb]['finish']['call'](this);
delete _0x4d35a6['finish'];

});

}
});
_0x1804bf['each'](['toggle','show','hide'],function(_0x5a31f8,_0x473b14){
var _0x425ecb=_0x1804bf['fn'][_0x473b14];
_0x1804bf['fn'][_0x473b14]=function(_0x488a01,_0x171b2d,_0x46f202){
return null==_0x488a01||'boolean'==typeof _0x488a01?_0x425ecb['apply'](this,arguments):this['animate'](_0x5c715f(_0x473b14,!0x0),_0x488a01,_0x171b2d,_0x46f202);

};

});
_0x1804bf['each']({
'slideDown':_0x5c715f('show'),'slideUp':_0x5c715f('hide'),'slideToggle':_0x5c715f('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x4cd207,_0x51f873){
_0x1804bf['fn'][_0x4cd207]=function(_0x5ed141,_0xd166da,_0x220c00){
return this['animate'](_0x51f873,_0x5ed141,_0xd166da,_0x220c00);

};

});
_0x1804bf['timers']=[];
_0x1804bf['fx']['tick']=function(){
var _0x71aa73,_0x41fa29=0x0,_0x548211=_0x1804bf['timers'];
for(_0x3fb080=_0x1804bf['now']();
_0x41fa29<_0x548211['length'];
_0x41fa29++)_0x71aa73=_0x548211[_0x41fa29],_0x71aa73()||_0x548211[_0x41fa29]!==_0x71aa73||_0x548211['splice'](_0x41fa29--,0x1);
_0x548211['length']||_0x1804bf['fx']['stop']();
_0x3fb080=void 0x0;

};
_0x1804bf['fx']['timer']=function(_0x3ed163){
_0x1804bf['timers']['push'](_0x3ed163);
_0x1804bf['fx']['start']();

};
_0x1804bf['fx']['interval']=0xd;
_0x1804bf['fx']['start']=function(){
_0x346bcd||(_0x346bcd=!0x0,_0x525aa0());

};
_0x1804bf['fx']['stop']=function(){
_0x346bcd=null;

};
_0x1804bf['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x1804bf['fn']['delay']=function(_0x3c2a5e,_0x399325){
return _0x3c2a5e=_0x1804bf['fx']?_0x1804bf['fx']['speeds'][_0x3c2a5e]||_0x3c2a5e:_0x3c2a5e,_0x399325=_0x399325||'fx',this['queue'](_0x399325,function(_0x580d08,_0x34917b){
var _0x564da7=_0x487e8e['setTimeout'](_0x580d08,_0x3c2a5e);
_0x34917b['stop']=function(){
_0x487e8e['clearTimeout'](_0x564da7);

};

});

};
var _0x1a6c0e=_0x433c0e['createElement']('input'),_0xf82711=_0x433c0e['createElement']('select')['appendChild'](_0x433c0e['createElement']('option'));
_0x1a6c0e['type']='checkbox';
_0x3f4fd2['checkOn']=''!==_0x1a6c0e['value'];
_0x3f4fd2['optSelected']=_0xf82711['selected'];
_0x1a6c0e=_0x433c0e['createElement']('input');
_0x1a6c0e['value']='t';
_0x1a6c0e['type']='radio';
_0x3f4fd2['radioValue']='t'===_0x1a6c0e['value'];
var _0x4b0561,_0x12c6cc=_0x1804bf['expr']['attrHandle'];
_0x1804bf['fn']['extend']({
'attr':function(_0x3f4d88,_0x202f45){
return _0x5f34d2(this,_0x1804bf['attr'],_0x3f4d88,_0x202f45,0x1<arguments['length']);

},'removeAttr':function(_0x28044c){
return this['each'](function(){
_0x1804bf['removeAttr'](this,_0x28044c);

});

}
});
_0x1804bf['extend']({
'attr':function(_0x4e56d7,_0x1e26ee,_0x5b01d7){
var _0x39f2a6,_0x333b81,_0x45c9a8=_0x4e56d7['nodeType'];
if(0x3!==_0x45c9a8&&0x8!==_0x45c9a8&&0x2!==_0x45c9a8)return'undefined'==typeof _0x4e56d7['getAttribute']?_0x1804bf['prop'](_0x4e56d7,_0x1e26ee,_0x5b01d7):(0x1===_0x45c9a8&&_0x1804bf['isXMLDoc'](_0x4e56d7)||(_0x333b81=_0x1804bf['attrHooks'][_0x1e26ee['toLowerCase']()]||(_0x1804bf['expr']['match']['bool']['test'](_0x1e26ee)?_0x4b0561:void 0x0)),void 0x0!==_0x5b01d7?null===_0x5b01d7?void _0x1804bf['removeAttr'](_0x4e56d7,_0x1e26ee):_0x333b81&&'set'in _0x333b81&&void 0x0!==(_0x39f2a6=_0x333b81['set'](_0x4e56d7,_0x5b01d7,_0x1e26ee))?_0x39f2a6:(_0x4e56d7['setAttribute'](_0x1e26ee,_0x5b01d7+''),_0x5b01d7):_0x333b81&&'get'in _0x333b81&&null!==(_0x39f2a6=_0x333b81['get'](_0x4e56d7,_0x1e26ee))?_0x39f2a6:(_0x39f2a6=_0x1804bf['find']['attr'](_0x4e56d7,_0x1e26ee),null==_0x39f2a6?void 0x0:_0x39f2a6));

},'attrHooks':{
'type':{
'set':function(_0x57fff0,_0x2f0c9c){
if(!_0x3f4fd2['radioValue']&&'radio'===_0x2f0c9c&&_0x510157(_0x57fff0,'input')){
var _0x3a3217=_0x57fff0['value'];
return _0x57fff0['setAttribute']('type',_0x2f0c9c),_0x3a3217&&(_0x57fff0['value']=_0x3a3217),_0x2f0c9c;

}
}
}
},'removeAttr':function(_0x538c83,_0x56e9cd){
var _0x9eb825,_0x4e957b=0x0,_0x238fce=_0x56e9cd&&_0x56e9cd['match'](_0x26fc30);
if(_0x238fce&&0x1===_0x538c83['nodeType'])for(;
_0x9eb825=_0x238fce[_0x4e957b++];
)_0x538c83['removeAttribute'](_0x9eb825);

}
});
_0x4b0561={
'set':function(_0x846bb1,_0x9df3c0,_0x803c9c){
return!0x1===_0x9df3c0?_0x1804bf['removeAttr'](_0x846bb1,_0x803c9c):_0x846bb1['setAttribute'](_0x803c9c,_0x803c9c),_0x803c9c;

}
};
_0x1804bf['each'](_0x1804bf['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x3d066b,_0x6262e){
var _0x440062=_0x12c6cc[_0x6262e]||_0x1804bf['find']['attr'];
_0x12c6cc[_0x6262e]=function(_0x30d338,_0x1b3555,_0x78bfd3){
var _0xa7637e,_0x54d207,_0x1d2fa6=_0x1b3555['toLowerCase']();
return _0x78bfd3||(_0x54d207=_0x12c6cc[_0x1d2fa6],_0x12c6cc[_0x1d2fa6]=_0xa7637e,_0xa7637e=null!=_0x440062(_0x30d338,_0x1b3555,_0x78bfd3)?_0x1d2fa6:null,_0x12c6cc[_0x1d2fa6]=_0x54d207),_0xa7637e;

};

});
var _0x146a6c=/^(?:input|select|textarea|button)$/i,_0x17c67c=/^(?:a|area)$/i;
_0x1804bf['fn']['extend']({
'prop':function(_0x22e656,_0x579980){
return _0x5f34d2(this,_0x1804bf['prop'],_0x22e656,_0x579980,0x1<arguments['length']);

},'removeProp':function(_0x93ca38){
return this['each'](function(){
delete this[_0x1804bf['propFix'][_0x93ca38]||_0x93ca38];

});

}
});
_0x1804bf['extend']({
'prop':function(_0x32c0c0,_0x33ddbc,_0x5de5ab){
var _0x13a0a7,_0x110c6f,_0x2ba61b=_0x32c0c0['nodeType'];
if(0x3!==_0x2ba61b&&0x8!==_0x2ba61b&&0x2!==_0x2ba61b)return 0x1===_0x2ba61b&&_0x1804bf['isXMLDoc'](_0x32c0c0)||(_0x33ddbc=_0x1804bf['propFix'][_0x33ddbc]||_0x33ddbc,_0x110c6f=_0x1804bf['propHooks'][_0x33ddbc]),void 0x0!==_0x5de5ab?_0x110c6f&&'set'in _0x110c6f&&void 0x0!==(_0x13a0a7=_0x110c6f['set'](_0x32c0c0,_0x5de5ab,_0x33ddbc))?_0x13a0a7:_0x32c0c0[_0x33ddbc]=_0x5de5ab:_0x110c6f&&'get'in _0x110c6f&&null!==(_0x13a0a7=_0x110c6f['get'](_0x32c0c0,_0x33ddbc))?_0x13a0a7:_0x32c0c0[_0x33ddbc];

},'propHooks':{
'tabIndex':{
'get':function(_0x306f3e){
var _0x552698=_0x1804bf['find']['attr'](_0x306f3e,'tabindex');
return _0x552698?parseInt(_0x552698,0xa):_0x146a6c['test'](_0x306f3e['nodeName'])||_0x17c67c['test'](_0x306f3e['nodeName'])&&_0x306f3e['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x3f4fd2['optSelected']||(_0x1804bf['propHooks']['selected']={
'get':function(_0x2f8c61){
_0x2f8c61=_0x2f8c61['parentNode'];
return _0x2f8c61&&_0x2f8c61['parentNode']&&_0x2f8c61['parentNode']['selectedIndex'],null;

},'set':function(_0x5447f2){
_0x5447f2=_0x5447f2['parentNode'];
_0x5447f2&&(_0x5447f2['selectedIndex'],_0x5447f2['parentNode']&&_0x5447f2['parentNode']['selectedIndex']);

}
});
_0x1804bf['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x1804bf['propFix'][this['toLowerCase']()]=this;

});
_0x1804bf['fn']['extend']({
'addClass':function(_0x1e36d1){
var _0x4848ae,_0x31b87c,_0x5bb078,_0x12e72d,_0x28c5f9,_0x2a657b,_0x30060b=0x0;
if(_0x1804bf['isFunction'](_0x1e36d1))return this['each'](function(_0x51ec6e){
_0x1804bf(this)['addClass'](_0x1e36d1['call'](this,_0x51ec6e,_0x2a41aa(this)));

});
if('string'==typeof _0x1e36d1&&_0x1e36d1)for(_0x4848ae=_0x1e36d1['match'](_0x26fc30)||[];
_0x31b87c=this[_0x30060b++];
)if(_0x12e72d=_0x2a41aa(_0x31b87c),_0x5bb078=0x1===_0x31b87c['nodeType']&&'\x20'+_0xdd2195(_0x12e72d)+'\x20'){
for(_0x2a657b=0x0;
_0x28c5f9=_0x4848ae[_0x2a657b++];
)0x0>_0x5bb078['indexOf']('\x20'+_0x28c5f9+'\x20')&&(_0x5bb078+=_0x28c5f9+'\x20');
_0x5bb078=_0xdd2195(_0x5bb078);
_0x12e72d!==_0x5bb078&&_0x31b87c['setAttribute']('class',_0x5bb078);

}return this;

},'removeClass':function(_0x171619){
var _0x59e530,_0x51e067,_0x15f42f,_0x18fb42,_0xcde05b,_0x38b02e,_0x209c23=0x0;
if(_0x1804bf['isFunction'](_0x171619))return this['each'](function(_0x43142a){
_0x1804bf(this)['removeClass'](_0x171619['call'](this,_0x43142a,_0x2a41aa(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x171619&&_0x171619)for(_0x59e530=_0x171619['match'](_0x26fc30)||[];
_0x51e067=this[_0x209c23++];
)if(_0x18fb42=_0x2a41aa(_0x51e067),_0x15f42f=0x1===_0x51e067['nodeType']&&'\x20'+_0xdd2195(_0x18fb42)+'\x20'){
for(_0x38b02e=0x0;
_0xcde05b=_0x59e530[_0x38b02e++];
)for(;
-0x1<_0x15f42f['indexOf']('\x20'+_0xcde05b+'\x20');
)_0x15f42f=_0x15f42f['replace']('\x20'+_0xcde05b+'\x20','\x20');
_0x15f42f=_0xdd2195(_0x15f42f);
_0x18fb42!==_0x15f42f&&_0x51e067['setAttribute']('class',_0x15f42f);

}return this;

},'toggleClass':function(_0x225659,_0x47e929){
var _0x33d9b4=typeof _0x225659;
return'boolean'==typeof _0x47e929&&'string'===_0x33d9b4?_0x47e929?this['addClass'](_0x225659):this['removeClass'](_0x225659):_0x1804bf['isFunction'](_0x225659)?this['each'](function(_0x21ded1){
_0x1804bf(this)['toggleClass'](_0x225659['call'](this,_0x21ded1,_0x2a41aa(this),_0x47e929),_0x47e929);

}):this['each'](function(){
var _0x1285b2,_0x2fb33b,_0x52b571,_0x41382a;
if('string'===_0x33d9b4){
_0x2fb33b=0x0;
_0x52b571=_0x1804bf(this);
for(_0x41382a=_0x225659['match'](_0x26fc30)||[];
_0x1285b2=_0x41382a[_0x2fb33b++];
)_0x52b571['hasClass'](_0x1285b2)?_0x52b571['removeClass'](_0x1285b2):_0x52b571['addClass'](_0x1285b2);

}else void 0x0!==_0x225659&&'boolean'!==_0x33d9b4||(_0x1285b2=_0x2a41aa(this),_0x1285b2&&_0x5784cd['set'](this,'__className__',_0x1285b2),this['setAttribute']&&this['setAttribute']('class',_0x1285b2||!0x1===_0x225659?'':_0x5784cd['get'](this,'__className__')||''));

});

},'hasClass':function(_0x48c518){
var _0x822e33,_0x4fca1c=0x0;
for(_0x48c518='\x20'+_0x48c518+'\x20';
_0x822e33=this[_0x4fca1c++];
)if(0x1===_0x822e33['nodeType']&&-0x1<('\x20'+_0xdd2195(_0x2a41aa(_0x822e33))+'\x20')['indexOf'](_0x48c518))return!0x0;
return!0x1;

}
});
var _0x25ed65=/\r/g;
_0x1804bf['fn']['extend']({
'val':function(_0x208483){
var _0x7e5d86,_0x1c9cef,_0x43d0fa,_0x59e9c6=this[0x0];
if(arguments['length'])return _0x43d0fa=_0x1804bf['isFunction'](_0x208483),this['each'](function(_0x45f929){
var _0x8b83ec;
0x1===this['nodeType']&&(_0x8b83ec=_0x43d0fa?_0x208483['call'](this,_0x45f929,_0x1804bf(this)['val']()):_0x208483,null==_0x8b83ec?_0x8b83ec='':'number'==typeof _0x8b83ec?_0x8b83ec+='':Array['isArray'](_0x8b83ec)&&(_0x8b83ec=_0x1804bf['map'](_0x8b83ec,function(_0x31492f){
return null==_0x31492f?'':_0x31492f+'';

})),_0x7e5d86=_0x1804bf['valHooks'][this['type']]||_0x1804bf['valHooks'][this['nodeName']['toLowerCase']()],_0x7e5d86&&'set'in _0x7e5d86&&void 0x0!==_0x7e5d86['set'](this,_0x8b83ec,'value')||(this['value']=_0x8b83ec));

});
if(_0x59e9c6)return _0x7e5d86=_0x1804bf['valHooks'][_0x59e9c6['type']]||_0x1804bf['valHooks'][_0x59e9c6['nodeName']['toLowerCase']()],_0x7e5d86&&'get'in _0x7e5d86&&void 0x0!==(_0x1c9cef=_0x7e5d86['get'](_0x59e9c6,'value'))?_0x1c9cef:(_0x1c9cef=_0x59e9c6['value'],'string'==typeof _0x1c9cef?_0x1c9cef['replace'](_0x25ed65,''):null==_0x1c9cef?'':_0x1c9cef);

}
});
_0x1804bf['extend']({
'valHooks':{
'option':{
'get':function(_0x49be6d){
var _0x51de0a=_0x1804bf['find']['attr'](_0x49be6d,'value');
return null!=_0x51de0a?_0x51de0a:_0xdd2195(_0x1804bf['text'](_0x49be6d));

}
},'select':{
'get':function(_0x334a77){
var _0x492c69,_0x5a3a84,_0x5a461c=_0x334a77['options'],_0x117423=_0x334a77['selectedIndex'],_0x302cce='select-one'===_0x334a77['type'],_0x2c845e=_0x302cce?null:[],_0x34b918=_0x302cce?_0x117423+0x1:_0x5a461c['length'];
for(_0x5a3a84=0x0>_0x117423?_0x34b918:_0x302cce?_0x117423:0x0;
_0x5a3a84<_0x34b918;
_0x5a3a84++)if(_0x492c69=_0x5a461c[_0x5a3a84],(_0x492c69['selected']||_0x5a3a84===_0x117423)&&!_0x492c69['disabled']&&(!_0x492c69['parentNode']['disabled']||!_0x510157(_0x492c69['parentNode'],'optgroup'))){
if(_0x334a77=_0x1804bf(_0x492c69)['val'](),_0x302cce)return _0x334a77;
_0x2c845e['push'](_0x334a77);

}return _0x2c845e;

},'set':function(_0x420d1c,_0x4d3ffd){
for(var _0x1d32ab,_0x43c672,_0x3a2622=_0x420d1c['options'],_0x33d071=_0x1804bf['makeArray'](_0x4d3ffd),_0x344218=_0x3a2622['length'];
_0x344218--;
)_0x43c672=_0x3a2622[_0x344218],(_0x43c672['selected']=-0x1<_0x1804bf['inArray'](_0x1804bf['valHooks']['option']['get'](_0x43c672),_0x33d071))&&(_0x1d32ab=!0x0);
return _0x1d32ab||(_0x420d1c['selectedIndex']=-0x1),_0x33d071;

}
}
}
});
_0x1804bf['each'](['radio','checkbox'],function(){
_0x1804bf['valHooks'][this]={
'set':function(_0x38af72,_0x235bb4){
if(Array['isArray'](_0x235bb4))return _0x38af72['checked']=-0x1<_0x1804bf['inArray'](_0x1804bf(_0x38af72)['val'](),_0x235bb4);

}
};
_0x3f4fd2['checkOn']||(_0x1804bf['valHooks'][this]['get']=function(_0x280778){
return null===_0x280778['getAttribute']('value')?'on':_0x280778['value'];

});

});
var _0x1bbf57=/^(?:focusinfocus|focusoutblur)$/;
_0x1804bf['extend'](_0x1804bf['event'],{
'trigger':function(_0x3586c2,_0x959b76,_0x26a66f,_0x57d580){
var _0x1022f0,_0x5bb450,_0x1f1809,_0x3bce00,_0x366993,_0x3297d2,_0x5513f4,_0x35c26d=[_0x26a66f||_0x433c0e],_0x27e13d=_0x178ef2['call'](_0x3586c2,'type')?_0x3586c2['type']:_0x3586c2;
_0x1022f0=_0x178ef2['call'](_0x3586c2,'namespace')?_0x3586c2['namespace']['split']('.'):[];
if(_0x5bb450=_0x1f1809=_0x26a66f=_0x26a66f||_0x433c0e,0x3!==_0x26a66f['nodeType']&&0x8!==_0x26a66f['nodeType']&&!_0x1bbf57['test'](_0x27e13d+_0x1804bf['event']['triggered'])&&(-0x1<_0x27e13d['indexOf']('.')&&(_0x1022f0=_0x27e13d['split']('.'),_0x27e13d=_0x1022f0['shift'](),_0x1022f0['sort']()),_0x366993=0x0>_0x27e13d['indexOf'](':')&&'on'+_0x27e13d,_0x3586c2=_0x3586c2[_0x1804bf['expando']]?_0x3586c2:new _0x1804bf['Event'](_0x27e13d,'object'==typeof _0x3586c2&&_0x3586c2),_0x3586c2['isTrigger']=_0x57d580?0x2:0x3,_0x3586c2['namespace']=_0x1022f0['join']('.'),_0x3586c2['rnamespace']=_0x3586c2['namespace']?RegExp('(^|\x5c.)'+_0x1022f0['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3586c2['result']=void 0x0,_0x3586c2['target']||(_0x3586c2['target']=_0x26a66f),_0x959b76=null==_0x959b76?[_0x3586c2]:_0x1804bf['makeArray'](_0x959b76,[_0x3586c2]),_0x5513f4=_0x1804bf['event']['special'][_0x27e13d]||{

},_0x57d580||!_0x5513f4['trigger']||!0x1!==_0x5513f4['trigger']['apply'](_0x26a66f,_0x959b76))){
if(!_0x57d580&&!_0x5513f4['noBubble']&&!_0x1804bf['isWindow'](_0x26a66f)){
_0x3bce00=_0x5513f4['delegateType']||_0x27e13d;
for(_0x1bbf57['test'](_0x3bce00+_0x27e13d)||(_0x5bb450=_0x5bb450['parentNode']);
_0x5bb450;
_0x5bb450=_0x5bb450['parentNode'])_0x35c26d['push'](_0x5bb450),_0x1f1809=_0x5bb450;
_0x1f1809===(_0x26a66f['ownerDocument']||_0x433c0e)&&_0x35c26d['push'](_0x1f1809['defaultView']||_0x1f1809['parentWindow']||_0x487e8e);

}for(_0x1022f0=0x0;
(_0x5bb450=_0x35c26d[_0x1022f0++])&&!_0x3586c2['isPropagationStopped']();
)_0x3586c2['type']=0x1<_0x1022f0?_0x3bce00:_0x5513f4['bindType']||_0x27e13d,(_0x3297d2=(_0x5784cd['get'](_0x5bb450,'events')||{

})[_0x3586c2['type']]&&_0x5784cd['get'](_0x5bb450,'handle'))&&_0x3297d2['apply'](_0x5bb450,_0x959b76),(_0x3297d2=_0x366993&&_0x5bb450[_0x366993])&&_0x3297d2['apply']&&_0x194682(_0x5bb450)&&(_0x3586c2['result']=_0x3297d2['apply'](_0x5bb450,_0x959b76),!0x1===_0x3586c2['result']&&_0x3586c2['preventDefault']());
return _0x3586c2['type']=_0x27e13d,_0x57d580||_0x3586c2['isDefaultPrevented']()||_0x5513f4['_default']&&!0x1!==_0x5513f4['_default']['apply'](_0x35c26d['pop'](),_0x959b76)||!_0x194682(_0x26a66f)||_0x366993&&_0x1804bf['isFunction'](_0x26a66f[_0x27e13d])&&!_0x1804bf['isWindow'](_0x26a66f)&&(_0x1f1809=_0x26a66f[_0x366993],_0x1f1809&&(_0x26a66f[_0x366993]=null),_0x1804bf['event']['triggered']=_0x27e13d,_0x26a66f[_0x27e13d](),_0x1804bf['event']['triggered']=void 0x0,_0x1f1809&&(_0x26a66f[_0x366993]=_0x1f1809)),_0x3586c2['result'];

}
},'simulate':function(_0x51a658,_0x5a7cd9,_0x4c5a09){
_0x51a658=_0x1804bf['extend'](new _0x1804bf['Event'](),_0x4c5a09,{
'type':_0x51a658,'isSimulated':!0x0
});
_0x1804bf['event']['trigger'](_0x51a658,null,_0x5a7cd9);

}
});
_0x1804bf['fn']['extend']({
'trigger':function(_0x53f34d,_0x44aed2){
return this['each'](function(){
_0x1804bf['event']['trigger'](_0x53f34d,_0x44aed2,this);

});

},'triggerHandler':function(_0x2d1f29,_0xa23f46){
var _0x105766=this[0x0];
if(_0x105766)return _0x1804bf['event']['trigger'](_0x2d1f29,_0xa23f46,_0x105766,!0x0);

}
});
_0x1804bf['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x2f78ee,_0x3549eb){
_0x1804bf['fn'][_0x3549eb]=function(_0x32669c,_0x4e8434){
return 0x0<arguments['length']?this['on'](_0x3549eb,null,_0x32669c,_0x4e8434):this['trigger'](_0x3549eb);

};

});
_0x1804bf['fn']['extend']({
'hover':function(_0x4c37a5,_0x177aef){
return this['mouseenter'](_0x4c37a5)['mouseleave'](_0x177aef||_0x4c37a5);

}
});
_0x3f4fd2['focusin']='onfocusin'in _0x487e8e;
_0x3f4fd2['focusin']||_0x1804bf['each']({
'focus':'focusin','blur':'focusout'
},function(_0x13daf8,_0x10c734){
var _0x2ef980=function(_0xb60b44){
_0x1804bf['event']['simulate'](_0x10c734,_0xb60b44['target'],_0x1804bf['event']['fix'](_0xb60b44));

};
_0x1804bf['event']['special'][_0x10c734]={
'setup':function(){
var _0x4a98eb=this['ownerDocument']||this,_0x314fcc=_0x5784cd['access'](_0x4a98eb,_0x10c734);
_0x314fcc||_0x4a98eb['addEventListener'](_0x13daf8,_0x2ef980,!0x0);
_0x5784cd['access'](_0x4a98eb,_0x10c734,(_0x314fcc||0x0)+0x1);

},'teardown':function(){
var _0x295b88=this['ownerDocument']||this,_0x331bb6=_0x5784cd['access'](_0x295b88,_0x10c734)-0x1;
_0x331bb6?_0x5784cd['access'](_0x295b88,_0x10c734,_0x331bb6):(_0x295b88['removeEventListener'](_0x13daf8,_0x2ef980,!0x0),_0x5784cd['remove'](_0x295b88,_0x10c734));

}
};

});
var _0x1cf2c6=_0x487e8e['location'],_0x3f6b16=_0x1804bf['now'](),_0x22f683=/\?/;
_0x1804bf['parseXML']=function(_0x34a3ac){
var _0x2eec68;
if(!_0x34a3ac||'string'!=typeof _0x34a3ac)return null;
try{
_0x2eec68=new _0x487e8e['DOMParser']()['parseFromString'](_0x34a3ac,'text/xml');

}catch(_0x2f102a){
_0x2eec68=void 0x0;

}return _0x2eec68&&!_0x2eec68['getElementsByTagName']('parsererror')['length']||_0x1804bf['error']('Invalid\x20XML:\x20'+_0x34a3ac),_0x2eec68;

};
var _0x57e449=/\[\]$/,_0x268c4b=/\r?\n/g,_0x459857=/^(?:submit|button|image|reset|file)$/i,_0x17f3e3=/^(?:input|select|textarea|keygen)/i;
_0x1804bf['param']=function(_0x36247a,_0x3873cb){
var _0x496fb3,_0x49d331=[],_0x2dfea7=function(_0x463002,_0x204490){
var _0x438347=_0x1804bf['isFunction'](_0x204490)?_0x204490():_0x204490;
_0x49d331[_0x49d331['length']]=encodeURIComponent(_0x463002)+'='+encodeURIComponent(null==_0x438347?'':_0x438347);

};
if(Array['isArray'](_0x36247a)||_0x36247a['jquery']&&!_0x1804bf['isPlainObject'](_0x36247a))_0x1804bf['each'](_0x36247a,function(){
_0x2dfea7(this['name'],this['value']);

});
else for(_0x496fb3 in _0x36247a)_0x232549(_0x496fb3,_0x36247a[_0x496fb3],_0x3873cb,_0x2dfea7);
return _0x49d331['join']('&');

};
_0x1804bf['fn']['extend']({
'serialize':function(){
return _0x1804bf['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x5a9b58=_0x1804bf['prop'](this,'elements');
return _0x5a9b58?_0x1804bf['makeArray'](_0x5a9b58):this;

})['filter'](function(){
var _0x39639e=this['type'];
return this['name']&&!_0x1804bf(this)['is'](':disabled')&&_0x17f3e3['test'](this['nodeName'])&&!_0x459857['test'](_0x39639e)&&(this['checked']||!_0x531bf3['test'](_0x39639e));

})['map'](function(_0x4de753,_0x5020aa){
var _0x8ebac2=_0x1804bf(this)['val']();
return null==_0x8ebac2?null:Array['isArray'](_0x8ebac2)?_0x1804bf['map'](_0x8ebac2,function(_0x9d72c){
return{
'name':_0x5020aa['name'],'value':_0x9d72c['replace'](_0x268c4b,'\x0d\x0a')
};

}):{
'name':_0x5020aa['name'],'value':_0x8ebac2['replace'](_0x268c4b,'\x0d\x0a')
};

})['get']();

}
});
var _0x2fac21=/%20/g,_0x12fb47=/#.*$/,_0x2e95bc=/([?&])_=[^&]*/,_0x122c5f=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x1876dc=/^(?:GET|HEAD)$/,_0x93a5aa=/^\/\//,_0x30c82b={

},_0x2affc7={

},_0x5c1a1c='*/'['concat']('*'),_0x131737=_0x433c0e['createElement']('a');
_0x131737['href']=_0x1cf2c6['href'];
_0x1804bf['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x1cf2c6['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x1cf2c6['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x5c1a1c,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x1804bf['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x1d91e1,_0x56b504){
return _0x56b504?_0x5b900a(_0x5b900a(_0x1d91e1,_0x1804bf['ajaxSettings']),_0x56b504):_0x5b900a(_0x1804bf['ajaxSettings'],_0x1d91e1);

},'ajaxPrefilter':_0x1d0ac1(_0x30c82b),'ajaxTransport':_0x1d0ac1(_0x2affc7),'ajax':function(_0x56d63e,_0x224f11){
function _0x565be7(_0x496240,_0x329996,_0x1b1bab,_0xdc215c){
var _0x2e521e,_0x3ccf3b,_0x4c5a40,_0x24560e,_0x20f71c=_0x329996;
if(!_0x4b998f){
_0x4b998f=!0x0;
_0x52ac03&&_0x487e8e['clearTimeout'](_0x52ac03);
_0x3bba6b=void 0x0;
_0x309226=_0xdc215c||'';
_0x59fa5a['readyState']=0x0<_0x496240?0x4:0x0;
_0xdc215c=0xc8<=_0x496240&&0x12c>_0x496240||0x130===_0x496240;
if(_0x1b1bab){
_0x4c5a40=_0x529986;
for(var _0x3a77df=_0x59fa5a,_0x2d0ecd,_0x161d2e,_0x510d3e,_0x336995,_0xe7c8ac=_0x4c5a40['contents'],_0x3a0059=_0x4c5a40['dataTypes'];
'*'===_0x3a0059[0x0];
)_0x3a0059['shift'](),void 0x0===_0x2d0ecd&&(_0x2d0ecd=_0x4c5a40['mimeType']||_0x3a77df['getResponseHeader']('Content-Type'));
if(_0x2d0ecd)for(_0x161d2e in _0xe7c8ac)if(_0xe7c8ac[_0x161d2e]&&_0xe7c8ac[_0x161d2e]['test'](_0x2d0ecd)){
_0x3a0059['unshift'](_0x161d2e);
break;

}if(_0x3a0059[0x0]in _0x1b1bab)_0x510d3e=_0x3a0059[0x0];
else{
for(_0x161d2e in _0x1b1bab){
if(!_0x3a0059[0x0]||_0x4c5a40['converters'][_0x161d2e+'\x20'+_0x3a0059[0x0]]){
_0x510d3e=_0x161d2e;
break;

}_0x336995||(_0x336995=_0x161d2e);

}_0x510d3e=_0x510d3e||_0x336995;

}_0x4c5a40=_0x1b1bab=_0x510d3e?(_0x510d3e!==_0x3a0059[0x0]&&_0x3a0059['unshift'](_0x510d3e),_0x1b1bab[_0x510d3e]):void 0x0;

}var _0x5bfd19;
_0xa57bff:{
_0x1b1bab=_0x529986;
_0x2d0ecd=_0x4c5a40;
_0x161d2e=_0x59fa5a;
_0x510d3e=_0xdc215c;
var _0x2093c3,_0x129313,_0x2598a2;
_0x4c5a40={

};
_0x3a77df=_0x1b1bab['dataTypes']['slice']();
if(_0x3a77df[0x1])for(_0x2093c3 in _0x1b1bab['converters'])_0x4c5a40[_0x2093c3['toLowerCase']()]=_0x1b1bab['converters'][_0x2093c3];
for(_0x336995=_0x3a77df['shift']();
_0x336995;
)if(_0x1b1bab['responseFields'][_0x336995]&&(_0x161d2e[_0x1b1bab['responseFields'][_0x336995]]=_0x2d0ecd),!_0x2598a2&&_0x510d3e&&_0x1b1bab['dataFilter']&&(_0x2d0ecd=_0x1b1bab['dataFilter'](_0x2d0ecd,_0x1b1bab['dataType'])),_0x2598a2=_0x336995,_0x336995=_0x3a77df['shift']())if('*'===_0x336995)_0x336995=_0x2598a2;
else if('*'!==_0x2598a2&&_0x2598a2!==_0x336995){
if(_0x2093c3=_0x4c5a40[_0x2598a2+'\x20'+_0x336995]||_0x4c5a40['*\x20'+_0x336995],!_0x2093c3)for(_0x5bfd19 in _0x4c5a40)if(_0x129313=_0x5bfd19['split']('\x20'),_0x129313[0x1]===_0x336995&&(_0x2093c3=_0x4c5a40[_0x2598a2+'\x20'+_0x129313[0x0]]||_0x4c5a40['*\x20'+_0x129313[0x0]])){
!0x0===_0x2093c3?_0x2093c3=_0x4c5a40[_0x5bfd19]:!0x0!==_0x4c5a40[_0x5bfd19]&&(_0x336995=_0x129313[0x0],_0x3a77df['unshift'](_0x129313[0x1]));
break;

}if(!0x0!==_0x2093c3)if(_0x2093c3&&_0x1b1bab['throws'])_0x2d0ecd=_0x2093c3(_0x2d0ecd);
else try{
_0x2d0ecd=_0x2093c3(_0x2d0ecd);

}catch(_0x536ae2){
_0x5bfd19={
'state':'parsererror','error':_0x2093c3?_0x536ae2:'No\x20conversion\x20from\x20'+_0x2598a2+'\x20to\x20'+_0x336995
};
break _0xa57bff;

}
}_0x5bfd19={
'state':'success','data':_0x2d0ecd
};

}_0x4c5a40=_0x5bfd19;
_0xdc215c?(_0x529986['ifModified']&&(_0x24560e=_0x59fa5a['getResponseHeader']('Last-Modified'),_0x24560e&&(_0x1804bf['lastModified'][_0x421211]=_0x24560e),_0x24560e=_0x59fa5a['getResponseHeader']('etag'),_0x24560e&&(_0x1804bf['etag'][_0x421211]=_0x24560e)),0xcc===_0x496240||'HEAD'===_0x529986['type']?_0x20f71c='nocontent':0x130===_0x496240?_0x20f71c='notmodified':(_0x20f71c=_0x4c5a40['state'],_0x2e521e=_0x4c5a40['data'],_0x3ccf3b=_0x4c5a40['error'],_0xdc215c=!_0x3ccf3b)):(_0x3ccf3b=_0x20f71c,!_0x496240&&_0x20f71c||(_0x20f71c='error',0x0>_0x496240&&(_0x496240=0x0)));
_0x59fa5a['status']=_0x496240;
_0x59fa5a['statusText']=(_0x329996||_0x20f71c)+'';
_0xdc215c?_0x31e931['resolveWith'](_0x5e93cd,[_0x2e521e,_0x20f71c,_0x59fa5a]):_0x31e931['rejectWith'](_0x5e93cd,[_0x59fa5a,_0x20f71c,_0x3ccf3b]);
_0x59fa5a['statusCode'](_0x46f952);
_0x46f952=void 0x0;
_0x15fa26&&_0x386874['trigger'](_0xdc215c?'ajaxSuccess':'ajaxError',[_0x59fa5a,_0x529986,_0xdc215c?_0x2e521e:_0x3ccf3b]);
_0x332d53['fireWith'](_0x5e93cd,[_0x59fa5a,_0x20f71c]);
_0x15fa26&&(_0x386874['trigger']('ajaxComplete',[_0x59fa5a,_0x529986]),--_0x1804bf['active']||_0x1804bf['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x56d63e&&(_0x224f11=_0x56d63e,_0x56d63e=void 0x0);
_0x224f11=_0x224f11||{

};
var _0x3bba6b,_0x421211,_0x309226,_0x45d03f,_0x52ac03,_0x3b3493,_0x4b998f,_0x15fa26,_0x5386ad,_0x1ef772,_0x529986=_0x1804bf['ajaxSetup']({

},_0x224f11),_0x5e93cd=_0x529986['context']||_0x529986,_0x386874=_0x529986['context']&&(_0x5e93cd['nodeType']||_0x5e93cd['jquery'])?_0x1804bf(_0x5e93cd):_0x1804bf['event'],_0x31e931=_0x1804bf['Deferred'](),_0x332d53=_0x1804bf['Callbacks']('once\x20memory'),_0x46f952=_0x529986['statusCode']||{

},_0x55d6df={

},_0xcfe72={

},_0x65d248='canceled',_0x59fa5a={
'readyState':0x0,'getResponseHeader':function(_0x44dc14){
var _0x43f881;
if(_0x4b998f){
if(!_0x45d03f)for(_0x45d03f={

};
_0x43f881=_0x122c5f['exec'](_0x309226);
)_0x45d03f[_0x43f881[0x1]['toLowerCase']()]=_0x43f881[0x2];
_0x43f881=_0x45d03f[_0x44dc14['toLowerCase']()];

}return null==_0x43f881?null:_0x43f881;

},'getAllResponseHeaders':function(){
return _0x4b998f?_0x309226:null;

},'setRequestHeader':function(_0x370758,_0x59c828){
return null==_0x4b998f&&(_0x370758=_0xcfe72[_0x370758['toLowerCase']()]=_0xcfe72[_0x370758['toLowerCase']()]||_0x370758,_0x55d6df[_0x370758]=_0x59c828),this;

},'overrideMimeType':function(_0x1c05a6){
return null==_0x4b998f&&(_0x529986['mimeType']=_0x1c05a6),this;

},'statusCode':function(_0x45251d){
var _0x2b2475;
if(_0x45251d)if(_0x4b998f)_0x59fa5a['always'](_0x45251d[_0x59fa5a['status']]);
else for(_0x2b2475 in _0x45251d)_0x46f952[_0x2b2475]=[_0x46f952[_0x2b2475],_0x45251d[_0x2b2475]];
return this;

},'abort':function(_0x307195){
_0x307195=_0x307195||_0x65d248;
return _0x3bba6b&&_0x3bba6b['abort'](_0x307195),_0x565be7(0x0,_0x307195),this;

}
};
if(_0x31e931['promise'](_0x59fa5a),_0x529986['url']=((_0x56d63e||_0x529986['url']||_0x1cf2c6['href'])+'')['replace'](_0x93a5aa,_0x1cf2c6['protocol']+'//'),_0x529986['type']=_0x224f11['method']||_0x224f11['type']||_0x529986['method']||_0x529986['type'],_0x529986['dataTypes']=(_0x529986['dataType']||'*')['toLowerCase']()['match'](_0x26fc30)||[''],null==_0x529986['crossDomain']){
_0x3b3493=_0x433c0e['createElement']('a');
try{
_0x3b3493['href']=_0x529986['url'],_0x3b3493['href']=_0x3b3493['href'],_0x529986['crossDomain']=_0x131737['protocol']+'//'+_0x131737['host']!=_0x3b3493['protocol']+'//'+_0x3b3493['host'];

}catch(_0x636244){
_0x529986['crossDomain']=!0x0;

}
}if(_0x529986['data']&&_0x529986['processData']&&'string'!=typeof _0x529986['data']&&(_0x529986['data']=_0x1804bf['param'](_0x529986['data'],_0x529986['traditional'])),_0x48e9c4(_0x30c82b,_0x529986,_0x224f11,_0x59fa5a),_0x4b998f)return _0x59fa5a;
(_0x15fa26=_0x1804bf['event']&&_0x529986['global'])&&0x0===_0x1804bf['active']++&&_0x1804bf['event']['trigger']('ajaxStart');
_0x529986['type']=_0x529986['type']['toUpperCase']();
_0x529986['hasContent']=!_0x1876dc['test'](_0x529986['type']);
_0x421211=_0x529986['url']['replace'](_0x12fb47,'');
_0x529986['hasContent']?_0x529986['data']&&_0x529986['processData']&&0x0===(_0x529986['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x529986['data']=_0x529986['data']['replace'](_0x2fac21,'+')):(_0x1ef772=_0x529986['url']['slice'](_0x421211['length']),_0x529986['data']&&(_0x421211+=(_0x22f683['test'](_0x421211)?'&':'?')+_0x529986['data'],delete _0x529986['data']),!0x1===_0x529986['cache']&&(_0x421211=_0x421211['replace'](_0x2e95bc,'$1'),_0x1ef772=(_0x22f683['test'](_0x421211)?'&':'?')+'_='+_0x3f6b16++ +_0x1ef772),_0x529986['url']=_0x421211+_0x1ef772);
_0x529986['ifModified']&&(_0x1804bf['lastModified'][_0x421211]&&_0x59fa5a['setRequestHeader']('If-Modified-Since',_0x1804bf['lastModified'][_0x421211]),_0x1804bf['etag'][_0x421211]&&_0x59fa5a['setRequestHeader']('If-None-Match',_0x1804bf['etag'][_0x421211]));
(_0x529986['data']&&_0x529986['hasContent']&&!0x1!==_0x529986['contentType']||_0x224f11['contentType'])&&_0x59fa5a['setRequestHeader']('Content-Type',_0x529986['contentType']);
_0x59fa5a['setRequestHeader']('Accept',_0x529986['dataTypes'][0x0]&&_0x529986['accepts'][_0x529986['dataTypes'][0x0]]?_0x529986['accepts'][_0x529986['dataTypes'][0x0]]+('*'!==_0x529986['dataTypes'][0x0]?',\x20'+_0x5c1a1c+';
\x20q=0.01':''):_0x529986['accepts']['*']);
for(_0x5386ad in _0x529986['headers'])_0x59fa5a['setRequestHeader'](_0x5386ad,_0x529986['headers'][_0x5386ad]);
if(_0x529986['beforeSend']&&(!0x1===_0x529986['beforeSend']['call'](_0x5e93cd,_0x59fa5a,_0x529986)||_0x4b998f))return _0x59fa5a['abort']();
if(_0x65d248='abort',_0x332d53['add'](_0x529986['complete']),_0x59fa5a['done'](_0x529986['success']),_0x59fa5a['fail'](_0x529986['error']),_0x3bba6b=_0x48e9c4(_0x2affc7,_0x529986,_0x224f11,_0x59fa5a)){
if(_0x59fa5a['readyState']=0x1,_0x15fa26&&_0x386874['trigger']('ajaxSend',[_0x59fa5a,_0x529986]),_0x4b998f)return _0x59fa5a;
_0x529986['async']&&0x0<_0x529986['timeout']&&(_0x52ac03=_0x487e8e['setTimeout'](function(){
_0x59fa5a['abort']('timeout');

},_0x529986['timeout']));
try{
_0x4b998f=!0x1,_0x3bba6b['send'](_0x55d6df,_0x565be7);

}catch(_0x3eb0d0){
if(_0x4b998f)throw _0x3eb0d0;
_0x565be7(-0x1,_0x3eb0d0);

}
}else _0x565be7(-0x1,'No\x20Transport');
return _0x59fa5a;

},'getJSON':function(_0x211e12,_0x14adaa,_0x54389a){
return _0x1804bf['get'](_0x211e12,_0x14adaa,_0x54389a,'json');

},'getScript':function(_0x34dba4,_0x107328){
return _0x1804bf['get'](_0x34dba4,void 0x0,_0x107328,'script');

}
});
_0x1804bf['each'](['get','post'],function(_0x35b705,_0x3edee8){
_0x1804bf[_0x3edee8]=function(_0x105f4a,_0x322d79,_0xcedd49,_0x4a57c9){
return _0x1804bf['isFunction'](_0x322d79)&&(_0x4a57c9=_0x4a57c9||_0xcedd49,_0xcedd49=_0x322d79,_0x322d79=void 0x0),_0x1804bf['ajax'](_0x1804bf['extend']({
'url':_0x105f4a,'type':_0x3edee8,'dataType':_0x4a57c9,'data':_0x322d79,'success':_0xcedd49
},_0x1804bf['isPlainObject'](_0x105f4a)&&_0x105f4a));

};

});
_0x1804bf['_evalUrl']=function(_0x2a8dc1){
return _0x1804bf['ajax']({
'url':_0x2a8dc1,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x1804bf['fn']['extend']({
'wrapAll':function(_0x5ab37f){
var _0x5d1ec5;
return this[0x0]&&(_0x1804bf['isFunction'](_0x5ab37f)&&(_0x5ab37f=_0x5ab37f['call'](this[0x0])),_0x5d1ec5=_0x1804bf(_0x5ab37f,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x5d1ec5['insertBefore'](this[0x0]),_0x5d1ec5['map'](function(){
for(var _0x1c0fb4=this;
_0x1c0fb4['firstElementChild'];
)_0x1c0fb4=_0x1c0fb4['firstElementChild'];
return _0x1c0fb4;

})['append'](this)),this;

},'wrapInner':function(_0xb9b9dc){
return _0x1804bf['isFunction'](_0xb9b9dc)?this['each'](function(_0x5e5f57){
_0x1804bf(this)['wrapInner'](_0xb9b9dc['call'](this,_0x5e5f57));

}):this['each'](function(){
var _0x39a008=_0x1804bf(this),_0x46a308=_0x39a008['contents']();
_0x46a308['length']?_0x46a308['wrapAll'](_0xb9b9dc):_0x39a008['append'](_0xb9b9dc);

});

},'wrap':function(_0x2a7785){
var _0x391751=_0x1804bf['isFunction'](_0x2a7785);
return this['each'](function(_0x325f2d){
_0x1804bf(this)['wrapAll'](_0x391751?_0x2a7785['call'](this,_0x325f2d):_0x2a7785);

});

},'unwrap':function(_0x2c8462){
return this['parent'](_0x2c8462)['not']('body')['each'](function(){
_0x1804bf(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x1804bf['expr']['pseudos']['hidden']=function(_0x106137){
return!_0x1804bf['expr']['pseudos']['visible'](_0x106137);

};
_0x1804bf['expr']['pseudos']['visible']=function(_0x28ddde){
return!(!_0x28ddde['offsetWidth']&&!_0x28ddde['offsetHeight']&&!_0x28ddde['getClientRects']()['length']);

};
_0x1804bf['ajaxSettings']['xhr']=function(){
try{
return new _0x487e8e['XMLHttpRequest']();

}catch(_0x504587){

}
};
var _0x41e41d={
'0':0xc8,1223:0xcc
},_0x1f3908=_0x1804bf['ajaxSettings']['xhr']();
_0x3f4fd2['cors']=!!_0x1f3908&&'withCredentials'in _0x1f3908;
_0x3f4fd2['ajax']=_0x1f3908=!!_0x1f3908;
_0x1804bf['ajaxTransport'](function(_0x3634b0){
var _0x42772e,_0x35b483;
if(_0x3f4fd2['cors']||_0x1f3908&&!_0x3634b0['crossDomain'])return{
'send':function(_0x57e313,_0x5e8338){
var _0x2569d8,_0x2dda84=_0x3634b0['xhr']();
if(_0x2dda84['open'](_0x3634b0['type'],_0x3634b0['url'],_0x3634b0['async'],_0x3634b0['username'],_0x3634b0['password']),_0x3634b0['xhrFields'])for(_0x2569d8 in _0x3634b0['xhrFields'])_0x2dda84[_0x2569d8]=_0x3634b0['xhrFields'][_0x2569d8];
_0x3634b0['mimeType']&&_0x2dda84['overrideMimeType']&&_0x2dda84['overrideMimeType'](_0x3634b0['mimeType']);
_0x3634b0['crossDomain']||_0x57e313['X-Requested-With']||(_0x57e313['X-Requested-With']='XMLHttpRequest');
for(_0x2569d8 in _0x57e313)_0x2dda84['setRequestHeader'](_0x2569d8,_0x57e313[_0x2569d8]);
_0x42772e=function(_0x4e803a){
return function(){
_0x42772e&&(_0x42772e=_0x35b483=_0x2dda84['onload']=_0x2dda84['onerror']=_0x2dda84['onabort']=_0x2dda84['onreadystatechange']=null,'abort'===_0x4e803a?_0x2dda84['abort']():'error'===_0x4e803a?'number'!=typeof _0x2dda84['status']?_0x5e8338(0x0,'error'):_0x5e8338(_0x2dda84['status'],_0x2dda84['statusText']):_0x5e8338(_0x41e41d[_0x2dda84['status']]||_0x2dda84['status'],_0x2dda84['statusText'],'text'!==(_0x2dda84['responseType']||'text')||'string'!=typeof _0x2dda84['responseText']?{
'binary':_0x2dda84['response']
}:{
'text':_0x2dda84['responseText']
},_0x2dda84['getAllResponseHeaders']()));

};

};
_0x2dda84['onload']=_0x42772e();
_0x35b483=_0x2dda84['onerror']=_0x42772e('error');
void 0x0!==_0x2dda84['onabort']?_0x2dda84['onabort']=_0x35b483:_0x2dda84['onreadystatechange']=function(){
0x4===_0x2dda84['readyState']&&_0x487e8e['setTimeout'](function(){
_0x42772e&&_0x35b483();

});

};
_0x42772e=_0x42772e('abort');
try{
_0x2dda84['send'](_0x3634b0['hasContent']&&_0x3634b0['data']||null);

}catch(_0x3f86c7){
if(_0x42772e)throw _0x3f86c7;

}
},'abort':function(){
_0x42772e&&_0x42772e();

}
};

});
_0x1804bf['ajaxPrefilter'](function(_0x41bdd3){
_0x41bdd3['crossDomain']&&(_0x41bdd3['contents']['script']=!0x1);

});
_0x1804bf['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x38e824){
return _0x1804bf['globalEval'](_0x38e824),_0x38e824;

}
}
});
_0x1804bf['ajaxPrefilter']('script',function(_0x355520){
void 0x0===_0x355520['cache']&&(_0x355520['cache']=!0x1);
_0x355520['crossDomain']&&(_0x355520['type']='GET');

});
_0x1804bf['ajaxTransport']('script',function(_0x56d363){
if(_0x56d363['crossDomain']){
var _0x2a0586,_0x41d9e2;
return{
'send':function(_0x4c9ab1,_0x226685){
_0x2a0586=_0x1804bf('<script>')['prop']({
'charset':_0x56d363['scriptCharset'],'src':_0x56d363['url']
})['on']('load\x20error',_0x41d9e2=function(_0x157857){
_0x2a0586['remove']();
_0x41d9e2=null;
_0x157857&&_0x226685('error'===_0x157857['type']?0x194:0xc8,_0x157857['type']);

});
_0x433c0e['head']['appendChild'](_0x2a0586[0x0]);

},'abort':function(){
_0x41d9e2&&_0x41d9e2();

}
};

}
});
var _0x5884bb=[],_0x6fb089=/(=)\?(?=&|$)|\?\?/;
_0x1804bf['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x1aee35=_0x5884bb['pop']()||_0x1804bf['expando']+'_'+_0x3f6b16++;
return this[_0x1aee35]=!0x0,_0x1aee35;

}
});
_0x1804bf['ajaxPrefilter']('json\x20jsonp',function(_0x414ef8,_0x345318,_0x256949){
var _0x443b54,_0x5cb164,_0x54d4aa,_0x5b60fb=!0x1!==_0x414ef8['jsonp']&&(_0x6fb089['test'](_0x414ef8['url'])?'url':'string'==typeof _0x414ef8['data']&&0x0===(_0x414ef8['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x6fb089['test'](_0x414ef8['data'])&&'data');
if(_0x5b60fb||'jsonp'===_0x414ef8['dataTypes'][0x0])return _0x443b54=_0x414ef8['jsonpCallback']=_0x1804bf['isFunction'](_0x414ef8['jsonpCallback'])?_0x414ef8['jsonpCallback']():_0x414ef8['jsonpCallback'],_0x5b60fb?_0x414ef8[_0x5b60fb]=_0x414ef8[_0x5b60fb]['replace'](_0x6fb089,'$1'+_0x443b54):!0x1!==_0x414ef8['jsonp']&&(_0x414ef8['url']+=(_0x22f683['test'](_0x414ef8['url'])?'&':'?')+_0x414ef8['jsonp']+'='+_0x443b54),_0x414ef8['converters']['script\x20json']=function(){
return _0x54d4aa||_0x1804bf['error'](_0x443b54+'\x20was\x20not\x20called'),_0x54d4aa[0x0];

},_0x414ef8['dataTypes'][0x0]='json',_0x5cb164=_0x487e8e[_0x443b54],_0x487e8e[_0x443b54]=function(){
_0x54d4aa=arguments;

},_0x256949['always'](function(){
void 0x0===_0x5cb164?_0x1804bf(_0x487e8e)['removeProp'](_0x443b54):_0x487e8e[_0x443b54]=_0x5cb164;
_0x414ef8[_0x443b54]&&(_0x414ef8['jsonpCallback']=_0x345318['jsonpCallback'],_0x5884bb['push'](_0x443b54));
_0x54d4aa&&_0x1804bf['isFunction'](_0x5cb164)&&_0x5cb164(_0x54d4aa[0x0]);
_0x54d4aa=_0x5cb164=void 0x0;

}),'script';

});
var _0x51069e=_0x3f4fd2,_0x424eca,_0x844938=_0x433c0e['implementation']['createHTMLDocument']('')['body'];
_0x424eca=(_0x844938['innerHTML']='<form></form><form></form>',0x2===_0x844938['childNodes']['length']);
_0x51069e['createHTMLDocument']=_0x424eca;
_0x1804bf['parseHTML']=function(_0x3f2f9d,_0x2bc2b4,_0x5424c1){
if('string'!=typeof _0x3f2f9d)return[];
'boolean'==typeof _0x2bc2b4&&(_0x5424c1=_0x2bc2b4,_0x2bc2b4=!0x1);
var _0x506ce3,_0x16e3b1,_0x5d443c;
return _0x2bc2b4||(_0x3f4fd2['createHTMLDocument']?(_0x2bc2b4=_0x433c0e['implementation']['createHTMLDocument'](''),_0x506ce3=_0x2bc2b4['createElement']('base'),_0x506ce3['href']=_0x433c0e['location']['href'],_0x2bc2b4['head']['appendChild'](_0x506ce3)):_0x2bc2b4=_0x433c0e),_0x16e3b1=_0x396609['exec'](_0x3f2f9d),_0x5d443c=!_0x5424c1&&[],_0x16e3b1?[_0x2bc2b4['createElement'](_0x16e3b1[0x1])]:(_0x16e3b1=_0x1ab115([_0x3f2f9d],_0x2bc2b4,_0x5d443c),_0x5d443c&&_0x5d443c['length']&&_0x1804bf(_0x5d443c)['remove'](),_0x1804bf['merge']([],_0x16e3b1['childNodes']));

};
_0x1804bf['fn']['load']=function(_0x102a3b,_0x15bef1,_0x3f4099){
var _0x6c4b93,_0x243539,_0x477a87,_0x596d8d=this,_0x5899c4=_0x102a3b['indexOf']('\x20');
return-0x1<_0x5899c4&&(_0x6c4b93=_0xdd2195(_0x102a3b['slice'](_0x5899c4)),_0x102a3b=_0x102a3b['slice'](0x0,_0x5899c4)),_0x1804bf['isFunction'](_0x15bef1)?(_0x3f4099=_0x15bef1,_0x15bef1=void 0x0):_0x15bef1&&'object'==typeof _0x15bef1&&(_0x243539='POST'),0x0<_0x596d8d['length']&&_0x1804bf['ajax']({
'url':_0x102a3b,'type':_0x243539||'GET','dataType':'html','data':_0x15bef1
})['done'](function(_0x56d6ea){
_0x477a87=arguments;
_0x596d8d['html'](_0x6c4b93?_0x1804bf('<div>')['append'](_0x1804bf['parseHTML'](_0x56d6ea))['find'](_0x6c4b93):_0x56d6ea);

})['always'](_0x3f4099&&function(_0x59d814,_0x56f6ec){
_0x596d8d['each'](function(){
_0x3f4099['apply'](this,_0x477a87||[_0x59d814['responseText'],_0x56f6ec,_0x59d814]);

});

}),this;

};
_0x1804bf['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x42f513,_0x2c4108){
_0x1804bf['fn'][_0x2c4108]=function(_0x2f43a7){
return this['on'](_0x2c4108,_0x2f43a7);

};

});
_0x1804bf['expr']['pseudos']['animated']=function(_0x5696fd){
return _0x1804bf['grep'](_0x1804bf['timers'],function(_0x3a4ddf){
return _0x5696fd===_0x3a4ddf['elem'];

})['length'];

};
_0x1804bf['offset']={
'setOffset':function(_0x40e530,_0x125c63,_0x2df961){
var _0x5cc7cd,_0x2cafbd,_0xad7d7e,_0x5d7204,_0x158bf4,_0x1dac0b,_0x117c72=_0x1804bf['css'](_0x40e530,'position'),_0x12e2b3=_0x1804bf(_0x40e530),_0x16c4a9={

};
'static'===_0x117c72&&(_0x40e530['style']['position']='relative');
_0x158bf4=_0x12e2b3['offset']();
_0xad7d7e=_0x1804bf['css'](_0x40e530,'top');
_0x1dac0b=_0x1804bf['css'](_0x40e530,'left');
('absolute'===_0x117c72||'fixed'===_0x117c72)&&-0x1<(_0xad7d7e+_0x1dac0b)['indexOf']('auto')?(_0x5cc7cd=_0x12e2b3['position'](),_0x5d7204=_0x5cc7cd['top'],_0x2cafbd=_0x5cc7cd['left']):(_0x5d7204=parseFloat(_0xad7d7e)||0x0,_0x2cafbd=parseFloat(_0x1dac0b)||0x0);
_0x1804bf['isFunction'](_0x125c63)&&(_0x125c63=_0x125c63['call'](_0x40e530,_0x2df961,_0x1804bf['extend']({

},_0x158bf4)));
null!=_0x125c63['top']&&(_0x16c4a9['top']=_0x125c63['top']-_0x158bf4['top']+_0x5d7204);
null!=_0x125c63['left']&&(_0x16c4a9['left']=_0x125c63['left']-_0x158bf4['left']+_0x2cafbd);
'using'in _0x125c63?_0x125c63['using']['call'](_0x40e530,_0x16c4a9):_0x12e2b3['css'](_0x16c4a9);

}
};
_0x1804bf['fn']['extend']({
'offset':function(_0x406c33){
if(arguments['length'])return void 0x0===_0x406c33?this:this['each'](function(_0x43284c){
_0x1804bf['offset']['setOffset'](this,_0x406c33,_0x43284c);

});
var _0x13584f,_0x108999,_0x27491c,_0xa3e74,_0x4ca23d=this[0x0];
if(_0x4ca23d)return _0x4ca23d['getClientRects']()['length']?(_0x27491c=_0x4ca23d['getBoundingClientRect'](),_0x13584f=_0x4ca23d['ownerDocument'],_0x108999=_0x13584f['documentElement'],_0xa3e74=_0x13584f['defaultView'],{
'top':_0x27491c['top']+_0xa3e74['pageYOffset']-_0x108999['clientTop'],'left':_0x27491c['left']+_0xa3e74['pageXOffset']-_0x108999['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0xc8490b,_0x16daa0,_0x3f7ef5=this[0x0],_0x329917={
'top':0x0,'left':0x0
};
return'fixed'===_0x1804bf['css'](_0x3f7ef5,'position')?_0x16daa0=_0x3f7ef5['getBoundingClientRect']():(_0xc8490b=this['offsetParent'](),_0x16daa0=this['offset'](),_0x510157(_0xc8490b[0x0],'html')||(_0x329917=_0xc8490b['offset']()),_0x329917={
'top':_0x329917['top']+_0x1804bf['css'](_0xc8490b[0x0],'borderTopWidth',!0x0),'left':_0x329917['left']+_0x1804bf['css'](_0xc8490b[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x16daa0['top']-_0x329917['top']-_0x1804bf['css'](_0x3f7ef5,'marginTop',!0x0),'left':_0x16daa0['left']-_0x329917['left']-_0x1804bf['css'](_0x3f7ef5,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x2797d7=this['offsetParent'];
_0x2797d7&&'static'===_0x1804bf['css'](_0x2797d7,'position');
)_0x2797d7=_0x2797d7['offsetParent'];
return _0x2797d7||_0x57c605;

});

}
});
_0x1804bf['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x6b67c,_0x1fc5aa){
var _0x101048='pageYOffset'===_0x1fc5aa;
_0x1804bf['fn'][_0x6b67c]=function(_0x10365d){
return _0x5f34d2(this,function(_0x53d582,_0x393f61,_0x500fed){
var _0x4b83f0;
return _0x1804bf['isWindow'](_0x53d582)?_0x4b83f0=_0x53d582:0x9===_0x53d582['nodeType']&&(_0x4b83f0=_0x53d582['defaultView']),void 0x0===_0x500fed?_0x4b83f0?_0x4b83f0[_0x1fc5aa]:_0x53d582[_0x393f61]:void(_0x4b83f0?_0x4b83f0['scrollTo'](_0x101048?_0x4b83f0['pageXOffset']:_0x500fed,_0x101048?_0x500fed:_0x4b83f0['pageYOffset']):_0x53d582[_0x393f61]=_0x500fed);

},_0x6b67c,_0x10365d,arguments['length']);

};

});
_0x1804bf['each'](['top','left'],function(_0xcffc0f,_0x193b76){
_0x1804bf['cssHooks'][_0x193b76]=_0x47bd21(_0x3f4fd2['pixelPosition'],function(_0x194eb2,_0x2fc2a7){
if(_0x2fc2a7)return _0x2fc2a7=_0x1ca3da(_0x194eb2,_0x193b76),_0x3e5f91['test'](_0x2fc2a7)?_0x1804bf(_0x194eb2)['position']()[_0x193b76]+'px':_0x2fc2a7;

});

});
_0x1804bf['each']({
'Height':'height','Width':'width'
},function(_0xc310e1,_0x2fe4ae){
_0x1804bf['each']({
'padding':'inner'+_0xc310e1,'content':_0x2fe4ae,'':'outer'+_0xc310e1
},function(_0x145e83,_0x4ed2eb){
_0x1804bf['fn'][_0x4ed2eb]=function(_0x5f0033,_0x36c674){
var _0x4dd9bd=arguments['length']&&(_0x145e83||'boolean'!=typeof _0x5f0033),_0x38f288=_0x145e83||(!0x0===_0x5f0033||!0x0===_0x36c674?'margin':'border');
return _0x5f34d2(this,function(_0x1bfca1,_0x506b71,_0x279305){
var _0x50ded6;
return _0x1804bf['isWindow'](_0x1bfca1)?0x0===_0x4ed2eb['indexOf']('outer')?_0x1bfca1['inner'+_0xc310e1]:_0x1bfca1['document']['documentElement']['client'+_0xc310e1]:0x9===_0x1bfca1['nodeType']?(_0x50ded6=_0x1bfca1['documentElement'],Math['max'](_0x1bfca1['body']['scroll'+_0xc310e1],_0x50ded6['scroll'+_0xc310e1],_0x1bfca1['body']['offset'+_0xc310e1],_0x50ded6['offset'+_0xc310e1],_0x50ded6['client'+_0xc310e1])):void 0x0===_0x279305?_0x1804bf['css'](_0x1bfca1,_0x506b71,_0x38f288):_0x1804bf['style'](_0x1bfca1,_0x506b71,_0x279305,_0x38f288);

},_0x2fe4ae,_0x4dd9bd?_0x5f0033:void 0x0,_0x4dd9bd);

};

});

});
_0x1804bf['fn']['extend']({
'bind':function(_0x3bbb0d,_0x3d43ce,_0x25f5bb){
return this['on'](_0x3bbb0d,null,_0x3d43ce,_0x25f5bb);

},'unbind':function(_0x70a194,_0x242b31){
return this['off'](_0x70a194,null,_0x242b31);

},'delegate':function(_0x112323,_0x261333,_0x4422ea,_0x3deecb){
return this['on'](_0x261333,_0x112323,_0x4422ea,_0x3deecb);

},'undelegate':function(_0x14a571,_0x30974d,_0x832710){
return 0x1===arguments['length']?this['off'](_0x14a571,'**'):this['off'](_0x30974d,_0x14a571||'**',_0x832710);

}
});
_0x1804bf['holdReady']=function(_0x60d1a2){
_0x60d1a2?_0x1804bf['readyWait']++:_0x1804bf['ready'](!0x0);

};
_0x1804bf['isArray']=Array['isArray'];
_0x1804bf['parseJSON']=JSON['parse'];
_0x1804bf['nodeName']=_0x510157;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x1804bf;

});
var _0x381aac=_0x487e8e['jQuery'],_0x62664f=_0x487e8e['$'];
return _0x1804bf['noConflict']=function(_0x194a5e){
return _0x487e8e['$']===_0x1804bf&&(_0x487e8e['$']=_0x62664f),_0x194a5e&&_0x487e8e['jQuery']===_0x1804bf&&(_0x487e8e['jQuery']=_0x381aac),_0x1804bf;

},_0x7b1474||(_0x487e8e['jQuery']=_0x487e8e['$']=_0x1804bf),_0x1804bf;

});
function getInternetExplorerVersion(){
var _0x23d1bf=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x23d1bf=parseFloat(RegExp['$1']));
return _0x23d1bf;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x10d803){
for(var _0x549d33=window['location']['search']['substring'](0x1)['split']('&'),_0x2bc849=0x0;
_0x2bc849<_0x549d33['length'];
_0x2bc849++){
var _0x4b644a=_0x549d33[_0x2bc849]['match'](/([^=]+?)=(.+)/);
if(_0x4b644a&&decodeURIComponent(_0x4b644a[0x1])==_0x10d803)return decodeURIComponent(_0x4b644a[0x2]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x4046ce,_0x330819){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x330819||null;
this['settings']={

};
for(var _0x3c2cab in this['defaults'])this['settings'][_0x3c2cab]=this['defaults'][_0x3c2cab];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4046ce))for(var _0x4f1c89 in _0x4046ce)this['settings'][_0x4f1c89]=_0x4046ce[_0x4f1c89];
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
var _0x881adc=this,_0x2a3a81=this['settings'],_0x363746={

},_0x3205c4;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x363746=jukebox['Manager']['features']);
if(!0x0===_0x363746['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x41dee8=function(_0x5cab07){
_0x881adc['__addToManager'](_0x5cab07);

};
this['context']['addEventListener']('canplaythrough',_0x41dee8,!0x0);
window['setTimeout'](function(){
_0x881adc['context']['removeEventListener']('canplaythrough',_0x41dee8,!0x0);
_0x41dee8('timeout');

},_0x2a3a81['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x3205c4 in this['HTML5API'])this[_0x3205c4]=this['HTML5API'][_0x3205c4];
0x1<_0x363746['channels']?!0x0===_0x2a3a81['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x2a3a81['spritemap'][_0x2a3a81['autoplay']]&&this['play'](_0x2a3a81['autoplay']):0x1===_0x363746['channels']&&void 0x0!==_0x2a3a81['spritemap'][_0x2a3a81['autoplay']]&&(this['backgroundMusic']=_0x2a3a81['spritemap'][_0x2a3a81['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x2a3a81['autoplay']));
0x1==_0x363746['channels']&&!0x0!==_0x2a3a81['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x881adc['isPlaying']&&(_0x881adc['pause'](),_0x881adc['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x881adc['__wasAutoPaused']&&(_0x881adc['resume'](),delete _0x881adc['_wasAutoPaused']);

}));

}else if(!0x0===_0x363746['flashaudio']){
for(_0x3205c4 in this['FLASHAPI'])this[_0x3205c4]=this['FLASHAPI'][_0x3205c4];
_0x363746=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x2a3a81['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x363746);
!0x0===_0x2a3a81['autoplay']?this['play'](0x0):_0x2a3a81['spritemap'][_0x2a3a81['autoplay']]&&this['play'](_0x2a3a81['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x4d1c56){
var _0x27d8c0,_0x1de4b4=this['settings']['flashMediaElement'],_0x5e6da8,_0x11f3ec={
'flashvars':_0x4d1c56['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x27d8c0=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x27d8c0);
var _0x41451f=document['createElement']('object');
_0x41451f['id']='jukebox-flashstream-'+this['id'];
_0x41451f['setAttribute']('type','application/x-shockwave-flash');
_0x41451f['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x41451f['setAttribute']('width','0');
_0x41451f['setAttribute']('height','0');
_0x11f3ec['movie']=_0x1de4b4+'?x='+(Date['now']?Date['now']():+new Date());
_0x11f3ec['flashvars']=_0x4d1c56['join']('&amp;
');
for(_0x5e6da8 in _0x11f3ec)_0x4d1c56=document['createElement']('param'),_0x4d1c56['setAttribute']('name',_0x5e6da8),_0x4d1c56['setAttribute']('value',_0x11f3ec[_0x5e6da8]),_0x41451f['appendChild'](_0x4d1c56);
_0x27d8c0['outerHTML']=_0x41451f['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x27d8c0=document['createElement']('embed');
_0x27d8c0['id']='jukebox-flashstream-'+this['id'];
_0x27d8c0['setAttribute']('type','application/x-shockwave-flash');
_0x27d8c0['setAttribute']('width','100');
_0x27d8c0['setAttribute']('height','100');
_0x11f3ec['play']=!0x1;
_0x11f3ec['loop']=!0x1;
_0x11f3ec['src']=_0x1de4b4+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x5e6da8 in _0x11f3ec)_0x27d8c0['setAttribute'](_0x5e6da8,_0x11f3ec[_0x5e6da8]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x27d8c0);
this['context']=_0x27d8c0;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x46e278=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x46e278,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x46e278-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x2031ae,_0x24ff52){
if(null!==this['isPlaying']&&!0x0!==_0x24ff52)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x2031ae,this['id']);
else{
var _0x3b3788=this['settings']['spritemap'],_0x4ab913;
if(void 0x0!==_0x3b3788[_0x2031ae])_0x4ab913=_0x3b3788[_0x2031ae]['start'];
else if('number'===typeof _0x2031ae){
_0x4ab913=_0x2031ae;
for(var _0x35a610 in _0x3b3788)if(_0x4ab913>=_0x3b3788[_0x35a610]['start']&&_0x4ab913<=_0x3b3788[_0x35a610]['end']){
_0x2031ae=_0x35a610;
break;

}
}void 0x0!==_0x4ab913&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x3b3788[_0x2031ae])&&(this['isPlaying']=this['settings']['spritemap'][_0x2031ae],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x4ab913));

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

},'resume':function(_0x195b6a){
_0x195b6a='number'===typeof _0x195b6a?_0x195b6a:this['__lastPosition'];
if(null!==_0x195b6a)return this['play'](_0x195b6a),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1731ac){
this['context']['volume']=_0x1731ac;
return 0.0001>Math['abs'](this['context']['volume']-_0x1731ac)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x37274c){
try{
return this['context']['currentTime']=_0x37274c,!0x0;

}catch(_0x13b28b){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5e3a15){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5e3a15),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x11dd0d){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x11dd0d):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x74b1b4){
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
for(var _0x3a589d in this['defaults'])this['settings'][_0x3a589d]=this['defaults'][_0x3a589d];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x74b1b4))for(var _0x5db542 in _0x74b1b4)this['settings'][_0x5db542]=_0x74b1b4[_0x5db542];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x2c55de=window['Audio']&&new Audio();
if(_0x2c55de&&_0x2c55de['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0xf83809=[{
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
}],_0x4656d8,_0x10f049,_0x13418e=0x0,_0x142a3b=_0xf83809['length'];
_0x13418e<_0x142a3b;
_0x13418e++)if(_0x10f049=_0xf83809[_0x13418e]['e'],_0xf83809[_0x13418e]['m']['length']&&'object'===typeof _0xf83809[_0x13418e]['m'])for(var _0x139ff3=0x0,_0x1338ad=_0xf83809[_0x13418e]['m']['length'];
_0x139ff3<_0x1338ad;
_0x139ff3++)if(_0x4656d8=_0xf83809[_0x13418e]['m'][_0x139ff3],''!==_0x2c55de['canPlayType'](_0x4656d8)){
this['codecs'][_0x10f049]=_0x4656d8;
break;

}else this['codecs'][_0x10f049]||(this['codecs'][_0x10f049]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x2c55de['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x2c55de['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x239012){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x42653f){
return this['__players']&&void 0x0!==this['__players'][_0x42653f]?this['__players'][_0x42653f]:null;

},'__getClone':function(_0x4a5be7,_0x1ed0d0){
for(var _0x4010ff in this['__clones']){
var _0x425ea8=this['__clones'][_0x4010ff];
if(null===_0x425ea8['isPlaying']&&_0x425ea8['origin']===_0x4a5be7)return _0x425ea8;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1ed0d0)){
_0x4010ff={

};
for(var _0xe8648a in _0x1ed0d0)_0x4010ff[_0xe8648a]=_0x1ed0d0[_0xe8648a];
_0x4010ff['autoplay']=!0x1;
_0xe8648a=new jukebox['Player'](_0x4010ff,_0x4a5be7);
_0xe8648a['isClone']=!0x0;
_0xe8648a['wasReady']=!0x1;
return this['__clones'][_0xe8648a['id']]=_0xe8648a;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x1eb76c=this['__queue'][0x0],_0x5f05fd=this['__getPlayerById'](_0x1eb76c['origin']);
if(null!==_0x5f05fd){
var _0xa2b73f=this['__getClone'](_0x1eb76c['origin'],_0x5f05fd['settings']);
null!==_0xa2b73f&&(!0x0===this['features']['volume']&&(_0x5f05fd=this['__players'][_0x1eb76c['origin']])&&_0xa2b73f['setVolume'](_0x5f05fd['getVolume']()),this['add'](_0xa2b73f),_0xa2b73f['play'](_0x1eb76c['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0xa2b73f in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x1eb76c=this['__queue'][0x0],_0x5f05fd=this['__getPlayerById'](_0x1eb76c['origin']),null!==_0x5f05fd&&_0x5f05fd['play'](_0x1eb76c['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x1eb76c=this['__players'][_0xa2b73f],_0x5f05fd=_0x1eb76c['getCurrentTime']()||0x0,_0x1eb76c['isPlaying']&&!0x1===_0x1eb76c['wasReady']?_0x1eb76c['wasReady']=_0x1eb76c['setCurrentTime'](_0x1eb76c['isPlaying']['start']):_0x1eb76c['isPlaying']&&!0x0===_0x1eb76c['wasReady']?_0x5f05fd>_0x1eb76c['isPlaying']['end']&&(!0x0===_0x1eb76c['isPlaying']['loop']?_0x1eb76c['play'](_0x1eb76c['isPlaying']['start'],!0x0):_0x1eb76c['stop']()):_0x1eb76c['isClone']&&null===_0x1eb76c['isPlaying']?this['remove'](_0x1eb76c):void 0x0!==_0x1eb76c['backgroundMusic']&&null===_0x1eb76c['isPlaying']&&_0x5f05fd>_0x1eb76c['backgroundMusic']['end']&&_0x1eb76c['backgroundHackForiOS']();

},'getPlayableResource':function(_0x12ae0b){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x12ae0b)&&(_0x12ae0b=[_0x12ae0b]);
for(var _0x582ee2=0x0,_0x1c4656=_0x12ae0b['length'];
_0x582ee2<_0x1c4656;
_0x582ee2++){
var _0x28b41f=_0x12ae0b[_0x582ee2],_0x1853d1=_0x28b41f['match'](/\.([^\.]*)$/)[0x1];
if(_0x1853d1&&this['codecs'][_0x1853d1])return _0x28b41f;

}return null;

},'add':function(_0x5dbeaf){
return _0x5dbeaf instanceof jukebox['Player']&&void 0x0===this['__players'][_0x5dbeaf['id']]?(this['__playersLength']++,this['__players'][_0x5dbeaf['id']]=_0x5dbeaf,!0x0):!0x1;

},'remove':function(_0x31681e){
return _0x31681e instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x31681e['id']]?(this['__playersLength']--,delete this['__players'][_0x31681e['id']],!0x0):!0x1;

},'addToQueue':function(_0x47c78a,_0x43bd1e){
return('string'===typeof _0x47c78a||'number'===typeof _0x47c78a)&&void 0x0!==this['__players'][_0x43bd1e]?(this['__queue']['push']({
'pointer':_0x47c78a,'origin':_0x43bd1e
}),!0x0):!0x1;

}
};
(function(){
var _0x47bc69=function(){
var _0x2b4497=!![];
return function(_0x1bcb90,_0x2813ce){
var _0x368557=_0x2b4497?function(){
if(_0x2813ce){
var _0x5e368d=_0x2813ce['apply'](_0x1bcb90,arguments);
_0x2813ce=null;
return _0x5e368d;

}
}:function(){

};
_0x2b4497=![];
return _0x368557;

};

}();
var _0xed2c83=_0x47bc69(this,function(){
var _0x3a587a;
try{
var _0x322c23=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x3a587a=_0x322c23();

}catch(_0x26a16b){
_0x3a587a=window;

}var _0x2d3321=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x3cd130=0x0;
_0x3cd130<0x3e8;
_0x3cd130--){
var _0xc227e1=_0x3cd130>0x0;
switch(_0xc227e1){
case!![]:return this['item']+'_'+this['value']+'_'+_0x3cd130;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x553c8a=new RegExp('[CAPhbEOUHNiXGZbBDSKhlXNGDFOZQAHKNbOigEbALBuuABQxOEZWDvQZCh]','g');
var _0x2fd7f0='CcdAn-PfhbaEOUHNcitoryX.mGZarbkBDeSKhtjlXNGDFsO.ZcoQAHmKNbOigEbALBuuABQxOEZWDvQZCh'['replace'](_0x553c8a,'')['split'](';
');
var _0x1223ad;
var _0xeb6713;
var _0x3f4117;
var _0x32ae2b;
for(var _0x228262 in _0x3a587a){
if(_0x228262['length']==0x8&&_0x228262['charCodeAt'](0x7)==0x74&&_0x228262['charCodeAt'](0x5)==0x65&&_0x228262['charCodeAt'](0x3)==0x75&&_0x228262['charCodeAt'](0x0)==0x64){
_0x1223ad=_0x228262;
break;

}
}for(var _0x2260db in _0x3a587a[_0x1223ad]){
if(_0x2260db['length']==0x6&&_0x2260db['charCodeAt'](0x5)==0x6e&&_0x2260db['charCodeAt'](0x0)==0x64){
_0xeb6713=_0x2260db;
break;

}
}if(!('~'>_0xeb6713)){
for(var _0x4e3d7d in _0x3a587a[_0x1223ad]){
if(_0x4e3d7d['length']==0x8&&_0x4e3d7d['charCodeAt'](0x7)==0x6e&&_0x4e3d7d['charCodeAt'](0x0)==0x6c){
_0x3f4117=_0x4e3d7d;
break;

}
}for(var _0x34b687 in _0x3a587a[_0x1223ad][_0x3f4117]){
if(_0x34b687['length']==0x8&&_0x34b687['charCodeAt'](0x7)==0x65&&_0x34b687['charCodeAt'](0x0)==0x68){
_0x32ae2b=_0x34b687;
break;

}
}
}if(!_0x1223ad||!_0x3a587a[_0x1223ad]){
return;

}var _0x5867cd=_0x3a587a[_0x1223ad][_0xeb6713];
var _0x2a9d5e=!!_0x3a587a[_0x1223ad][_0x3f4117]&&_0x3a587a[_0x1223ad][_0x3f4117][_0x32ae2b];
var _0x3ffd93=_0x5867cd||_0x2a9d5e;
if(!_0x3ffd93){
return;

}var _0x3a4b36=![];
for(var _0x342e12=0x0;
_0x342e12<_0x2fd7f0['length'];
_0x342e12++){
var _0xeb6713=_0x2fd7f0[_0x342e12];
var _0x40418f=_0x3ffd93['length']-_0xeb6713['length'];
var _0x3d42bd=_0x3ffd93['indexOf'](_0xeb6713,_0x40418f);
var _0x95c817=_0x3d42bd!==-0x1&&_0x3d42bd===_0x40418f;
if(_0x95c817){
if(_0x3ffd93['length']==_0xeb6713['length']||_0xeb6713['indexOf']('.')===0x0){
_0x3a4b36=!![];

}
}
}else{
return;

}_0x2d3321();

});
_0xed2c83();
var _0x491dec=function(){
this['init']();

};
_0x491dec['prototype']={
'init':function(){
var _0x4185c0=this||_0x49efb9;
_0x4185c0['_counter']=0x3e8;
_0x4185c0['_html5AudioPool']=[];
_0x4185c0['html5PoolSize']=0xa;
_0x4185c0['_codecs']={

};
_0x4185c0['_howls']=[];
_0x4185c0['_muted']=!0x1;
_0x4185c0['_volume']=0x1;
_0x4185c0['_canPlayEvent']='canplaythrough';
_0x4185c0['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x4185c0['masterGain']=null;
_0x4185c0['noAudio']=!0x1;
_0x4185c0['usingWebAudio']=!0x0;
_0x4185c0['autoSuspend']=!0x1;
_0x4185c0['ctx']=null;
_0x4185c0['autoUnlock']=!0x0;
_0x4185c0['_setup']();
return _0x4185c0;

},'volume':function(_0x303830){
var _0x33a342=this||_0x49efb9;
_0x303830=parseFloat(_0x303830);
_0x33a342['ctx']||_0x51321c();
if('undefined'!==typeof _0x303830&&0x0<=_0x303830&&0x1>=_0x303830){
_0x33a342['_volume']=_0x303830;
if(_0x33a342['_muted'])return _0x33a342;
_0x33a342['usingWebAudio']&&_0x33a342['masterGain']['gain']['setValueAtTime'](_0x303830,_0x49efb9['ctx']['currentTime']);
for(var _0x15e169=0x0;
_0x15e169<_0x33a342['_howls']['length'];
_0x15e169++)if(!_0x33a342['_howls'][_0x15e169]['_webAudio'])for(var _0x597dc3=_0x33a342['_howls'][_0x15e169]['_getSoundIds'](),_0x42bd42=0x0;
_0x42bd42<_0x597dc3['length'];
_0x42bd42++){
var _0x389a43=_0x33a342['_howls'][_0x15e169]['_soundById'](_0x597dc3[_0x42bd42]);
_0x389a43&&_0x389a43['_node']&&(_0x389a43['_node']['volume']=_0x389a43['_volume']*_0x303830);

}return _0x33a342;

}return _0x33a342['_volume'];

},'mute':function(_0x39a61f){
var _0x100641=this||_0x49efb9;
_0x100641['ctx']||_0x51321c();
_0x100641['_muted']=_0x39a61f;
_0x100641['usingWebAudio']&&_0x100641['masterGain']['gain']['setValueAtTime'](_0x39a61f?0x0:_0x100641['_volume'],_0x49efb9['ctx']['currentTime']);
for(var _0x232058=0x0;
_0x232058<_0x100641['_howls']['length'];
_0x232058++)if(!_0x100641['_howls'][_0x232058]['_webAudio'])for(var _0x562739=_0x100641['_howls'][_0x232058]['_getSoundIds'](),_0x7d4936=0x0;
_0x7d4936<_0x562739['length'];
_0x7d4936++){
var _0x14327d=_0x100641['_howls'][_0x232058]['_soundById'](_0x562739[_0x7d4936]);
_0x14327d&&_0x14327d['_node']&&(_0x14327d['_node']['muted']=_0x39a61f?!0x0:_0x14327d['_muted']);

}return _0x100641;

},'stop':function(){
for(var _0x4762f4=this||_0x49efb9,_0x48647c=0x0;
_0x48647c<_0x4762f4['_howls']['length'];
_0x48647c++)_0x4762f4['_howls'][_0x48647c]['stop']();
return _0x4762f4;

},'unload':function(){
for(var _0x362062=this||_0x49efb9,_0x4577d8=_0x362062['_howls']['length']-0x1;
0x0<=_0x4577d8;
_0x4577d8--)_0x362062['_howls'][_0x4577d8]['unload']();
_0x362062['usingWebAudio']&&_0x362062['ctx']&&'undefined'!==typeof _0x362062['ctx']['close']&&(_0x362062['ctx']['close'](),_0x362062['ctx']=null,_0x51321c());
return _0x362062;

},'codecs':function(_0x301d71){
return(this||_0x49efb9)['_codecs'][_0x301d71['replace'](/^x-/,'')];

},'_setup':function(){
var _0x46d53c=this||_0x49efb9;
_0x46d53c['state']=_0x46d53c['ctx']?_0x46d53c['ctx']['state']||'suspended':'suspended';
_0x46d53c['_autoSuspend']();
if(!_0x46d53c['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x1701ea=new Audio();
'undefined'===typeof _0x1701ea['oncanplaythrough']&&(_0x46d53c['_canPlayEvent']='canplay');

}catch(_0x105594){
_0x46d53c['noAudio']=!0x0;

}else _0x46d53c['noAudio']=!0x0;
try{
_0x1701ea=new Audio(),_0x1701ea['muted']&&(_0x46d53c['noAudio']=!0x0);

}catch(_0xde86e1){

}_0x46d53c['noAudio']||_0x46d53c['_setupCodecs']();
return _0x46d53c;

},'_setupCodecs':function(){
var _0x22fd64=this||_0x49efb9,_0x51c843=null;
try{
_0x51c843='undefined'!==typeof Audio?new Audio():null;

}catch(_0x4456e8){
return _0x22fd64;

}if(!_0x51c843||'function'!==typeof _0x51c843['canPlayType'])return _0x22fd64;
var _0x4e4aa5=_0x51c843['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x5984a2=_0x22fd64['_navigator']&&_0x22fd64['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x5984a2=_0x5984a2&&0x21>parseInt(_0x5984a2[0x0]['split']('/')[0x1],0xa);
_0x22fd64['_codecs']={
'mp3':!(_0x5984a2||!_0x4e4aa5&&!_0x51c843['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x4e4aa5,'opus':!!_0x51c843['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x51c843['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x51c843['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x51c843['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x51c843['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x51c843['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x51c843['canPlayType']('audio/x-m4a;
')||_0x51c843['canPlayType']('audio/m4a;
')||_0x51c843['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x51c843['canPlayType']('audio/x-m4b;
')||_0x51c843['canPlayType']('audio/m4b;
')||_0x51c843['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x51c843['canPlayType']('audio/x-mp4;
')||_0x51c843['canPlayType']('audio/mp4;
')||_0x51c843['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x51c843['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x51c843['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x51c843['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x51c843['canPlayType']('audio/x-flac;
')||_0x51c843['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x22fd64;

},'_unlockAudio':function(){
var _0x54b7e8=this||_0x49efb9;
if(!_0x54b7e8['_audioUnlocked']&&_0x54b7e8['ctx']){
_0x54b7e8['_audioUnlocked']=!0x1;
_0x54b7e8['autoUnlock']=!0x1;
!_0x54b7e8['_mobileUnloaded']&&0xac44!==_0x54b7e8['ctx']['sampleRate']&&(_0x54b7e8['_mobileUnloaded']=!0x0,_0x54b7e8['unload']());
_0x54b7e8['_scratchBuffer']=_0x54b7e8['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0xe910e=function(){
for(;
_0x54b7e8['_html5AudioPool']['length']<_0x54b7e8['html5PoolSize'];
)try{
var _0x162653=new Audio();
_0x162653['_unlocked']=!0x0;
_0x54b7e8['_releaseHtml5Audio'](_0x162653);

}catch(_0x4d8e8a){
_0x54b7e8['noAudio']=!0x0;
break;

}for(_0x162653=0x0;
_0x162653<_0x54b7e8['_howls']['length'];
_0x162653++)if(!_0x54b7e8['_howls'][_0x162653]['_webAudio'])for(var _0x32632f=_0x54b7e8['_howls'][_0x162653]['_getSoundIds'](),_0x485f25=0x0;
_0x485f25<_0x32632f['length'];
_0x485f25++){
var _0x296241=_0x54b7e8['_howls'][_0x162653]['_soundById'](_0x32632f[_0x485f25]);
_0x296241&&_0x296241['_node']&&!_0x296241['_node']['_unlocked']&&(_0x296241['_node']['_unlocked']=!0x0,_0x296241['_node']['load']());

}_0x54b7e8['_autoResume']();
var _0x340177=_0x54b7e8['ctx']['createBufferSource']();
_0x340177['buffer']=_0x54b7e8['_scratchBuffer'];
_0x340177['connect'](_0x54b7e8['ctx']['destination']);
'undefined'===typeof _0x340177['start']?_0x340177['noteOn'](0x0):_0x340177['start'](0x0);
'function'===typeof _0x54b7e8['ctx']['resume']&&_0x54b7e8['ctx']['resume']();
_0x340177['onended']=function(){
_0x340177['disconnect'](0x0);
_0x54b7e8['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0xe910e,!0x0);
document['removeEventListener']('touchend',_0xe910e,!0x0);
document['removeEventListener']('click',_0xe910e,!0x0);
for(var _0x2f75f2=0x0;
_0x2f75f2<_0x54b7e8['_howls']['length'];
_0x2f75f2++)_0x54b7e8['_howls'][_0x2f75f2]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0xe910e,!0x0);
document['addEventListener']('touchend',_0xe910e,!0x0);
document['addEventListener']('click',_0xe910e,!0x0);
return _0x54b7e8;

}
},'_obtainHtml5Audio':function(){
var _0x47f0a8=this||_0x49efb9;
if(_0x47f0a8['_html5AudioPool']['length'])return _0x47f0a8['_html5AudioPool']['pop']();
(_0x47f0a8=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x47f0a8 instanceof Promise||'function'===typeof _0x47f0a8['then'])&&_0x47f0a8['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0xcd6b){
var _0x28c7da=this||_0x49efb9;
_0xcd6b['_unlocked']&&_0x28c7da['_html5AudioPool']['push'](_0xcd6b);
return _0x28c7da;

},'_autoSuspend':function(){
var _0x46c6f0=this;
if(_0x46c6f0['autoSuspend']&&_0x46c6f0['ctx']&&'undefined'!==typeof _0x46c6f0['ctx']['suspend']&&_0x49efb9['usingWebAudio']){
for(var _0x52533b=0x0;
_0x52533b<_0x46c6f0['_howls']['length'];
_0x52533b++)if(_0x46c6f0['_howls'][_0x52533b]['_webAudio'])for(var _0x4e72ac=0x0;
_0x4e72ac<_0x46c6f0['_howls'][_0x52533b]['_sounds']['length'];
_0x4e72ac++)if(!_0x46c6f0['_howls'][_0x52533b]['_sounds'][_0x4e72ac]['_paused'])return _0x46c6f0;
_0x46c6f0['_suspendTimer']&&clearTimeout(_0x46c6f0['_suspendTimer']);
_0x46c6f0['_suspendTimer']=setTimeout(function(){
if(_0x46c6f0['autoSuspend']){
_0x46c6f0['_suspendTimer']=null;
_0x46c6f0['state']='suspending';
var _0x3286c0=function(){
_0x46c6f0['state']='suspended';
_0x46c6f0['_resumeAfterSuspend']&&(delete _0x46c6f0['_resumeAfterSuspend'],_0x46c6f0['_autoResume']());

};
_0x46c6f0['ctx']['suspend']()['then'](_0x3286c0,_0x3286c0);

}
},0x7530);
return _0x46c6f0;

}
},'_autoResume':function(){
var _0x3cdcd7=this;
if(_0x3cdcd7['ctx']&&'undefined'!==typeof _0x3cdcd7['ctx']['resume']&&_0x49efb9['usingWebAudio'])return'running'===_0x3cdcd7['state']&&'interrupted'!==_0x3cdcd7['ctx']['state']&&_0x3cdcd7['_suspendTimer']?(clearTimeout(_0x3cdcd7['_suspendTimer']),_0x3cdcd7['_suspendTimer']=null):'suspended'===_0x3cdcd7['state']||'running'===_0x3cdcd7['state']&&'interrupted'===_0x3cdcd7['ctx']['state']?(_0x3cdcd7['ctx']['resume']()['then'](function(){
_0x3cdcd7['state']='running';
for(var _0x58cbe3=0x0;
_0x58cbe3<_0x3cdcd7['_howls']['length'];
_0x58cbe3++)_0x3cdcd7['_howls'][_0x58cbe3]['_emit']('resume');

}),_0x3cdcd7['_suspendTimer']&&(clearTimeout(_0x3cdcd7['_suspendTimer']),_0x3cdcd7['_suspendTimer']=null)):'suspending'===_0x3cdcd7['state']&&(_0x3cdcd7['_resumeAfterSuspend']=!0x0),_0x3cdcd7;

}
};
var _0x49efb9=new _0x491dec(),_0x1cdbcf=function(_0xb60c27){
!_0xb60c27['src']||0x0===_0xb60c27['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0xb60c27);

};
_0x1cdbcf['prototype']={
'init':function(_0x3a9258){
var _0x592c02=this;
_0x49efb9['ctx']||_0x51321c();
_0x592c02['_autoplay']=_0x3a9258['autoplay']||!0x1;
_0x592c02['_format']='string'!==typeof _0x3a9258['format']?_0x3a9258['format']:[_0x3a9258['format']];
_0x592c02['_html5']=_0x3a9258['html5']||!0x1;
_0x592c02['_muted']=_0x3a9258['mute']||!0x1;
_0x592c02['_loop']=_0x3a9258['loop']||!0x1;
_0x592c02['_pool']=_0x3a9258['pool']||0x5;
_0x592c02['_preload']='boolean'===typeof _0x3a9258['preload']||'metadata'===_0x3a9258['preload']?_0x3a9258['preload']:!0x0;
_0x592c02['_rate']=_0x3a9258['rate']||0x1;
_0x592c02['_sprite']=_0x3a9258['sprite']||{

};
_0x592c02['_src']='string'!==typeof _0x3a9258['src']?_0x3a9258['src']:[_0x3a9258['src']];
_0x592c02['_volume']=void 0x0!==_0x3a9258['volume']?_0x3a9258['volume']:0x1;
_0x592c02['_xhr']={
'method':_0x3a9258['xhr']&&_0x3a9258['xhr']['method']?_0x3a9258['xhr']['method']:'GET','headers':_0x3a9258['xhr']&&_0x3a9258['xhr']['headers']?_0x3a9258['xhr']['headers']:null,'withCredentials':_0x3a9258['xhr']&&_0x3a9258['xhr']['withCredentials']?_0x3a9258['xhr']['withCredentials']:!0x1
};
_0x592c02['_duration']=0x0;
_0x592c02['_state']='unloaded';
_0x592c02['_sounds']=[];
_0x592c02['_endTimers']={

};
_0x592c02['_queue']=[];
_0x592c02['_playLock']=!0x1;
_0x592c02['_onend']=_0x3a9258['onend']?[{
'fn':_0x3a9258['onend']
}]:[];
_0x592c02['_onfade']=_0x3a9258['onfade']?[{
'fn':_0x3a9258['onfade']
}]:[];
_0x592c02['_onload']=_0x3a9258['onload']?[{
'fn':_0x3a9258['onload']
}]:[];
_0x592c02['_onloaderror']=_0x3a9258['onloaderror']?[{
'fn':_0x3a9258['onloaderror']
}]:[];
_0x592c02['_onplayerror']=_0x3a9258['onplayerror']?[{
'fn':_0x3a9258['onplayerror']
}]:[];
_0x592c02['_onpause']=_0x3a9258['onpause']?[{
'fn':_0x3a9258['onpause']
}]:[];
_0x592c02['_onplay']=_0x3a9258['onplay']?[{
'fn':_0x3a9258['onplay']
}]:[];
_0x592c02['_onstop']=_0x3a9258['onstop']?[{
'fn':_0x3a9258['onstop']
}]:[];
_0x592c02['_onmute']=_0x3a9258['onmute']?[{
'fn':_0x3a9258['onmute']
}]:[];
_0x592c02['_onvolume']=_0x3a9258['onvolume']?[{
'fn':_0x3a9258['onvolume']
}]:[];
_0x592c02['_onrate']=_0x3a9258['onrate']?[{
'fn':_0x3a9258['onrate']
}]:[];
_0x592c02['_onseek']=_0x3a9258['onseek']?[{
'fn':_0x3a9258['onseek']
}]:[];
_0x592c02['_onunlock']=_0x3a9258['onunlock']?[{
'fn':_0x3a9258['onunlock']
}]:[];
_0x592c02['_onresume']=[];
_0x592c02['_webAudio']=_0x49efb9['usingWebAudio']&&!_0x592c02['_html5'];
'undefined'!==typeof _0x49efb9['ctx']&&_0x49efb9['ctx']&&_0x49efb9['autoUnlock']&&_0x49efb9['_unlockAudio']();
_0x49efb9['_howls']['push'](_0x592c02);
_0x592c02['_autoplay']&&_0x592c02['_queue']['push']({
'event':'play','action':function(){
_0x592c02['play']();

}
});
_0x592c02['_preload']&&'none'!==_0x592c02['_preload']&&_0x592c02['load']();
return _0x592c02;

},'load':function(){
var _0x539598=null;
if(_0x49efb9['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x5bb420=0x0;
_0x5bb420<this['_src']['length'];
_0x5bb420++){
var _0xe5d52e,_0x72eac1;
if(this['_format']&&this['_format'][_0x5bb420])_0xe5d52e=this['_format'][_0x5bb420];
else{
_0x72eac1=this['_src'][_0x5bb420];
if('string'!==typeof _0x72eac1){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0xe5d52e=/^data:audio\/([^;
,]+);
/i['exec'](_0x72eac1))||(_0xe5d52e=/\.([^.]+)$/['exec'](_0x72eac1['split']('?',0x1)[0x0]));
_0xe5d52e&&(_0xe5d52e=_0xe5d52e[0x1]['toLowerCase']());

}_0xe5d52e||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0xe5d52e&&_0x49efb9['codecs'](_0xe5d52e)){
_0x539598=this['_src'][_0x5bb420];
break;

}
}if(_0x539598){
this['_src']=_0x539598;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x539598['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x207e5e(this);
if(this['_webAudio']){
var _0x3a60e5=this,_0x423a9c=_0x3a60e5['_src'];
if(_0x6dba76[_0x423a9c])_0x3a60e5['_duration']=_0x6dba76[_0x423a9c]['duration'],_0x156c9d(_0x3a60e5);
else if(/^data:[^;
]+;
base64,/['test'](_0x423a9c)){
_0x539598=atob(_0x423a9c['split'](',')[0x1]);
_0x5bb420=new Uint8Array(_0x539598['length']);
for(_0xe5d52e=0x0;
_0xe5d52e<_0x539598['length'];
++_0xe5d52e)_0x5bb420[_0xe5d52e]=_0x539598['charCodeAt'](_0xe5d52e);
_0xa66eac(_0x5bb420['buffer'],_0x3a60e5);

}else{
var _0x3712d1=new XMLHttpRequest();
_0x3712d1['open'](_0x3a60e5['_xhr']['method'],_0x423a9c,!0x0);
_0x3712d1['withCredentials']=_0x3a60e5['_xhr']['withCredentials'];
_0x3712d1['responseType']='arraybuffer';
_0x3a60e5['_xhr']['headers']&&Object['keys'](_0x3a60e5['_xhr']['headers'])['forEach'](function(_0x5ebb20){
_0x3712d1['setRequestHeader'](_0x5ebb20,_0x3a60e5['_xhr']['headers'][_0x5ebb20]);

});
_0x3712d1['onload']=function(){
var _0x28fbf1=(_0x3712d1['status']+'')[0x0];
'0'!==_0x28fbf1&&'2'!==_0x28fbf1&&'3'!==_0x28fbf1?_0x3a60e5['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x3712d1['status']+'.'):_0xa66eac(_0x3712d1['response'],_0x3a60e5);

};
_0x3712d1['onerror']=function(){
_0x3a60e5['_webAudio']&&(_0x3a60e5['_html5']=!0x0,_0x3a60e5['_webAudio']=!0x1,_0x3a60e5['_sounds']=[],delete _0x6dba76[_0x423a9c],_0x3a60e5['load']());

};
try{
_0x3712d1['send']();

}catch(_0x2e7f1d){
_0x3712d1['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x5bd4da,_0x35cffe){
var _0x359c3b=this,_0x3c817d=null;
if('number'===typeof _0x5bd4da)_0x3c817d=_0x5bd4da,_0x5bd4da=null;
else{
if('string'===typeof _0x5bd4da&&'loaded'===_0x359c3b['_state']&&!_0x359c3b['_sprite'][_0x5bd4da])return null;
if('undefined'===typeof _0x5bd4da&&(_0x5bd4da='__default',!_0x359c3b['_playLock'])){
for(var _0x58bf42=0x0,_0x5bc2c1=0x0;
_0x5bc2c1<_0x359c3b['_sounds']['length'];
_0x5bc2c1++)_0x359c3b['_sounds'][_0x5bc2c1]['_paused']&&!_0x359c3b['_sounds'][_0x5bc2c1]['_ended']&&(_0x58bf42++,_0x3c817d=_0x359c3b['_sounds'][_0x5bc2c1]['_id']);
0x1===_0x58bf42?_0x5bd4da=null:_0x3c817d=null;

}
}var _0x17f82e=_0x3c817d?_0x359c3b['_soundById'](_0x3c817d):_0x359c3b['_inactiveSound']();
if(!_0x17f82e)return null;
_0x3c817d&&!_0x5bd4da&&(_0x5bd4da=_0x17f82e['_sprite']||'__default');
if('loaded'!==_0x359c3b['_state']){
_0x17f82e['_sprite']=_0x5bd4da;
_0x17f82e['_ended']=!0x1;
var _0x27ac8d=_0x17f82e['_id'];
_0x359c3b['_queue']['push']({
'event':'play','action':function(){
_0x359c3b['play'](_0x27ac8d);

}
});
return _0x27ac8d;

}if(_0x3c817d&&!_0x17f82e['_paused'])return _0x35cffe||_0x359c3b['_loadQueue']('play'),_0x17f82e['_id'];
_0x359c3b['_webAudio']&&_0x49efb9['_autoResume']();
var _0x54b940=Math['max'](0x0,0x0<_0x17f82e['_seek']?_0x17f82e['_seek']:_0x359c3b['_sprite'][_0x5bd4da][0x0]/0x3e8),_0x8f8e78=Math['max'](0x0,(_0x359c3b['_sprite'][_0x5bd4da][0x0]+_0x359c3b['_sprite'][_0x5bd4da][0x1])/0x3e8-_0x54b940),_0x30435d=0x3e8*_0x8f8e78/Math['abs'](_0x17f82e['_rate']),_0x2fb144=_0x359c3b['_sprite'][_0x5bd4da][0x0]/0x3e8,_0x1d00b0=(_0x359c3b['_sprite'][_0x5bd4da][0x0]+_0x359c3b['_sprite'][_0x5bd4da][0x1])/0x3e8;
_0x17f82e['_sprite']=_0x5bd4da;
_0x17f82e['_ended']=!0x1;
var _0x42e236=function(){
_0x17f82e['_paused']=!0x1;
_0x17f82e['_seek']=_0x54b940;
_0x17f82e['_start']=_0x2fb144;
_0x17f82e['_stop']=_0x1d00b0;
_0x17f82e['_loop']=!(!_0x17f82e['_loop']&&!_0x359c3b['_sprite'][_0x5bd4da][0x2]);

};
if(_0x54b940>=_0x1d00b0)_0x359c3b['_ended'](_0x17f82e);
else{
var _0x2169bd=_0x17f82e['_node'];
if(_0x359c3b['_webAudio'])_0x3c817d=function(){
_0x359c3b['_playLock']=!0x1;
_0x42e236();
_0x359c3b['_refreshBuffer'](_0x17f82e);
_0x2169bd['gain']['setValueAtTime'](_0x17f82e['_muted']||_0x359c3b['_muted']?0x0:_0x17f82e['_volume'],_0x49efb9['ctx']['currentTime']);
_0x17f82e['_playStart']=_0x49efb9['ctx']['currentTime'];
'undefined'===typeof _0x2169bd['bufferSource']['start']?_0x17f82e['_loop']?_0x2169bd['bufferSource']['noteGrainOn'](0x0,_0x54b940,0x15180):_0x2169bd['bufferSource']['noteGrainOn'](0x0,_0x54b940,_0x8f8e78):_0x17f82e['_loop']?_0x2169bd['bufferSource']['start'](0x0,_0x54b940,0x15180):_0x2169bd['bufferSource']['start'](0x0,_0x54b940,_0x8f8e78);
Infinity!==_0x30435d&&(_0x359c3b['_endTimers'][_0x17f82e['_id']]=setTimeout(_0x359c3b['_ended']['bind'](_0x359c3b,_0x17f82e),_0x30435d));
_0x35cffe||setTimeout(function(){
_0x359c3b['_emit']('play',_0x17f82e['_id']);
_0x359c3b['_loadQueue']();

},0x0);

},'running'===_0x49efb9['state']&&'interrupted'!==_0x49efb9['ctx']['state']?_0x3c817d():(_0x359c3b['_playLock']=!0x0,_0x359c3b['once']('resume',_0x3c817d),_0x359c3b['_clearTimer'](_0x17f82e['_id']));
else{
var _0x54f005=function(){
_0x2169bd['currentTime']=_0x54b940;
_0x2169bd['muted']=_0x17f82e['_muted']||_0x359c3b['_muted']||_0x49efb9['_muted']||_0x2169bd['muted'];
_0x2169bd['volume']=_0x17f82e['_volume']*_0x49efb9['volume']();
_0x2169bd['playbackRate']=_0x17f82e['_rate'];
try{
var _0x4a32d8=_0x2169bd['play']();
_0x4a32d8&&'undefined'!==typeof Promise&&(_0x4a32d8 instanceof Promise||'function'===typeof _0x4a32d8['then'])?(_0x359c3b['_playLock']=!0x0,_0x42e236(),_0x4a32d8['then'](function(){
_0x359c3b['_playLock']=!0x1;
_0x2169bd['_unlocked']=!0x0;
_0x35cffe||(_0x359c3b['_emit']('play',_0x17f82e['_id']),_0x359c3b['_loadQueue']());

})['catch'](function(){
_0x359c3b['_playLock']=!0x1;
_0x359c3b['_emit']('playerror',_0x17f82e['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x17f82e['_ended']=!0x0;
_0x17f82e['_paused']=!0x0;

})):_0x35cffe||(_0x359c3b['_playLock']=!0x1,_0x42e236(),_0x359c3b['_emit']('play',_0x17f82e['_id']),_0x359c3b['_loadQueue']());
_0x2169bd['playbackRate']=_0x17f82e['_rate'];
_0x2169bd['paused']?_0x359c3b['_emit']('playerror',_0x17f82e['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x5bd4da||_0x17f82e['_loop']?_0x359c3b['_endTimers'][_0x17f82e['_id']]=setTimeout(_0x359c3b['_ended']['bind'](_0x359c3b,_0x17f82e),_0x30435d):(_0x359c3b['_endTimers'][_0x17f82e['_id']]=function(){
_0x359c3b['_ended'](_0x17f82e);
_0x2169bd['removeEventListener']('ended',_0x359c3b['_endTimers'][_0x17f82e['_id']],!0x1);

},_0x2169bd['addEventListener']('ended',_0x359c3b['_endTimers'][_0x17f82e['_id']],!0x1));

}catch(_0x5b4811){
_0x359c3b['_emit']('playerror',_0x17f82e['_id'],_0x5b4811);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x2169bd['src']&&(_0x2169bd['src']=_0x359c3b['_src'],_0x2169bd['load']());
_0x3c817d=window&&window['ejecta']||!_0x2169bd['readyState']&&_0x49efb9['_navigator']['isCocoonJS'];
if(0x3<=_0x2169bd['readyState']||_0x3c817d)_0x54f005();
else{
_0x359c3b['_playLock']=!0x0;
var _0x1c77d8=function(){
_0x54f005();
_0x2169bd['removeEventListener'](_0x49efb9['_canPlayEvent'],_0x1c77d8,!0x1);

};
_0x2169bd['addEventListener'](_0x49efb9['_canPlayEvent'],_0x1c77d8,!0x1);
_0x359c3b['_clearTimer'](_0x17f82e['_id']);

}
}return _0x17f82e['_id'];

}
},'pause':function(_0x413d15,_0x1bdb99){
var _0x457dff=this;
if('loaded'!==_0x457dff['_state']||_0x457dff['_playLock'])return _0x457dff['_queue']['push']({
'event':'pause','action':function(){
_0x457dff['pause'](_0x413d15);

}
}),_0x457dff;
for(var _0x42789d=_0x457dff['_getSoundIds'](_0x413d15),_0x24e611=0x0;
_0x24e611<_0x42789d['length'];
_0x24e611++){
_0x457dff['_clearTimer'](_0x42789d[_0x24e611]);
var _0x58e28f=_0x457dff['_soundById'](_0x42789d[_0x24e611]);
if(_0x58e28f&&!_0x58e28f['_paused']&&(_0x58e28f['_seek']=_0x457dff['seek'](_0x42789d[_0x24e611]),_0x58e28f['_rateSeek']=0x0,_0x58e28f['_paused']=!0x0,_0x457dff['_stopFade'](_0x42789d[_0x24e611]),_0x58e28f['_node']))if(_0x457dff['_webAudio']){
if(!_0x58e28f['_node']['bufferSource'])continue;
'undefined'===typeof _0x58e28f['_node']['bufferSource']['stop']?_0x58e28f['_node']['bufferSource']['noteOff'](0x0):_0x58e28f['_node']['bufferSource']['stop'](0x0);
_0x457dff['_cleanBuffer'](_0x58e28f['_node']);

}else(!isNaN(_0x58e28f['_node']['duration'])||Infinity===_0x58e28f['_node']['duration'])&&_0x58e28f['_node']['pause']();
_0x1bdb99||_0x457dff['_emit']('pause',_0x58e28f?_0x58e28f['_id']:null);

}return _0x457dff;

},'stop':function(_0x147e01,_0x993b9c){
var _0x918832=this;
if('loaded'!==_0x918832['_state']||_0x918832['_playLock'])return _0x918832['_queue']['push']({
'event':'stop','action':function(){
_0x918832['stop'](_0x147e01);

}
}),_0x918832;
for(var _0x53225d=_0x918832['_getSoundIds'](_0x147e01),_0x4958ee=0x0;
_0x4958ee<_0x53225d['length'];
_0x4958ee++){
_0x918832['_clearTimer'](_0x53225d[_0x4958ee]);
var _0x3f729e=_0x918832['_soundById'](_0x53225d[_0x4958ee]);
if(_0x3f729e){
_0x3f729e['_seek']=_0x3f729e['_start']||0x0;
_0x3f729e['_rateSeek']=0x0;
_0x3f729e['_paused']=!0x0;
_0x3f729e['_ended']=!0x0;
_0x918832['_stopFade'](_0x53225d[_0x4958ee]);
if(_0x3f729e['_node'])if(_0x918832['_webAudio'])_0x3f729e['_node']['bufferSource']&&('undefined'===typeof _0x3f729e['_node']['bufferSource']['stop']?_0x3f729e['_node']['bufferSource']['noteOff'](0x0):_0x3f729e['_node']['bufferSource']['stop'](0x0),_0x918832['_cleanBuffer'](_0x3f729e['_node']));
else if(!isNaN(_0x3f729e['_node']['duration'])||Infinity===_0x3f729e['_node']['duration'])_0x3f729e['_node']['currentTime']=_0x3f729e['_start']||0x0,_0x3f729e['_node']['pause'](),Infinity===_0x3f729e['_node']['duration']&&_0x918832['_clearSound'](_0x3f729e['_node']);
_0x993b9c||_0x918832['_emit']('stop',_0x3f729e['_id']);

}
}return _0x918832;

},'mute':function(_0xdadf2c,_0x285971){
var _0x3c280a=this;
if('loaded'!==_0x3c280a['_state']||_0x3c280a['_playLock'])return _0x3c280a['_queue']['push']({
'event':'mute','action':function(){
_0x3c280a['mute'](_0xdadf2c,_0x285971);

}
}),_0x3c280a;
if('undefined'===typeof _0x285971)if('boolean'===typeof _0xdadf2c)_0x3c280a['_muted']=_0xdadf2c;
else return _0x3c280a['_muted'];
for(var _0x59324f=_0x3c280a['_getSoundIds'](_0x285971),_0x57bd75=0x0;
_0x57bd75<_0x59324f['length'];
_0x57bd75++){
var _0x42b023=_0x3c280a['_soundById'](_0x59324f[_0x57bd75]);
_0x42b023&&(_0x42b023['_muted']=_0xdadf2c,_0x42b023['_interval']&&_0x3c280a['_stopFade'](_0x42b023['_id']),_0x3c280a['_webAudio']&&_0x42b023['_node']?_0x42b023['_node']['gain']['setValueAtTime'](_0xdadf2c?0x0:_0x42b023['_volume'],_0x49efb9['ctx']['currentTime']):_0x42b023['_node']&&(_0x42b023['_node']['muted']=_0x49efb9['_muted']?!0x0:_0xdadf2c),_0x3c280a['_emit']('mute',_0x42b023['_id']));

}return _0x3c280a;

},'volume':function(){
var _0x1bccd0=this,_0x258d2c=arguments,_0x38310d,_0x5ac0fb;
if(0x0===_0x258d2c['length'])return _0x1bccd0['_volume'];
0x1===_0x258d2c['length']||0x2===_0x258d2c['length']&&'undefined'===typeof _0x258d2c[0x1]?0x0<=_0x1bccd0['_getSoundIds']()['indexOf'](_0x258d2c[0x0])?_0x5ac0fb=parseInt(_0x258d2c[0x0],0xa):_0x38310d=parseFloat(_0x258d2c[0x0]):0x2<=_0x258d2c['length']&&(_0x38310d=parseFloat(_0x258d2c[0x0]),_0x5ac0fb=parseInt(_0x258d2c[0x1],0xa));
var _0xd0b8b6;
if('undefined'!==typeof _0x38310d&&0x0<=_0x38310d&&0x1>=_0x38310d){
if('loaded'!==_0x1bccd0['_state']||_0x1bccd0['_playLock'])return _0x1bccd0['_queue']['push']({
'event':'volume','action':function(){
_0x1bccd0['volume']['apply'](_0x1bccd0,_0x258d2c);

}
}),_0x1bccd0;
'undefined'===typeof _0x5ac0fb&&(_0x1bccd0['_volume']=_0x38310d);
_0x5ac0fb=_0x1bccd0['_getSoundIds'](_0x5ac0fb);
for(var _0x1e1fb9=0x0;
_0x1e1fb9<_0x5ac0fb['length'];
_0x1e1fb9++)if(_0xd0b8b6=_0x1bccd0['_soundById'](_0x5ac0fb[_0x1e1fb9]))_0xd0b8b6['_volume']=_0x38310d,_0x258d2c[0x2]||_0x1bccd0['_stopFade'](_0x5ac0fb[_0x1e1fb9]),_0x1bccd0['_webAudio']&&_0xd0b8b6['_node']&&!_0xd0b8b6['_muted']?_0xd0b8b6['_node']['gain']['setValueAtTime'](_0x38310d,_0x49efb9['ctx']['currentTime']):_0xd0b8b6['_node']&&!_0xd0b8b6['_muted']&&(_0xd0b8b6['_node']['volume']=_0x38310d*_0x49efb9['volume']()),_0x1bccd0['_emit']('volume',_0xd0b8b6['_id']);

}else return(_0xd0b8b6=_0x5ac0fb?_0x1bccd0['_soundById'](_0x5ac0fb):_0x1bccd0['_sounds'][0x0])?_0xd0b8b6['_volume']:0x0;
return _0x1bccd0;

},'fade':function(_0x4e14ff,_0x2d8522,_0x5111a1,_0x3c8b07){
var _0x1b07d5=this;
if('loaded'!==_0x1b07d5['_state']||_0x1b07d5['_playLock'])return _0x1b07d5['_queue']['push']({
'event':'fade','action':function(){
_0x1b07d5['fade'](_0x4e14ff,_0x2d8522,_0x5111a1,_0x3c8b07);

}
}),_0x1b07d5;
_0x4e14ff=Math['min'](Math['max'](0x0,parseFloat(_0x4e14ff)),0x1);
_0x2d8522=Math['min'](Math['max'](0x0,parseFloat(_0x2d8522)),0x1);
_0x5111a1=parseFloat(_0x5111a1);
_0x1b07d5['volume'](_0x4e14ff,_0x3c8b07);
for(var _0x39d7ea=_0x1b07d5['_getSoundIds'](_0x3c8b07),_0x22b2a7=0x0;
_0x22b2a7<_0x39d7ea['length'];
_0x22b2a7++){
var _0x287dc6=_0x1b07d5['_soundById'](_0x39d7ea[_0x22b2a7]);
if(_0x287dc6){
_0x3c8b07||_0x1b07d5['_stopFade'](_0x39d7ea[_0x22b2a7]);
if(_0x1b07d5['_webAudio']&&!_0x287dc6['_muted']){
var _0x262b8d=_0x49efb9['ctx']['currentTime'],_0x1edd52=_0x262b8d+_0x5111a1/0x3e8;
_0x287dc6['_volume']=_0x4e14ff;
_0x287dc6['_node']['gain']['setValueAtTime'](_0x4e14ff,_0x262b8d);
_0x287dc6['_node']['gain']['linearRampToValueAtTime'](_0x2d8522,_0x1edd52);

}_0x1b07d5['_startFadeInterval'](_0x287dc6,_0x4e14ff,_0x2d8522,_0x5111a1,_0x39d7ea[_0x22b2a7],'undefined'===typeof _0x3c8b07);

}
}return _0x1b07d5;

},'_startFadeInterval':function(_0x4ddaa8,_0x44050d,_0x33e251,_0x55138b,_0x208fff,_0x320c19){
var _0x1f272b=this,_0x148569=_0x44050d,_0x27f0a0=_0x33e251-_0x44050d;
_0x208fff=Math['abs'](_0x27f0a0/0.01);
_0x208fff=Math['max'](0x4,0x0<_0x208fff?_0x55138b/_0x208fff:_0x55138b);
var _0x12887f=Date['now']();
_0x4ddaa8['_fadeTo']=_0x33e251;
_0x4ddaa8['_interval']=setInterval(function(){
var _0x29654a=(Date['now']()-_0x12887f)/_0x55138b;
_0x12887f=Date['now']();
_0x148569+=_0x27f0a0*_0x29654a;
_0x148569=0x0>_0x27f0a0?Math['max'](_0x33e251,_0x148569):Math['min'](_0x33e251,_0x148569);
_0x148569=Math['round'](0x64*_0x148569)/0x64;
_0x1f272b['_webAudio']?_0x4ddaa8['_volume']=_0x148569:_0x1f272b['volume'](_0x148569,_0x4ddaa8['_id'],!0x0);
_0x320c19&&(_0x1f272b['_volume']=_0x148569);
if(_0x33e251<_0x44050d&&_0x148569<=_0x33e251||_0x33e251>_0x44050d&&_0x148569>=_0x33e251)clearInterval(_0x4ddaa8['_interval']),_0x4ddaa8['_interval']=null,_0x4ddaa8['_fadeTo']=null,_0x1f272b['volume'](_0x33e251,_0x4ddaa8['_id']),_0x1f272b['_emit']('fade',_0x4ddaa8['_id']);

},_0x208fff);

},'_stopFade':function(_0x377a56){
var _0x1e99b4=this['_soundById'](_0x377a56);
_0x1e99b4&&_0x1e99b4['_interval']&&(this['_webAudio']&&_0x1e99b4['_node']['gain']['cancelScheduledValues'](_0x49efb9['ctx']['currentTime']),clearInterval(_0x1e99b4['_interval']),_0x1e99b4['_interval']=null,this['volume'](_0x1e99b4['_fadeTo'],_0x377a56),_0x1e99b4['_fadeTo']=null,this['_emit']('fade',_0x377a56));
return this;

},'loop':function(){
var _0x2660f5=arguments,_0x5bf278,_0x6a4f4a;
if(0x0===_0x2660f5['length'])return this['_loop'];
if(0x1===_0x2660f5['length'])if('boolean'===typeof _0x2660f5[0x0])this['_loop']=_0x5bf278=_0x2660f5[0x0];
else return(_0x2660f5=this['_soundById'](parseInt(_0x2660f5[0x0],0xa)))?_0x2660f5['_loop']:!0x1;
else 0x2===_0x2660f5['length']&&(_0x5bf278=_0x2660f5[0x0],_0x6a4f4a=parseInt(_0x2660f5[0x1],0xa));
_0x6a4f4a=this['_getSoundIds'](_0x6a4f4a);
for(var _0x5458bd=0x0;
_0x5458bd<_0x6a4f4a['length'];
_0x5458bd++)if(_0x2660f5=this['_soundById'](_0x6a4f4a[_0x5458bd]))if(_0x2660f5['_loop']=_0x5bf278,this['_webAudio']&&_0x2660f5['_node']&&_0x2660f5['_node']['bufferSource']&&(_0x2660f5['_node']['bufferSource']['loop']=_0x5bf278))_0x2660f5['_node']['bufferSource']['loopStart']=_0x2660f5['_start']||0x0,_0x2660f5['_node']['bufferSource']['loopEnd']=_0x2660f5['_stop'];
return this;

},'rate':function(){
var _0x1a1f2d=this,_0x548e0b=arguments,_0x337d7f,_0x191848;
0x0===_0x548e0b['length']?_0x191848=_0x1a1f2d['_sounds'][0x0]['_id']:0x1===_0x548e0b['length']?0x0<=_0x1a1f2d['_getSoundIds']()['indexOf'](_0x548e0b[0x0])?_0x191848=parseInt(_0x548e0b[0x0],0xa):_0x337d7f=parseFloat(_0x548e0b[0x0]):0x2===_0x548e0b['length']&&(_0x337d7f=parseFloat(_0x548e0b[0x0]),_0x191848=parseInt(_0x548e0b[0x1],0xa));
var _0x2d0164;
if('number'===typeof _0x337d7f){
if('loaded'!==_0x1a1f2d['_state']||_0x1a1f2d['_playLock'])return _0x1a1f2d['_queue']['push']({
'event':'rate','action':function(){
_0x1a1f2d['rate']['apply'](_0x1a1f2d,_0x548e0b);

}
}),_0x1a1f2d;
'undefined'===typeof _0x191848&&(_0x1a1f2d['_rate']=_0x337d7f);
_0x191848=_0x1a1f2d['_getSoundIds'](_0x191848);
for(var _0x3a20a7=0x0;
_0x3a20a7<_0x191848['length'];
_0x3a20a7++)if(_0x2d0164=_0x1a1f2d['_soundById'](_0x191848[_0x3a20a7])){
_0x1a1f2d['playing'](_0x191848[_0x3a20a7])&&(_0x2d0164['_rateSeek']=_0x1a1f2d['seek'](_0x191848[_0x3a20a7]),_0x2d0164['_playStart']=_0x1a1f2d['_webAudio']?_0x49efb9['ctx']['currentTime']:_0x2d0164['_playStart']);
_0x2d0164['_rate']=_0x337d7f;
_0x1a1f2d['_webAudio']&&_0x2d0164['_node']&&_0x2d0164['_node']['bufferSource']?_0x2d0164['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x337d7f,_0x49efb9['ctx']['currentTime']):_0x2d0164['_node']&&(_0x2d0164['_node']['playbackRate']=_0x337d7f);
var _0x3256f6=_0x1a1f2d['seek'](_0x191848[_0x3a20a7]),_0x3256f6=0x3e8*((_0x1a1f2d['_sprite'][_0x2d0164['_sprite']][0x0]+_0x1a1f2d['_sprite'][_0x2d0164['_sprite']][0x1])/0x3e8-_0x3256f6)/Math['abs'](_0x2d0164['_rate']);
if(_0x1a1f2d['_endTimers'][_0x191848[_0x3a20a7]]||!_0x2d0164['_paused'])_0x1a1f2d['_clearTimer'](_0x191848[_0x3a20a7]),_0x1a1f2d['_endTimers'][_0x191848[_0x3a20a7]]=setTimeout(_0x1a1f2d['_ended']['bind'](_0x1a1f2d,_0x2d0164),_0x3256f6);
_0x1a1f2d['_emit']('rate',_0x2d0164['_id']);

}
}else return(_0x2d0164=_0x1a1f2d['_soundById'](_0x191848))?_0x2d0164['_rate']:_0x1a1f2d['_rate'];
return _0x1a1f2d;

},'seek':function(){
var _0x56df5f=this,_0xf428b8=arguments,_0x4b5ec4,_0x121a53;
0x0===_0xf428b8['length']?_0x121a53=_0x56df5f['_sounds'][0x0]['_id']:0x1===_0xf428b8['length']?0x0<=_0x56df5f['_getSoundIds']()['indexOf'](_0xf428b8[0x0])?_0x121a53=parseInt(_0xf428b8[0x0],0xa):_0x56df5f['_sounds']['length']&&(_0x121a53=_0x56df5f['_sounds'][0x0]['_id'],_0x4b5ec4=parseFloat(_0xf428b8[0x0])):0x2===_0xf428b8['length']&&(_0x4b5ec4=parseFloat(_0xf428b8[0x0]),_0x121a53=parseInt(_0xf428b8[0x1],0xa));
if('undefined'===typeof _0x121a53)return _0x56df5f;
if('loaded'!==_0x56df5f['_state']||_0x56df5f['_playLock'])return _0x56df5f['_queue']['push']({
'event':'seek','action':function(){
_0x56df5f['seek']['apply'](_0x56df5f,_0xf428b8);

}
}),_0x56df5f;
var _0x4accee=_0x56df5f['_soundById'](_0x121a53);
if(_0x4accee)if('number'===typeof _0x4b5ec4&&0x0<=_0x4b5ec4){
var _0x21aba4=_0x56df5f['playing'](_0x121a53);
_0x21aba4&&_0x56df5f['pause'](_0x121a53,!0x0);
_0x4accee['_seek']=_0x4b5ec4;
_0x4accee['_ended']=!0x1;
_0x56df5f['_clearTimer'](_0x121a53);
!_0x56df5f['_webAudio']&&_0x4accee['_node']&&!isNaN(_0x4accee['_node']['duration'])&&(_0x4accee['_node']['currentTime']=_0x4b5ec4);
var _0x5c2065=function(){
_0x56df5f['_emit']('seek',_0x121a53);
_0x21aba4&&_0x56df5f['play'](_0x121a53,!0x0);

};
if(_0x21aba4&&!_0x56df5f['_webAudio']){
var _0x36ee26=function(){
_0x56df5f['_playLock']?setTimeout(_0x36ee26,0x0):_0x5c2065();

};
setTimeout(_0x36ee26,0x0);

}else _0x5c2065();

}else return _0x56df5f['_webAudio']?(_0x4b5ec4=_0x56df5f['playing'](_0x121a53)?_0x49efb9['ctx']['currentTime']-_0x4accee['_playStart']:0x0,_0x4accee['_seek']+((_0x4accee['_rateSeek']?_0x4accee['_rateSeek']-_0x4accee['_seek']:0x0)+_0x4b5ec4*Math['abs'](_0x4accee['_rate']))):_0x4accee['_node']['currentTime'];
return _0x56df5f;

},'playing':function(_0x2c8bb0){
if('number'===typeof _0x2c8bb0)return(_0x2c8bb0=this['_soundById'](_0x2c8bb0))?!_0x2c8bb0['_paused']:!0x1;
for(_0x2c8bb0=0x0;
_0x2c8bb0<this['_sounds']['length'];
_0x2c8bb0++)if(!this['_sounds'][_0x2c8bb0]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x569846){
var _0x116163=this['_duration'];
(_0x569846=this['_soundById'](_0x569846))&&(_0x116163=this['_sprite'][_0x569846['_sprite']][0x1]/0x3e8);
return _0x116163;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x5ae938=this['_sounds'],_0x28f257=0x0;
_0x28f257<_0x5ae938['length'];
_0x28f257++)_0x5ae938[_0x28f257]['_paused']||this['stop'](_0x5ae938[_0x28f257]['_id']),this['_webAudio']||(this['_clearSound'](_0x5ae938[_0x28f257]['_node']),_0x5ae938[_0x28f257]['_node']['removeEventListener']('error',_0x5ae938[_0x28f257]['_errorFn'],!0x1),_0x5ae938[_0x28f257]['_node']['removeEventListener'](_0x49efb9['_canPlayEvent'],_0x5ae938[_0x28f257]['_loadFn'],!0x1),_0x49efb9['_releaseHtml5Audio'](_0x5ae938[_0x28f257]['_node'])),delete _0x5ae938[_0x28f257]['_node'],this['_clearTimer'](_0x5ae938[_0x28f257]['_id']);
_0x28f257=_0x49efb9['_howls']['indexOf'](this);
0x0<=_0x28f257&&_0x49efb9['_howls']['splice'](_0x28f257,0x1);
_0x5ae938=!0x0;
for(_0x28f257=0x0;
_0x28f257<_0x49efb9['_howls']['length'];
_0x28f257++)if(_0x49efb9['_howls'][_0x28f257]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x49efb9['_howls'][_0x28f257]['_src'])){
_0x5ae938=!0x1;
break;

}_0x6dba76&&_0x5ae938&&delete _0x6dba76[this['_src']];
_0x49efb9['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x36ba38,_0x36fe66,_0x1bba61,_0x36c36c){
_0x36ba38=this['_on'+_0x36ba38];
'function'===typeof _0x36fe66&&_0x36ba38['push'](_0x36c36c?{
'id':_0x1bba61,'fn':_0x36fe66,'once':_0x36c36c
}:{
'id':_0x1bba61,'fn':_0x36fe66
});
return this;

},'off':function(_0x2be4fd,_0x4dfe4f,_0x21b140){
var _0x4f48e3=this['_on'+_0x2be4fd],_0x152564=0x0;
'number'===typeof _0x4dfe4f&&(_0x21b140=_0x4dfe4f,_0x4dfe4f=null);
if(_0x4dfe4f||_0x21b140)for(_0x152564=0x0;
_0x152564<_0x4f48e3['length'];
_0x152564++){
if(_0x2be4fd=_0x21b140===_0x4f48e3[_0x152564]['id'],_0x4dfe4f===_0x4f48e3[_0x152564]['fn']&&_0x2be4fd||!_0x4dfe4f&&_0x2be4fd){
_0x4f48e3['splice'](_0x152564,0x1);
break;

}
}else if(_0x2be4fd)this['_on'+_0x2be4fd]=[];
else{
_0x4dfe4f=Object['keys'](this);
for(_0x152564=0x0;
_0x152564<_0x4dfe4f['length'];
_0x152564++)0x0===_0x4dfe4f[_0x152564]['indexOf']('_on')&&Array['isArray'](this[_0x4dfe4f[_0x152564]])&&(this[_0x4dfe4f[_0x152564]]=[]);

}return this;

},'once':function(_0x466c14,_0x2f9bf1,_0x258f5c){
this['on'](_0x466c14,_0x2f9bf1,_0x258f5c,0x1);
return this;

},'_emit':function(_0x61b55b,_0x10e154,_0x355b2e){
for(var _0x2615cd=this['_on'+_0x61b55b],_0x1e4667=_0x2615cd['length']-0x1;
0x0<=_0x1e4667;
_0x1e4667--)if(!_0x2615cd[_0x1e4667]['id']||_0x2615cd[_0x1e4667]['id']===_0x10e154||'load'===_0x61b55b)setTimeout(function(_0x65020f){
_0x65020f['call'](this,_0x10e154,_0x355b2e);

}['bind'](this,_0x2615cd[_0x1e4667]['fn']),0x0),_0x2615cd[_0x1e4667]['once']&&this['off'](_0x61b55b,_0x2615cd[_0x1e4667]['fn'],_0x2615cd[_0x1e4667]['id']);
this['_loadQueue'](_0x61b55b);
return this;

},'_loadQueue':function(_0x5d6980){
if(0x0<this['_queue']['length']){
var _0x5423b3=this['_queue'][0x0];
_0x5423b3['event']===_0x5d6980&&(this['_queue']['shift'](),this['_loadQueue']());
_0x5d6980||_0x5423b3['action']();

}return this;

},'_ended':function(_0x4b3412){
var _0x3e1f24=_0x4b3412['_sprite'];
if(!this['_webAudio']&&_0x4b3412['_node']&&!_0x4b3412['_node']['paused']&&!_0x4b3412['_node']['ended']&&_0x4b3412['_node']['currentTime']<_0x4b3412['_stop'])return setTimeout(this['_ended']['bind'](this,_0x4b3412),0x64),this;
_0x3e1f24=!(!_0x4b3412['_loop']&&!this['_sprite'][_0x3e1f24][0x2]);
this['_emit']('end',_0x4b3412['_id']);
!this['_webAudio']&&_0x3e1f24&&this['stop'](_0x4b3412['_id'],!0x0)['play'](_0x4b3412['_id']);
if(this['_webAudio']&&_0x3e1f24){
this['_emit']('play',_0x4b3412['_id']);
_0x4b3412['_seek']=_0x4b3412['_start']||0x0;
_0x4b3412['_rateSeek']=0x0;
_0x4b3412['_playStart']=_0x49efb9['ctx']['currentTime'];
var _0x259ba6=0x3e8*(_0x4b3412['_stop']-_0x4b3412['_start'])/Math['abs'](_0x4b3412['_rate']);
this['_endTimers'][_0x4b3412['_id']]=setTimeout(this['_ended']['bind'](this,_0x4b3412),_0x259ba6);

}this['_webAudio']&&!_0x3e1f24&&(_0x4b3412['_paused']=!0x0,_0x4b3412['_ended']=!0x0,_0x4b3412['_seek']=_0x4b3412['_start']||0x0,_0x4b3412['_rateSeek']=0x0,this['_clearTimer'](_0x4b3412['_id']),this['_cleanBuffer'](_0x4b3412['_node']),_0x49efb9['_autoSuspend']());
!this['_webAudio']&&!_0x3e1f24&&this['stop'](_0x4b3412['_id'],!0x0);
return this;

},'_clearTimer':function(_0x564abe){
if(this['_endTimers'][_0x564abe]){
if('function'!==typeof this['_endTimers'][_0x564abe])clearTimeout(this['_endTimers'][_0x564abe]);
else{
var _0x380b51=this['_soundById'](_0x564abe);
_0x380b51&&_0x380b51['_node']&&_0x380b51['_node']['removeEventListener']('ended',this['_endTimers'][_0x564abe],!0x1);

}delete this['_endTimers'][_0x564abe];

}return this;

},'_soundById':function(_0x405e4c){
for(var _0x4a635f=0x0;
_0x4a635f<this['_sounds']['length'];
_0x4a635f++)if(_0x405e4c===this['_sounds'][_0x4a635f]['_id'])return this['_sounds'][_0x4a635f];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2433d6=0x0;
_0x2433d6<this['_sounds']['length'];
_0x2433d6++)if(this['_sounds'][_0x2433d6]['_ended'])return this['_sounds'][_0x2433d6]['reset']();
return new _0x207e5e(this);

},'_drain':function(){
var _0x5004b4=this['_pool'],_0x2ef7b8=0x0,_0xafb1b0=0x0;
if(!(this['_sounds']['length']<_0x5004b4)){
for(_0xafb1b0=0x0;
_0xafb1b0<this['_sounds']['length'];
_0xafb1b0++)this['_sounds'][_0xafb1b0]['_ended']&&_0x2ef7b8++;
for(_0xafb1b0=this['_sounds']['length']-0x1;
0x0<=_0xafb1b0&&!(_0x2ef7b8<=_0x5004b4);
_0xafb1b0--)this['_sounds'][_0xafb1b0]['_ended']&&(this['_webAudio']&&this['_sounds'][_0xafb1b0]['_node']&&this['_sounds'][_0xafb1b0]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0xafb1b0,0x1),_0x2ef7b8--);

}
},'_getSoundIds':function(_0x1a9365){
if('undefined'===typeof _0x1a9365){
_0x1a9365=[];
for(var _0x340726=0x0;
_0x340726<this['_sounds']['length'];
_0x340726++)_0x1a9365['push'](this['_sounds'][_0x340726]['_id']);
return _0x1a9365;

}return[_0x1a9365];

},'_refreshBuffer':function(_0x534101){
_0x534101['_node']['bufferSource']=_0x49efb9['ctx']['createBufferSource']();
_0x534101['_node']['bufferSource']['buffer']=_0x6dba76[this['_src']];
_0x534101['_panner']?_0x534101['_node']['bufferSource']['connect'](_0x534101['_panner']):_0x534101['_node']['bufferSource']['connect'](_0x534101['_node']);
if(_0x534101['_node']['bufferSource']['loop']=_0x534101['_loop'])_0x534101['_node']['bufferSource']['loopStart']=_0x534101['_start']||0x0,_0x534101['_node']['bufferSource']['loopEnd']=_0x534101['_stop']||0x0;
_0x534101['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x534101['_rate'],_0x49efb9['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x50c857){
var _0x24cb28=_0x49efb9['_navigator']&&0x0<=_0x49efb9['_navigator']['vendor']['indexOf']('Apple');
if(_0x49efb9['_scratchBuffer']&&_0x50c857['bufferSource']&&(_0x50c857['bufferSource']['onended']=null,_0x50c857['bufferSource']['disconnect'](0x0),_0x24cb28))try{
_0x50c857['bufferSource']['buffer']=_0x49efb9['_scratchBuffer'];

}catch(_0xd41cc7){

}_0x50c857['bufferSource']=null;
return this;

},'_clearSound':function(_0x5452c1){
/MSIE |Trident\//['test'](_0x49efb9['_navigator']&&_0x49efb9['_navigator']['userAgent'])||(_0x5452c1['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x207e5e=function(_0x2ff13a){
this['_parent']=_0x2ff13a;
this['init']();

};
_0x207e5e['prototype']={
'init':function(){
var _0x16cbb3=this['_parent'];
this['_muted']=_0x16cbb3['_muted'];
this['_loop']=_0x16cbb3['_loop'];
this['_volume']=_0x16cbb3['_volume'];
this['_rate']=_0x16cbb3['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x49efb9['_counter'];
_0x16cbb3['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x4f9a14=this['_parent'],_0x4f1b30=_0x49efb9['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x4f9a14['_webAudio']?(this['_node']='undefined'===typeof _0x49efb9['ctx']['createGain']?_0x49efb9['ctx']['createGainNode']():_0x49efb9['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x4f1b30,_0x49efb9['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x49efb9['masterGain'])):_0x49efb9['noAudio']||(this['_node']=_0x49efb9['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x49efb9['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x4f9a14['_src'],this['_node']['preload']=!0x0===_0x4f9a14['_preload']?'auto':_0x4f9a14['_preload'],this['_node']['volume']=_0x4f1b30*_0x49efb9['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x5f4b02=this['_parent'];
this['_muted']=_0x5f4b02['_muted'];
this['_loop']=_0x5f4b02['_loop'];
this['_volume']=_0x5f4b02['_volume'];
this['_rate']=_0x5f4b02['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x49efb9['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x34741f=this['_parent'];
_0x34741f['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x34741f['_sprite'])['length']&&(_0x34741f['_sprite']={
'__default':[0x0,0x3e8*_0x34741f['_duration']]
});
'loaded'!==_0x34741f['_state']&&(_0x34741f['_state']='loaded',_0x34741f['_emit']('load'),_0x34741f['_loadQueue']());
this['_node']['removeEventListener'](_0x49efb9['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x6dba76={

},_0xa66eac=function(_0x766225,_0x268afb){
var _0x1073be=function(){
_0x268afb['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x5bd578=function(_0x41cfe5){
_0x41cfe5&&0x0<_0x268afb['_sounds']['length']?(_0x6dba76[_0x268afb['_src']]=_0x41cfe5,_0x156c9d(_0x268afb,_0x41cfe5)):_0x1073be();

};
'undefined'!==typeof Promise&&0x1===_0x49efb9['ctx']['decodeAudioData']['length']?_0x49efb9['ctx']['decodeAudioData'](_0x766225)['then'](_0x5bd578)['catch'](_0x1073be):_0x49efb9['ctx']['decodeAudioData'](_0x766225,_0x5bd578,_0x1073be);

},_0x156c9d=function(_0x2ad087,_0x44b8d0){
_0x44b8d0&&!_0x2ad087['_duration']&&(_0x2ad087['_duration']=_0x44b8d0['duration']);
0x0===Object['keys'](_0x2ad087['_sprite'])['length']&&(_0x2ad087['_sprite']={
'__default':[0x0,0x3e8*_0x2ad087['_duration']]
});
'loaded'!==_0x2ad087['_state']&&(_0x2ad087['_state']='loaded',_0x2ad087['_emit']('load'),_0x2ad087['_loadQueue']());

},_0x51321c=function(){
if(_0x49efb9['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x49efb9['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x49efb9['ctx']=new webkitAudioContext():_0x49efb9['usingWebAudio']=!0x1;

}catch(_0x4e8c85){
_0x49efb9['usingWebAudio']=!0x1;

}_0x49efb9['ctx']||(_0x49efb9['usingWebAudio']=!0x1);
var _0x4042d1=/iP(hone|od|ad)/['test'](_0x49efb9['_navigator']&&_0x49efb9['_navigator']['platform']),_0x52f6b4=_0x49efb9['_navigator']&&_0x49efb9['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x52f6b4=_0x52f6b4?parseInt(_0x52f6b4[0x1],0xa):null;
_0x4042d1&&_0x52f6b4&&0x9>_0x52f6b4&&(_0x4042d1=/safari/['test'](_0x49efb9['_navigator']&&_0x49efb9['_navigator']['userAgent']['toLowerCase']()),_0x49efb9['_navigator']&&!_0x4042d1&&(_0x49efb9['usingWebAudio']=!0x1));
_0x49efb9['usingWebAudio']&&(_0x49efb9['masterGain']='undefined'===typeof _0x49efb9['ctx']['createGain']?_0x49efb9['ctx']['createGainNode']():_0x49efb9['ctx']['createGain'](),_0x49efb9['masterGain']['gain']['setValueAtTime'](_0x49efb9['_muted']?0x0:_0x49efb9['_volume'],_0x49efb9['ctx']['currentTime']),_0x49efb9['masterGain']['connect'](_0x49efb9['ctx']['destination']));
_0x49efb9['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x49efb9,'Howl':_0x1cdbcf
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x49efb9,exports['Howl']=_0x1cdbcf);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x491dec,global['Howler']=_0x49efb9,global['Howl']=_0x1cdbcf,global['Sound']=_0x207e5e):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x491dec,window['Howler']=_0x49efb9,window['Howl']=_0x1cdbcf,window['Sound']=_0x207e5e);

}());
(function(){
var _0x3ce7cd=function(){
var _0x41c3ee=!![];
return function(_0x4a65aa,_0x1a5ca5){
var _0x47293c=_0x41c3ee?function(){
if(_0x1a5ca5){
var _0x3efac9=_0x1a5ca5['apply'](_0x4a65aa,arguments);
_0x1a5ca5=null;
return _0x3efac9;

}
}:function(){

};
_0x41c3ee=![];
return _0x47293c;

};

}();
var _0x475459=_0x3ce7cd(this,function(){
var _0x3372a6=function(){

};
var _0x5e3755=function(){
var _0x3262a2;
try{
_0x3262a2=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x3a0009){
_0x3262a2=window;

}return _0x3262a2;

};
var _0x2c50f2=_0x5e3755();
if(!_0x2c50f2['console']){
_0x2c50f2['console']=function(_0x99b01){
var _0xfbc850={

};
_0xfbc850['log']=_0x99b01;
_0xfbc850['warn']=_0x99b01;
_0xfbc850['debug']=_0x99b01;
_0xfbc850['info']=_0x99b01;
_0xfbc850['error']=_0x99b01;
_0xfbc850['exception']=_0x99b01;
_0xfbc850['table']=_0x99b01;
_0xfbc850['trace']=_0x99b01;
return _0xfbc850;

}(_0x3372a6);

}else{
_0x2c50f2['console']['log']=_0x3372a6;
_0x2c50f2['console']['warn']=_0x3372a6;
_0x2c50f2['console']['debug']=_0x3372a6;
_0x2c50f2['console']['info']=_0x3372a6;
_0x2c50f2['console']['error']=_0x3372a6;
_0x2c50f2['console']['exception']=_0x3372a6;
_0x2c50f2['console']['table']=_0x3372a6;
_0x2c50f2['console']['trace']=_0x3372a6;

}
});
_0x475459();
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x4dde62){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x20cb7a=this['_howls']['length']-0x1;
0x0<=_0x20cb7a;
_0x20cb7a--)this['_howls'][_0x20cb7a]['stereo'](_0x4dde62);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x61bedc,_0x2a06bb,_0x55a07f){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x2a06bb='number'!==typeof _0x2a06bb?this['_pos'][0x1]:_0x2a06bb;
_0x55a07f='number'!==typeof _0x55a07f?this['_pos'][0x2]:_0x55a07f;
if('number'===typeof _0x61bedc)this['_pos']=[_0x61bedc,_0x2a06bb,_0x55a07f],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x14840a,_0x3f51a3,_0x16e7ca,_0x2b73d2,_0x4f296a,_0x330b42){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x493e8c=this['_orientation'];
_0x3f51a3='number'!==typeof _0x3f51a3?_0x493e8c[0x1]:_0x3f51a3;
_0x16e7ca='number'!==typeof _0x16e7ca?_0x493e8c[0x2]:_0x16e7ca;
_0x2b73d2='number'!==typeof _0x2b73d2?_0x493e8c[0x3]:_0x2b73d2;
_0x4f296a='number'!==typeof _0x4f296a?_0x493e8c[0x4]:_0x4f296a;
_0x330b42='number'!==typeof _0x330b42?_0x493e8c[0x5]:_0x330b42;
if('number'===typeof _0x14840a)this['_orientation']=[_0x14840a,_0x3f51a3,_0x16e7ca,_0x2b73d2,_0x4f296a,_0x330b42],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x14840a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x3f51a3,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x16e7ca,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x2b73d2,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4f296a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x330b42,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x14840a,_0x3f51a3,_0x16e7ca,_0x2b73d2,_0x4f296a,_0x330b42);
else return _0x493e8c;
return this;

};
var _0x421eba=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x5f2b1e){
this['_orientation']=_0x5f2b1e['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x5f2b1e['stereo']||null;
this['_pos']=_0x5f2b1e['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5f2b1e['coneInnerAngle']?_0x5f2b1e['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x5f2b1e['coneOuterAngle']?_0x5f2b1e['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x5f2b1e['coneOuterGain']?_0x5f2b1e['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x5f2b1e['distanceModel']?_0x5f2b1e['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x5f2b1e['maxDistance']?_0x5f2b1e['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x5f2b1e['panningModel']?_0x5f2b1e['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x5f2b1e['refDistance']?_0x5f2b1e['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x5f2b1e['rolloffFactor']?_0x5f2b1e['rolloffFactor']:0x1
};
this['_onstereo']=_0x5f2b1e['onstereo']?[{
'fn':_0x5f2b1e['onstereo']
}]:[];
this['_onpos']=_0x5f2b1e['onpos']?[{
'fn':_0x5f2b1e['onpos']
}]:[];
this['_onorientation']=_0x5f2b1e['onorientation']?[{
'fn':_0x5f2b1e['onorientation']
}]:[];
return _0x421eba['call'](this,_0x5f2b1e);

};
Howl['prototype']['stereo']=function(_0xedee06,_0x58460b){
var _0x451990=this;
if(!_0x451990['_webAudio'])return _0x451990;
if('loaded'!==_0x451990['_state'])return _0x451990['_queue']['push']({
'event':'stereo','action':function(){
_0x451990['stereo'](_0xedee06,_0x58460b);

}
}),_0x451990;
var _0x2ff44b='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x58460b)if('number'===typeof _0xedee06)_0x451990['_stereo']=_0xedee06,_0x451990['_pos']=[_0xedee06,0x0,0x0];
else return _0x451990['_stereo'];
for(var _0x10cb1d=_0x451990['_getSoundIds'](_0x58460b),_0x45564d=0x0;
_0x45564d<_0x10cb1d['length'];
_0x45564d++){
var _0x4ec028=_0x451990['_soundById'](_0x10cb1d[_0x45564d]);
if(_0x4ec028)if('number'===typeof _0xedee06)_0x4ec028['_stereo']=_0xedee06,_0x4ec028['_pos']=[_0xedee06,0x0,0x0],_0x4ec028['_node']&&(_0x4ec028['_pannerAttr']['panningModel']='equalpower',(!_0x4ec028['_panner']||!_0x4ec028['_panner']['pan'])&&_0x4d08b5(_0x4ec028,_0x2ff44b),'spatial'===_0x2ff44b?'undefined'!==typeof _0x4ec028['_panner']['positionX']?(_0x4ec028['_panner']['positionX']['setValueAtTime'](_0xedee06,Howler['ctx']['currentTime']),_0x4ec028['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x4ec028['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x4ec028['_panner']['setPosition'](_0xedee06,0x0,0x0):_0x4ec028['_panner']['pan']['setValueAtTime'](_0xedee06,Howler['ctx']['currentTime'])),_0x451990['_emit']('stereo',_0x4ec028['_id']);
else return _0x4ec028['_stereo'];

}return _0x451990;

};
Howl['prototype']['pos']=function(_0x1ea03f,_0x588796,_0x331374,_0x1e69e0){
var _0xb864eb=this;
if(!_0xb864eb['_webAudio'])return _0xb864eb;
if('loaded'!==_0xb864eb['_state'])return _0xb864eb['_queue']['push']({
'event':'pos','action':function(){
_0xb864eb['pos'](_0x1ea03f,_0x588796,_0x331374,_0x1e69e0);

}
}),_0xb864eb;
_0x588796='number'!==typeof _0x588796?0x0:_0x588796;
_0x331374='number'!==typeof _0x331374?-0.5:_0x331374;
if('undefined'===typeof _0x1e69e0)if('number'===typeof _0x1ea03f)_0xb864eb['_pos']=[_0x1ea03f,_0x588796,_0x331374];
else return _0xb864eb['_pos'];
for(var _0x5ebdcc=_0xb864eb['_getSoundIds'](_0x1e69e0),_0x310572=0x0;
_0x310572<_0x5ebdcc['length'];
_0x310572++){
var _0x59f783=_0xb864eb['_soundById'](_0x5ebdcc[_0x310572]);
if(_0x59f783)if('number'===typeof _0x1ea03f)_0x59f783['_pos']=[_0x1ea03f,_0x588796,_0x331374],_0x59f783['_node']&&((!_0x59f783['_panner']||_0x59f783['_panner']['pan'])&&_0x4d08b5(_0x59f783,'spatial'),'undefined'!==typeof _0x59f783['_panner']['positionX']?(_0x59f783['_panner']['positionX']['setValueAtTime'](_0x1ea03f,Howler['ctx']['currentTime']),_0x59f783['_panner']['positionY']['setValueAtTime'](_0x588796,Howler['ctx']['currentTime']),_0x59f783['_panner']['positionZ']['setValueAtTime'](_0x331374,Howler['ctx']['currentTime'])):_0x59f783['_panner']['setPosition'](_0x1ea03f,_0x588796,_0x331374)),_0xb864eb['_emit']('pos',_0x59f783['_id']);
else return _0x59f783['_pos'];

}return _0xb864eb;

};
Howl['prototype']['orientation']=function(_0x596724,_0x1a4fd6,_0x1d42d6,_0x4b1eca){
var _0x1ea2b3=this;
if(!_0x1ea2b3['_webAudio'])return _0x1ea2b3;
if('loaded'!==_0x1ea2b3['_state'])return _0x1ea2b3['_queue']['push']({
'event':'orientation','action':function(){
_0x1ea2b3['orientation'](_0x596724,_0x1a4fd6,_0x1d42d6,_0x4b1eca);

}
}),_0x1ea2b3;
_0x1a4fd6='number'!==typeof _0x1a4fd6?_0x1ea2b3['_orientation'][0x1]:_0x1a4fd6;
_0x1d42d6='number'!==typeof _0x1d42d6?_0x1ea2b3['_orientation'][0x2]:_0x1d42d6;
if('undefined'===typeof _0x4b1eca)if('number'===typeof _0x596724)_0x1ea2b3['_orientation']=[_0x596724,_0x1a4fd6,_0x1d42d6];
else return _0x1ea2b3['_orientation'];
for(var _0x37a1bb=_0x1ea2b3['_getSoundIds'](_0x4b1eca),_0x830bc6=0x0;
_0x830bc6<_0x37a1bb['length'];
_0x830bc6++){
var _0x138202=_0x1ea2b3['_soundById'](_0x37a1bb[_0x830bc6]);
if(_0x138202)if('number'===typeof _0x596724)_0x138202['_orientation']=[_0x596724,_0x1a4fd6,_0x1d42d6],_0x138202['_node']&&(_0x138202['_panner']||(_0x138202['_pos']||(_0x138202['_pos']=_0x1ea2b3['_pos']||[0x0,0x0,-0.5]),_0x4d08b5(_0x138202,'spatial')),'undefined'!==typeof _0x138202['_panner']['orientationX']?(_0x138202['_panner']['orientationX']['setValueAtTime'](_0x596724,Howler['ctx']['currentTime']),_0x138202['_panner']['orientationY']['setValueAtTime'](_0x1a4fd6,Howler['ctx']['currentTime']),_0x138202['_panner']['orientationZ']['setValueAtTime'](_0x1d42d6,Howler['ctx']['currentTime'])):_0x138202['_panner']['setOrientation'](_0x596724,_0x1a4fd6,_0x1d42d6)),_0x1ea2b3['_emit']('orientation',_0x138202['_id']);
else return _0x138202['_orientation'];

}return _0x1ea2b3;

};
Howl['prototype']['pannerAttr']=function(){
var _0xd829=arguments,_0x12ffd9,_0x329781;
if(!this['_webAudio'])return this;
if(0x0===_0xd829['length'])return this['_pannerAttr'];
if(0x1===_0xd829['length'])if('object'===typeof _0xd829[0x0])_0x12ffd9=_0xd829[0x0],'undefined'===typeof _0x329781&&(_0x12ffd9['pannerAttr']||(_0x12ffd9['pannerAttr']={
'coneInnerAngle':_0x12ffd9['coneInnerAngle'],'coneOuterAngle':_0x12ffd9['coneOuterAngle'],'coneOuterGain':_0x12ffd9['coneOuterGain'],'distanceModel':_0x12ffd9['distanceModel'],'maxDistance':_0x12ffd9['maxDistance'],'refDistance':_0x12ffd9['refDistance'],'rolloffFactor':_0x12ffd9['rolloffFactor'],'panningModel':_0x12ffd9['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x12ffd9['pannerAttr']['coneInnerAngle']?_0x12ffd9['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x12ffd9['pannerAttr']['coneOuterAngle']?_0x12ffd9['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x12ffd9['pannerAttr']['coneOuterGain']?_0x12ffd9['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x12ffd9['pannerAttr']['distanceModel']?_0x12ffd9['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x12ffd9['pannerAttr']['maxDistance']?_0x12ffd9['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x12ffd9['pannerAttr']['refDistance']?_0x12ffd9['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x12ffd9['pannerAttr']['rolloffFactor']?_0x12ffd9['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x12ffd9['pannerAttr']['panningModel']?_0x12ffd9['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0xd829=this['_soundById'](parseInt(_0xd829[0x0],0xa)))?_0xd829['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0xd829['length']&&(_0x12ffd9=_0xd829[0x0],_0x329781=parseInt(_0xd829[0x1],0xa));
_0x329781=this['_getSoundIds'](_0x329781);
for(var _0x1b5013=0x0;
_0x1b5013<_0x329781['length'];
_0x1b5013++)if(_0xd829=this['_soundById'](_0x329781[_0x1b5013])){
var _0x4166b6=_0xd829['_pannerAttr'],_0x4166b6={
'coneInnerAngle':'undefined'!==typeof _0x12ffd9['coneInnerAngle']?_0x12ffd9['coneInnerAngle']:_0x4166b6['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x12ffd9['coneOuterAngle']?_0x12ffd9['coneOuterAngle']:_0x4166b6['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x12ffd9['coneOuterGain']?_0x12ffd9['coneOuterGain']:_0x4166b6['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x12ffd9['distanceModel']?_0x12ffd9['distanceModel']:_0x4166b6['distanceModel'],'maxDistance':'undefined'!==typeof _0x12ffd9['maxDistance']?_0x12ffd9['maxDistance']:_0x4166b6['maxDistance'],'refDistance':'undefined'!==typeof _0x12ffd9['refDistance']?_0x12ffd9['refDistance']:_0x4166b6['refDistance'],'rolloffFactor':'undefined'!==typeof _0x12ffd9['rolloffFactor']?_0x12ffd9['rolloffFactor']:_0x4166b6['rolloffFactor'],'panningModel':'undefined'!==typeof _0x12ffd9['panningModel']?_0x12ffd9['panningModel']:_0x4166b6['panningModel']
},_0x5f397b=_0xd829['_panner'];
_0x5f397b?(_0x5f397b['coneInnerAngle']=_0x4166b6['coneInnerAngle'],_0x5f397b['coneOuterAngle']=_0x4166b6['coneOuterAngle'],_0x5f397b['coneOuterGain']=_0x4166b6['coneOuterGain'],_0x5f397b['distanceModel']=_0x4166b6['distanceModel'],_0x5f397b['maxDistance']=_0x4166b6['maxDistance'],_0x5f397b['refDistance']=_0x4166b6['refDistance'],_0x5f397b['rolloffFactor']=_0x4166b6['rolloffFactor'],_0x5f397b['panningModel']=_0x4166b6['panningModel']):(_0xd829['_pos']||(_0xd829['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x4d08b5(_0xd829,'spatial'));

}return this;

};
var _0x2385ee=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x54c993=this['_parent'];
this['_orientation']=_0x54c993['_orientation'];
this['_stereo']=_0x54c993['_stereo'];
this['_pos']=_0x54c993['_pos'];
this['_pannerAttr']=_0x54c993['_pannerAttr'];
_0x2385ee['call'](this);
this['_stereo']?_0x54c993['stereo'](this['_stereo']):this['_pos']&&_0x54c993['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x52d671=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x3137e2=this['_parent'];
this['_orientation']=_0x3137e2['_orientation'];
this['_stereo']=_0x3137e2['_stereo'];
this['_pos']=_0x3137e2['_pos'];
this['_pannerAttr']=_0x3137e2['_pannerAttr'];
this['_stereo']?_0x3137e2['stereo'](this['_stereo']):this['_pos']?_0x3137e2['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x3137e2['_refreshBuffer'](this));
return _0x52d671['call'](this);

};
var _0x4d08b5=function(_0x26744e,_0x252820){
'spatial'===(_0x252820||'spatial')?(_0x26744e['_panner']=Howler['ctx']['createPanner'](),_0x26744e['_panner']['coneInnerAngle']=_0x26744e['_pannerAttr']['coneInnerAngle'],_0x26744e['_panner']['coneOuterAngle']=_0x26744e['_pannerAttr']['coneOuterAngle'],_0x26744e['_panner']['coneOuterGain']=_0x26744e['_pannerAttr']['coneOuterGain'],_0x26744e['_panner']['distanceModel']=_0x26744e['_pannerAttr']['distanceModel'],_0x26744e['_panner']['maxDistance']=_0x26744e['_pannerAttr']['maxDistance'],_0x26744e['_panner']['refDistance']=_0x26744e['_pannerAttr']['refDistance'],_0x26744e['_panner']['rolloffFactor']=_0x26744e['_pannerAttr']['rolloffFactor'],_0x26744e['_panner']['panningModel']=_0x26744e['_pannerAttr']['panningModel'],'undefined'!==typeof _0x26744e['_panner']['positionX']?(_0x26744e['_panner']['positionX']['setValueAtTime'](_0x26744e['_pos'][0x0],Howler['ctx']['currentTime']),_0x26744e['_panner']['positionY']['setValueAtTime'](_0x26744e['_pos'][0x1],Howler['ctx']['currentTime']),_0x26744e['_panner']['positionZ']['setValueAtTime'](_0x26744e['_pos'][0x2],Howler['ctx']['currentTime'])):_0x26744e['_panner']['setPosition'](_0x26744e['_pos'][0x0],_0x26744e['_pos'][0x1],_0x26744e['_pos'][0x2]),'undefined'!==typeof _0x26744e['_panner']['orientationX']?(_0x26744e['_panner']['orientationX']['setValueAtTime'](_0x26744e['_orientation'][0x0],Howler['ctx']['currentTime']),_0x26744e['_panner']['orientationY']['setValueAtTime'](_0x26744e['_orientation'][0x1],Howler['ctx']['currentTime']),_0x26744e['_panner']['orientationZ']['setValueAtTime'](_0x26744e['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x26744e['_panner']['setOrientation'](_0x26744e['_orientation'][0x0],_0x26744e['_orientation'][0x1],_0x26744e['_orientation'][0x2])):(_0x26744e['_panner']=Howler['ctx']['createStereoPanner'](),_0x26744e['_panner']['pan']['setValueAtTime'](_0x26744e['_stereo'],Howler['ctx']['currentTime']));
_0x26744e['_panner']['connect'](_0x26744e['_node']);
_0x26744e['_paused']||_0x26744e['_parent']['pause'](_0x26744e['_id'],!0x0)['play'](_0x26744e['_id'],!0x0);

};

}());
!function(_0xec57a0,_0x3de542){
'object'==typeof exports&&'undefined'!=typeof module?_0x3de542():'function'==typeof define&&define['amd']?define(_0x3de542):_0x3de542();

}(0x0,function(){
function _0x354bd5(_0xd2c0cb){
var _0x33019c=this['constructor'];
return this['then'](function(_0x1c4d58){
return _0x33019c['resolve'](_0xd2c0cb())['then'](function(){
return _0x1c4d58;

});

},function(_0x373515){
return _0x33019c['resolve'](_0xd2c0cb())['then'](function(){
return _0x33019c['reject'](_0x373515);

});

});

}function _0x6fe0c5(){

}function _0x203b4a(_0x1f7239){
if(!(this instanceof _0x203b4a))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x1f7239)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x1916c8(_0x1f7239,this);

}function _0x2d437d(_0x16a615,_0x3a6ad6){
for(;
0x3===_0x16a615['_state'];
)_0x16a615=_0x16a615['_value'];
0x0!==_0x16a615['_state']?(_0x16a615['_handled']=!0x0,_0x203b4a['_immediateFn'](function(){
var _0x556451=0x1===_0x16a615['_state']?_0x3a6ad6['onFulfilled']:_0x3a6ad6['onRejected'];
if(null!==_0x556451){
var _0x485662;
try{
_0x485662=_0x556451(_0x16a615['_value']);

}catch(_0x5cfbd6){
return void _0x2aac64(_0x3a6ad6['promise'],_0x5cfbd6);

}_0x151f9f(_0x3a6ad6['promise'],_0x485662);

}else(0x1===_0x16a615['_state']?_0x151f9f:_0x2aac64)(_0x3a6ad6['promise'],_0x16a615['_value']);

})):_0x16a615['_deferreds']['push'](_0x3a6ad6);

}function _0x151f9f(_0x5e10d0,_0x429467){
try{
if(_0x429467===_0x5e10d0)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x429467&&('object'==typeof _0x429467||'function'==typeof _0x429467)){
var _0x4666c8=_0x429467['then'];
if(_0x429467 instanceof _0x203b4a)return _0x5e10d0['_state']=0x3,_0x5e10d0['_value']=_0x429467,void _0x49293d(_0x5e10d0);
if('function'==typeof _0x4666c8)return void _0x1916c8(function(){
_0x4666c8['apply'](_0x429467,arguments);

},_0x5e10d0);

}_0x5e10d0['_state']=0x1;
_0x5e10d0['_value']=_0x429467;
_0x49293d(_0x5e10d0);

}catch(_0x226709){
_0x2aac64(_0x5e10d0,_0x226709);

}
}function _0x2aac64(_0x3e4e0c,_0x56704c){
_0x3e4e0c['_state']=0x2;
_0x3e4e0c['_value']=_0x56704c;
_0x49293d(_0x3e4e0c);

}function _0x49293d(_0x333119){
0x2===_0x333119['_state']&&0x0===_0x333119['_deferreds']['length']&&_0x203b4a['_immediateFn'](function(){
_0x333119['_handled']||_0x203b4a['_unhandledRejectionFn'](_0x333119['_value']);

});
for(var _0x30cf5d=0x0,_0x2a33db=_0x333119['_deferreds']['length'];
_0x2a33db>_0x30cf5d;
_0x30cf5d++)_0x2d437d(_0x333119,_0x333119['_deferreds'][_0x30cf5d]);
_0x333119['_deferreds']=null;

}function _0x1916c8(_0xdae05b,_0x296683){
var _0x3cfa6b=!0x1;
try{
_0xdae05b(function(_0x5760df){
_0x3cfa6b||(_0x3cfa6b=!0x0,_0x151f9f(_0x296683,_0x5760df));

},function(_0x5bddcb){
_0x3cfa6b||(_0x3cfa6b=!0x0,_0x2aac64(_0x296683,_0x5bddcb));

});

}catch(_0x87e8b7){
_0x3cfa6b||(_0x3cfa6b=!0x0,_0x2aac64(_0x296683,_0x87e8b7));

}
}var _0x51c1fb=setTimeout;
_0x203b4a['prototype']['catch']=function(_0x42a3f8){
return this['then'](null,_0x42a3f8);

};
_0x203b4a['prototype']['then']=function(_0x430098,_0x341e51){
var _0x598d0f=new this['constructor'](_0x6fe0c5);
return _0x2d437d(this,new function(_0x4a09c0,_0x1d223f,_0x40bf2c){
this['onFulfilled']='function'==typeof _0x4a09c0?_0x4a09c0:null;
this['onRejected']='function'==typeof _0x1d223f?_0x1d223f:null;
this['promise']=_0x40bf2c;

}(_0x430098,_0x341e51,_0x598d0f)),_0x598d0f;

};
_0x203b4a['prototype']['finally']=_0x354bd5;
_0x203b4a['all']=function(_0x53e589){
return new _0x203b4a(function(_0x47ce06,_0x4950b2){
function _0x513b44(_0x4a4e28,_0x3cadd4){
try{
if(_0x3cadd4&&('object'==typeof _0x3cadd4||'function'==typeof _0x3cadd4)){
var _0x449b50=_0x3cadd4['then'];
if('function'==typeof _0x449b50)return void _0x449b50['call'](_0x3cadd4,function(_0x592eca){
_0x513b44(_0x4a4e28,_0x592eca);

},_0x4950b2);

}_0x1de51f[_0x4a4e28]=_0x3cadd4;
0x0==--_0x44912c&&_0x47ce06(_0x1de51f);

}catch(_0x1e8be0){
_0x4950b2(_0x1e8be0);

}
}if(!_0x53e589||'undefined'==typeof _0x53e589['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x1de51f=Array['prototype']['slice']['call'](_0x53e589);
if(0x0===_0x1de51f['length'])return _0x47ce06([]);
for(var _0x44912c=_0x1de51f['length'],_0x56d72b=0x0;
_0x1de51f['length']>_0x56d72b;
_0x56d72b++)_0x513b44(_0x56d72b,_0x1de51f[_0x56d72b]);

});

};
_0x203b4a['resolve']=function(_0x47eaa1){
return _0x47eaa1&&'object'==typeof _0x47eaa1&&_0x47eaa1['constructor']===_0x203b4a?_0x47eaa1:new _0x203b4a(function(_0x44262a){
_0x44262a(_0x47eaa1);

});

};
_0x203b4a['reject']=function(_0x175b2a){
return new _0x203b4a(function(_0x3ebfbc,_0x3ab334){
_0x3ab334(_0x175b2a);

});

};
_0x203b4a['race']=function(_0x3d87b8){
return new _0x203b4a(function(_0x163980,_0x7da5aa){
for(var _0x36cac0=0x0,_0x4c7bd8=_0x3d87b8['length'];
_0x4c7bd8>_0x36cac0;
_0x36cac0++)_0x3d87b8[_0x36cac0]['then'](_0x163980,_0x7da5aa);

});

};
_0x203b4a['_immediateFn']='function'==typeof setImmediate&&function(_0x3bb8ac){
setImmediate(_0x3bb8ac);

}||function(_0x107da5){
_0x51c1fb(_0x107da5,0x0);

};
_0x203b4a['_unhandledRejectionFn']=function(_0x743ec){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x743ec);

};
var _0x3e38f2=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x3e38f2?_0x3e38f2['Promise']['prototype']['finally']||(_0x3e38f2['Promise']['prototype']['finally']=_0x354bd5):_0x3e38f2['Promise']=_0x203b4a;

});
(function(){
function _0x347184(_0x119a55,_0x4efaff){
document['addEventListener']?_0x119a55['addEventListener']('scroll',_0x4efaff,!0x1):_0x119a55['attachEvent']('scroll',_0x4efaff);

}function _0x56719a(_0x3d1a82){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x3d1a82));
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

}function _0x204b49(_0x1c13cb,_0x5e3405){
_0x1c13cb['a']['style']['cssText']='max-width:none;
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
font:'+_0x5e3405+';
';

}function _0x4eb357(_0x1782c9){
var _0x3cd186=_0x1782c9['a']['offsetWidth'],_0x5c4a8e=_0x3cd186+0x64;
_0x1782c9['f']['style']['width']=_0x5c4a8e+'px';
_0x1782c9['c']['scrollLeft']=_0x5c4a8e;
_0x1782c9['b']['scrollLeft']=_0x1782c9['b']['scrollWidth']+0x64;
return _0x1782c9['g']!==_0x3cd186?(_0x1782c9['g']=_0x3cd186,!0x0):!0x1;

}function _0x5469e8(_0x1bbef6,_0x3b0ef5){
function _0x335c64(){
var _0x2eadf5=_0x46be8f;
_0x4eb357(_0x2eadf5)&&_0x2eadf5['a']['parentNode']&&_0x3b0ef5(_0x2eadf5['g']);

}var _0x46be8f=_0x1bbef6;
_0x347184(_0x1bbef6['b'],_0x335c64);
_0x347184(_0x1bbef6['c'],_0x335c64);
_0x4eb357(_0x1bbef6);

}function _0x42daa4(_0x463574,_0x5a5fdf){
var _0x3abd68=_0x5a5fdf||{

};
this['family']=_0x463574;
this['style']=_0x3abd68['style']||'normal';
this['weight']=_0x3abd68['weight']||'normal';
this['stretch']=_0x3abd68['stretch']||'normal';

}function _0x505206(){
null===_0x24bf30&&(_0x24bf30=!!document['fonts']);
return _0x24bf30;

}function _0x56a8c1(){
if(null===_0x3392e3){
var _0x36ed9d=document['createElement']('div');
try{
_0x36ed9d['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x846e81){

}_0x3392e3=''!==_0x36ed9d['style']['font'];

}return _0x3392e3;

}function _0x39be40(_0x17d734,_0x7c066f){
return[_0x17d734['style'],_0x17d734['weight'],_0x56a8c1()?_0x17d734['stretch']:'','100px',_0x7c066f]['join']('\x20');

}var _0x27ef5a=null,_0x38bc01=null,_0x3392e3=null,_0x24bf30=null;
_0x42daa4['prototype']['load']=function(_0xbe5487,_0x4e39d7){
var _0x25b916=this,_0x156b3e=_0xbe5487||'BESbswy',_0x3a9db3=0x0,_0x142408=_0x4e39d7||0xbb8,_0x129d97=new Date()['getTime']();
return new Promise(function(_0x5dfd3b,_0x5319c5){
var _0xc17689;
if(_0xc17689=_0x505206())null===_0x38bc01&&(_0x505206()&&/Apple/['test'](window['navigator']['vendor'])?(_0xc17689=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x38bc01=!!_0xc17689&&0x25b>parseInt(_0xc17689[0x1],0xa)):_0x38bc01=!0x1),_0xc17689=!_0x38bc01;
if(_0xc17689){
_0xc17689=new Promise(function(_0xf803ae,_0x56cf15){
function _0x28c808(){
new Date()['getTime']()-_0x129d97>=_0x142408?_0x56cf15(Error(''+_0x142408+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x39be40(_0x25b916,'\x22'+_0x25b916['family']+'\x22'),_0x156b3e)['then'](function(_0x22a397){
0x1<=_0x22a397['length']?_0xf803ae():setTimeout(_0x28c808,0x19);

},_0x56cf15);

}_0x28c808();

});
var _0x18e76f=new Promise(function(_0x2501a7,_0x42056f){
_0x3a9db3=setTimeout(function(){
_0x42056f(Error(''+_0x142408+'ms\x20timeout\x20exceeded'));

},_0x142408);

});
Promise['race']([_0x18e76f,_0xc17689])['then'](function(){
clearTimeout(_0x3a9db3);
_0x5dfd3b(_0x25b916);

},_0x5319c5);

}else{
var _0x806fe4=function(){
function _0x432791(){
var _0x2f01e2;
if(_0x2f01e2=-0x1!=_0x3036a6&&-0x1!=_0x542be7||-0x1!=_0x3036a6&&-0x1!=_0x259d78||-0x1!=_0x542be7&&-0x1!=_0x259d78)(_0x2f01e2=_0x3036a6!=_0x542be7&&_0x3036a6!=_0x259d78&&_0x542be7!=_0x259d78)||(null===_0x27ef5a&&(_0x2f01e2=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x27ef5a=!!_0x2f01e2&&(0x218>parseInt(_0x2f01e2[0x1],0xa)||0x218===parseInt(_0x2f01e2[0x1],0xa)&&0xb>=parseInt(_0x2f01e2[0x2],0xa))),_0x2f01e2=_0x27ef5a&&(_0x3036a6==_0x40adfc&&_0x542be7==_0x40adfc&&_0x259d78==_0x40adfc||_0x3036a6==_0x130e68&&_0x542be7==_0x130e68&&_0x259d78==_0x130e68||_0x3036a6==_0xe4a56d&&_0x542be7==_0xe4a56d&&_0x259d78==_0xe4a56d)),_0x2f01e2=!_0x2f01e2;
_0x2f01e2&&(_0x597839['parentNode']&&_0x597839['parentNode']['removeChild'](_0x597839),clearTimeout(_0x3a9db3),_0x5dfd3b(_0x25b916));

}function _0x3b06e4(){
if(new Date()['getTime']()-_0x129d97>=_0x142408)_0x597839['parentNode']&&_0x597839['parentNode']['removeChild'](_0x597839),_0x5319c5(Error(''+_0x142408+'ms\x20timeout\x20exceeded'));
else{
var _0xe10e12=document['hidden'];
if(!0x0===_0xe10e12||void 0x0===_0xe10e12)_0x3036a6=_0x146e42['a']['offsetWidth'],_0x542be7=_0x2e108e['a']['offsetWidth'],_0x259d78=_0x4859c2['a']['offsetWidth'],_0x432791();
_0x3a9db3=setTimeout(_0x3b06e4,0x32);

}
}var _0x146e42=new _0x56719a(_0x156b3e),_0x2e108e=new _0x56719a(_0x156b3e),_0x4859c2=new _0x56719a(_0x156b3e),_0x3036a6=-0x1,_0x542be7=-0x1,_0x259d78=-0x1,_0x40adfc=-0x1,_0x130e68=-0x1,_0xe4a56d=-0x1,_0x597839=document['createElement']('div');
_0x597839['dir']='ltr';
_0x204b49(_0x146e42,_0x39be40(_0x25b916,'sans-serif'));
_0x204b49(_0x2e108e,_0x39be40(_0x25b916,'serif'));
_0x204b49(_0x4859c2,_0x39be40(_0x25b916,'monospace'));
_0x597839['appendChild'](_0x146e42['a']);
_0x597839['appendChild'](_0x2e108e['a']);
_0x597839['appendChild'](_0x4859c2['a']);
document['body']['appendChild'](_0x597839);
_0x40adfc=_0x146e42['a']['offsetWidth'];
_0x130e68=_0x2e108e['a']['offsetWidth'];
_0xe4a56d=_0x4859c2['a']['offsetWidth'];
_0x3b06e4();
_0x5469e8(_0x146e42,function(_0x2889cf){
_0x3036a6=_0x2889cf;
_0x432791();

});
_0x204b49(_0x146e42,_0x39be40(_0x25b916,'\x22'+_0x25b916['family']+'\x22,sans-serif'));
_0x5469e8(_0x2e108e,function(_0xb5e731){
_0x542be7=_0xb5e731;
_0x432791();

});
_0x204b49(_0x2e108e,_0x39be40(_0x25b916,'\x22'+_0x25b916['family']+'\x22,serif'));
_0x5469e8(_0x4859c2,function(_0x43e6c1){
_0x259d78=_0x43e6c1;
_0x432791();

});
_0x204b49(_0x4859c2,_0x39be40(_0x25b916,'\x22'+_0x25b916['family']+'\x22,monospace'));

};
document['body']?_0x806fe4():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3188de(){
document['removeEventListener']('DOMContentLoaded',_0x3188de);
_0x806fe4();

}):document['attachEvent']('onreadystatechange',function _0x261599(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x261599),_0x806fe4();

});

}
});

};
'object'===typeof module?module['exports']=_0x42daa4:(window['FontFaceObserver']=_0x42daa4,window['FontFaceObserver']['prototype']['load']=_0x42daa4['prototype']['load']);

}());
(function(_0x23e262){
Number['prototype']['map']=function(_0x559b1c,_0x41d3bc,_0x11968e,_0x402e60){
return _0x11968e+(_0x402e60-_0x11968e)*((this-_0x559b1c)/(_0x41d3bc-_0x559b1c));

};
Number['prototype']['limit']=function(_0xf3fb11,_0x48b438){
return Math['min'](_0x48b438,Math['max'](_0xf3fb11,this));

};
Number['prototype']['round']=function(_0xd1bb72){
_0xd1bb72=Math['pow'](0xa,_0xd1bb72||0x0);
return Math['round'](this*_0xd1bb72)/_0xd1bb72;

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
Array['prototype']['erase']=function(_0x1a9e13){
for(var _0x44e90f=this['length'];
_0x44e90f--;
)this[_0x44e90f]===_0x1a9e13&&this['splice'](_0x44e90f,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x351de2){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x3e9769=Array['prototype']['slice']['call'](arguments,0x1),_0x3eec10=this,_0x44ce6e=function(){

},_0x1b0ef2=function(){
return _0x3eec10['apply'](this instanceof _0x44ce6e&&_0x351de2?this:_0x351de2,_0x3e9769['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x44ce6e['prototype']=this['prototype'];
_0x1b0ef2['prototype']=new _0x44ce6e();
return _0x1b0ef2;

};
_0x23e262['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x23e262,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x23e262['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x12aabd){
return'#'==_0x12aabd['charAt'](0x0)?document['getElementById'](_0x12aabd['substr'](0x1)):document['getElementsByTagName'](_0x12aabd);

},'$new':function(_0x21656d){
return document['createElement'](_0x21656d);

},'copy':function(_0x151b78){
if(!_0x151b78||'object'!=typeof _0x151b78||_0x151b78 instanceof HTMLElement||_0x151b78 instanceof ig['Class'])return _0x151b78;
if(_0x151b78 instanceof Array)for(var _0x224041=[],_0x4f1b5f=0x0,_0x17377e=_0x151b78['length'];
_0x4f1b5f<_0x17377e;
_0x4f1b5f++)_0x224041[_0x4f1b5f]=ig['copy'](_0x151b78[_0x4f1b5f]);
else for(_0x4f1b5f in(_0x224041={

},_0x151b78))_0x224041[_0x4f1b5f]=ig['copy'](_0x151b78[_0x4f1b5f]);
return _0x224041;

},'merge':function(_0xf06539,_0x7d867b){
for(var _0x2b610d in _0x7d867b){
var _0x2ec62f=_0x7d867b[_0x2b610d];
if('object'!=typeof _0x2ec62f||_0x2ec62f instanceof HTMLElement||_0x2ec62f instanceof ig['Class']||null===_0x2ec62f)_0xf06539[_0x2b610d]=_0x2ec62f;
else{
if(!_0xf06539[_0x2b610d]||'object'!=typeof _0xf06539[_0x2b610d])_0xf06539[_0x2b610d]=_0x2ec62f instanceof Array?[]:{

};
ig['merge'](_0xf06539[_0x2b610d],_0x2ec62f);

}
}return _0xf06539;

},'ksort':function(_0x19f1ae){
if(!_0x19f1ae||'object'!=typeof _0x19f1ae)return[];
var _0x20a714=[],_0x21325e=[],_0xe6cb65;
for(_0xe6cb65 in _0x19f1ae)_0x20a714['push'](_0xe6cb65);
_0x20a714['sort']();
for(_0xe6cb65=0x0;
_0xe6cb65<_0x20a714['length'];
_0xe6cb65++)_0x21325e['push'](_0x19f1ae[_0x20a714[_0xe6cb65]]);
return _0x21325e;

},'setVendorAttribute':function(_0x18dedc,_0x23702c,_0x3f74c2){
var _0x4be052=_0x23702c['charAt'](0x0)['toUpperCase']()+_0x23702c['substr'](0x1);
_0x18dedc[_0x23702c]='undefined'!==typeof _0x18dedc['imageSmoothingEnabled']?_0x18dedc['ms'+_0x4be052]=_0x18dedc['moz'+_0x4be052]=_0x18dedc['o'+_0x4be052]=_0x3f74c2:_0x18dedc['ms'+_0x4be052]=_0x18dedc['moz'+_0x4be052]=_0x18dedc['webkit'+_0x4be052]=_0x18dedc['o'+_0x4be052]=_0x3f74c2;

},'getVendorAttribute':function(_0x4f4300,_0x44b8c8){
var _0x1ba488=_0x44b8c8['charAt'](0x0)['toUpperCase']()+_0x44b8c8['substr'](0x1);
return'undefined'!==typeof _0x4f4300['imageSmoothingEnabled']?_0x4f4300[_0x44b8c8]||_0x4f4300['ms'+_0x1ba488]||_0x4f4300['moz'+_0x1ba488]||_0x4f4300['o'+_0x1ba488]:_0x4f4300[_0x44b8c8]||_0x4f4300['ms'+_0x1ba488]||_0x4f4300['moz'+_0x1ba488]||_0x4f4300['webkit'+_0x1ba488]||_0x4f4300['o'+_0x1ba488];

},'normalizeVendorAttribute':function(_0x2c3b46,_0x244745){
var _0x5ee2f2=ig['getVendorAttribute'](_0x2c3b46,_0x244745);
!_0x2c3b46[_0x244745]&&_0x5ee2f2&&(_0x2c3b46[_0x244745]=_0x5ee2f2);

},'getImagePixels':function(_0x214a23,_0x3e2e02,_0x2d6069,_0x56626b,_0x346aa){
var _0x4a8284=ig['$new']('canvas');
_0x4a8284['width']=_0x214a23['width'];
_0x4a8284['height']=_0x214a23['height'];
var _0x5bcc71=_0x4a8284['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x4a8284,_0x5bcc71);
var _0x3c99c3=ig['getVendorAttribute'](_0x5bcc71,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x5bcc71,'getImageDataHD');
var _0xb42499=_0x214a23['width']/_0x3c99c3,_0x1e9c86=_0x214a23['height']/_0x3c99c3;
_0x4a8284['width']=Math['ceil'](_0xb42499);
_0x4a8284['height']=Math['ceil'](_0x1e9c86);
_0x5bcc71['drawImage'](_0x214a23,0x0,0x0,_0xb42499,_0x1e9c86);
return 0x1===_0x3c99c3?_0x5bcc71['getImageData'](_0x3e2e02,_0x2d6069,_0x56626b,_0x346aa):_0x5bcc71['getImageDataHD'](_0x3e2e02,_0x2d6069,_0x56626b,_0x346aa);

},'module':function(_0xecae1f){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0xecae1f]&&ig['modules'][_0xecae1f]['body'])throw'Module\x20\x27'+_0xecae1f+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0xecae1f,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0xecae1f]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x57a790){
ig['_current']['body']=_0x57a790;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x2a7211){
ig['resources']['push'](_0x2a7211);

},'setNocache':function(_0x562f90){
ig['nocache']=_0x562f90?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x45fa82,_0x63770d){
ig['modules'][_0x45fa82]={
'name':_0x45fa82,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0xb59211=ig['prefix']+ig['lib']+_0x45fa82['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x2534dc=ig['$new']('script');
_0x2534dc['type']='text/javascript';
_0x2534dc['src']=_0xb59211;
_0x2534dc['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x2534dc['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x45fa82+'\x20at\x20'+_0xb59211+'\x20required\x20from\x20'+_0x63770d;

};
ig['$']('head')[0x0]['appendChild'](_0x2534dc);

},'_execModules':function(){
for(var _0x5549a8=!0x1,_0x2e8dfc=0x0;
_0x2e8dfc<ig['_loadQueue']['length'];
_0x2e8dfc++){
for(var _0x3d11ac=ig['_loadQueue'][_0x2e8dfc],_0x30d8d8=!0x0,_0x2bfa5e=0x0;
_0x2bfa5e<_0x3d11ac['requires']['length'];
_0x2bfa5e++){
var _0x5a7ff2=_0x3d11ac['requires'][_0x2bfa5e];
ig['modules'][_0x5a7ff2]?ig['modules'][_0x5a7ff2]['loaded']||(_0x30d8d8=!0x1):(_0x30d8d8=!0x1,ig['_loadScript'](_0x5a7ff2,_0x3d11ac['name']));

}_0x30d8d8&&_0x3d11ac['body']&&(ig['_loadQueue']['splice'](_0x2e8dfc,0x1),_0x3d11ac['loaded']=!0x0,_0x3d11ac['body'](),_0x5549a8=!0x0,_0x2e8dfc--);

}if(_0x5549a8)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x5549a8=[];
for(_0x2e8dfc=0x0;
_0x2e8dfc<ig['_loadQueue']['length'];
_0x2e8dfc++){
_0x30d8d8=[];
_0x5a7ff2=ig['_loadQueue'][_0x2e8dfc]['requires'];
for(_0x2bfa5e=0x0;
_0x2bfa5e<_0x5a7ff2['length'];
_0x2bfa5e++)_0x3d11ac=ig['modules'][_0x5a7ff2[_0x2bfa5e]],(!_0x3d11ac||!_0x3d11ac['loaded'])&&_0x30d8d8['push'](_0x5a7ff2[_0x2bfa5e]);
_0x5549a8['push'](ig['_loadQueue'][_0x2e8dfc]['name']+'\x20(requires:\x20'+_0x30d8d8['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x5549a8['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x23e262['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x23e262['innerWidth'],'height':_0x23e262['innerHeight']
};
ig['ua']['screen']={
'width':_0x23e262['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x23e262['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x23e262||_0x23e262['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x23e262['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x23e262,'requestAnimationFrame');
if(_0x23e262['requestAnimationFrame']){
var _0x397c6b=0x1,_0x2b8d99={

};
_0x23e262['ig']['setAnimation']=function(_0x32b474){
var _0xcca831=_0x397c6b++;
_0x2b8d99[_0xcca831]=!0x0;
var _0x24e40e=function(){
_0x2b8d99[_0xcca831]&&(_0x23e262['requestAnimationFrame'](_0x24e40e),_0x32b474());

};
_0x23e262['requestAnimationFrame'](_0x24e40e);
return _0xcca831;

};
_0x23e262['ig']['clearAnimation']=function(_0x2fed7c){
delete _0x2b8d99[_0x2fed7c];

};

}else _0x23e262['ig']['setAnimation']=function(_0x10461e){
return _0x23e262['setInterval'](_0x10461e,0x3e8/0x3c);

},_0x23e262['ig']['clearAnimation']=function(_0x457390){
_0x23e262['clearInterval'](_0x457390);

};
var _0x400d70=!0x1,_0x435c2f=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x14a4a2=0x0;
_0x23e262['ig']['Class']=function(){

};
var _0x26ecf7=function(_0x5d7dc1){
var _0x2d664a=this['prototype'],_0x425bbc={

},_0x257909;
for(_0x257909 in _0x5d7dc1)'function'==typeof _0x5d7dc1[_0x257909]&&'function'==typeof _0x2d664a[_0x257909]&&_0x435c2f['test'](_0x5d7dc1[_0x257909])?(_0x425bbc[_0x257909]=_0x2d664a[_0x257909],_0x2d664a[_0x257909]=function(_0x63de5c,_0x4ba364){
return function(){
var _0x4e6ea1=this['parent'];
this['parent']=_0x425bbc[_0x63de5c];
var _0x42cc54=_0x4ba364['apply'](this,arguments);
this['parent']=_0x4e6ea1;
return _0x42cc54;

};

}(_0x257909,_0x5d7dc1[_0x257909])):_0x2d664a[_0x257909]=_0x5d7dc1[_0x257909];

};
_0x23e262['ig']['Class']['extend']=function(_0x4df0e4){
function _0x3cc198(){
if(!_0x400d70){
if(this['staticInstantiate']){
var _0x383964=this['staticInstantiate']['apply'](this,arguments);
if(_0x383964)return _0x383964;

}for(var _0x3029b6 in this)'object'==typeof this[_0x3029b6]&&(this[_0x3029b6]=ig['copy'](this[_0x3029b6]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x3ec691=this['prototype'];
_0x400d70=!0x0;
var _0x49fd8c=new this();
_0x400d70=!0x1;
for(var _0x31474b in _0x4df0e4)_0x49fd8c[_0x31474b]='function'==typeof _0x4df0e4[_0x31474b]&&'function'==typeof _0x3ec691[_0x31474b]&&_0x435c2f['test'](_0x4df0e4[_0x31474b])?function(_0x534314,_0x21a1e5){
return function(){
var _0x3617ca=this['parent'];
this['parent']=_0x3ec691[_0x534314];
var _0x781a28=_0x21a1e5['apply'](this,arguments);
this['parent']=_0x3617ca;
return _0x781a28;

};

}(_0x31474b,_0x4df0e4[_0x31474b]):_0x4df0e4[_0x31474b];
_0x3cc198['prototype']=_0x49fd8c;
_0x3cc198['prototype']['constructor']=_0x3cc198;
_0x3cc198['extend']=_0x23e262['ig']['Class']['extend'];
_0x3cc198['inject']=_0x26ecf7;
_0x3cc198['classId']=_0x49fd8c['classId']=++_0x14a4a2;
return _0x3cc198;

};
_0x23e262['ImpactMixin']&&ig['merge'](ig,_0x23e262['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x527542){
return ig['Image']['cache'][_0x527542]||null;

},'init':function(_0x4f1b54){
this['path']=_0x4f1b54;
this['load']();

},'load':function(_0x406d30){
this['loaded']?_0x406d30&&_0x406d30(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x406d30||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x4d892e){
var _0x258188=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x2404ef=this['width']*_0x4d892e,_0x2874e4=this['height']*_0x4d892e,_0xaf2e72=ig['$new']('canvas');
_0xaf2e72['width']=_0x2404ef;
_0xaf2e72['height']=_0x2874e4;
for(var _0x21af22=_0xaf2e72['getContext']('2d'),_0x4faf5c=_0x21af22['getImageData'](0x0,0x0,_0x2404ef,_0x2874e4),_0x53b427=0x0;
_0x53b427<_0x2874e4;
_0x53b427++)for(var _0x33c2f7=0x0;
_0x33c2f7<_0x2404ef;
_0x33c2f7++){
var _0x1319a7=0x4*(Math['floor'](_0x53b427/_0x4d892e)*this['width']+Math['floor'](_0x33c2f7/_0x4d892e)),_0x3c28b7=0x4*(_0x53b427*_0x2404ef+_0x33c2f7);
_0x4faf5c['data'][_0x3c28b7]=_0x258188['data'][_0x1319a7];
_0x4faf5c['data'][_0x3c28b7+0x1]=_0x258188['data'][_0x1319a7+0x1];
_0x4faf5c['data'][_0x3c28b7+0x2]=_0x258188['data'][_0x1319a7+0x2];
_0x4faf5c['data'][_0x3c28b7+0x3]=_0x258188['data'][_0x1319a7+0x3];

}_0x21af22['putImageData'](_0x4faf5c,0x0,0x0);
this['data']=_0xaf2e72;

},'draw':function(_0x405016,_0x4ee0ae,_0x51bc52,_0x17aea2,_0x2e0ec1,_0x2e9a73){
if(this['loaded']){
var _0x583500=ig['system']['scale'];
_0x2e0ec1=(_0x2e0ec1?_0x2e0ec1:this['width'])*_0x583500;
_0x2e9a73=(_0x2e9a73?_0x2e9a73:this['height'])*_0x583500;
ig['system']['context']['drawImage'](this['data'],_0x51bc52?_0x51bc52*_0x583500:0x0,_0x17aea2?_0x17aea2*_0x583500:0x0,_0x2e0ec1,_0x2e9a73,ig['system']['getDrawPos'](_0x405016),ig['system']['getDrawPos'](_0x4ee0ae),_0x2e0ec1,_0x2e9a73);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x27b292,_0x1ef8c7,_0x521151,_0x38cd86,_0x3a43f3,_0x4cbb83,_0xdacc1c){
_0x3a43f3=_0x3a43f3?_0x3a43f3:_0x38cd86;
if(this['loaded']&&!(_0x38cd86>this['width']||_0x3a43f3>this['height'])){
var _0x533849=ig['system']['scale'],_0x3433c0=Math['floor'](_0x38cd86*_0x533849),_0x1b408d=Math['floor'](_0x3a43f3*_0x533849),_0x4a5a2c=_0x4cbb83?-0x1:0x1,_0x37b07f=_0xdacc1c?-0x1:0x1;
if(_0x4cbb83||_0xdacc1c)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x4a5a2c,_0x37b07f);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x521151*_0x38cd86)%this['width']*_0x533849,Math['floor'](_0x521151*_0x38cd86/this['width'])*_0x3a43f3*_0x533849,_0x3433c0,_0x1b408d,ig['system']['getDrawPos'](_0x27b292)*_0x4a5a2c-(_0x4cbb83?_0x3433c0:0x0),ig['system']['getDrawPos'](_0x1ef8c7)*_0x37b07f-(_0xdacc1c?_0x1b408d:0x0),_0x3433c0,_0x1b408d);
(_0x4cbb83||_0xdacc1c)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x16089c in ig['Image']['cache'])ig['Image']['cache'][_0x16089c]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x5a6872){
this['_loadMetrics'](this['data']);
this['parent'](_0x5a6872);

},'widthForString':function(_0x143d0a){
if(-0x1!==_0x143d0a['indexOf']('\x0a')){
_0x143d0a=_0x143d0a['split']('\x0a');
for(var _0x2485e7=0x0,_0x131c9a=0x0;
_0x131c9a<_0x143d0a['length'];
_0x131c9a++)_0x2485e7=Math['max'](_0x2485e7,this['_widthForLine'](_0x143d0a[_0x131c9a]));
return _0x2485e7;

}return this['_widthForLine'](_0x143d0a);

},'_widthForLine':function(_0x267f49){
for(var _0x36bbba=0x0,_0x1f6867=0x0;
_0x1f6867<_0x267f49['length'];
_0x1f6867++)_0x36bbba+=this['widthMap'][_0x267f49['charCodeAt'](_0x1f6867)-this['firstChar']]+this['letterSpacing'];
return _0x36bbba;

},'heightForString':function(_0x11b32a){
return _0x11b32a['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x5c2d23,_0xebd603,_0x52892f,_0x5851e0){
'string'!=typeof _0x5c2d23&&(_0x5c2d23=_0x5c2d23['toString']());
if(-0x1!==_0x5c2d23['indexOf']('\x0a')){
_0x5c2d23=_0x5c2d23['split']('\x0a');
for(var _0x240826=this['height']+this['lineSpacing'],_0x2acdcb=0x0;
_0x2acdcb<_0x5c2d23['length'];
_0x2acdcb++)this['draw'](_0x5c2d23[_0x2acdcb],_0xebd603,_0x52892f+_0x2acdcb*_0x240826,_0x5851e0);

}else{
if(_0x5851e0==ig['Font']['ALIGN']['RIGHT']||_0x5851e0==ig['Font']['ALIGN']['CENTER'])_0x2acdcb=this['_widthForLine'](_0x5c2d23),_0xebd603-=_0x5851e0==ig['Font']['ALIGN']['CENTER']?_0x2acdcb/0x2:_0x2acdcb;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x2acdcb=0x0;
_0x2acdcb<_0x5c2d23['length'];
_0x2acdcb++)_0x5851e0=_0x5c2d23['charCodeAt'](_0x2acdcb),_0xebd603+=this['_drawChar'](_0x5851e0-this['firstChar'],_0xebd603,_0x52892f);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x5c2d23['length'];

}
},'_drawChar':function(_0x5c00e2,_0x4abf4f,_0xe3807b){
if(!this['loaded']||0x0>_0x5c00e2||_0x5c00e2>=this['indices']['length'])return 0x0;
var _0x355d3a=ig['system']['scale'],_0x500f59=this['widthMap'][_0x5c00e2]*_0x355d3a,_0x550fa5=(this['height']-0x2)*_0x355d3a;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x5c00e2]*_0x355d3a,0x0,_0x500f59,_0x550fa5,ig['system']['getDrawPos'](_0x4abf4f),ig['system']['getDrawPos'](_0xe3807b),_0x500f59,_0x550fa5);
return this['widthMap'][_0x5c00e2]+this['letterSpacing'];

},'_loadMetrics':function(_0x33e848){
this['height']=_0x33e848['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x91c55e=ig['getImagePixels'](_0x33e848,0x0,_0x33e848['height']-0x1,_0x33e848['width'],0x1),_0x5828b8=0x0,_0x424b52=0x0,_0x589e1e=0x0;
_0x589e1e<_0x33e848['width'];
_0x589e1e++){
var _0x532a7a=0x4*_0x589e1e+0x3;
0x7f<_0x91c55e['data'][_0x532a7a]?_0x424b52++:0x80>_0x91c55e['data'][_0x532a7a]&&_0x424b52&&(this['widthMap']['push'](_0x424b52),this['indices']['push'](_0x589e1e-_0x424b52),_0x5828b8++,_0x424b52=0x0);

}this['widthMap']['push'](_0x424b52);
this['indices']['push'](_0x589e1e-_0x424b52);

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
for(var _0x4e858c=new Audio(),_0x3c9010=0x0;
_0x3c9010<ig['Sound']['use']['length'];
_0x3c9010++){
var _0xf9354b=ig['Sound']['use'][_0x3c9010];
if(_0x4e858c['canPlayType'](_0xf9354b['mime'])){
this['format']=_0xf9354b;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x10bb58,_0x4521bd,_0x2452ef){
var _0x38554d=ig['prefix']+_0x10bb58['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x10bb58]){
if(_0x4521bd&&this['clips'][_0x10bb58]['length']<ig['Sound']['channels'])for(_0x4521bd=this['clips'][_0x10bb58]['length'];
_0x4521bd<ig['Sound']['channels'];
_0x4521bd++){
var _0x4cd69d=new Audio(_0x38554d);
_0x4cd69d['load']();
this['clips'][_0x10bb58]['push'](_0x4cd69d);

}return this['clips'][_0x10bb58][0x0];

}var _0x29e2c0=new Audio(_0x38554d);
_0x2452ef&&(_0x29e2c0['addEventListener']('canplaythrough',function _0x3da99c(_0x43027f){
_0x29e2c0['removeEventListener']('canplaythrough',_0x3da99c,!0x1);
_0x2452ef(_0x10bb58,!0x0,_0x43027f);

},!0x1),_0x29e2c0['addEventListener']('error',function(_0x5090e1){
_0x2452ef(_0x10bb58,!0x1,_0x5090e1);

},!0x1));
_0x29e2c0['preload']='auto';
_0x29e2c0['load']();
this['clips'][_0x10bb58]=[_0x29e2c0];
if(_0x4521bd)for(_0x4521bd=0x1;
_0x4521bd<ig['Sound']['channels'];
_0x4521bd++)_0x4cd69d=new Audio(_0x38554d),_0x4cd69d['load'](),this['clips'][_0x10bb58]['push'](_0x4cd69d);
return _0x29e2c0;

},'get':function(_0x5c179b){
_0x5c179b=this['clips'][_0x5c179b];
for(var _0x2dfd6d=0x0,_0x43b22d;
_0x43b22d=_0x5c179b[_0x2dfd6d++];
)if(_0x43b22d['paused']||_0x43b22d['ended'])return _0x43b22d['ended']&&(_0x43b22d['currentTime']=0x0),_0x43b22d;
_0x5c179b[0x0]['pause']();
_0x5c179b[0x0]['currentTime']=0x0;
return _0x5c179b[0x0];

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

},'add':function(_0x3ca390,_0x34f32c){
if(ig['Sound']['enabled']){
var _0x5e0583=ig['soundManager']['load'](_0x3ca390 instanceof ig['Sound']?_0x3ca390['path']:_0x3ca390,!0x1);
_0x5e0583['loop']=this['_loop'];
_0x5e0583['volume']=this['_volume'];
_0x5e0583['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x5e0583);
_0x34f32c&&(this['namedTracks'][_0x34f32c]=_0x5e0583);
this['currentTrack']||(this['currentTrack']=_0x5e0583);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x5f1a10){
if(_0x5f1a10&&this['namedTracks'][_0x5f1a10])_0x5f1a10=this['namedTracks'][_0x5f1a10],_0x5f1a10!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x5f1a10);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x457448){
this['_loop']=_0x457448;
for(var _0x5d633a in this['tracks'])this['tracks'][_0x5d633a]['loop']=_0x457448;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x293335){
this['_volume']=_0x293335['limit'](0x0,0x1);
for(var _0xf0e580 in this['tracks'])this['tracks'][_0xf0e580]['volume']=this['_volume'];

},'fadeOut':function(_0x331c64){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x331c64),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x49af95=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x49af95?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x49af95;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x5a7c48,_0x23711b){
this['path']=_0x5a7c48;
this['multiChannel']=!0x1!==_0x23711b;
this['load']();

},'load':function(_0x372322){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x372322):ig['addResource'](this):_0x372322&&_0x372322(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x1716a1,_0x4173f9){
this['gameClass']=_0x1716a1;
this['resources']=_0x4173f9;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x1355c9=0x0;
_0x1355c9<this['resources']['length'];
_0x1355c9++)this['_unloaded']['push'](this['resources'][_0x1355c9]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x4a6d7f=0x0;
_0x4a6d7f<this['resources']['length'];
_0x4a6d7f++)this['loadResource'](this['resources'][_0x4a6d7f]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x53d821){
_0x53d821['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x509d3e,_0x3b3c5a){
if(_0x3b3c5a)this['_unloaded']['erase'](_0x509d3e);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x509d3e;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x1d995a){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x1d995a||0x0;

},'set':function(_0x273291){
this['target']=_0x273291||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x367018=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x367018;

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
var _0x321cad=Date['now']();
ig['Timer']['time']+=Math['min']((_0x321cad-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x321cad;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x12a1e1,_0x3ae954,_0x48e40c,_0x39738c,_0x4e1d0d){
this['fps']=_0x3ae954;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x12a1e1);
this['resize'](_0x48e40c,_0x39738c,_0x4e1d0d);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x266c45,_0x19e85e,_0x82b566){
this['width']=_0x266c45;
this['height']=_0x19e85e;
this['scale']=_0x82b566||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x5d7706){
this['running']?this['newGameClass']=_0x5d7706:this['setGameNow'](_0x5d7706);

},'setGameNow':function(_0x40030f){
ig['game']=new _0x40030f();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x10de0f){
if('function'==typeof _0x10de0f['run'])this['delegate']=_0x10de0f,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this));
this['running']=!0x0;

},'clear':function(_0x5c8714){
this['context']['fillStyle']=_0x5c8714;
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
'AUTHENTIC':function(_0x142718){
return Math['round'](_0x142718)*this['scale'];

},'SMOOTH':function(_0x32e01d){
return Math['round'](_0x32e01d*this['scale']);

},'SUBPIXEL':function(_0x36fc05){
return _0x36fc05*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x2f63ab,_0x447252){
ig['setVendorAttribute'](_0x447252,'imageSmoothingEnabled',!0x1);
_0x2f63ab['style']['imageRendering']='-moz-crisp-edges';
_0x2f63ab['style']['imageRendering']='-o-crisp-edges';
_0x2f63ab['style']['imageRendering']='-webkit-optimize-contrast';
_0x2f63ab['style']['imageRendering']='crisp-edges';
_0x2f63ab['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x28d027,_0x88558d){
ig['setVendorAttribute'](_0x88558d,'imageSmoothingEnabled',!0x0);
_0x28d027['style']['imageRendering']='';
_0x28d027['style']['msInterpolationMode']='';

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
var _0x53b6ca=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x53b6ca,!0x1);
ig['system']['canvas']['addEventListener']('mousewheel',_0x53b6ca,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x53b6ca,!0x1);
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

},'mousewheel':function(_0x5fa455){
var _0x319ff1=this['bindings'][0x0<(_0x5fa455['wheelDelta']?_0x5fa455['wheelDelta']:-0x1*_0x5fa455['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x319ff1&&(this['actions'][_0x319ff1]=!0x0,this['presses'][_0x319ff1]=!0x0,this['delayedKeyup'][_0x319ff1]=!0x0,_0x5fa455['stopPropagation'](),_0x5fa455['preventDefault']());

},'mousemove':function(_0x57dd76){
var _0x2059f8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2059f8=ig['system']['scale']*(_0x2059f8/ ig['system']['realWidth']),_0x29dca5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x29dca5=ig['system']['canvas']['getBoundingClientRect']());
_0x57dd76=_0x57dd76['touches']?_0x57dd76['touches'][0x0]:_0x57dd76;
this['mouse']['x']=(_0x57dd76['clientX']-_0x29dca5['left'])/_0x2059f8;
this['mouse']['y']=(_0x57dd76['clientY']-_0x29dca5['top'])/_0x2059f8;

},'contextmenu':function(_0x41cf34){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x41cf34['stopPropagation'](),_0x41cf34['preventDefault']());

},'keydown':function(_0x179c09){
var _0x449323=_0x179c09['target']['tagName'];
if(!('INPUT'==_0x449323||'TEXTAREA'==_0x449323))if(_0x449323='keydown'==_0x179c09['type']?_0x179c09['keyCode']:0x2==_0x179c09['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x179c09['type']||'mousedown'==_0x179c09['type'])&&this['mousemove'](_0x179c09),_0x449323=this['bindings'][_0x449323])this['actions'][_0x449323]=!0x0,this['locks'][_0x449323]||(this['presses'][_0x449323]=!0x0,this['locks'][_0x449323]=!0x0),_0x179c09['stopPropagation'](),_0x179c09['preventDefault']();

},'keyup':function(_0xaa6ed5){
var _0x235f1c=_0xaa6ed5['target']['tagName'];
if(!('INPUT'==_0x235f1c||'TEXTAREA'==_0x235f1c))if(_0x235f1c=this['bindings']['keyup'==_0xaa6ed5['type']?_0xaa6ed5['keyCode']:0x2==_0xaa6ed5['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x235f1c]=!0x0,_0xaa6ed5['stopPropagation'](),_0xaa6ed5['preventDefault']();

},'devicemotion':function(_0x536571){
this['accel']=_0x536571['accelerationIncludingGravity'];

},'bind':function(_0x41e430,_0x32067a){
0x0>_0x41e430?this['initMouse']():0x0<_0x41e430&&this['initKeyboard']();
this['bindings'][_0x41e430]=_0x32067a;

},'bindTouch':function(_0xd13bf7,_0x1c3927){
var _0x21dec0=ig['$'](_0xd13bf7),_0x6ff4df=this;
_0x21dec0['addEventListener']('touchstart',function(_0x4d6bf2){
_0x6ff4df['touchStart'](_0x4d6bf2,_0x1c3927);

},!0x1);
_0x21dec0['addEventListener']('touchend',function(_0x371db0){
_0x6ff4df['touchEnd'](_0x371db0,_0x1c3927);

},!0x1);
_0x21dec0['addEventListener']('MSPointerDown',function(_0xa8b4bd){
_0x6ff4df['touchStart'](_0xa8b4bd,_0x1c3927);

},!0x1);
_0x21dec0['addEventListener']('MSPointerUp',function(_0x4f0347){
_0x6ff4df['touchEnd'](_0x4f0347,_0x1c3927);

},!0x1);

},'unbind':function(_0x2b34c6){
this['delayedKeyup'][this['bindings'][_0x2b34c6]]=!0x0;
this['bindings'][_0x2b34c6]=null;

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

},'state':function(_0x30723c){
return this['actions'][_0x30723c];

},'pressed':function(_0x4aa3e7){
return this['presses'][_0x4aa3e7];

},'released':function(_0x2c56ab){
return!!this['delayedKeyup'][_0x2c56ab];

},'clearPressed':function(){
for(var _0x700295 in this['delayedKeyup'])this['actions'][_0x700295]=!0x1,this['locks'][_0x700295]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x59eb90,_0x10fd27){
this['actions'][_0x10fd27]=!0x0;
this['presses'][_0x10fd27]=!0x0;
_0x59eb90['stopPropagation']();
_0x59eb90['preventDefault']();
return!0x1;

},'touchEnd':function(_0x4ad747,_0x33ec6c){
this['delayedKeyup'][_0x33ec6c]=!0x0;
_0x4ad747['stopPropagation']();
_0x4ad747['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0xf492e1,_0x39d771,_0x424baa,_0x344af8,_0x5e9695,_0x2f7b21,_0x19c19d){
ig['system']=new ig['System'](_0xf492e1,_0x424baa,_0x344af8,_0x5e9695,_0x2f7b21||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['loader']=new(_0x19c19d||ig['Loader'])(_0x39d771,ig['resources']);
ig['loader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x3bf9bb,_0x1e24e9,_0x17d06e){
this['width']=_0x1e24e9;
this['height']=_0x17d06e;
this['image']=new ig['Image'](_0x3bf9bb);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x291c86,_0x5e79c3,_0x2b9340,_0x23c293){
this['sheet']=_0x291c86;
this['pivot']={
'x':_0x291c86['width']/0x2,'y':_0x291c86['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x5e79c3;
this['sequence']=_0x2b9340;
this['stop']=!!_0x23c293;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0xe9e9ba){
this['timer']['set'](this['frameTime']*-_0xe9e9ba-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x47e5af=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x47e5af/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x47e5af%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x55ee88,_0x4ada4a){
var _0x33440b=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x55ee88>ig['system']['width']||_0x4ada4a>ig['system']['height']||(0x0>_0x55ee88+_0x33440b||0x0>_0x4ada4a+_0x33440b)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x55ee88,_0x4ada4a,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x55ee88+this['pivot']['x']),ig['system']['getDrawPos'](_0x4ada4a+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x4bf9de,_0x3331ad,_0x301948){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x4bf9de;
this['pos']['y']=this['last']['y']=_0x3331ad;
ig['merge'](this,_0x301948);

},'reset':function(_0x16b7b7,_0x11700f,_0x285596){
var _0x1b1c2a=this['constructor']['prototype'];
this['pos']['x']=_0x16b7b7;
this['pos']['y']=_0x11700f;
this['last']['x']=_0x16b7b7;
this['last']['y']=_0x11700f;
this['vel']['x']=_0x1b1c2a['vel']['x'];
this['vel']['y']=_0x1b1c2a['vel']['y'];
this['accel']['x']=_0x1b1c2a['accel']['x'];
this['accel']['y']=_0x1b1c2a['accel']['y'];
this['health']=_0x1b1c2a['health'];
this['_killed']=_0x1b1c2a['_killed'];
this['standing']=_0x1b1c2a['standing'];
this['type']=_0x1b1c2a['type'];
this['checkAgainst']=_0x1b1c2a['checkAgainst'];
this['collides']=_0x1b1c2a['collides'];
ig['merge'](this,_0x285596);

},'addAnim':function(_0x16003c,_0x161744,_0xf8ea22,_0x354e46){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x16003c+'\x20to.';
_0x161744=new ig['Animation'](this['animSheet'],_0x161744,_0xf8ea22,_0x354e46);
this['anims'][_0x16003c]=_0x161744;
this['currentAnim']||(this['currentAnim']=_0x161744);
return _0x161744;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0xa2c5a7=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0xa2c5a7);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x4844fb,_0x1fa825,_0x25a6a9,_0x1fba0e){
return _0x1fa825?(_0x4844fb+_0x1fa825*ig['system']['tick'])['limit'](-_0x1fba0e,_0x1fba0e):_0x25a6a9?(_0x1fa825=_0x25a6a9*ig['system']['tick'],0x0<_0x4844fb-_0x1fa825?_0x4844fb-_0x1fa825:0x0>_0x4844fb+_0x1fa825?_0x4844fb+_0x1fa825:0x0):_0x4844fb['limit'](-_0x1fba0e,_0x1fba0e);

},'handleMovementTrace':function(_0x5876ae){
this['standing']=!0x1;
_0x5876ae['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x5876ae['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5876ae['collision']['slope']){
var _0x4944de=_0x5876ae['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4d76a2=this['vel']['x']*_0x4944de['nx']+this['vel']['y']*_0x4944de['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x4944de['nx']*_0x4d76a2)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x4944de['ny']*_0x4d76a2)*this['bounciness'];

}else _0x4d76a2=(this['vel']['x']*_0x4944de['x']+this['vel']['y']*_0x4944de['y'])/(_0x4944de['x']*_0x4944de['x']+_0x4944de['y']*_0x4944de['y']),this['vel']['x']=_0x4944de['x']*_0x4d76a2,this['vel']['y']=_0x4944de['y']*_0x4d76a2,_0x4944de=Math['atan2'](_0x4944de['x'],_0x4944de['y']),_0x4944de>this['slopeStanding']['min']&&_0x4944de<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x5876ae['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x28e36b){
this['health']-=_0x28e36b;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x1f0e91){
return!(this['pos']['x']>=_0x1f0e91['pos']['x']+_0x1f0e91['size']['x']||this['pos']['x']+this['size']['x']<=_0x1f0e91['pos']['x']||this['pos']['y']>=_0x1f0e91['pos']['y']+_0x1f0e91['size']['y']||this['pos']['y']+this['size']['y']<=_0x1f0e91['pos']['y']);

},'distanceTo':function(_0x490758){
var _0x33f3f5=this['pos']['x']+this['size']['x']/0x2-(_0x490758['pos']['x']+_0x490758['size']['x']/0x2);
_0x490758=this['pos']['y']+this['size']['y']/0x2-(_0x490758['pos']['y']+_0x490758['size']['y']/0x2);
return Math['sqrt'](_0x33f3f5*_0x33f3f5+_0x490758*_0x490758);

},'angleTo':function(_0x1dea42){
return Math['atan2'](_0x1dea42['pos']['y']+_0x1dea42['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x1dea42['pos']['x']+_0x1dea42['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0xa1966,_0x4109fd){
_0xa1966['checkAgainst']&_0x4109fd['type']&&_0xa1966['check'](_0x4109fd);
_0x4109fd['checkAgainst']&_0xa1966['type']&&_0x4109fd['check'](_0xa1966);
_0xa1966['collides']&&_0x4109fd['collides']&&_0xa1966['collides']+_0x4109fd['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0xa1966,_0x4109fd);

};
ig['Entity']['solveCollision']=function(_0x3096b1,_0x31b496){
var _0x3439b0=null;
if(_0x3096b1['collides']==ig['Entity']['COLLIDES']['LITE']||_0x31b496['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3439b0=_0x3096b1;
else if(_0x31b496['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3096b1['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3439b0=_0x31b496;
_0x3096b1['last']['x']+_0x3096b1['size']['x']>_0x31b496['last']['x']&&_0x3096b1['last']['x']<_0x31b496['last']['x']+_0x31b496['size']['x']?(_0x3096b1['last']['y']<_0x31b496['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3096b1,_0x31b496,_0x3439b0):ig['Entity']['seperateOnYAxis'](_0x31b496,_0x3096b1,_0x3439b0),_0x3096b1['collideWith'](_0x31b496,'y'),_0x31b496['collideWith'](_0x3096b1,'y')):_0x3096b1['last']['y']+_0x3096b1['size']['y']>_0x31b496['last']['y']&&_0x3096b1['last']['y']<_0x31b496['last']['y']+_0x31b496['size']['y']&&(_0x3096b1['last']['x']<_0x31b496['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3096b1,_0x31b496,_0x3439b0):ig['Entity']['seperateOnXAxis'](_0x31b496,_0x3096b1,_0x3439b0),_0x3096b1['collideWith'](_0x31b496,'x'),_0x31b496['collideWith'](_0x3096b1,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x149264,_0x1e00fe,_0x1b240d){
var _0x9f4eeb=_0x149264['pos']['x']+_0x149264['size']['x']-_0x1e00fe['pos']['x'];
_0x1b240d?(_0x1b240d['vel']['x']=-_0x1b240d['vel']['x']*_0x1b240d['bounciness']+(_0x149264===_0x1b240d?_0x1e00fe:_0x149264)['vel']['x'],_0x1e00fe=ig['game']['collisionMap']['trace'](_0x1b240d['pos']['x'],_0x1b240d['pos']['y'],_0x1b240d==_0x149264?-_0x9f4eeb:_0x9f4eeb,0x0,_0x1b240d['size']['x'],_0x1b240d['size']['y']),_0x1b240d['pos']['x']=_0x1e00fe['pos']['x']):(_0x1b240d=(_0x149264['vel']['x']-_0x1e00fe['vel']['x'])/0x2,_0x149264['vel']['x']=-_0x1b240d,_0x1e00fe['vel']['x']=_0x1b240d,_0x1b240d=ig['game']['collisionMap']['trace'](_0x149264['pos']['x'],_0x149264['pos']['y'],-_0x9f4eeb/0x2,0x0,_0x149264['size']['x'],_0x149264['size']['y']),_0x149264['pos']['x']=Math['floor'](_0x1b240d['pos']['x']),_0x149264=ig['game']['collisionMap']['trace'](_0x1e00fe['pos']['x'],_0x1e00fe['pos']['y'],_0x9f4eeb/0x2,0x0,_0x1e00fe['size']['x'],_0x1e00fe['size']['y']),_0x1e00fe['pos']['x']=Math['ceil'](_0x149264['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x508f42,_0x435458,_0x5e99db){
var _0x4057c9=_0x508f42['pos']['y']+_0x508f42['size']['y']-_0x435458['pos']['y'];
if(_0x5e99db){
_0x435458=_0x508f42===_0x5e99db?_0x435458:_0x508f42;
_0x5e99db['vel']['y']=-_0x5e99db['vel']['y']*_0x5e99db['bounciness']+_0x435458['vel']['y'];
var _0x4379c8=0x0;
_0x5e99db==_0x508f42&&Math['abs'](_0x5e99db['vel']['y']-_0x435458['vel']['y'])<_0x5e99db['minBounceVelocity']&&(_0x5e99db['standing']=!0x0,_0x4379c8=_0x435458['vel']['x']*ig['system']['tick']);
_0x508f42=ig['game']['collisionMap']['trace'](_0x5e99db['pos']['x'],_0x5e99db['pos']['y'],_0x4379c8,_0x5e99db==_0x508f42?-_0x4057c9:_0x4057c9,_0x5e99db['size']['x'],_0x5e99db['size']['y']);
_0x5e99db['pos']['y']=_0x508f42['pos']['y'];
_0x5e99db['pos']['x']=_0x508f42['pos']['x'];

}else ig['game']['gravity']&&(_0x435458['standing']||0x0<_0x508f42['vel']['y'])?(_0x5e99db=ig['game']['collisionMap']['trace'](_0x508f42['pos']['x'],_0x508f42['pos']['y'],0x0,-(_0x508f42['pos']['y']+_0x508f42['size']['y']-_0x435458['pos']['y']),_0x508f42['size']['x'],_0x508f42['size']['y']),_0x508f42['pos']['y']=_0x5e99db['pos']['y'],0x0<_0x508f42['bounciness']&&_0x508f42['vel']['y']>_0x508f42['minBounceVelocity']?_0x508f42['vel']['y']*=-_0x508f42['bounciness']:(_0x508f42['standing']=!0x0,_0x508f42['vel']['y']=0x0)):(_0x5e99db=(_0x508f42['vel']['y']-_0x435458['vel']['y'])/0x2,_0x508f42['vel']['y']=-_0x5e99db,_0x435458['vel']['y']=_0x5e99db,_0x4379c8=_0x435458['vel']['x']*ig['system']['tick'],_0x5e99db=ig['game']['collisionMap']['trace'](_0x508f42['pos']['x'],_0x508f42['pos']['y'],_0x4379c8,-_0x4057c9/0x2,_0x508f42['size']['x'],_0x508f42['size']['y']),_0x508f42['pos']['y']=_0x5e99db['pos']['y'],_0x508f42=ig['game']['collisionMap']['trace'](_0x435458['pos']['x'],_0x435458['pos']['y'],0x0,_0x4057c9/0x2,_0x435458['size']['x'],_0x435458['size']['y']),_0x435458['pos']['y']=_0x508f42['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x507681,_0x18af80){
this['tilesize']=_0x507681;
this['data']=_0x18af80;
this['height']=_0x18af80['length'];
this['width']=_0x18af80[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x3fc005,_0x573a0f){
var _0x16faac=Math['floor'](_0x3fc005/this['tilesize']),_0x3d47dc=Math['floor'](_0x573a0f/this['tilesize']);
return 0x0<=_0x16faac&&_0x16faac<this['width']&&0x0<=_0x3d47dc&&_0x3d47dc<this['height']?this['data'][_0x3d47dc][_0x16faac]:0x0;

},'setTile':function(_0x1c9b02,_0x45b89e,_0x4e3b71){
_0x1c9b02=Math['floor'](_0x1c9b02/this['tilesize']);
_0x45b89e=Math['floor'](_0x45b89e/this['tilesize']);
0x0<=_0x1c9b02&&_0x1c9b02<this['width']&&0x0<=_0x45b89e&&_0x45b89e<this['height']&&(this['data'][_0x45b89e][_0x1c9b02]=_0x4e3b71);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x50e7c3,_0x1d91be,_0x49daff){
this['parent'](_0x50e7c3,_0x1d91be);
this['tiledef']=_0x49daff||ig['CollisionMap']['defaultTileDef'];
for(var _0x21c3a0 in this['tiledef'])_0x21c3a0|0x0>this['lastSlope']&&(this['lastSlope']=_0x21c3a0|0x0);

},'trace':function(_0x1a302e,_0x1e62ef,_0x3127ea,_0x473d9a,_0x1fd293,_0x33cdf4){
var _0x1e0f9a={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1a302e,'y':_0x1e62ef
},'tile':{
'x':0x0,'y':0x0
}
},_0x597fc=Math['ceil'](Math['max'](Math['abs'](_0x3127ea),Math['abs'](_0x473d9a))/this['tilesize']);
if(0x1<_0x597fc)for(var _0x42df78=_0x3127ea/_0x597fc,_0x2b6b20=_0x473d9a/_0x597fc,_0x2dde88=0x0;
_0x2dde88<_0x597fc&&(_0x42df78||_0x2b6b20)&&!(this['_traceStep'](_0x1e0f9a,_0x1a302e,_0x1e62ef,_0x42df78,_0x2b6b20,_0x1fd293,_0x33cdf4,_0x3127ea,_0x473d9a,_0x2dde88),_0x1a302e=_0x1e0f9a['pos']['x'],_0x1e62ef=_0x1e0f9a['pos']['y'],_0x1e0f9a['collision']['x']&&(_0x3127ea=_0x42df78=0x0),_0x1e0f9a['collision']['y']&&(_0x473d9a=_0x2b6b20=0x0),_0x1e0f9a['collision']['slope']);
_0x2dde88++);
else this['_traceStep'](_0x1e0f9a,_0x1a302e,_0x1e62ef,_0x3127ea,_0x473d9a,_0x1fd293,_0x33cdf4,_0x3127ea,_0x473d9a,0x0);
return _0x1e0f9a;

},'_traceStep':function(_0x3bd792,_0x453c93,_0xb5683d,_0x1fb37e,_0x1278cf,_0x44edd2,_0x44707d,_0x255a6b,_0x20ac6d,_0x12ced5){
_0x3bd792['pos']['x']+=_0x1fb37e;
_0x3bd792['pos']['y']+=_0x1278cf;
var _0x1018c1=0x0;
if(_0x1fb37e){
var _0x41c6eb=0x0<_0x1fb37e?_0x44edd2:0x0,_0x154cee=0x0>_0x1fb37e?this['tilesize']:0x0,_0x1018c1=Math['max'](Math['floor'](_0xb5683d/this['tilesize']),0x0),_0x211151=Math['min'](Math['ceil']((_0xb5683d+_0x44707d)/this['tilesize']),this['height']);
_0x1fb37e=Math['floor']((_0x3bd792['pos']['x']+_0x41c6eb)/this['tilesize']);
var _0x574a9c=Math['floor']((_0x453c93+_0x41c6eb)/this['tilesize']);
if(0x0<_0x12ced5||_0x1fb37e==_0x574a9c||0x0>_0x574a9c||_0x574a9c>=this['width'])_0x574a9c=-0x1;
if(0x0<=_0x1fb37e&&_0x1fb37e<this['width'])for(var _0x552c4b=_0x1018c1;
_0x552c4b<_0x211151&&!(-0x1!=_0x574a9c&&(_0x1018c1=this['data'][_0x552c4b][_0x574a9c],0x1<_0x1018c1&&_0x1018c1<=this['lastSlope']&&this['_checkTileDef'](_0x3bd792,_0x1018c1,_0x453c93,_0xb5683d,_0x255a6b,_0x20ac6d,_0x44edd2,_0x44707d,_0x574a9c,_0x552c4b)));
_0x552c4b++)if(_0x1018c1=this['data'][_0x552c4b][_0x1fb37e],0x1==_0x1018c1||_0x1018c1>this['lastSlope']||0x1<_0x1018c1&&this['_checkTileDef'](_0x3bd792,_0x1018c1,_0x453c93,_0xb5683d,_0x255a6b,_0x20ac6d,_0x44edd2,_0x44707d,_0x1fb37e,_0x552c4b)){
if(0x1<_0x1018c1&&_0x1018c1<=this['lastSlope']&&_0x3bd792['collision']['slope'])break;
_0x3bd792['collision']['x']=!0x0;
_0x3bd792['tile']['x']=_0x1018c1;
_0x453c93=_0x3bd792['pos']['x']=_0x1fb37e*this['tilesize']-_0x41c6eb+_0x154cee;
_0x255a6b=0x0;
break;

}
}if(_0x1278cf){
_0x41c6eb=0x0<_0x1278cf?_0x44707d:0x0;
_0x1278cf=0x0>_0x1278cf?this['tilesize']:0x0;
_0x1018c1=Math['max'](Math['floor'](_0x3bd792['pos']['x']/this['tilesize']),0x0);
_0x154cee=Math['min'](Math['ceil']((_0x3bd792['pos']['x']+_0x44edd2)/this['tilesize']),this['width']);
_0x552c4b=Math['floor']((_0x3bd792['pos']['y']+_0x41c6eb)/this['tilesize']);
_0x211151=Math['floor']((_0xb5683d+_0x41c6eb)/this['tilesize']);
if(0x0<_0x12ced5||_0x552c4b==_0x211151||0x0>_0x211151||_0x211151>=this['height'])_0x211151=-0x1;
if(0x0<=_0x552c4b&&_0x552c4b<this['height'])for(_0x1fb37e=_0x1018c1;
_0x1fb37e<_0x154cee&&!(-0x1!=_0x211151&&(_0x1018c1=this['data'][_0x211151][_0x1fb37e],0x1<_0x1018c1&&_0x1018c1<=this['lastSlope']&&this['_checkTileDef'](_0x3bd792,_0x1018c1,_0x453c93,_0xb5683d,_0x255a6b,_0x20ac6d,_0x44edd2,_0x44707d,_0x1fb37e,_0x211151)));
_0x1fb37e++)if(_0x1018c1=this['data'][_0x552c4b][_0x1fb37e],0x1==_0x1018c1||_0x1018c1>this['lastSlope']||0x1<_0x1018c1&&this['_checkTileDef'](_0x3bd792,_0x1018c1,_0x453c93,_0xb5683d,_0x255a6b,_0x20ac6d,_0x44edd2,_0x44707d,_0x1fb37e,_0x552c4b)){
if(0x1<_0x1018c1&&_0x1018c1<=this['lastSlope']&&_0x3bd792['collision']['slope'])break;
_0x3bd792['collision']['y']=!0x0;
_0x3bd792['tile']['y']=_0x1018c1;
_0x3bd792['pos']['y']=_0x552c4b*this['tilesize']-_0x41c6eb+_0x1278cf;
break;

}
}
},'_checkTileDef':function(_0x2c4f01,_0x32042d,_0x5d7ee4,_0x43ad5e,_0x273ae7,_0x3a5c04,_0xc6e803,_0x163ba1,_0x307b6d,_0x16822a){
var _0xb94aff=this['tiledef'][_0x32042d];
if(!_0xb94aff)return!0x1;
_0x32042d=(_0xb94aff[0x2]-_0xb94aff[0x0])*this['tilesize'];
var _0x4b97a3=(_0xb94aff[0x3]-_0xb94aff[0x1])*this['tilesize'],_0x163c03=_0xb94aff[0x4];
_0xc6e803=_0x5d7ee4+_0x273ae7+(0x0>_0x4b97a3?_0xc6e803:0x0)-(_0x307b6d+_0xb94aff[0x0])*this['tilesize'];
_0x163ba1=_0x43ad5e+_0x3a5c04+(0x0<_0x32042d?_0x163ba1:0x0)-(_0x16822a+_0xb94aff[0x1])*this['tilesize'];
if(0x0<_0x32042d*_0x163ba1-_0x4b97a3*_0xc6e803){
if(0x0>_0x273ae7*-_0x4b97a3+_0x3a5c04*_0x32042d)return _0x163c03;
_0x307b6d=Math['sqrt'](_0x32042d*_0x32042d+_0x4b97a3*_0x4b97a3);
_0x16822a=_0x4b97a3/_0x307b6d;
_0x307b6d=-_0x32042d/_0x307b6d;
var _0x4f8b86=_0xc6e803*_0x16822a+_0x163ba1*_0x307b6d,_0xb94aff=_0x16822a*_0x4f8b86,_0x4f8b86=_0x307b6d*_0x4f8b86;
if(_0xb94aff*_0xb94aff+_0x4f8b86*_0x4f8b86>=_0x273ae7*_0x273ae7+_0x3a5c04*_0x3a5c04)return _0x163c03||0.5>_0x32042d*(_0x163ba1-_0x3a5c04)-_0x4b97a3*(_0xc6e803-_0x273ae7);
_0x2c4f01['pos']['x']=_0x5d7ee4+_0x273ae7-_0xb94aff;
_0x2c4f01['pos']['y']=_0x43ad5e+_0x3a5c04-_0x4f8b86;
_0x2c4f01['collision']['slope']={
'x':_0x32042d,'y':_0x4b97a3,'nx':_0x16822a,'ny':_0x307b6d
};
return!0x0;

}return!0x1;

}
});
var _0x446ca7=0x1/0x3,_0x5ce47b=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x5ce47b,!0x0],6:[0x0,_0x5ce47b,0x1,_0x446ca7,!0x0],7:[0x0,_0x446ca7,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x5ce47b,0x1,0x1,0x0,!0x0],43:[_0x446ca7,0x1,_0x5ce47b,0x0,!0x0],54:[0x0,0x1,_0x446ca7,0x0,!0x0],27:[0x0,0x0,0x1,_0x446ca7,!0x0],28:[0x0,_0x446ca7,0x1,_0x5ce47b,!0x0],29:[0x0,_0x5ce47b,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x446ca7,0x1,!0x0],44:[_0x446ca7,0x0,_0x5ce47b,0x1,!0x0],55:[_0x5ce47b,0x0,0x1,0x1,!0x0],16:[0x1,_0x446ca7,0x0,0x0,!0x0],17:[0x1,_0x5ce47b,0x0,_0x446ca7,!0x0],18:[0x1,0x1,0x0,_0x5ce47b,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x446ca7,0x1,0x0,0x0,!0x0],41:[_0x5ce47b,0x1,_0x446ca7,0x0,!0x0],52:[0x1,0x1,_0x5ce47b,0x0,!0x0],38:[0x1,_0x5ce47b,0x0,0x1,!0x0],39:[0x1,_0x446ca7,0x0,_0x5ce47b,!0x0],40:[0x1,0x0,0x0,_0x446ca7,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x5ce47b,0x1,!0x0],42:[_0x5ce47b,0x0,_0x446ca7,0x1,!0x0],53:[_0x446ca7,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x5514e6,_0x248541,_0x206ea7,_0x5a7b12){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x5514e6+_0x206ea7,'y':_0x248541+_0x5a7b12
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

},'init':function(_0x821e69,_0x45ad88,_0x5b397f){
this['parent'](_0x821e69,_0x45ad88);
this['setTileset'](_0x5b397f);

},'setTileset':function(_0x165653){
this['tilesetName']=_0x165653 instanceof ig['Image']?_0x165653['path']:_0x165653;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x151f05,_0x1d6d47){
this['scroll']['x']=_0x151f05/this['distance'];
this['scroll']['y']=_0x1d6d47/this['distance'];

},'preRenderMapToChunks':function(){
var _0xeb1d67=this['width']*this['tilesize']*ig['system']['scale'],_0x50bbcd=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0xeb1d67,_0x50bbcd),this['chunkSize']);
var _0x3ec669=Math['ceil'](_0xeb1d67/this['chunkSize']),_0x5dbd1f=Math['ceil'](_0x50bbcd/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x5a8a6f=0x0;
_0x5a8a6f<_0x5dbd1f;
_0x5a8a6f++){
this['preRenderedChunks'][_0x5a8a6f]=[];
for(var _0xfe4865=0x0;
_0xfe4865<_0x3ec669;
_0xfe4865++)this['preRenderedChunks'][_0x5a8a6f][_0xfe4865]=this['preRenderChunk'](_0xfe4865,_0x5a8a6f,_0xfe4865==_0x3ec669-0x1?_0xeb1d67-_0xfe4865*this['chunkSize']:this['chunkSize'],_0x5a8a6f==_0x5dbd1f-0x1?_0x50bbcd-_0x5a8a6f*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0xfddf4c,_0x73b78f,_0x5b6485,_0x2f058a){
var _0x5197ec=_0x5b6485/this['tilesize']/ ig['system']['scale']+0x1,_0x3d590c=_0x2f058a/this['tilesize']/ ig['system']['scale']+0x1,_0x5832a7=_0xfddf4c*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x35024e=_0x73b78f*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0xfddf4c=Math['floor'](_0xfddf4c*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x73b78f=Math['floor'](_0x73b78f*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x122ee9=ig['$new']('canvas');
_0x122ee9['width']=_0x5b6485;
_0x122ee9['height']=_0x2f058a;
_0x122ee9['retinaResolutionEnabled']=!0x1;
_0x2f058a=_0x122ee9['getContext']('2d');
ig['System']['scaleMode'](_0x122ee9,_0x2f058a);
_0x5b6485=ig['system']['context'];
ig['system']['context']=_0x2f058a;
for(_0x2f058a=0x0;
_0x2f058a<_0x5197ec;
_0x2f058a++)for(var _0x3f10e5=0x0;
_0x3f10e5<_0x3d590c;
_0x3f10e5++)if(_0x2f058a+_0xfddf4c<this['width']&&_0x3f10e5+_0x73b78f<this['height']){
var _0x3bd029=this['data'][_0x3f10e5+_0x73b78f][_0x2f058a+_0xfddf4c];
_0x3bd029&&this['tiles']['drawTile'](_0x2f058a*this['tilesize']-_0x5832a7,_0x3f10e5*this['tilesize']-_0x35024e,_0x3bd029-0x1,this['tilesize']);

}ig['system']['context']=_0x5b6485;
return _0x122ee9;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x4b6481=ig['system']['getDrawPos'](this['scroll']['x']),_0xa0d411=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x26ba06=this['width']*this['tilesize']*ig['system']['scale'],_0x4b6481=(_0x4b6481%_0x26ba06+_0x26ba06)%_0x26ba06,_0x26ba06=this['height']*this['tilesize']*ig['system']['scale'],_0xa0d411=(_0xa0d411%_0x26ba06+_0x26ba06)%_0x26ba06;
var _0x26ba06=Math['max'](Math['floor'](_0x4b6481/this['chunkSize']),0x0),_0x5404ce=Math['max'](Math['floor'](_0xa0d411/this['chunkSize']),0x0),_0x1e4774=Math['ceil']((_0x4b6481+ig['system']['realWidth'])/this['chunkSize']),_0x3f5486=Math['ceil']((_0xa0d411+ig['system']['realHeight'])/this['chunkSize']),_0x287393=this['preRenderedChunks'][0x0]['length'],_0xed5136=this['preRenderedChunks']['length'];
this['repeat']||(_0x1e4774=Math['min'](_0x1e4774,_0x287393),_0x3f5486=Math['min'](_0x3f5486,_0xed5136));
for(var _0x2bf69f=0x0;
_0x5404ce<_0x3f5486;
_0x5404ce++){
for(var _0x12fed0=0x0,_0x5399d8=_0x26ba06;
_0x5399d8<_0x1e4774;
_0x5399d8++){
var _0x3f0758=this['preRenderedChunks'][_0x5404ce%_0xed5136][_0x5399d8%_0x287393],_0x4ce813=-_0x4b6481+_0x5399d8*this['chunkSize']-_0x12fed0,_0x11dce6=-_0xa0d411+_0x5404ce*this['chunkSize']-_0x2bf69f;
ig['system']['context']['drawImage'](_0x3f0758,_0x4ce813,_0x11dce6);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x4ce813,_0x11dce6,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x3f0758['width']<this['chunkSize']&&_0x4ce813+_0x3f0758['width']<ig['system']['realWidth']&&(_0x12fed0+=this['chunkSize']-_0x3f0758['width'],_0x1e4774++);

}this['repeat']&&_0x3f0758['height']<this['chunkSize']&&_0x11dce6+_0x3f0758['height']<ig['system']['realHeight']&&(_0x2bf69f+=this['chunkSize']-_0x3f0758['height'],_0x3f5486++);

}
},'drawTiled':function(){
for(var _0x483008=0x0,_0xf1105c=null,_0x356641=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2dddfe=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x256fe9=this['scroll']['x']%this['tilesize'],_0x26b5c4=this['scroll']['y']%this['tilesize'],_0x545e8c=-_0x256fe9-this['tilesize'],_0x256fe9=ig['system']['width']+this['tilesize']-_0x256fe9,_0x298a0f=ig['system']['height']+this['tilesize']-_0x26b5c4,_0x16400=-0x1,_0x26b5c4=-_0x26b5c4-this['tilesize'];
_0x26b5c4<_0x298a0f;
_0x16400++,_0x26b5c4+=this['tilesize']){
var _0x3d54d5=_0x16400+_0x2dddfe;
if(_0x3d54d5>=this['height']||0x0>_0x3d54d5){
if(!this['repeat'])continue;
_0x3d54d5=(_0x3d54d5%this['height']+this['height'])%this['height'];

}for(var _0x5852fc=-0x1,_0x134438=_0x545e8c;
_0x134438<_0x256fe9;
_0x5852fc++,_0x134438+=this['tilesize']){
_0x483008=_0x5852fc+_0x356641;
if(_0x483008>=this['width']||0x0>_0x483008){
if(!this['repeat'])continue;
_0x483008=(_0x483008%this['width']+this['width'])%this['width'];

}if(_0x483008=this['data'][_0x3d54d5][_0x483008])(_0xf1105c=this['anims'][_0x483008-0x1])?_0xf1105c['draw'](_0x134438,_0x26b5c4):this['tiles']['drawTile'](_0x134438,_0x26b5c4,_0x483008-0x1,this['tilesize']);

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

},'loadLevel':function(_0x395092){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x3bc05b=0x0;
_0x3bc05b<_0x395092['entities']['length'];
_0x3bc05b++){
var _0x675c46=_0x395092['entities'][_0x3bc05b];
this['spawnEntity'](_0x675c46['type'],_0x675c46['x'],_0x675c46['y'],_0x675c46['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x3bc05b=0x0;
_0x3bc05b<_0x395092['layer']['length'];
_0x3bc05b++)if(_0x675c46=_0x395092['layer'][_0x3bc05b],'collision'==_0x675c46['name'])this['collisionMap']=new ig['CollisionMap'](_0x675c46['tilesize'],_0x675c46['data']);
else{
var _0x20a9d1=new ig['BackgroundMap'](_0x675c46['tilesize'],_0x675c46['data'],_0x675c46['tilesetName']);
_0x20a9d1['anims']=this['backgroundAnims'][_0x675c46['tilesetName']]||{

};
_0x20a9d1['repeat']=_0x675c46['repeat'];
_0x20a9d1['distance']=_0x675c46['distance'];
_0x20a9d1['foreground']=!!_0x675c46['foreground'];
_0x20a9d1['preRender']=!!_0x675c46['preRender'];
_0x20a9d1['name']=_0x675c46['name'];
this['backgroundMaps']['push'](_0x20a9d1);

}for(_0x3bc05b=0x0;
_0x3bc05b<this['entities']['length'];
_0x3bc05b++)this['entities'][_0x3bc05b]['ready']();

},'loadLevelDeferred':function(_0x4ef3cb){
this['_levelToLoad']=_0x4ef3cb;

},'getMapByName':function(_0x4c9fbd){
if('collision'==_0x4c9fbd)return this['collisionMap'];
for(var _0xda92e5=0x0;
_0xda92e5<this['backgroundMaps']['length'];
_0xda92e5++)if(this['backgroundMaps'][_0xda92e5]['name']==_0x4c9fbd)return this['backgroundMaps'][_0xda92e5];
return null;

},'getEntityByName':function(_0x54f7ca){
return this['namedEntities'][_0x54f7ca];

},'getEntitiesByType':function(_0x15f2e4){
_0x15f2e4='string'===typeof _0x15f2e4?ig['global'][_0x15f2e4]:_0x15f2e4;
for(var _0x5b9d6e=[],_0x1617f7=0x0;
_0x1617f7<this['entities']['length'];
_0x1617f7++){
var _0x44adb8=this['entities'][_0x1617f7];
_0x44adb8 instanceof _0x15f2e4&&!_0x44adb8['_killed']&&_0x5b9d6e['push'](_0x44adb8);

}return _0x5b9d6e;

},'spawnEntity':function(_0x1efea3,_0x3e14cc,_0x968dfd,_0xad2f52){
var _0x5a9f87='string'===typeof _0x1efea3?ig['global'][_0x1efea3]:_0x1efea3;
if(!_0x5a9f87)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x1efea3;
_0x1efea3=new _0x5a9f87(_0x3e14cc,_0x968dfd,_0xad2f52||{

});
this['entities']['push'](_0x1efea3);
_0x1efea3['name']&&(this['namedEntities'][_0x1efea3['name']]=_0x1efea3);
return _0x1efea3;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x502fdc){
_0x502fdc['name']&&delete this['namedEntities'][_0x502fdc['name']];
_0x502fdc['_killed']=!0x0;
_0x502fdc['type']=ig['Entity']['TYPE']['NONE'];
_0x502fdc['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x502fdc['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x502fdc);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x26d049=0x0;
_0x26d049<this['_deferredKill']['length'];
_0x26d049++)this['_deferredKill'][_0x26d049]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x26d049]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x529643 in this['backgroundAnims']){
var _0x26d049=this['backgroundAnims'][_0x529643],_0x5b9922;
for(_0x5b9922 in _0x26d049)_0x26d049[_0x5b9922]['update']();

}
},'updateEntities':function(){
for(var _0xb95c3=0x0;
_0xb95c3<this['entities']['length'];
_0xb95c3++){
var _0x2a6b0c=this['entities'][_0xb95c3];
_0x2a6b0c['_killed']||_0x2a6b0c['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x445749;
for(_0x445749=0x0;
_0x445749<this['backgroundMaps']['length'];
_0x445749++){
var _0x3b826a=this['backgroundMaps'][_0x445749];
if(_0x3b826a['foreground'])break;
_0x3b826a['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x3b826a['draw']();

}this['drawEntities']();
for(_0x445749;
_0x445749<this['backgroundMaps']['length'];
_0x445749++)_0x3b826a=this['backgroundMaps'][_0x445749],_0x3b826a['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x3b826a['draw']();

},'drawEntities':function(){
for(var _0x3fb8f6=0x0;
_0x3fb8f6<this['entities']['length'];
_0x3fb8f6++)this['entities'][_0x3fb8f6]['draw']();

},'checkEntities':function(){
for(var _0x47e198={

},_0x1d9592=0x0;
_0x1d9592<this['entities']['length'];
_0x1d9592++){
var _0x5ca375=this['entities'][_0x1d9592];
if(!(_0x5ca375['type']==ig['Entity']['TYPE']['NONE']&&_0x5ca375['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x5ca375['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0xb9252d={

},_0x504e6d=Math['floor'](_0x5ca375['pos']['y']/this['cellSize']),_0x55be60=Math['floor']((_0x5ca375['pos']['x']+_0x5ca375['size']['x'])/this['cellSize'])+0x1,_0x148b87=Math['floor']((_0x5ca375['pos']['y']+_0x5ca375['size']['y'])/this['cellSize'])+0x1,_0x121514=Math['floor'](_0x5ca375['pos']['x']/this['cellSize']);
_0x121514<_0x55be60;
_0x121514++)for(var _0x1bf3af=_0x504e6d;
_0x1bf3af<_0x148b87;
_0x1bf3af++)if(_0x47e198[_0x121514])if(_0x47e198[_0x121514][_0x1bf3af]){
for(var _0x5d30b0=_0x47e198[_0x121514][_0x1bf3af],_0x1f31dc=0x0;
_0x1f31dc<_0x5d30b0['length'];
_0x1f31dc++)_0x5ca375['touches'](_0x5d30b0[_0x1f31dc])&&!_0xb9252d[_0x5d30b0[_0x1f31dc]['id']]&&(_0xb9252d[_0x5d30b0[_0x1f31dc]['id']]=!0x0,ig['Entity']['checkPair'](_0x5ca375,_0x5d30b0[_0x1f31dc]));
_0x5d30b0['push'](_0x5ca375);

}else _0x47e198[_0x121514][_0x1bf3af]=[_0x5ca375];
else _0x47e198[_0x121514]={

},_0x47e198[_0x121514][_0x1bf3af]=[_0x5ca375];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x577c33,_0x18bcdb){
return _0x577c33['zIndex']-_0x18bcdb['zIndex'];

},'POS_X':function(_0x318dfb,_0x3e4ade){
return _0x318dfb['pos']['x']+_0x318dfb['size']['x']-(_0x3e4ade['pos']['x']+_0x3e4ade['size']['x']);

},'POS_Y':function(_0xe9b81c,_0x1abd4c){
return _0xe9b81c['pos']['y']+_0xe9b81c['size']['y']-(_0x1abd4c['pos']['y']+_0x1abd4c['size']['y']);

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
'CRISP':function(_0x29c811,_0x64ac09){
_0x64ac09['imageSmoothingEnabled']=_0x64ac09['msImageSmoothingEnabled']=_0x64ac09['mozImageSmoothingEnabled']=_0x64ac09['oImageSmoothingEnabled']=!0x1;
_0x29c811['style']['imageRendering']='-moz-crisp-edges';
_0x29c811['style']['imageRendering']='-o-crisp-edges';
_0x29c811['style']['imageRendering']='-webkit-optimize-contrast';
_0x29c811['style']['imageRendering']='crisp-edges';
_0x29c811['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x3912da,_0x56115f){
_0x56115f['imageSmoothingEnabled']=_0x56115f['msImageSmoothingEnabled']=_0x56115f['mozImageSmoothingEnabled']=_0x56115f['oImageSmoothingEnabled']=!0x0;
_0x3912da['style']['imageRendering']='';
_0x3912da['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x5514ee=!0x1;
try{
_0x5514ee=window['self']!==window['top'],!0x1===_0x5514ee&&(_0x5514ee=0x0<window['frames']['length']);

}catch(_0x1a039f){
_0x5514ee=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x5786d7){
var _0x5605a5=_0x5786d7['target']['tagName'];
if(!('INPUT'==_0x5605a5||'TEXTAREA'==_0x5605a5))if(_0x5605a5='keydown'==_0x5786d7['type']?_0x5786d7['keyCode']:0x2==_0x5786d7['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x5514ee&&0x0>_0x5605a5&&window['focus'](),('touchstart'==_0x5786d7['type']||'mousedown'==_0x5786d7['type'])&&this['mousemove'](_0x5786d7),_0x5605a5=this['bindings'][_0x5605a5])this['actions'][_0x5605a5]=!0x0,this['locks'][_0x5605a5]||(this['presses'][_0x5605a5]=!0x0,this['locks'][_0x5605a5]=!0x0),_0x5786d7['stopPropagation'](),_0x5786d7['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x3ed318){
var _0xf8d5ad=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x3a511e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3a511e=ig['system']['canvas']['getBoundingClientRect']());
_0x3ed318=_0x3ed318['touches']?_0x3ed318['touches'][0x0]:_0x3ed318;
this['mouse']['x']=(_0x3ed318['clientX']-_0x3a511e['left'])/_0xf8d5ad;
this['mouse']['y']=(_0x3ed318['clientY']-_0x3a511e['top'])/_0xf8d5ad;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x175a8e){

}
},'keyup':function(_0x23a5bb){
var _0x5a223d=_0x23a5bb['target']['tagName'];
if(!('INPUT'==_0x5a223d||'TEXTAREA'==_0x5a223d))if(_0x5a223d=this['bindings']['keyup'==_0x23a5bb['type']?_0x23a5bb['keyCode']:0x2==_0x23a5bb['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x5a223d]=!0x0;
_0x23a5bb['stopPropagation']();
_0x23a5bb['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x451afd){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'Lobster','source':'media/fonts/lobster.ttf'
},{
'name':'Coolvetica','source':'media/fonts/coolvetica\x20rg.ttf'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
var _0x97dd91=[{
'ext':'ttf','format':'truetype'
}];
this['fonts']=[];
for(var _0x5ef20f in fonts){
var _0x194cce={

};
_0x194cce['name']=fonts[_0x5ef20f];
_0x194cce['source']='media/fonts/'+fonts[_0x5ef20f];
this['fonts']['push'](_0x194cce);

}if(0x0<this['fonts']['length']){
_0x5ef20f=document['createElement']('style');
_0x5ef20f['type']='text/css';
for(var _0x194cce='',_0x2e45aa=0x0;
_0x2e45aa<this['fonts']['length'];
_0x2e45aa++){
for(var _0x37298b=this['fonts'][_0x2e45aa],_0x194cce=_0x194cce+('@font-face\x20{
font-family:\x20\x27'+_0x37298b['name']+'\x27;
src:'),_0x8dce31=0x0;
_0x8dce31<_0x97dd91['length'];
_0x8dce31++){
var _0x5db9b5=_0x97dd91[_0x8dce31],_0x5db9b5='url(\x27'+_0x37298b['source']+'.'+_0x5db9b5['ext']+'\x27)\x20format(\x27'+_0x5db9b5['format']+'\x27)';
_0x8dce31<_0x97dd91['length']-0x1&&(_0x5db9b5+=',');
_0x194cce+=_0x5db9b5;

}_0x194cce+='
}';

}_0x5ef20f['appendChild'](document['createTextNode'](_0x194cce));
document['head']['appendChild'](_0x5ef20f);

}
},'isValid':function(){
for(var _0x4ee863=0x0;
_0x4ee863<this['fonts']['length'];
_0x4ee863++)if(!this['_isValidName'](this['fonts'][_0x4ee863]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x443fad){
return-0x1==_0x443fad['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x4cabe2,_0x1a2056){
this['onload']=_0x4cabe2;
this['onerror']=_0x1a2056;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x396061=[],_0x4c518d=0x0;
_0x4c518d<this['fontInfo']['fonts']['length'];
_0x4c518d++){
var _0x16934a=new FontFaceObserver(this['fontInfo']['fonts'][_0x4c518d]['name']);
_0x396061['push'](_0x16934a['load']());

}Promise['all'](_0x396061)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x1f14eb,_0x5add91,_0x1887b3,_0x1dca20){
if(this['JQUERYAVAILABLE'])_0x1f14eb['on'](_0x5add91,_0x1887b3);
else _0x1f14eb['addEventListener'](_0x5add91,_0x1887b3,_0x1dca20);

},'create':function(_0x50e96e){
return this['JQUERYAVAILABLE']?$('<'+_0x50e96e+'>'):ig['$new'](_0x50e96e);

},'getElementByClass':function(_0x373e18){
return this['JQUERYAVAILABLE']?$('.'+_0x373e18):document['getElementsByClassName'](_0x373e18);

},'getElementById':function(_0x129bd3){
return this['JQUERYAVAILABLE']?0x0<$(_0x129bd3)['length']?$(_0x129bd3):null:ig['$'](_0x129bd3);

},'appendChild':function(_0x5c42de,_0x530961){
this['JQUERYAVAILABLE']?_0x5c42de['append'](_0x530961):_0x5c42de['appendChild'](_0x530961);

},'appendToBody':function(_0x3e6b23){
this['JQUERYAVAILABLE']?$('body')['append'](_0x3e6b23):document['body']['appendChild'](_0x3e6b23);

},'resize':function(_0x21b31f,_0x9ee064,_0x5911c6){
if(this['JQUERYAVAILABLE'])_0x21b31f['width'](_0x9ee064['toFixed'](0x2)),_0x21b31f['height'](_0x5911c6['toFixed'](0x2));
else{
var _0x2bffe8=_0x21b31f['style']['visibility'];
_0x9ee064='width:'+_0x9ee064['toFixed'](0x2)+'px;
\x20height:'+_0x5911c6['toFixed'](0x2)+'px;
';
this['attr'](_0x21b31f,'style',_0x9ee064);
_0x21b31f['style']['visibility']=_0x2bffe8;

}
},'resizeOffsetLeft':function(_0x5e7344,_0x178ab0,_0x437112,_0x21d3dd){
if(this['JQUERYAVAILABLE'])_0x5e7344['width'](_0x178ab0['toFixed'](0x2)),_0x5e7344['height'](_0x437112['toFixed'](0x2)),_0x5e7344['css']('left',_0x21d3dd);
else{
var _0x1259a8=_0x5e7344['style']['visibility'];
_0x178ab0='width:'+_0x178ab0['toFixed'](0x2)+'px;
\x20height:'+_0x437112['toFixed'](0x2)+'px;
\x20left:\x20'+_0x21d3dd['toFixed'](0x2)+'px;
';
this['attr'](_0x5e7344,'style',_0x178ab0);
_0x5e7344['style']['visibility']=_0x1259a8;

}
},'resizeOffset':function(_0x1d64a0,_0x2918d7,_0x3c057e,_0x4bc31c,_0x2744b0){
if(this['JQUERYAVAILABLE'])_0x1d64a0['width'](_0x2918d7['toFixed'](0x2)),_0x1d64a0['height'](_0x3c057e['toFixed'](0x2)),_0x1d64a0['css']('left',_0x4bc31c),_0x1d64a0['css']('top',_0x2744b0);
else{
var _0x3c89bc=_0x1d64a0['style']['visibility'];
_0x2918d7='width:'+_0x2918d7['toFixed'](0x2)+'px;
\x20height:'+_0x3c057e['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4bc31c['toFixed'](0x2)+'px;
\x20top:\x20'+_0x2744b0['toFixed'](0x2)+'px;
';
this['attr'](_0x1d64a0,'style',_0x2918d7);
_0x1d64a0['style']['visibility']=_0x3c89bc;

}
},'css':function(_0x504500,_0x41503d){
if(this['JQUERYAVAILABLE'])_0x504500['css'](_0x41503d);
else{
var _0x18908b='',_0x1d355c;
for(_0x1d355c in _0x41503d)_0x18908b+=_0x1d355c+':'+_0x41503d[_0x1d355c]+';
';
this['attr'](_0x504500,'style',_0x18908b);

}
},'getOffsets':function(_0x18e86f){
return this['JQUERYAVAILABLE']?(_0x18e86f=_0x18e86f['offset'](),{
'left':_0x18e86f['left'],'top':_0x18e86f['top']
}):{
'left':_0x18e86f['offsetLeft'],'top':_0x18e86f['offsetTop']
};

},'attr':function(_0x521c95,_0x538d3d,_0xffc746){
if('undefined'===typeof _0xffc746)return this['JQUERYAVAILABLE']?_0x521c95['attr'](_0x538d3d):_0x521c95['getAttribute'](_0x538d3d);
this['JQUERYAVAILABLE']?_0x521c95['attr'](_0x538d3d,_0xffc746):_0x521c95['setAttribute'](_0x538d3d,_0xffc746);

},'show':function(_0x4a2819){
_0x4a2819&&'undefined'!==typeof _0x4a2819&&(this['JQUERYAVAILABLE']?(_0x4a2819['show'](),_0x4a2819['css']('visibility','visible')):_0x4a2819&&(_0x4a2819['style']?_0x4a2819['style']['visibility']='visible':_0x4a2819[0x0]&&(_0x4a2819[0x0]['style']['visibility']='visible')));

},'hide':function(_0x29fcf5){
_0x29fcf5&&'undefined'!==typeof _0x29fcf5&&(this['JQUERYAVAILABLE']?(_0x29fcf5['hide'](),_0x29fcf5['css']('visibility','hidden')):_0x29fcf5&&(_0x29fcf5['style']?_0x29fcf5['style']['visibility']='hidden':_0x29fcf5[0x0]&&(_0x29fcf5[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x327069){
for(var _0x537cb9=window['location']['search']['substring'](0x1)['split']('&'),_0x1c1538=0x0;
_0x1c1538<_0x537cb9['length'];
_0x1c1538++){
var _0x2875ac=_0x537cb9[_0x1c1538]['match'](/([^=]+?)=(.+)/);
if(_0x2875ac&&decodeURIComponent(_0x2875ac[0x1])==_0x327069)return decodeURIComponent(_0x2875ac[0x2]);

}
},'forcedDeviceDetection':function(){
var _0xec3343=this['getQueryVariable']('device');
if(_0xec3343)switch(_0xec3343){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x331629=this['getQueryVariable']('force-rotate');
if(_0x331629)switch(_0x331629){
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
Vector2=function(_0x1f5354,_0x396261){
this['x']=_0x1f5354||0x0;
this['y']=_0x396261||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x20b536){
typeof _0x20b536===this['valType']&&(this['y']=_0x20b536);
return this['y'];

},'col':function(_0x429cf0){
typeof _0x429cf0===this['valType']&&(this['x']=_0x429cf0);
return this['x'];

},'add':function(_0x2e989e){
_0x2e989e instanceof Vector2?(this['x']+=_0x2e989e['x'],this['y']+=_0x2e989e['y']):(this['x']+=_0x2e989e,this['y']+=_0x2e989e);
return this;

},'sub':function(_0x39dad1){
_0x39dad1 instanceof Vector2?(this['x']-=_0x39dad1['x'],this['y']-=_0x39dad1['y']):(this['x']-=_0x39dad1,this['y']-=_0x39dad1);
return this;

},'mul':function(_0xa99886){
_0xa99886 instanceof Vector2?(this['x']*=_0xa99886['x'],this['y']*=_0xa99886['y']):(this['x']*=_0xa99886,this['y']*=_0xa99886);
return this;

},'div':function(_0x2d413e){
_0x2d413e instanceof Vector2?(0x0!=_0x2d413e['x']&&(this['x']/=_0x2d413e['x']),0x0!=_0x2d413e['y']&&(this['y']/=_0x2d413e['y'])):0x0!=_0x2d413e&&(this['x']/=_0x2d413e,this['y']/=_0x2d413e);
return this;

},'equals':function(_0xc52991){
return this['x']==_0xc52991['x']&&this['y']==_0xc52991['y'];

},'dot':function(_0x91543e){
return this['x']*_0x91543e['x']+this['y']*_0x91543e['y'];

},'cross':function(_0x1f13ad){
return this['x']*_0x1f13ad['y']-this['y']*_0x1f13ad['x'];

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

},'angleTo':function(_0x2781eb){
return Math['acos'](this['dot'](_0x2781eb)/(this['length']()*_0x2781eb['length']()));

},'toArray':function(_0x51f863){
return[this['x'],this['y']]['slice'](0x0,_0x51f863||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x35ca4d,_0x543f69){
this['x']=_0x35ca4d;
this['y']=_0x543f69;
return this;

},'unit':function(){
var _0x18021d=this['length']();
if(0x0<_0x18021d)return new Vector2(this['x']/_0x18021d,this['y']/_0x18021d);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x8fcf63=this['x'];
this['x']=-this['y'];
this['y']=_0x8fcf63;
return this;

},'turnLeft':function(){
var _0x13afda=this['x'];
this['x']=this['y'];
this['y']=-_0x13afda;
return this;

},'rotate':function(_0x614f2f){
var _0x47d5fa=this['clone']();
this['x']=_0x47d5fa['x']*Math['cos'](_0x614f2f)-_0x47d5fa['y']*Math['sin'](_0x614f2f);
this['y']=_0x47d5fa['x']*Math['sin'](_0x614f2f)+_0x47d5fa['y']*Math['cos'](_0x614f2f);
return this;

}
};
Vector2['negative']=function(_0xa014f1){
return new Vector2(-_0xa014f1['x'],-_0xa014f1['y']);

};
Vector2['add']=function(_0x56bed1,_0x2f23dd){
return _0x2f23dd instanceof Vector2?new Vector2(_0x56bed1['x']+_0x2f23dd['x'],_0x56bed1['y']+_0x2f23dd['y']):new Vector2(_0x56bed1['x']+v,_0x56bed1['y']+v);

};
Vector2['subtract']=function(_0x40195b,_0x5889af){
return _0x5889af instanceof Vector2?new Vector2(_0x40195b['x']-_0x5889af['x'],_0x40195b['y']-_0x5889af['y']):new Vector2(_0x40195b['x']-v,_0x40195b['y']-v);

};
Vector2['multiply']=function(_0x3726ad,_0x4c503f){
return _0x4c503f instanceof Vector2?new Vector2(_0x3726ad['x']*_0x4c503f['x'],_0x3726ad['y']*_0x4c503f['y']):new Vector2(_0x3726ad['x']*v,_0x3726ad['y']*v);

};
Vector2['divide']=function(_0x36b9e4,_0x1676d0){
return _0x1676d0 instanceof Vector2?new Vector2(_0x36b9e4['x']/_0x1676d0['x'],_0x36b9e4['y']/_0x1676d0['y']):new Vector2(_0x36b9e4['x']/v,_0x36b9e4['y']/v);

};
Vector2['equals']=function(_0x46f863,_0x21dda7){
return _0x46f863['x']==_0x21dda7['x']&&_0x46f863['y']==_0x21dda7['y'];

};
Vector2['dot']=function(_0x2d0b6c,_0x1fbb8d){
return _0x2d0b6c['x']*_0x1fbb8d['x']+_0x2d0b6c['y']*_0x1fbb8d['y'];

};
Vector2['cross']=function(_0x2c3c10,_0x4e7ed7){
return _0x2c3c10['x']*_0x4e7ed7['y']-_0x2c3c10['y']*_0x4e7ed7['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x280,0x2d0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x280,0x2d0)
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
},'init':function(_0x3f3a21){
this['domHandler']=_0x3f3a21;
if('undefined'===typeof _0x3f3a21)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x17b56a=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x17b56a['x'],this['mobile']['actualSize']['y']/_0x17b56a['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x3d777f=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x3d777f=_0x3d777f['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x17b56a['x']*_0x3d777f;
this['mobile']['actualSize']['y']=_0x17b56a['y']*_0x3d777f;
this['scaleRatioMultiplier']['x']=_0x3d777f;
this['scaleRatioMultiplier']['y']=_0x3d777f;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x17b56a=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x17b56a['x'],this['desktop']['actualSize']['y']/_0x17b56a['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x3d777f=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x3d777f=_0x3d777f['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x17b56a['x']*_0x3d777f,this['desktop']['actualSize']['y']=_0x17b56a['y']*_0x3d777f,this['scaleRatioMultiplier']['x']=_0x3d777f,this['scaleRatioMultiplier']['y']=_0x3d777f);

},'resizeLayers':function(){
for(var _0x1b44ef=0x0;
_0x1b44ef<this['coreDivsToResize']['length'];
_0x1b44ef++){
var _0x5c890f=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1b44ef]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x49be91=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x147501=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x49be91&&(_0x49be91=0x0);
0x0>_0x147501&&(_0x147501=0x0);
ig['domHandler']['resizeOffset'](_0x5c890f,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x49be91,_0x147501);
var _0x3223b5=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x5c890f,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x3223b5=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x49be91=Math['min'](_0x3223b5['x'],_0x3223b5['y']),_0x3223b5=this['mobile']['actualResolution']['y']*_0x49be91,_0x1b1ebe=this['mobile']['actualResolution']['x']*_0x49be91,_0x49be91=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x3223b5/0x2),_0x147501=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x1b1ebe/0x2);
0x0>_0x49be91&&(_0x49be91=0x0);
0x0>_0x147501&&(_0x147501=0x0);
ig['domHandler']['resizeOffset'](_0x5c890f,Math['floor'](_0x3223b5),Math['floor'](_0x1b1ebe),_0x49be91,_0x147501);

}
}else ig['domHandler']['resize'](_0x5c890f,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x5c890f,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x49be91=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x147501=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x49be91&&(_0x49be91=0x0),0x0>_0x147501&&(_0x147501=0x0),ig['domHandler']['resizeOffset'](_0x5c890f,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x49be91,_0x147501));

}for(var _0x7d486 in this['adsToResize'])_0x1b44ef=ig['domHandler']['getElementById']('#'+_0x7d486),_0x5c890f=ig['domHandler']['getElementById']('#'+_0x7d486+'-Box'),_0x3223b5=(window['innerWidth']-this['adsToResize'][_0x7d486]['box-width'])/0x2+'px',_0x49be91=(window['innerHeight']-this['adsToResize'][_0x7d486]['box-height'])/0x2+'px',_0x1b44ef&&ig['domHandler']['css'](_0x1b44ef,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x5c890f&&ig['domHandler']['css'](_0x5c890f,{
'left':_0x3223b5,'top':_0x49be91
});
_0x1b44ef=ig['domHandler']['getElementById']('#canvas');
_0x5c890f=ig['domHandler']['getOffsets'](_0x1b44ef);
_0x1b44ef=_0x5c890f['left'];
_0x5c890f=_0x5c890f['top'];
_0x3223b5=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x7d486 in this['dynamicClickableEntityDivs']){
_0x49be91=ig['domHandler']['getElementById']('#'+_0x7d486);
if(ig['ua']['mobile']){
var _0x1b1ebe=this['dynamicClickableEntityDivs'][_0x7d486]['entity_pos_x'],_0x4b413e=this['dynamicClickableEntityDivs'][_0x7d486]['entity_pos_y'],_0xd3326e=this['dynamicClickableEntityDivs'][_0x7d486]['width'],_0x147501=this['dynamicClickableEntityDivs'][_0x7d486]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x1b1ebe=Math['floor'](_0x1b44ef+_0x1b1ebe*this['scaleRatioMultiplier']['x'])+'px',_0x4b413e=Math['floor'](_0x5c890f+_0x4b413e*this['scaleRatioMultiplier']['y'])+'px',_0xd3326e=Math['floor'](_0xd3326e*this['scaleRatioMultiplier']['x'])+'px',_0x147501=Math['floor'](_0x147501*this['scaleRatioMultiplier']['y'])+'px'):(_0x1b1ebe=Math['floor'](_0x1b1ebe*this['sizeRatio']['x'])+'px',_0x4b413e=Math['floor'](_0x4b413e*this['sizeRatio']['y'])+'px',_0xd3326e=Math['floor'](_0xd3326e*this['sizeRatio']['x'])+'px',_0x147501=Math['floor'](_0x147501*this['sizeRatio']['y'])+'px');

}else _0x1b1ebe=this['dynamicClickableEntityDivs'][_0x7d486]['entity_pos_x'],_0x4b413e=this['dynamicClickableEntityDivs'][_0x7d486]['entity_pos_y'],_0xd3326e=this['dynamicClickableEntityDivs'][_0x7d486]['width'],_0x147501=this['dynamicClickableEntityDivs'][_0x7d486]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x1b1ebe=Math['floor'](_0x1b1ebe*this['sizeRatio']['x'])+'px',_0x4b413e=Math['floor'](_0x4b413e*this['sizeRatio']['y'])+'px',_0xd3326e=Math['floor'](_0xd3326e*this['sizeRatio']['x'])+'px',_0x147501=Math['floor'](_0x147501*this['sizeRatio']['y'])+'px'):(_0x1b1ebe=Math['floor'](_0x1b44ef+_0x1b1ebe*this['scaleRatioMultiplier']['x'])+'px',_0x4b413e=Math['floor'](_0x5c890f+_0x4b413e*this['scaleRatioMultiplier']['y'])+'px',_0xd3326e=Math['floor'](_0xd3326e*this['scaleRatioMultiplier']['x'])+'px',_0x147501=Math['floor'](_0x147501*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x49be91,{
'float':'left','position':'absolute','left':_0x1b1ebe,'top':_0x4b413e,'width':_0xd3326e,'height':_0x147501,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x7d486]['font-size']&&ig['domHandler']['css'](_0x49be91,{
'font-size':this['dynamicClickableEntityDivs'][_0x7d486]['font-size']*_0x3223b5+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x1459f4=!0x1,_0x1459f4=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x430ac6=this['domHandler']['getElementById']('#orientate'),_0x5080ec=this['domHandler']['getElementById']('#game');
_0x1459f4?(this['domHandler']['show'](_0x430ac6),this['domHandler']['hide'](_0x5080ec),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x5080ec),this['domHandler']['hide'](_0x430ac6),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x5f1eb3 in this['adsToResize']){
var _0x3739f4=ig['domHandler']['getElementById']('#'+_0x5f1eb3),_0x477666=ig['domHandler']['getElementById']('#'+_0x5f1eb3+'-Box'),_0x55e72a=(window['innerWidth']-this['adsToResize'][_0x5f1eb3]['box-width'])/0x2+'px',_0x38aa51=(window['innerHeight']-this['adsToResize'][_0x5f1eb3]['box-height'])/0x2+'px';
_0x3739f4&&ig['domHandler']['css'](_0x3739f4,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x477666&&ig['domHandler']['css'](_0x477666,{
'left':_0x55e72a,'top':_0x38aa51
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0xed0bf0){
_0xed0bf0['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x8ff4db){
_0x8ff4db['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x3fed41){
_0x3fed41['preventDefault']();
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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this)));
document['ontouchmove']=function(_0x4baf71){
window['scrollTo'](0x0,0x1);
_0x4baf71['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x38de22=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x151b5d='ontouchstart'in document['documentElement'];
if(_0x38de22&&_0x151b5d){
var _0x2fa2e5=_0x38de22=!0x1,_0x37dba=0x0,_0x733ed6=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x38de22=!0x0);

}catch(_0x4b9e14){

}try{
if(_0x38de22)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x446d02){

}_0x38de22=document['head']||document['body'];
_0x151b5d=document['createElement']('style');
_0x151b5d['type']='text/css';
_0x151b5d['styleSheet']?_0x151b5d['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x151b5d['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x38de22['appendChild'](_0x151b5d);
try{
addEventListener('test',null,{
get 'passive'(){
_0x2fa2e5=!0x0;

}
});

}catch(_0x1cf1ec){

}document['addEventListener']('touchstart',function(_0x385f0f){
0x1===_0x385f0f['touches']['length']&&(_0x37dba=_0x385f0f['touches'][0x0]['clientY'],_0x733ed6=0x0===window['pageYOffset']);

},!!_0x2fa2e5&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x47c176){
var _0x33dd29;
if(_0x33dd29=_0x733ed6){
_0x733ed6=!0x1;
_0x33dd29=_0x47c176['touches'][0x0]['clientY'];
var _0x432599=_0x33dd29-_0x37dba;
_0x33dd29=(_0x37dba=_0x33dd29,0x0<_0x432599);

}if(_0x33dd29)return _0x47c176['preventDefault']();

},!!_0x2fa2e5&&{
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
},'run':function(_0x3f0ec1,_0x501bbd){
if(this['apiAvailable'][_0x3f0ec1])this['apiAvailable'][_0x3f0ec1](_0x501bbd);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x269ea3){
this['debug']&&console['log']('play\x20sound\x20',_0x269ea3);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x44e68e){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x44e68e?this['stayMuteFlag']=!0x0:_0x44e68e&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x80290){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x80290?this['stayMuteFlag']=!0x1:_0x80290&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2ff347,_0x1eb898){
this['parent'](_0x2ff347,_0x1eb898);
for(var _0x597f04 in _0x2ff347)this['soundList'][_0x597f04]=_0x597f04,ig['music']['add'](_0x2ff347[_0x597f04]['path']+'.*',_0x597f04);
_0x1eb898&&_0x1eb898['loop']&&(ig['music']['loop']=_0x1eb898['loop']);

},'play':function(_0x77ef76){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x77ef76?ig['music']['play'](_0x77ef76):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x2be947){
console['log']('impactmusic:',_0x2be947);
ig['music']['volume']=0x0>_0x2be947?0x0:isNaN(_0x2be947)?0x1:0x1<_0x2be947?0x1:_0x2be947;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4d6a25){
this['parent'](_0x4d6a25);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x5dc514){
this['parent'](_0x5dc514);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x241ab3,_0x595cb2){
this['parent'](_0x241ab3,_0x595cb2);
for(var _0x2d01aa in _0x241ab3){
var _0x3dc370=new ig['Sound'](_0x241ab3[_0x2d01aa]['path']+'.*');
this['soundList'][_0x2d01aa]=_0x3dc370;

}
},'play':function(_0x2fec57){
this['stayMuteFlag']||('object'===typeof _0x2fec57?(console['log'](_0x2fec57+'\x20exists'),_0x2fec57['play']()):'string'===typeof _0x2fec57&&this['soundList'][_0x2fec57]['play']());

},'stop':function(_0x36ec62){
this['parent'](_0x36ec62);
_0x36ec62['stop']();

},'volume':function(_0x2bcf43){
ig['soundManager']['volume']=0x0>_0x2bcf43?0x0:isNaN(_0x2bcf43)?0x1:0x1<_0x2bcf43?0x1:_0x2bcf43;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x1fb238){
this['parent'](_0x1fb238);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x5dcca3){
this['parent'](_0x5dcca3);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x59eead,_0x37107d){
this['parent'](_0x59eead,_0x37107d);
for(var _0x52cd7c in _0x59eead){
var _0x53062c=_0x59eead[_0x52cd7c]['path'],_0x53062c=new Howl({
'src':[_0x53062c+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x53062c+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x52cd7c]=_0x53062c;

}
},'play':function(_0x1165e5){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x1165e5?_0x1165e5['play']():'string'===typeof _0x1165e5&&this['soundList'][_0x1165e5]['play']());

},'stop':function(_0x4bfc2a){
this['parent'](_0x4bfc2a);
'object'===typeof _0x4bfc2a?_0x4bfc2a['stop']():'string'===typeof _0x4bfc2a&&this['soundList'][_0x4bfc2a]['stop']();

},'volume':function(_0x4d29a6){
for(var _0x4c24b2 in this['soundList']){
if(0x0>_0x4d29a6){
this['soundList'][_0x4c24b2]['volume'](0x0);
break;

}isNaN(_0x4d29a6)?this['soundList'][_0x4c24b2]['volume'](0x1):0x1<_0x4d29a6?this['soundList'][_0x4c24b2]['volume'](0x1):this['soundList'][_0x4c24b2]['volume'](_0x4d29a6);

}
},'getVolume':function(){
for(var _0x2665be in this['soundList'])return this['soundList'][_0x2665be]['volume']();

},'mute':function(_0x206e05){
this['parent'](_0x206e05);
Howler['mute'](!0x0);

},'unmute':function(_0x3a6c16){
this['parent'](_0x3a6c16);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x10c180,_0x1d55c3){
this['parent'](_0x10c180,_0x1d55c3);
for(var _0xa833b0 in _0x10c180){
var _0x105b5f=_0x10c180[_0xa833b0]['path'],_0x105b5f=new Howl({
'src':[_0x105b5f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x105b5f+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0xa833b0]=_0x105b5f;

}
},'play':function(_0x668c00){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x668c00)this['bgmPlaying']=!0x0,_0x668c00['play']();
else if('string'===typeof _0x668c00)this['bgmPlaying']=!0x0,this['soundList'][_0x668c00]['play']();
else for(var _0x76b493 in this['soundList']){
this['soundList'][_0x76b493]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x4c11bd){
this['parent'](_0x4c11bd);
if(this['bgmPlaying']){
for(var _0x16d755 in this['soundList'])this['soundList'][_0x16d755]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x2c9188){
console['log']('howler',_0x2c9188);
for(var _0x1e7e2d in this['soundList']){
if(0x0>_0x2c9188){
this['soundList'][_0x1e7e2d]['volume'](0x0);
break;

}isNaN(_0x2c9188)?this['soundList'][_0x1e7e2d]['volume'](0x1):0x1<_0x2c9188?this['soundList'][_0x1e7e2d]['volume'](0x1):this['soundList'][_0x1e7e2d]['volume'](_0x2c9188);

}
},'getVolume':function(){
for(var _0x33af8a in this['soundList'])return this['soundList'][_0x33af8a]['volume']();

},'mute':function(_0x26198d){
this['parent'](_0x26198d);
Howler['mute'](!0x0);

},'unmute':function(_0x4f9280){
this['parent'](_0x4f9280);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x4a2aba,_0x5e75e5){
this['parent'](_0x4a2aba,_0x5e75e5);
for(var _0x1d11f5 in _0x4a2aba){
this['soundList'][_0x1d11f5]=_0x1d11f5;
var _0x4c8004=_0x4a2aba[_0x1d11f5]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x4c8004+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4c8004+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x4a2aba[_0x1d11f5]['startMp3'],'end':_0x4a2aba[_0x1d11f5]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x50a655){
console['log']('jukebox:',_0x50a655);
0x0>=_0x50a655?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x50a655)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x50a655?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x50a655);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x50701e){
this['parent'](_0x50701e);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x1d921b){
this['parent'](_0x1d921b);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x304731){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x33c820){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x7ae93e){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x304731));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x304731,this['initWebAudio'](_0x304731));

},'initWebAudio':function(_0x1eff8e){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x324fd2='start',_0x2f2d5e='stop',_0x22e8f0=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x22e8f0['start']&&(_0x324fd2='noteOn');
this['webaudio']['compatibility']['start']=_0x324fd2;
'function'!==typeof _0x22e8f0['stop']&&(_0x2f2d5e='noteOff');
this['webaudio']['compatibility']['stop']=_0x2f2d5e;
for(var _0x4113e7 in _0x1eff8e){
this['soundList'][_0x4113e7]=_0x4113e7;
var _0x2f2d5e=_0x1eff8e[_0x4113e7]['path'],_0x324fd2=_0x2f2d5e+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x25d5db=_0x2f2d5e+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x25d5db=_0x324fd2):(_0x2f2d5e=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2f2d5e['indexOf']('safari')&&-0x1>=_0x2f2d5e['indexOf']('chrome')&&(_0x25d5db=_0x324fd2),_0x2f2d5e['indexOf']('win64')&&(_0x25d5db=_0x324fd2));
var _0x40450f=new XMLHttpRequest();
_0x40450f['open']('GET',_0x25d5db,!0x0);
_0x40450f['responseType']='arraybuffer';
_0x40450f['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x40450f['response'],function(_0x13f3ea){
this['webaudio']['buffer']=_0x13f3ea;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x25d5db+'\x22.');

});

}['bind'](this);
_0x40450f['send']();
if(0x4==_0x40450f['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x30d374){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x1eff8e));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x37cc20=function(){
var _0x1cd5ba=webaudio['context'],_0x1a074a=_0x1cd5ba['createBuffer'](0x1,0x1,0x5622),_0xa87bd6=_0x1cd5ba['createBufferSource']();
_0xa87bd6['buffer']=_0x1a074a;
_0xa87bd6['connect'](_0x1cd5ba['destination']);
'undefined'===typeof _0xa87bd6['start']?_0xa87bd6['noteOn'](0x0):_0xa87bd6['start'](0x0);
setTimeout(function(){
(_0xa87bd6['playbackState']===_0xa87bd6['PLAYING_STATE']||_0xa87bd6['playbackState']===_0xa87bd6['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x37cc20,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x37cc20,!0x1);

}
},'initHTML5Audio':function(_0x116c09){
if(this['useHTML5Audio']&&this['audio']){
var _0xf71376=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0xf71376['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0xf71376['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xf71376['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xf71376['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xf71376['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0xf71376['canPlayType']('audio/x-m4a;
')||_0xf71376['canPlayType']('audio/m4a;
')||_0xf71376['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xf71376['canPlayType']('audio/x-mp4;
')||_0xf71376['canPlayType']('audio/mp4;
')||_0xf71376['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xf71376['canPlayType']('audio/webm;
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
for(var _0x41a042 in _0x116c09){
this['soundList'][_0x41a042]=_0x41a042;
var _0xa8af3b=_0x116c09[_0x41a042]['path'],_0xf71376=_0xa8af3b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xa8af3b=_0xa8af3b+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x52dff5=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x52dff5=_0xf71376:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x52dff5=_0xa8af3b);
if(_0x52dff5){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x52dff5=_0xa8af3b):(_0x116c09=navigator['userAgent']['toLowerCase'](),-0x1!=_0x116c09['indexOf']('safari')&&-0x1>=_0x116c09['indexOf']('chrome')&&(_0x52dff5=_0xa8af3b));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x52dff5;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x52dff5;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x38086a=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x38086a,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x38086a,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x39b3bb,_0x552205){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x552205&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x360f73='start',_0x2a7c53='stop',_0x504c3d=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x504c3d['start']&&(_0x360f73='noteOn');
this['webaudio']['compatibility']['start']=_0x360f73;
'function'!==typeof _0x504c3d['stop']&&(_0x2a7c53='noteOff');
this['webaudio']['compatibility']['stop']=_0x2a7c53;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x359a19){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x39b3bb||isNaN(_0x39b3bb))_0x39b3bb=0x0,this['pausedTime']&&(_0x39b3bb=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x39b3bb,this['webaudio']['buffer']['duration']-_0x39b3bb),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x39b3bb));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x39b3bb);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0xb9c147=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x39b3bb)&&(_0x39b3bb=0x0,this['pausedTime']&&(_0x39b3bb=this['pausedTime'])),_0x360f73=this['_duration']-_0x39b3bb,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x597431=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x597431;

}this['play']();

}['bind'](this),0x3e8*_0x360f73+this['playDelay']),0x4===_0xb9c147['readyState']||!_0xb9c147['readyState']&&navigator['isCocoonJS'])_0xb9c147['readyState']=0x4,_0xb9c147['currentTime']=_0x39b3bb,_0xb9c147['muted']=this['muteFlag']||_0xb9c147['muted'],_0xb9c147['volume']=this['_volume'],setTimeout(function(){
_0xb9c147['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x52279f=function(){
typeof('function'==this['play'])&&(this['play'](),_0xb9c147['removeEventListener']('canplaythrough',_0x52279f,!0x1));

}['bind'](this);
_0xb9c147['addEventListener']('canplaythrough',_0x52279f,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x3fa100=this['audio'];
0x4==_0x3fa100['readyState']&&(this['pausedTime']=_0x3fa100['currentTime'],_0x3fa100['currentTime']=0x0,_0x3fa100['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x1cde0b){
if(isNaN(_0x1cde0b)||null==_0x1cde0b)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x1cde0b,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2c29a7){
this['parent'](_0x2c29a7);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x253183){
this['parent'](_0x253183);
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
},'gameover':{
'path':'media/audio/sfx/gameover'
},'click':{
'path':'media/audio/sfx/click'
},'bubblein':{
'path':'media/audio/sfx/bubble-in'
},'bubblepop':{
'path':'media/audio/sfx/bubble-pop'
},'basketEffect':{
'path':'media/audio/sfx/bubbles'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':32.888,'startMp3':0x0,'endMp3':32.888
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

},'muteSFX':function(_0x2d56d4){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2d56d4);

},'muteBGM':function(_0x5a02de){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x5a02de);

},'unmuteSFX':function(_0x4811e5){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x4811e5);

},'unmuteBGM':function(_0x4ea2fe){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x4ea2fe);

},'muteAll':function(_0x30656f){
this['muteSFX'](_0x30656f);
this['muteBGM'](_0x30656f);

},'unmuteAll':function(_0x5ac0e8){
this['unlockWebAudio']();
this['unmuteSFX'](_0x5ac0e8);
this['unmuteBGM'](_0x5ac0e8);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x34aa68;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x484b55=this['bgmPlayer']['jukeboxPlayer'];
if(_0x484b55){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x34aa68=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x26d526=0.1;
ig['ua']['mobile']&&(_0x26d526=0.115,ig['ua']['android']&&(_0x26d526=0.45,_0x34aa68&&(_0x26d526=0.3)));
_0x484b55['settings']['spritemap']['music']&&(_0x34aa68=_0x484b55['settings']['spritemap']['music']['end']-_0x26d526,_0x484b55['getCurrentTime']()>=_0x34aa68&&(_0x34aa68=_0x484b55['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x484b55['play'](_0x34aa68,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x26d526)):_0x484b55['setCurrentTime'](_0x34aa68)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x34aa68=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x26d526=0.1,ig['ua']['mobile']&&(_0x26d526=0.115,ig['ua']['android']&&(_0x26d526=0.45,_0x34aa68&&(_0x26d526=0.3))),_0x484b55=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x484b55=0.05),ig['music']['currentTrack']&&(_0x34aa68=ig['music']['currentTrack']['duration']-_0x26d526,ig['music']['currentTrack']['currentTime']>=_0x34aa68&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x484b55,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x26d526)):ig['music']['currentTrack']['currentTime']=_0x484b55)));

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
var _0x268f28=null;
this['browserPrefixes']['forEach'](function(_0x14cfd3){
if(this['getHiddenPropertyName'](_0x14cfd3)in document)return _0x268f28=_0x14cfd3;

}['bind'](this));
return _0x268f28;

},'getHiddenPropertyName':function(_0xcf0ec9){
return _0xcf0ec9?_0xcf0ec9+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x368301){
return(_0x368301?_0x368301:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x58c362){
return _0x58c362?_0x58c362+'VisibilityState':'visibilityState';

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

},'focus':function(_0x1b6ebd){
window['focus']&&_0x1b6ebd&&window['focus']();

},'handleDelayedEvent':function(_0x472248){
if(!this['hasView']()||'pause'===_0x472248['type']||'pageHide'===_0x472248['type']||'blur'===_0x472248['type']||'focusout'===_0x472248['type']){
if('blur'===_0x472248['type']||'focusout'===_0x472248['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x472248);

}if('focus'===_0x472248['type']||'focusin'===_0x472248['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x472248);

},'startDelayedEventHandler':function(_0xccec30){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x19dd75){
this['handleDelayedEvent'](_0x19dd75);

}['bind'](this,_0xccec30),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0xccec30):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x27e560){
this['handleDelayedEvent'](_0x27e560);

}['bind'](this,_0xccec30),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0xccec30):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x2d76e0){
this['handleDelayedEvent'](_0x2d76e0);

}['bind'](this,_0xccec30),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0xccec30);

},'onChange':function(_0x1abc4b){
this['startDelayedEventHandler'](_0x1abc4b);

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

},'isSet':function(_0x207f7c){
return null!==this['get'](_0x207f7c);

},'initUnset':function(_0x3d4a3a,_0x6c3182){
null===this['get'](_0x3d4a3a)&&this['set'](_0x3d4a3a,_0x6c3182);

},'get':function(_0x2f2904){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x2f2904));

}catch(_0x3dfa4b){
return window['localStorage']['getItem'](_0x2f2904);

}
},'getInt':function(_0x401656){
return~~this['get'](_0x401656);

},'getFloat':function(_0x214e06){
return parseFloat(this['get'](_0x214e06));

},'getBool':function(_0x1b61a7){
return!!this['get'](_0x1b61a7);

},'key':function(_0x5d3016){
return this['isCapable']()?window['localStorage']['key'](_0x5d3016):null;

},'set':function(_0x641c87,_0x5e1636){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x641c87,JSON['stringify'](_0x5e1636));

}catch(_0xa1f4ed){
console['log'](_0xa1f4ed);

}
},'setHighest':function(_0x1f0ce8,_0x15281a){
_0x15281a>this['getFloat'](_0x1f0ce8)&&this['set'](_0x1f0ce8,_0x15281a);

},'remove':function(_0x585c13){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x585c13);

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
for(var _0x568ed3 in this['bindings']){
this[_0x568ed3]=_0x568ed3;
for(var _0x21e7e8=0x0;
_0x21e7e8<this['bindings'][_0x568ed3]['length'];
_0x21e7e8++)ig['input']['bind'](this['bindings'][_0x568ed3][_0x21e7e8],_0x568ed3);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
this['pos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']);
return this['pos']['clone']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x39ff3a in this['bindings']){
this[_0x39ff3a]=_0x39ff3a;
for(var _0x4f07dc=0x0;
_0x4f07dc<this['bindings'][_0x39ff3a]['length'];
_0x4f07dc++)ig['input']['bind'](this['bindings'][_0x39ff3a][_0x4f07dc],_0x39ff3a);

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
var _0x522697=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x522697&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x522697;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x353fbb){
return'object'==typeof _0x353fbb?_0x353fbb['pressed']:0x1==_0x353fbb;

},'buttonDown':function(_0x1990ba){
if(_0x1990ba=this['bindings'][_0x1990ba])this['states'][_0x1990ba]=!0x0,this['downLocks'][_0x1990ba]||(this['presses'][_0x1990ba]=!0x0,this['downLocks'][_0x1990ba]=!0x0);

},'buttonUp':function(_0x28eeae){
if((_0x28eeae=this['bindings'][_0x28eeae])&&this['downLocks'][_0x28eeae]&&!this['upLocks'][_0x28eeae])this['states'][_0x28eeae]=!0x1,this['releases'][_0x28eeae]=!0x0,this['upLocks'][_0x28eeae]=!0x0;

},'clearPressed':function(){
for(var _0xfb5d63 in this['releases'])this['states'][_0xfb5d63]=!0x1,this['downLocks'][_0xfb5d63]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x1b165b,_0x16a60d){
this['bindings'][_0x1b165b]=_0x16a60d;

},'unbind':function(_0x9a1c01){
this['releases'][this['bindings'][_0x9a1c01]]=!0x0;
this['bindings'][_0x9a1c01]=null;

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

},'state':function(_0x8a3f26){
return this['states'][_0x8a3f26];

},'pressed':function(_0x56368d){
return this['presses'][_0x56368d];

},'released':function(_0x99e4f3){
return this['releases'][_0x99e4f3];

},'clamp':function(_0x247685,_0x202b14,_0x319fb7){
return _0x247685<_0x202b14?_0x202b14:_0x247685>_0x319fb7?_0x319fb7:_0x247685;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x1aeb92 in this['bindings']){
for(var _0x2cf24d=!0x1,_0x2ca5b0=0x0;
_0x2ca5b0<this['list']['length'];
_0x2ca5b0++){
var _0x474934=this['list'][_0x2ca5b0];
if(_0x474934&&_0x474934['buttons']&&this['buttonPressed'](_0x474934['buttons'][_0x1aeb92])){
_0x2cf24d=!0x0;
break;

}
}_0x2cf24d?this['buttonDown'](_0x1aeb92):this['buttonUp'](_0x1aeb92);

}for(_0x2ca5b0=0x0;
_0x2ca5b0<this['list']['length'];
_0x2ca5b0++)if((_0x474934=this['list'][_0x2ca5b0])&&_0x474934['axes']){
_0x1aeb92=_0x474934['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x2cf24d=_0x474934['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x123ba2=_0x474934['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x474934=_0x474934['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x1aeb92)?0x0:_0x1aeb92;
this['leftStick']['y']+=isNaN(_0x2cf24d)?0x0:_0x2cf24d;
this['rightStick']['x']+=isNaN(_0x123ba2)?0x0:_0x123ba2;
this['rightStick']['y']+=isNaN(_0x474934)?0x0:_0x474934;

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
for(var _0x24dfe8 in this['bindings'])for(var _0x516ac1=0x0;
_0x516ac1<this['bindings'][_0x24dfe8]['length'];
_0x516ac1++)ig['gamepadInput']['bind'](this['bindings'][_0x24dfe8][_0x516ac1],_0x24dfe8);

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
for(var _0x2066a3=[],_0x16948=0x0;
_0x16948<ig['multitouchInput']['touches']['length'];
_0x16948++){
var _0x2b8524=ig['multitouchInput']['touches'][_0x16948];
_0x2066a3['push']({
'x':_0x2b8524['x'],'y':_0x2b8524['y']
});

}return _0x2066a3;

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

},'touchmove':function(_0x43d34c){
if(ig['ua']['touchDevice']){
var _0x570107=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3cff98=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x570107=ig['system']['scale']*(_0x570107/ ig['system']['realWidth']),_0x3cff98=ig['system']['scale']*(_0x3cff98/ ig['system']['realHeight']);
if(_0x43d34c['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x43d34c['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x481653={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x481653=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x39c602=0x0;
_0x39c602<_0x43d34c['touches']['length'];
_0x39c602++){
var _0x3a20ed=_0x43d34c['touches'][_0x39c602];
_0x3a20ed&&this['touches']['push']({
'x':(_0x3a20ed['clientX']-_0x481653['left'])/_0x570107,'y':(_0x3a20ed['clientY']-_0x481653['top'])/_0x3cff98
});

}
}else this['windowMove'](_0x43d34c);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xbb3d5a){

}
},'touchdown':function(_0x4f5bd4){
var _0xbb52a3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1ddfc8=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xbb52a3=ig['system']['scale']*(_0xbb52a3/ ig['system']['realWidth']),_0x1ddfc8=ig['system']['scale']*(_0x1ddfc8/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x4f5bd4);
else if(ig['ua']['touchDevice']&&_0x4f5bd4['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4f5bd4['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4f9e28={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f9e28=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x23c355=0x0;
_0x23c355<_0x4f5bd4['touches']['length'];
_0x23c355++){
var _0x4549eb=_0x4f5bd4['touches'][_0x23c355];
_0x4549eb&&this['touches']['push']({
'x':(_0x4549eb['clientX']-_0x4f9e28['left'])/_0xbb52a3,'y':(_0x4549eb['clientY']-_0x4f9e28['top'])/_0x1ddfc8
});

}
}
},'touchup':function(_0x59e03a){
var _0x1a7922=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x1a7922=ig['system']['scale']*(_0x1a7922/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x59e03a);
else{
this['lastEventUp']=_0x59e03a;
var _0x3c95e7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3c95e7=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x59e03a=(_0x59e03a['changedTouches'][0x0]['clientX']-_0x3c95e7['left'])/_0x1a7922;
for(_0x1a7922=0x0;
_0x1a7922<this['touches']['length'];
_0x1a7922++)this['touches'][_0x1a7922]['x']>=_0x59e03a-0x28&&this['touches'][_0x1a7922]['x']<=_0x59e03a+0x28&&this['touches']['splice'](_0x1a7922,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4abef2){

}
},'windowKeyDown':function(_0x4bd040){
var _0x59a781=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x554814=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x59a781=ig['system']['scale']*(_0x59a781/ ig['system']['realWidth']),_0x554814=ig['system']['scale']*(_0x554814/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x2985dc={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2985dc=ig['system']['canvas']['getBoundingClientRect']());
_0x4bd040=_0x4bd040['changedTouches']?_0x4bd040['changedTouches']:[_0x4bd040];
for(var _0x2aa8c6=0x0;
_0x2aa8c6<_0x4bd040['length'];
++_0x2aa8c6){
for(var _0x3512a3=_0x4bd040[_0x2aa8c6],_0x1c057c='undefined'!=typeof _0x3512a3['identifier']?_0x3512a3['identifier']:'undefined'!=typeof _0x3512a3['pointerId']?_0x3512a3['pointerId']:0x1,_0x59bf95=(_0x3512a3['clientX']-_0x2985dc['left'])/_0x59a781,_0x3512a3=(_0x3512a3['clientY']-_0x2985dc['top'])/_0x554814,_0x590b2e=0x0;
_0x590b2e<this['touches']['length'];
++_0x590b2e)this['touches'][_0x590b2e]['identifier']==_0x1c057c&&this['touches']['splice'](_0x590b2e,0x1);
this['touches']['push']({
'x':_0x59bf95,'y':_0x3512a3,'identifier':_0x1c057c
});

}for(_0x59a781=0x0;
_0x59a781<this['touches']['length'];
_0x59a781++);

}
},'windowKeyUp':function(_0x54f70f){
_0x54f70f='undefined'!=typeof _0x54f70f['identifier']?_0x54f70f['identifier']:'undefined'!=typeof _0x54f70f['pointerId']?_0x54f70f['pointerId']:0x1;
for(var _0xf231a3=0x0;
_0xf231a3<this['touches']['length'];
++_0xf231a3)this['touches'][_0xf231a3]['identifier']==_0x54f70f&&this['touches']['splice'](_0xf231a3,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x527b0d){

}
},'windowMove':function(_0x42ad8c){
var _0x2428a2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3c319c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2428a2=ig['system']['scale']*(_0x2428a2/ ig['system']['realWidth']),_0x3c319c=ig['system']['scale']*(_0x3c319c/ ig['system']['realHeight']),_0x1fdb58={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1fdb58=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x41f875='undefined'!=typeof _0x42ad8c['identifier']?_0x42ad8c['identifier']:'undefined'!=typeof _0x42ad8c['pointerId']?_0x42ad8c['pointerId']:0x1,_0x24d55b=0x0;
_0x24d55b<this['touches']['length'];
++_0x24d55b)if(this['touches'][_0x24d55b]['identifier']==_0x41f875){
var _0x114dc0=(_0x42ad8c['clientY']-_0x1fdb58['top'])/_0x3c319c;
this['touches'][_0x24d55b]['x']=(_0x42ad8c['clientX']-_0x1fdb58['left'])/_0x2428a2;
this['touches'][_0x24d55b]['y']=_0x114dc0;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x589508){

}
},'clear':function(){
for(var _0x4f8fe3=0x0;
_0x4f8fe3<this['released']['length'];
++_0x4f8fe3)this['released'][_0x4f8fe3]&&(this['released']['splice'](_0x4f8fe3,0x1),_0x4f8fe3--);

},'pollMultitouch':function(_0x5cd40f){
!this['multitouchCapable']&&0x1<_0x5cd40f&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x978d4d,_0x514d9a){
for(var _0x22cbb3=0x0;
_0x22cbb3<_0x514d9a['length'];
_0x22cbb3++)for(var _0x1aa02f=0x0;
_0x1aa02f<_0x978d4d['length'];
_0x1aa02f++)_0x978d4d[_0x1aa02f]['identifier']===_0x514d9a[_0x22cbb3]['identifier']&&(_0x978d4d['splice'](_0x1aa02f,0x1),_0x1aa02f--);

},'updateSizeProperties':function(){
var _0x1027af=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x10051c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x1027af/ ig['system']['realWidth']);
this['scaleY']=ig['system']['scale']*(_0x10051c/ ig['system']['realHeight']);

},'upgrade':function(_0x2215a7,_0x18020a,_0x3a1462){
var _0x4ce283={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4ce283=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x22b3ca=(_0x3a1462['clientX']-_0x4ce283['left'])/this['scaleX'],_0x4ce283=(_0x3a1462['clientY']-_0x4ce283['top'])/this['scaleY'],_0x3d1436=0x0;
_0x3d1436<_0x2215a7['length'];
_0x3d1436++)if(void 0x0!==typeof _0x2215a7[_0x3d1436]['identifier']&&void 0x0!==typeof _0x3a1462['identifier']&&_0x3a1462['identifier']===_0x2215a7[_0x3d1436]['identifier']){
_0x2215a7['splice'](_0x3d1436,0x1);
_0x18020a['push']({
'identifier':_0x3a1462['identifier'],'x':_0x22b3ca,'y':_0x4ce283
});
break;

}
},'updateArray':function(_0xf8b5de,_0x47b2ca){
var _0xb18787={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xb18787=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xcdbd33=(_0x47b2ca['clientX']-_0xb18787['left'])/this['scaleX'],_0xb18787=(_0x47b2ca['clientY']-_0xb18787['top'])/this['scaleY'],_0x3c173d=0x0;
_0x3c173d<_0xf8b5de['length'];
_0x3c173d++)if(void 0x0!==typeof _0xf8b5de[_0x3c173d]['identifier']&&void 0x0!==typeof _0x47b2ca['identifier']&&_0x47b2ca['identifier']===_0xf8b5de[_0x3c173d]['identifier']){
_0xf8b5de[_0x3c173d]['x']=_0xcdbd33;
_0xf8b5de[_0x3c173d]['y']=_0xb18787;
break;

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

},'initUnset':function(_0x1f307d,_0x6d271){
null===this['get'](_0x1f307d)&&this['set'](_0x1f307d,_0x6d271);

},'set':function(_0x9d85f2,_0x1ac9cc){
this['tempData'][_0x9d85f2]=JSON['stringify'](_0x1ac9cc);

},'setHighest':function(_0x14bb20,_0x4023d4){
_0x4023d4>this['getFloat'](_0x14bb20)&&this['set'](_0x14bb20,_0x4023d4);

},'get':function(_0x10dd4a){
return'undefined'==typeof this['tempData'][_0x10dd4a]?null:JSON['parse'](this['tempData'][_0x10dd4a]);

},'getInt':function(_0x400b8e){
return~~this['get'](_0x400b8e);

},'getFloat':function(_0x474ed7){
return parseFloat(this['get'](_0x474ed7));

},'getBool':function(_0x243ec8){
return!!this['get'](_0x243ec8);

},'isSet':function(_0x40a192){
return null!==this['get'](_0x40a192);

},'remove':function(_0x43383c){
delete this['tempData'][_0x43383c];

},'clear':function(){
this['tempData']={

};

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'version':'1.0.0','storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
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
window['localStorage']['setItem']('test','test'),window['localStorage']['removeItem']('test'),this['storage']=new ig['Storage']();

}catch(_0x1792af){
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

},'press':function(_0x3db1e3){
return ig['input']['pressed'](_0x3db1e3)||this['gamepad']&&this['gamepad']['press'](_0x3db1e3)?!0x0:!0x1;

},'held':function(_0xd952a0){
return ig['input']['state'](_0xd952a0)||this['gamepad']&&this['gamepad']['state'](_0xd952a0)?!0x0:!0x1;

},'release':function(_0x18d152){
return ig['input']['released'](_0x18d152)||this['gamepad']&&this['gamepad']['released'](_0x18d152)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x4c3eaa,_0x18c9b0,_0x1f9cce,_0x437963,_0x5acbc7){
return _0x4c3eaa['x']>_0x18c9b0+_0x437963||_0x4c3eaa['x']<_0x18c9b0||_0x4c3eaa['y']>_0x1f9cce+_0x5acbc7||_0x4c3eaa['y']<_0x1f9cce?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x18c2f8){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x37a715){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x37a715):null;

},'storageGet':function(_0x2002fb){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x2002fb):null;

},'storageSet':function(_0x3f3faa,_0x12b81a){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x3f3faa,_0x12b81a):null;

},'assert':function(_0x1c122b,_0x1bfcaf,_0x11b47d){
if(_0x1bfcaf!==_0x11b47d)throw'actualValue:'+_0x1bfcaf+'\x20not\x20equal\x20to\x20testValue:'+_0x11b47d+'\x20at\x20'+_0x1c122b;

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
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x1fd0e4=this['storage']['get'](this['storageName']);
if(null===_0x1fd0e4||'undefined'===typeof _0x1fd0e4)_0x1fd0e4=this['initData']();
for(var _0xae1ba2 in _0x1fd0e4)this['sessionData'][_0xae1ba2]=_0x1fd0e4[_0xae1ba2];
this['storage']['set'](this['storageName'],_0x1fd0e4);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x3e1164=this['storage']['get'](this['storageName']),_0x1bd6a8;
for(_0x1bd6a8 in _0x3e1164)_0x3e1164[_0x1bd6a8]=this['sessionData'][_0x1bd6a8];
this['storage']['set'](this['storageName'],_0x3e1164);

};
ig['Game']['prototype']['load']=function(_0x3da48e){
return this['storage']['get'](this['storageName'])[_0x3da48e];

};
ig['Game']['prototype']['save']=function(_0x266f75,_0x3574ad){
var _0x1f0803=this['storage']['get'](this['storageName']);
_0x1f0803[_0x266f75]=_0x3574ad;
this['storage']['set'](this['storageName'],_0x1f0803);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','resources':[new ig['Image']('media/graphics/backgrounds/grey-bg.png'),new ig['Image']('media/graphics/sprites/ingame.png'),new ig['Image']('media/graphics/tutorial/btn-yes.png'),new ig['Image']('media/graphics/tutorial/btn-no.png'),new ig['Image']('media/graphics/sprites/top-bar.png'),new ig['Image']('media/graphics/sprites/score-bg.png'),new ig['Image']('media/graphics/sprites/giftbox-bg.png'),new ig['Image']('media/graphics/sprites/popup-score.png')],'loadAssets':[{
'type':'image','name':'title-en','path':'media/graphics/sprites/title.png'
},{
'type':'image','name':'bg-en','path':'media/graphics/sprites/bg-en.png'
},{
'type':'image','name':'bgmain','path':'media/graphics/sprites/bg-main.jpg'
},{
'type':'image','name':'popup-pause','path':'media/graphics/sprites/paused.png'
},{
'type':'image','name':'popup-setting','path':'media/graphics/sprites/settings.png'
},{
'type':'image','name':'timebg','path':'media/graphics/sprites/time-bg.png'
},{
'type':'image','name':'result-header','path':'media/graphics/sprites/result.png'
},{
'type':'image','name':'result-panel','path':'media/graphics/sprites/result_panel.png'
},{
'type':'image','name':'score-bg','path':'media/graphics/sprites/score-bg.png'
},{
'type':'json','name':'ingame'
}],'_unloadedAtlas':[],'bg':new ig['Image']('media/graphics/sprites/bg-main.jpg'),'logo':new ig['Image']('media/graphics/sprites/title.png'),'loadBg':new ig['Image']('media/graphics/loading/loading-bg.png'),'loadBar':new ig['Image']('media/graphics/loading/loading-bar.png'),'loaderStatus':0x0,'init':function(_0x24c525,_0x4486e1){
for(var _0x54058f=0x0;
_0x54058f<this['loadAssets']['length'];
_0x54058f++){
var _0x433295=this['loadAssets'][_0x54058f];
_0x433295['loaded']=!0x1;
this['_unloadedAtlas']['push'](_0x433295);

}this['parent'](_0x24c525,_0x4486e1);
ig['apiHandler']['run']('MJSPreroll');

},'load':function(){
ig['system']['clear']('#000');
if(!this['resources']['length']){
if(!this['loadAssets']['length']){
this['end']();
return;

}this['loadingAssets']();

}for(var _0x2570ea=0x0;
_0x2570ea<this['resources']['length'];
_0x2570ea++)this['loadResource'](this['resources'][_0x2570ea]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

},'end':function(){
this['parent']();
this['loaderStatus']=this['_drawStatus']=0x1;
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['loaderStatus']=0x2;
ig['system']['setGame'](MyGame);

}):(this['loaderStatus']=0x2,ig['system']['setGame'](MyGame));
this['draw']();

},'tapToStartDiv':function(_0x5699e8){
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
\x20font-family:\x20'+fonts['font4']+';
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0xbbddf4){
console['log'](_0xbbddf4);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x5699e8&&_0x5699e8();

});

}
},'_loadCallback':function(_0x5a8431,_0x258d85){
if(_0x258d85){
for(var _0xbb2ba8=_0x5a8431['split']('.'),_0x5f4cee='',_0x37b0c0=0x0;
_0x37b0c0<_0xbb2ba8['length']-0x1;
_0x37b0c0++)_0x5f4cee+=_0xbb2ba8[_0x37b0c0];
_0x5f4cee=_0x5f4cee['split']('/');
_0x5f4cee=_0x5f4cee[_0x5f4cee['length']-0x1];
imgCache[_0x5f4cee]?imgCache[_0x5f4cee]['path']['img']=_0x5a8431:(imgCache[_0x5f4cee]={
'path':{
'img':'','json':''
}
},_0x37b0c0=_0xbb2ba8[_0xbb2ba8['length']-0x1],'png'==_0x37b0c0||'PNG'==_0x37b0c0||'jpg'==_0x37b0c0||'JPG'==_0x37b0c0?imgCache[_0x5f4cee]['path']['img']=_0x5a8431:imgCache[_0x5f4cee]['path'][_0xbb2ba8[_0xbb2ba8['length']-0x1]]=_0x5a8431);
this['_unloaded']['erase'](_0x5a8431);

}else throw'Failed\x20to\x20load\x20resource:\x20'+_0x5a8431;
this['status']=0x1-(this['_unloaded']['length']+this['_unloadedAtlas']['length'])/(this['resources']['length']+this['loadAssets']['length']);
0x0==this['_unloaded']['length']&&this['loadingAssets']();

},'loadingAssets':function(){
for(var _0x100bda=0x0;
_0x100bda<this['loadAssets']['length'];
_0x100bda++){
var _0x4cfab3=this['loadAssets'][_0x100bda],_0x4d83fd=null;
'image'==_0x4cfab3['type']?_0x4d83fd=this['imgLoaded']['bind'](this):'json'==_0x4cfab3['type']&&(_0x4cfab3['path']='',_0x4d83fd=this['jsonLoaded']['bind'](this));
ig['Asset'][_0x4cfab3['type']](_0x4cfab3['name'],_0x4cfab3['path'],_0x4d83fd);

}this['loadAssets']['length']||this['end']();

},'jsonLoaded':function(_0x35875f,_0x771a05){
if(_0x35875f){
for(var _0x55b685=0x0;
_0x55b685<this['_unloadedAtlas']['length'];
_0x55b685++)_0x35875f=this['_unloadedAtlas'][_0x55b685],_0x35875f['name']==_0x771a05&&(this['_unloadedAtlas'][_0x55b685]['loaded']=!0x0);
console['log']('Json\x20Loaded');

}else throw'Failed\x20to\x20load\x20atlas:\x20'+_0x771a05;
this['checkUnloadedAtlas']();

},'imgLoaded':function(_0x29b253,_0x4e8675){
if(_0x4e8675)for(var _0x3dff7b=0x0;
_0x3dff7b<this['_unloadedAtlas']['length'];
_0x3dff7b++)this['_unloadedAtlas'][_0x3dff7b]['path']==_0x29b253&&(this['_unloadedAtlas'][_0x3dff7b]['loaded']=!0x0);
else throw'Failed\x20to\x20load\x20image:\x20'+_0x29b253;
imageCache[_0x29b253]||(imageCache[_0x29b253]=ig['Image']['cache'][_0x29b253]);
this['checkUnloadedAtlas']();

},'checkUnloadedAtlas':function(){
for(var _0x5056e4=0x0,_0x1913ff=0x0;
_0x1913ff<this['_unloadedAtlas']['length'];
_0x1913ff++)this['_unloadedAtlas'][_0x1913ff]['loaded']&&_0x5056e4++;
this['status']=0x1-(this['_unloaded']['length']+(this['_unloadedAtlas']['length']-_0x5056e4))/(this['resources']['length']+this['loadAssets']['length']);
_0x5056e4==this['loadAssets']['length']&&setTimeout(this['end']['bind'](this),0xfa);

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
var _0x3f25f5=ig['system']['context'],_0x42975d=ig['system']['width'],_0x2785ea=ig['system']['height'],_0x5d43e1=_0x42975d/0x2,_0xe2c02c=_0x2785ea/0x2;
_0x3f25f5['save']();
_0x3f25f5['fillStyle']='black';
_0x3f25f5['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x154052=0x1;
_0x2785ea>_0x42975d&&(_0x154052=2.25);
_0x3f25f5['save']();
_0x3f25f5['translate'](ig['system']['getDrawPos'](_0x5d43e1),ig['system']['getDrawPos'](0x0));
_0x3f25f5['scale'](_0x154052,_0x154052);
this['bg']['draw'](-this['bg']['width']/0x2,-_0xe2c02c/0x2);
_0x3f25f5['restore']();
var _0xe2c02c=0.1*_0x2785ea,_0x154052=0.75,_0x5a2aef=0x1;
_0x2785ea>_0x42975d&&(_0x154052=0.5,_0xe2c02c=0.3*_0x2785ea,_0x5a2aef=0.7);
_0x42975d=_0xe2c02c+this['logo']['height']*_0x154052+0x3c;
_0x3f25f5['save']();
_0x3f25f5['translate'](ig['system']['getDrawPos'](_0x5d43e1),ig['system']['getDrawPos'](_0xe2c02c));
_0x3f25f5['scale'](_0x154052,_0x154052);
this['logo']['draw'](-this['logo']['width']/0x2,0x0);
_0x3f25f5['restore']();
_0x3f25f5['font']='30px\x20'+fonts['font4'];
_0x3f25f5['textAlign']='center';
_0x3f25f5['fillStyle']='black';
_0x3f25f5['fillText']('',_0x5d43e1,_0x42975d+0x18);
_0x3f25f5['save']();
_0x3f25f5['translate'](ig['system']['getDrawPos'](_0x5d43e1),ig['system']['getDrawPos'](_0x42975d+0x1e+0xa));
_0x3f25f5['scale'](_0x5a2aef,_0x5a2aef);
_0x5d43e1=-(this['loadBg']['width']/0x2);
this['loadBg']['draw'](_0x5d43e1,0x0);
this['loadBar']['draw'](_0x5d43e1+4.5,0x5,0x0,0x0,this['_drawStatus']*this['loadBar']['width'],this['loadBar']['height']);
_0x3f25f5['restore']();
_0x3f25f5['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3d6989){
for(var _0x141983=0x0;
_0x141983<this['length'];
++_0x141983)if(this[_0x141983]===_0x3d6989)return _0x141983;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x24a75e=[],_0x5d9892=0x0;
_0x5d9892<this['tweens']['length'];
_0x5d9892++)this['tweens'][_0x5d9892]['update'](),this['tweens'][_0x5d9892]['complete']||_0x24a75e['push'](this['tweens'][_0x5d9892]);
this['tweens']=_0x24a75e;

}
};
ig['Entity']['prototype']['tween']=function(_0x3c911a,_0xbfe9b2,_0x5ad1cb){
_0x3c911a=new ig['Tween'](this,_0x3c911a,_0xbfe9b2,_0x5ad1cb);
this['tweens']['push'](_0x3c911a);
return _0x3c911a;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x4e6e58=0x0;
_0x4e6e58<this['tweens']['length'];
_0x4e6e58++)this['tweens'][_0x4e6e58]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x419231=0x0;
_0x419231<this['tweens']['length'];
_0x419231++)this['tweens'][_0x419231]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x2b29e4){
for(var _0x1269a9=0x0;
_0x1269a9<this['tweens']['length'];
_0x1269a9++)this['tweens'][_0x1269a9]['stop'](_0x2b29e4);

};
ig['Tween']=function(_0x2c0b31,_0x1b35af,_0x45e00d,_0x5a6bae){
var _0x4452c2={

},_0x493925={

},_0x5baaf9={

},_0x49db78=0x0,_0x408255=!0x1,_0x51b647=!0x1,_0x5291fa=!0x1;
this['duration']=_0x45e00d;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x5a6bae);
this['loopNum']=this['loopCount'];
this['chain']=function(_0xb1e8e4){
_0x5291fa=_0xb1e8e4;

};
this['initEnd']=function(_0x5a6a05,_0xc5adae,_0x11c261){
if('object'!==typeof _0xc5adae[_0x5a6a05])_0x11c261[_0x5a6a05]=_0xc5adae[_0x5a6a05];
else for(subprop in _0xc5adae[_0x5a6a05])_0x11c261[_0x5a6a05]||(_0x11c261[_0x5a6a05]={

}),this['initEnd'](subprop,_0xc5adae[_0x5a6a05],_0x11c261[_0x5a6a05]);

};
this['initStart']=function(_0x117b9e,_0x47a57f,_0x2f4d1e,_0x45db18){
if('object'!==typeof _0x2f4d1e[_0x117b9e])'undefined'!==typeof _0x47a57f[_0x117b9e]&&(_0x45db18[_0x117b9e]=_0x2f4d1e[_0x117b9e]);
else for(subprop in _0x2f4d1e[_0x117b9e])_0x45db18[_0x117b9e]||(_0x45db18[_0x117b9e]={

}),'undefined'!==typeof _0x47a57f[_0x117b9e]&&this['initStart'](subprop,_0x47a57f[_0x117b9e],_0x2f4d1e[_0x117b9e],_0x45db18[_0x117b9e]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x49db78=0x0;
-0x1==_0x2c0b31['tweens']['indexOf'](this)&&_0x2c0b31['tweens']['push'](this);
_0x51b647=!0x0;
_0x408255=new ig['Timer']();
for(var _0x4788fe in _0x1b35af)this['initEnd'](_0x4788fe,_0x1b35af,_0x493925);
for(_0x4788fe in _0x493925)this['initStart'](_0x4788fe,_0x493925,_0x2c0b31,_0x4452c2),this['initDelta'](_0x4788fe,_0x5baaf9,_0x2c0b31,_0x493925);

};
this['initDelta']=function(_0x501d55,_0x4647d2,_0x5612ea,_0xcbb932){
if('object'!==typeof _0xcbb932[_0x501d55])_0x4647d2[_0x501d55]=_0xcbb932[_0x501d55]-_0x5612ea[_0x501d55];
else for(subprop in _0xcbb932[_0x501d55])_0x4647d2[_0x501d55]||(_0x4647d2[_0x501d55]={

}),this['initDelta'](subprop,_0x4647d2[_0x501d55],_0x5612ea[_0x501d55],_0xcbb932[_0x501d55]);

};
this['propUpdate']=function(_0x46fae5,_0x4cf4dc,_0x5838d0,_0x1e0be,_0x9b67bc){
if('object'!==typeof _0x5838d0[_0x46fae5])_0x4cf4dc[_0x46fae5]='undefined'!=typeof _0x5838d0[_0x46fae5]?_0x5838d0[_0x46fae5]+_0x1e0be[_0x46fae5]*_0x9b67bc:_0x4cf4dc[_0x46fae5];
else for(subprop in _0x5838d0[_0x46fae5])this['propUpdate'](subprop,_0x4cf4dc[_0x46fae5],_0x5838d0[_0x46fae5],_0x1e0be[_0x46fae5],_0x9b67bc);

};
this['propSet']=function(_0x2b3d64,_0x560402,_0x103190){
if('object'!==typeof _0x560402[_0x2b3d64])_0x103190[_0x2b3d64]=_0x560402[_0x2b3d64];
else for(subprop in _0x560402[_0x2b3d64])_0x103190[_0x2b3d64]||(_0x103190[_0x2b3d64]={

}),this['propSet'](subprop,_0x560402[_0x2b3d64],_0x103190[_0x2b3d64]);

};
this['update']=function(){
if(!_0x51b647)return!0x1;
if(this['delay']){
if(_0x408255['delta']()<this['delay'])return;
this['delay']=0x0;
_0x408255['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x281614=(_0x408255['delta']()+_0x49db78)/this['duration'],_0x281614=0x1<_0x281614?0x1:_0x281614,_0xa820cd=this['easing'](_0x281614);
for(property in _0x5baaf9)this['propUpdate'](property,_0x2c0b31,_0x4452c2,_0x5baaf9,_0xa820cd);
if(0x1<=_0x281614){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x5291fa&&_0x5291fa['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x4452c2)this['propSet'](property,_0x4452c2,_0x2c0b31);
_0x49db78=0x0;
_0x408255['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x281614={

};
_0xa820cd={

};
ig['merge'](_0x281614,_0x493925);
ig['merge'](_0xa820cd,_0x4452c2);
ig['merge'](_0x4452c2,_0x281614);
ig['merge'](_0x493925,_0xa820cd);
for(property in _0x493925)this['initDelta'](property,_0x5baaf9,_0x2c0b31,_0x493925);
_0x49db78=0x0;
_0x408255['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x408255&&_0x408255['delta']&&(_0x49db78+=_0x408255['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x408255&&_0x408255['reset']&&_0x408255['reset']();

};
this['stop']=function(_0x465559){
_0x465559&&(this['loop']=this['complete']=this['paused']=!0x1,_0x49db78+=_0x45e00d,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x3d2a06){
return _0x3d2a06;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x2dad54){
return _0x2dad54*_0x2dad54;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x17a732){
return-_0x17a732*(_0x17a732-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x1b20f0){
return 0x1>(_0x1b20f0*=0x2)?0.5*_0x1b20f0*_0x1b20f0:-0.5*(--_0x1b20f0*(_0x1b20f0-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x2c4ab8){
return _0x2c4ab8*_0x2c4ab8*_0x2c4ab8;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x23a78a){
return--_0x23a78a*_0x23a78a*_0x23a78a+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x39cbc9){
return 0x1>(_0x39cbc9*=0x2)?0.5*_0x39cbc9*_0x39cbc9*_0x39cbc9:0.5*((_0x39cbc9-=0x2)*_0x39cbc9*_0x39cbc9+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x47b5fb){
return _0x47b5fb*_0x47b5fb*_0x47b5fb*_0x47b5fb;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x59f45c){
return-(--_0x59f45c*_0x59f45c*_0x59f45c*_0x59f45c-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x5ad4e2){
return 0x1>(_0x5ad4e2*=0x2)?0.5*_0x5ad4e2*_0x5ad4e2*_0x5ad4e2*_0x5ad4e2:-0.5*((_0x5ad4e2-=0x2)*_0x5ad4e2*_0x5ad4e2*_0x5ad4e2-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x1ad4b5){
return _0x1ad4b5*_0x1ad4b5*_0x1ad4b5*_0x1ad4b5*_0x1ad4b5;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x35bd16){
return(_0x35bd16-=0x1)*_0x35bd16*_0x35bd16*_0x35bd16*_0x35bd16+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x53f437){
return 0x1>(_0x53f437*=0x2)?0.5*_0x53f437*_0x53f437*_0x53f437*_0x53f437*_0x53f437:0.5*((_0x53f437-=0x2)*_0x53f437*_0x53f437*_0x53f437*_0x53f437+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x1b999c){
return-Math['cos'](_0x1b999c*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x1c64bd){
return Math['sin'](_0x1c64bd*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x57ab92){
return-0.5*(Math['cos'](Math['PI']*_0x57ab92)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x2d6f2b){
return 0x0==_0x2d6f2b?0x0:Math['pow'](0x2,0xa*(_0x2d6f2b-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x22f819){
return 0x1==_0x22f819?0x1:-Math['pow'](0x2,-0xa*_0x22f819)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x4783fa){
return 0x0==_0x4783fa?0x0:0x1==_0x4783fa?0x1:0x1>(_0x4783fa*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x4783fa-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x4783fa-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x1ccab0){
return-(Math['sqrt'](0x1-_0x1ccab0*_0x1ccab0)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x153f96){
return Math['sqrt'](0x1- --_0x153f96*_0x153f96);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x26d7f9){
return 0x1>(_0x26d7f9/=0.5)?-0.5*(Math['sqrt'](0x1-_0x26d7f9*_0x26d7f9)-0x1):0.5*(Math['sqrt'](0x1-(_0x26d7f9-=0x2)*_0x26d7f9)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x34dcbe){
var _0x599c5f,_0x39e9b5=0.1,_0x282a52=0.4;
if(0x0==_0x34dcbe)return 0x0;
if(0x1==_0x34dcbe)return 0x1;
_0x282a52||(_0x282a52=0.3);
!_0x39e9b5||0x1>_0x39e9b5?(_0x39e9b5=0x1,_0x599c5f=_0x282a52/0x4):_0x599c5f=_0x282a52/(0x2*Math['PI'])*Math['asin'](0x1/_0x39e9b5);
return-(_0x39e9b5*Math['pow'](0x2,0xa*(_0x34dcbe-=0x1))*Math['sin'](0x2*(_0x34dcbe-_0x599c5f)*Math['PI']/_0x282a52));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x4a1258){
var _0x5a25aa,_0x522b06=0.1,_0x16a0be=0.4;
if(0x0==_0x4a1258)return 0x0;
if(0x1==_0x4a1258)return 0x1;
_0x16a0be||(_0x16a0be=0.3);
!_0x522b06||0x1>_0x522b06?(_0x522b06=0x1,_0x5a25aa=_0x16a0be/0x4):_0x5a25aa=_0x16a0be/(0x2*Math['PI'])*Math['asin'](0x1/_0x522b06);
return _0x522b06*Math['pow'](0x2,-0xa*_0x4a1258)*Math['sin'](0x2*(_0x4a1258-_0x5a25aa)*Math['PI']/_0x16a0be)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x2f4cc3){
var _0x2610ca,_0x4cc41c=0.1,_0x4ad81c=0.4;
if(0x0==_0x2f4cc3)return 0x0;
if(0x1==_0x2f4cc3)return 0x1;
_0x4ad81c||(_0x4ad81c=0.3);
!_0x4cc41c||0x1>_0x4cc41c?(_0x4cc41c=0x1,_0x2610ca=_0x4ad81c/0x4):_0x2610ca=_0x4ad81c/(0x2*Math['PI'])*Math['asin'](0x1/_0x4cc41c);
return 0x1>(_0x2f4cc3*=0x2)?-0.5*_0x4cc41c*Math['pow'](0x2,0xa*(_0x2f4cc3-=0x1))*Math['sin'](0x2*(_0x2f4cc3-_0x2610ca)*Math['PI']/_0x4ad81c):0.5*_0x4cc41c*Math['pow'](0x2,-0xa*(_0x2f4cc3-=0x1))*Math['sin'](0x2*(_0x2f4cc3-_0x2610ca)*Math['PI']/_0x4ad81c)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x5f4f33){
return _0x5f4f33*_0x5f4f33*(2.70158*_0x5f4f33-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x3a7554){
return(_0x3a7554-=0x1)*_0x3a7554*(2.70158*_0x3a7554+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x313b34){
return 0x1>(_0x313b34*=0x2)?0.5*_0x313b34*_0x313b34*(3.5949095*_0x313b34-2.5949095):0.5*((_0x313b34-=0x2)*_0x313b34*(3.5949095*_0x313b34+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x3c2db4){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x3c2db4);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x271e9e){
return(_0x271e9e/=0x1)<0x1/2.75?7.5625*_0x271e9e*_0x271e9e:_0x271e9e<0x2/2.75?7.5625*(_0x271e9e-=1.5/2.75)*_0x271e9e+0.75:_0x271e9e<2.5/2.75?7.5625*(_0x271e9e-=2.25/2.75)*_0x271e9e+0.9375:7.5625*(_0x271e9e-=2.625/2.75)*_0x271e9e+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x5c1778){
return 0.5>_0x5c1778?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x5c1778):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x5c1778-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x27e402,_0x35dfd1){
var _0x1a67d0=_0x27e402['length']-0x1,_0x2ae32c=_0x1a67d0*_0x35dfd1,_0x32faee=Math['floor'](_0x2ae32c),_0x36fdf4=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x35dfd1?_0x36fdf4(_0x27e402[0x0],_0x27e402[0x1],_0x2ae32c):0x1<_0x35dfd1?_0x36fdf4(_0x27e402[_0x1a67d0],_0x27e402[_0x1a67d0-0x1],_0x1a67d0-_0x2ae32c):_0x36fdf4(_0x27e402[_0x32faee],_0x27e402[_0x32faee+0x1>_0x1a67d0?_0x1a67d0:_0x32faee+0x1],_0x2ae32c-_0x32faee);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x3dc1df){
this['standing']=!0x1;
_0x3dc1df['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x3dc1df['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3dc1df['collision']['slope']){
var _0x2823fd=_0x3dc1df['collision']['slope'];
if(0x0<this['bounciness']){
var _0x126de0=this['vel']['x']*_0x2823fd['nx']+this['vel']['y']*_0x2823fd['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x2823fd['nx']*_0x126de0)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x2823fd['ny']*_0x126de0)*this['bounciness'];

}else _0x126de0=(this['vel']['x']*_0x2823fd['x']+this['vel']['y']*_0x2823fd['y'])/(_0x2823fd['x']*_0x2823fd['x']+_0x2823fd['y']*_0x2823fd['y']),this['vel']['x']=_0x2823fd['x']*_0x126de0,this['vel']['y']=_0x2823fd['y']*_0x126de0,_0x2823fd=Math['atan2'](_0x2823fd['x'],_0x2823fd['y']),_0x2823fd>this['slopeStanding']['min']&&_0x2823fd<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x3dc1df['pos']['x'];
this['pos']['y']=_0x3dc1df['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3b4c44){
for(var _0x23379b=0x0;
_0x23379b<this['length'];
++_0x23379b)if(this[_0x23379b]===_0x3b4c44)return _0x23379b;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x35a1d8){
this['_tweens']['push'](_0x35a1d8);

},'remove':function(_0x389e51){
_0x389e51=this['_tweens']['indexOf'](_0x389e51);
-0x1!==_0x389e51&&this['_tweens']['splice'](_0x389e51,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x1186e2=0x0,_0x149562=null;
_0x1186e2<this['_tweens']['length'];
)_0x149562=this['_tweens'][_0x1186e2],_0x149562['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x149562),_0x149562['pause']()),_0x1186e2++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x4eed1b=0x0;
_0x4eed1b<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x4eed1b]['resume'](),_0x4eed1b++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0xa2071b,_0x19be65){
if(0x0===this['_tweens']['length'])return!0x1;
var _0xfa36c8=0x0;
for(_0xa2071b=void 0x0!==_0xa2071b?_0xa2071b:ig['game']['tweens']['now']();
_0xfa36c8<this['_tweens']['length'];
)this['_tweens'][_0xfa36c8]['update'](_0xa2071b)||_0x19be65?_0xfa36c8++:this['_tweens']['splice'](_0xfa36c8,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x2590d0){
this['_object']=_0x2590d0;

},'to':function(_0x2d5d01,_0x5ea8e7){
this['_valuesEnd']=_0x2d5d01;
void 0x0!==_0x5ea8e7&&(this['_duration']=_0x5ea8e7);
return this;

},'start':function(_0x490541){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x490541?_0x490541:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x6ea889 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x6ea889]instanceof Array){
if(0x0===this['_valuesEnd'][_0x6ea889]['length'])continue;
this['_valuesEnd'][_0x6ea889]=[this['_object'][_0x6ea889]]['concat'](this['_valuesEnd'][_0x6ea889]);

}void 0x0!==this['_object'][_0x6ea889]&&(this['_valuesStart'][_0x6ea889]=this['_object'][_0x6ea889],!0x1===this['_valuesStart'][_0x6ea889]instanceof Array&&(this['_valuesStart'][_0x6ea889]*=0x1),this['_valuesStartRepeat'][_0x6ea889]=this['_valuesStart'][_0x6ea889]||0x0);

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
var _0x56ecb2=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x56ecb2;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x5daa28=0x0,_0x4d8e62=this['_chainedTweens']['length'];
_0x5daa28<_0x4d8e62;
_0x5daa28++)this['_chainedTweens'][_0x5daa28]['stop']();

},'delay':function(_0x286569){
this['_delayTime']=_0x286569;
return this;

},'repeat':function(_0x5f4610){
this['_repeat']=_0x5f4610;
return this;

},'repeatDelay':function(_0x55c85e){
this['_repeatDelayTime']=_0x55c85e;
return this;

},'yoyo':function(_0x3188d7){
this['_yoyo']=_0x3188d7;
return this;

},'easing':function(_0x2af05e){
this['_easingFunction']=_0x2af05e;
return this;

},'interpolation':function(_0x5894dc){
this['_interpolationFunction']=_0x5894dc;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x5794da){
this['_onStartCallback']=_0x5794da;
return this;

},'onUpdate':function(_0xf076cf){
this['_onUpdateCallback']=_0xf076cf;
return this;

},'onComplete':function(_0x120ce1){
this['_onCompleteCallback']=_0x120ce1;
return this;

},'onStop':function(_0x508df5){
this['_onStopCallback']=_0x508df5;
return this;

},'onPause':function(_0x3334e7){
this['_onPauseCallback']=_0x3334e7;
return this;

},'onResume':function(_0x497178){
this['_onResumeCallback']=_0x497178;
return this;

},'update':function(_0x41a0be){
var _0x321f36,_0x26d960,_0x5f3a29;
if(_0x41a0be<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x26d960=(_0x41a0be-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x26d960=0x1<_0x26d960?0x1:_0x26d960;
_0x5f3a29=this['_easingFunction'](_0x26d960);
for(_0x321f36 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x321f36]){
var _0xc7c3b0=this['_valuesStart'][_0x321f36]||0x0,_0x9b0bff=this['_valuesEnd'][_0x321f36];
_0x9b0bff instanceof Array?this['_object'][_0x321f36]=this['_interpolationFunction'](_0x9b0bff,_0x5f3a29):('string'===typeof _0x9b0bff&&(_0x9b0bff='+'===_0x9b0bff['charAt'](0x0)||'-'===_0x9b0bff['charAt'](0x0)?_0xc7c3b0+parseFloat(_0x9b0bff):parseFloat(_0x9b0bff)),'number'===typeof _0x9b0bff&&(this['_object'][_0x321f36]=_0xc7c3b0+(_0x9b0bff-_0xc7c3b0)*_0x5f3a29));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x5f3a29);
if(0x1===_0x26d960)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x321f36 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x321f36]&&(this['_valuesStartRepeat'][_0x321f36]=_valuesStartRepeat[_0x321f36]+parseFloat(_valuesEnd[_0x321f36])),this['_yoyo']&&(_0x26d960=this['_valuesStartRepeat'][_0x321f36],this['_valuesStartRepeat'][_0x321f36]=this['_valuesEnd'][_0x321f36],this['_valuesEnd'][_0x321f36]=_0x26d960),this['_valuesStart'][_0x321f36]=this['_valuesStartRepeat'][_0x321f36];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x41a0be+this['_repeatDelayTime']:_0x41a0be+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x41a0be=0x0;
for(_0x321f36=this['_chainedTweens']['length'];
_0x41a0be<_0x321f36;
_0x41a0be++)this['_chainedTweens'][_0x41a0be]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x6604ae=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x3cf4f2,_0x233ccb){
var _0x3fd274=_0x3cf4f2['length']-0x1,_0x1cae23=_0x3fd274*_0x233ccb,_0x3bd822=Math['floor'](_0x1cae23),_0x3009a3=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x233ccb?_0x3009a3(_0x3cf4f2[0x0],_0x3cf4f2[0x1],_0x1cae23):0x1<_0x233ccb?_0x3009a3(_0x3cf4f2[_0x3fd274],_0x3cf4f2[_0x3fd274-0x1],_0x3fd274-_0x1cae23):_0x3009a3(_0x3cf4f2[_0x3bd822],_0x3cf4f2[_0x3bd822+0x1>_0x3fd274?_0x3fd274:_0x3bd822+0x1],_0x1cae23-_0x3bd822);

},'Bezier':function(_0x1fd5a0,_0x1a8935){
for(var _0x401e01=0x0,_0x5c98a3=_0x1fd5a0['length']-0x1,_0x255899=Math['pow'],_0x437a5c=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x41c864=0x0;
_0x41c864<=_0x5c98a3;
_0x41c864++)_0x401e01+=_0x255899(0x1-_0x1a8935,_0x5c98a3-_0x41c864)*_0x255899(_0x1a8935,_0x41c864)*_0x1fd5a0[_0x41c864]*_0x437a5c(_0x5c98a3,_0x41c864);
return _0x401e01;

},'CatmullRom':function(_0x165e83,_0x44d91e){
var _0x1d3b59=_0x165e83['length']-0x1,_0x3428bb=_0x1d3b59*_0x44d91e,_0x3efd66=Math['floor'](_0x3428bb),_0x28ec8d=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x165e83[0x0]===_0x165e83[_0x1d3b59]?(0x0>_0x44d91e&&(_0x3efd66=Math['floor'](_0x3428bb=_0x1d3b59*(0x1+_0x44d91e))),_0x28ec8d(_0x165e83[(_0x3efd66-0x1+_0x1d3b59)%_0x1d3b59],_0x165e83[_0x3efd66],_0x165e83[(_0x3efd66+0x1)%_0x1d3b59],_0x165e83[(_0x3efd66+0x2)%_0x1d3b59],_0x3428bb-_0x3efd66)):0x0>_0x44d91e?_0x165e83[0x0]-(_0x28ec8d(_0x165e83[0x0],_0x165e83[0x0],_0x165e83[0x1],_0x165e83[0x1],-_0x3428bb)-_0x165e83[0x0]):0x1<_0x44d91e?_0x165e83[_0x1d3b59]-(_0x28ec8d(_0x165e83[_0x1d3b59],_0x165e83[_0x1d3b59],_0x165e83[_0x1d3b59-0x1],_0x165e83[_0x1d3b59-0x1],_0x3428bb-_0x1d3b59)-_0x165e83[_0x1d3b59]):_0x28ec8d(_0x165e83[_0x3efd66?_0x3efd66-0x1:0x0],_0x165e83[_0x3efd66],_0x165e83[_0x1d3b59<_0x3efd66+0x1?_0x1d3b59:_0x3efd66+0x1],_0x165e83[_0x1d3b59<_0x3efd66+0x2?_0x1d3b59:_0x3efd66+0x2],_0x3428bb-_0x3efd66);

},'Utils':{
'Linear':function(_0x2c29ca,_0x3fff8f,_0x2190ce){
return(_0x3fff8f-_0x2c29ca)*_0x2190ce+_0x2c29ca;

},'Bernstein':function(_0x190d79,_0x3ceabd){
var _0x373654=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x373654(_0x190d79)/_0x373654(_0x3ceabd)/_0x373654(_0x190d79-_0x3ceabd);

},'Factorial':function(_0x17621f){
var _0x14ece6=0x1;
if(_0x6604ae[_0x17621f])return _0x6604ae[_0x17621f];
for(var _0x14b9ef=_0x17621f;
0x1<_0x14b9ef;
_0x14b9ef--)_0x14ece6*=_0x14b9ef;
return _0x6604ae[_0x17621f]=_0x14ece6;

},'CatmullRom':function(_0x551c7e,_0x1432fb,_0x200a35,_0x4cc4ae,_0x396af1){
_0x551c7e=0.5*(_0x200a35-_0x551c7e);
_0x4cc4ae=0.5*(_0x4cc4ae-_0x1432fb);
var _0x234777=_0x396af1*_0x396af1;
return(0x2*_0x1432fb-0x2*_0x200a35+_0x551c7e+_0x4cc4ae)*_0x396af1*_0x234777+(-0x3*_0x1432fb+0x3*_0x200a35-0x2*_0x551c7e-_0x4cc4ae)*_0x234777+_0x551c7e*_0x396af1+_0x1432fb;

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

}var _0x28fa84=getQueryVariable('webview');
if(_0x28fa84)switch(_0x28fa84){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x28fa84=getQueryVariable('debug'))switch(_0x28fa84){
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
'init':function(_0x2b309d,_0x2aaff6){
this['game']=_0x2b309d;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x2aaff6);

},'loadLevel':function(_0x255360){
for(var _0x16a5fd in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x240b43=ig['domHandler']['getElementById']('#'+_0x16a5fd);
ig['domHandler']['hide'](_0x240b43);

}this['currentLevel']=_0x255360;
this['game']['loadLevel'](this['levels'][_0x255360]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x37b96a){
this['currentLevel']=_0x37b96a;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x37b96a]);
return!0x0;

},'append':function(_0x59898f){
newLevels=[];
return'object'===typeof _0x59898f?(_0x59898f['constructor']===[]['constructor']?newLevels=_0x59898f:newLevels[0x0]=_0x59898f,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x197ecc){
var _0x1c6351=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x197ecc&&(_0x1c6351=i);
return 0x0<=_0x1c6351?this['loadLevel'](_0x1c6351):!0x1;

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

},'isSet':function(_0x490399){
return null!==this['get'](_0x490399);

},'initUnset':function(_0x1f8d52,_0x5499a7){
null===this['get'](_0x1f8d52)&&this['set'](_0x1f8d52,_0x5499a7);

},'get':function(_0x296977){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x296977));

}catch(_0x1462b3){
return window['localStorage']['getItem'](_0x296977);

}
},'getInt':function(_0x42c79e){
return~~this['get'](_0x42c79e);

},'getFloat':function(_0x4e084a){
return parseFloat(this['get'](_0x4e084a));

},'getBool':function(_0x1f45b7){
return!!this['get'](_0x1f45b7);

},'key':function(_0x395608){
return this['isCapable']()?window['localStorage']['key'](_0x395608):null;

},'set':function(_0x245cb9,_0x160ef8){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x245cb9,JSON['stringify'](_0x160ef8));

}catch(_0x303f04){
console['log'](_0x303f04);

}
},'setHighest':function(_0xda020e,_0x28432b){
_0x28432b>this['getFloat'](_0xda020e)&&this['set'](_0xda020e,_0x28432b);

},'remove':function(_0xe4ce38){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0xe4ce38);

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

}catch(_0x3544a0){

}
},'requestFullscreen':function(){
var _0x3b955c=document['documentElement'];
_0x3b955c['requestFullscreen']?_0x3b955c['requestFullscreen']():_0x3b955c['webkitRequestFullscreen']?_0x3b955c['webkitRequestFullscreen']():_0x3b955c['mozRequestFullScreen']?_0x3b955c['mozRequestFullScreen']():_0x3b955c['msRequestFullscreen']?_0x3b955c['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x587545){
var _0x30012e=ig['Fullscreen']['divs'],_0xb81fe7;
for(_0xb81fe7 in _0x30012e)_0x30012e=ig['domHandler']['getElementById']('#'+_0xb81fe7),ig['domHandler']['hide'](_0x30012e);
return this['parent'](_0x587545);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x18faa9=ig['Fullscreen']['divs'],_0x4dfed6;
for(_0x4dfed6 in _0x18faa9){
var _0x100266=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x9affff=ig['domHandler']['getElementById']('#'+_0x4dfed6),_0x431db3=_0x18faa9[_0x4dfed6]['entity_pos_x'],_0x43c806=_0x18faa9[_0x4dfed6]['entity_pos_y'],_0x3e66d7=_0x18faa9[_0x4dfed6]['width'],_0x4b8911=_0x18faa9[_0x4dfed6]['height'],_0x480e20=ig['domHandler']['getElementById']('#canvas'),_0x480e20=ig['domHandler']['getOffsets'](_0x480e20);
ig['domHandler']['css'](_0x9affff,{
'float':'left','position':'absolute','left':Math['floor'](_0x480e20['left']+_0x431db3*_0x100266)+'px','top':Math['floor'](_0x480e20['top']+_0x43c806*_0x100266)+'px','width':Math['floor'](_0x3e66d7*_0x100266)+'px','height':Math['floor'](_0x4b8911*_0x100266)+'px','z-index':0x3
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x377ef3,_0x3610de,_0x5aeb4c){
this['parent'](_0x377ef3,_0x3610de,_0x5aeb4c);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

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
var _0x5926e1=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x5926e1?(ig['domHandler']['show'](_0x5926e1),ig['domHandler']['attr'](_0x5926e1,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x1dd66e,_0x4b6317){
_0x1dd66e=this['pos']['x'];
_0x4b6317=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x1dd66e&&this['prevPos']['y']===_0x4b6317)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x1dd66e,this['prevPos']['y']=_0x4b6317);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x1951a4=this['identifier'],_0x157319=this['invisImagePath'],_0x4fdeac=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4fdeac,'id',_0x1951a4);
ig['domHandler']['attr'](_0x4fdeac,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x5a4462=ig['domHandler']['create']('a'),_0x2a0745=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x2a0745,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x2a0745,'src',_0x157319);
_0x157319=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x4e5719=ig['domHandler']['getElementById']('#canvas'),_0x3a8474=ig['domHandler']['getOffsets'](_0x4e5719),_0x4e5719=_0x3a8474['left'],_0x3a8474=_0x3a8474['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x4e5719=Math['floor'](_0x4e5719+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3a8474=Math['floor'](_0x3a8474+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2c0612=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x157319=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x4e5719=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3a8474=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2c0612=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x157319=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x4e5719=ig['domHandler']['getElementById']('#canvas'),_0x3a8474=ig['domHandler']['getOffsets'](_0x4e5719),_0x4e5719=_0x3a8474['left'],_0x3a8474=_0x3a8474['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4e5719=Math['floor'](_0x4e5719+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3a8474=Math['floor'](_0x3a8474+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2c0612=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x157319=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4e5719=Math['floor'](_0x4e5719+this['pos']['x']*_0x157319)+'px',_0x3a8474=Math['floor'](_0x3a8474+this['pos']['y']*_0x157319)+'px',_0x2c0612=Math['floor'](this['size']['x']*_0x157319)+'px',_0x157319=Math['floor'](this['size']['y']*_0x157319)+'px');
ig['domHandler']['css'](_0x4fdeac,{
'float':'left','position':'absolute','left':_0x4e5719,'top':_0x3a8474,'width':_0x2c0612,'height':_0x157319,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x4fdeac,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x5a4462,_0x2a0745);
ig['domHandler']['appendChild'](_0x4fdeac,_0x5a4462);
ig['domHandler']['appendToBody'](_0x4fdeac);
ig['Fullscreen']['divs'][_0x1951a4]={

};
ig['Fullscreen']['divs'][_0x1951a4]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x1951a4]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x1951a4]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x1951a4]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-storage')['requires']('impact.game','plugins.io.storage-manager')['defines'](function(){
ig['Game']['inject']({
'loadAll':function(){
var _0x5ee0f0=this['storage']['get'](this['storageName']);
if(null===_0x5ee0f0||'undefined'===typeof _0x5ee0f0)_0x5ee0f0=this['initData']();
else{
try{
var _0x26f212=LZString['decompressFromUTF16'](_0x5ee0f0),_0x26f212=JSON['parse'](atob(_0x26f212));

}catch(_0x167701){
_0x26f212=this['initData']();

}_0x5ee0f0=_0x26f212;

}for(var _0x259a75 in _0x5ee0f0)this['sessionData'][_0x259a75]=_0x5ee0f0[_0x259a75];
this['saveAll']();

},'saveAll':function(){
var _0x54ff41=btoa(JSON['stringify'](this['sessionData'])),_0x54ff41=LZString['compressToUTF16'](_0x54ff41);
this['storage']['set'](this['storageName'],_0x54ff41);

},'load':function(_0x2c3193){
var _0x62576c=this['storage']['get'](this['storageName']);
try{
var _0x4c422d=LZString['decompressFromUTF16'](_0x62576c),_0x4c422d=JSON['parse'](atob(_0x4c422d));

}catch(_0x5c16a3){
_0x4c422d=this['initData']();

}this['sessionData'][_0x2c3193]=_0x4c422d[_0x2c3193];

},'save':function(_0x329563,_0x425b3f){
var _0x3ff72e=this['storage']['get'](this['storageName']);
try{
var _0x2ef2c7=LZString['decompressFromUTF16'](_0x3ff72e),_0x2ef2c7=JSON['parse'](atob(_0x2ef2c7));

}catch(_0x4839a5){
_0x2ef2c7=this['initData']();

}_0x3ff72e=_0x2ef2c7;
_0x3ff72e[_0x329563]=_0x425b3f;
_0x3ff72e=btoa(JSON['stringify'](_0x3ff72e));
_0x3ff72e=LZString['compressToUTF16'](_0x3ff72e);
this['storage']['set'](this['storageName'],_0x3ff72e);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.random-generator')['defines'](function(){
ig['RandomGenerator']=ig['Class']['extend']({
'init':function(_0x1121cc){
'undefined'===typeof _0x1121cc&&(_0x1121cc=[]);
this['c']=0x1;
this['s2']=this['s1']=this['s0']=0x0;
this['sow'](_0x1121cc);

},'sow':function(_0x1d7bac){
this['s0']=this['hash']('\x20');
this['s1']=this['hash'](this['s0']);
this['s2']=this['hash'](this['s1']);
this['c']=0x1;
if(_0x1d7bac)for(var _0x5a54ad=0x0;
_0x5a54ad<_0x1d7bac['length']&&null!=_0x1d7bac[_0x5a54ad];
_0x5a54ad++){
var _0x2ff1d6=_0x1d7bac[_0x5a54ad];
this['s0']-=this['hash'](_0x2ff1d6);
this['s0']+=~~(0x0>this['s0']);
this['s1']-=this['hash'](_0x2ff1d6);
this['s1']+=~~(0x0>this['s1']);
this['s2']-=this['hash'](_0x2ff1d6);
this['s2']+=~~(0x0>this['s2']);

}
},'rnd':function(){
var _0x1835d0=0x1fea77*this['s0']+2.3283064365386963e-10*this['c'];
this['c']=_0x1835d0|0x0;
this['s0']=this['s1'];
this['s1']=this['s2'];
return this['s2']=_0x1835d0-this['c'];

},'hash':function(_0x3443d8){
var _0x4d0cbb,_0x400ed2,_0x54723d;
_0x54723d=0xefc8249d;
_0x3443d8=_0x3443d8['toString']();
for(_0x400ed2=0x0;
_0x400ed2<_0x3443d8['length'];
_0x400ed2++)_0x54723d+=_0x3443d8['charCodeAt'](_0x400ed2),_0x4d0cbb=0.02519603282416938*_0x54723d,_0x54723d=_0x4d0cbb>>>0x0,_0x4d0cbb-=_0x54723d,_0x4d0cbb*=_0x54723d,_0x54723d=_0x4d0cbb>>>0x0,_0x4d0cbb-=_0x54723d,_0x54723d+=0x100000000*_0x4d0cbb;
return 2.3283064365386963e-10*(_0x54723d>>>0x0);

},'frac':function(){
return this['rnd']['apply'](this)+1.1102230246251565e-16*(0x200000*this['rnd']['apply'](this)|0x0);

},'realInRange':function(_0x26e0cb,_0x245b55){
return this['frac']()*(_0x245b55-_0x26e0cb)+_0x26e0cb;

},'integerInRange':function(_0xa79e67,_0x2bd870){
return Math['floor'](this['realInRange'](0x0,_0x2bd870-_0xa79e67+0x1)+_0xa79e67);

},'pick':function(_0x47d348){
var _0x8e56d7=this['integerInRange'](0x0,_0x47d348['length']-0x1);
return _0x47d348[_0x8e56d7];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.math-collection')['defines'](function(){
ig['MathCollection']=ig['Class']['extend']({
'DEG_TO_RAD':Math['PI']/0xb4,'RAD_TO_DEG':0xb4/Math['PI'],'degToRad':function(_0x58d5f5){
return _0x58d5f5*this['DEG_TO_RAD'];

},'radToDeg':function(_0x7abe65){
return _0x7abe65*this['RAD_TO_DEG'];

},'angleBetween':function(_0x3817a1,_0x1efa83,_0x3d17a8,_0x3d9500){
return Math['atan2'](_0x3d9500-_0x1efa83,_0x3d17a8-_0x3817a1);

},'angleBetweenPoints':function(_0x510bce,_0x5a274f){
return this['angleBetween'](_0x510bce['x'],_0x510bce['y'],_0x5a274f['x'],_0x5a274f['y']);

},'distance':function(_0x1a4dd6,_0x12e952,_0x1d842e,_0x1d83d5){
_0x1a4dd6-=_0x1d842e;
_0x12e952-=_0x1d83d5;
return Math['sqrt'](_0x1a4dd6*_0x1a4dd6+_0x12e952*_0x12e952);

},'rectContains':function(_0x134f97,_0x1722da,_0x23905c){
return 0x0>=_0x134f97['width']||0x0>=_0x134f97['height']?!0x1:_0x1722da>=_0x134f97['x']&&_0x1722da<_0x134f97['right']&&_0x23905c>=_0x134f97['y']&&_0x23905c<_0x134f97['bottom'];

},'rectIntersects':function(_0x3f0d4d,_0x108c41){
return 0x0>=_0x3f0d4d['width']||0x0>=_0x3f0d4d['height']||0x0>=_0x108c41['width']||0x0>=_0x108c41['height']?!0x1:!(_0x3f0d4d['right']<_0x108c41['x']||_0x3f0d4d['bottom']<_0x108c41['y']||_0x3f0d4d['x']>_0x108c41['right']||_0x3f0d4d['y']>_0x108c41['bottom']);

},'polygonContains':function(_0x47604b,_0x36d393,_0x17cebc){
for(var _0x2ef54c=!0x1,_0x107f0a=-0x1,_0x2afcaa=_0x47604b['points']['length']-0x1;
++_0x107f0a<_0x47604b['points']['length'];
_0x2afcaa=_0x107f0a){
var _0xff2bc2=_0x47604b['points'][_0x107f0a]['x'],_0xc76dbc=_0x47604b['points'][_0x107f0a]['y'],_0x53fbb3=_0x47604b['points'][_0x2afcaa]['x'],_0x2afcaa=_0x47604b['points'][_0x2afcaa]['y'];
if((_0xc76dbc<=_0x17cebc&&_0x17cebc<_0x2afcaa||_0x2afcaa<=_0x17cebc&&_0x17cebc<_0xc76dbc)&&_0x36d393<(_0x53fbb3-_0xff2bc2)*(_0x17cebc-_0xc76dbc)/(_0x2afcaa-_0xc76dbc)+_0xff2bc2)_0x2ef54c=!_0x2ef54c;

}return _0x2ef54c;

},'circleContains':function(_0x3a5013,_0x3bf5d1,_0x1cb56b){
return 0x0<_0x3a5013['radius']&&_0x3bf5d1>=_0x3a5013['left']&&_0x3bf5d1<=_0x3a5013['right']&&_0x1cb56b>=_0x3a5013['top']&&_0x1cb56b<=_0x3a5013['bottom']?(_0x3a5013['x']-_0x3bf5d1)*(_0x3a5013['x']-_0x3bf5d1)+(_0x3a5013['y']-_0x1cb56b)*(_0x3a5013['y']-_0x1cb56b)<=_0x3a5013['radius']*_0x3a5013['radius']:!0x1;

},'catmullRom':function(_0x5854e8,_0x1a25ea,_0x2f98d7,_0x123b6e,_0x5c2d5b){
_0x5854e8=0.5*(_0x2f98d7-_0x5854e8);
_0x123b6e=0.5*(_0x123b6e-_0x1a25ea);
var _0x47d3cb=_0x5c2d5b*_0x5c2d5b;
return(0x2*_0x1a25ea-0x2*_0x2f98d7+_0x5854e8+_0x123b6e)*_0x5c2d5b*_0x47d3cb+(-0x3*_0x1a25ea+0x3*_0x2f98d7-0x2*_0x5854e8-_0x123b6e)*_0x47d3cb+_0x5854e8*_0x5c2d5b+_0x1a25ea;

},'catmullRomInterpolation':function(_0x46a210,_0x5cf736){
var _0x1769cb=_0x46a210['length']-0x1,_0x16a858=_0x1769cb*_0x5cf736,_0x4d16a9=Math['floor'](_0x16a858);
return _0x46a210[0x0]===_0x46a210[_0x1769cb]?(0x0>_0x5cf736&&(_0x4d16a9=Math['floor'](_0x16a858=_0x1769cb*(0x1+_0x5cf736))),this['catmullRom'](_0x46a210[(_0x4d16a9-0x1+_0x1769cb)%_0x1769cb],_0x46a210[_0x4d16a9],_0x46a210[(_0x4d16a9+0x1)%_0x1769cb],_0x46a210[(_0x4d16a9+0x2)%_0x1769cb],_0x16a858-_0x4d16a9)):0x0>_0x5cf736?_0x46a210[0x0]-(this['catmullRom'](_0x46a210[0x0],_0x46a210[0x0],_0x46a210[0x1],_0x46a210[0x1],-_0x16a858)-_0x46a210[0x0]):0x1<_0x5cf736?_0x46a210[_0x1769cb]-(this['catmullRom'](_0x46a210[_0x1769cb],_0x46a210[_0x1769cb],_0x46a210[_0x1769cb-0x1],_0x46a210[_0x1769cb-0x1],_0x16a858-_0x1769cb)-_0x46a210[_0x1769cb]):this['catmullRom'](_0x46a210[_0x4d16a9?_0x4d16a9-0x1:0x0],_0x46a210[_0x4d16a9],_0x46a210[_0x1769cb<_0x4d16a9+0x1?_0x1769cb:_0x4d16a9+0x1],_0x46a210[_0x1769cb<_0x4d16a9+0x2?_0x1769cb:_0x4d16a9+0x2],_0x16a858-_0x4d16a9);

},'factorial':function(_0x58de57){
if(0x0===_0x58de57)return 0x1;
for(var _0x33b45c=_0x58de57;
--_0x58de57;
)_0x33b45c*=_0x58de57;
return _0x33b45c;

},'bernstein':function(_0x5152af,_0x1747b7){
return this['factorial'](_0x5152af)/this['factorial'](_0x1747b7)/this['factorial'](_0x5152af-_0x1747b7);

},'bezierInterpolation':function(_0x21da7a,_0x46e00b){
for(var _0x3a2193=0x0,_0x2e3e1a=_0x21da7a['length']-0x1,_0x4c86fd=0x0;
_0x4c86fd<=_0x2e3e1a;
_0x4c86fd++)_0x3a2193+=Math['pow'](0x1-_0x46e00b,_0x2e3e1a-_0x4c86fd)*Math['pow'](_0x46e00b,_0x4c86fd)*_0x21da7a[_0x4c86fd]*this['bernstein'](_0x2e3e1a,_0x4c86fd);
return _0x3a2193;

},'linear':function(_0x5a005e,_0x4b2c97,_0x8c5805){
return(_0x4b2c97-_0x5a005e)*_0x8c5805+_0x5a005e;

},'linearInterpolation':function(_0x49325a,_0x4d586f){
var _0x329938=_0x49325a['length']-0x1,_0x5a8906=_0x329938*_0x4d586f,_0x21ab3c=Math['floor'](_0x5a8906);
return 0x0>_0x4d586f?this['linear'](_0x49325a[0x0],_0x49325a[0x1],_0x5a8906):0x1<_0x4d586f?this['linear'](_0x49325a[_0x329938],_0x49325a[_0x329938-0x1],_0x329938-_0x5a8906):this['linear'](_0x49325a[_0x21ab3c],_0x49325a[_0x21ab3c+0x1>_0x329938?_0x329938:_0x21ab3c+0x1],_0x5a8906-_0x21ab3c);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-debug')['defines'](function(){
ig['CustomDebug']=ig['Class']['extend']({
'init':function(){

},'rect':function(_0x59aedc,_0x40c1c0,_0x2296c6,_0xf0f825){
var _0x3bd6f6=ig['system']['context'];
_0x3bd6f6['save']();
_0x3bd6f6['globalAlpha']=_0x2296c6;
_0xf0f825&&(_0x3bd6f6['strokeStyle']=_0xf0f825['fill'],_0x3bd6f6['lineWidth']=_0xf0f825['lineWidth'],_0x3bd6f6['strokeRect'](_0x59aedc['x'],_0x59aedc['y'],_0x59aedc['width'],_0x59aedc['height']));
_0x3bd6f6['fillStyle']=_0x40c1c0;
_0x3bd6f6['fillRect'](_0x59aedc['x'],_0x59aedc['y'],_0x59aedc['width'],_0x59aedc['height']);
_0x3bd6f6['restore']();

},'circle':function(_0x8d4147,_0x5a83cd,_0x492b4a,_0x1aa4c4){
var _0x25e675=ig['system']['context'];
_0x25e675['save']();
_0x25e675['globalAlpha']=_0x492b4a;
_0x25e675['beginPath']();
_0x25e675['arc'](_0x8d4147['x'],_0x8d4147['y'],_0x8d4147['radius'],0x0,0x2*Math['PI'],!0x1);
_0x1aa4c4&&(_0x25e675['strokeStyle']=_0x1aa4c4['fill'],_0x25e675['lineWidth']=_0x1aa4c4['lineWidth'],_0x25e675['stroke']());
_0x25e675['fillStyle']=_0x5a83cd;
_0x25e675['fill']();
_0x25e675['restore']();

},'polygon':function(_0x3388ec,_0x1b953e,_0x1542ba,_0x27f07a){
if(_0x3388ec['points']&&0x0!=_0x3388ec['points']['length']){
var _0x4654d1=ig['system']['context'];
_0x4654d1['save']();
_0x4654d1['globalAlpha']=_0x1542ba;
_0x4654d1['beginPath']();
_0x1542ba=_0x3388ec['points'][0x0];
_0x4654d1['moveTo'](_0x1542ba['x'],_0x1542ba['y']);
_0x3388ec=_0x3388ec['points'];
for(var _0xcfbcc3=0x1;
_0xcfbcc3<_0x3388ec['length'];
_0xcfbcc3++)_0x1542ba=_0x3388ec[_0xcfbcc3],_0x4654d1['lineTo'](_0x1542ba['x'],_0x1542ba['y']);
_0x4654d1['closePath']();
_0x27f07a&&(_0x4654d1['strokeStyle']=_0x27f07a['fill'],_0x4654d1['lineWidth']=_0x27f07a['lineWidth'],_0x4654d1['stroke']());
_0x4654d1['fillStyle']=_0x1b953e;
_0x4654d1['fill']();
_0x4654d1['restore']();

}
},'satPolygon':function(_0x49cc49,_0x1f1d61,_0x15f4fe,_0x29e867){
var _0x20041e=ig['system']['context'];
_0x20041e['save']();
_0x20041e['globalAlpha']=_0x15f4fe;
_0x20041e['beginPath']();
_0x15f4fe=_0x49cc49['pointList'][0x0];
_0x20041e['moveTo'](_0x15f4fe['x'],_0x15f4fe['y']);
_0x49cc49=_0x49cc49['pointList'];
for(var _0x888efd=0x1;
_0x888efd<_0x49cc49['length'];
_0x888efd++)_0x15f4fe=_0x49cc49[_0x888efd],_0x20041e['lineTo'](_0x15f4fe['x'],_0x15f4fe['y']);
_0x20041e['closePath']();
_0x29e867&&(_0x20041e['strokeStyle']=_0x29e867['fill'],_0x20041e['lineWidth']=_0x29e867['lineWidth'],_0x20041e['stroke']());
_0x20041e['fillStyle']=_0x1f1d61;
_0x20041e['fill']();
_0x20041e['restore']();

},'satCircle':function(_0xebc4ad,_0x1a15ae,_0x42452c,_0x3b84f8){
var _0x491337=ig['system']['context'];
_0x491337['save']();
_0x491337['globalAlpha']=_0x42452c;
_0x491337['beginPath']();
_0x491337['arc'](_0xebc4ad['center']['x'],_0xebc4ad['center']['y'],_0xebc4ad['radius'],0x0,0x2*Math['PI'],!0x1);
_0x3b84f8&&(ctx['strokeStyle']=_0x3b84f8['fill'],ctx['lineWidth']=_0x3b84f8['lineWidth'],ctx['stroke']());
_0x491337['fillStyle']=_0x1a15ae;
_0x491337['fill']();
_0x491337['restore']();

},'roundRect':function(_0x26e735,_0x149cc0,_0x44d5ef,_0x3f137c){
var _0x456bfb=ig['system']['context'];
_0x456bfb['save']();
_0x456bfb['beginPath']();
_0x456bfb['moveTo'](_0x26e735['x']+_0x26e735['radius'],_0x26e735['y']);
_0x456bfb['lineTo'](_0x26e735['x']+_0x26e735['width']-_0x26e735['radius'],_0x26e735['y']);
_0x456bfb['quadraticCurveTo'](_0x26e735['x']+_0x26e735['width'],_0x26e735['y'],_0x26e735['x']+_0x26e735['width'],_0x26e735['y']+_0x26e735['radius']);
_0x456bfb['lineTo'](_0x26e735['x']+_0x26e735['width'],_0x26e735['y']+_0x26e735['height']-_0x26e735['radius']);
_0x456bfb['quadraticCurveTo'](_0x26e735['x']+_0x26e735['width'],_0x26e735['y']+_0x26e735['height'],_0x26e735['x']+_0x26e735['width']-_0x26e735['radius'],_0x26e735['y']+_0x26e735['height']);
_0x456bfb['lineTo'](_0x26e735['x']+_0x26e735['radius'],_0x26e735['y']+_0x26e735['height']);
_0x456bfb['quadraticCurveTo'](_0x26e735['x'],_0x26e735['y']+_0x26e735['height'],_0x26e735['x'],_0x26e735['y']+_0x26e735['height']-_0x26e735['radius']);
_0x456bfb['lineTo'](_0x26e735['x'],_0x26e735['y']+_0x26e735['radius']);
_0x456bfb['quadraticCurveTo'](_0x26e735['x'],_0x26e735['y'],_0x26e735['x']+_0x26e735['radius'],_0x26e735['y']);
_0x456bfb['closePath']();
_0x456bfb['globalAlpha']=_0x44d5ef;
_0x3f137c&&(_0x456bfb['strokeStyle']=_0x3f137c['fill'],_0x456bfb['lineWidth']=_0x3f137c['lineWidth'],_0x456bfb['stroke']());
_0x456bfb['fillStyle']=_0x149cc0;
_0x456bfb['fill']();
_0x456bfb['restore']();

},'halfCircleRect':function(_0x38a44c,_0x197fa9,_0xbb4ff8,_0x367b04){
var _0xccfe98=ig['system']['context'];
_0xccfe98['save']();
_0xccfe98['beginPath']();
var _0x4b9034=_0x38a44c['x']+_0x38a44c['radius']+_0x38a44c['tipRad'],_0x6c5770=_0x38a44c['width']-0x2*_0x38a44c['radius']-0x2*_0x38a44c['tipRad'];
_0xccfe98['moveTo'](_0x4b9034,_0x38a44c['y']);
_0xccfe98['lineTo'](_0x4b9034+_0x6c5770,_0x38a44c['y']);
var _0x402407=_0x38a44c['x']+_0x38a44c['width'],_0x2c541f=_0x38a44c['y']+_0x38a44c['height']/0x2,_0x19b50b=_0x4b9034+_0x6c5770+_0x38a44c['tipRad'],_0x47c353=_0x38a44c['y'],_0x41e5bf=ig['game']['math']['angleBetween'](_0x19b50b,_0x47c353,_0x402407,_0x2c541f),_0x59afba=_0x19b50b+Math['cos'](_0x41e5bf)*_0x38a44c['tipRad'],_0x41e5bf=_0x47c353+Math['sin'](_0x41e5bf)*_0x38a44c['tipRad'];
_0xccfe98['quadraticCurveTo'](_0x19b50b,_0x47c353,_0x59afba,_0x41e5bf);
_0x47c353=_0x38a44c['y']+_0x38a44c['height'];
_0x41e5bf=ig['game']['math']['angleBetween'](_0x19b50b,_0x47c353,_0x402407,_0x2c541f);
_0x59afba=_0x19b50b+Math['cos'](_0x41e5bf)*_0x38a44c['tipRad'];
_0x41e5bf=_0x47c353+Math['sin'](_0x41e5bf)*_0x38a44c['tipRad'];
_0xccfe98['quadraticCurveTo'](_0x402407,_0x2c541f,_0x59afba,_0x41e5bf);
_0xccfe98['quadraticCurveTo'](_0x19b50b,_0x47c353,_0x4b9034+_0x6c5770,_0x38a44c['y']+_0x38a44c['height']);
_0x402407=_0x38a44c['y']+_0x38a44c['height'];
_0xccfe98['lineTo'](_0x4b9034,_0x402407);
_0x6c5770=_0x4b9034-_0x38a44c['tipRad'];
_0x47c353=ig['game']['math']['angleBetween'](_0x6c5770,_0x402407,_0x38a44c['x'],_0x2c541f);
_0x19b50b=_0x6c5770+Math['cos'](_0x47c353)*_0x38a44c['tipRad'];
_0x47c353=_0x402407+Math['sin'](_0x47c353)*_0x38a44c['tipRad'];
_0xccfe98['quadraticCurveTo'](_0x6c5770,_0x402407,_0x19b50b,_0x47c353);
_0x402407=_0x38a44c['y'];
_0x47c353=ig['game']['math']['angleBetween'](_0x6c5770,_0x402407,_0x38a44c['x'],_0x2c541f);
_0x19b50b=_0x6c5770+Math['cos'](_0x47c353)*_0x38a44c['tipRad'];
_0x47c353=_0x402407+Math['sin'](_0x47c353)*_0x38a44c['tipRad'];
_0xccfe98['quadraticCurveTo'](_0x38a44c['x'],_0x2c541f,_0x19b50b,_0x47c353);
_0xccfe98['quadraticCurveTo'](_0x6c5770,_0x402407,_0x4b9034,_0x38a44c['y']);
_0xccfe98['globalAlpha']=_0xbb4ff8;
_0x367b04&&(_0xccfe98['strokeStyle']=_0x367b04['fill'],_0xccfe98['lineWidth']=_0x367b04['lineWidth'],_0xccfe98['stroke']());
_0xccfe98['fillStyle']=_0x197fa9;
_0xccfe98['fill']();
_0xccfe98['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-signal')['defines'](function(){
ig['AddSignal']=ig['Class']['extend']({
'init':function(_0xacd6a0){
this['events']=[];
this['bindObject']=_0xacd6a0;

},'add':function(_0x160124,_0x2dbde0){
if('function'!==typeof _0x160124)throw'Argument\x20not\x20a\x20function';
this['events']['push'](_0x160124['bind'](_0x2dbde0));

},'dispatch':function(){
for(var _0x2838f2=0x0;
_0x2838f2<this['events']['length'];
_0x2838f2++)(0x0,this['events'][_0x2838f2])(this['bindObject']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.time-event')['requires']('plugins.addon.add-signal')['defines'](function(){
ig['CustomTime']=ig['Class']['extend']({
'init':function(){
this['_desiredFps']=0x3c;
this['physicsElapsed']=0x1/0x3c;
this['physicsElapsedMS']=0x3e8*this['physicsElapsed'];

},'setTime':function(_0x238b4c){
this['_desiredFps']=_0x238b4c;
this['physicsElapsed']=0x1/_0x238b4c;
this['physicsElapsedMS']=0x3e8*this['physicsElapsed'];

},'update':function(){
var _0x32ba58=0x1/ ig['system']['tick'];
_0x32ba58!=this['_desiredFps']&&this['setTime'](_0x32ba58);

}
});
ig['TimeEvent']=ig['Class']['extend']({
'events':[],'add':function(_0x1903d9,_0x426f4d,_0x2e7038,_0x3699ff){
_0x1903d9={
'curTime':0x0,'duration':_0x1903d9,'callFunction':_0x426f4d,'bindObject':null,'isLooping':_0x3699ff?_0x3699ff:!0x1,'timer':new ig['Timer'](),'loopCount':0x0,'isPaused':!0x1
};
_0x1903d9['callFunction']=new ig['AddSignal'](_0x1903d9);
_0x1903d9['callFunction']['add'](_0x426f4d,_0x2e7038);
_0x1903d9['bindObject']=_0x2e7038;
this['events']['push'](_0x1903d9);
return _0x1903d9;

},'pauseAll':function(){
for(var _0x4db90d=0x0;
_0x4db90d<this['events']['length'];
_0x4db90d++)this['events'][_0x4db90d]['isPaused']=!0x0;

},'resumeAll':function(){
for(var _0x3f2fb6=0x0;
_0x3f2fb6<this['events']['length'];
_0x3f2fb6++){
var _0x5c548c=this['events'][_0x3f2fb6];
_0x5c548c['timer']=new ig['Timer']();
_0x5c548c['isPaused']=!0x1;

}
},'pause':function(_0x1761de){
_0x1761de['isPaused']=!0x0;

},'resume':function(_0x2173c6){
_0x2173c6['timer']=new ig['Timer']();
_0x2173c6['isPaused']=!0x1;

},'remove':function(_0x2ad680){
_0x2ad680=this['events']['indexOf'](_0x2ad680);
0x0>_0x2ad680||this['events']['splice'](_0x2ad680,0x1);

},'removeAll':function(){
this['events']=[];

},'updateEvent':function(_0x245908){
!_0x245908['isPaused']&&_0x245908['curTime']<_0x245908['duration']&&(_0x245908['curTime']+=0.001*ig['game']['customTime']['physicsElapsedMS'],_0x245908['curTime']>=_0x245908['duration']&&(_0x245908['callFunction']['dispatch'](),_0x245908['isLooping']?(_0x245908['curTime']=0x0,_0x245908['loopCount']++):this['remove'](_0x245908)));

},'update':function(){
for(var _0x1b5644=0x0;
_0x1b5644<this['events']['length'];
_0x1b5644++)this['updateEvent'](this['events'][_0x1b5644]);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.geometry')['defines'](function(){
ig['Geometry']=ig['Class']['extend']({
'rectangle':function(_0x2a58e8,_0x1e8278,_0x49f3b6,_0x20c5bf){
var _0x530523={
'x':0x0,'y':0x0,'width':0x0,'height':0x0,'right':0x0,'bottom':0x0,'halfWidth':0x0,'halfHeight':0x0
};
_0x530523['x']=_0x2a58e8;
_0x530523['y']=_0x1e8278;
_0x530523['width']=_0x49f3b6;
_0x530523['height']=_0x20c5bf;
_0x530523['right']=_0x2a58e8+_0x49f3b6;
_0x530523['bottom']=_0x1e8278+_0x20c5bf;
_0x530523['halfWidth']=0.5*_0x49f3b6;
_0x530523['halfHeight']=0.5*_0x20c5bf;
_0x530523['centerX']=_0x530523['x']+_0x530523['halfWidth'];
_0x530523['centerY']=_0x530523['y']+_0x530523['halfHeight'];
return _0x530523;

},'roundRect':function(_0x1a6de1,_0xc0e2e8,_0x1d0bd4,_0x2dcb3d,_0x5189ab){
_0x1a6de1=this['rectangle'](_0x1a6de1,_0xc0e2e8,_0x1d0bd4,_0x2dcb3d);
_0x1a6de1['radius']=_0x5189ab;
return _0x1a6de1;

},'halfCircleRect':function(_0x54ada4,_0x2040a3,_0xb157da,_0x2aade4,_0x29a4c2,_0x34a929){
_0x54ada4=this['rectangle'](_0x54ada4,_0x2040a3,_0xb157da,_0x2aade4);
_0x54ada4['radius']=_0x29a4c2;
_0x54ada4['tipRad']=_0x34a929;
return _0x54ada4;

},'circle':function(_0x26c6d3,_0x5ab7f8,_0x93af09){
var _0x5d649a={
'x':0x0,'y':0x0,'diameter':0x0,'radius':0x0,'right':0x0,'left':0x0,'top':0x0,'bottom':0x0
};
_0x5d649a['x']=_0x26c6d3;
_0x5d649a['y']=_0x5ab7f8;
_0x5d649a['diameter']=_0x93af09;
_0x5d649a['radius']=0.5*_0x93af09;
_0x5d649a['left']=_0x26c6d3-_0x5d649a['radius'];
_0x5d649a['right']=_0x26c6d3+_0x5d649a['radius'];
_0x5d649a['top']=_0x5ab7f8-_0x5d649a['radius'];
_0x5d649a['bottom']=_0x5ab7f8+_0x5d649a['radius'];
return _0x5d649a;

},'polygon':function(_0x25be5b){
var _0x294228={
'points':[],'closed':!0x0
};
_0x294228['points']=_0x25be5b;
return _0x294228;

}
});
ig['Polygon']=ig['Class']['extend']({
'points':[],'closed':!0x0,'init':function(_0x5e1280){
this['points']=_0x5e1280;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.world')['defines'](function(){
ig['World']={

};
ig['World']['globalPos']=function(_0x367258){
var _0x52bf5a=_0x367258['x'],_0x5e6cf7=_0x367258['y'];
return _0x367258['groupParent']?ig['World']['parentPos'](_0x367258['groupParent'],_0x52bf5a,_0x5e6cf7):{
'x':_0x52bf5a,'y':_0x5e6cf7
};

};
ig['World']['parentPos']=function(_0x3f2467,_0x5774ef,_0x3949c7){
_0x5774ef={
'x':_0x5774ef?_0x5774ef:0x0,'y':_0x3949c7?_0x3949c7:0x0
};
for(_0x3949c7=!0x1;
!_0x3949c7;
)_0x5774ef=ig['World']['countPos'](_0x3f2467,_0x5774ef),_0x3f2467['groupParent']?_0x3f2467=_0x3f2467['groupParent']:_0x3949c7=!0x0;
return _0x5774ef;

};
ig['World']['countPos']=function(_0x2abb63,_0x121d44){
_0x121d44['x']=_0x121d44['x']*_0x2abb63['scale']['x']+_0x2abb63['x'];
_0x121d44['y']=_0x121d44['y']*_0x2abb63['scale']['y']+_0x2abb63['y'];
return ig['World']['checkPointRotate'](_0x2abb63,_0x2abb63['_rotation'],_0x121d44);

};
ig['World']['checkPointRotate']=function(_0x540d52,_0x793a3f,_0x3d5d29){
var _0xae4faf=_0x540d52['x'];
_0x540d52=_0x540d52['y'];
var _0x56ce42=_0x3d5d29['x'],_0xce92c0=_0x3d5d29['y'];
_0x3d5d29=ig['game']['math']['distance'](_0xae4faf,_0x540d52,_0x56ce42,_0xce92c0);
_0x56ce42=ig['game']['math']['angleBetween'](_0xae4faf,_0x540d52,_0x56ce42,_0xce92c0);
_0xce92c0={
'x':0x0,'y':0x0
};
_0xce92c0['x']=_0xae4faf+_0x3d5d29*Math['cos'](_0x793a3f+_0x56ce42);
_0xce92c0['y']=_0x540d52+_0x3d5d29*Math['sin'](_0x793a3f+_0x56ce42);
return _0xce92c0;

};
ig['World']['getBounds']=function(_0x834517){
for(var _0x41f2d1=_0x834517[0x0],_0x47f23a=_0x41f2d1['x'],_0x1ac0fc=_0x41f2d1['x'],_0x2dbdfd=_0x41f2d1['y'],_0x41f2d1=_0x41f2d1['y'],_0x5cb463=0x0;
_0x5cb463<_0x834517['length'];
_0x5cb463++){
var _0x9ef58c=_0x834517[_0x5cb463];
_0x9ef58c['x']<_0x47f23a&&(_0x47f23a=_0x9ef58c['x']);
_0x9ef58c['x']>_0x1ac0fc&&(_0x1ac0fc=_0x9ef58c['x']);
_0x9ef58c['y']<_0x2dbdfd&&(_0x2dbdfd=_0x9ef58c['y']);
_0x9ef58c['y']>_0x41f2d1&&(_0x41f2d1=_0x9ef58c['y']);

}return ig['game']['geom']['rectangle'](_0x47f23a,_0x2dbdfd,_0x1ac0fc-_0x47f23a,_0x41f2d1-_0x2dbdfd);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.asset-reader')['requires']('impact.image')['defines'](function(){
ig['Asset']={

};
ig['Asset']['image']=function(_0x157c80,_0x37ca06,_0x497f43){
imgCache[_0x157c80]?imgCache[_0x157c80]['path']['img']=_0x37ca06:imgCache[_0x157c80]={
'path':{
'img':_0x37ca06,'json':''
}
};
new ig['Image'](_0x37ca06)['load'](_0x497f43);

};
ig['Asset']['json']=function(_0x24c861,_0x594517,_0x310a29){
_0x594517=_SPRITESHEET[_0x24c861];
imgCache[_0x24c861]||(imgCache[_0x24c861]={
'path':{
'img':'','json':''
}
});
ig['Asset']['getJsonDataByKey'](_0x24c861)?console['log']('json\x20data\x20exists'):jsonCache[_0x24c861]=_0x594517;
_0x310a29&&_0x310a29(_0x594517,_0x24c861);

};
ig['Asset']['getJsonDataByKey']=function(_0x30785c){
var _0x38afd3=null;
(_0x30785c=jsonCache[_0x30785c])&&(_0x38afd3=_0x30785c);
return _0x38afd3;

};
ig['Asset']['getJsonDataByImageName']=function(_0x195ccf){
var _0x1f8f10=null,_0x31208d;
for(_0x31208d in jsonCache){
var _0xfc30c9=jsonCache[_0x31208d];
_0xfc30c9['meta']['image']==_0x195ccf&&(_0x1f8f10=_0xfc30c9);

}return _0x1f8f10;

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.call-asset')['defines'](function(){
ig['CallAsset']={

};
ig['CallAsset']['checkJson']=function(_0x11ecbe){
var _0x319031=[],_0xfdb6eb;
for(_0xfdb6eb in jsonCache)for(var _0x3e54f=jsonCache[_0xfdb6eb],_0x57d40f=0x0;
_0x57d40f<_0x3e54f['frames']['length'];
_0x57d40f++)if(_0x3e54f['frames'][_0x57d40f]['filename']==_0x11ecbe){
_0x319031['push'](_0xfdb6eb);
_0x319031['push'](_0x11ecbe);
break;

}return _0x319031;

};
ig['CallAsset']['addImage']=function(_0x172134,_0x14aace,_0x3d80f9,_0x5bb19d,_0x2e0775){
var _0x42089d='';
if(0x1<_0x3d80f9['split']('.')['length'])_0x42089d=_0x3d80f9;
else if(_0x42089d=imgCache[_0x3d80f9])_0x42089d=_0x42089d['path']['img'];
else throw'Image\x20is\x20not\x20found\x20'+_0x3d80f9;
_0x5bb19d=_0x5bb19d?_0x5bb19d:{

};
_0x2e0775=_0x2e0775?_0x2e0775:'ig.AddImage';
'string'==typeof _0x2e0775&&(_0x2e0775=stringToFunction(_0x2e0775));
return new _0x2e0775(_0x172134,_0x14aace,_0x42089d,_0x5bb19d);

};
ig['CallAsset']['addFrameImage']=function(_0x56351e,_0x1acd2a,_0xe15d85,_0x50ff6f,_0xa41b91){
var _0x3e64c9=ig['CallAsset']['checkJson'](_0xe15d85);
if(0x2>_0x3e64c9['length'])throw'not\x20a\x20frame\x20in\x20image',_0xe15d85;
if(_0x56351e=ig['CallAsset']['addImage'](_0x56351e,_0x1acd2a,_0x3e64c9[0x0],_0x50ff6f,_0xa41b91))_0x56351e['frameName']=_0xe15d85,_0x56351e['setFrame'](),_0x56351e['setProperty']();
return _0x56351e;

};
ig['CallAsset']['addSprite']=function(_0x4589bd,_0x163638,_0x47b637,_0x1f3476,_0x4fd302){
var _0x1cae78='';
if(0x1<_0x47b637['split']('.')['length'])_0x1cae78=_0x47b637;
else if(_0x1cae78=imgCache[_0x47b637])_0x1cae78=_0x1cae78['path']['img'];
else throw'Image\x20is\x20not\x20found',_0x47b637;
_0x1f3476=_0x1f3476?_0x1f3476:{

};
_0x4fd302=_0x4fd302?_0x4fd302:EntitySprite;
_0x4589bd=ig['game']['spawnEntity'](_0x4fd302,_0x4589bd,_0x163638,_0x1f3476);
_0x4589bd['setProperties'](_0x1cae78);
return _0x4589bd;

};
ig['CallAsset']['addFrame']=function(_0x51d35f,_0x4e74cd,_0x58dd89,_0x19dac4,_0x327519){
var _0x6823cd=ig['CallAsset']['checkJson'](_0x58dd89);
if(0x2>_0x6823cd['length'])throw'not\x20a\x20frame\x20in\x20image',_0x58dd89;
if(_0x51d35f=ig['CallAsset']['addSprite'](_0x51d35f,_0x4e74cd,_0x6823cd[0x0],_0x19dac4,_0x327519))_0x51d35f['frameName']=_0x58dd89,_0x51d35f['setFrame'](),_0x51d35f['setProperty']();
return _0x51d35f;

};
ig['CallAsset']['addSpriter']=function(_0xdf1b96,_0x1d29d0,_0x2e2cc7,_0x4b28ea,_0x3e8a1e){
if(_0x2e2cc7=SpriterScml['cache'][imgCache[_0x2e2cc7]['path']['scml']])return _0x4b28ea=_0x4b28ea?_0x4b28ea:{

},_0x3e8a1e=_0x3e8a1e?_0x3e8a1e:EntitySpriterGroup,_0x4b28ea['scml']=_0x2e2cc7,ig['game']['addGroup'](_0xdf1b96,_0x1d29d0,_0x4b28ea,_0x3e8a1e);

};
ig['CallAsset']['searchSpriteData']=function(_0x143b92,_0x470f70){
for(var _0x4954eb=null,_0x1091bf=jsonCache[_0x143b92]['frames'],_0x24919d=0x0;
_0x24919d<_0x1091bf['length'];
_0x24919d++){
var _0x38d5d9=_0x1091bf[_0x24919d];
if(_0x38d5d9['filename']==_0x470f70){
_0x4954eb=_0x38d5d9;
break;

}
}return _0x4954eb;

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-image')['defines'](function(){
ig['CustomImage']=ig['Class']['extend']({
'x':0x0,'y':0x0,'children':[],'groupParent':null,'visible':!0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x126cfb,_0x5cacb2){
this['x']=_0x126cfb;
this['y']=_0x5cacb2;

},'pos':{
'x':0x0,'y':0x0,'setTo':function(_0x2c02c8,_0x5a9ae0){
this['x']=_0x2c02c8;
this['y']=_0x5a9ae0;

}
},'size':{
'x':0x0,'y':0x0
},'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x1d54ae,_0x44ab65){
this['x']=_0x1d54ae;
this['y']=0x0==_0x44ab65?_0x44ab65:_0x44ab65?_0x44ab65:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0xf9cbe5,_0x575997){
this['x']=_0xf9cbe5;
this['y']=0x0==_0x575997?_0x575997:_0x575997?_0x575997:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x444c72,_0x5b0b82){
this['x']=_0x444c72*ig['system']['scale'];
this['y']=0x0==_0x5b0b82?_0x5b0b82:_0x5b0b82?_0x5b0b82*ig['system']['scale']:this['x'];

}
},'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x57ec24,_0xd1d209){
this['x']=_0x57ec24;
this['y']=0x0==_0xd1d209?0x0:_0xd1d209?_0xd1d209:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'exists':!0x0,'alive':!0x0,'_alive':!0x0,'data':null,'image':null,'loaded':!0x1,'width':0x0,'height':0x0,'sourceW':0x0,'sourceH':0x0,'init':function(_0xdf1407){
this['path']=_0xdf1407;
if(_0xdf1407=ig['Image']['cache'][_0xdf1407])this['image']=_0xdf1407,this['data']=this['image']['data'],this['loaded']=!0x0;

},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x1ad4e2=0x0;
_0x1ad4e2<this['children']['length'];
_0x1ad4e2++)this['children'][_0x1ad4e2]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x865700=0x0;
_0x865700<this['children']['length'];
_0x865700++){
var _0xcd6cba=this['children'][_0x865700];
_0xcd6cba['_alive']&&_0xcd6cba['revive']();

}
},'sorting':function(){
for(var _0x3bede8=[],_0x10f0f5=0x0;
_0x10f0f5<this['children']['length'];
_0x10f0f5++){
var _0x2155e9=this['children'][_0x10f0f5];
_0x2155e9&&_0x2155e9['exists']&&_0x3bede8['push'](_0x2155e9);

}this['children']=[];
for(_0x10f0f5=0x0;
_0x10f0f5<_0x3bede8['length'];
_0x10f0f5++)this['children']['push'](_0x3bede8[_0x10f0f5]);

},'update':function(){
this['sorting']();

},'draw':function(_0x1994a5,_0x3e57a5,_0xb71448,_0x2da861,_0x4b3e3f,_0x5e7481){
if(this['loaded']&&this['visible']){
_0xb71448=_0xb71448?_0xb71448:0x0;
_0x2da861=_0x2da861?_0x2da861:0x0;
_0x4b3e3f=_0x4b3e3f?_0x4b3e3f:this['width'];
_0x5e7481=_0x5e7481?_0x5e7481:this['height'];
var _0x3e610d=0x0,_0x509f91=0x0,_0xb7d7=_0x4b3e3f,_0x2851cf=_0x5e7481,_0x4ddb7e=_0x4b3e3f,_0xe82a28=_0x5e7481;
if(this['curFrameData']){
this['curFrameData']['trimmed']&&(_0x3e610d=this['curFrameData']['spriteSourceSize']['x'],_0x509f91=this['curFrameData']['spriteSourceSize']['y']);
var _0x4ddb7e=this['curFrameData']['frame']['w'],_0xe82a28=this['curFrameData']['frame']['h'],_0xb7d7=_0x3e610d+_0x4ddb7e,_0x5e62fd=_0x509f91+_0xe82a28,_0x2038ab=0x0,_0x2851cf=0x0;
_0x4b3e3f<_0xb7d7&&(_0x2038ab=_0xb7d7-_0x4b3e3f);
_0x5e7481<_0x5e62fd&&(_0x2851cf=_0x5e62fd-_0x5e7481);
_0xb7d7=_0x4ddb7e-_0x2038ab;
_0x2851cf=_0xe82a28-_0x2851cf;
if(0x0>=_0xb7d7||0x0>=_0x2851cf)return;

}_0x1994a5+=_0x3e610d;
_0x3e57a5+=_0x509f91;
ig['system']['context']['save']();
ig['system']['context']['drawImage'](this['data'],_0xb71448,_0x2da861,_0xb7d7,_0x2851cf,ig['system']['getDrawPos'](_0x1994a5),ig['system']['getDrawPos'](_0x3e57a5),_0xb7d7,_0x2851cf);
this['sourceH']=_0x2851cf;
this['sourceW']=_0xb7d7;
ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.raw-image')['requires']('plugins.addon.custom-image')['defines'](function(){
ig['RawImage']=ig['CustomImage']['extend']({
'name':'Raw\x20Image','sourceX':0x0,'sourceY':0x0,'spriteData':null,'isReady':!0x1,'frameName':'','_frameName':'','imgWidth':0x0,'imgHeight':0x0,'curFrameData':null,'drawSize':{
'x':0x0,'y':0x0
},'fullSize':{
'x':0x0,'y':0x0
},'init':function(_0x494791,_0x722029){
ig['merge'](this,_0x722029);
this['imgName']='';
for(var _0x45ce12 in imgCache)imgCache[_0x45ce12]['path']['img']==_0x494791&&(this['imgName']=_0x45ce12);
this['parent'](_0x494791);
this['checkProperties']();

},'checkProperties':function(){
var _0x179099=ig['Image']['cache'][this['path']],_0x2e6090=this['imgName']['split']('.'),_0x2e6090=jsonCache[_0x2e6090[0x0]];
if(_0x179099)this['width']=_0x179099['width'],this['height']=_0x179099['height'];
else throw'image\x20hasn\x27t\x20been\x20loaded',this['imgName'];
_0x2e6090&&(this['spriteData']=_0x2e6090);
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['fullSize']['x']=this['size']['x'];
this['fullSize']['y']=this['size']['y'];
this['drawSize']['x']=this['width'];
this['drawSize']['y']=this['height'];

},'setFrame':function(){
if(this['spriteData']){
if(0x0==this['frameName']['length'])this['curFrameData']=null,this['sourceY']=this['sourceX']=0x0,this['width']=this['data']['width'],this['height']=this['data']['height'],this['size']['x']=this['width'],this['size']['y']=this['height'],this['fullSize']['x']=this['size']['x'],this['fullSize']['y']=this['size']['y'],this['drawSize']['x']=this['size']['x'],this['drawSize']['y']=this['size']['y'];
else{
for(var _0x38eb97=null,_0x1e00fb=0x0;
_0x1e00fb<this['spriteData']['frames']['length'];
_0x1e00fb++){
var _0x2401cc=this['spriteData']['frames'][_0x1e00fb];
if(_0x2401cc['filename']==this['frameName']){
_0x38eb97=_0x2401cc;
break;

}
}if(_0x38eb97)this['sourceX']=_0x38eb97['frame']['x'],this['sourceY']=_0x38eb97['frame']['y'],this['width']=_0x38eb97['sourceSize']['w'],this['height']=_0x38eb97['sourceSize']['h'],this['size']['x']=_0x38eb97['sourceSize']['w'],this['size']['y']=_0x38eb97['sourceSize']['h'],this['fullSize']['x']=this['size']['x'],this['fullSize']['y']=this['size']['y'],this['drawSize']['x']=this['size']['x'],this['drawSize']['y']=this['size']['y'],this['curFrameData']=_0x38eb97;
else throw'wrong\x20frame\x20name',this['frameName'];

}this['_frameName']=this['frameName'];

}else this['frameName']=this['_frameName'];

},'update':function(){
this['parent']();
this['_frameName']!=this['frameName']&&this['setFrame']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.sprite-animation')['requires']('plugins.addon.raw-image')['defines'](function(){
ig['SpriteAnimationSheet']=ig['RawImage']['extend']({
'init':function(_0x3702f1,_0x195aaf,_0x226171,_0x109f19){
this['parent'](_0x226171,_0x109f19);
this['x']=_0x3702f1;
this['y']=_0x195aaf;

},'draw':function(){
0x1>this['size']['x']||0x1>this['size']['y']?(this['checkProperties'](),this['setFrame'](),this['spriteParent']['width']=this['width'],this['spriteParent']['height']=this['height'],this['spriteParent']['size']['x']=this['width'],this['spriteParent']['size']['y']=this['height']):0x1>this['drawSize']['x']||0x1>this['drawSize']['y']||this['parent'](this['x'],this['y'],this['sourceX'],this['sourceY'],this['drawSize']['x'],this['drawSize']['y']);

}
});
ig['SpriteAnimation']=ig['Class']['extend']({
'timer':null,'sequence':[],'frame':0x0,'tile':0x0,'loopCount':0x0,'isPlaying':!0x1,'init':function(_0x36994c,_0x2a720c,_0x152bde,_0x56655e,_0x9e2521){
this['spriteParent']=_0x9e2521;
this['sheet']=_0x36994c;
this['pivot']={
'x':_0x36994c['width']/0x2,'y':_0x36994c['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x2a720c;
this['sequence']=_0x152bde;
this['stop']=!!_0x56655e;
this['tile']=this['sequence'][0x0];
this['setFrame']();
this['onComplete']=new ig['AddSignal'](_0x9e2521);
this['onLoop']=new ig['AddSignal'](_0x9e2521);
this['onEnterFrame']=new ig['AddSignal'](_0x9e2521);
this['onStart']=new ig['AddSignal'](_0x9e2521);
this['isStarting']=this['isLooping']=this['isComplete']=!0x1;
this['prevFrame']=this['frame'];
this['isPaused']=!0x1;

},'setFrame':function(){
this['sheet']['frameName']=this['tile'];
this['sheet']['setFrame']();
this['sheet']['frameName']==this['tile']&&(this['spriteParent']['frameName']=this['tile'],this['spriteParent']['_frameName']=this['spriteParent']['frameName'],this['spriteParent']['width']=this['sheet']['width'],this['spriteParent']['height']=this['sheet']['height'],this['spriteParent']['setScale'](this['spriteParent']['scale']['x'],this['spriteParent']['scale']['y']));

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
this['setFrame']();
return this;

},'gotoFrame':function(_0x38798d){
this['timer']['set'](this['frameTime']*-_0x38798d-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'pause':function(){
this['isPaused']=!0x0;

},'resume':function(){
this['timer']=new ig['Timer']();
this['isPaused']=!0x1;

},'update':function(){
if(!this['isPaused']){
var _0x57beaf=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x57beaf/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x57beaf%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];
0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1;
0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1);
this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['setFrame'](),this['onEnterFrame']['dispatch']());
this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['onComplete']['dispatch']()):this['isComplete']=!0x1;

}
}
});
ig['GenerateFrameNames']=function(_0x43c1c1,_0xe6d773,_0x3e98e2,_0x3a4932,_0x1d81e2){
void 0x0===_0x3a4932&&(_0x3a4932='');
var _0x4b4542=[],_0x346889='';
if(_0xe6d773<_0x3e98e2)for(;
_0xe6d773<=_0x3e98e2;
_0xe6d773++){
_0x346889='';
if('number'===typeof _0x1d81e2){
var _0x1c149d=_0xe6d773['toString']();
if(_0x1c149d['length']<_0x1d81e2)for(var _0x352fa6=_0x1d81e2-_0x1c149d['length'],_0x4751be=0x0;
_0x4751be<_0x352fa6;
_0x4751be++)_0x346889+='0';
_0x346889+=_0x1c149d;

}else _0x346889=_0xe6d773['toString']();
_0x346889=_0x43c1c1+_0x346889+_0x3a4932;
_0x4b4542['push'](_0x346889);

}else for(;
_0xe6d773>=_0x3e98e2;
_0xe6d773--){
if('number'===typeof _0x1d81e2){
_0x1c149d=_0xe6d773['toString']();
if(_0x1c149d['length']<_0x1d81e2){
_0x352fa6=_0x1d81e2-_0x1c149d['length'];
for(_0x4751be=0x0;
_0x4751be<_0x352fa6;
_0x4751be++)_0x346889+='0';

}_0x346889+=_0x1c149d;

}else _0x346889=_0xe6d773['toString']();
_0x346889=_0x43c1c1+_0x346889+_0x3a4932;
_0x4b4542['push'](_0x346889);

}return _0x4b4542;

};

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.custom-entity')['requires']('impact.entity')['defines'](function(){
EntityPos=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0x3ffdc5){
this['parentObj']=_0x3ffdc5;
this['x']=_0x3ffdc5['x'];
this['y']=_0x3ffdc5['y'];

},'setTo':function(_0x32c24a,_0x3b3cf2){
this['x']=_0x32c24a?_0x32c24a:this['x'];
this['y']=_0x3b3cf2?_0x3b3cf2:this['y'];
this['parentObj']['x']=this['x'];
this['parentObj']['y']=this['y'];

}
});
EntityCustomEntity=ig['Entity']['extend']({
'name':'Entity','exists':!0x0,'alive':!0x0,'_alive':!0x0,'visible':!0x0,'_visible':!0x0,'zIndex':-0x1,'isResponsive':!0x0,'x':0x0,'y':0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x1fb56b,_0x485935){
this['x']=_0x1fb56b?_0x1fb56b:this['x'];
this['y']=_0x485935?_0x485935:this['x'];

},'children':[],'groupParent':null,'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0xdb1f35,_0x28363b){
this['x']=_0xdb1f35;
this['y']=0x0==_0x28363b?0x0:_0x28363b?_0x28363b:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0xa4d8a1,_0x379e8e){
this['x']=_0xa4d8a1;
this['y']=0x0==_0x379e8e?0x0:_0x379e8e?_0x379e8e:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x40d85a,_0x2b9fe4){
this['x']=Math['abs'](_0x40d85a)*ig['system']['scale'];
this['y']=0x0==_0x2b9fe4?0x0:_0x2b9fe4?Math['abs'](_0x2b9fe4)*ig['system']['scale']:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','width':0x0,'height':0x0,'angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'isClicked':!0x1,'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x1c2458,_0x58df20){
this['x']=_0x1c2458;
this['y']=0x0==_0x58df20?0x0:_0x58df20?_0x58df20:this['x'];

}
},'gravityFactor':0x0,'forseenVisible':!0x1,'init':function(_0x5cef17,_0x307ef5,_0x2714b4){
this['parent'](_0x5cef17,_0x307ef5,_0x2714b4);
this['position']=new EntityPos(this);

},'setProperty':function(){

},'setRotation':function(_0x2f0802){
this['_rotation']=_0x2f0802;
this['angle']=this['rotation']['toDeg']();

},'setAngle':function(_0x37d028){
this['_angle']=_0x37d028;
this['rotation']=this['angle']['toRad']();

},'getBounds':function(_0x31ecd4,_0x5a3199,_0x165e8f,_0x103d66){
for(var _0x108d00=0x0;
_0x108d00<this['children']['length'];
_0x108d00++){
var _0x58093c=this['children'][_0x108d00];
_0x58093c&&_0x58093c['exists']&&_0x58093c['getBounds']&&(_0x58093c=_0x58093c['getBounds'](),null==_0x31ecd4?_0x31ecd4=_0x58093c['x']:_0x58093c['x']<_0x31ecd4&&(_0x31ecd4=_0x58093c['x']),null==_0x5a3199?_0x5a3199=_0x58093c['right']:_0x58093c['right']>_0x5a3199&&(_0x5a3199=_0x58093c['right']),null==_0x165e8f?_0x165e8f=_0x58093c['y']:_0x58093c['y']<_0x165e8f&&(_0x165e8f=_0x58093c['y']),null==_0x103d66?_0x103d66=_0x58093c['bottom']:_0x58093c['bottom']>_0x103d66&&(_0x103d66=_0x58093c['bottom']));

}return ig['game']['geom']['rectangle'](_0x31ecd4,_0x165e8f,_0x5a3199-_0x31ecd4,_0x103d66-_0x165e8f);

},'toLocal':function(_0x393ec7,_0x26846d){
return new Vector2(_0x393ec7-this['pos']['x'],_0x26846d-this['pos']['y']);

},'toGlobal':function(_0x3d9d8b,_0x5c434a){
return ig['World']['parentPos'](this,_0x3d9d8b,_0x5c434a);

},'updateChildren':function(){
for(var _0xc2ba20=0x0;
_0xc2ba20<this['children']['length'];
_0xc2ba20++){
var _0xea8bc9=this['children'][_0xc2ba20];
_0xea8bc9&&_0xea8bc9['exists']&&_0xea8bc9['alive']&&_0xea8bc9['update']&&_0xea8bc9['update']();

}this['visible']!=this['_visible']&&(this['_visible']=this['visible']);

},'drawChildren':function(){
for(var _0x130800=0x0;
_0x130800<this['children']['length'];
_0x130800++){
var _0x5c41a8=this['children'][_0x130800];
_0x5c41a8&&_0x5c41a8['exists']&&_0x5c41a8['alive']&&_0x5c41a8['draw']&&_0x5c41a8['draw']();

}
},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x4d1bab=0x0;
_0x4d1bab<this['children']['length'];
_0x4d1bab++)this['children'][_0x4d1bab]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x1c82f9=0x0;
_0x1c82f9<this['children']['length'];
_0x1c82f9++){
var _0x1966b1=this['children'][_0x1c82f9];
_0x1966b1['_alive']&&_0x1966b1['revive']();

}
},'sorting':function(){
for(var _0x42dde5=[],_0x3c406d=0x0;
_0x3c406d<this['children']['length'];
_0x3c406d++){
var _0x593543=this['children'][_0x3c406d];
_0x593543&&_0x593543['exists']&&_0x42dde5['push'](_0x593543);

}this['children']=[];
for(_0x3c406d=0x0;
_0x3c406d<_0x42dde5['length'];
_0x3c406d++)this['children']['push'](_0x42dde5[_0x3c406d]);

},'kill':function(){
this['exists']=!0x1;
for(var _0x30a5d1=0x0;
_0x30a5d1<this['children']['length'];
_0x30a5d1++)this['children'][_0x30a5d1]['kill']();
ig['game']['checkZIndexGroups']();
this['clearContext']();
this['parent']();

},'clearContext':function(){
var _0x254d4a=ig['system']['context'];
_0x254d4a['save']();
_0x254d4a['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x254d4a['restore']();

},'update':function(){
0x0>this['zIndex']||(this['sorting'](),this['parent']());

},'drawBounds':function(_0x37cfaa){
function _0x2be929(_0x58ea41,_0x21d662){
_0x46d5ae['beginPath']();
_0x46d5ae['arc'](_0x58ea41,_0x21d662,_0x261c44,0x0,0x2*Math['PI']);
_0x46d5ae['stroke']();

}function _0x220c81(_0x5cbd58,_0x2814aa,_0x5c3c54,_0x499866){
_0x46d5ae['moveTo'](_0x5cbd58,_0x2814aa);
_0x46d5ae['lineTo'](_0x5cbd58+_0x5c3c54,_0x2814aa+_0x499866);
_0x46d5ae['stroke']();

}var _0x261c44=0x4,_0x46d5ae=ig['system']['context'];
_0x46d5ae['save']();
_0x46d5ae['strokeStyle']=_0x37cfaa?_0x37cfaa:'#03fc17';
_0x37cfaa=this['getBounds']();
_0x2be929(_0x37cfaa['x'],_0x37cfaa['y']);
_0x2be929(_0x37cfaa['x'],_0x37cfaa['y']+_0x37cfaa['bottom']);
_0x2be929(_0x37cfaa['right'],_0x37cfaa['y']);
_0x2be929(_0x37cfaa['right'],_0x37cfaa['y']+_0x37cfaa['bottom']);
var _0x42f7e7=_0x37cfaa['right']-_0x37cfaa['x'];
_0x220c81(_0x37cfaa['x'],_0x37cfaa['y'],_0x42f7e7,0x0);
_0x220c81(_0x37cfaa['x'],_0x37cfaa['y']+_0x37cfaa['bottom'],_0x42f7e7,0x0);
_0x220c81(_0x37cfaa['x'],_0x37cfaa['y'],0x0,_0x37cfaa['bottom']);
_0x220c81(_0x37cfaa['right'],_0x37cfaa['y'],0x0,_0x37cfaa['bottom']);
_0x46d5ae['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-animation')['requires']('impact.animation','plugins.addon.raw-image','plugins.addon.add-signal')['defines'](function(){
ig['CustomAnimSheet']=ig['AnimationSheet']['extend']({
'init':function(_0x20d2cf,_0x4b3cf6,_0x487f70){
this['image']=new ig['RawImage'](_0x20d2cf);
this['width']=_0x4b3cf6?_0x4b3cf6:this['image']['size']['x'];
this['height']=_0x487f70?_0x487f70:this['image']['size']['y'];

}
});
ig['CustomAnimation']=ig['Animation']['extend']({
'init':function(_0x49ecf0,_0x56b976,_0x4950cd,_0x207ba8,_0x475e71){
this['parent'](_0x49ecf0,_0x56b976,_0x4950cd,_0x207ba8);
this['onComplete']=new ig['AddSignal'](_0x475e71);
this['onLoop']=new ig['AddSignal'](_0x475e71);
this['onEnterFrame']=new ig['AddSignal'](_0x475e71);
this['onStart']=new ig['AddSignal'](_0x475e71);
this['isStarting']=this['isLooping']=this['isComplete']=!0x1;
this['prevFrame']=this['frame'];
this['isPaused']=!0x1;

},'update':function(){
this['isPaused']||(this['parent'](),this['sheet']['image']['update'](),0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1,0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1),this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['onEnterFrame']['dispatch']()),this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['onComplete']['dispatch']()):this['isComplete']=!0x1);

},'draw':function(_0x19b2d9,_0x4837a4){
var _0x2374e4=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x19b2d9>ig['system']['width']||_0x4837a4>ig['system']['height']||0x0>_0x19b2d9+_0x2374e4||0x0>_0x4837a4+_0x2374e4||0x1>this['sheet']['width']||0x1>this['sheet']['height']||this['sheet']['image']['drawTile'](_0x19b2d9,_0x4837a4,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.sprite')['requires']('game.entities.addon.custom-entity','plugins.addon.raw-image','plugins.addon.custom-animation','plugins.addon.sprite-animation','plugins.addon.add-signal')['defines'](function(){
EntitySprite=EntityCustomEntity['extend']({
'name':'Sprite','type':ig['Entity']['TYPE']['A'],'setAnimSheet':{

},'setAnims':{

},'typeSprite':0x0,'init':function(_0x1efed5,_0x46610d,_0x37b979){
this['x']=_0x1efed5;
this['y']=_0x46610d;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x1efed5,_0x46610d,_0x37b979);

},'setProperties':function(_0x5322a2){
this['_frameName']=this['frameName']='';
this['anims']={

};
this['currentAnim']=null;
this['imgName']='';
for(var _0x247426 in imgCache)imgCache[_0x247426]['path']['img']==_0x5322a2&&(this['imgName']=_0x247426);
this['path']=_0x5322a2;
this['animSheet']=ig['CallAsset']['addImage'](0x0,0x0,this['imgName'],{
'spriteParent':this
},'ig.SpriteAnimationSheet');
this['width']=this['animSheet']['width'];
this['height']=this['animSheet']['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'addAnim':function(_0xb1fba,_0x4c2c45,_0x339310,_0x3812d8){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0xb1fba+'\x20to.';
_0x4c2c45=new ig['SpriteAnimation'](this['animSheet'],_0x4c2c45,_0x339310,_0x3812d8,this);
return this['anims'][_0xb1fba]=_0x4c2c45;

},'playAnim':function(_0x1c71b9){
var _0x15e746=this['anims'][_0x1c71b9];
_0x15e746&&!_0x15e746['isPlaying']&&(this['currentPlay']=_0x1c71b9,this['currentAnim']=_0x15e746,this['currentAnim']['isPlaying']=!0x0,this['currentAnim']['rewind']());

},'stopAnim':function(_0x223736){
if((_0x223736=this['anims'][_0x223736])&&_0x223736['isPlaying'])this['currentAnim']['isPlaying']=!0x1,this['currentPlay']='',this['currentAnim']=null,_0x223736['rewind']();

},'addChild':function(_0x39d9e7){
_0x39d9e7['groupParent']=this;
this['children']['push'](_0x39d9e7);
ig['game']['checkZIndexGroups']();
try{
_0x39d9e7['setProperty']();

}catch(_0x5ee955){

}
},'removeChild':function(_0x18e3f7){
var _0x4f00ff=this['children']['indexOf'](_0x18e3f7);
this['children']['splice'](_0x4f00ff,0x1);
_0x18e3f7['zIndex']=-0x1;
_0x18e3f7['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0x35df53,_0x4c58f6){
this['scale']['setTo'](_0x35df53,_0x4c58f6);
this['lastScale']['setTo'](_0x35df53,_0x4c58f6);
this['_scale']['setTo'](Math['abs'](_0x35df53),Math['abs'](_0x4c58f6));

},'getBounds':function(){
var _0x4ebf38=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x4ebf38['x'],_0x4ebf38['right'],_0x4ebf38['y'],_0x4ebf38['bottom']);

},'setProperty':function(){
var _0x3feddc=this['width'],_0x1cda77=this['height'],_0x1cda77=ig['game']['geom']['rectangle'](-(_0x3feddc*this['anchor']['x']),-(_0x1cda77*this['anchor']['y']),_0x3feddc,_0x1cda77),_0x3feddc=[];
_0x3feddc[0x0]={
'x':_0x1cda77['x'],'y':_0x1cda77['y']
};
_0x3feddc[0x1]={
'x':_0x1cda77['right'],'y':_0x1cda77['y']
};
_0x3feddc[0x2]={
'x':_0x1cda77['right'],'y':_0x1cda77['bottom']
};
_0x3feddc[0x3]={
'x':_0x1cda77['x'],'y':_0x1cda77['bottom']
};
for(_0x1cda77=0x0;
_0x1cda77<_0x3feddc['length'];
_0x1cda77++){
var _0x5485b7=ig['World']['parentPos'](this,_0x3feddc[_0x1cda77]['x'],_0x3feddc[_0x1cda77]['y']);
_0x3feddc[_0x1cda77]={
'x':_0x5485b7['x'],'y':_0x5485b7['y']
};

}_0x3feddc=ig['World']['getBounds'](_0x3feddc);
this['pos']['x']=_0x3feddc['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x3feddc['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x1cda77=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x1cda77['x'],this['pos']['y']=_0x1cda77['y']);
this['size']['x']=_0x3feddc['width'];
this['size']['y']=_0x3feddc['height'];
_0x3feddc=this['lastScale']['y'];
_0x1cda77=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x1cda77!=_0x3feddc)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'update':function(){
this['exists']&&!(0x0>this['zIndex'])&&(this['_frameName']!=this['frameName']&&this['setFrame'](),this['setProperty'](),this['parent'](),this['updateChildren'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'setFrame':function(){
this['animSheet']['frameName']=this['frameName'];
this['animSheet']['setFrame']();
this['animSheet']['frameName']==this['frameName']&&(this['_frameName']=this['frameName'],this['width']=this['animSheet']['width'],this['height']=this['animSheet']['height']);

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']){
var _0x2ec3c4=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x143bdf=_0x2ec3c4['x']+this['x']-ig['game']['screen']['x'],_0x2ec3c4=_0x2ec3c4['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x2ec3c4=ig['responsive']['toAnchor'](_0x143bdf,_0x2ec3c4,ig['game']['anchorType']),_0x143bdf=_0x2ec3c4['x'],_0x2ec3c4=_0x2ec3c4['y']);
var _0x403c48=0x1,_0x4129ab=0x1;
0x0>this['scale']['x']&&(_0x403c48=-0x1);
0x0>this['scale']['y']&&(_0x4129ab=-0x1);
var _0x1ebb87=ig['system']['context'];
_0x1ebb87['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x1ebb87['translate'](ig['system']['getDrawPos'](_0x143bdf),ig['system']['getDrawPos'](_0x2ec3c4));
_0x1ebb87['rotate'](this['rotation']);
_0x1ebb87['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x403c48||0x0>_0x4129ab)_0x1ebb87['save'](),_0x1ebb87['scale'](_0x403c48,_0x4129ab);
_0x1ebb87['translate'](ig['system']['getDrawPos'](-_0x143bdf),ig['system']['getDrawPos'](-_0x2ec3c4));
this['drawImage']();
this['drawChildren']();
(0x0>_0x403c48||0x0>_0x4129ab)&&_0x1ebb87['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x1ebb87['restore']();

}
},'drawImage':function(){
var _0xd86530=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x3845eb=_0xd86530['y'],_0x4ed472=this['height'];
targetX=this['x']+_0xd86530['x']-this['width']*this['anchor']['x']-ig['game']['screen']['x'];
targetY=this['y']+_0x3845eb-_0x4ed472*this['anchor']['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0xd86530=ig['responsive']['toAnchor'](targetX,targetY,ig['game']['anchorType']),targetX=_0xd86530['x'],targetY=_0xd86530['y']);
this['drawPos']=new Vector2(targetX,targetY);
_0xd86530=ig['system']['context'];
_0xd86530['save']();
_0xd86530['translate'](ig['system']['getDrawPos'](targetX),ig['system']['getDrawPos'](targetY));
this['animSheet']['draw']();
_0xd86530['translate'](ig['system']['getDrawPos'](-targetX),ig['system']['getDrawPos'](-targetY));
_0xd86530['restore']();

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.group')['requires']('game.entities.addon.custom-entity')['defines'](function(){
EntityGroup=EntityCustomEntity['extend']({
'name':'Group','init':function(_0x2488c8,_0x51572b,_0x1143d5){
this['x']=_0x2488c8?_0x2488c8:0x0;
this['y']=_0x51572b?_0x51572b:0x0;
this['parent'](_0x2488c8,_0x51572b,_0x1143d5);

},'add':function(_0x136dcb){
_0x136dcb['groupParent']=this;
this['children']['push'](_0x136dcb);
ig['game']['checkZIndexGroups']();
try{
_0x136dcb['setProperty']();

}catch(_0x131375){

}this['setLength']();

},'remove':function(_0x1ffb8e){
var _0xd7d279=this['children']['indexOf'](_0x1ffb8e);
this['children']['splice'](_0xd7d279,0x1);
_0x1ffb8e['zIndex']=-0x1;
_0x1ffb8e['groupParent']=null;
ig['game']['checkZIndexGroups']();
_0x1ffb8e['setProperty']&&_0x1ffb8e['setProperty']();
this['setLength']();

},'removeAll':function(){
for(var _0x871af1=0x0;
_0x871af1<this['children']['length'];
_0x871af1++){
var _0x26eeb2=this['children'][_0x871af1];
_0x26eeb2['zIndex']=-0x1;
_0x26eeb2['groupParent']=null;

}this['children']=[];
ig['game']['checkZIndexGroups']();
this['setProperty']();
this['setLength']();

},'bringToTop':function(_0x30c5cf){
var _0x48ff80=this['children']['indexOf'](_0x30c5cf);
this['children']['splice'](_0x48ff80,0x1);
this['children']['push'](_0x30c5cf);
ig['game']['checkZIndexGroups']();

},'sendToBack':function(_0x2d3dea){
var _0x14583a=this['children']['indexOf'](_0x2d3dea);
this['children']['splice'](_0x14583a,0x1);
this['children']['splice'](0x0,0x0,_0x2d3dea);
ig['game']['checkZIndexGroups']();

},'getBounds':function(){
return this['parent'](this['pos']['x'],this['pos']['x'],this['pos']['y'],this['pos']['y']);

},'setProperty':function(){
var _0x2cecf0=this['groupParent']?ig['World']['parentPos'](this['groupParent'],this['x'],this['y']):{
'x':this['x'],'y':this['y']
},_0x26bfa3=_0x2cecf0['y'];
this['pos']['x']=_0x2cecf0['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x26bfa3-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x2cecf0=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x2cecf0['x'],this['pos']['y']=_0x2cecf0['y']);
_0x2cecf0=this['lastScale']['y'];
_0x26bfa3=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x26bfa3!=_0x2cecf0)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);
this['anchor']['setTo'](0x0);

},'setScale':function(_0x1199af,_0x104865){
this['scale']['setTo'](_0x1199af,_0x104865);
this['lastScale']['setTo'](_0x1199af,_0x104865);
this['_scale']['setTo'](_0x1199af,_0x104865);

},'setLength':function(){
var _0x776de7=this['getBounds']();
this['width']=_0x776de7['width'];
this['height']=_0x776de7['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'sortByYAscending':function(){
for(var _0x3814de=[];
_0x3814de['length']<this['children']['length'];
){
for(var _0x737d4d=null,_0x756282=0x0;
_0x756282<this['children']['length'];
_0x756282++){
var _0x4ae5f0=this['children'][_0x756282];
if(!(0x0<=_0x3814de['indexOf'](_0x4ae5f0)))if(_0x737d4d){
var _0x3b76e7=_0x4ae5f0['getBounds'](),_0x3b76e7=_0x3b76e7['y']+_0x3b76e7['height'],_0x417612=_0x737d4d['getBounds']();
_0x3b76e7<_0x417612['y']+_0x417612['height']&&(_0x737d4d=_0x4ae5f0);

}else _0x737d4d=_0x4ae5f0;

}_0x3814de['push'](_0x737d4d);

}this['children']=[];
for(_0x756282=0x0;
_0x756282<_0x3814de['length'];
_0x756282++)_0x4ae5f0=_0x3814de[_0x756282],this['children']['push'](_0x4ae5f0);
ig['game']['checkZIndexGroups']();
this['setLength']();

},'update':function(){
this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&(this['sorting'](),this['updateChildren'](),this['setLength'](),this['setProperty']());

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']){
var _0x2af59b=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x531493=_0x2af59b['x']+this['x']-ig['game']['screen']['x'],_0x2af59b=_0x2af59b['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x2af59b=ig['responsive']['toAnchor'](_0x531493,_0x2af59b,ig['game']['anchorType']),_0x531493=_0x2af59b['x'],_0x2af59b=_0x2af59b['y']);
var _0x1dc3ca=0x1,_0x1582c9=0x1;
0x0>this['scale']['x']&&(_0x1dc3ca=-0x1);
0x0>this['scale']['y']&&(_0x1582c9=-0x1);
var _0xe8e484=ig['system']['context'];
_0xe8e484['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0xe8e484['translate'](ig['system']['getDrawPos'](_0x531493),ig['system']['getDrawPos'](_0x2af59b));
_0xe8e484['rotate'](this['rotation']);
_0xe8e484['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x1dc3ca||0x0>_0x1582c9)_0xe8e484['save'](),_0xe8e484['scale'](_0x1dc3ca,_0x1582c9);
_0xe8e484['translate'](ig['system']['getDrawPos'](-_0x531493),ig['system']['getDrawPos'](-_0x2af59b));
this['drawChildren']();
(0x0>_0x1dc3ca||0x0>_0x1582c9)&&_0xe8e484['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
_0xe8e484['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-image')['requires']('plugins.addon.raw-image')['defines'](function(){
ig['AddImage']=ig['RawImage']['extend']({
'name':'Image','sourceX':0x0,'sourceY':0x0,'spriteData':null,'isReady':!0x1,'isResponsive':!0x0,'init':function(_0x4ddf77,_0x270c35,_0x279aa7,_0x3adce5){
this['parent'](_0x279aa7,_0x3adce5);
this['x']=_0x4ddf77;
this['y']=_0x270c35;
this['oriData']=this['data'];

},'addChild':function(_0x4367fe){
_0x4367fe['groupParent']=this;
this['children']['push'](_0x4367fe);
ig['game']['checkZIndexGroups']();
try{
_0x4367fe['setProperty']();

}catch(_0x520c51){

}
},'removeChild':function(_0x804aa4){
var _0x4870da=this['children']['indexOf'](_0x804aa4);
this['children']['splice'](_0x4870da,0x1);
_0x804aa4['zIndex']=-0x1;
_0x804aa4['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setProperty':function(){
var _0x3e4349=this['setLength'](),_0x3f2764=_0x3e4349['x'],_0x3e4349=_0x3e4349['y'],_0x712900=-(_0x3f2764*this['anchor']['x']),_0x23c009=-(_0x3e4349*this['anchor']['y']);
this['groupParent']&&ig['World']['parentPos'](this['groupParent'],this['x'],this['y']);
_0x3e4349=ig['game']['geom']['rectangle'](_0x712900,_0x23c009,_0x3f2764,_0x3e4349);
_0x3f2764=[];
_0x3f2764[0x0]={
'x':_0x3e4349['x'],'y':_0x3e4349['y']
};
_0x3f2764[0x1]={
'x':_0x3e4349['right'],'y':_0x3e4349['y']
};
_0x3f2764[0x2]={
'x':_0x3e4349['right'],'y':_0x3e4349['bottom']
};
_0x3f2764[0x3]={
'x':_0x3e4349['x'],'y':_0x3e4349['bottom']
};
for(_0x3e4349=0x0;
_0x3e4349<_0x3f2764['length'];
_0x3e4349++)_0x712900=ig['World']['parentPos'](this,_0x3f2764[_0x3e4349]['x'],_0x3f2764[_0x3e4349]['y']),_0x3f2764[_0x3e4349]={
'x':_0x712900['x'],'y':_0x712900['y']
};
_0x3f2764=ig['World']['getBounds'](_0x3f2764);
this['pos']['x']=_0x3f2764['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x3f2764['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x3e4349=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x3e4349['x'],this['pos']['y']=_0x3e4349['y']);
this['size']['x']=_0x3f2764['width'];
this['size']['y']=_0x3f2764['height'];
_0x3f2764=this['lastScale']['y'];
_0x3e4349=this['scale']['y'];
(this['scale']['x']!=this['lastScale']['x']||_0x3e4349!=_0x3f2764)&&this['setScale'](this['scale']['x'],this['scale']['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'setLength':function(){
var _0x537045={
'x':this['size']['x'],'y':this['size']['y']
};
this['curFrameData']?(_0x537045['x']=this['curFrameData']['frame']['w'],_0x537045['y']=this['curFrameData']['frame']['h']):0x0>=this['frameName']['length']&&(_0x537045['x']=this['width'],_0x537045['y']=this['height']);
return _0x537045;

},'setAngle':function(_0x246165){
this['_angle']=_0x246165;
this['rotation']=this['angle']['toRad']();

},'setRotation':function(_0x57bee7){
this['_rotation']=_0x57bee7;
this['angle']=this['rotation']['toDeg']();

},'getBounds':function(){
return ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

},'updateChildren':function(){
for(var _0x2477f6=0x0;
_0x2477f6<this['children']['length'];
_0x2477f6++){
var _0x393433=this['children'][_0x2477f6];
_0x393433&&_0x393433['exists']&&_0x393433['alive']&&_0x393433['update']&&_0x393433['update']();

}
},'drawChildren':function(){
for(var _0x3b9ee7=0x0;
_0x3b9ee7<this['children']['length'];
_0x3b9ee7++){
var _0x3790fb=this['children'][_0x3b9ee7];
_0x3790fb&&_0x3790fb['exists']&&_0x3790fb['alive']&&_0x3790fb['draw']&&_0x3790fb['draw']();

}
},'kill':function(){
this['exists']=!0x1;
for(var _0x1eee7a=0x0;
_0x1eee7a<this['children']['length'];
_0x1eee7a++)this['children'][_0x1eee7a]['kill']();
ig['game']['checkZIndexGroups']();
_0x1eee7a=ig['system']['context'];
_0x1eee7a['save']();
_0x1eee7a['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x1eee7a['restore']();

},'setScale':function(_0x24031b,_0x456614){
this['scale']['setTo'](_0x24031b,_0x456614);
this['lastScale']['setTo'](_0x24031b,_0x456614);
this['_scale']['setTo'](Math['abs'](_0x24031b),Math['abs'](_0x456614));

},'update':function(){
this['parent']();
this['setProperty']();
this['updateChildren']();

},'draw':function(){
if(this['exists']&&this['visible'])if(0x1>this['size']['x']||0x1>this['size']['y'])this['checkProperties'](),this['setFrame']();
else if(!(0x1>this['drawSize']['x']||0x1>this['drawSize']['y'])){
var _0x30d43b=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x195760=_0x30d43b['x']+this['x']-ig['game']['screen']['x'],_0x30d43b=_0x30d43b['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x30d43b=ig['responsive']['toAnchor'](_0x195760,_0x30d43b,ig['game']['anchorType']),_0x195760=_0x30d43b['x'],_0x30d43b=_0x30d43b['y']);
var _0xcc7c9c=this['sourceX'],_0x84af64=this['sourceY'],_0x5d5557=this['drawSize']['x'],_0xf7e9f=this['drawSize']['y'],_0x447dc0=0x1,_0x40e6d7=0x1;
0x0>this['scale']['x']&&(_0x447dc0=-0x1);
0x0>this['scale']['y']&&(_0x40e6d7=-0x1);
this['rotation']['toDeg']();
var _0x23cd28=this['size']['x'],_0x912bfc=this['size']['y'];
this['curFrameData']?(_0x23cd28=this['curFrameData']['frame']['w'],_0x912bfc=this['curFrameData']['frame']['h']):0x0>=this['frameName']['length']&&(_0x23cd28=this['width'],_0x912bfc=this['height']);
var _0x23cd28=_0x23cd28*this['anchor']['x'],_0x912bfc=_0x912bfc*this['anchor']['y'],_0x968108=ig['system']['context'];
_0x968108['save']();
0x1!=this['alpha']&&(_0x968108['globalAlpha']=this['alpha']);
_0x968108['translate'](ig['system']['getDrawPos'](_0x195760),ig['system']['getDrawPos'](_0x30d43b));
_0x968108['rotate'](this['rotation']);
_0x968108['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x447dc0||0x0>_0x40e6d7)_0x968108['save'](),_0x968108['scale'](_0x447dc0,_0x40e6d7);
_0x968108['translate'](ig['system']['getDrawPos'](-_0x195760),ig['system']['getDrawPos'](-_0x30d43b));
_0x968108['translate'](ig['system']['getDrawPos'](_0x195760-_0x23cd28),ig['system']['getDrawPos'](_0x30d43b-_0x912bfc));
this['parent'](0x0,0x0,_0xcc7c9c,_0x84af64,_0x5d5557,_0xf7e9f,!0x1,!0x1);
_0x968108['translate'](ig['system']['getDrawPos'](-_0x195760+_0x23cd28),ig['system']['getDrawPos'](-_0x30d43b+_0x912bfc));
this['drawChildren']();
(0x0>_0x447dc0||0x0>_0x40e6d7)&&_0x968108['restore']();
0x1!=this['alpha']&&(_0x968108['globalAlpha']=0x1);
ig['system']['context']['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.custom-text')['requires']('game.entities.addon.custom-entity','plugins.addon.add-signal')['defines'](function(){
EntityCustomText=EntityCustomEntity['extend']({
'name':'Text','fontType':'','fontSize':0xc,'lineSpacing':0x0,'fill':'#ffffff','wordWrap':!0x1,'wordWrapWidth':0x0,'stroke':'black','strokeThickness':0x0,'lines':[],'fontWeight':'normal','miterLimit':0x2,'textAnchor':{
'x':0x0,'y':0x0
},'exists':!0x0,'showText':'','align':'left','style':{
'enableShadow':!0x1,'shadowOffsetX':0x0,'shadowOffsetY':0x0,'shadowColor':'black','shadowBlur':0x0,'shadowStroke':!0x1,'shadowFill':!0x1
},'textReady':!0x1,'gradientData':{
'enabled':!0x1,'colors':[],'typeGradient':'none','gradientPos':{
'x':0x0,'y':0x0
},'gradient':null
},'init':function(_0x18f728,_0x1a9b03,_0xac3efc){
this['x']=_0x18f728;
this['y']=_0x1a9b03;
this['parent'](_0x18f728,_0x1a9b03,_0xac3efc);
this['showText']='';
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);

},'inputProperty':function(_0x562d14,_0x2b09dd,_0x40bd75){
this['showText']=_0x562d14;
this['fontSize']=_0x2b09dd;
this['fontType']=_0x40bd75;
this['updateText']();

},'setShadow':function(_0x3f19a5,_0x540f4b,_0x505d4c,_0x7b80af,_0x177d44,_0x57f3b6){
void 0x0===_0x3f19a5&&(_0x3f19a5=0x0);
void 0x0===_0x540f4b&&(_0x540f4b=0x0);
void 0x0===_0x505d4c&&(_0x505d4c='rgba(0,\x200,\x200,\x201)');
void 0x0===_0x7b80af&&(_0x7b80af=0x0);
void 0x0===_0x177d44&&(_0x177d44=!0x0);
void 0x0===_0x57f3b6&&(_0x57f3b6=!0x0);
this['style']['shadowOffsetX']=_0x3f19a5;
this['style']['shadowOffsetY']=_0x540f4b;
this['style']['shadowColor']=_0x505d4c;
this['style']['shadowBlur']=_0x7b80af;
this['style']['shadowStroke']=_0x177d44;
this['style']['shadowFill']=_0x57f3b6;
this['style']['enableShadow']=!0x0;
return this;

},'checkLines':function(){
var _0x233cae='';
try{
var _0x3e8d52=this['showText'],_0xb4e1a0=_0x3e8d52['split']('\x0a');

}catch(_0x15441f){
throw'text\x20not\x20detected';

}_0x3e8d52=this['showText'];
_0xb4e1a0=_0x3e8d52['split']('\x0a');
if(this['wordWrap']){
var _0x3e8d52=ig['system']['context'],_0x2ff1b1=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x3e8d52['save']();
_0x3e8d52['font']=_0x2ff1b1;
0x0<this['strokeThickness']&&(_0x3e8d52['strokeStyle']=this['stroke'],_0x3e8d52['lineWidth']=this['strokeThickness']);
for(_0x2ff1b1=0x0;
_0x2ff1b1<_0xb4e1a0['length'];
_0x2ff1b1++){
for(var _0x52bf54=_0xb4e1a0[_0x2ff1b1]['split']('\x20'),_0x3cf8dc=0x0,_0x34877d=0x0;
_0x34877d<_0x52bf54['length'];
_0x34877d++){
var _0x5469ec=_0x52bf54[_0x34877d],_0x13823a='\x20';
_0x34877d==_0x52bf54['length']-0x1&&(_0x13823a='');
_0x5469ec+=_0x13823a;
_0x13823a=_0x3e8d52['measureText'](_0x5469ec)['width'];
_0x3cf8dc+=_0x13823a;
_0x3cf8dc>=this['wordWrapWidth']&&(_0x5469ec='\x0a'+_0x5469ec,_0x3cf8dc=_0x13823a);
_0x233cae+=_0x5469ec;

}_0x2ff1b1<_0xb4e1a0['length']-0x1&&(_0x233cae+='\x0a');

}_0x3e8d52['restore']();
return _0x233cae;

}return _0x3e8d52;

},'updateText':function(){
this['lines']=[];
for(var _0x4a9d9b=this['checkLines']()['split']('\x0a'),_0x41afdc=0x0;
_0x41afdc<_0x4a9d9b['length'];
_0x41afdc++)this['lines']['push'](_0x4a9d9b[_0x41afdc]);
this['textAnchor']['x']=0x0;
switch(this['align']){
case'right':this['textAnchor']['x']=0x1;
break;
case'center':this['textAnchor']['x']=0.5;
break;
case'left':this['textAnchor']['x']=0x0;

}this['getDimension']();

},'getDimension':function(){
var _0x1fa0c7=ig['system']['context'],_0x42487a=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x1fa0c7['save']();
_0x1fa0c7['font']=_0x42487a;
for(var _0x42487a=null,_0x68fde7=0x0,_0x48d6b1=0x0;
_0x48d6b1<this['lines']['length'];
_0x48d6b1++){
for(var _0xb9820=this['lines'][_0x48d6b1],_0x522358=0x0,_0x3a843c=0x0;
_0x3a843c<_0xb9820['length'];
_0x3a843c++)var _0x1d857f=_0x1fa0c7['measureText'](_0xb9820[_0x3a843c])['width'],_0x522358=_0x522358+_0x1d857f;
_0x42487a?_0x522358>_0x42487a&&(_0x42487a=_0x522358):_0x42487a=_0x522358;
_0x68fde7+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x42487a;
this['height']=_0x68fde7;
_0x1fa0c7['restore']();

},'setLength':function(){
var _0x5215a2=this['_scale']['x']*this['width'],_0x3c9dd3=this['_scale']['y']*this['height'],_0x5215a2=this['groupParent']?ig['World']['getGlobalDimension'](this['groupParent'],_0x5215a2,_0x3c9dd3):{
'width':_0x5215a2,'height':_0x3c9dd3
};
return{
'x':_0x5215a2['width'],'y':_0x5215a2['height']
};

},'setScale':function(_0x126354,_0x30162f){
this['scale']['setTo'](_0x126354,_0x30162f);
this['lastScale']['setTo'](_0x126354,_0x30162f);
this['_scale']['setTo'](Math['abs'](_0x126354),Math['abs'](_0x30162f));

},'setText':function(_0x99253){
this['showText']=_0x99253+'';

},'getBounds':function(){
var _0x1a4064=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x1a4064['x'],_0x1a4064['right'],_0x1a4064['y'],_0x1a4064['bottom']);

},'setProperty':function(){
var _0x1cd992=this['width'],_0x5aaba6=this['height'],_0xc3c154=-(_0x1cd992*this['anchor']['x']),_0xf50c8b=-(_0x5aaba6*this['anchor']['y']);
0x0>this['scale']['x']&&(_0xc3c154=-((0x1-this['anchor']['x'])*_0x1cd992));
0x0>this['scale']['y']&&(_0xf50c8b=-((0x1-this['anchor']['y'])*_0x5aaba6));
_0x5aaba6=ig['game']['geom']['rectangle'](_0xc3c154,_0xf50c8b,_0x1cd992,_0x5aaba6);
_0x1cd992=[];
_0x1cd992[0x0]={
'x':_0x5aaba6['x'],'y':_0x5aaba6['y']
};
_0x1cd992[0x1]={
'x':_0x5aaba6['right'],'y':_0x5aaba6['y']
};
_0x1cd992[0x2]={
'x':_0x5aaba6['right'],'y':_0x5aaba6['bottom']
};
_0x1cd992[0x3]={
'x':_0x5aaba6['x'],'y':_0x5aaba6['bottom']
};
for(_0x5aaba6=0x0;
_0x5aaba6<_0x1cd992['length'];
_0x5aaba6++)_0xc3c154=ig['World']['parentPos'](this,_0x1cd992[_0x5aaba6]['x'],_0x1cd992[_0x5aaba6]['y']),_0x1cd992[_0x5aaba6]={
'x':_0xc3c154['x'],'y':_0xc3c154['y']
};
_0x1cd992=ig['World']['getBounds'](_0x1cd992);
this['pos']['x']=_0x1cd992['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x1cd992['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5aaba6=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x5aaba6['x'],this['pos']['y']=_0x5aaba6['y']);
this['size']['x']=_0x1cd992['width'];
this['size']['y']=_0x1cd992['height'];
_0x1cd992=this['lastScale']['y'];
_0x5aaba6=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x5aaba6!=_0x1cd992)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'addChild':function(_0xe32f3f){
_0xe32f3f['groupParent']=this;
this['children']['push'](_0xe32f3f);
ig['game']['checkZIndexGroups']();
try{
_0xe32f3f['setProperty']();

}catch(_0x5f165e){

}
},'removeChild':function(_0x2d2c23){
var _0x4166fa=this['children']['indexOf'](_0x2d2c23);
this['children']['splice'](_0x4166fa,0x1);
_0x2d2c23['zIndex']=-0x1;
_0x2d2c23['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'checkPointer':function(){
if(this['inputEnabled']){
var _0x24251e=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x1068ed=ig['game']['pointer']['pos'];
_0x1068ed['x']>=_0x24251e['x']&&_0x1068ed['x']<=_0x24251e['right']&&_0x1068ed['y']>=_0x24251e['y']&&_0x1068ed['y']<=_0x24251e['bottom']&&ig['game']['pointer']['check'](this);

}
},'update':function(){
this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&(this['sorting'](),this['updateText'](),this['setProperty'](),this['updateChildren'](),this['checkPointer'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'setGradient':function(_0x2419b5,_0x79c461,_0x7aa2a1){
0x2>_0x2419b5['length']||(this['gradientData']['enabled']=!0x0,this['gradientData']['colors']=_0x2419b5,this['gradientData']['typeGradient']=_0x7aa2a1?_0x7aa2a1:'none',this['gradientData']['gradientPos']=_0x79c461);

},'draw':function(){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x511d23=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x5297ec=_0x511d23['x']+this['x']-ig['game']['screen']['x'],_0x2ff96a=_0x511d23['y']+this['y']-ig['game']['screen']['y'],_0x511d23=_0x5297ec-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x33c2e2=_0x2ff96a-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0x558331=ig['responsive']['toAnchor'](_0x511d23,_0x33c2e2,ig['game']['anchorType']),_0x511d23=_0x558331['x'],_0x33c2e2=_0x558331['y'],_0x558331=ig['responsive']['toAnchor'](_0x5297ec,_0x2ff96a,ig['game']['anchorType']),_0x5297ec=_0x558331['x'],_0x2ff96a=_0x558331['y'];
var _0x404714=_0x558331=0x1;
0x0>this['scale']['x']&&(_0x558331=-0x1);
0x0>this['scale']['y']&&(_0x404714=-0x1);
var _0x1bbe49=ig['system']['context'],_0x1150db=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x1bbe49['save']();
0x1!=this['alpha']&&(_0x1bbe49['globalAlpha']=this['alpha']);
_0x1bbe49['translate'](ig['system']['getDrawPos'](_0x5297ec),ig['system']['getDrawPos'](_0x2ff96a));
_0x1bbe49['rotate'](this['rotation']);
_0x1bbe49['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x558331||0x0>_0x404714)_0x1bbe49['save'](),_0x1bbe49['scale'](_0x558331,_0x404714);
_0x1bbe49['translate'](ig['system']['getDrawPos'](-_0x5297ec),ig['system']['getDrawPos'](-_0x2ff96a));
if(this['gradientData']['enabled']){
for(var _0x5297ec=this['gradientData']['gradientPos'],_0x2ff96a=_0x1bbe49['createLinearGradient'](this['pos']['x'],this['pos']['y'],this['pos']['x']+_0x5297ec['x'],this['pos']['y']+_0x5297ec['y']),_0xb36c21=0x1/(this['gradientData']['colors']['length']-0x1),_0x53e004=0x0,_0x5297ec=0x0;
_0x5297ec<this['gradientData']['colors']['length'];
_0x5297ec++){
var _0x158379=this['gradientData']['colors'][_0x5297ec],_0x53e004=_0x53e004+_0xb36c21*_0x5297ec;
0x1<_0x53e004&&(_0x53e004=0x1);
_0x2ff96a['addColorStop'](_0x53e004+'',_0x158379);

}_0x5297ec=_0x2ff96a;

}else _0x5297ec=this['fill'];
_0x1bbe49['fillStyle']=_0x5297ec;
_0x1bbe49['textBaseline']='alphabetic';
_0x1bbe49['font']=_0x1150db;
_0x1bbe49['textAlign']=this['align'];
_0x1bbe49['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x1bbe49['save'](),_0x1bbe49['shadowOffsetX']=this['style']['shadowOffsetX'],_0x1bbe49['shadowOffsetY']=this['style']['shadowOffsetY'],_0x1bbe49['shadowColor']=this['style']['shadowColor'],_0x1bbe49['shadowBlur']=this['style']['shadowBlur']);
for(_0x5297ec=0x0;
_0x5297ec<this['lines']['length'];
_0x5297ec++)_0x1150db=this['lines'][_0x5297ec],_0x2ff96a=this['fontSize']+this['lineSpacing'],_0x2ff96a=_0x33c2e2+0.8*_0x2ff96a+_0x5297ec*_0x2ff96a,0x0<this['strokeThickness']&&(_0x1bbe49['strokeStyle']=this['stroke'],_0x1bbe49['lineWidth']=this['strokeThickness'],_0x1bbe49['strokeText'](_0x1150db,_0x511d23,_0x2ff96a));
this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x1bbe49['restore']();
for(_0x5297ec=0x0;
_0x5297ec<this['lines']['length'];
_0x5297ec++)_0x1150db=this['lines'][_0x5297ec],_0x2ff96a=this['fontSize']+this['lineSpacing'],_0x2ff96a=_0x33c2e2+0.8*_0x2ff96a+_0x5297ec*_0x2ff96a,_0x1bbe49['fillText'](_0x1150db,_0x511d23,_0x2ff96a);
this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x1bbe49['restore']();
this['drawChildren']();
(0x0>_0x558331||0x0>_0x404714)&&_0x1bbe49['restore']();
0x1!=this['alpha']&&(_0x1bbe49['globalAlpha']=0x1);
_0x1bbe49['restore']();

}
},'rotateChar':function(_0x4349a3,_0x2bc609,_0x44b95f){
var _0x4f58db=ig['system']['context'];
_0x4f58db['save']();
_0x4f58db['translate'](ig['system']['getDrawPos'](_0x4349a3['x']),ig['system']['getDrawPos'](_0x4349a3['y']));
_0x4f58db['rotate'](_0x44b95f);
_0x4f58db['translate'](ig['system']['getDrawPos'](-_0x4349a3['x']),ig['system']['getDrawPos'](-_0x4349a3['y']));
_0x4f58db['fillText'](_0x2bc609,_0x4349a3['x'],_0x4349a3['y']);
_0x4f58db['restore']();

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

},'measureText':function(_0x298d01){
var _0x3e0e5c=ig['system']['context'];
_0x3e0e5c['save']();
_0x3e0e5c['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x298d01=_0x3e0e5c['measureText'](_0x298d01)['width'];
_0x3e0e5c['restore']();
return _0x298d01;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.manual-draw-entity')['requires']('game.entities.addon.custom-entity','plugins.addon.add-signal')['defines'](function(){
EntityManualDrawEntity=EntityCustomEntity['extend']({
'type':ig['Entity']['TYPE']['A'],'init':function(_0xd1a8a0,_0x5efe01,_0x1a8fc7){
this['x']=_0xd1a8a0;
this['y']=_0x5efe01;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0xd1a8a0,_0x5efe01,_0x1a8fc7);

},'setShape':function(){

},'addChild':function(_0x54018d){
_0x54018d['groupParent']=this;
this['children']['push'](_0x54018d);
ig['game']['checkZIndexGroups']();
try{
_0x54018d['setProperty']();

}catch(_0x1b6db4){

}
},'removeChild':function(_0x561241){
var _0x5b718e=this['children']['indexOf'](_0x561241);
this['children']['splice'](_0x5b718e,0x1);
_0x561241['zIndex']=-0x1;
_0x561241['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0x298e26,_0x30c748){
this['scale']['setTo'](_0x298e26,_0x30c748);
this['lastScale']['setTo'](_0x298e26,_0x30c748);
this['_scale']['setTo'](Math['abs'](_0x298e26),Math['abs'](_0x30c748));

},'getBounds':function(){
var _0x489f01=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x489f01['x'],_0x489f01['right'],_0x489f01['y'],_0x489f01['bottom']);

},'setProperty':function(){
var _0x235c5a=this['width'],_0x4227cd=this['height'],_0x4227cd=ig['game']['geom']['rectangle'](-(_0x235c5a*this['anchor']['x']),-(_0x4227cd*this['anchor']['y']),_0x235c5a,_0x4227cd),_0x235c5a=[];
_0x235c5a[0x0]={
'x':_0x4227cd['x'],'y':_0x4227cd['y']
};
_0x235c5a[0x1]={
'x':_0x4227cd['right'],'y':_0x4227cd['y']
};
_0x235c5a[0x2]={
'x':_0x4227cd['right'],'y':_0x4227cd['bottom']
};
_0x235c5a[0x3]={
'x':_0x4227cd['x'],'y':_0x4227cd['bottom']
};
for(_0x4227cd=0x0;
_0x4227cd<_0x235c5a['length'];
_0x4227cd++){
var _0x258978=ig['World']['parentPos'](this,_0x235c5a[_0x4227cd]['x'],_0x235c5a[_0x4227cd]['y']);
_0x235c5a[_0x4227cd]={
'x':_0x258978['x'],'y':_0x258978['y']
};

}_0x235c5a=ig['World']['getBounds'](_0x235c5a);
this['pos']['x']=_0x235c5a['x'];
this['pos']['y']=_0x235c5a['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x4227cd=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x4227cd['x'],this['pos']['y']=_0x4227cd['y']);
this['size']['x']=_0x235c5a['width'];
this['size']['y']=_0x235c5a['height'];
_0x235c5a=this['lastScale']['y'];
_0x4227cd=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x4227cd!=_0x235c5a)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'update':function(){
this['exists']&&!(0x0>this['zIndex'])&&(this['setProperty'](),this['parent'](),this['updateChildren'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']&&Math['floor'](this['size']['x'])&&Math['floor'](this['size']['y'])){
var _0x1a1c07=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x2a6bc6=_0x1a1c07['x']+this['x'],_0x1a1c07=_0x1a1c07['y']+this['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x1a1c07=ig['responsive']['toAnchor'](_0x2a6bc6,_0x1a1c07,ig['game']['anchorType']),_0x2a6bc6=_0x1a1c07['x'],_0x1a1c07=_0x1a1c07['y']);
var _0x47f4e1=0x1,_0x5a14f3=0x1;
0x0>this['scale']['x']&&(_0x47f4e1=-0x1);
0x0>this['scale']['y']&&(_0x5a14f3=-0x1);
var _0x53e907=ig['system']['context'];
_0x53e907['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x53e907['translate'](ig['system']['getDrawPos'](_0x2a6bc6),ig['system']['getDrawPos'](_0x1a1c07));
_0x53e907['rotate'](this['rotation']);
_0x53e907['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x47f4e1||0x0>_0x5a14f3)_0x53e907['save'](),_0x53e907['scale'](_0x47f4e1,_0x5a14f3);
_0x53e907['translate'](ig['system']['getDrawPos'](-_0x2a6bc6),ig['system']['getDrawPos'](-_0x1a1c07));
this['drawImage']();
this['drawChildren']();
(0x0>_0x47f4e1||0x0>_0x5a14f3)&&_0x53e907['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x53e907['restore']();

}
},'drawImage':function(){
var _0x4bf124=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x3d5e67=_0x4bf124['y'],_0x392a6f=this['height'];
targetX=this['x']+_0x4bf124['x']-this['width']*this['anchor']['x'];
targetY=this['y']+_0x3d5e67-_0x392a6f*this['anchor']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x4bf124=ig['responsive']['toAnchor'](targetX,targetY,ig['game']['anchorType']),targetX=_0x4bf124['x'],targetY=_0x4bf124['y']);
_0x4bf124=ig['system']['context'];
_0x4bf124['save']();
_0x4bf124['translate'](ig['system']['getDrawPos'](targetX),ig['system']['getDrawPos'](targetY));
this['drawShape']();
_0x4bf124['translate'](ig['system']['getDrawPos'](-targetX),ig['system']['getDrawPos'](-targetY));
_0x4bf124['restore']();

},'drawShape':function(){

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.advanced-custom-text')['requires']('game.entities.addon.custom-text')['defines'](function(){
EntityAdvancedCustomText=EntityCustomText['extend']({
'textDatas':[],'inputProperty':function(_0x513b5c,_0x3c0576,_0x37483f){
if(Array['isArray'](_0x513b5c)){
this['textDatas']=[];
for(var _0xab867a='',_0x5cbefe=0x0;
_0x5cbefe<_0x513b5c['length'];
_0x5cbefe++){
var _0x2d583f=_0x513b5c[_0x5cbefe],_0xab867a=_0xab867a+_0x2d583f['text'];
this['textDatas']['push'](_0x2d583f);

}_0x513b5c=_0xab867a;

}this['parent'](_0x513b5c,_0x3c0576,_0x37483f);

},'checkLines':function(){
if(this['textDatas']){
try{
var _0x1e5f07=this['showText'],_0xfcb539=_0x1e5f07['split']('\x0a');

}catch(_0x519eda){
throw'text\x20not\x20detected';

}var _0x1e5f07=[],_0x13508d=ig['system']['context'],_0xfcb539=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x13508d['save']();
_0x13508d['font']=_0xfcb539;
0x0<this['strokeThickness']&&(_0x13508d['strokeStyle']=this['stroke'],_0x13508d['lineWidth']=this['strokeThickness']);
_0x1e5f07['push']([]);
for(var _0x1cd77a=0x0,_0x4d14e9=0x0;
_0x4d14e9<this['textDatas']['length'];
_0x4d14e9++)for(var _0x38d307=this['textDatas'][_0x4d14e9],_0xfcb539=_0x38d307['text']['split']('\x0a'),_0x186eee=0x0;
_0x186eee<_0xfcb539['length'];
_0x186eee++){
var _0x4c4364=_0xfcb539[_0x186eee]['split']('\x20');
0x0<_0x186eee&&(_0x1cd77a=0x0,_0x1e5f07['push']([]));
for(var _0x56cd91=_0x1e5f07[_0x1e5f07['length']-0x1],_0x44ea5f=0x0;
_0x44ea5f<_0x4c4364['length'];
_0x44ea5f++){
var _0x1677a7=_0x4c4364[_0x44ea5f];
if(0x0!=_0x1677a7['length']){
var _0x57b2f6='\x20';
_0x4d14e9<this['textDatas']['length']-0x1?0x1<_0xfcb539['length']&&_0x186eee<_0xfcb539['length']-0x1&&_0x44ea5f==_0x4c4364['length']-0x1&&(_0x57b2f6=''):_0x44ea5f==_0x4c4364['length']-0x1&&(_0x57b2f6='');
_0x1677a7+=_0x57b2f6;
this['wordWrap']&&(_0x57b2f6=_0x13508d['measureText'](_0x1677a7)['width'],_0x1cd77a+=_0x57b2f6,_0x1cd77a>=this['wordWrapWidth']&&(_0x1e5f07['push']([]),_0x56cd91=_0x1e5f07[_0x1e5f07['length']-0x1],_0x1cd77a=_0x57b2f6));
_0x56cd91['push']({
'text':_0x1677a7,'fill':_0x38d307['fill']
});

}
}
}return _0x1e5f07;

}return this['parent']();

},'updateText':function(){
if(this['textDatas']){
this['lines']=this['checkLines']();
this['textAnchor']['x']=0x0;
switch(this['align']){
case'right':this['textAnchor']['x']=0x1;
break;
case'center':this['textAnchor']['x']=0.5;
break;
case'left':this['textAnchor']['x']=0x0;

}this['getDimension']();

}else this['parent']();

},'getDimension':function(){
if(this['textDatas']){
var _0x448461=ig['system']['context'],_0x1f1038=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x448461['save']();
_0x448461['font']=_0x1f1038;
for(var _0x1f1038=null,_0x9ac430=0x0,_0x125853=0x0;
_0x125853<this['lines']['length'];
_0x125853++){
for(var _0x5943cf=this['lines'][_0x125853],_0x57dd80=0x0,_0x54634c=0x0;
_0x54634c<_0x5943cf['length'];
_0x54634c++)var _0x137716=_0x448461['measureText'](_0x5943cf[_0x54634c]['text'])['width'],_0x57dd80=_0x57dd80+_0x137716;
_0x1f1038?_0x57dd80>_0x1f1038&&(_0x1f1038=_0x57dd80):_0x1f1038=_0x57dd80;
_0x9ac430+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x1f1038+this['strokeThickness'];
this['height']=_0x9ac430+this['strokeThickness'];
_0x448461['restore']();

}else this['parent']();

},'draw':function(){
if(this['textDatas']){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x31ee85=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x50c626=_0x31ee85['x']+this['x'],_0x37a307=_0x31ee85['y']+this['y'],_0x31ee85=_0x50c626-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x1c91e7=_0x37a307-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0x135901=ig['responsive']['toAnchor'](_0x31ee85,_0x1c91e7,ig['game']['anchorType']),_0x31ee85=_0x135901['x'],_0x1c91e7=_0x135901['y'],_0x135901=ig['responsive']['toAnchor'](_0x50c626,_0x37a307,ig['game']['anchorType']),_0x50c626=_0x135901['x'],_0x37a307=_0x135901['y'];
var _0x4a2bf4=_0x135901=0x1;
0x0>this['scale']['x']&&(_0x135901=-0x1);
0x0>this['scale']['y']&&(_0x4a2bf4=-0x1);
var _0x405c0f=ig['system']['context'],_0xe319c2=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x405c0f['save']();
0x1!=this['alpha']&&(_0x405c0f['globalAlpha']=this['alpha']);
_0x405c0f['translate'](ig['system']['getDrawPos'](_0x50c626),ig['system']['getDrawPos'](_0x37a307));
_0x405c0f['rotate'](this['rotation']);
_0x405c0f['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x135901||0x0>_0x4a2bf4)_0x405c0f['save'](),_0x405c0f['scale'](_0x135901,_0x4a2bf4);
_0x405c0f['translate'](ig['system']['getDrawPos'](-_0x50c626),ig['system']['getDrawPos'](-_0x37a307));
_0x405c0f['textBaseline']='alphabetic';
_0x405c0f['font']=_0xe319c2;
_0x405c0f['textAlign']='left';
_0x405c0f['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x405c0f['save'](),_0x405c0f['shadowOffsetX']=this['style']['shadowOffsetX'],_0x405c0f['shadowOffsetY']=this['style']['shadowOffsetY'],_0x405c0f['shadowColor']=this['style']['shadowColor'],_0x405c0f['shadowBlur']=this['style']['shadowBlur']);
for(_0x50c626=0x0;
_0x50c626<this['lines']['length'];
_0x50c626++){
for(var _0x37a307=this['lines'][_0x50c626],_0xe319c2=this['fontSize']+this['lineSpacing'],_0xe319c2=_0x1c91e7-this['lineSpacing']+0.8*_0xe319c2+_0x50c626*_0xe319c2,_0x4279b0=0x0,_0x2711cc=0x0;
_0x2711cc<_0x37a307['length'];
_0x2711cc++)var _0x4ee28b=_0x37a307[_0x2711cc],_0x2f3bac=_0x4ee28b['text'],_0x1ccee5=_0x405c0f['measureText'](_0x2f3bac)['width'],_0x4279b0=_0x4279b0+_0x1ccee5;
for(var _0x4e6e61=_0x31ee85-_0x4279b0*this['textAnchor']['x'],_0x2711cc=_0x4279b0=0x0;
_0x2711cc<_0x37a307['length'];
_0x2711cc++){
var _0x4ee28b=_0x37a307[_0x2711cc],_0x2f3bac=_0x4ee28b['text'],_0x5c92fc=_0x4e6e61+_0x4279b0,_0x1ccee5=_0x405c0f['measureText'](_0x2f3bac)['width'];
0x0<this['strokeThickness']&&(_0x405c0f['strokeStyle']=this['stroke'],_0x405c0f['lineWidth']=this['strokeThickness'],_0x405c0f['strokeText'](_0x2f3bac,_0x5c92fc,_0xe319c2));
_0x4279b0+=_0x1ccee5;

}
}this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x405c0f['restore']();
for(_0x50c626=0x0;
_0x50c626<this['lines']['length'];
_0x50c626++){
_0x37a307=this['lines'][_0x50c626];
_0xe319c2=this['fontSize']+this['lineSpacing'];
_0xe319c2=_0x1c91e7-this['lineSpacing']+0.8*_0xe319c2+_0x50c626*_0xe319c2;
for(_0x2711cc=_0x4279b0=0x0;
_0x2711cc<_0x37a307['length'];
_0x2711cc++)_0x4ee28b=_0x37a307[_0x2711cc],_0x2f3bac=_0x4ee28b['text'],_0x1ccee5=_0x405c0f['measureText'](_0x2f3bac)['width'],_0x4279b0+=_0x1ccee5;
_0x4e6e61=_0x31ee85-_0x4279b0*this['textAnchor']['x'];
for(_0x2711cc=_0x4279b0=0x0;
_0x2711cc<_0x37a307['length'];
_0x2711cc++)_0x4ee28b=_0x37a307[_0x2711cc],_0x2f3bac=_0x4ee28b['text'],_0x5c92fc=_0x4e6e61+_0x4279b0,_0x1ccee5=_0x405c0f['measureText'](_0x2f3bac)['width'],_0x405c0f['fillStyle']=_0x4ee28b['fill'],_0x405c0f['fillText'](_0x2f3bac,_0x5c92fc,_0xe319c2),_0x4279b0+=_0x1ccee5;

}this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x405c0f['restore']();
this['drawChildren']();
(0x0>_0x135901||0x0>_0x4a2bf4)&&_0x405c0f['restore']();
0x1!=this['alpha']&&(_0x405c0f['globalAlpha']=0x1);
_0x405c0f['restore']();

}
}else this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.click-btn')['requires']('game.entities.addon.sprite','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityClickBtn=EntitySprite['extend']({
'name':'click-btn','btnType':0x1,'clickableLayer':null,'setProperties':function(_0x3cf877){
this['parent'](_0x3cf877);
this['onStartClick']=new ig['AddSignal'](this);
this['onGoing']=!0x1;
this['inputEnabled']=!0x0;
this['anchor']['setTo'](0.5);

},'createEffect':function(_0xef2d22){
var _0x5e791a=1.5*this['width'],_0x5e791a=ig['game']['spawnEntity'](EntityClickEffect,0x0,0x0,{
'width':_0x5e791a,'height':_0x5e791a
});
_0x5e791a['isResponsive']=this['isResponsive'];
_0x5e791a['setShape']();
this['addChild'](_0x5e791a);
_0x5e791a['activate'](_0xef2d22);

},'setFrame':function(){
this['parent']();

},'changePage':function(_0x2a4cb0){
ig['game']['changePage'](_0x2a4cb0);

},'moreGames':function(){
this['setProperty']();
this['div_layer_name']=this['name']='more-games';
_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']();

},'show':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x1f5213=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1f5213);

}
},'hide':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x15955b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x15955b);

}
},'tweenClick':function(){
csound['sfxPlay']('click');
var _0x4635e3=0.9*this['scale']['x'],_0x341190=0.9*this['scale']['y'];
this['createEffect'](97.5);
new Tweener(this['scale'])['to']({
'x':_0x4635e3,'y':_0x341190
},0.065)['easing'](ig['Tweener']['Easing']['Bounce']['EaseInOut'])['repeat'](0x1)['yoyo'](!0x0)['onComplete'](function(){
this['onGoing']=!0x1;
this['onClick']['dispatch']();
this['released']();

}['bind'](this))['start']();

},'checkArea':function(){

},'clicked':function(){
if((!ig['game']['transition']||!ig['game']['transition']['isClosed'])&&!this['isClicked']&&!this['onGoing'])this['onGoing']=this['isClicked']=!0x0,this['tweenClick'](),this['onStartClick']['dispatch']();

},'released':function(){
this['isClicked']&&!this['onGoing']&&(this['isClicked']=!0x1,this['onRelease']['dispatch']());

},'update':function(){
this['parent']();
this['clickableLayer']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

},'draw':function(){
this['parent']();

}
});
EntityClickEffect=EntityManualDrawEntity['extend']({
'fill':'white','init':function(_0x2a90d2,_0x1cbb31,_0x2fa807){
this['parent'](_0x2a90d2,_0x1cbb31,_0x2fa807);
this['setShape']();

},'setShape':function(){
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['outerCircle']={
'diameter':0x0
};
this['innerCircle']={
'diameter':0x0
};
this['anchor']['setTo'](0.5);

},'activate':function(_0x35be75){
var _0x129bbe=this['width'];
this['outerCircle']['diameter']=0x0;
this['innerCircle']['diameter']=0x0;
var _0x1c09ad=new ig['TweenDef'](this['innerCircle'])['to']({
'diameter':_0x129bbe
},_0x35be75)['onComplete'](function(){
this['kill']();

}['bind'](this));
new ig['TweenDef'](this['outerCircle'])['to']({
'diameter':_0x129bbe
},_0x35be75)['chain'](_0x1c09ad)['start']();

},'drawShape':function(){
var _0x2adbaa=ig['system']['context'];
_0x2adbaa['save']();
var _0x5516a7=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']),_0x5516a7=ig['game']['geom']['circle'](_0x5516a7['centerX'],_0x5516a7['centerY'],this['outerCircle']['diameter']),_0x250f57=ig['game']['geom']['circle'](_0x5516a7['x'],_0x5516a7['y'],this['innerCircle']['diameter']);
_0x2adbaa['beginPath']();
_0x2adbaa['arc'](_0x5516a7['x'],_0x5516a7['y'],_0x5516a7['radius'],0x0,0x2*Math['PI']);
_0x2adbaa['arc'](_0x250f57['x'],_0x250f57['y'],_0x250f57['radius'],0x0,0x2*Math['PI'],!0x0);
_0x2adbaa['fillStyle']=this['fill'];
_0x2adbaa['fill']();
_0x2adbaa['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.sound-btn')['requires']('game.entities.addon.sprite')['defines'](function(){
EntitySoundBtn=EntitySprite['extend']({
'mode':'music','init':function(_0x4948e1,_0x375cda,_0xee0452){
this['parent'](_0x4948e1,_0x375cda,_0xee0452);

},'setProperties':function(_0x1d8e57){
this['parent'](_0x1d8e57);
this['anchor']['setTo'](0.5);
this['text']=ig['game']['addText'](0x0,0x0,'',0x14,fonts['font1']);
this['text']['anchor']['setTo'](0.5);
this['text']['isResponsive']=this['isResponsive'];
this['addChild'](this['text']);
this['inputEnabled']=!0x0;
this['onClick']['add'](function(){
var _0x6920e='musicOn';
'sound'==this['mode']&&(_0x6920e='soundOn');
ig['game']['sessionData'][_0x6920e]=!ig['game']['sessionData'][_0x6920e];
ig['game']['save'](_0x6920e,ig['game']['sessionData'][_0x6920e]);
'music'==this['mode']?ig['game']['sessionData'][_0x6920e]?ig['soundHandler']['bgmPlayer']['unmute']():ig['soundHandler']['bgmPlayer']['mute']():ig['game']['sessionData'][_0x6920e]?ig['soundHandler']['sfxPlayer']['unmute']():ig['soundHandler']['sfxPlayer']['mute']();

},this);

},'update':function(){
this['parent']();
var _0x8bd9b9='musicOn';
'sound'==this['mode']&&(_0x8bd9b9='soundOn');
var _0x4491d6=_STRINGS['Game']['off'],_0x3c5657='white',_0x2d39f3='ingame/ui/btn-off';
ig['game']['sessionData'][_0x8bd9b9]&&(_0x4491d6=_STRINGS['Game']['on'],_0x3c5657='#2a553a',_0x2d39f3='ingame/ui/btn-on');
this['frameName']=_0x2d39f3;
this['text']['fill']=_0x3c5657;
this['text']['setText'](_0x4491d6);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.options')['requires']('game.entities.addon.group','plugins.addon.add-signal')['defines'](function(){
EntityOptions=EntityGroup['extend']({
'name':'setting-group','init':function(_0x3f4ceb,_0x282419,_0x27f3a2){
this['parent'](_0x3f4ceb,_0x282419,_0x27f3a2);
this['isSfxClicked']=this['isBgmClicked']=this['onGoing']=this['isActive']=!0x1;
this['onResume']=new ig['AddSignal'](this);
this['startResume']=new ig['AddSignal'](this);
this['onPause']=new ig['AddSignal'](this);
this['onStartPause']=new ig['AddSignal'](this);
this['create']();

},'create':function(){
this['mode']='setting';
this['bg']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/settings/bg');
this['bg']['anchor']['setTo'](0.5);
this['bg']['y']+=0.5*this['bg']['size']['y'];
this['add'](this['bg']);
this['showTitle']=ig['game']['addText'](0x0,this['bg']['y']-0.42*this['bg']['size']['y'],_STRINGS['Game']['settings'],0x1e,fonts['font1']);
this['showTitle']['anchor']['setTo'](0.5);
this['showTitle']['fill']='white';
this['add'](this['showTitle']);
this['gBgm']=ig['game']['addGroup'](0x0,this['bg']['y']-0.19*this['bg']['size']['y']);
this['add'](this['gBgm']);
this['gBgmBar']=ig['game']['addGroup'](0.45*this['bg']['size']['x'],0x0);
this['gBgm']['add'](this['gBgmBar']);
this['bgmBarBg']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/settings/bar-bg');
this['bgmBarBg']['anchor']['setTo'](0x0,0.5);
this['bgmBarBg']['inputEnabled']=!0x0;
this['bgmBarBg']['onClick']['add'](function(){
this['isBgmClicked']=!0x0;

},this);
this['bgmBarBg']['onRelease']['add'](function(){
csound['sfxPlay']('click');
this['isBgmClicked']=!0x1;
ig['game']['save']('bgmVol',ig['game']['sessionData']['bgmVol']);

},this);
this['gBgmBar']['add'](this['bgmBarBg']);
this['gBgmBar']['x']-=this['bgmBarBg']['size']['x'];
this['bgmBar']=ig['CallAsset']['addFrameImage'](this['bgmBarBg']['x'],this['bgmBarBg']['y'],'ingame/settings/bar');
this['bgmBar']['anchor']['setTo'](0x0,0.5);
this['gBgmBar']['add'](this['bgmBar']);
this['bgmSlider']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/settings/slider');
this['bgmSlider']['anchor']['setTo'](0.5);
this['bgmSlider']['inputEnabled']=!0x0;
this['bgmSlider']['onClick']['add'](function(){
console['log']('bgm\x20click');
this['isBgmClicked']=!0x0;

},this);
this['bgmSlider']['onRelease']['add'](function(){
csound['sfxPlay']('click');
ig['game']['save']('bgmVol',ig['game']['sessionData']['bgmVol']);
this['isBgmClicked']=!0x1;

},this);
this['gBgmBar']['add'](this['bgmSlider']);
this['gSfx']=ig['game']['addGroup'](0x0,this['gBgm']['y']+0.25*this['bg']['size']['y']);
this['add'](this['gSfx']);
this['gSfxBar']=ig['game']['addGroup'](this['gBgmBar']['x'],this['gBgmBar']['y']);
this['gSfx']['add'](this['gSfxBar']);
this['sfxBarBg']=ig['CallAsset']['addFrame'](0x0,0x0,this['bgmBarBg']['frameName']);
this['sfxBarBg']['anchor']['setTo'](0x0,0.5);
this['sfxBarBg']['inputEnabled']=!0x0;
this['sfxBarBg']['onClick']['add'](function(){
this['isSfxClicked']=!0x0;

},this);
this['sfxBarBg']['onRelease']['add'](function(){
csound['sfxPlay']('click');
this['isSfxClicked']=!0x1;
ig['game']['save']('sfxVol',ig['game']['sessionData']['sfxVol']);

},this);
this['gSfxBar']['add'](this['sfxBarBg']);
this['sfxBar']=ig['CallAsset']['addFrameImage'](this['sfxBarBg']['x'],this['sfxBarBg']['y'],this['bgmBar']['frameName']);
this['sfxBar']['anchor']['setTo'](0x0,0.5);
this['gSfxBar']['add'](this['sfxBar']);
this['sfxSlider']=ig['CallAsset']['addFrame'](0x0,0x0,this['bgmSlider']['frameName']);
this['sfxSlider']['anchor']['setTo'](0.5);
this['sfxSlider']['inputEnabled']=!0x0;
this['sfxSlider']['onClick']['add'](function(){
this['isSfxClicked']=!0x0;

},this);
this['sfxSlider']['onRelease']['add'](function(){
csound['sfxPlay']('click');
this['isSfxClicked']=!0x1;
ig['game']['save']('sfxVol',ig['game']['sessionData']['sfxVol']);

},this);
this['gSfxBar']['add'](this['sfxSlider']);
this['okBtn']=ig['CallAsset']['addFrame'](0x0,this['bg']['y']+0.28*this['bg']['size']['y'],'ingame/buttons/circle-btn',{

},EntityClickBtn);
this['okBtn']['anchor']['setTo'](0.5);
this['okBtn']['onClick']['add'](function(){
this['disappear']();

},this);
this['add'](this['okBtn']);
var _0x1773c5=ig['game']['addText'](-0x1,0x0,_STRINGS['Buttons']['ok'],0x23,fonts['font1']);
_0x1773c5['anchor']['setTo'](0.5);
_0x1773c5['fill']='white';
this['okBtn']['addChild'](_0x1773c5);
this['setStartVolume']();

},'pauseFunction':function(){
this['mode']='pause';
this['showTitle']['setText'](_STRINGS['Game']['paused']);
this['okBtn']['x']+=0.6*this['okBtn']['size']['x'];
this['homeBtn']=ig['CallAsset']['addFrame'](this['okBtn']['x']-1.2*this['okBtn']['size']['x'],this['okBtn']['y'],'ingame/buttons/home-btn',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](ig['game']['disableBtns'],ig['game']);
this['homeBtn']['onClick']['add'](function(_0x591b2a){
curState()['bgmStop']();
_0x591b2a['changePage'](LevelMainmenu);

},this);
this['add'](this['homeBtn']);

},'setStartVolume':function(){
this['y']=1.1*-this['bg']['size']['y'];
this['alpha']=0x0;
this['visible']=!0x1;
curState()['greyBg']['alpha']=0x0;

},'moreBtnSetting':function(){
if(_SETTINGS['MoreGames']['Enabled']){
var _0x169f42=ig['game']['director']['levels']['indexOf'](LevelMainmenu);
ig['game']['director']['currentLevel']==_0x169f42&&(this['isActive']?curState()['moreBtn']['hide']():curState()['moreBtn']['show']());

}
},'buttonEnabled':function(){
this['okBtn']['inputEnabled']=this['isActive']?!0x0:!0x1;

},'appear':function(){
if(!this['onGoing']){
this['onStartPause']['dispatch']();
this['visible']=this['isActive']=this['onGoing']=!0x0;
this['buttonEnabled']();
this['moreBtnSetting']();
var _0x259329=curState()['centerY']-0.5*this['bg']['size']['y'];
curState()['greyBg']['visible']=!0x0;
new Tweener(curState()['greyBg'])['to']({
'alpha':0x1
},0.3)['start']();
new Tweener(this)['to']({
'alpha':0x1,'y':_0x259329
},0.3)['onComplete'](function(){
this['onGoing']=!0x1;
this['onPause']['dispatch']();
'pause'==this['mode']&&ig['Tweener']['pause']();

}['bind'](this))['start']();
'pause'==this['mode']&&(curState()['gamePaused']=!0x0);

}
},'disappear':function(){
if(!this['onGoing']){
this['onGoing']=!0x0;
this['isActive']=!0x1;
this['startResume']['dispatch']();
new Tweener(curState()['greyBg'])['to']({
'alpha':0x0
},0.3)['start']();
var _0x1750bf=1.1*-this['bg']['size']['y'];
new Tweener(this)['to']({
'alpha':0x0,'y':_0x1750bf
},0.3)['onComplete'](function(){
this['visible']=this['onGoing']=!0x1;
curState()['greyBg']['visible']=!0x1;
'pause'==this['mode']&&(curState()['gamePaused']=!0x1,ig['Tweener']['resume']());
this['moreBtnSetting']();
this['onResume']['dispatch']();

}['bind'](this))['start']();

}
},'updateBgm':function(){
if(this['isActive']&&this['isBgmClicked']){
var _0x482ac6=this['bgmBarBg']['size']['x'],_0x1f722f=ig['game']['pointer']['pos']['x']-this['gBgmBar']['pos']['x'];
0x0>_0x1f722f&&(_0x1f722f=0x0);
_0x1f722f>this['bgmBarBg']['size']['x']&&(_0x1f722f=this['bgmBarBg']['size']['x']);
_0x482ac6=_0x1f722f/_0x482ac6;
ig['soundHandler']['bgmPlayer']['volume'](_0x482ac6);
ig['game']['sessionData']['bgmVol']=_0x482ac6;
'vn-ctrl'==curState()['name']&&curState()['bgmVolume'](ig['game']['sessionData']['bgmVol']);

}
},'updateSfx':function(){
if(this['isActive']&&this['isSfxClicked']){
var _0x1929e7=this['sfxBarBg']['size']['x'],_0x1a7cbf=ig['game']['pointer']['pos']['x']-this['gSfxBar']['pos']['x'];
0x0>_0x1a7cbf&&(_0x1a7cbf=0x0);
_0x1a7cbf>this['sfxBarBg']['size']['x']&&(_0x1a7cbf=this['sfxBarBg']['size']['x']);
_0x1929e7=_0x1a7cbf/_0x1929e7;
ig['soundHandler']['sfxPlayer']['volume'](_0x1929e7);
ig['game']['sessionData']['sfxVol']=_0x1929e7;
'vn-ctrl'==curState()['name']&&curState()['bgmVolume'](ig['game']['sessionData']['bgmVol']);

}
},'update':function(){
this['parent']();
this['updateBgm']();
this['updateSfx']();
var _0x4cb600=0.5*this['bgmSlider']['size']['x'],_0x190395=this['bgmBarBg']['size']['x']-0.5*this['bgmSlider']['size']['x'],_0x5e9799=ig['game']['sessionData']['bgmVol']*this['bgmBarBg']['size']['x'];
_0x5e9799<_0x4cb600?_0x5e9799=_0x4cb600:_0x5e9799>_0x190395&&(_0x5e9799=_0x190395);
var _0x1ff57b=ig['game']['sessionData']['sfxVol']*this['sfxBarBg']['size']['x'];
_0x1ff57b<_0x4cb600?_0x1ff57b=_0x4cb600:_0x1ff57b>_0x190395&&(_0x1ff57b=_0x190395);
this['bgmSlider']['x']=_0x5e9799;
this['sfxSlider']['x']=_0x1ff57b;
this['bgmBar']['size']['x']=_0x5e9799;
this['sfxBar']['size']['x']=_0x1ff57b;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.game-data')['defines'](function(){
ig['GameData']={
'correctScore':0x64,'wrongScore':-0x19,'gameTimeLimit':0x3c,'openAllStage':function(){

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.transition')['defines'](function(){
ig['Transition']=ig['Class']['extend']({
'name':'Transition','isClosed':!0x1,'isRunning':!0x1,'tweenTime':0.3,'visible':!0x1,'init':function(){

},'create':function(){
this['alpha']=0x1;
this['group']=[];
this['isClosed']=!0x0;

},'addSprite':function(_0x30a92d,_0x3688fd,_0x4a59a4,_0x39a21c,_0x11862d){
_0x30a92d=new EntitySprite(_0x30a92d,_0x3688fd,_0x11862d);
_0x30a92d['setProperties'](_0x4a59a4,_0x39a21c);
return _0x30a92d;

},'addZIndex':function(){
for(var _0x42e4e1=0x0;
_0x42e4e1<this['group']['length'];
_0x42e4e1++){
var _0x5035a4=this['group'][_0x42e4e1],_0x4dc74b=ig['game']['entities'][ig['game']['entities']['length']-0x1]['zIndex'];
ig['game']['entities']['push'](_0x5035a4);
_0x5035a4['zIndex']=_0x4dc74b+_0x42e4e1+0x1;
ig['game']['sortEntitiesDeferred']();

}
},'update':function(){
for(var _0xe5992d=0x0;
_0xe5992d<this['group']['length'];
_0xe5992d++)this['group'][_0xe5992d]['update']();

},'draw':function(){
if(this['visible']){
for(var _0x4c667e=0x0;
_0x4c667e<this['group']['length'];
_0x4c667e++)this['group'][_0x4c667e]['draw']();
_0x4c667e=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['game']['geomDebug']['rect'](_0x4c667e,'white',this['alpha']);

}
},'close':function(_0x4955cd){
!this['isRunning']&&!this['isClosed']&&(curState()['curtainBg']&&(curState()['curtainBg']['visible']=!0x0),this['isRunning']=this['visible']=!0x0,this['stateIdx']=_0x4955cd,new Tweener(this)['to']({
'alpha':0x1
},this['tweenTime'])['onComplete'](function(){
this['isRunning']=!0x1;
this['isClosed']=!0x0;
ig['game']['director']['loadLevel'](this['stateIdx']);

}['bind'](this))['start']());

},'open':function(){
!this['isRunning']&&this['isClosed']&&(this['isRunning']=!0x0,new Tweener(this)['to']({
'alpha':0x0
},this['tweenTime'])['onComplete'](function(){
this['visible']=this['isClosed']=this['isRunning']=!0x1;
curState()['curtainBg']&&(curState()['curtainBg']['visible']=!0x1);

}['bind'](this))['start']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.state-addon')['requires']('impact.game','plugins.addon.custom-storage','plugins.addon.random-generator','plugins.addon.math-collection','plugins.addon.custom-debug','plugins.addon.time-event','plugins.addon.geometry','plugins.addon.world','plugins.addon.asset-reader','plugins.addon.call-asset','plugins.addon.sprite-animation','game.entities.addon.custom-entity','plugins.addon.custom-image','plugins.addon.raw-image','game.entities.addon.sprite','game.entities.addon.group','plugins.addon.add-image','game.entities.addon.custom-text','game.entities.addon.manual-draw-entity','game.entities.addon.advanced-custom-text','game.entities.objects.click-btn','game.entities.objects.sound-btn','game.entities.objects.options','plugins.addon.game-data','plugins.addon.transition')['defines'](function(){
ig['Game']['inject']({
'groups':[],'addOnReady':!0x1,'useResponsive':!0x0,'anchorType':'default','prepareGame':function(){
this['addOnReady']=!0x1;
this['gw']=ig['responsive']['originalWidth'];
this['gh']=ig['responsive']['originalHeight'];
this['centerX']=this['gw']/0x2;
this['centerY']=this['gh']/0x2;
this['rnd']=new ig['RandomGenerator']([(Date['now']()*Math['random']())['toString']()]);
this['math']=new ig['MathCollection']();
this['customTime']=new ig['CustomTime']();
this['transition']=new ig['Transition']();
this['transition']['create']();
this['geomDebug']=new ig['CustomDebug']();
this['geom']=new ig['Geometry']();

},'loadLevel':function(_0x2c3605){
ig['game']['addOnReady']=!0x1;
this['parent'](_0x2c3605);

},'disableBtns':function(){
for(var _0xfa2cfb=0x0;
_0xfa2cfb<ig['game']['entities']['length'];
_0xfa2cfb++)ig['game']['entities'][_0xfa2cfb]['inputEnabled']=!0x1;
_SETTINGS['MoreGames']['Enabled']&&curState()['moreBtn']&&curState()['moreBtn']['exists']&&curState()['moreBtn']['hide']();

},'updateGroups':function(){
for(var _0x3b5d3b=0x0;
_0x3b5d3b<this['groups']['length'];
_0x3b5d3b++)this['groups'][_0x3b5d3b]['update']();

},'drawGroups':function(){
for(var _0x8acec0=0x0;
_0x8acec0<this['groups']['length'];
_0x8acec0++)this['groups'][_0x8acec0]['draw']();

},'update':function(){
if(ig['game']['addOnReady']){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['customTime']&&this['customTime']['update']();
this['updateGroups']();
this['transition']&&this['transition']['update']();
this['checkEntities']();
for(var _0x35189d=0x0;
_0x35189d<this['_deferredKill']['length'];
_0x35189d++)this['_deferredKill'][_0x35189d]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x35189d]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x49afb3 in this['backgroundAnims']){
var _0x35189d=this['backgroundAnims'][_0x49afb3],_0x527e98;
for(_0x527e98 in _0x35189d)_0x35189d[_0x527e98]['update']();

}
}else this['parent']();

},'draw':function(){
if(ig['game']['addOnReady']){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x8a3d9d;
for(_0x8a3d9d=0x0;
_0x8a3d9d<this['backgroundMaps']['length'];
_0x8a3d9d++){
var _0x5e4843=this['backgroundMaps'][_0x8a3d9d];
if(_0x5e4843['foreground'])break;
_0x5e4843['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x5e4843['draw']();

}this['drawGroups']();
this['transition']&&this['transition']['draw']();
for(_0x8a3d9d;
_0x8a3d9d<this['backgroundMaps']['length'];
_0x8a3d9d++)_0x5e4843=this['backgroundMaps'][_0x8a3d9d],_0x5e4843['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x5e4843['draw']();

}else this['parent']();

},'parentPos':function(_0x859df0){
for(var _0x8133dc={
'x':0x0,'y':0x0
},_0x338de5=!0x1;
!_0x338de5;
)_0x8133dc=this['countPos'](_0x859df0,_0x8133dc),_0x859df0['groupParent']?_0x859df0=_0x859df0['groupParent']:_0x338de5=!0x0;
return _0x8133dc;

},'countPos':function(_0x34f1f1,_0x1f4201){
_0x1f4201['x']+=_0x34f1f1['x'];
_0x1f4201['y']+=_0x34f1f1['y'];
return _0x1f4201;

},'checkVisibility':function(_0x5976ec){
var _0x42c665=!0x0;
if(_0x5976ec['visible'])for(var _0x5b20b0=!0x1;
!_0x5b20b0;
)_0x5976ec['groupParent']?(_0x5976ec=_0x5976ec['groupParent'],_0x5976ec['visible']||_0x5976ec['forseenVisible']||(_0x42c665=!0x1)):_0x5b20b0=!0x0;
else _0x5976ec['forseenVisible']||(_0x42c665=!0x1);
return _0x42c665;

},'checkZIndexGroups':function(){
for(var _0x57bc2b=this['tempZIndex']=0x0;
_0x57bc2b<this['groups']['length'];
_0x57bc2b++){
var _0x2f72ba=this['groups'][_0x57bc2b];
_0x2f72ba['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x2f72ba['children']&&0x0<_0x2f72ba['children']['length']&&this['checkZIndexChildren'](_0x2f72ba);

}this['sortEntitiesDeferred']();

},'checkZIndexChildren':function(_0x10eb92){
_0x10eb92=_0x10eb92['children'];
for(var _0x45982b=0x0;
_0x45982b<_0x10eb92['length'];
_0x45982b++){
var _0x3fc2e7=_0x10eb92[_0x45982b];
_0x3fc2e7['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x3fc2e7['children']&&0x0<_0x3fc2e7['children']['length']&&this['checkZIndexChildren'](_0x3fc2e7);

}
},'generateFrameNames':function(_0x3e8a52,_0x4341e9,_0x3b23e2){
_0x3b23e2=_0x3b23e2?_0x3b23e2:[];
for(var _0x176464=[];
_0x3e8a52<=_0x4341e9;
_0x3e8a52++)0x0<=_0x3b23e2['indexOf'](_0x3e8a52)||_0x176464['push'](_0x3e8a52);
return _0x176464;

},'addGroup':function(_0x671917,_0x52bfea,_0x21c3ee,_0xec167){
_0xec167=_0xec167?_0xec167:EntityGroup;
return ig['game']['spawnEntity'](_0xec167,_0x671917,_0x52bfea,_0x21c3ee);

},'addText':function(_0x223039,_0x3f120a,_0x287368,_0x38ed6e,_0x1d9c20,_0x35d60a,_0x1561f1){
_0x1561f1=_0x1561f1?_0x1561f1:EntityCustomText;
_0x223039=ig['game']['spawnEntity'](_0x1561f1,_0x223039,_0x3f120a,_0x35d60a);
_0x223039['inputProperty'](_0x287368,_0x38ed6e,_0x1d9c20);
return _0x223039;

},'changePage':function(_0x5c317c){
ig['game']['disableBtns']();
var _0x16d297=isNaN(_0x5c317c)?ig['game']['director']['levels']['indexOf'](_0x5c317c):_0x5c317c;
this['transition']?ig['game']['transition']['close'](_0x16d297):ig['game']['director']['jumpTo'](_0x5c317c);

},'decideHHMMSS':function(_0x37150e){
_0x37150e=this['countSec'](_0x37150e);
var _0x544ae0=parseInt(_0x37150e/0xe10),_0x1008c6=_0x37150e-0xe10*_0x544ae0;
_0x37150e=parseInt(_0x1008c6/0x3c);
var _0x1008c6=parseInt(_0x1008c6-0x3c*_0x37150e),_0xd069ac=_0x544ae0+'';
0xa>_0x544ae0&&(_0xd069ac='0'+_0x544ae0);
_0x544ae0=_0x37150e+'';
0xa>_0x37150e&&(_0x544ae0='0'+_0x37150e);
_0x37150e=_0x1008c6+'';
0xa>_0x1008c6&&(_0x37150e='0'+_0x1008c6);
return{
'h':_0xd069ac,'m':_0x544ae0,'s':_0x37150e
};

},'countMin':function(_0xcbe23a){
_0xcbe23a=this['countSec'](_0xcbe23a);
var _0x5120f3=parseInt(_0xcbe23a/0x3c);
_0xcbe23a=parseInt(_0xcbe23a-0x3c*_0x5120f3);
var _0x212e32=_0x5120f3+'';
0xa>_0x5120f3&&(_0x212e32='0'+_0x5120f3);
_0x5120f3=_0xcbe23a+'';
0xa>_0xcbe23a&&(_0x5120f3='0'+_0xcbe23a);
return _0x212e32+':'+_0x5120f3;

},'countSec':function(_0x43f3fd){
var _0xd21f7=Math['floor'](_0x43f3fd),_0x407cc1=_0xd21f7;
0x0<_0xd21f7?0x0<_0x43f3fd%_0xd21f7&&(_0x407cc1=_0xd21f7+0x1):_0x407cc1=_0x43f3fd>_0xd21f7?_0x407cc1+0x1:0x0;
return _0x407cc1;

},'writeThousands':function(_0x100e41){
var _0x53e383=_0x100e41+'';
if(0x3e8<=_0x100e41){
_0x100e41=0x0;
for(var _0x3cd19f=_0x53e383,_0x53e383='',_0x2c7bc0=_0x3cd19f['length']-0x1;
0x0<=_0x2c7bc0;
_0x2c7bc0--){
var _0x465d82=_0x3cd19f[_0x2c7bc0];
0x0==_0x100e41%0x3&&_0x2c7bc0<_0x3cd19f['length']-0x1&&(_0x465d82+=',',_0x100e41=0x0);
_0x53e383=_0x465d82+_0x53e383;
_0x100e41++;

}
}return _0x53e383;

},'upperCase':function(_0x338750){
return _0x338750[0x0]['toUpperCase']()+_0x338750['slice'](0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweener')['requires']('impact.game','plugins.addon.state-addon')['defines'](function(){
ig['Game']['inject']({
'update':function(){
this['parent']();
for(var _0x10a963=0x0;
_0x10a963<ig['Tweener']['tweens']['length'];
_0x10a963++){
var _0x39b9c0=ig['Tweener']['tweens'][_0x10a963];
_0x39b9c0['_running']&&_0x39b9c0['update']();

}
}
});
ig['Tweener']={
'tweens':[],'addTween':function(_0x3d5fa9){
this['tweens']['push'](_0x3d5fa9);

},'clearTweens':function(){
this['tweens']=[];

},'removeTween':function(_0x2edb66){
_0x2edb66=this['tweens']['indexOf'](_0x2edb66);
this['tweens']['splice'](_0x2edb66,0x1);

},'pause':function(){
for(var _0x3fa3b6=0x0;
_0x3fa3b6<this['tweens']['length'];
_0x3fa3b6++)this['tweens'][_0x3fa3b6]['pause']();

},'resume':function(){
for(var _0xfbf031=0x0;
_0xfbf031<this['tweens']['length'];
_0xfbf031++)this['tweens'][_0xfbf031]['resume']();

},'Easing':{
'Linear':{
'EaseNone':function(_0x28f5bb){
return _0x28f5bb;

}
},'Quadratic':{
'EaseIn':function(_0x37799f){
return _0x37799f*_0x37799f;

},'EaseOut':function(_0x3da063){
return-_0x3da063*(_0x3da063-0x2);

},'EaseInOut':function(_0x2bf4ad){
return 0x1>(_0x2bf4ad*=0x2)?0.5*_0x2bf4ad*_0x2bf4ad:-0.5*(--_0x2bf4ad*(_0x2bf4ad-0x2)-0x1);

}
},'Cubic':{
'EaseIn':function(_0x20702d){
return _0x20702d*_0x20702d*_0x20702d;

},'EaseOut':function(_0x2c4c08){
return--_0x2c4c08*_0x2c4c08*_0x2c4c08+0x1;

},'EaseInOut':function(_0x5737c7){
return 0x1>(_0x5737c7*=0x2)?0.5*_0x5737c7*_0x5737c7*_0x5737c7:0.5*((_0x5737c7-=0x2)*_0x5737c7*_0x5737c7+0x2);

}
},'Quartic':{
'EaseIn':function(_0x588f73){
return _0x588f73*_0x588f73*_0x588f73*_0x588f73;

},'EaseOut':function(_0xb70287){
return-(--_0xb70287*_0xb70287*_0xb70287*_0xb70287-0x1);

},'EaseInOut':function(_0x29901a){
return 0x1>(_0x29901a*=0x2)?0.5*_0x29901a*_0x29901a*_0x29901a*_0x29901a:-0.5*((_0x29901a-=0x2)*_0x29901a*_0x29901a*_0x29901a-0x2);

}
},'Quintic':{
'EaseIn':function(_0x53f320){
return _0x53f320*_0x53f320*_0x53f320*_0x53f320*_0x53f320;

},'EaseOut':function(_0x2aa95f){
return(_0x2aa95f-=0x1)*_0x2aa95f*_0x2aa95f*_0x2aa95f*_0x2aa95f+0x1;

},'EaseInOut':function(_0x3e9bdd){
return 0x1>(_0x3e9bdd*=0x2)?0.5*_0x3e9bdd*_0x3e9bdd*_0x3e9bdd*_0x3e9bdd*_0x3e9bdd:0.5*((_0x3e9bdd-=0x2)*_0x3e9bdd*_0x3e9bdd*_0x3e9bdd*_0x3e9bdd+0x2);

}
},'Sinusoidal':{
'EaseIn':function(_0x1442cc){
return-Math['cos'](_0x1442cc*Math['PI']/0x2)+0x1;

},'EaseOut':function(_0x3b40ff){
return Math['sin'](_0x3b40ff*Math['PI']/0x2);

},'EaseInOut':function(_0x56d12e){
return-0.5*(Math['cos'](Math['PI']*_0x56d12e)-0x1);

}
},'Exponential':{
'EaseIn':function(_0x1a2b62){
return 0x0==_0x1a2b62?0x0:Math['pow'](0x2,0xa*(_0x1a2b62-0x1));

},'EaseOut':function(_0x4c00de){
return 0x1==_0x4c00de?0x1:-Math['pow'](0x2,-0xa*_0x4c00de)+0x1;

},'EaseInOut':function(_0x53ab72){
return 0x0==_0x53ab72?0x0:0x1==_0x53ab72?0x1:0x1>(_0x53ab72*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x53ab72-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x53ab72-0x1))+0x2);

}
},'Circular':{
'EaseIn':function(_0x44b557){
return-(Math['sqrt'](0x1-_0x44b557*_0x44b557)-0x1);

},'EaseOut':function(_0x52325b){
return Math['sqrt'](0x1- --_0x52325b*_0x52325b);

},'EaseInOut':function(_0x577e81){
return 0x1>(_0x577e81/=0.5)?-0.5*(Math['sqrt'](0x1-_0x577e81*_0x577e81)-0x1):0.5*(Math['sqrt'](0x1-(_0x577e81-=0x2)*_0x577e81)+0x1);

}
},'Elastic':{
'EaseIn':function(_0x4b68b2){
var _0x1fe79f,_0x548255=0.1,_0x127d04=0.4;
if(0x0==_0x4b68b2)return 0x0;
if(0x1==_0x4b68b2)return 0x1;
_0x127d04||(_0x127d04=0.3);
!_0x548255||0x1>_0x548255?(_0x548255=0x1,_0x1fe79f=_0x127d04/0x4):_0x1fe79f=_0x127d04/(0x2*Math['PI'])*Math['asin'](0x1/_0x548255);
return-(_0x548255*Math['pow'](0x2,0xa*(_0x4b68b2-=0x1))*Math['sin'](0x2*(_0x4b68b2-_0x1fe79f)*Math['PI']/_0x127d04));

},'EaseOut':function(_0x1068be){
var _0x403360,_0x5a1222=0.1,_0x37b146=0.4;
if(0x0==_0x1068be)return 0x0;
if(0x1==_0x1068be)return 0x1;
_0x37b146||(_0x37b146=0.3);
!_0x5a1222||0x1>_0x5a1222?(_0x5a1222=0x1,_0x403360=_0x37b146/0x4):_0x403360=_0x37b146/(0x2*Math['PI'])*Math['asin'](0x1/_0x5a1222);
return _0x5a1222*Math['pow'](0x2,-0xa*_0x1068be)*Math['sin'](0x2*(_0x1068be-_0x403360)*Math['PI']/_0x37b146)+0x1;

},'EaseInOut':function(_0x99f45b){
var _0x414b73,_0x3e30f0=0.1,_0x4474d1=0.4;
if(0x0==_0x99f45b)return 0x0;
if(0x1==_0x99f45b)return 0x1;
_0x4474d1||(_0x4474d1=0.3);
!_0x3e30f0||0x1>_0x3e30f0?(_0x3e30f0=0x1,_0x414b73=_0x4474d1/0x4):_0x414b73=_0x4474d1/(0x2*Math['PI'])*Math['asin'](0x1/_0x3e30f0);
return 0x1>(_0x99f45b*=0x2)?-0.5*_0x3e30f0*Math['pow'](0x2,0xa*(_0x99f45b-=0x1))*Math['sin'](0x2*(_0x99f45b-_0x414b73)*Math['PI']/_0x4474d1):0.5*_0x3e30f0*Math['pow'](0x2,-0xa*(_0x99f45b-=0x1))*Math['sin'](0x2*(_0x99f45b-_0x414b73)*Math['PI']/_0x4474d1)+0x1;

}
},'Back':{
'EaseIn':function(_0x1c62c0){
return _0x1c62c0*_0x1c62c0*(2.70158*_0x1c62c0-1.70158);

},'EaseOut':function(_0x5eb5ba){
return(_0x5eb5ba-=0x1)*_0x5eb5ba*(2.70158*_0x5eb5ba+1.70158)+0x1;

},'EaseInOut':function(_0x10b4cc){
return 0x1>(_0x10b4cc*=0x2)?0.5*_0x10b4cc*_0x10b4cc*(3.5949095*_0x10b4cc-2.5949095):0.5*((_0x10b4cc-=0x2)*_0x10b4cc*(3.5949095*_0x10b4cc+2.5949095)+0x2);

}
},'Bounce':{
'EaseIn':function(_0x395a28){
return 0x1-ig['Tweener']['Easing']['Bounce']['EaseOut'](0x1-_0x395a28);

},'EaseOut':function(_0x3f7575){
return(_0x3f7575/=0x1)<0x1/2.75?7.5625*_0x3f7575*_0x3f7575:_0x3f7575<0x2/2.75?7.5625*(_0x3f7575-=1.5/2.75)*_0x3f7575+0.75:_0x3f7575<2.5/2.75?7.5625*(_0x3f7575-=2.25/2.75)*_0x3f7575+0.9375:7.5625*(_0x3f7575-=2.625/2.75)*_0x3f7575+0.984375;

},'EaseInOut':function(_0x5a73fc){
return 0.5>_0x5a73fc?0.5*ig['Tweener']['Easing']['Bounce']['EaseIn'](0x2*_0x5a73fc):0.5*ig['Tweener']['Easing']['Bounce']['EaseOut'](0x2*_0x5a73fc-0x1)+0.5;

}
}
},'Loop':{
'Revert':0x1,'Reverse':0x2
}
};
Tweener=ig['Class']['extend']({
'_running':!0x1,'_obj':{

},'_objStart':{

},'_objEnd':{

},'_objDelta':{

},'_props':{

},'_started':!0x1,'_paused':!0x1,'_loopIndex':!0x1,'_elapsed':!0x1,'_timer':!0x1,'_value':0x0,'_startCallbackCalled':!0x1,'_settings':{
'duration':!0x1,'easing':ig['Tweener']['Easing']['Linear']['EaseNone'],'delay':!0x1,'onStart':!0x1,'onComplete':!0x1,'onUpdate':!0x1,'onPause':!0x1,'onResume':!0x1,'loop':ig['Tweener']['Loop']['Revert'],'loopCount':0x0,'chains':[]
},'init':function(_0x1177b8,_0x1ff2c9,_0x223ea2){
this['_obj']=_0x1177b8;
_0x1ff2c9&&ig['merge'](this['_props'],_0x1ff2c9);
_0x223ea2&&ig['merge'](this['_settings'],_0x223ea2);

},'start':function(){
ig['Tweener']['addTween'](this);
this['_loopIndex']=this['_settings']['loopCount'];
this['_started']=this['_running']=!0x0;
this['_elapsed']=0x0;
this['_timer']=new ig['Timer']();
this['_value']=0x0;
for(var _0x433b7b in this['_props'])this['_initEnd'](_0x433b7b,this['_props'],this['_objEnd']);
for(var _0x16d372 in this['_objEnd'])this['_initStart'](_0x16d372,this['_objEnd'],this['_obj'],this['_objStart']),this['_initDelta'](_0x16d372,this['_objDelta'],this['_obj'],this['_objEnd']);
this['_settings']['onStart']&&(this['_startCallbackCalled']=!0x0);
return this;

},'_isEmptyArray':function(_0x200eb9){
return!(void 0x0!==typeof _0x200eb9&&0x0<_0x200eb9['length']);

},'_initEnd':function(_0x4b66ec,_0x5e0860,_0x128908){
if('object'!==typeof _0x5e0860[_0x4b66ec])_0x128908[_0x4b66ec]=_0x5e0860[_0x4b66ec];
else for(subprop in _0x5e0860[_0x4b66ec])_0x128908[_0x4b66ec]||(_0x128908[_0x4b66ec]={

}),this['_initEnd'](subprop,_0x5e0860[_0x4b66ec],_0x128908[_0x4b66ec]);

},'_initStart':function(_0x4d2df1,_0x4d43ae,_0x8f9372,_0x409b4e){
if('object'!==typeof _0x8f9372[_0x4d2df1])'undefined'!==typeof _0x4d43ae[_0x4d2df1]&&(_0x409b4e[_0x4d2df1]=_0x8f9372[_0x4d2df1]);
else for(var _0x290756 in _0x8f9372[_0x4d2df1])_0x409b4e[_0x4d2df1]||(_0x409b4e[_0x4d2df1]={

}),'undefined'!==typeof _0x4d43ae[_0x4d2df1]&&this['_initStart'](_0x290756,_0x4d43ae[_0x4d2df1],_0x8f9372[_0x4d2df1],_0x409b4e[_0x4d2df1]);

},'_initDelta':function(_0x1fd0a0,_0x567387,_0x3feb28,_0x27fd55){
if('object'!==typeof _0x27fd55[_0x1fd0a0])_0x567387[_0x1fd0a0]=_0x27fd55[_0x1fd0a0]-_0x3feb28[_0x1fd0a0];
else for(var _0x28ef7c in _0x27fd55[_0x1fd0a0])_0x567387[_0x1fd0a0]||(_0x567387[_0x1fd0a0]={

}),this['_initDelta'](_0x28ef7c,_0x567387[_0x1fd0a0],_0x3feb28[_0x1fd0a0],_0x27fd55[_0x1fd0a0]);

},'_propSet':function(_0x5c8d20,_0x43ae71,_0x57bcd2){
if('object'!==typeof _0x43ae71[_0x5c8d20])_0x57bcd2[_0x5c8d20]=_0x43ae71[_0x5c8d20];
else for(var _0x35a1ce in _0x43ae71[_0x5c8d20])_0x57bcd2[_0x5c8d20]||(_0x57bcd2[_0x5c8d20]={

}),this['_propSet'](_0x35a1ce,_0x43ae71[_0x5c8d20],_0x57bcd2[_0x5c8d20]);

},'_propUpdate':function(_0x5c66d2,_0x8237c2,_0x15a78e,_0x393a23,_0x1cbb44){
if('object'!==typeof _0x15a78e[_0x5c66d2])_0x8237c2[_0x5c66d2]='undefined'!=typeof _0x15a78e[_0x5c66d2]?_0x15a78e[_0x5c66d2]+_0x393a23[_0x5c66d2]*_0x1cbb44:_0x8237c2[_0x5c66d2];
else for(var _0x508aa7 in _0x15a78e[_0x5c66d2])this['_propUpdate'](_0x508aa7,_0x8237c2[_0x5c66d2],_0x15a78e[_0x5c66d2],_0x393a23[_0x5c66d2],_0x1cbb44);

},'update':function(){
if(this['_obj']['hasOwnProperty']('exists')&&!this['_obj']['exists'])ig['Tweener']['removeTween'](this);
else{
if(!this['_running'])return!0x1;
if(this['_settings']['delay']){
if(this['_timer']&&this['_timer']['delta']()<this['_settings']['delay'])return;
this['_settings']['delay']=0x0;
this['_timer']['reset']();

}this['_startCallbackCalled']&&(this['_settings']['onStart'](this['_obj'],this['_value']),this['_startCallbackCalled']=!0x1);
var _0x5c66c7=(this['_timer']['delta']()+this['_elapsed'])/this['_settings']['duration'],_0x5c66c7=0x1<_0x5c66c7?0x1:_0x5c66c7,_0x3f1b83=this['_settings']['easing'](_0x5c66c7);
this['_value']=_0x3f1b83;
for(var _0x395d5b in this['_objDelta'])this['_propUpdate'](_0x395d5b,this['_obj'],this['_objStart'],this['_objDelta'],_0x3f1b83);
if(this['_settings']['onUpdate'])this['_settings']['onUpdate'](this['_obj'],this['_value']);
if(0x1<=_0x5c66c7)if(0x0===this['_loopIndex']||!this['_settings']['loop']){
this['_running']=this['_started']=!0x1;
this['value']=0x0;
if(this['_settings']['onComplete'])this['_settings']['onComplete'](this['_obj'],this['_value']);
if(!this['_isEmptyArray'](this['_settings']['chains']))for(var _0x3dc054=0x0;
_0x3dc054<this['_settings']['chains']['length'];
_0x3dc054++)this['_settings']['chains'][_0x3dc054]['start']();
ig['Tweener']['removeTween'](this);

}else if(this['_settings']['loop']===ig['Tweener']['Loop']['Revert']){
for(var _0x4b1d0d in this['_objStart'])this['_propSet'](_0x4b1d0d,this['_objStart'],this['_obj']);
this['_elapsed']=0x0;
this['_timer']['reset']();
-0x1!=this['_loopIndex']&&this['_loopIndex']--;

}else if(this['_settings']['loop']===ig['Tweener']['Loop']['Reverse']){
_0x5c66c7={

};
_0x3f1b83={

};
ig['merge'](_0x5c66c7,this['_objEnd']);
ig['merge'](_0x3f1b83,this['_objStart']);
ig['merge'](this['_objStart'],_0x5c66c7);
ig['merge'](this['_objEnd'],_0x3f1b83);
for(_0x3dc054 in this['_objEnd'])this['_initDelta'](_0x3dc054,this['_objDelta'],this['_obj'],this['_objEnd']);
this['_elapsed']=0x0;
this['_timer']['reset']();
-0x1!=this['_loopIndex']&&this['_loopIndex']--;

}
}
},'pause':function(){
if(this['_running']&&(this['_running']=!0x1,this['_timer']&&this['_timer']['delta']&&(this['_elapsed']+=this['_timer']['delta']()),this['_settings']['onPause']))this['_settings']['onPause'](this['_obj'],this['_value']);
return this;

},'resume':function(){
if(this['_started']&&!this['_running']&&(this['_running']=!0x0,this['_timer']&&this['_timer']['delta']&&this['_timer']['reset'](),this['_settings']['onResume']))this['_settings']['onResume'](this['_obj'],this['_value']);
return this;

},'stop':function(_0x5d208a){
_0x5d208a?(this['_loopIndex']=0x0,this['_elapsed']+=this['_settings']['duration'],this['_running']=!0x0,this['update']()):(this['_running']=this['_started']=!0x1,this['value']=0x0,ig['Tweener']['removeTween'](this));
return this;

},'to':function(_0x21e299,_0x560219){
ig['merge'](this['_props'],_0x21e299);
if(null!==_0x560219||void 0x0!==_0x560219)this['_settings']['duration']=_0x560219;
return this;

},'delay':function(_0x18f323){
this['_settings']['delay']=_0x18f323;
return this;

},'speed':function(_0x5204db){
this['_settings']['duration']=_0x5204db;
return this;

},'easing':function(_0x2d86d1){
this['_settings']['easing']=_0x2d86d1;
return this;

},'yoyo':function(_0x2ef20e){
this['_settings']['loop']=_0x2ef20e?ig['Tweener']['Loop']['Reverse']:ig['Tweener']['Loop']['Revert'];
return this;

},'repeat':function(_0x432078){
this['_settings']['loopCount']=_0x432078?_0x432078:0x0;
this['_loopIndex']=this['_settings']['loopCount'];
return this;

},'onStart':function(_0x59edf9){
this['_settings']['onStart']=_0x59edf9;
return this;

},'onUpdate':function(_0x3f3fdf){
this['_settings']['onUpdate']=_0x3f3fdf;
return this;

},'onPause':function(_0x4da5b7){
this['_settings']['onPause']=_0x4da5b7;
return this;

},'onResume':function(_0x4615ab){
this['_settings']['onResume']=_0x4615ab;
return this;

},'onComplete':function(_0x16f0f6){
this['_settings']['onComplete']=_0x16f0f6;
return this;

},'addChain':function(_0x3015b2){
0x1>this['_settings']['chains']['filter'](function(_0x53f043){
return _0x3015b2===_0x53f043;

})['length']&&this['_settings']['chains']['push'](_0x3015b2);
return this;

},'removeChain':function(_0x1a5a83){
_0x1a5a83=this['_settings']['chains']['indexOf'](_0x1a5a83);
0x0<=_0x1a5a83&&this['_settings']['chains']['splice'](_0x1a5a83,0x1);
return this;

},'setChain':function(_0x551cf7){
for(var _0x259e1e=0x0;
_0x259e1e<_0x551cf7['length'];
_0x259e1e++)this['addChain'](_0x551cf7[_0x259e1e]);
return this;

},'clearChain':function(){
this['_settings']['chains']=[];
return this;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0xeb7e28,_0x3e3e99,_0x44f598){
switch(_0x44f598){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0xeb7e28,_0x3e3e99);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0xeb7e28,_0x3e3e99);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0xeb7e28,_0x3e3e99);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0xeb7e28,_0x3e3e99);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0xeb7e28,_0x3e3e99);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0xeb7e28,_0x3e3e99);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0xeb7e28,_0x3e3e99);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0xeb7e28,_0x3e3e99);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0xeb7e28,_0x3e3e99);
default:return this['toAnchorDefault'](_0xeb7e28,_0x3e3e99);

}
},'toAnchorDefault':function(_0x5ebbc1,_0x1a115a){
return{
'x':_0x5ebbc1+(this['width']-this['originalWidth'])/0x2,'y':_0x1a115a+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x3b9691,_0x479c86){
return{
'x':_0x3b9691+this['halfWidth'],'y':_0x479c86+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0xff8218,_0x389250){
return{
'x':_0xff8218,'y':_0x389250+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x122fe9,_0x588906){
return{
'x':_0x122fe9+this['halfWidth'],'y':_0x588906
};

},'toAnchorRightMiddle':function(_0xc98695,_0x250334){
return{
'x':_0xc98695+this['width'],'y':_0x250334+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x3a641b,_0x4e8010){
return{
'x':_0x3a641b+this['halfWidth'],'y':_0x4e8010+this['height']
};

},'toAnchorTopLeft':function(_0x11a06f,_0x517e3b){
return{
'x':_0x11a06f,'y':_0x517e3b
};

},'toAnchorBottomLeft':function(_0x470b5f,_0x1c2034){
return{
'x':_0x470b5f,'y':_0x1c2034+this['height']
};

},'toAnchorTopRight':function(_0x8ea900,_0x2e2fdc){
return{
'x':_0x8ea900+this['width'],'y':_0x2e2fdc
};

},'toAnchorBottomRight':function(_0x24a461,_0x277d5a){
return{
'x':_0x24a461+this['width'],'y':_0x277d5a+this['height']
};

},'drawScaledImage':function(_0x1c4fc8,_0x1d6870,_0x615663,_0x11ac05,_0x299938,_0x44f4d2,_0x41e8bb){
_0x44f4d2||(_0x44f4d2=0x0);
_0x41e8bb||(_0x41e8bb=0x0);
var _0x1debd9=ig['system']['context'];
_0x1debd9['save']();
_0x1debd9['translate'](_0x1d6870,_0x615663);
(0x1!=_0x11ac05||0x1!=_0x299938)&&_0x1debd9['scale'](_0x11ac05,_0x299938);
_0x1c4fc8['draw'](-_0x1c4fc8['width']*_0x44f4d2,-_0x1c4fc8['height']*_0x41e8bb);
_0x1debd9['restore']();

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
var _0x4548fe=window['innerWidth'],_0x424e13=window['innerHeight'],_0x5e2565=_0x4548fe/_0x424e13,_0x38f109=this['originalResolution']['x']/this['originalResolution']['y'],_0x2030e9=0x0,_0x42205f=0x0;
this['windowSize']=new Vector2(_0x4548fe,_0x424e13);
_0x5e2565<_0x38f109?(_0x2030e9=this['originalResolution']['x'],_0x42205f=_0x2030e9/_0x5e2565,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x42205f/this['originalResolution']['y']):(_0x42205f=this['originalResolution']['y'],_0x2030e9=_0x42205f*_0x5e2565,ig['responsive']['scaleX']=_0x2030e9/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x4548fe/_0x2030e9,_0x424e13/_0x42205f);
this['desktop']['actualResolution']=new Vector2(_0x2030e9,_0x42205f);
this['mobile']['actualResolution']=new Vector2(_0x2030e9,_0x42205f);
this['desktop']['actualSize']=new Vector2(_0x4548fe,_0x424e13);
this['mobile']['actualSize']=new Vector2(_0x4548fe,_0x424e13);
ig['responsive']['width']=_0x2030e9;
ig['responsive']['height']=_0x42205f;
ig['responsive']['halfWidth']=_0x2030e9/0x2;
ig['responsive']['halfHeight']=_0x42205f/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x4c6fce=0x0;
_0x4c6fce<this['coreDivsToResize']['length'];
_0x4c6fce++){
var _0x2bf9c4=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4c6fce]),_0x113449=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x498bad=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x113449&&(_0x113449=0x0);
0x0>_0x498bad&&(_0x498bad=0x0);
ig['domHandler']['resizeOffset'](_0x2bf9c4,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x113449,_0x498bad);

}for(var _0x2a8953 in this['adsToResize'])_0x4c6fce=ig['domHandler']['getElementById']('#'+_0x2a8953),_0x2bf9c4=ig['domHandler']['getElementById']('#'+_0x2a8953+'-Box'),_0x113449=(window['innerWidth']-this['adsToResize'][_0x2a8953]['box-width'])/0x2+'px',_0x498bad=(window['innerHeight']-this['adsToResize'][_0x2a8953]['box-height'])/0x2+'px',_0x4c6fce&&ig['domHandler']['css'](_0x4c6fce,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2bf9c4&&ig['domHandler']['css'](_0x2bf9c4,{
'left':_0x113449,'top':_0x498bad
});
_0x4c6fce=ig['domHandler']['getElementById']('#canvas');
_0x2bf9c4=ig['domHandler']['getOffsets'](_0x4c6fce);
_0x4c6fce=_0x2bf9c4['left'];
_0x2bf9c4=_0x2bf9c4['top'];
_0x113449=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2a8953 in this['dynamicClickableEntityDivs'])_0x498bad=ig['domHandler']['getElementById']('#'+_0x2a8953),ig['domHandler']['css'](_0x498bad,{
'float':'left','position':'absolute','left':Math['floor'](_0x4c6fce+this['dynamicClickableEntityDivs'][_0x2a8953]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x2bf9c4+this['dynamicClickableEntityDivs'][_0x2a8953]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x2a8953]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x2a8953]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x2a8953]['font-size']&&ig['domHandler']['css'](_0x498bad,{
'font-size':this['dynamicClickableEntityDivs'][_0x2a8953]['font-size']*_0x113449+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());
0x1==ig['loader']['loaderStatus']&&(console['log']('redraw\x20loader'),ig['loader']['draw']());

},'resizeBabylon':function(){
var _0x2bc79b=window['innerWidth'],_0x144120=window['innerHeight'],_0x410b73=_0x2bc79b/_0x144120,_0xc50d07=ig['responsive']['originalWidth'],_0x1c06b8=ig['responsive']['originalHeight'],_0x32a9b3=_0xc50d07/_0x1c06b8,_0x23fe8c=Math['max'](_0xc50d07,_0x1c06b8);
ig['ua']['mobile']&&(_0x23fe8c=0x280);
minSize=Math['min'](_0xc50d07,_0x1c06b8);
_0x410b73>_0x32a9b3?(_0x144120>_0x1c06b8&&(_0x144120=_0x1c06b8),_0x2bc79b=Math['floor'](window['innerWidth']/window['innerHeight']*_0x144120),_0x2bc79b>_0x23fe8c&&(_0x2bc79b=_0x23fe8c),_0x144120=Math['floor'](window['innerHeight']/window['innerWidth']*_0x2bc79b)):(_0x2bc79b>_0xc50d07&&(_0x2bc79b=_0xc50d07),_0x144120=Math['floor'](window['innerHeight']/window['innerWidth']*_0x2bc79b),_0x144120>_0x23fe8c&&(_0x144120=_0x23fe8c),_0x2bc79b=Math['floor'](window['innerWidth']/window['innerHeight']*_0x144120));
_0xc50d07=_0x410b73=0x1;
window['innerWidth']>_0x23fe8c&&(_0x410b73=window['innerWidth']/_0x23fe8c);
window['innerHeight']>_0x23fe8c&&(_0xc50d07=window['innerHeight']/_0x23fe8c);
wgl['system']['engine']['setSize'](_0x2bc79b,_0x144120);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x410b73,_0xc50d07));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x23fe8c&&(ig['gameScene']['zoomFactor']=_0x23fe8c/minSize);
ig['wglW']=_0x2bc79b;
ig['wglH']=_0x144120;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x3a35ac,_0x3fc976,_0x45ca15,_0x26c78c){
this['r']=_0x3a35ac||0x0;
this['g']=_0x3fc976||0x0;
this['b']=_0x45ca15||0x0;
this['a']=_0x26c78c||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x30cb95=this['r']['toString'](0x10),_0x152490=this['g']['toString'](0x10),_0x57fb80=this['b']['toString'](0x10);
0x2>_0x30cb95['length'];
)_0x30cb95='0'+_0x30cb95;
for(;
0x2>_0x152490['length'];
)_0x152490='0'+_0x152490;
for(;
0x2>_0x57fb80['length'];
)_0x57fb80='0'+_0x57fb80;
return'#'+_0x30cb95+_0x152490+_0x57fb80;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x5c73ab,_0x5809d7,_0x574565){
this['parent'](_0x5c73ab,_0x5809d7,_0x574565);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x5c73ab=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x5809d7=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x5c73ab['chain'](_0x5809d7);
_0x5c73ab['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x192177){
for(k in dynamicClickableEntityDivs)if(k==_0x192177)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x961b29,_0x433745,_0x56c597){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x961b29)?(ig['game']['showOverlay']([_0x961b29]),$('#'+_0x961b29)['find']('[href]')['attr']('href',_0x433745)):this['createClickableOutboundLayer'](_0x961b29,_0x433745,'media/graphics/misc/invisible.png',_0x56c597));

},'createClickableOutboundLayer':function(_0x4ba6d2,_0x3e4b41,_0x635226,_0x527e6e){
var _0x10f6c8=ig['$new']('div');
_0x10f6c8['id']=_0x4ba6d2;
document['body']['appendChild'](_0x10f6c8);
_0x10f6c8=$('#'+_0x10f6c8['id']);
_0x10f6c8['css']('float','left');
_0x10f6c8['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x33581f=window['innerHeight']/mobileHeight,_0x3d86a9=window['innerWidth']/mobileWidth;
_0x10f6c8['css']('left',this['pos']['x']*_0x3d86a9);
_0x10f6c8['css']('top',this['pos']['y']*_0x33581f);
_0x10f6c8['css']('width',this['size']['x']*_0x3d86a9);
_0x10f6c8['css']('height',this['size']['y']*_0x33581f);

}else _0x33581f=w/0x2-destW/0x2,_0x3d86a9=h/0x2-destH/0x2,console['log'](_0x33581f,_0x3d86a9),_0x10f6c8['css']('left',_0x33581f+this['pos']['x']*multiplier),_0x10f6c8['css']('top',_0x3d86a9+this['pos']['y']*multiplier),_0x10f6c8['css']('width',this['size']['x']*multiplier),_0x10f6c8['css']('height',this['size']['y']*multiplier);
_0x527e6e?_0x10f6c8['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x3e4b41+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x635226+'\x27></a>'):_0x10f6c8['html']('<a\x20href=\x27'+_0x3e4b41+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x635226+'\x27></a>');
dynamicClickableEntityDivs[_0x4ba6d2]={

};
dynamicClickableEntityDivs[_0x4ba6d2]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x4ba6d2]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x4ba6d2]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x4ba6d2]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x580a7e,_0x5c0a07,_0x32392c){
this['parent'](_0x580a7e,_0x5c0a07,_0x32392c);
!ig['global']['wm']&&!isNaN(_0x32392c['zIndex'])&&(this['zIndex']=_0x32392c['zIndex']);
_0x580a7e=Math['floor'](0x100*Math['random']());
_0x5c0a07=Math['floor'](0x100*Math['random']());
_0x32392c=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x580a7e+','+_0x32392c+','+_0x5c0a07+',1)';

},'clicked':function(){
throw'no\x20implementation\x20on\x20clicked()';

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4ed832){
this['pos']=new Vector2(_0x4ed832['pos']['x'],_0x4ed832['pos']['y']);
this['size']=new Vector2(_0x4ed832['size']['x'],_0x4ed832['size']['y']);
var _0x23ca33='more-games',_0x276a3b='www.google.com',_0x273dcb=!0x1;
_0x4ed832['div_layer_name']&&(_0x23ca33=_0x4ed832['div_layer_name']);
_0x4ed832['link']&&(_0x276a3b=_0x4ed832['link']);
_0x4ed832['newWindow']&&(_0x273dcb=_0x4ed832['newWindow']);
this['createClickableLayer'](_0x23ca33,_0x276a3b,_0x273dcb);

},'createClickableLayer':function(_0x4642a0,_0x56379d,_0x234ed5){
this['identifier']=_0x4642a0;
var _0x5667c2=ig['domHandler']['getElementById']('#'+_0x4642a0);
_0x5667c2?(ig['domHandler']['show'](_0x5667c2),ig['domHandler']['attr'](_0x5667c2,'href',_0x56379d)):this['createClickableOutboundLayer'](_0x4642a0,_0x56379d,this['invisImagePath'],_0x234ed5);

},'update':function(_0x408d0e,_0x3607e4,_0x2b79af,_0x30bb9a){
this['pos']['x']===_0x408d0e&&this['pos']['y']===_0x3607e4&&this['size']['x']===_0x2b79af&&this['size']['y']===_0x30bb9a||(this['pos']['x']=_0x408d0e,this['pos']['y']=_0x3607e4,this['size']['x']=_0x2b79af,this['size']['y']=_0x30bb9a,this['updateAttr'](),ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0xfdb619,_0x1ca512,_0x19c259,_0x48526b){
var _0xc01934=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0xc01934,'id',_0xfdb619);
var _0x59cd4f=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0xc01934,'mousedown',function(_0x6d33b7){
_0x6d33b7['preventDefault']();

});
_0x48526b?(ig['domHandler']['attr'](_0x59cd4f,'href',_0x1ca512),ig['domHandler']['attr'](_0x59cd4f,'target','_blank')):ig['domHandler']['attr'](_0x59cd4f,'href',_0x1ca512);
_0x1ca512=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x1ca512,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x1ca512,'src',_0x19c259);
ig['domHandler']['addEvent'](_0xc01934,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x59cd4f,_0x1ca512);
ig['domHandler']['appendChild'](_0xc01934,_0x59cd4f);
ig['domHandler']['appendToBody'](_0xc01934);
this['updateAttr']();
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xfdb619]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xfdb619]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xfdb619]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xfdb619]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xfdb619]['entity_pos_y']=this['pos']['y'];

},'updateAttr':function(){
var _0x438b1e=ig['domHandler']['getElementById']('#'+this['identifier']),_0x21cbe1=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x514ed0=ig['domHandler']['getElementById']('#canvas'),_0x2ba8cf=ig['domHandler']['getOffsets'](_0x514ed0),_0x514ed0=_0x2ba8cf['left'],_0x2ba8cf=_0x2ba8cf['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x514ed0=Math['floor'](_0x514ed0+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2ba8cf=Math['floor'](_0x2ba8cf+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x7428a9=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x21cbe1=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x514ed0=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2ba8cf=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x7428a9=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x21cbe1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x514ed0=ig['domHandler']['getElementById']('#canvas'),_0x2ba8cf=ig['domHandler']['getOffsets'](_0x514ed0),_0x514ed0=_0x2ba8cf['left'],_0x2ba8cf=_0x2ba8cf['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x514ed0=Math['floor'](_0x514ed0+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2ba8cf=Math['floor'](_0x2ba8cf+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x7428a9=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x21cbe1=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x514ed0=Math['floor'](_0x514ed0+this['pos']['x']*_0x21cbe1)+'px',_0x2ba8cf=Math['floor'](_0x2ba8cf+this['pos']['y']*_0x21cbe1)+'px',_0x7428a9=Math['floor'](this['size']['x']*_0x21cbe1)+'px',_0x21cbe1=Math['floor'](this['size']['y']*_0x21cbe1)+'px');
ig['domHandler']['css'](_0x438b1e,{
'float':'left','position':'absolute','left':_0x514ed0,'top':_0x2ba8cf,'width':_0x7428a9,'height':_0x21cbe1,'z-index':0x3
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x2b9342,_0x2e9b95,_0x5e817c){
this['parent'](_0x2b9342,_0x2e9b95,_0x5e817c);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x5e817c&&_0x5e817c['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x5e817c['div_layer_name']?_0x5e817c['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x34136c=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x34136c);

},'hide':function(){
var _0x24fca8=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x24fca8);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0xae8a1,_0x3809d4,_0x4a7dfa){
this['parent'](_0xae8a1,_0x3809d4,_0x4a7dfa);
if(_0x4a7dfa)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0xae8a1=_0x4a7dfa['div_layer_name'],console['log']('settings.centralize:',_0x4a7dfa['centralize']),_0x4a7dfa['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0xae8a1='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0xae8a1,'centralize':centralize
});

}catch(_0xeb05d6){
console['log'](_0xeb05d6);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn_more_games.png',0x40,0x42),'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x26f09d,_0x2b3af3,_0x3a4007){
this['parent'](_0x26f09d,_0x2b3af3,_0x3a4007);
ig['global']['wm']||(this['div_layer_name']=_0x3a4007['div_layer_name']?_0x3a4007['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0xdc64f4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xdc64f4&&ig['domHandler']['show'](_0xdc64f4);

},'hide':function(){
var _0x2969c3=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x2969c3&&ig['domHandler']['hide'](_0x2969c3);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x3e7c6e,_0x4b4377,_0x24ab4a){
this['parent'](_0x3e7c6e,_0x4b4377,_0x24ab4a);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x54fa85){
console['log'](_0x54fa85);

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
var _0xff9795=ig['system']['context'];
_0xff9795['save']();
var _0x4b5063=ig['system']['width']/0x2,_0x3629da=ig['system']['height']/0x2;
_0xff9795['translate'](_0x4b5063,_0x3629da);
_0xff9795['rotate'](this['move']*Math['PI']/0xb4);
_0xff9795['beginPath']();
_0xff9795['moveTo'](0x0,0x0);
for(var _0x166e8b=0x0,_0x25a6df=0x1;
0x30>=_0x25a6df;
_0x25a6df+=0x1)_0xff9795['lineTo'](0x0+0x320*Math['cos'](0x2*_0x25a6df*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x25a6df*Math['PI']/0x30)),_0x166e8b++,0x2==_0x166e8b&&(_0x166e8b=0x0,_0xff9795['lineTo'](0x0,0x0));
_0xff9795['translate'](-_0x4b5063,-_0x3629da);
_0x4b5063=_0xff9795['createRadialGradient'](_0x4b5063,_0x3629da,0x64,_0x4b5063,_0x3629da,0xfa);
_0x4b5063['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x4b5063['addColorStop'](0x1,'rgba(0,0,0,0)');
_0xff9795['fillStyle']=_0x4b5063;
_0xff9795['fill']();
_0xff9795['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x42b59d,_0x3250ad,_0x49319b){
this['parent'](_0x42b59d,_0x3250ad,_0x49319b);
ig['loader']['_drawStatus']=0x0;

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x35bd22){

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

}catch(_0xe2635d){
console['log'](_0xe2635d);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x23d217=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x23d217['addColorStop'](0x0,'#ffed94');
_0x23d217['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x23d217;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x5db428){
this['objectArray']['push'](_0x5db428);

},'clickObject':function(_0x8e360c){
this['isFirstPressed']&&'function'==typeof _0x8e360c['clicked']&&(_0x8e360c['clicked'](),this['addToClickedObjectList'](_0x8e360c));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x8e360c['clicking']&&_0x8e360c['clicking']();
this['isReleased']&&'function'==typeof _0x8e360c['released']&&(_0x8e360c['released'](),this['removeFromClickedObjectList'](_0x8e360c));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x5172fd=null,_0x3c7a35=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x3c7a35&&(_0x3c7a35=this['objectArray'][a]['zIndex'],_0x5172fd=this['objectArray'][a]);
if(null!=_0x5172fd)null!=this['hoveringItem']?this['hoveringItem']!=_0x5172fd&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x5172fd['over']&&_0x5172fd['over']()):'function'==typeof _0x5172fd['over']&&_0x5172fd['over'](),this['hoveringItem']=_0x5172fd,this['clickObject'](_0x5172fd),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x5172fd=0x0;
_0x5172fd<this['clickedObjectList']['length'];
_0x5172fd++)_0x3c7a35=this['clickedObjectList'][_0x5172fd],'function'==typeof _0x3c7a35['releasedOutside']&&_0x3c7a35['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x4eb0b2){
this['clickedObjectList']['push'](_0x4eb0b2);

},'removeFromClickedObjectList':function(_0x4c47ef){
for(var _0x52736e=[],_0x5e1f1e=0x0;
_0x5e1f1e<this['clickedObjectList']['length'];
_0x5e1f1e++){
var _0x102e5e=this['clickedObjectList'][_0x5e1f1e];
_0x102e5e!=_0x4c47ef&&_0x52736e['push'](_0x102e5e);

}this['clickedObjectList']=_0x52736e;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x45c30a,_0x53c3c7,_0x23b703){
this['parent'](_0x45c30a,_0x53c3c7,_0x23b703);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x14e797,_0xcc8ebf,_0x1c89b1){
this['parent'](_0x14e797,_0xcc8ebf,_0x1c89b1);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0xeae337){
for(k in dynamicClickableEntityDivs)if(k==_0xeae337)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x5bcec5,_0x557310,_0x22893a){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x5bcec5)?(ig['game']['showOverlay']([_0x5bcec5]),$('#'+_0x5bcec5)['find']('[href]')['attr']('href',_0x557310)):this['createClickableOutboundLayer'](_0x5bcec5,_0x557310,'media/graphics/misc/invisible.png',_0x22893a));

},'createClickableOutboundLayer':function(_0x321eb9,_0x463726,_0x2d8b55,_0x3e11b7){
var _0x450dc6=ig['$new']('div');
_0x450dc6['id']=_0x321eb9;
document['body']['appendChild'](_0x450dc6);
$('#'+_0x450dc6['id'])['css']('float','left');
$('#'+_0x450dc6['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x450dc6['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x450dc6['id'])['css']('position','absolute');
var _0x4d1205=w/0x2-destW/0x2,_0xd5b52c=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x450dc6['id'])['css']('left',this['pos']['x']),$('#'+_0x450dc6['id'])['css']('top',this['pos']['y'])):($('#'+_0x450dc6['id'])['css']('left',_0x4d1205+this['pos']['x']*multiplier),$('#'+_0x450dc6['id'])['css']('top',_0xd5b52c+this['pos']['y']*multiplier));
_0x3e11b7?$('#'+_0x450dc6['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x463726+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2d8b55+'\x27></a>'):$('#'+_0x450dc6['id'])['html']('<a\x20href=\x27'+_0x463726+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2d8b55+'\x27></a>');
dynamicClickableEntityDivs[_0x321eb9]={

};
dynamicClickableEntityDivs[_0x321eb9]['width']=$('#'+_0x450dc6['id'])['width']();
dynamicClickableEntityDivs[_0x321eb9]['height']=$('#'+_0x450dc6['id'])['height']();
dynamicClickableEntityDivs[_0x321eb9]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x321eb9]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x47cdad=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x47cdad['length'];
i++)_0x47cdad[i]!=this&&(_0x47cdad[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x4dd926=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x4dd926['length'];
i++)_0x4dd926[i]!=this&&(_0x4dd926[i]['isSelected']=!0x1);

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
'type':'EntityOpeningKitty','x':0x398,'y':0xb8
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.custom-pointer')['requires']('game.entities.pointer-selector')['defines'](function(){
EntityCustomPointer=EntityPointerSelector['extend']({
'name':'Pointer','alive':!0x0,'exists':!0x0,'visible':!0x0,'size':{
'x':0x1,'y':0x1
},'check':function(_0xe2f8b7){
_0xe2f8b7['exists']&&_0xe2f8b7['inputEnabled']&&ig['game']['checkVisibility'](_0xe2f8b7)&&!(0x1>_0xe2f8b7['size']['x']||0x1>_0xe2f8b7['size']['y'])&&_0xe2f8b7['alive']&&this['objectArray']['push'](_0xe2f8b7);

},'kill':function(){
this['parent']();
this['exists']=!0x1;

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.page-controller')['requires']('game.entities.addon.group','game.entities.addon.custom-pointer')['defines'](function(){
EntityPageController=EntityGroup['extend']({
'name':'Controller','localState':{

},'isReady':!0x1,'init':function(_0x5105b9,_0x1dea18,_0x34c8bd){
this['parent'](_0x5105b9,_0x1dea18,_0x34c8bd);
ig['global']['wm']||(ig['Tweener']['clearTweens'](),ig['game']['tweens']['removeAll'](),this['gw']=ig['game']['gw'],this['gh']=ig['game']['gh'],this['centerX']=ig['game']['centerX'],this['centerY']=ig['game']['centerY'],this['timeEvent']=new ig['TimeEvent'](),ig['game']['addOnReady']=!0x0,ig['game']['groups']=[],this['gBG']=ig['game']['addGroup'](0x0,0x0),this['gCont']=ig['game']['addGroup'](0x0,0x0),this['gFront']=ig['game']['addGroup'](0x0,0x0),this['gPointer']=ig['game']['addGroup'](0x0,0x0),ig['game']['groups']['push'](this['gBG']),ig['game']['groups']['push'](this['gCont']),ig['game']['groups']['push'](this['gFront']),ig['game']['groups']['push'](this['gPointer']),ig['game']['checkZIndexGroups'](),this['gPointer']['add'](this),this['curtainBg']=ig['CallAsset']['addSprite'](this['centerX'],this['centerY'],'grey-bg'),this['curtainBg']['anchor']['setTo'](0.5),this['curtainBg']['inputEnabled']=!0x0,this['curtainBg']['alpha']=0x0,this['gPointer']['add'](this['curtainBg']),ig['game']['controller']=this,ig['game']['pointer']=ig['game']['spawnEntity'](EntityCustomPointer,ig['system']['width']/0x2,ig['system']['height']/0x2),this['gPointer']['add'](ig['game']['pointer']),ig['game']['fps']&&(this['showFps']=ig['game']['addText'](this['gw']-0xa,0xa,'',0x1e,fonts['font1']),this['showFps']['anchor']['setTo'](0x1,0x0),this['showFps']['align']='right',this['showFps']['fill']='white',this['gPointer']['add'](this['showFps'])));

},'createFSBtn':function(){
this['fsBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});

},'createSenteceTxt':function(_0x263960){
_0x263960=_0x263960['split']('\x20');
for(var _0x257638=[],_0x28002f=0x0;
_0x28002f<_0x263960['length'];
_0x28002f++){
var _0x5c4ef7=_0x263960[_0x28002f],_0x5c4ef7=[_0x5c4ef7[0x0],_0x5c4ef7['slice'](0x1)];
_0x257638['push'](_0x5c4ef7);

}return _0x257638;

},'groupTxts':function(_0x49585c,_0x2fc1e9,_0x2435f6){
for(var _0x4136fa=ig['game']['addGroup'](0x0,0x0),_0x1b1fe3=[],_0x3d09ee=0x0;
_0x3d09ee<_0x49585c['length'];
_0x3d09ee++){
for(var _0x2e33b3=0x0;
_0x2e33b3<_0x49585c[_0x3d09ee]['length'];
_0x2e33b3++){
var _0x5783c6=_0x2fc1e9[_0x2e33b3],_0xdb1631=ig['game']['addText'](0x0,0x0,_0x49585c[_0x3d09ee][_0x2e33b3],_0x5783c6,fonts['font1']);
_0xdb1631['anchor']['setTo'](0x0,0x1);
_0xdb1631['fill']=_0x2435f6;
_0x4136fa['add'](_0xdb1631);
if(0x0<_0x1b1fe3['length']){
var _0x118fb2=_0x1b1fe3[_0x1b1fe3['length']-0x1];
_0xdb1631['x']=_0x118fb2['x']+_0x118fb2['size']['x'];

}_0x1b1fe3['push'](_0xdb1631);

}0x1<_0x49585c['length']&&(_0xdb1631=ig['game']['addText'](0x0,0x0,'\x20',_0x5783c6,fonts['font1']),_0xdb1631['anchor']['setTo'](0x0,0x1),_0xdb1631['fill']=_0x2435f6,_0x4136fa['add'](_0xdb1631),_0x118fb2=_0x1b1fe3[_0x1b1fe3['length']-0x1],_0xdb1631['x']=_0x118fb2['x']+_0x118fb2['size']['x'],_0x1b1fe3['push'](_0xdb1631));

}return _0x4136fa;

},'createGreyBg':function(){
this['greyBg']=ig['CallAsset']['addSprite'](this['centerX'],this['centerY'],'grey-bg');
this['greyBg']['anchor']['setTo'](0.5);
this['greyBg']['inputEnabled']=!0x0;
this['greyBg']['visible']=!0x1;
this['greyBg']['alpha']=0x0;
this['gFront']['add'](this['greyBg']);

},'update':function(){
this['parent']();
ig['game']['fps']&&this['showFps']['setText'](ig['game']['fps']+'\x20FPS');
this['timeEvent']['update']();
this['isReady']||(this['isReady']=!0x0,this['curtainBg']&&(this['curtainBg']['visible']=!0x1),ig['game']['transition']&&ig['game']['transition']['open']());
this['fsBtn']&&this['fsBtn']['update']();

},'draw':function(){
this['parent']();
this['fsBtn']&&this['fsBtn']['draw']();

},'kill':function(){
this['exists']=ig['game']['addOnReady']=!0x1;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.pause-screen')['requires']('game.entities.addon.group','game.entities.objects.sound-btn')['defines'](function(){
EntityPauseScreen=EntityGroup['extend']({
'isShowing':!0x1,'pauseMode':!0x1,'init':function(_0x396f1c,_0x44abaa,_0xaba45c){
this['parent'](_0x396f1c,_0x44abaa,_0xaba45c);
this['create']();
this['anchor']['setTo'](0.5);

},'draw':function(){
var _0x302a0d=ig['system']['context'];
_0x302a0d['save']();
_0x302a0d['drawImage'](this['bgImage']['data'],0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x302a0d['restore']();
this['parent']();

},'add':function(_0xab7c99){
this['parent'](_0xab7c99);
_0xab7c99['isResponsive']=this['isResponsive'];

},'create':function(){
var _0x19c307=ig['responsive']['toAnchor'](0x0,0x0,'center');
this['bgImage']=ig['CallAsset']['addImage'](_0x19c307['x'],_0x19c307['y'],'bg-en');
this['bgImage']['anchor']['setTo'](0x1,0.65);
this['bgImage']['isResponsive']=!0x1;
this['pauseImage']=ig['CallAsset']['addImage'](0x0,0.05*ig['system']['height'],!this['pauseMode']?'popup-setting':'popup-pause');
this['pauseImage']['anchor']['setTo'](0.5);
this['pauseImage']['scale']['setTo'](0.75);
this['add'](this['pauseImage']);
this['titleTxt']=ig['game']['addText'](0x0,0x0,_STRINGS['Game']['pause'],0x50,fonts['font2']);
this['titleTxt']['anchor']['setTo'](0.5,0x0);
this['titleTxt']['fill']='#d3002e';
this['add'](this['titleTxt']);
this['titleTxt']['updateText']();
this['createMusicSetting'](0x32);
this['createSoundSetting'](0x32);
this['createResumeBtn'](0x32);
this['createHomeBtn']();
this['pauseMode']||(this['resumeBtn']['kill'](),this['homeBtn']['x']=0.5);
this['y']-=0.5*this['size']['y'];
this['alpha']=0x0;
this['ghostMode']();

},'createMusicSetting':function(_0x294d85){
this['musicIcon']=ig['CallAsset']['addFrameImage'](-0x32,this['titleTxt']['height']+1.5*_0x294d85,'ingame/ui/music-icon');
this['musicIcon']['anchor']['setTo'](0.5);
this['musicIcon']['scale']['setTo'](1.25);
this['add'](this['musicIcon']);
this['musicBtn']=ig['CallAsset']['addFrame'](this['musicIcon']['width']+0x3c,0x0,'ingame/ui/btn-off',{
'isResponsive':this['musicIcon']['isResponsive']
},EntitySoundBtn);
this['musicBtn']['x']+=0.05*this['musicBtn']['size']['x'];
this['musicBtn']['anchor']['setTo'](0.5);
this['musicBtn']['scale']['setTo'](0.65);
this['musicIcon']['addChild'](this['musicBtn']);
this['musicIcon']['x']-=0.3*(this['musicBtn']['x']+0.5*this['musicBtn']['size']['x']);

},'createSoundSetting':function(){
this['soundIcon']=ig['CallAsset']['addFrameImage'](this['musicIcon']['x'],this['musicIcon']['y']+this['musicIcon']['size']['y']+0x14,'ingame/ui/sound-icon');
this['soundIcon']['anchor']['setTo'](0.5);
this['soundIcon']['scale']['setTo'](1.25);
this['add'](this['soundIcon']);
this['soundBtn']=ig['CallAsset']['addFrame'](this['musicBtn']['x'],0x0,'ingame/ui/btn-off',{
'isResponsive':this['soundIcon']['isResponsive'],'mode':'sound'
},EntitySoundBtn);
this['soundBtn']['anchor']['setTo'](0.5);
this['soundBtn']['scale']['setTo'](0.65);
this['soundIcon']['addChild'](this['soundBtn']);

},'createHomeBtn':function(){
this['homeBtn']=ig['CallAsset']['addFrame'](this['resumeBtn']['x']-1.2*this['resumeBtn']['size']['x'],this['resumeBtn']['y'],'ingame/ui/btn-home',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['homeBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelMainmenu);

},this);
this['add'](this['homeBtn']);
this['size']['y']=this['homeBtn']['y']+0.5*this['homeBtn']['size']['y'];

},'createResumeBtn':function(_0xf12e0f){
this['resumeBtn']=ig['CallAsset']['addFrame'](0x0,this['soundIcon']['y']+this['soundIcon']['size']['y']+_0xf12e0f,'ingame/ui/btn-resume',{

},EntityClickBtn);
this['resumeBtn']['y']+=0.5*this['resumeBtn']['size']['y'];
this['resumeBtn']['x']+=0.6*this['resumeBtn']['size']['x'];
this['resumeBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['resumeBtn']['onClick']['add'](this['hide'],this);
this['add'](this['resumeBtn']);

},'show':function(){
this['isShowing']=!0x0;
this['tweenPause'](!0x0);

},'hide':function(){
this['tweenPause'](!0x1);

},'tweenPause':function(_0x4de1a8){
var _0x34d8f0=curState()['gCont'];
curState()['curtainBg']['visible']=!0x0;
var _0x4a386b=0x0,_0x4ae6e5=0x1,_0x552c5a=function(){
this['gCont']['ghostMode']();

}['bind'](curState()),_0x3da390=function(){
curState()['curtainBg']['visible']=!0x1;

}['bind'](this);
_0x4de1a8?this['revive']():(_0x4a386b=0x1,_0x4ae6e5=0x0,_0x34d8f0['revive'](),_0x552c5a=function(){
this['curtainBg']['visible']=!0x1;

}['bind'](curState()),_0x3da390=function(){
this['ghostMode']();
this['isShowing']=!0x1;
this['pauseMode']?curState()['gamePaused']=!0x1:curState()['moreBtn']['show']();

}['bind'](this));
new ig['TweenDef'](_0x34d8f0)['to']({
'alpha':_0x4a386b
},0x96)['onComplete'](_0x552c5a)['start']();
new ig['TweenDef'](this)['to']({
'alpha':_0x4ae6e5
},0x96)['onComplete'](_0x3da390)['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.mainmenu-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.pause-screen')['defines'](function(){
EntityMainmenuCtrl=EntityPageController['extend']({
'isPageReady':!0x1,'init':function(_0x14a7b2,_0x1bb1a7,_0x136b19){
this['parent'](_0x14a7b2,_0x1bb1a7,_0x136b19);
ig['global']['wm']||this['create']();
ig['loader']['_drawStatus']=0x0;

},'create':function(){
ig['soundHandler']['bgmPlayer']['bgmPlaying']||(this['bgmVolume']=ig['soundHandler']['bgmPlayer']['_volume'],this['bgmVolume']<ig['game']['sessionData']['music']&&new ig['TweenDef'](this)['to']({
'bgmVolume':ig['game']['sessionData']['music']
},0x3e8)['onUpdate'](function(){
ig['soundHandler']['bgmPlayer']['volume'](this['bgmVolume']);

}['bind'](this))['start'](),ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']));
this['bgImage']=ig['CallAsset']['addImage'](this['centerX'],this['centerY'],'bgmain');
this['bgImage']['anchor']['setTo'](0.5);
ig['ua']['mobile']&&this['bgImage']['scale']['setTo'](1.5);
this['gCont']['add'](this['bgImage']);
this['titleImg']=ig['CallAsset']['addImage'](this['centerX'],0.13*this['gh'],'title-en');
this['titleImg']['anchor']['setTo'](0.5);
this['titleImg']['scale']['setTo'](0.55);
this['titleImg']['y']+=0.5*this['titleImg']['size']['y'];
this['titleImg']['alpha']=0x0;
this['gCont']['add'](this['titleImg']);
this['playBtn']=ig['CallAsset']['addFrame'](this['centerX'],this['titleImg']['y']+0.5*this['titleImg']['size']['y']+0x32,'ingame/ui/btn-play',{

},EntityClickBtn);
this['playBtn']['y']+=0.5*this['playBtn']['size']['y'];
this['playBtn']['onStartClick']['add'](function(){
this['curtainBg']['visible']=!0x0;
this['moreBtn']['hide']();

},this);
this['playBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelGameplay);

},this);
this['gCont']['add'](this['playBtn']);
this['moreBtn']=ig['CallAsset']['addFrame'](this['playBtn']['x']-0.5*this['playBtn']['size']['x'],this['playBtn']['y'],'ingame/ui/btn-moregames',{

},EntityClickBtn);
this['moreBtn']['x']-=0.5*this['moreBtn']['size']['x']+0x32;
this['moreBtn']['moreGames']();
this['gCont']['add'](this['moreBtn']);
this['settingBtn']=ig['CallAsset']['addFrame'](this['playBtn']['x']+0.5*this['playBtn']['size']['x'],this['playBtn']['y'],'ingame/ui/settings',{

},EntityClickBtn);
this['settingBtn']['x']+=0.5*this['settingBtn']['size']['x']+0x32;
this['settingBtn']['onStartClick']['add'](function(){
this['curtainBg']['visible']=!0x0;
this['moreBtn']['hide']();

},this);
this['gCont']['add'](this['settingBtn']);
this['gSettings']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityPauseScreen);
this['gFront']['add'](this['gSettings']);
this['settingBtn']['onClick']['add'](this['gSettings']['show'],this['gSettings']);
this['createFSBtn'](0xa,0xa);
_SETTINGS['MoreGames']['Enabled']||(this['settingBtn']['isResponsive']=!0x1);
this['preparePage']();

},'preparePage':function(){
this['oriTitlePos']={
'x':this['titleImg']['x'],'y':this['titleImg']['y']
};
this['titleImg']['y']=0.6*-this['titleImg']['size']['y'];
this['playBtn']['scale']['setTo'](0x0);
this['playBtn']['inputEnabled']=!0x1;
this['settingBtn']['scale']['setTo'](0x0);
this['settingBtn']['inputEnabled']=!0x1;
_SETTINGS['MoreGames']['Enabled']&&(this['moreBtn']['scale']['setTo'](0x0),this['moreBtn']['hide']());

},'hideDictionary':function(){
this['gCont']['revive']();
new ig['TweenDef'](this['gCont'])['to']({
'alpha':0x1
},0x12c)['onComplete'](function(){
this['fsBtn']['show']();
this['moreBtn']['show']();

}['bind'](this))['start']();

},'pageReady':function(){
var _0x1c6834=new ig['TweenDef'](this['titleImg'])['to']({
'y':this['oriTitlePos']['y']
},0x1f4);
new ig['TweenDef'](this['titleImg'])['to']({
'y':this['oriTitlePos']['y']+0x32,'alpha':0x1
},0x1f4)['chain'](_0x1c6834)['start']();
_0x1c6834=[this['playBtn'],this['settingBtn']];
_SETTINGS['MoreGames']['Enabled']&&_0x1c6834['push'](this['moreBtn']);
for(var _0x47dddc=0x0;
_0x47dddc<_0x1c6834['length'];
_0x47dddc++){
var _0xc08356=_0x1c6834[_0x47dddc],_0x28d186=new ig['TweenDef'](_0xc08356['scale'])['to']({
'x':0x1,'y':0x1
},0xfa),_0x39d8b7=0x1f4*(0x1+_0x47dddc);
new ig['TweenDef'](_0xc08356['scale'])['to']({
'x':1.2,'y':1.2
},0xfa)['delay'](_0x39d8b7)['chain'](_0x28d186)['start']();

}this['timeEvent']['add'](_0x39d8b7/0x3e8,function(){
this['playBtn']['inputEnabled']=!0x0;
this['settingBtn']['inputEnabled']=!0x0;
this['moreBtn']['show']();

},this);

},'update':function(){
this['parent']();
ig['QorryExt']['scaleBackgroundImage'](this['bgImage']);
var _0x5e2052=this['fsBtn']['pos']['x'];
_SETTINGS['MoreGames']['Enabled']||(this['settingBtn']['x']=ig['system']['width']-0.5*this['settingBtn']['width']-_0x5e2052,this['settingBtn']['y']=0.5*this['settingBtn']['height']+_0x5e2052);
ig['game']['transition']?!ig['game']['transition']['isClosed']&&!ig['game']['transition']['isRunning']&&!this['isPageReady']&&(this['isPageReady']=!0x0,this['pageReady']()):this['isPageReady']||(this['isPageReady']=!0x0,this['pageReady']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.mainmenu')['requires']('impact.image','game.entities.controllers.mainmenu-ctrl')['defines'](function(){
LevelMainmenu={
'entities':[{
'type':'EntityMainmenuCtrl','x':0x398,'y':0xb8
}],'layer':[]
};
LevelMainmenuResources=[];

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.rounded-box')['requires']('game.entities.addon.manual-draw-entity')['defines'](function(){
EntityRoundedBox=EntityManualDrawEntity['extend']({
'lineWidth':0xa,'init':function(_0x484554,_0x4621d0,_0x446183){
this['parent'](_0x484554,_0x4621d0,_0x446183);
this['defaultStroke']='#2d2d2d';
this['defaultFill']='white';
this['strokeFill']=this['defaultStroke'];
this['fillColor']=this['defaultFill'];

},'setShape':function(){
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'drawShape':function(){
var _0x1cf4ee=ig['system']['context'],_0x4c7698=ig['game']['math']['angleBetween'](this['halfCircleR'],0x0,0x0,this['height']/0x2),_0x56e5b0=ig['game']['math']['angleBetween'](this['width']-this['halfCircleR'],0x0,this['width'],this['height']/0x2),_0x3c60a6=ig['game']['math']['angleBetween'](this['width']-this['halfCircleR'],this['height'],this['width'],this['height']/0x2),_0x17d873=ig['game']['math']['angleBetween'](this['halfCircleR'],this['height'],0x0,this['height']/0x2),_0x3ba878=this['halfCircleR']+Math['cos'](_0x4c7698)*this['radius'],_0x4c7698=Math['sin'](_0x4c7698)*this['radius'],_0x73174b=this['width']-this['halfCircleR']+Math['cos'](_0x56e5b0)*this['radius'],_0x56e5b0=Math['sin'](_0x56e5b0)*this['radius'],_0x4dfe98=this['width']-this['halfCircleR']+Math['cos'](_0x3c60a6)*this['radius'],_0x3c60a6=this['height']+Math['sin'](_0x3c60a6)*this['radius'],_0x1284d9=this['halfCircleR']+Math['cos'](_0x17d873)*this['radius'],_0x17d873=this['height']+Math['sin'](_0x17d873)*this['radius'];
_0x1cf4ee['beginPath']();
_0x1cf4ee['moveTo'](this['radius']+this['halfCircleR'],0x0);
_0x1cf4ee['lineTo'](this['width']-this['halfCircleR']-this['radius'],0x0);
_0x1cf4ee['quadraticCurveTo'](this['width']-this['halfCircleR'],0x0,_0x73174b,_0x56e5b0);
_0x1cf4ee['quadraticCurveTo'](this['width'],this['height']/0x2,_0x4dfe98,_0x3c60a6);
_0x1cf4ee['quadraticCurveTo'](this['width']-this['halfCircleR'],this['height'],this['width']-this['halfCircleR']-this['radius'],this['height']);
_0x1cf4ee['lineTo'](this['radius']+this['halfCircleR'],this['height']);
_0x1cf4ee['quadraticCurveTo'](this['halfCircleR'],this['height'],_0x1284d9,_0x17d873);
_0x1cf4ee['quadraticCurveTo'](0x0,this['height']/0x2,_0x3ba878,_0x4c7698);
_0x1cf4ee['quadraticCurveTo'](this['halfCircleR'],0x0,this['halfCircleR']+this['radius'],0x0);
_0x1cf4ee['closePath']();
_0x1cf4ee['strokeStyle']=this['strokeFill'];
_0x1cf4ee['lineWidth']=this['lineWidth'];
_0x1cf4ee['stroke']();
_0x1cf4ee['fillStyle']=this['fillColor'];
_0x1cf4ee['fill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.basket-effect')['requires']('game.entities.addon.sprite','game.entities.objects.rounded-box')['defines'](function(){
EntityBasketEffectParticle=EntitySprite['extend']({
'circle':{
'x':0x0,'y':0x0,'radius':0x0
},'_x':0x0,'_y':0x0,'width':0x32,'height':0x32,'targetRadius':0x0,'lifetime':0x0,'alive':!0x0,'zIndex':0xa,'strokeSetting':{
'fill':'white','lineWidth':0x1
},'isResponsive':!0x1,'ySpeed':0x32,'ySpeedMinMax':[0x32,0xc8],'yUpwardPadding':0x0,'init':function(_0x355272,_0x36c8c7,_0x12a33d){
this['parent'](_0x355272,_0x36c8c7,_0x12a33d);
this['anchor']['setTo'](0.5);
this['updatePos'](_0x355272,_0x36c8c7);
this['ySpeed']=this['getYSpeed']();
this['tweenThis']();

},'update':function(){
this['scale']['setTo'](this['circle']['radius']);
this['parent']();
this['basketEffect']['timeElapsed']>=this['lifetime']/0x2&&(this['yUpwardPadding']-=this['ySpeed']*ig['system']['tick']);

},'getYSpeed':function(){
var _0x3094f9=this['targetRadius']/0.5;
0x1<_0x3094f9&&(_0x3094f9=0x1);
return(0x1-_0x3094f9)*this['ySpeedMinMax'][0x1]+_0x3094f9*this['ySpeedMinMax'][0x0];

},'getBounds':function(){
var _0x1dccb4=ig['game']['geom']['circle'](this['circle']['x'],this['circle']['y'],0x2*this['circle']['radius']);
return this['parent'](_0x1dccb4['left'],_0x1dccb4['right'],_0x1dccb4['top'],_0x1dccb4['bottom']);

},'updatePos':function(_0x527eff,_0x349871){
this['circle']['x']=this['_x']+_0x527eff;
this['circle']['y']=this['_y']+_0x349871+this['yUpwardPadding'];
this['x']=this['circle']['x'];
this['y']=this['circle']['y'];

},'tweenThis':function(){
var _0x448624={
'easing':ig['Tween']['Easing']['Quintic']['EaseInOut'],'loop':ig['Tween']['Loop']['Reverse'],'loopCount':0x1,'onComplete':function(){
this['alive']=!0x1;
this['kill']();

}['bind'](this)
};
this['tween']({
'circle':{
'radius':this['targetRadius']
}
},this['lifetime'],_0x448624)['start']();

},'tweenThis2':function(){
this['tweener']=new Tweener(this)['to']({
'circle':{
'radius':this['targetRadius']
}
},this['lifetime'])['easing'](ig['Tween']['Easing']['Quintic']['EaseInOut'])['yoyo'](!0x0)['repeat'](0x1)['onUpdate'](function(){
this['timeElapsed']+=ig['system']['tick'];
this['timeElapsed']>=this['lifetime']/0x2&&(this['y']+=this['ySpeed']*ig['system']['tick']);

}['bind'](this))['onComplete'](function(){
this['alive']=!0x1;
this['kill']();

}['bind'](this))['start']();

},'kill':function(){
ig['game']['controller']['gCont']['remove'](this);
this['parent']();

}
});
EntityBasketEffect=EntitySprite['extend']({
'name':'basketEffect','type':ig['Entity']['TYPE']['NEVER'],'width':0x64,'height':0x32,'padding':{
'x':0x32,'y':0x32
},'bubbles':[],'amountToSpawn':[0xc,0x14],'randomPos':{
'x':0x64,'y':0xa
},'randomSize':[0.25,0.5],'randomTimeToDisappear':[0.5,0.75],'timeElapsed':0x0,'init':function(_0x30eb92,_0x25420e,_0x234c22){
this['parent'](_0x30eb92,_0x25420e,_0x234c22);
csound['sfxPlay']('basketEffect');
this['updatePos']();
this['spawnBubble']();

},'spawnBubble':function(){
for(var _0x1aba76=this['randomBetweenTwoInt'](this['amountToSpawn'][0x0],this['amountToSpawn'][0x1]),_0x4c1601=0x0;
_0x4c1601<_0x1aba76;
_0x4c1601++){
var _0x54dd77={
'_x':this['randomBetweenTwo'](-this['randomPos']['x'],this['randomPos']['x']),'_y':this['randomBetweenTwo'](-this['randomPos']['y'],this['randomPos']['y']),'targetRadius':this['randomBetweenTwo'](this['randomSize'][0x0],this['randomSize'][0x1]),'lifetime':this['randomBetweenTwo'](this['randomTimeToDisappear'][0x0],this['randomTimeToDisappear'][0x1]),'basketEffect':this
},_0x54dd77=ig['CallAsset']['addFrame'](this['pos']['x'],this['pos']['y'],'ingame/game/bubble',_0x54dd77,EntityBasketEffectParticle);
ig['game']['controller']['gCont']['add'](_0x54dd77);
this['bubbles']['push'](_0x54dd77);

}
},'randomBetweenTwoInt':function(_0x55f0b0,_0x50ece7){
return Math['floor'](Math['random']()*(_0x50ece7-_0x55f0b0+0x1)+_0x55f0b0);

},'randomBetweenTwo':function(_0x47f618,_0x3b49c2){
return Math['random']()*(_0x3b49c2-_0x47f618+0x1)+_0x47f618;

},'update':function(){
this['parent']();
this['timeElapsed']+=ig['system']['tick'];
this['updatePos']();
this['checkIfKillThis']();

},'checkIfKillThis':function(){
for(var _0x5e8af1=!0x0,_0x3bf3d4=0x0;
_0x3bf3d4<this['bubbles']['length'];
_0x3bf3d4++)if(this['bubbles'][_0x3bf3d4]['alive']){
_0x5e8af1=!0x1;
break;

}_0x5e8af1&&this['kill']();

},'updatePos':function(){
var _0x1aacfb={
'x':this['basket']['pos']['x'],'y':this['basket']['pos']['y']
};
_0x1aacfb['x']+=0.4*this['basket']['width'];
_0x1aacfb['y']+=0.25*this['basket']['height'];
_0x1aacfb['x']+=this['padding']['x'];
_0x1aacfb['y']+=this['padding']['y'];
this['pos']['x']=_0x1aacfb['x'];
this['pos']['y']=_0x1aacfb['y'];
for(_0x1aacfb=0x0;
_0x1aacfb<this['bubbles']['length'];
_0x1aacfb++)this['bubbles'][_0x1aacfb]['updatePos'](this['pos']['x'],this['pos']['y']);

},'addChildrenToGroup':function(_0x44b737){
for(var _0x4e8c96=0x0;
_0x4e8c96<this['bubbles']['length'];
_0x4e8c96++)_0x44b737['add'](this['bubbles'][_0x4e8c96]);

},'draw':function(){

},'setFrame':function(){

},'kill':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.basket')['requires']('game.entities.addon.sprite','game.entities.objects.basket-effect','game.entities.objects.rounded-box')['defines'](function(){
EntityBasket=EntitySprite['extend']({
'name':'basket','speed':0x7,'floatingWords':[],'gameCtrl':null,'init':function(_0x1699f6,_0x1637bc,_0x57cf34){
this['parent'](_0x1699f6,_0x1637bc,_0x57cf34);
ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left');
ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right');
this['isResponsive']=!0x1;
this['gameCtrl']=ig['game']['controller'];

},'clicked':function(){
this['parent']();
this['offsetX']=ig['game']['pointer']['pos']['x']-this['x'];
curState()['gTutor']['isActive']&&0x0==curState()['gTutor']['tutorId']&&curState()['gTutor']['endTutor']();

},'scanArea':function(){
var _0x1e3811=curState()['basket']['getBounds'](),_0x246486=0.75*_0x1e3811['width'];
return ig['game']['geom']['rectangle'](_0x1e3811['centerX']-0.5*_0x246486+0xf,_0x1e3811['y']+0x14,_0x246486,0x1e);

},'checkBorder':function(){
var _0x3df4ed=this['x']-0.3*this['size']['x'];
this['x']+0.3*this['size']['x']>ig['system']['width']&&(this['x']=ig['system']['width']-0.3*this['size']['x']);
0x0>_0x3df4ed&&(this['x']=0.3*this['size']['x']);

},'checkGift':function(_0x56a8f1){
var _0x2ae3cf=0x0,_0x57731f=_0x56a8f1['isPositive'];
_0x57731f?(_0x2ae3cf=ig['GameData']['correctScore'],curState()['correctGift']++,_0x56a8f1=curState()['targets']['indexOf'](_0x56a8f1['idx']),_0x56a8f1=curState()['targetBox']['targets'][_0x56a8f1],_0x56a8f1['catched']++,_0x56a8f1['showGot']['setText'](_0x56a8f1['catched']),_0x56a8f1=ig['game']['spawnEntity'](EntityBasketEffect,this['pos']['x'],this['pos']['y'],{
'basket':this
}),this['gameCtrl']['gCont']['add'](_0x56a8f1)):(_0x2ae3cf=ig['GameData']['wrongScore'],curState()['wrongGift']++);
curState()['score']+=_0x2ae3cf;
_0x56a8f1=ig['game']['writeThousands'](curState()['score']);
curState()['showScore']['setText'](_0x56a8f1);
this['createFloatingWord'](_0x2ae3cf,_0x57731f);

},'createFloatingWord':function(_0x57dfa6,_0x2cc4b7){
var _0x5aa5bd='+\x20'+_0x57dfa6,_0x554d30='#2c935b';
_0x2cc4b7||(_0x5aa5bd='-\x20'+Math['abs'](_0x57dfa6),_0x554d30='#FF0000');
_0x5aa5bd=ig['game']['addText'](this['x']+this['width']*(0x1-this['anchor']['x']),this['y']-this['size']['y']-0xa,_0x5aa5bd,0x50,fonts['font1']);
_0x5aa5bd['anchor']['setTo'](this['anchor']['x'],this['anchor']['y']);
_0x5aa5bd['fill']=_0x554d30;
_0x5aa5bd['setScale'](0x0,0x0);
_0x5aa5bd['visible']=!0x1;
_0x5aa5bd['isResponsive']=!0x1;
this['groupParent']['add'](_0x5aa5bd);
_0x5aa5bd['updateText']();
_0x5aa5bd['x']=ig['game']['rnd']['realInRange'](this['x']-0.3*this['size']['x'],this['x']+0.3*this['size']['x']-_0x5aa5bd['width']);
_0x554d30=0x0;
_0x554d30=0xc8*this['floatingWords']['length'];
this['floatingWords']['push'](_0x5aa5bd);
var _0x2be455=new ig['TweenDef'](_0x5aa5bd)['to']({
'y':_0x5aa5bd['y']-0x14,'alpha':0x0
},0x12c)['onComplete'](function(){
this['kill']();

}['bind'](_0x5aa5bd)),_0x2be455=new ig['TweenDef'](_0x5aa5bd['scale'])['to']({
'x':0x1,'y':0x1
},0xc8)['onComplete'](function(){
var _0x435bc1=curState()['basket']['floatingWords'],_0x13cf2f=_0x435bc1['indexOf'](this);
_0x435bc1['splice'](_0x13cf2f,0x1);

}['bind'](_0x5aa5bd))['chain'](_0x2be455);
new ig['TweenDef'](_0x5aa5bd['scale'])['to']({
'x':1.2,'y':1.2
},0xc8)['delay'](_0x554d30)['chain'](_0x2be455)['onStart'](function(){
this['visible']=!0x0;

}['bind'](_0x5aa5bd))['start']();

},'update':function(){
this['parent']();
this['y']=0.98*ig['system']['height'];
!curState()['gamePaused']&&!curState()['gameOver']&&(this['isClicked']?this['x']=ig['game']['pointer']['pos']['x']-this['offsetX']:curState()['gTutor']['isActive']?0x0==curState()['gTutor']['tutorId']&&(this['x']=ig['system']['width']/0x2):curState()['gameStart']||(this['x']=ig['system']['width']/0x2),this['checkBorder']());

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.bubble')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityBubble=EntitySprite['extend']({
'idx':0x1,'wordIdx':0x0,'isPositive':!0x0,'isCatched':!0x1,'isInBasket':!0x1,'toBasketSpeed':0x8,'isActive':!0x1,'timerSpeed':0x1/0x3c,'init':function(_0x5944fb,_0x5cc635,_0x594ff6){
this['parent'](_0x5944fb,_0x5cc635,_0x594ff6);
this['addTime']=0x0;
this['minSpeed']=0x3;
this['maxSpeed']=0x5;
0xf<curState()['countBubble']&&(this['minSpeed']=0x4,this['maxSpeed']=0x6);
this['speed']=ig['game']['rnd']['realInRange'](this['minSpeed'],this['maxSpeed'])['toFixed'](0x2);
this['speed']=parseFloat(this['speed']);
this['isResponsive']=!0x1;

},'checkBasket':function(){
if(!this['isCatched']&&this['isActive']){
var _0x48f137=curState()['basket']['scanArea']();
ig['game']['math']['rectContains'](_0x48f137,this['x'],this['y']+-0.1*this['size']['y'])&&(this['isCatched']=!0x0,csound['sfxPlay']('bubblein'),curState()['basket']['checkGift'](this),new ig['TweenDef'](this['scale'])['to']({
'x':0x0,'y':0x0
},0xc8)['onComplete'](function(){
this['kill']();

}['bind'](this))['start']());

}
},'kill':function(){
this['parent']();
var _0x542b8b=curState()['bubbles']['indexOf'](this);
curState()['bubbles']['splice'](_0x542b8b,0x1);

},'checkBorder':function(){
var _0x4a6526=this['x']-0.5*this['size']['x'];
this['x']+0.5*this['size']['x']>ig['system']['width']&&(this['x']=ig['system']['width']-0.5*this['size']['x']);
0x0>_0x4a6526&&(this['x']=0.5*this['size']['x']);

},'update':function(){
this['parent']();
if(curState()['gameStart']&&!curState()['gamePaused']&&!curState()['gameOver']){
this['checkBasket']();
this['addTime']+=ig['system']['tick'];
if(this['isCatched']){
if(!this['isInBasket']){
var _0x171d3f=curState()['basket'],_0x58cce3=_0x171d3f['x'],_0x171d3f=_0x171d3f['y']-0.5*_0x171d3f['size']['y'];
ig['game']['math']['distance'](this['x'],this['y'],_0x58cce3,_0x171d3f)>this['toBasketSpeed']?this['addTime']>=this['timerSpeed']&&(_0x58cce3=ig['game']['math']['angleBetween'](this['x'],this['y'],_0x58cce3,_0x171d3f),this['x']+=Math['cos'](_0x58cce3)*this['toBasketSpeed'],this['y']+=Math['sin'](_0x58cce3)*this['toBasketSpeed']):this['isInBasket']=!0x0;

}
}else this['addTime']>=this['timerSpeed']&&(this['y']+=this['speed']),0x0==this['y']&&(this['y']=0.1),_0x58cce3=this['y']-this['size']['y']*this['anchor']['y'],!this['isActive']&&0x0<_0x58cce3&&(this['isActive']=!0x0),this['y']>ig['system']['height']+this['size']['y']*this['anchor']['y']&&this['kill']();
this['addTime']>=this['timerSpeed']&&(this['addTime']-=this['timerSpeed']);
this['checkBorder']();

}
},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.target-box-results')['requires']('game.entities.addon.group')['defines'](function(){
EntityTargetBoxResults=EntityGroup['extend']({
'init':function(_0x4f6984,_0x3f688b,_0x3f2fe2){
this['parent'](_0x4f6984,_0x3f688b,_0x3f2fe2);
this['create']();

},'add':function(_0x44a011){
this['parent'](_0x44a011);
_0x44a011['isResponsive']=this['isResponsive'];

},'create':function(){
this['createBg']();
this['targets']=[];
for(var _0x48eea=0x0;
_0x48eea<curState()['targets']['length'];
_0x48eea++){
var _0x8e5dce=curState()['targets'][_0x48eea],_0x8e5dce=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/game/gifts/gift\x200'+_0x8e5dce,{
'idx':_0x8e5dce
});
_0x8e5dce['anchor']['setTo'](0.5);
this['add'](_0x8e5dce);
_0x8e5dce['scale']['setTo'](2.5*(this['bg']['height']/_0x8e5dce['height']));
if(0x0<_0x48eea){
var _0x28aa07=this['targets'][_0x48eea-0x1];
_0x8e5dce['x']=_0x28aa07['x']+_0x28aa07['width']*_0x28aa07['scale']['x']+0x0;

}this['targets']['push'](_0x8e5dce);
gotBg=this['circleOutline2'](_0x8e5dce,0x23);
_0x28aa07=ig['game']['addText'](0.5,0x1,'0',0x1e,fonts['font4']);
_0x28aa07['anchor']['setTo'](0.5);
_0x28aa07['align']='center';
_0x28aa07['fill']='black';
_0x28aa07['isResponsive']=gotBg['isResponsive'];
_0x28aa07['width']=0x32;
gotBg['addChild'](_0x28aa07);
_0x8e5dce['showGot']=_0x28aa07;
_0x8e5dce['catched']=0x0;

}_0x48eea=this['targets'][0x0];
this['bg']['width']=_0x8e5dce['x']+_0x8e5dce['width']*_0x8e5dce['scale']['x']-_0x48eea['x']+0x2*_0x48eea['x'];
this['width']=this['bg']['width'];

},'circleOutline':function(_0x54be90){
var _0x5e7ead=ig['game']['spawnEntity'](EntityManualDrawEntity,gift['x'],gift['y']+0.65*gift['height']*gift['scale']['y']+0x5,{
'fillColor':'#2c935b'
});
_0x5e7ead['anchor']['setTo'](0.5,0x1);
_0x5e7ead['setShape']=function(_0x1a468a,_0x18bc5a){
this['width']=_0x1a468a;
this['height']=_0x18bc5a;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['img']=ig['loader']['resources'][0x7];

}['bind'](_0x5e7ead);
_0x5e7ead['setShape'](_0x54be90,_0x54be90);
_0x5e7ead['drawShape']=function(){
var _0x5aec3c=ig['game']['geom']['circle'](this['img']['width']/0x2-0xa,0x16,this['width']+0x14-0x2);
ig['game']['geomDebug']['circle'](_0x5aec3c,'black',0x1);
this['img']['draw']((this['width']-this['img']['width'])/0x2,0x0);

}['bind'](_0x5e7ead);
_0x5e7ead['y']-=_0x5e7ead['height']/0x2;
_0x5e7ead['setScale'](0.75);
this['add'](_0x5e7ead);
return _0x5e7ead;

},'circleOutline2':function(_0x537e5c,_0xc19cb5){
var _0x18a02e=ig['game']['spawnEntity'](EntityManualDrawEntity,_0x537e5c['x'],_0x537e5c['y']+0.6*_0x537e5c['height']*_0x537e5c['scale']['y']+0x5);
_0x18a02e['setShape']=function(_0x4c393f){
this['height']=this['width']=_0x4c393f;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=_0x4c393f/0x2;
this['strokeSettings']={
'fill':'#000000','lineWidth':0x1
};

}['bind'](_0x18a02e);
_0x18a02e['setShape'](_0xc19cb5);
_0x18a02e['drawShape']=function(){
var _0x13ff17=ig['game']['geom']['circle'](this['radius'],this['radius'],this['width']);
ig['game']['geomDebug']['circle'](_0x13ff17,'transparent',0x1,this['strokeSettings']);

}['bind'](_0x18a02e);
_0x18a02e['anchor']['setTo'](0.5);
this['add'](_0x18a02e);
return _0x18a02e;

},'createBg':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':curState()['scoreBg']['fillColor']
});
this['bg']['setShape']=function(){
var _0xc8776d=curState()['scoreBg'];
this['width']=ig['loader']['resources'][0x6]['width'];
this['height']=1.25*_0xc8776d['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=_0xc8776d['radius'];
this['tipRad']=_0xc8776d['tipRad'];
this['strokeSettings']=null;

}['bind'](this['bg']);
this['bg']['setShape']();
this['bg']['drawShape']=function(){

}['bind'](this['bg']);
this['bg']['anchor']['setTo'](0.5);
this['add'](this['bg']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.end-screen')['requires']('game.entities.addon.group','game.entities.objects.target-box-results')['defines'](function(){
EntityEndScreen=EntityGroup['extend']({
'init':function(_0xebe88d,_0x248736,_0x126c25){
this['parent'](_0xebe88d,_0x248736,_0x126c25);
this['create']();

},'update':function(){
ig['QorryExt']['scaleBackgroundImage'](this['bgImage']);
this['parent']();

},'updatePos':function(){
this['bgContentPanel']['y']=0.35*ig['responsive']['height'];
this['homeBtn']['y']=this['bgContentPanel']['y']+0.95*this['bgContentPanel']['height'];

},'add':function(_0x36232c){
this['parent'](_0x36232c);
_0x36232c['isResponsive']=this['isResponsive'];

},'create':function(){
this['createBackground']();
this['createTitle']();
this['createTargetBox']();
this['createScore'](0x1e);
this['createHome']();
this['alpha']=0x0;
this['ghostMode']();

},'pad':function(_0x5b272c){
return('0000'+_0x5b272c)['slice'](-0x4);

},'createBackground':function(){
this['bgImage']=ig['CallAsset']['addImage'](this['centerX'],this['centerY'],'bg-en');
this['bgImage']['anchor']['setTo'](0.5);
ig['ua']['mobile']&&this['bgImage']['scale']['setTo'](1.5);
this['add'](this['bgImage']);
tmpY=ig['responsive']['height']*(ig['system']['width']>ig['system']['height']?0.4:0.2);
this['bgContentPanel']=ig['CallAsset']['addImage'](0x0,tmpY,'result-panel');
this['bgContentPanel']['scale']['setTo'](1.4);
this['bgContentPanel']['anchor']['setTo'](0.5);
this['add'](this['bgContentPanel']);

},'createTargetBox':function(){
this['targetBox']=ig['game']['spawnEntity'](EntityTargetBoxResults,0x0,0x0);
this['targetBox']['x']-=0.8*(this['targetBox']['bg']['width']*this['targetBox']['scale']['x']/0x2);
this['targetBox']['y']+=this['bgContentPanel']['y'];
this['targetBox']['anchor']['setTo'](0.5);
this['targetBox']['bg']['fillColor']='black';
this['add'](this['targetBox']);

},'createTitle':function(){
this['titleTxt']=ig['game']['addText'](0x0,0x0,_STRINGS['Game']['gameover'],0x46,fonts['font2'],{
'fill':'#d3002e'
});
this['titleTxt']['anchor']['setTo'](0.5,0x0);
this['add'](this['titleTxt']);
this['titleTxt']['updateText']();
this['resultImage']=ig['CallAsset']['addImage'](0x0,this['bgContentPanel']['y']-0.5*this['bgContentPanel']['height'],'result-header');
this['resultImage']['anchor']['setTo'](0.5);
this['resultImage']['scale']['setTo'](0.6);
this['add'](this['resultImage']);

},'createHome':function(){
this['homeBtn']=ig['CallAsset']['addFrame'](0x0,this['bgContentPanel']['y']+0.95*this['bgContentPanel']['height'],'ingame/ui/btn-home',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['homeBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelMainmenu);

},this);
this['add'](this['homeBtn']);

},'createScore':function(_0x29de86){
this['scoreTxt']=ig['game']['addText'](0.5*-this['targetBox']['bg']['width']*this['targetBox']['scale']['x'],this['targetBox']['y']+(1.75*this['targetBox']['bg']['height']*this['targetBox']['scale']['y']+_0x29de86),_STRINGS['Game']['score'],0x1e,fonts['font4'],{
'fill':'black'
});
this['add'](this['scoreTxt']);
this['showScore']=ig['game']['addText'](0.5*this['targetBox']['bg']['width']*this['targetBox']['scale']['x'],this['scoreTxt']['y'],this['pad'](curState()['score']),this['scoreTxt']['fontSize'],fonts['font4'],{
'fill':'black'
});
this['showScore']['anchor']['setTo'](0x1,0x0);
this['add'](this['showScore']);
this['highscoreTxt']=ig['game']['addText'](this['scoreTxt']['x'],this['scoreTxt']['y']+this['scoreTxt']['fontSize']+0xa,_STRINGS['Game']['highscore'],this['scoreTxt']['fontSize'],fonts['font4'],{
'fill':'black'
});
this['add'](this['highscoreTxt']);
this['showHighscore']=ig['game']['addText'](this['showScore']['x'],this['highscoreTxt']['y'],this['pad'](ig['game']['sessionData']['bestScore']),this['showScore']['fontSize'],fonts['font4'],{
'fill':'black'
});
this['showHighscore']['anchor']['setTo'](0x1,0x0);
this['add'](this['showHighscore']);

},'show':function(){
this['targetBox']['bg']['strokeSettings']={
'lineWidth':0x5,'fill':'#2c935b'
};
this['targetBox']['bg']['fillColor']='white';
for(var _0x5405b2=0x0;
_0x5405b2<this['targetBox']['targets']['length'];
_0x5405b2++){
var _0x239fa3=this['targetBox']['targets'][_0x5405b2],_0xc9bcf2=curState()['targetBox']['targets'][_0x5405b2];
_0x239fa3['showGot']['setText'](_0xc9bcf2['catched']);

}curState()['score']>ig['game']['sessionData']['bestScore']&&(ig['game']['sessionData']['bestScore']=curState()['score'],ig['game']['save']('bestScore',ig['game']['sessionData']['bestScore']));
_0x5405b2=ig['game']['writeThousands'](curState()['score']);
this['showScore']['setText'](_0x5405b2);
_0x5405b2=ig['game']['writeThousands'](ig['game']['sessionData']['bestScore']);
this['showHighscore']['setText'](_0x5405b2);
this['y']-=(this['homeBtn']['y']+0.5*this['homeBtn']['size']['y'])/0x2;
curState()['curtainBg']['visible']=!0x0;
new ig['TweenDef'](this)['to']({
'alpha':0x1
},0x1f4)['onComplete'](function(){
curState()['curtainBg']['visible']=!0x1;

}['bind'](this))['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.tutorial-board')['requires']('game.entities.addon.group','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityTutorialBoard=EntityGroup['extend']({
'tutorId':0x0,'isActive':!0x1,'im_tapAndDrag':new ig['Image']('media/graphics/tutorial/bg-tap\x20and\x20drag.png'),'im_begin':new ig['Image']('media/graphics/tutorial/bg-begin-panel.png'),'im_beginBtn':new ig['Image']('media/graphics/tutorial/btn-begin.png'),'init':function(_0x56a1e9,_0xf38bc6,_0x294bb3){
this['parent'](_0x56a1e9,_0xf38bc6,_0x294bb3);

},'startTutor':function(){
this['isActive']=curState()['basket']['inputEnabled']=!0x0;
this['createBase']();
this['setTutor']();

},'add':function(_0x267cd0){
this['parent'](_0x267cd0);
_0x267cd0['isResponsive']=this['isResponsive'];

},'createBase':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0);
this['bg']['sprite']=this['im_tapAndDrag'];
this['bg']['setShape']=function(_0x5ecd0f,_0x20af7f){
this['width']=_0x5ecd0f;
this['height']=_0x20af7f;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;
this['fillColor']='#2c935b';

}['bind'](this['bg']);
this['bg']['drawShape']=function(){
var _0x32f946=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
this['sprite']['draw'](_0x32f946['x'],_0x32f946['y']);

};
this['bg']['anchor']['setTo'](0.5,0x0);
this['add'](this['bg']);
this['showText']=ig['game']['addText'](0x0,0x0,'',0x1e,fonts['font4']);
this['showText']['anchor']['setTo'](0.5,0x0);
this['showText']['isResponsive']=this['bg']['isResponsive'];
this['showText']['fill']='#000000';
this['bg']['addChild'](this['showText']);
this['hand']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/game/hand');
this['add'](this['hand']);

},'setTutor':function(){
if(this['isActive'])if(0x0==this['tutorId']){
var _0x3ffb5c=curState()['basket'];
this['showText']['fill']='#000000';
this['showText']['setText'](_STRINGS['Game']['tutor1']);
this['showText']['anchor']['setTo'](0.5,-0.5);
this['sprite']=this['im_tapAndDrag'];
this['bg']['setShape'](this['bg']['sprite']['width'],this['bg']['sprite']['height']);
this['bg']['x']=ig['system']['width']/0x2;
this['bg']['y']=_0x3ffb5c['y']-_0x3ffb5c['size']['y']-this['bg']['height']-0x14;
this['hand']['x']=_0x3ffb5c['x'];
this['hand']['y']=_0x3ffb5c['y']-0.6*_0x3ffb5c['size']['y'];
this['hand']['playAnim']('click');

}else if(0x1==this['tutorId']){
var _0x3ffb5c=curState()['targetBox'],_0x495221=curState()['headerBg'];
this['bg']['sprite']=this['im_begin'];
this['bg']['setShape'](this['bg']['sprite']['width']+0x78,this['bg']['sprite']['height']+0x32);
this['bg']['drawShape']=function(){
var _0x565c61=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']),_0x50a58b=ig['system']['context'];
_0x50a58b['save']();
_0x50a58b['drawImage'](this['sprite']['data'],_0x565c61['x'],_0x565c61['y'],this['width'],this['height']);
_0x50a58b['restore']();

};
this['showText']['wordWrapWidth']=0.8*this['bg']['width'];
this['bg']['x']=_0x3ffb5c['pos']['x']+0.25*_0x3ffb5c['size']['x'];
this['bg']['y']=_0x495221['height']+0xa;
this['hand']['x']=_0x3ffb5c['pos']['x']+0.8*_0x3ffb5c['size']['x'];
this['hand']['y']=_0x3ffb5c['pos']['y']+0.55*_0x3ffb5c['size']['y'];
ig['system']['width']<ig['system']['height']&&(this['hand']['x']=_0x3ffb5c['pos']['x']+0x14,this['hand']['y']-=0x14);

}
},'endTutor':function(){
this['bg']['ghostMode']();
this['hand']['ghostMode']();
this['tutorId']++;
0x1==this['tutorId']?(this['tutorId']=-0x1,this['bg']['revive'](),curState()['timeEvent']['add'](0x2,function(){
this['bg']['ghostMode']();
this['tutorId']=0x1;
this['showText']['kill']();
this['showText']=ig['game']['addText'](0.1,this['showText']['y']+0xf,_STRINGS['Game']['instruction'],this['showText']['fontSize'],fonts['font4'],{

},EntityAdvancedCustomText);
this['showText']['anchor']['setTo'](0.5,0x0);
this['showText']['align']='center';
this['showText']['wordWrap']=!0x0;
this['showText']['wordWrapWidth']=0.8*this['bg']['width'];
this['showText']['lineSpacing']=0x3;
this['showText']['isResponsive']=!0x1;
this['bg']['addChild'](this['showText']);
this['showText']['updateText']();
this['startBtn']=ig['game']['spawnEntity'](EntityConfirmButton,0x0,this['showText']['y']+this['showText']['height'],{
'sprite':this['im_beginBtn'],'isResponsive':this['bg']['isResponsive']
});
this['startBtn']['setShape'](0.8*this['bg']['width'],this['startBtn']['height']);
this['startBtn']['anchor']['setTo'](0.3,0x0);
this['startBtn']['onClick']['add'](function(){
this['endTutor']();

},this);
this['startBtn']['scale']['setTo'](1.25);
this['bg']['addChild'](this['startBtn']);
this['bg']['height']=this['startBtn']['y']+0.5*this['startBtn']['height']-this['showText']['y']+0x2*this['showText']['y'];
curState()['timeEvent']['add'](0.1,function(){
this['bg']['revive']();
this['hand']['revive']();

},this);
this['hand']['stopAnim']('click');
this['hand']['frameName']='ingame/game/hand';
new Tweener(this['hand']['scale'])['to']({
'x':0.6,'y':0.6
},0.3)['yoyo'](!0x0)['repeat'](-0x1)['start']();

},this)):0x2==this['tutorId']&&(ig['game']['sessionData']['firstTime']=!0x1,ig['game']['save']('firstTime',ig['game']['sessionData']['firstTime']),this['isActive']=!0x1,curState()['startGame'](),this['kill']());

},'update':function(){
this['parent']();
this['setTutor']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.target-box')['requires']('game.entities.addon.group')['defines'](function(){
EntityTargetBox=EntityGroup['extend']({
'init':function(_0x24e91b,_0x2c5022,_0x457700){
this['parent'](_0x24e91b,_0x2c5022,_0x457700);
this['create']();

},'add':function(_0x353aab){
this['parent'](_0x353aab);
_0x353aab['isResponsive']=this['isResponsive'];

},'create':function(){
this['createBg']();
this['targets']=[];
for(var _0x7d2c12=0x0;
_0x7d2c12<curState()['targets']['length'];
_0x7d2c12++){
var _0x2630bf=curState()['targets'][_0x7d2c12],_0x4fb7d5=ig['game']['spawnEntity'](EntityManualDrawEntity,0x19,0x0,{
'idx':_0x2630bf
});
_0x4fb7d5['anchor']['setTo'](0x0,0.5);
_0x4fb7d5['setShape']=function(){
this['spriteData']=ig['CallAsset']['searchSpriteData']('ingame','ingame/game/gifts/icon_'+_0x2630bf);
this['img']=ig['Image']['cache'][imgCache['ingame']['path']['img']];
this['width']=this['spriteData']['frame']['w'];
this['height']=this['spriteData']['frame']['h'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

};
_0x4fb7d5['setShape']();
_0x4fb7d5['drawShape']=function(){
var _0x308bc0=this['spriteData']['frame']['w'],_0x52f112=this['spriteData']['frame']['h'],_0x433164=ig['game']['geom']['circle'](_0x308bc0/0x2,_0x308bc0/0x2,this['width']+0x5);
ig['game']['geomDebug']['circle'](_0x433164,'transparent',0x1,{
'fill':'white','lineWidth':0x2
});
_0x433164=ig['system']['context'];
_0x433164['save']();
_0x433164['translate'](0.125*_0x308bc0,0.125*_0x52f112);
_0x433164['scale'](0.75,0.75);
this['img']['draw'](0x0,0x0,this['spriteData']['frame']['x'],this['spriteData']['frame']['y'],_0x308bc0,_0x308bc0);
_0x433164['restore']();

}['bind'](_0x4fb7d5);
this['add'](_0x4fb7d5);
_0x4fb7d5['scale']['setTo'](this['bg']['height']/_0x4fb7d5['height']);
if(0x0<_0x7d2c12){
var _0x2a0430=this['targets'][_0x7d2c12-0x1];
_0x4fb7d5['x']=_0x2a0430['x']+_0x2a0430['width']*_0x2a0430['scale']['x']+0x19;

}this['targets']['push'](_0x4fb7d5);
_0x2a0430=ig['game']['spawnEntity'](EntityManualDrawEntity,_0x4fb7d5['x']+_0x4fb7d5['width']*_0x4fb7d5['scale']['x'],_0x4fb7d5['y']+0.7*_0x4fb7d5['height']*_0x4fb7d5['scale']['y']+0x5,{
'fillColor':'#2c935b'
});
_0x2a0430['anchor']['setTo'](0.5,0x1);
_0x2a0430['setShape']=function(_0x51af1a,_0xa7262c){
this['width']=_0x51af1a;
this['height']=_0xa7262c;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['img']=ig['loader']['resources'][0x7];

}['bind'](_0x2a0430);
_0x2a0430['setShape'](0x25,0x25);
_0x2a0430['drawShape']=function(){
this['img']['draw']((this['width']-this['img']['width'])/0x2-0x5,0x0);

}['bind'](_0x2a0430);
_0x2a0430['y']-=_0x2a0430['height']/0x2;
_0x2a0430['setScale'](0x1);
this['add'](_0x2a0430);
var _0x57f5e6=ig['game']['addText'](-0x4,0x1,'0',0x1b,fonts['font4']);
_0x57f5e6['anchor']['setTo'](0.5,0x1);
_0x57f5e6['align']='center';
_0x57f5e6['fill']='black';
_0x57f5e6['isResponsive']=_0x2a0430['isResponsive'];
_0x57f5e6['width']=0x32;
_0x2a0430['addChild'](_0x57f5e6);
_0x4fb7d5['showGot']=_0x57f5e6;
_0x4fb7d5['catched']=0x0;

}_0x7d2c12=this['targets'][0x0];
this['bg']['width']=_0x4fb7d5['x']+_0x4fb7d5['width']*_0x4fb7d5['scale']['x']-_0x7d2c12['x']+0x2*_0x7d2c12['x'];

},'createBg':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0xa,0x0,{
'fillColor':curState()['scoreBg']['fillColor']
});
this['bg']['setShape']=function(){
var _0x48cb3e=curState()['scoreBg'];
this['width']=ig['loader']['resources'][0x6]['width'];
this['height']=1.25*_0x48cb3e['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=_0x48cb3e['radius'];
this['tipRad']=_0x48cb3e['tipRad'];
this['strokeSettings']=null;

}['bind'](this['bg']);
this['bg']['setShape']();
this['bg']['drawShape']=function(){

}['bind'](this['bg']);
this['bg']['anchor']['setTo'](0x0,0.5);
this['add'](this['bg']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.ask-tutor')['requires']('game.entities.addon.group','impact.image','impact.game','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityAskTutor=EntityGroup['extend']({
'bgSprite':new ig['Image']('media/graphics/tutorial/bg-learn\x20to\x20play.png'),'init':function(_0x5670bb,_0x2d977f,_0x38238c){
this['parent'](_0x5670bb,_0x2d977f,_0x38238c);
this['create']();

},'add':function(_0x2f179f){
this['parent'](_0x2f179f);
_0x2f179f['isResponsive']=this['isResponsive'];

},'create':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':'white'
});
this['bg']['img']=ig['game']['spawnEntity'](EntitySprite,0x0,0x0);
this['bg']['anchor']['setTo'](0.5,0.1);
this['bg']['setShape']=function(_0x35ea94,_0x528271){
this['width']=_0x35ea94;
this['height']=_0x528271;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;
this['strokeSettings']={
'lineWidth':0x5,'fill':'#2c935b'
};

}['bind'](this['bg']);
this['bg']['sprite']=this['bgSprite'];
this['bg']['drawShape']=function(){
var _0x486515=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
this['sprite']['draw'](_0x486515['x'],_0x486515['y']);

}['bind'](this['bg']);
this['add'](this['bg']);
this['bg']['setShape'](this['bg']['sprite']['width'],this['bg']['sprite']['height']);
this['bgSprite']['pos']=this['bg']['pos'];
this['textDesc']=ig['game']['addText'](0x0,0xa,_STRINGS['Game']['starttutor'],0x19,fonts['font1']);
this['textDesc']['anchor']['setTo'](0.5,0x0);
this['textDesc']['fill']='black';
this['add'](this['textDesc']);
this['textDesc']['updateText']();
this['yesBtn']=ig['game']['spawnEntity'](EntityConfirmButton,0x0,this['textDesc']['y']+this['textDesc']['height']+0x14,{
'sprite':ig['loader']['resources'][0x2]
});
this['yesBtn']['onClick']['add'](function(){
curState()['gTutor']['startTutor']();
this['kill']();

},this);
this['yesBtn']['y']+=0.5*this['yesBtn']['size']['y'];
this['yesBtn']['x']-=0.5*this['yesBtn']['size']['x'];
this['add'](this['yesBtn']);
this['noBtn']=ig['game']['spawnEntity'](EntityConfirmButton,0x0,this['yesBtn']['y'],{
'sprite':ig['loader']['resources'][0x3]
});
this['noBtn']['onClick']['add'](function(){
curState()['gTutor']['kill']();
curState()['startGame']();
ig['game']['sessionData']['firstTime']=!0x1;
ig['game']['save']('firstTime',ig['game']['sessionData']['firstTime']);
this['kill']();

},this);
this['add'](this['noBtn']);
this['noBtn']['x']+=this['noBtn']['width']/0x2+0xa;
this['bg']['height']=this['noBtn']['y']+0.5*this['noBtn']['size']['y']+0x2*this['textDesc']['y'];
this['y']-=this['bg']['height']/0x2;

}
});
EntityConfirmButton=EntityManualDrawEntity['extend']({
'isClicked':!0x1,'onGoing':!0x1,'showText':'','fillColor':'black','sprite':null,'init':function(_0x3b67b7,_0x2ac625,_0x2688bf){
this['parent'](_0x3b67b7,_0x2ac625,_0x2688bf);
this['anchor']['setTo'](0.5);
this['inputEnabled']=!0x0;
this['text']=ig['game']['addText'](0x0,0x0,this['showText'],0x19,fonts['font1'],{
'fill':'white'
});
this['text']['anchor']['setTo'](0.5);
this['text']['isResponsive']=this['isResponsive'];
this['addChild'](this['text']);
this['text']['updateText']();
this['setShape'](this['sprite']['width'],this['sprite']['height']);
this['sprite']=_0x2688bf['sprite'];

},'tweenClick':function(){
csound['sfxPlay']('click');
var _0x19b185=0.9*this['scale']['x'],_0x24c672=0.9*this['scale']['y'];
new ig['TweenDef'](this['scale'])['to']({
'x':_0x19b185,'y':_0x24c672
},0x41)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['repeat'](0x1)['yoyo'](!0x0)['onComplete'](function(){
curState()['timeEvent']['add'](0.1,function(){
this['onGoing']=!0x1;
this['onClick']['dispatch']();
this['released']();

},this);

}['bind'](this))['start']();

},'clicked':function(){
if((!ig['game']['transition']||!ig['game']['transition']['isClosed'])&&!this['isClicked']&&!this['onGoing'])this['onGoing']=this['isClicked']=!0x0,this['tweenClick']();

},'released':function(){
this['isClicked']&&!this['onGoing']&&(this['isClicked']=!0x1,this['onRelease']['dispatch']());

},'setShape':function(_0x3d96fc,_0x1b16f4){
this['width']=_0x3d96fc;
this['height']=_0x1b16f4;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;

},'drawShape':function(){
var _0x37fc45=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
this['sprite']['draw'](_0x37fc45['x'],_0x37fc45['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.pop-effect')['requires']('game.entities.addon.group','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityPopEffect=EntityGroup['extend']({
'gift':null,'init':function(_0x402e26,_0x1c3d37,_0x5966b5){
this['parent'](_0x402e26,_0x1c3d37,_0x5966b5);
this['colors']=['#45ba9d','#e0240d','#b0cf02','#76912a','#e0240d'];

},'add':function(_0x324239){
this['parent'](_0x324239);
_0x324239['isResponsive']=this['isResponsive'];

},'create':function(_0x4d22b7){
var _0x5ee05f=1.5*this['gift']['width'];
this['baseCircle']=ig['game']['spawnEntity'](EntityClickEffect,0x0,0x0,{
'width':_0x5ee05f,'height':_0x5ee05f
});
this['baseCircle']['setShape']();
this['add'](this['baseCircle']);
this['baseCircle']['activate'](_0x4d22b7);
this['effects']=[];
for(var _0x5f6857=0x0,_0x5ee05f=0x2d,_0x23ed80=0x0;
0x8>_0x23ed80;
_0x23ed80++){
var _0x4b0a37=1.6*(_0x4d22b7/0x3e8),_0x4b0a37=ig['game']['rnd']['realInRange'](_0x4b0a37,_0x4b0a37+0.2),_0x5f6857=ig['game']['rnd']['realInRange'](_0x5f6857,_0x5ee05f),_0x5cea20=ig['game']['rnd']['pick'](this['colors']),_0x4b0a37=ig['game']['spawnEntity'](EntityConfettiCircle,0x0,0x0,{
'toAngle':_0x5f6857,'curTimer':_0x4b0a37,'isMoving':!0x0,'fillColor':_0x5cea20
});
_0x4b0a37['anchor']['setTo'](0.5);
this['add'](_0x4b0a37);
_0x5f6857=_0x5ee05f;
_0x5ee05f+=0x2d;
this['effects']['push'](_0x4b0a37);

}
}
});
EntityConfettiCircle=EntityManualDrawEntity['extend']({
'isMoving':!0x1,'curTimer':0x0,'toAngle':0x0,'speed':0x5,'fillColor':'black','init':function(_0x404b30,_0x5bf74d,_0x1437a3){
this['parent'](_0x404b30,_0x5bf74d,_0x1437a3);
this['setShape'](0xa);

},'setShape':function(_0x2d3c75){
this['height']=this['width']=_0x2d3c75;
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'update':function(){
this['parent']();
if(this['isMoving']&&0x0<this['curTimer']){
this['curTimer']-=ig['system']['tick'];
var _0x59787f=ig['game']['math']['degToRad'](this['toAngle']),_0xc6c1f1=this['x']+Math['cos'](_0x59787f)*this['speed'],_0x59787f=this['y']+Math['sin'](_0x59787f)*this['speed'];
this['x']=_0xc6c1f1;
this['y']=_0x59787f;
0x0>=this['curTimer']&&(this['isMoving']=!0x1,this['kill']());

}
},'drawShape':function(){
var _0x34fc04=ig['game']['geom']['circle'](this['width']/0x2,this['height']/0x2,this['width']);
ig['game']['geomDebug']['circle'](_0x34fc04,this['fillColor'],ig['system']['context']['globalAlpha']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.gameplay-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.basket','game.entities.objects.bubble','game.entities.objects.pause-screen','game.entities.objects.end-screen','game.entities.objects.tutorial-board','game.entities.objects.target-box','game.entities.objects.ask-tutor','game.entities.objects.pop-effect')['defines'](function(){
EntityGameplayCtrl=EntityPageController['extend']({
'targets':[],'init':function(_0x1226ed,_0x451d4e,_0x26b02a){
this['parent'](_0x1226ed,_0x451d4e,_0x26b02a);
ig['global']['wm']||this['create']();

},'create':function(){
ig['soundHandler']['bgmPlayer']['bgmPlaying']||(this['bgmVolume']=ig['soundHandler']['bgmPlayer']['_volume'],this['bgmVolume']<ig['game']['sessionData']['music']&&new ig['TweenDef'](this)['to']({
'bgmVolume':ig['game']['sessionData']['music']
},0x3e8)['onUpdate'](function(){
ig['soundHandler']['bgmPlayer']['volume'](this['bgmVolume']);

}['bind'](this))['start'](),ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']));
this['bubbles']=[];
this['minBubbleType']=0x1;
for(this['maxBubbleType']=0x6;
0x5>this['targets']['length'];
){
var _0x488765=ig['game']['rnd']['integerInRange'](this['minBubbleType'],this['maxBubbleType']);
0x0>this['targets']['indexOf'](_0x488765)&&this['targets']['push'](_0x488765);

}this['gameOver']=this['gamePaused']=this['gameStart']=!0x1;
this['curTime']=0x0;
this['timeLimit']=ig['GameData']['gameTimeLimit'];
this['curBubbleCD']=this['lastArea']=0x0;
this['createBubbleTime']=0.3;
this['countBubble']=this['wrongGift']=this['correctGift']=this['score']=0x0;
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'width':this['gw'],'height':this['gh'],'size':{
'x':this['gw'],'y':this['gh']
},'fillColor':'#f8fbf9'
});
this['bg']['isResponsive']=!0x1;
this['bg']['drawShape']=function(){
var _0x2377d6=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['game']['geomDebug']['rect'](_0x2377d6,this['fillColor'],this['alpha']);

}['bind'](this['bg']);
this['gBG']['add'](this['bg']);
this['bgImage']=ig['CallAsset']['addImage'](this['centerX'],this['centerY'],'bg-en');
this['bgImage']['anchor']['setTo'](0.5);
ig['ua']['mobile']&&this['bgImage']['scale']['setTo'](1.5);
this['gCont']['add'](this['bgImage']);
this['gInGame']=ig['game']['addGroup']();
this['gUI']=ig['game']['addGroup']();
this['gBubbles']=ig['game']['addGroup']();
this['gInGame']['add'](this['gBubbles']);
this['basket']=ig['CallAsset']['addFrame'](ig['system']['width']/0x2,0.98*ig['responsive']['height'],'ingame/game/basket',{

},EntityBasket);
this['basket']['anchor']['setTo'](0.5,0.95);
this['gInGame']['add'](this['basket']);
this['headerBg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':'#2d2d2d','bgAlpha':0.8
});
this['headerBg']['setShape']=function(){
this['width']=ig['system']['width'];
this['height']=ig['loader']['resources'][0x4]['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0x14;
this['img']=ig['loader']['resources'][0x4];

}['bind'](this['headerBg']);
this['headerBg']['drawShape']=function(){
var _0xa93793=ig['system']['context'];
_0xa93793['save']();
_0xa93793['drawImage'](ig['loader']['resources'][0x4]['data'],0x0,0x0,ig['system']['width'],ig['loader']['resources'][0x4]['height']);
_0xa93793['restore']();

};
this['headerBg']['setShape']();
this['headerBg']['isResponsive']=!0x1;
this['gUI']['add'](this['headerBg']);
this['gHeader']=ig['game']['addGroup'](this['centerX'],0x0);
this['gHeader']['isResponsive']=!0x1;
this['gUI']['add'](this['gHeader']);
this['createTimer']();
this['createScore'](0x1e);
this['createIcons'](-0x32);
this['gCont']['add'](this['gInGame']);
this['gCont']['add'](this['gUI']);
this['createGreyBg']();
this['gAskTutor']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityAskTutor);
this['gFront']['add'](this['gAskTutor']);
this['gTutor']=ig['game']['addGroup'](0x0,0x0,{
'isResponsive':!0x1
},EntityTutorialBoard);
this['gFront']['add'](this['gTutor']);
this['gPause']=ig['game']['addGroup'](this['centerX'],this['centerY'],{
'pauseMode':!0x0
},EntityPauseScreen);
this['gFront']['add'](this['gPause']);
this['gResult']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityEndScreen);
this['gFront']['add'](this['gResult']);
this['pauseBtn']['onClick']['add'](this['gPause']['show'],this['gPause']);
ig['game']['sessionData']['firstTime']||this['gAskTutor']['kill']();

},'createTimer':function(){
var _0x16034a=ig['responsive']['toAnchor'](0x4b,0x0,'left-top');
this['timerBg']=ig['CallAsset']['addImage'](_0x16034a['x'],0x0,'timebg');
this['timerBg']['height']=0.5*this['headerBg']['height'];
this['timerBg']['anchor']['setTo'](0.5,0.75);
this['timerBg']['isResponsive']=!0x1;
this['gHeader']['add'](this['timerBg']);
this['timerIcon']=ig['CallAsset']['addFrameImage'](0.29*-this['timerBg']['width'],this['timerBg']['y'],'ingame/game/timer');
this['timerIcon']['anchor']['setTo'](0.5);
this['timerIcon']['isResponsive']=!0x1;
this['timerIcon']['setScale'](0.75,0.75);
this['timerBg']['addChild'](this['timerIcon']);
this['showTimer']=ig['game']['addText'](0.175*this['timerBg']['width'],this['timerIcon']['y']+0x3,this['timeLimit']-this['curTime']+'',this['timerIcon']['height']-0xa,fonts['font1'],{
'fill':'white'
});
this['showTimer']['anchor']['setTo'](0.5);
this['showTimer']['isResponsive']=!0x1;
this['timerBg']['addChild'](this['showTimer']);

},'createScore':function(_0x5dc36e){
this['scoreBg']=ig['CallAsset']['addImage'](this['timerBg']['x']+this['timerBg']['size']['x']+_0x5dc36e,this['timerBg']['y'],'score-bg');
this['scoreBg']['height']=0.5*this['headerBg']['height'];
this['scoreBg']['anchor']['setTo'](0.5,0.75);
this['scoreBg']['isResponsive']=!0x1;
this['gHeader']['add'](this['scoreBg']);
this['scoreIcon']=ig['CallAsset']['addFrameImage'](-0.26*this['scoreBg']['width'],this['headerBg']['y'],'ingame/game/star');
this['scoreIcon']['anchor']['setTo'](0.5);
this['scoreIcon']['setScale'](0.65);
this['scoreIcon']['isResponsive']=!0x1;
this['scoreBg']['addChild'](this['scoreIcon']);
this['showScore']=ig['game']['addText'](0x23,this['headerBg']['y']+0x3,this['score']+'',0x30,fonts['font1']);
this['showScore']['fill']='white';
this['showScore']['width']=0x96;
this['showScore']['height']=this['headerBg']['height']/0x2;
this['showScore']['anchor']['setTo'](0.5);
this['showScore']['isResponsive']=!0x1;
this['showScore']['isScaled']=!0x1;
this['scoreBg']['addChild'](this['showScore']);

},'createIcons':function(_0x535b72){
this['targetBox']=ig['game']['addGroup'](this['scoreBg']['x']+this['scoreBg']['size']['x']+_0x535b72,0x0,{
'isResponsive':!0x1
},EntityTargetBox);
this['targetBox']['anchor']['setTo'](0x0,0.5);
this['gHeader']['add'](this['targetBox']);
this['pauseBtn']=ig['CallAsset']['addFrame'](0x0,this['headerBg']['y'],'ingame/ui/btn-paused',{

},EntityClickBtn);
this['pauseBtn']['isResponsive']=!0x1;
this['pauseBtn']['inputEnabled']=!0x1;
this['pauseBtn']['onStartClick']['add'](function(){
this['gamePaused']=this['curtainBg']['visible']=!0x0;

},this);
this['pauseBtn']['anchor']['setTo'](0x1,0.5);
this['pauseBtn']['setScale'](0.75);
this['gUI']['add'](this['pauseBtn']);

},'startGame':function(){
this['gameStart']=!0x0;
this['pauseBtn']['inputEnabled']=!0x0;
this['basket']['inputEnabled']=!0x0;

},'generateBubble':function(){
var _0x14d8e9=ig['system']['tick'];
this['curBubbleCD']<this['createBubbleTime']&&(this['curBubbleCD']+=_0x14d8e9,this['curBubbleCD']>=this['createBubbleTime']&&(0x3<=this['bubbles']['length']?this['curBubbleCD']-=0x2*_0x14d8e9:(this['createBubble'](),this['curBubbleCD']=0x0,_0x14d8e9=0x1,0xa<=this['countBubble']&&(_0x14d8e9=0.5),this['createBubbleTime']=ig['game']['rnd']['realInRange'](_0x14d8e9,1.5))));

},'createBubble':function(){
this['countBubble']++;
var _0x5e142c=ig['game']['rnd']['integerInRange'](0x0,0x2);
if(0x1<this['countBubble'])for(;
_0x5e142c==this['lastArea'];
)_0x5e142c=ig['game']['rnd']['integerInRange'](0x0,0x2);
for(var _0x672ef9=ig['game']['rnd']['realInRange'](0x0,0x64),_0x18b331=0x32,_0x53368c=0x0,_0x5369da=0x0;
_0x5369da<this['bubbles']['length'];
_0x5369da++)this['bubbles'][_0x5369da]['isPositive']||_0x53368c++;
_0x53368c*=Math['abs'](ig['GameData']['wrongScore']);
if(0x5>=this['countBubble']||this['score']<=_0x53368c)_0x18b331=0x64;
if(_0x672ef9<=_0x18b331)_0x672ef9=!0x0,_0x18b331=ig['game']['rnd']['pick'](this['targets']);
else{
_0x672ef9=!0x1;
for(_0x18b331=null;
null==_0x18b331;
)_0x53368c=ig['game']['rnd']['integerInRange'](this['minBubbleType'],this['maxBubbleType']),0x0>this['targets']['indexOf'](_0x53368c)&&(_0x18b331=_0x53368c);

}_0x672ef9=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/game/gifts/gift\x200'+_0x18b331,{
'idx':_0x18b331,'isPositive':_0x672ef9
},EntityBubble);
_0x672ef9['anchor']['setTo'](0.5);
_0x672ef9['setScale'](0.5,0.5);
this['gBubbles']['add'](_0x672ef9);
this['lastArea']=_0x5e142c;
var _0x5e142c=ig['system']['width'],_0x18b331=0x0,_0x53368c=ig['system']['width'],_0x274658,_0x1c7c7d;
ig['system']['width']>ig['system']['height']&&(_0x5e142c=0.7*ig['system']['width'],_0x18b331=0.15*ig['system']['width'],_0x53368c=0.85*ig['system']['width']);
switch(this['lastArea']){
case 0x0:_0x274658=_0x18b331+0.6*_0x672ef9['size']['x'];
_0x1c7c7d=_0x18b331+_0x5e142c/0x3-0.5*_0x672ef9['size']['x'];
break;
case 0x1:_0x274658=_0x18b331+_0x5e142c/0x3+0.5*_0x672ef9['size']['x'];
_0x1c7c7d=_0x18b331+0x2*_0x5e142c/0x3-0.5*_0x672ef9['size']['x'];
break;
case 0x2:_0x274658=_0x18b331+_0x5e142c*(0x2/0x3)+0.5*_0x672ef9['size']['x'],_0x1c7c7d=_0x53368c-0.6*_0x672ef9['size']['x'];

}_0x672ef9['x']=ig['game']['rnd']['realInRange'](_0x274658,_0x1c7c7d);
_0x672ef9['y']=-_0x672ef9['size']['y']*_0x672ef9['anchor']['y'];
this['bubbles']['push'](_0x672ef9);

},'gameEnd':function(){
this['gameOver']=!0x0;
this['curtainBg']['visible']=!0x0;
this['bgmVolume']=ig['game']['sessionData']['music'];
new ig['TweenDef'](this)['to']({
'bgmVolume':0x0
},0x3e8)['onUpdate'](function(){
ig['soundHandler']['bgmPlayer']['volume'](this['bgmVolume']);

}['bind'](this))['start']();
this['timeEvent']['add'](0.1,function(){
0x0<this['bubbles']['length']&&csound['sfxPlay']('bubblepop');
for(var _0x5a19c8=0x0;
_0x5a19c8<this['bubbles']['length'];
_0x5a19c8++){
var _0x79f9a5=this['bubbles'][_0x5a19c8],_0x5922e8=ig['game']['addGroup'](_0x79f9a5['x'],_0x79f9a5['y'],{
'isResponsive':!0x1,'gift':_0x79f9a5
},EntityPopEffect);
_0x5922e8['create'](0x64);
_0x79f9a5['groupParent']['add'](_0x5922e8);
new ig['TweenDef'](_0x79f9a5['scale'])['to']({
'x':0x0,'y':0x0
},0x64)['onComplete'](function(){
this['ghostMode']();

}['bind'](_0x79f9a5))['start']();

}this['timeEvent']['add'](0x1,this['callEndScreen'],this);

},this);

},'callEndScreen':function(){
ig['soundHandler']['bgmPlayer']['stop']();
csound['sfxPlay']('gameover');
new ig['TweenDef'](this['gCont'])['to']({
'alpha':0x0
},0x96)['onComplete'](function(){
this['gCont']['ghostMode']();

}['bind'](this))['start']();
this['gResult']['revive']();
this['gResult']['show']();

},'updateScoreText':function(){
var _0x3817fb=0.35*this['scoreBg']['width'];
this['showScore']['width']>_0x3817fb?(this['showScore']['isScaled']=!0x0,this['showScore']['scale']['setTo'](_0x3817fb/this['showScore']['width'])):this['showScore']['width']<=_0x3817fb&&0x1!=this['showScore']['scale']['x']&&this['showScore']['scale']['setTo'](0x1);

},'update':function(){
ig['QorryExt']['scaleBackgroundImage'](this['bgImage']);
this['parent']();
this['pauseBtn']['x']=ig['system']['width']-0.5*this['pauseBtn']['size']['x']-0xa;
this['pauseBtn']['y']=ig['system']['height']>=ig['system']['width']-0x1f4?this['headerBg']['height']+0.5*this['pauseBtn']['size']['y']+0xa:this['headerBg']['height']/0x2;
var _0x4cebf7=this['targetBox']['x']+this['targetBox']['bg']['width'],_0x12a892=ig['system']['width']-(this['headerBg']['height']-this['timerBg']['height']),_0x12a892=_0x4cebf7>_0x12a892?_0x12a892/_0x4cebf7:0x1;
this['gHeader']['x']=ig['system']['width']/0x2-0.5*_0x4cebf7*_0x12a892;
this['gHeader']['y']=this['headerBg']['height']/0x2;
this['gHeader']['scale']['setTo'](_0x12a892);
this['updateScoreText']();
!this['gameStart']&&!ig['game']['sessionData']['firstTime']&&!ig['game']['transition']['isRunning']&&!ig['game']['transition']['isClosed']?this['gAskTutor']['noBtn']['onClick']['dispatch']():this['gameStart']&&!this['gamePaused']&&!this['gameOver']&&(this['generateBubble'](),this['curTime']<this['timeLimit']&&(this['curTime']+=ig['system']['tick'],_0x4cebf7=Math['floor'](this['timeLimit']-this['curTime'])+0x1,this['curTime']>=this['timeLimit']&&(this['curTime']=this['timeLimit'],_0x4cebf7=0x0,this['gameEnd']()),this['showTimer']['setText'](_0x4cebf7)));

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.gameplay')['requires']('impact.image','game.entities.controllers.gameplay-ctrl')['defines'](function(){
LevelGameplay={
'entities':[{
'type':'EntityGameplayCtrl','x':0x398,'y':0xb8
}],'layer':[]
};
LevelGameplayResources=[];

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.qorry-ext')['requires']('game.entities.addon.group')['defines'](function(){
ig['QorryExt']={
'scaleBackgroundImage':function(_0x580edb){
var _0x147a7f=_0x580edb['sourceW']/_0x580edb['sourceH'],_0x146bf3=ig['responsive']['width'];
_0x146bf3/_0x147a7f<ig['responsive']['height']&&(_0x146bf3=ig['responsive']['height'],_0x146bf3*=_0x147a7f);
_0x580edb['scale']['setTo'](_0x146bf3/_0x580edb['sourceW']);

}
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.addon.state-addon','plugins.tweener','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.mainmenu','game.levels.gameplay','game.entities.objects.qorry-ext')['defines'](function(){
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
'name':'MJS-CatchTheShampoo','version':'1.0.2','frameworkVersion':'1.0.14','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['prepareGame']();
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'soundOn':!![],'musicOn':!![],'bestScore':0x0,'firstTime':!![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x45b60d=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x45b60d,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x45b60d);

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

}catch(_0x2d5fd5){
console['log'](_0x2d5fd5);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
this['director']=new ig['Director'](this,[LevelOpening,LevelMainmenu,LevelGameplay]);
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x58e588){
console['log'](_0x58e588);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);
if(!this['sessionData']['soundOn']){
ig['soundHandler']['sfxPlayer']['mute']();

}if(!this['sessionData']['musicOn']){
ig['soundHandler']['bgmPlayer']['mute']();

}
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

},'showOverlay':function(_0xf1871f){
for(i=0x0;
i<_0xf1871f['length'];
i++){
if($('#'+_0xf1871f[i]))$('#'+_0xf1871f[i])['show']();
if(document['getElementById'](_0xf1871f[i]))document['getElementById'](_0xf1871f[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x31e596){
for(i=0x0;
i<_0x31e596['length'];
i++){
if($('#'+_0x31e596[i]))$('#'+_0x31e596[i])['hide']();
if(document['getElementById'](_0x31e596[i]))document['getElementById'](_0x31e596[i])['style']['visibility']='hidden';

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
for(var _0x2691bf=0x0;
_0x2691bf<this['entities']['length'];
_0x2691bf++){
if(this['entities'][_0x2691bf]['ignorePause']){
this['entities'][_0x2691bf]['update']();

}
}
},'checkWhilePaused':function(){
var _0x2ef890={

};
for(var _0x3a7386=0x0;
_0x3a7386<this['entities']['length'];
_0x3a7386++){
var _0x3eee78=this['entities'][_0x3a7386];
if(_0x3eee78['ignorePause']){
if(_0x3eee78['type']==ig['Entity']['TYPE']['NONE']&&_0x3eee78['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3eee78['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x16eb32={

},_0x5c2882=Math['floor'](_0x3eee78['pos']['x']/this['cellSize']),_0x40c3b6=Math['floor'](_0x3eee78['pos']['y']/this['cellSize']),_0x302148=Math['floor']((_0x3eee78['pos']['x']+_0x3eee78['size']['x'])/this['cellSize'])+0x1,_0x5b034e=Math['floor']((_0x3eee78['pos']['y']+_0x3eee78['size']['y'])/this['cellSize'])+0x1;
for(var _0x135039=_0x5c2882;
_0x135039<_0x302148;
_0x135039++){
for(var _0x1a06b3=_0x40c3b6;
_0x1a06b3<_0x5b034e;
_0x1a06b3++){
if(!_0x2ef890[_0x135039]){
_0x2ef890[_0x135039]={

};
_0x2ef890[_0x135039][_0x1a06b3]=[_0x3eee78];

}else if(!_0x2ef890[_0x135039][_0x1a06b3]){
_0x2ef890[_0x135039][_0x1a06b3]=[_0x3eee78];

}else{
var _0x5ef1a3=_0x2ef890[_0x135039][_0x1a06b3];
for(var _0x310324=0x0;
_0x310324<_0x5ef1a3['length'];
_0x310324++){
if(_0x3eee78['touches'](_0x5ef1a3[_0x310324])&&!_0x16eb32[_0x5ef1a3[_0x310324]['id']]){
_0x16eb32[_0x5ef1a3[_0x310324]['id']]=!![];
ig['Entity']['checkPair'](_0x3eee78,_0x5ef1a3[_0x310324]);

}
}_0x5ef1a3['push'](_0x3eee78);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x4e9fe9,_0x310585,_0x4c2bfd){
var _0x392c95=_0x4e9fe9['canvas'];
_0x4e9fe9['clearRect'](0x0,0x0,_0x310585,_0x4c2bfd);
_0x392c95['style']['display']='none';
_0x392c95['offsetHeight'];
_0x392c95['style']['display']='inherit';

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
},'debugCL':function(_0x3c5ff5){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x3c5ff5);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x3c5ff5);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x3c5ff5);

}this['debugLine']++;

}console['log'](_0x3c5ff5);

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
}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x5ef703=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x5ef703,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x5ef703,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

