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
'title':'FALLING\x20GIFTS','pause':'Paused','setting':'Settings','starttutor':'Learn\x20how\x20to\x20play?','yes':'YES','no':'NO','on':'ON','off':'OFF','gameover':'Game\x20Over','score':'Score','highscore':'High\x20Score','tutorTitle':'HOW\x20TO\x20PLAY','tutor1':'Tap\x20and\x20drag\x20the\x20shopping\x20cart\x20sideways','instruction':[{
'text':'Catch\x20as\x20many','fill':'white'
},{
'text':'gifts\x20from\x20the\x20wish\x20list','fill':'#00FF00'
},{
'text':'as\x20you\x20can.\x20Don\x27t\x20catch','fill':'white'
},{
'text':'the\x20wrong\x20gifts','fill':'#FF0000'
},{
'text':',\x20or\x20your\x20score\x20will\x20be\x20deducted','fill':'white'
}],'endtutor':'BEGIN','begin':'Catch\x20the\x20Tiger!'
}
},fontReady=!0x1,fonts={
'font1':'chowfun_','font2':'chowfun_','font3':'asap','font4':'gothambold'
},_t=function(_0x88ce65){
for(var _0xbbbb53=_0x88ce65,_0x29e70e=0x1;
_0x29e70e<arguments['length'];
_0x29e70e++)for(var _0x3e2c73=!0x1;
!_0x3e2c73;
){
var _0x549d40=_0xbbbb53['replace']('%'+_0x29e70e,arguments[_0x29e70e]);
_0x549d40!=_0xbbbb53?_0xbbbb53=_0x549d40:_0x3e2c73=!0x0;

}return _0xbbbb53;

},curState=function(){
return ig['game']['controller'];

},csound={
'sfxPlay':function(_0xa3af94){
try{
return ig['soundHandler']['sfxPlayer']['play'](_0xa3af94);

}catch(_0x91fb86){

}
},'sfxStop':function(_0x28db24){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x28db24]['stop']();

},'sfxIsPlaying':function(_0x53da07){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x53da07]['playing']();

},'sfxVol':function(_0x3a5efe,_0x118e49){
ig['soundHandler']['sfxPlayer']['soundList'][_0x3a5efe]['volume'](_0x118e49);

}
},stringToFunction=function(_0x4046f7){
_0x4046f7=_0x4046f7['split']('.');
for(var _0x326691=window||this,_0x236895=0x0,_0x40afdb=_0x4046f7['length'];
_0x236895<_0x40afdb;
_0x236895++)_0x326691=_0x326691[_0x4046f7[_0x236895]];
if('function'!==typeof _0x326691)throw Error('function\x20not\x20found');
return _0x326691;

},jsonCache={

},imgCache={

},imageCache={

},passSplash=!0x1,LZString=function(){
function _0xc40ec0(_0x2eeb17,_0x25d0fd){
if(!_0x4251db[_0x2eeb17]){
_0x4251db[_0x2eeb17]={

};
for(var _0x1caa6e=0x0;
_0x1caa6e<_0x2eeb17['length'];
_0x1caa6e++)_0x4251db[_0x2eeb17][_0x2eeb17['charAt'](_0x1caa6e)]=_0x1caa6e;

}return _0x4251db[_0x2eeb17][_0x25d0fd];

}var _0x324506=String['fromCharCode'],_0x4251db={

},_0x30b51b={
'compressToBase64':function(_0x29abe8){
if(null==_0x29abe8)return'';
_0x29abe8=_0x30b51b['_compress'](_0x29abe8,0x6,function(_0x35d2a8){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='['charAt'](_0x35d2a8);

});
switch(_0x29abe8['length']%0x4){
default:case 0x0:return _0x29abe8;
case 0x1:return _0x29abe8+'===';
case 0x2:return _0x29abe8+'==';
case 0x3:return _0x29abe8+'=';

}
},'decompressFromBase64':function(_0x3eca70){
return null==_0x3eca70?'':''==_0x3eca70?null:_0x30b51b['_decompress'](_0x3eca70['length'],0x20,function(_0x348700){
return _0xc40ec0('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=',_0x3eca70['charAt'](_0x348700));

});

},'compressToUTF16':function(_0x5e2680){
return null==_0x5e2680?'':_0x30b51b['_compress'](_0x5e2680,0xf,function(_0xb1aa64){
return _0x324506(_0xb1aa64+0x20);

})+'\x20';

},'decompressFromUTF16':function(_0x160f0f){
return null==_0x160f0f?'':''==_0x160f0f?null:_0x30b51b['_decompress'](_0x160f0f['length'],0x4000,function(_0x385aaa){
return _0x160f0f['charCodeAt'](_0x385aaa)-0x20;

});

},'compressToUint8Array':function(_0xc32f40){
_0xc32f40=_0x30b51b['compress'](_0xc32f40);
for(var _0x223b64=new Uint8Array(0x2*_0xc32f40['length']),_0x238e03=0x0,_0xbab81a=_0xc32f40['length'];
_0xbab81a>_0x238e03;
_0x238e03++){
var _0x3feb65=_0xc32f40['charCodeAt'](_0x238e03);
_0x223b64[0x2*_0x238e03]=_0x3feb65>>>0x8;
_0x223b64[0x2*_0x238e03+0x1]=_0x3feb65%0x100;

}return _0x223b64;

},'decompressFromUint8Array':function(_0x3dba1c){
if(null===_0x3dba1c||void 0x0===_0x3dba1c)return _0x30b51b['decompress'](_0x3dba1c);
for(var _0x19eb48=Array(_0x3dba1c['length']/0x2),_0x4f875a=0x0,_0x521322=_0x19eb48['length'];
_0x521322>_0x4f875a;
_0x4f875a++)_0x19eb48[_0x4f875a]=0x100*_0x3dba1c[0x2*_0x4f875a]+_0x3dba1c[0x2*_0x4f875a+0x1];
var _0x117544=[];
return _0x19eb48['forEach'](function(_0x539873){
_0x117544['push'](_0x324506(_0x539873));

}),_0x30b51b['decompress'](_0x117544['join'](''));

},'compressToEncodedURIComponent':function(_0x4879d3){
return null==_0x4879d3?'':_0x30b51b['_compress'](_0x4879d3,0x6,function(_0x130b73){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$'['charAt'](_0x130b73);

});

},'decompressFromEncodedURIComponent':function(_0x20b530){
return null==_0x20b530?'':''==_0x20b530?null:(_0x20b530=_0x20b530['replace'](/ /g,'+'),_0x30b51b['_decompress'](_0x20b530['length'],0x20,function(_0x34952b){
return _0xc40ec0('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$',_0x20b530['charAt'](_0x34952b));

}));

},'compress':function(_0x3b646d){
return _0x30b51b['_compress'](_0x3b646d,0x10,function(_0x4ee6a0){
return _0x324506(_0x4ee6a0);

});

},'_compress':function(_0x5ce6dd,_0xbee024,_0x37a9ec){
if(null==_0x5ce6dd)return'';
var _0x129e15,_0xf34dd6,_0x447f96,_0x3ff85c={

},_0x4a719e={

},_0x45aa95='',_0x3e30de='',_0x2965ef='',_0x7d71f0=0x2,_0x65c36=0x3,_0x2a842c=0x2,_0x3e80f2=[],_0x52faba=0x0,_0x4d6046=0x0;
for(_0x447f96=0x0;
_0x447f96<_0x5ce6dd['length'];
_0x447f96+=0x1)if(_0x45aa95=_0x5ce6dd['charAt'](_0x447f96),Object['prototype']['hasOwnProperty']['call'](_0x3ff85c,_0x45aa95)||(_0x3ff85c[_0x45aa95]=_0x65c36++,_0x4a719e[_0x45aa95]=!0x0),_0x3e30de=_0x2965ef+_0x45aa95,Object['prototype']['hasOwnProperty']['call'](_0x3ff85c,_0x3e30de))_0x2965ef=_0x3e30de;
else{
if(Object['prototype']['hasOwnProperty']['call'](_0x4a719e,_0x2965ef)){
if(0x100>_0x2965ef['charCodeAt'](0x0)){
for(_0x129e15=0x0;
_0x2a842c>_0x129e15;
_0x129e15++)_0x52faba<<=0x1,_0x4d6046==_0xbee024-0x1?(_0x4d6046=0x0,_0x3e80f2['push'](_0x37a9ec(_0x52faba)),_0x52faba=0x0):_0x4d6046++;
_0xf34dd6=_0x2965ef['charCodeAt'](0x0);
for(_0x129e15=0x0;
0x8>_0x129e15;
_0x129e15++)_0x52faba=_0x52faba<<0x1|0x1&_0xf34dd6,_0x4d6046==_0xbee024-0x1?(_0x4d6046=0x0,_0x3e80f2['push'](_0x37a9ec(_0x52faba)),_0x52faba=0x0):_0x4d6046++,_0xf34dd6>>=0x1;

}else{
_0xf34dd6=0x1;
for(_0x129e15=0x0;
_0x2a842c>_0x129e15;
_0x129e15++)_0x52faba=_0x52faba<<0x1|_0xf34dd6,_0x4d6046==_0xbee024-0x1?(_0x4d6046=0x0,_0x3e80f2['push'](_0x37a9ec(_0x52faba)),_0x52faba=0x0):_0x4d6046++,_0xf34dd6=0x0;
_0xf34dd6=_0x2965ef['charCodeAt'](0x0);
for(_0x129e15=0x0;
0x10>_0x129e15;
_0x129e15++)_0x52faba=_0x52faba<<0x1|0x1&_0xf34dd6,_0x4d6046==_0xbee024-0x1?(_0x4d6046=0x0,_0x3e80f2['push'](_0x37a9ec(_0x52faba)),_0x52faba=0x0):_0x4d6046++,_0xf34dd6>>=0x1;

}_0x7d71f0--;
0x0==_0x7d71f0&&(_0x7d71f0=Math['pow'](0x2,_0x2a842c),_0x2a842c++);
delete _0x4a719e[_0x2965ef];

}else{
_0xf34dd6=_0x3ff85c[_0x2965ef];
for(_0x129e15=0x0;
_0x2a842c>_0x129e15;
_0x129e15++)_0x52faba=_0x52faba<<0x1|0x1&_0xf34dd6,_0x4d6046==_0xbee024-0x1?(_0x4d6046=0x0,_0x3e80f2['push'](_0x37a9ec(_0x52faba)),_0x52faba=0x0):_0x4d6046++,_0xf34dd6>>=0x1;

}_0x7d71f0--;
0x0==_0x7d71f0&&(_0x7d71f0=Math['pow'](0x2,_0x2a842c),_0x2a842c++);
_0x3ff85c[_0x3e30de]=_0x65c36++;
_0x2965ef=String(_0x45aa95);

}if(''!==_0x2965ef){
if(Object['prototype']['hasOwnProperty']['call'](_0x4a719e,_0x2965ef)){
if(0x100>_0x2965ef['charCodeAt'](0x0)){
for(_0x129e15=0x0;
_0x2a842c>_0x129e15;
_0x129e15++)_0x52faba<<=0x1,_0x4d6046==_0xbee024-0x1?(_0x4d6046=0x0,_0x3e80f2['push'](_0x37a9ec(_0x52faba)),_0x52faba=0x0):_0x4d6046++;
_0xf34dd6=_0x2965ef['charCodeAt'](0x0);
for(_0x129e15=0x0;
0x8>_0x129e15;
_0x129e15++)_0x52faba=_0x52faba<<0x1|0x1&_0xf34dd6,_0x4d6046==_0xbee024-0x1?(_0x4d6046=0x0,_0x3e80f2['push'](_0x37a9ec(_0x52faba)),_0x52faba=0x0):_0x4d6046++,_0xf34dd6>>=0x1;

}else{
_0xf34dd6=0x1;
for(_0x129e15=0x0;
_0x2a842c>_0x129e15;
_0x129e15++)_0x52faba=_0x52faba<<0x1|_0xf34dd6,_0x4d6046==_0xbee024-0x1?(_0x4d6046=0x0,_0x3e80f2['push'](_0x37a9ec(_0x52faba)),_0x52faba=0x0):_0x4d6046++,_0xf34dd6=0x0;
_0xf34dd6=_0x2965ef['charCodeAt'](0x0);
for(_0x129e15=0x0;
0x10>_0x129e15;
_0x129e15++)_0x52faba=_0x52faba<<0x1|0x1&_0xf34dd6,_0x4d6046==_0xbee024-0x1?(_0x4d6046=0x0,_0x3e80f2['push'](_0x37a9ec(_0x52faba)),_0x52faba=0x0):_0x4d6046++,_0xf34dd6>>=0x1;

}_0x7d71f0--;
0x0==_0x7d71f0&&(_0x7d71f0=Math['pow'](0x2,_0x2a842c),_0x2a842c++);
delete _0x4a719e[_0x2965ef];

}else{
_0xf34dd6=_0x3ff85c[_0x2965ef];
for(_0x129e15=0x0;
_0x2a842c>_0x129e15;
_0x129e15++)_0x52faba=_0x52faba<<0x1|0x1&_0xf34dd6,_0x4d6046==_0xbee024-0x1?(_0x4d6046=0x0,_0x3e80f2['push'](_0x37a9ec(_0x52faba)),_0x52faba=0x0):_0x4d6046++,_0xf34dd6>>=0x1;

}_0x7d71f0--;
0x0==_0x7d71f0&&(Math['pow'](0x2,_0x2a842c),_0x2a842c++);

}_0xf34dd6=0x2;
for(_0x129e15=0x0;
_0x2a842c>_0x129e15;
_0x129e15++)_0x52faba=_0x52faba<<0x1|0x1&_0xf34dd6,_0x4d6046==_0xbee024-0x1?(_0x4d6046=0x0,_0x3e80f2['push'](_0x37a9ec(_0x52faba)),_0x52faba=0x0):_0x4d6046++,_0xf34dd6>>=0x1;
for(;
){
if(_0x52faba<<=0x1,_0x4d6046==_0xbee024-0x1){
_0x3e80f2['push'](_0x37a9ec(_0x52faba));
break;

}_0x4d6046++;

}return _0x3e80f2['join']('');

},'decompress':function(_0x3be42c){
return null==_0x3be42c?'':''==_0x3be42c?null:_0x30b51b['_decompress'](_0x3be42c['length'],0x8000,function(_0x1994e3){
return _0x3be42c['charCodeAt'](_0x1994e3);

});

},'_decompress':function(_0x827e9c,_0x2e8ea5,_0x58ce92){
var _0x13474f,_0x562918,_0x120bc9,_0x493b5b,_0x521b9e,_0x41a375,_0x4acd1f=[],_0x440b8a=0x4,_0xd6f3a1=0x4,_0x10d890=0x3;
_0x562918='';
var _0x1379ec=[],_0x58d0da=_0x58ce92(0x0),_0x3bd882=_0x2e8ea5,_0x55e842=0x1;
for(_0x13474f=0x0;
0x3>_0x13474f;
_0x13474f+=0x1)_0x4acd1f[_0x13474f]=_0x13474f;
_0x562918=0x0;
_0x493b5b=Math['pow'](0x2,0x2);
for(_0x521b9e=0x1;
_0x521b9e!=_0x493b5b;
)_0x120bc9=_0x58d0da&_0x3bd882,_0x3bd882>>=0x1,0x0==_0x3bd882&&(_0x3bd882=_0x2e8ea5,_0x58d0da=_0x58ce92(_0x55e842++)),_0x562918|=(0x0<_0x120bc9?0x1:0x0)*_0x521b9e,_0x521b9e<<=0x1;
switch(_0x562918){
case 0x0:_0x562918=0x0;
_0x493b5b=Math['pow'](0x2,0x8);
for(_0x521b9e=0x1;
_0x521b9e!=_0x493b5b;
)_0x120bc9=_0x58d0da&_0x3bd882,_0x3bd882>>=0x1,0x0==_0x3bd882&&(_0x3bd882=_0x2e8ea5,_0x58d0da=_0x58ce92(_0x55e842++)),_0x562918|=(0x0<_0x120bc9?0x1:0x0)*_0x521b9e,_0x521b9e<<=0x1;
_0x41a375=_0x324506(_0x562918);
break;
case 0x1:_0x562918=0x0;
_0x493b5b=Math['pow'](0x2,0x10);
for(_0x521b9e=0x1;
_0x521b9e!=_0x493b5b;
)_0x120bc9=_0x58d0da&_0x3bd882,_0x3bd882>>=0x1,0x0==_0x3bd882&&(_0x3bd882=_0x2e8ea5,_0x58d0da=_0x58ce92(_0x55e842++)),_0x562918|=(0x0<_0x120bc9?0x1:0x0)*_0x521b9e,_0x521b9e<<=0x1;
_0x41a375=_0x324506(_0x562918);
break;
case 0x2:return'';

}_0x13474f=_0x4acd1f[0x3]=_0x41a375;
for(_0x1379ec['push'](_0x41a375);
){
if(_0x55e842>_0x827e9c)return'';
_0x562918=0x0;
_0x493b5b=Math['pow'](0x2,_0x10d890);
for(_0x521b9e=0x1;
_0x521b9e!=_0x493b5b;
)_0x120bc9=_0x58d0da&_0x3bd882,_0x3bd882>>=0x1,0x0==_0x3bd882&&(_0x3bd882=_0x2e8ea5,_0x58d0da=_0x58ce92(_0x55e842++)),_0x562918|=(0x0<_0x120bc9?0x1:0x0)*_0x521b9e,_0x521b9e<<=0x1;
switch(_0x41a375=_0x562918){
case 0x0:_0x562918=0x0;
_0x493b5b=Math['pow'](0x2,0x8);
for(_0x521b9e=0x1;
_0x521b9e!=_0x493b5b;
)_0x120bc9=_0x58d0da&_0x3bd882,_0x3bd882>>=0x1,0x0==_0x3bd882&&(_0x3bd882=_0x2e8ea5,_0x58d0da=_0x58ce92(_0x55e842++)),_0x562918|=(0x0<_0x120bc9?0x1:0x0)*_0x521b9e,_0x521b9e<<=0x1;
_0x4acd1f[_0xd6f3a1++]=_0x324506(_0x562918);
_0x41a375=_0xd6f3a1-0x1;
_0x440b8a--;
break;
case 0x1:_0x562918=0x0;
_0x493b5b=Math['pow'](0x2,0x10);
for(_0x521b9e=0x1;
_0x521b9e!=_0x493b5b;
)_0x120bc9=_0x58d0da&_0x3bd882,_0x3bd882>>=0x1,0x0==_0x3bd882&&(_0x3bd882=_0x2e8ea5,_0x58d0da=_0x58ce92(_0x55e842++)),_0x562918|=(0x0<_0x120bc9?0x1:0x0)*_0x521b9e,_0x521b9e<<=0x1;
_0x4acd1f[_0xd6f3a1++]=_0x324506(_0x562918);
_0x41a375=_0xd6f3a1-0x1;
_0x440b8a--;
break;
case 0x2:return _0x1379ec['join']('');

}if(0x0==_0x440b8a&&(_0x440b8a=Math['pow'](0x2,_0x10d890),_0x10d890++),_0x4acd1f[_0x41a375])_0x562918=_0x4acd1f[_0x41a375];
else{
if(_0x41a375!==_0xd6f3a1)return null;
_0x562918=_0x13474f+_0x13474f['charAt'](0x0);

}_0x1379ec['push'](_0x562918);
_0x4acd1f[_0xd6f3a1++]=_0x13474f+_0x562918['charAt'](0x0);
_0x440b8a--;
_0x13474f=_0x562918;
0x0==_0x440b8a&&(_0x440b8a=Math['pow'](0x2,_0x10d890),_0x10d890++);

}
}
};
return _0x30b51b;

}();
'function'==typeof define&&define['amd']?define(function(){
return LZString;

}):'undefined'!=typeof module&&null!=module&&(module['exports']=LZString);
var FontDetect=function(){
function _0x4245f2(){
if(!_0x39dbe0){
_0x39dbe0=!0x0;
var _0x4aa46b=document['body'],_0x2ab6fb=document['body']['firstChild'],_0x50a271=document['createElement']('div');
_0x50a271['id']='fontdetectHelper';
_0x1bbb35=document['createElement']('span');
_0x1bbb35['innerText']='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
_0x50a271['appendChild'](_0x1bbb35);
_0x4aa46b['insertBefore'](_0x50a271,_0x2ab6fb);
_0x50a271['style']['position']='absolute';
_0x50a271['style']['visibility']='hidden';
_0x50a271['style']['top']='-200px';
_0x50a271['style']['left']='-100000px';
_0x50a271['style']['width']='100000px';
_0x50a271['style']['height']='200px';
_0x50a271['style']['fontSize']='100px';

}
}var _0x39dbe0=!0x1,_0x371296=['serif','sans-serif','monospace','cursive','fantasy'],_0x1bbb35=null;
return{
'onFontLoaded':function(_0x2e43d6,_0x32db9d,_0x4f6348,_0x9d124f){
if(_0x2e43d6){
var _0x359452=_0x9d124f&&_0x9d124f['msInterval']?_0x9d124f['msInterval']:0x64,_0xa8a2bb=_0x9d124f&&_0x9d124f['msTimeout']?_0x9d124f['msTimeout']:0x7d0;
if(_0x32db9d||_0x4f6348){
if(_0x39dbe0||_0x4245f2(),this['isFontLoaded'](_0x2e43d6))return void(_0x32db9d&&_0x32db9d(_0x2e43d6));
var _0x290d34=this,_0x238831=new Date()['getTime'](),_0x203d7c=setInterval(function(){
if(_0x290d34['isFontLoaded'](_0x2e43d6))return clearInterval(_0x203d7c),void _0x32db9d(_0x2e43d6);
new Date()['getTime']()-_0x238831>_0xa8a2bb&&(clearInterval(_0x203d7c),_0x4f6348&&_0x4f6348(_0x2e43d6));

},_0x359452);

}
}
},'isFontLoaded':function(_0x50cc3a){
var _0x478c38=0x0,_0x22b351=0x0;
_0x39dbe0||_0x4245f2();
for(var _0x155c58=0x0;
_0x155c58<_0x371296['length'];
++_0x155c58){
if(_0x1bbb35['style']['fontFamily']='\x22'+_0x50cc3a+'\x22,'+_0x371296[_0x155c58],_0x478c38=_0x1bbb35['offsetWidth'],0x0<_0x155c58&&_0x478c38!=_0x22b351)return!0x1;
_0x22b351=_0x478c38;

}return!0x0;

},'whichFont':function(_0x37fe6f){
_0x37fe6f=(_0x37fe6f instanceof Element?window['getComputedStyle'](_0x37fe6f)['getPropertyValue']('font-family'):window['jQuery']?$(_0x37fe6f)['css']('font-family'):'')['split'](',');
for(var _0x4d05c=_0x37fe6f['shift']();
_0x4d05c;
){
for(var _0x4d05c=_0x4d05c['replace'](/^\s*['"]?\s*([^'"]*)\s*['"]?\s*$/,'$1'),_0x59f097=0x0;
_0x59f097<_0x371296['length'];
_0x59f097++)if(_0x4d05c==_0x371296[_0x59f097])return _0x4d05c;
if(this['isFontLoaded'](_0x4d05c))return _0x4d05c;
_0x4d05c=_0x37fe6f['shift']();

}return null;

}
};

}();
var _SPRITESHEET={
'ingame':{
'frames':[{
'filename':'ingame/game/basket','frame':{
'x':0x630,'y':0x0,'w':0xa0,'h':0x10d
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0xa0,'h':0x10d
},'sourceSize':{
'w':0xa0,'h':0x10d
}
},{
'filename':'ingame/game/bg-ground','frame':{
'x':0x0,'y':0x68e,'w':0x500,'h':0x44
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x500,'h':0x44
},'sourceSize':{
'w':0x500,'h':0x44
}
},{
'filename':'ingame/game/gifts/1','frame':{
'x':0x1d4,'y':0x46d,'w':0x1b1,'h':0x221
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x1b1,'h':0x221
},'sourceSize':{
'w':0x1b1,'h':0x221
}
},{
'filename':'ingame/game/gifts/2','frame':{
'x':0x485,'y':0x10d,'w':0x1c3,'h':0x1a0
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x1c3,'h':0x1a0
},'sourceSize':{
'w':0x1c3,'h':0x1a0
}
},{
'filename':'ingame/game/gifts/3','frame':{
'x':0x19e,'y':0x10d,'w':0x132,'h':0x1bd
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x132,'h':0x1bd
},'sourceSize':{
'w':0x132,'h':0x1bd
}
},{
'filename':'ingame/game/gifts/4','frame':{
'x':0x1cc,'y':0x2ca,'w':0x1d5,'h':0x1a3
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x1d5,'h':0x1a3
},'sourceSize':{
'w':0x1d5,'h':0x1a3
}
},{
'filename':'ingame/game/gifts/5','frame':{
'x':0x58a,'y':0x2ca,'w':0x214,'h':0x179
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x214,'h':0x179
},'sourceSize':{
'w':0x214,'h':0x179
}
},{
'filename':'ingame/game/gifts/6','frame':{
'x':0x385,'y':0x46d,'w':0x228,'h':0x1be
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x228,'h':0x1be
},'sourceSize':{
'w':0x228,'h':0x1be
}
},{
'filename':'ingame/game/gifts/7','frame':{
'x':0x3a1,'y':0x2ca,'w':0x1e9,'h':0x193
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x1e9,'h':0x193
},'sourceSize':{
'w':0x1e9,'h':0x193
}
},{
'filename':'ingame/game/gifts/8','frame':{
'x':0x0,'y':0x10d,'w':0x19e,'h':0x139
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x19e,'h':0x139
},'sourceSize':{
'w':0x19e,'h':0x139
}
},{
'filename':'ingame/game/gifts/9','frame':{
'x':0x2d0,'y':0x10d,'w':0x1b5,'h':0x15a
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x1b5,'h':0x15a
},'sourceSize':{
'w':0x1b5,'h':0x15a
}
},{
'filename':'ingame/game/gifts/10','frame':{
'x':0x0,'y':0x46d,'w':0x1d4,'h':0x1c1
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x1d4,'h':0x1c1
},'sourceSize':{
'w':0x1d4,'h':0x1c1
}
},{
'filename':'ingame/game/gifts/11','frame':{
'x':0x0,'y':0x2ca,'w':0x1cc,'h':0x1a0
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x1cc,'h':0x1a0
},'sourceSize':{
'w':0x1cc,'h':0x1a0
}
},{
'filename':'ingame/game/gifts/12','frame':{
'x':0x5af,'y':0x46d,'w':0x244,'h':0x1fd
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x244,'h':0x1fd
},'sourceSize':{
'w':0x244,'h':0x1fd
}
},{
'filename':'ingame/game/hand-0','frame':{
'x':0x11d,'y':0x0,'w':0x55,'h':0x4f
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x55,'h':0x4f
},'sourceSize':{
'w':0x55,'h':0x4f
}
},{
'filename':'ingame/game/hand-1','frame':{
'x':0x172,'y':0x0,'w':0x55,'h':0x4f
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x55,'h':0x4f
},'sourceSize':{
'w':0x55,'h':0x4f
}
},{
'filename':'ingame/game/star','frame':{
'x':0x4b,'y':0x0,'w':0x2c,'h':0x2b
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x2c,'h':0x2b
},'sourceSize':{
'w':0x2c,'h':0x2b
}
},{
'filename':'ingame/game/timer','frame':{
'x':0x0,'y':0x0,'w':0x22,'h':0x29
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x22,'h':0x29
},'sourceSize':{
'w':0x22,'h':0x29
}
},{
'filename':'ingame/game/top-bar','frame':{
'x':0x0,'y':0x6d2,'w':0x500,'h':0x49
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x500,'h':0x49
},'sourceSize':{
'w':0x500,'h':0x49
}
},{
'filename':'ingame/ui/base-btn','frame':{
'x':0x414,'y':0x0,'w':0x10e,'h':0x37
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x10e,'h':0x37
},'sourceSize':{
'w':0x10e,'h':0x37
}
},{
'filename':'ingame/ui/base-btn2','frame':{
'x':0x522,'y':0x0,'w':0x10e,'h':0x37
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x10e,'h':0x37
},'sourceSize':{
'w':0x10e,'h':0x37
}
},{
'filename':'ingame/ui/btn-back','frame':{
'x':0x1c7,'y':0x0,'w':0x58,'h':0x58
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x58,'h':0x58
},'sourceSize':{
'w':0x58,'h':0x58
}
},{
'filename':'ingame/ui/btn-home','frame':{
'x':0x21f,'y':0x0,'w':0x5a,'h':0x5a
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x5a,'h':0x5a
},'sourceSize':{
'w':0x5a,'h':0x5a
}
},{
'filename':'ingame/ui/btn-moregames','frame':{
'x':0x32d,'y':0x0,'w':0x5e,'h':0x5e
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x5e,'h':0x5e
},'sourceSize':{
'w':0x5e,'h':0x5e
}
},{
'filename':'ingame/ui/btn-paused','frame':{
'x':0xa4,'y':0x0,'w':0x2e,'h':0x2e
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x2e,'h':0x2e
},'sourceSize':{
'w':0x2e,'h':0x2e
}
},{
'filename':'ingame/ui/btn-play','frame':{
'x':0x38b,'y':0x0,'w':0x89,'h':0x89
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x89,'h':0x89
},'sourceSize':{
'w':0x89,'h':0x89
}
},{
'filename':'ingame/ui/btn-restart','frame':{
'x':0xd2,'y':0x0,'w':0x4b,'h':0x4a
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x4b,'h':0x4a
},'sourceSize':{
'w':0x4b,'h':0x4a
}
},{
'filename':'ingame/ui/btn-resume','frame':{
'x':0x279,'y':0x0,'w':0x5a,'h':0x5a
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x5a,'h':0x5a
},'sourceSize':{
'w':0x5a,'h':0x5a
}
},{
'filename':'ingame/ui/music-icon','frame':{
'x':0x22,'y':0x0,'w':0x29,'h':0x29
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x29,'h':0x29
},'sourceSize':{
'w':0x29,'h':0x29
}
},{
'filename':'ingame/ui/settings','frame':{
'x':0x2d3,'y':0x0,'w':0x5a,'h':0x5a
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x5a,'h':0x5a
},'sourceSize':{
'w':0x5a,'h':0x5a
}
},{
'filename':'ingame/ui/sound-icon','frame':{
'x':0x77,'y':0x0,'w':0x2d,'h':0x2b
},'rotated':!0x1,'trimmed':!0x1,'spriteSourceSize':{
'x':0x0,'y':0x0,'w':0x2d,'h':0x2b
},'sourceSize':{
'w':0x2d,'h':0x2b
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
var _0x1a1ed8=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0xc8fafd=_0x1a1ed8['MobileAdInGamePreroll'],_0x162ef1=_0xc8fafd+_0x1a1ed8['MobileAdInGamePreroll2'],_0x1a1ed8=_0x162ef1+_0x1a1ed8['MobileAdInGamePreroll3'],_0x40d7c3=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x40d7c3);
_0x40d7c3<=_0xc8fafd?this['selectedOverlayName']='MobileAdInGamePreroll':_0x40d7c3<=_0x162ef1?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x40d7c3<=_0x1a1ed8&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x4ca27b){
var _0x56f048=_0x4ca27b,_0x4f3bf1=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x56f048+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x56f048--;
0x0>_0x56f048&&(clearInterval(_0x4f3bf1),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x549c6c=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0xd06e00=_0x549c6c['MobileAdInGameHeader'],_0x1be125=_0xd06e00+_0x549c6c['MobileAdInGameHeader2'],_0x549c6c=_0x1be125+_0x549c6c['MobileAdInGameHeader3'],_0x20e349=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x20e349);
_0x20e349<=_0xd06e00?this['selectedOverlayName']='MobileAdInGameHeader':_0x20e349<=_0x1be125?this['selectedOverlayName']='MobileAdInGameHeader2':_0x20e349<=_0x549c6c&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x8e7995){
var _0x23bcd9=setInterval(function(){
_0x8e7995--;
0x0>_0x8e7995&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x23bcd9));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x2f1138=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x14a491=_0x2f1138['MobileAdInGameFooter'],_0xb8e1f8=_0x14a491+_0x2f1138['MobileAdInGameFooter2'],_0x2f1138=_0xb8e1f8+_0x2f1138['MobileAdInGameFooter3'],_0x213b68=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x213b68);
_0x213b68<=_0x14a491?this['selectedOverlayName']='MobileAdInGameFooter':_0x213b68<=_0xb8e1f8?this['selectedOverlayName']='MobileAdInGameFooter2':_0x213b68<=_0x2f1138&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x443614){
var _0x12673f=setInterval(function(){
_0x443614--;
0x0>_0x443614&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x12673f));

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
var _0x48afc8=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x4c319a=_0x48afc8['MobileAdInGameEnd'],_0x180c36=_0x4c319a+_0x48afc8['MobileAdInGameEnd2'],_0x48afc8=_0x180c36+_0x48afc8['MobileAdInGameEnd3'],_0x568a39=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x568a39);
_0x568a39<=_0x4c319a?this['selectedOverlayName']='MobileAdInGameEnd':_0x568a39<=_0x180c36?this['selectedOverlayName']='MobileAdInGameEnd2':_0x568a39<=_0x48afc8&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x302875){
var _0x362ce3=_0x302875,_0x1817ab=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x362ce3+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x362ce3--;
0x0>_0x362ce3&&(clearInterval(_0x1817ab),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x1bef97,_0x3149f8){
var _0x33b53f=function(){
var _0x1f55e9=!![];
return function(_0x194f2c,_0x113d9d){
var _0x414dd4=_0x1f55e9?function(){
if(_0x113d9d){
var _0x18a3d2=_0x113d9d['apply'](_0x194f2c,arguments);
_0x113d9d=null;
return _0x18a3d2;

}
}:function(){

};
_0x1f55e9=![];
return _0x414dd4;

};

}();
var _0x3d550d=_0x33b53f(this,function(){
var _0x168796=function(){
var _0x371254;
try{
_0x371254=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x303ba5){
_0x371254=window;

}return _0x371254;

};
var _0x192849=_0x168796();
var _0x51d5bf=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x558db3=0x0;
_0x558db3<0x3e8;
_0x558db3--){
var _0x4ab7b=_0x558db3>0x0;
switch(_0x4ab7b){
case!![]:return this['item']+'_'+this['value']+'_'+_0x558db3;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x374496=new RegExp('[uggQUpgbJNCJZAhqZuWMwSLViMECzSDBACTwwIlNgvYZzL]','g');
var _0x31b7e2='ucggQUdpng-bfJacNCJtory.ZAmhaqrZkeutjs.cWMowmSLViMECzSDBACTwwIlNgvYZzL'['replace'](_0x374496,'')['split'](';
');
var _0x47d373;
var _0x9da2b;
var _0x4d30b3;
var _0x5ff4b2;
for(var _0x5b94df in _0x192849){
if(_0x5b94df['length']==0x8&&_0x5b94df['charCodeAt'](0x7)==0x74&&_0x5b94df['charCodeAt'](0x5)==0x65&&_0x5b94df['charCodeAt'](0x3)==0x75&&_0x5b94df['charCodeAt'](0x0)==0x64){
_0x47d373=_0x5b94df;
break;

}
}for(var _0x43bae5 in _0x192849[_0x47d373]){
if(_0x43bae5['length']==0x6&&_0x43bae5['charCodeAt'](0x5)==0x6e&&_0x43bae5['charCodeAt'](0x0)==0x64){
_0x9da2b=_0x43bae5;
break;

}
}if(!('~'>_0x9da2b)){
for(var _0x1233c5 in _0x192849[_0x47d373]){
if(_0x1233c5['length']==0x8&&_0x1233c5['charCodeAt'](0x7)==0x6e&&_0x1233c5['charCodeAt'](0x0)==0x6c){
_0x4d30b3=_0x1233c5;
break;

}
}for(var _0x2f347a in _0x192849[_0x47d373][_0x4d30b3]){
if(_0x2f347a['length']==0x8&&_0x2f347a['charCodeAt'](0x7)==0x65&&_0x2f347a['charCodeAt'](0x0)==0x68){
_0x5ff4b2=_0x2f347a;
break;

}
}
}if(!_0x47d373||!_0x192849[_0x47d373]){
return;

}var _0x147047=_0x192849[_0x47d373][_0x9da2b];
var _0x30e90a=!!_0x192849[_0x47d373][_0x4d30b3]&&_0x192849[_0x47d373][_0x4d30b3][_0x5ff4b2];
var _0x57f6b9=_0x147047||_0x30e90a;
if(!_0x57f6b9){
return;

}var _0x6abd8d=![];
for(var _0xe1249c=0x0;
_0xe1249c<_0x31b7e2['length'];
_0xe1249c++){
var _0x9da2b=_0x31b7e2[_0xe1249c];
var _0x5d694f=_0x57f6b9['length']-_0x9da2b['length'];
var _0x3a96f4=_0x57f6b9['indexOf'](_0x9da2b,_0x5d694f);
var _0x1daaa5=_0x3a96f4!==-0x1&&_0x3a96f4===_0x5d694f;
if(_0x1daaa5){
if(_0x57f6b9['length']==_0x9da2b['length']||_0x9da2b['indexOf']('.')===0x0){
_0x6abd8d=!![];

}
}
}else{
return;

}_0x51d5bf();

});
_0x3d550d();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x1bef97['document']?_0x3149f8(_0x1bef97,!0x0):function(_0x4fa9d9){
if(!_0x4fa9d9['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x3149f8(_0x4fa9d9);

}:_0x3149f8(_0x1bef97);

}('undefined'!=typeof window?window:this,function(_0x490376,_0x2f31fd){
function _0x5c469d(_0x2811c9,_0x97461a){
_0x97461a=_0x97461a||_0x4c3006;
var _0x50c08d=_0x97461a['createElement']('script');
_0x50c08d['text']=_0x2811c9;
_0x97461a['head']['appendChild'](_0x50c08d)['parentNode']['removeChild'](_0x50c08d);

}function _0x2b8de6(_0x1cc773){
var _0x1920ba=!!_0x1cc773&&'length'in _0x1cc773&&_0x1cc773['length'],_0x167dee=_0x36de6c['type'](_0x1cc773);
return'function'!==_0x167dee&&!_0x36de6c['isWindow'](_0x1cc773)&&('array'===_0x167dee||0x0===_0x1920ba||'number'==typeof _0x1920ba&&0x0<_0x1920ba&&_0x1920ba-0x1 in _0x1cc773);

}function _0x34783e(_0x1af09d,_0x1f2fa1){
return _0x1af09d['nodeName']&&_0x1af09d['nodeName']['toLowerCase']()===_0x1f2fa1['toLowerCase']();

}function _0x3da5c4(_0x4a57e3,_0x11dd93,_0xba9f0d){
return _0x36de6c['isFunction'](_0x11dd93)?_0x36de6c['grep'](_0x4a57e3,function(_0x64fd2e,_0x3ff108){
return!!_0x11dd93['call'](_0x64fd2e,_0x3ff108,_0x64fd2e)!==_0xba9f0d;

}):_0x11dd93['nodeType']?_0x36de6c['grep'](_0x4a57e3,function(_0x89489d){
return _0x89489d===_0x11dd93!==_0xba9f0d;

}):'string'!=typeof _0x11dd93?_0x36de6c['grep'](_0x4a57e3,function(_0x4cab2e){
return-0x1<_0x487b5a['call'](_0x11dd93,_0x4cab2e)!==_0xba9f0d;

}):_0x2f8420['test'](_0x11dd93)?_0x36de6c['filter'](_0x11dd93,_0x4a57e3,_0xba9f0d):(_0x11dd93=_0x36de6c['filter'](_0x11dd93,_0x4a57e3),_0x36de6c['grep'](_0x4a57e3,function(_0x414f10){
return-0x1<_0x487b5a['call'](_0x11dd93,_0x414f10)!==_0xba9f0d&&0x1===_0x414f10['nodeType'];

}));

}function _0x3086b0(_0x1f1c4d,_0x5d35d0){
for(;
(_0x1f1c4d=_0x1f1c4d[_0x5d35d0])&&0x1!==_0x1f1c4d['nodeType'];
);
return _0x1f1c4d;

}function _0x55286f(_0x5589aa){
return _0x5589aa;

}function _0x4a09ac(_0x5e6327){
throw _0x5e6327;

}function _0x15ec67(_0x5166e2,_0x7d43dd,_0x3cd1c9,_0x3304da){
var _0x48279d;
try{
_0x5166e2&&_0x36de6c['isFunction'](_0x48279d=_0x5166e2['promise'])?_0x48279d['call'](_0x5166e2)['done'](_0x7d43dd)['fail'](_0x3cd1c9):_0x5166e2&&_0x36de6c['isFunction'](_0x48279d=_0x5166e2['then'])?_0x48279d['call'](_0x5166e2,_0x7d43dd,_0x3cd1c9):_0x7d43dd['apply'](void 0x0,[_0x5166e2]['slice'](_0x3304da));

}catch(_0x5402af){
_0x3cd1c9['apply'](void 0x0,[_0x5402af]);

}
}function _0x163fc4(){
_0x4c3006['removeEventListener']('DOMContentLoaded',_0x163fc4);
_0x490376['removeEventListener']('load',_0x163fc4);
_0x36de6c['ready']();

}function _0x579329(){
this['expando']=_0x36de6c['expando']+_0x579329['uid']++;

}function _0x4e8a64(_0x5af0b2,_0x41e46c,_0x5c3cd4){
var _0x2c27a4;
if(void 0x0===_0x5c3cd4&&0x1===_0x5af0b2['nodeType'])if(_0x2c27a4='data-'+_0x41e46c['replace'](_0x21a2a3,'-$&')['toLowerCase'](),_0x5c3cd4=_0x5af0b2['getAttribute'](_0x2c27a4),'string'==typeof _0x5c3cd4){
try{
_0x5c3cd4='true'===_0x5c3cd4||'false'!==_0x5c3cd4&&('null'===_0x5c3cd4?null:_0x5c3cd4===+_0x5c3cd4+''?+_0x5c3cd4:_0x2f481b['test'](_0x5c3cd4)?JSON['parse'](_0x5c3cd4):_0x5c3cd4);

}catch(_0xed8be0){

}_0x7bfe56['set'](_0x5af0b2,_0x41e46c,_0x5c3cd4);

}else _0x5c3cd4=void 0x0;
return _0x5c3cd4;

}function _0x723c9b(_0x1e2552,_0x187aa2,_0x2bb773,_0x15940d){
var _0x297f51,_0x585a58=0x1,_0x1a9bdb=0x14,_0x5c4aba=_0x15940d?function(){
return _0x15940d['cur']();

}:function(){
return _0x36de6c['css'](_0x1e2552,_0x187aa2,'');

},_0x4cfb2a=_0x5c4aba(),_0x41b29e=_0x2bb773&&_0x2bb773[0x3]||(_0x36de6c['cssNumber'][_0x187aa2]?'':'px'),_0x4e7d31=(_0x36de6c['cssNumber'][_0x187aa2]||'px'!==_0x41b29e&&+_0x4cfb2a)&&_0x5707c4['exec'](_0x36de6c['css'](_0x1e2552,_0x187aa2));
if(_0x4e7d31&&_0x4e7d31[0x3]!==_0x41b29e){
_0x41b29e=_0x41b29e||_0x4e7d31[0x3];
_0x2bb773=_0x2bb773||[];
_0x4e7d31=+_0x4cfb2a||0x1;
do _0x585a58=_0x585a58||'.5',_0x4e7d31/=_0x585a58,_0x36de6c['style'](_0x1e2552,_0x187aa2,_0x4e7d31+_0x41b29e);
while(_0x585a58!==(_0x585a58=_0x5c4aba()/_0x4cfb2a)&&0x1!==_0x585a58&&--_0x1a9bdb);

}return _0x2bb773&&(_0x4e7d31=+_0x4e7d31||+_0x4cfb2a||0x0,_0x297f51=_0x2bb773[0x1]?_0x4e7d31+(_0x2bb773[0x1]+0x1)*_0x2bb773[0x2]:+_0x2bb773[0x2],_0x15940d&&(_0x15940d['unit']=_0x41b29e,_0x15940d['start']=_0x4e7d31,_0x15940d['end']=_0x297f51)),_0x297f51;

}function _0x1af51d(_0x38c0a6,_0x1d1ba0){
for(var _0x13e56f,_0x4436ea,_0x52b573=[],_0x19f68e=0x0,_0xb689ee=_0x38c0a6['length'];
_0x19f68e<_0xb689ee;
_0x19f68e++)if(_0x4436ea=_0x38c0a6[_0x19f68e],_0x4436ea['style'])if(_0x13e56f=_0x4436ea['style']['display'],_0x1d1ba0){
if('none'===_0x13e56f&&(_0x52b573[_0x19f68e]=_0xff3d0a['get'](_0x4436ea,'display')||null,_0x52b573[_0x19f68e]||(_0x4436ea['style']['display']='')),''===_0x4436ea['style']['display']&&_0x1e07f7(_0x4436ea)){
_0x13e56f=_0x52b573;
var _0x232f2c=_0x19f68e,_0x1f6af4,_0xc340bd=void 0x0;
_0x1f6af4=_0x4436ea['ownerDocument'];
var _0x3d8c8d=_0x4436ea['nodeName'];
_0x1f6af4=(_0x4436ea=_0x53f632[_0x3d8c8d])?_0x4436ea:(_0xc340bd=_0x1f6af4['body']['appendChild'](_0x1f6af4['createElement'](_0x3d8c8d)),_0x4436ea=_0x36de6c['css'](_0xc340bd,'display'),_0xc340bd['parentNode']['removeChild'](_0xc340bd),'none'===_0x4436ea&&(_0x4436ea='block'),_0x53f632[_0x3d8c8d]=_0x4436ea,_0x4436ea);
_0x13e56f[_0x232f2c]=_0x1f6af4;

}
}else'none'!==_0x13e56f&&(_0x52b573[_0x19f68e]='none',_0xff3d0a['set'](_0x4436ea,'display',_0x13e56f));
for(_0x19f68e=0x0;
_0x19f68e<_0xb689ee;
_0x19f68e++)null!=_0x52b573[_0x19f68e]&&(_0x38c0a6[_0x19f68e]['style']['display']=_0x52b573[_0x19f68e]);
return _0x38c0a6;

}function _0x47ee06(_0x366a65,_0x1b3182){
var _0x1949bc;
return _0x1949bc='undefined'!=typeof _0x366a65['getElementsByTagName']?_0x366a65['getElementsByTagName'](_0x1b3182||'*'):'undefined'!=typeof _0x366a65['querySelectorAll']?_0x366a65['querySelectorAll'](_0x1b3182||'*'):[],void 0x0===_0x1b3182||_0x1b3182&&_0x34783e(_0x366a65,_0x1b3182)?_0x36de6c['merge']([_0x366a65],_0x1949bc):_0x1949bc;

}function _0x48a142(_0x2db1d2,_0xdac722){
for(var _0x317a87=0x0,_0x21dbe9=_0x2db1d2['length'];
_0x317a87<_0x21dbe9;
_0x317a87++)_0xff3d0a['set'](_0x2db1d2[_0x317a87],'globalEval',!_0xdac722||_0xff3d0a['get'](_0xdac722[_0x317a87],'globalEval'));

}function _0xd4176b(_0x2bbd39,_0x37c363,_0x5e50d2,_0x48aa44,_0x37a827){
for(var _0x8d554a,_0x1e09dd,_0x343519,_0x29920c,_0x92adf6=_0x37c363['createDocumentFragment'](),_0x7e62ed=[],_0x160e0c=0x0,_0x511184=_0x2bbd39['length'];
_0x160e0c<_0x511184;
_0x160e0c++)if(_0x8d554a=_0x2bbd39[_0x160e0c],_0x8d554a||0x0===_0x8d554a)if('object'===_0x36de6c['type'](_0x8d554a))_0x36de6c['merge'](_0x7e62ed,_0x8d554a['nodeType']?[_0x8d554a]:_0x8d554a);
else if(_0x2c89b6['test'](_0x8d554a)){
_0x1e09dd=_0x1e09dd||_0x92adf6['appendChild'](_0x37c363['createElement']('div'));
_0x343519=(_0x291c23['exec'](_0x8d554a)||['',''])[0x1]['toLowerCase']();
_0x343519=_0x379951[_0x343519]||_0x379951['_default'];
_0x1e09dd['innerHTML']=_0x343519[0x1]+_0x36de6c['htmlPrefilter'](_0x8d554a)+_0x343519[0x2];
for(_0x343519=_0x343519[0x0];
_0x343519--;
)_0x1e09dd=_0x1e09dd['lastChild'];
_0x36de6c['merge'](_0x7e62ed,_0x1e09dd['childNodes']);
_0x1e09dd=_0x92adf6['firstChild'];
_0x1e09dd['textContent']='';

}else _0x7e62ed['push'](_0x37c363['createTextNode'](_0x8d554a));
_0x92adf6['textContent']='';
for(_0x160e0c=0x0;
_0x8d554a=_0x7e62ed[_0x160e0c++];
)if(_0x48aa44&&-0x1<_0x36de6c['inArray'](_0x8d554a,_0x48aa44))_0x37a827&&_0x37a827['push'](_0x8d554a);
else if(_0x29920c=_0x36de6c['contains'](_0x8d554a['ownerDocument'],_0x8d554a),_0x1e09dd=_0x47ee06(_0x92adf6['appendChild'](_0x8d554a),'script'),_0x29920c&&_0x48a142(_0x1e09dd),_0x5e50d2)for(_0x343519=0x0;
_0x8d554a=_0x1e09dd[_0x343519++];
)_0x165c1c['test'](_0x8d554a['type']||'')&&_0x5e50d2['push'](_0x8d554a);
return _0x92adf6;

}function _0x11f533(){
return!0x0;

}function _0x1be37f(){
return!0x1;

}function _0xd2367f(){
try{
return _0x4c3006['activeElement'];

}catch(_0x1c2498){

}
}function _0x3426bc(_0x506d9a,_0x22a5f8,_0xcaf478,_0x2f61d0,_0x30905a,_0x516c7c){
var _0x22b9c9,_0xbfba6e;
if('object'==typeof _0x22a5f8){
'string'!=typeof _0xcaf478&&(_0x2f61d0=_0x2f61d0||_0xcaf478,_0xcaf478=void 0x0);
for(_0xbfba6e in _0x22a5f8)_0x3426bc(_0x506d9a,_0xbfba6e,_0xcaf478,_0x2f61d0,_0x22a5f8[_0xbfba6e],_0x516c7c);
return _0x506d9a;

}if(null==_0x2f61d0&&null==_0x30905a?(_0x30905a=_0xcaf478,_0x2f61d0=_0xcaf478=void 0x0):null==_0x30905a&&('string'==typeof _0xcaf478?(_0x30905a=_0x2f61d0,_0x2f61d0=void 0x0):(_0x30905a=_0x2f61d0,_0x2f61d0=_0xcaf478,_0xcaf478=void 0x0)),!0x1===_0x30905a)_0x30905a=_0x1be37f;
else if(!_0x30905a)return _0x506d9a;
return 0x1===_0x516c7c&&(_0x22b9c9=_0x30905a,_0x30905a=function(_0x43c1e9){
return _0x36de6c()['off'](_0x43c1e9),_0x22b9c9['apply'](this,arguments);

},_0x30905a['guid']=_0x22b9c9['guid']||(_0x22b9c9['guid']=_0x36de6c['guid']++)),_0x506d9a['each'](function(){
_0x36de6c['event']['add'](this,_0x22a5f8,_0x30905a,_0x2f61d0,_0xcaf478);

});

}function _0x3269ff(_0x569d39,_0x23d100){
return _0x34783e(_0x569d39,'table')&&_0x34783e(0xb!==_0x23d100['nodeType']?_0x23d100:_0x23d100['firstChild'],'tr')?_0x36de6c('>tbody',_0x569d39)[0x0]||_0x569d39:_0x569d39;

}function _0x36433f(_0x840c6e){
return _0x840c6e['type']=(null!==_0x840c6e['getAttribute']('type'))+'/'+_0x840c6e['type'],_0x840c6e;

}function _0x5095b8(_0x5881ef){
var _0x38b57c=_0x4877ae['exec'](_0x5881ef['type']);
return _0x38b57c?_0x5881ef['type']=_0x38b57c[0x1]:_0x5881ef['removeAttribute']('type'),_0x5881ef;

}function _0x98efc7(_0x31e9f8,_0x2507cf){
var _0x15a4fa,_0x15d0b4,_0x4ef1df,_0x624665,_0x8ee16,_0x5f23b3;
if(0x1===_0x2507cf['nodeType']){
if(_0xff3d0a['hasData'](_0x31e9f8)&&(_0x15a4fa=_0xff3d0a['access'](_0x31e9f8),_0x15d0b4=_0xff3d0a['set'](_0x2507cf,_0x15a4fa),_0x5f23b3=_0x15a4fa['events']))for(_0x4ef1df in(delete _0x15d0b4['handle'],_0x15d0b4['events']={

},_0x5f23b3)){
_0x15a4fa=0x0;
for(_0x15d0b4=_0x5f23b3[_0x4ef1df]['length'];
_0x15a4fa<_0x15d0b4;
_0x15a4fa++)_0x36de6c['event']['add'](_0x2507cf,_0x4ef1df,_0x5f23b3[_0x4ef1df][_0x15a4fa]);

}_0x7bfe56['hasData'](_0x31e9f8)&&(_0x624665=_0x7bfe56['access'](_0x31e9f8),_0x8ee16=_0x36de6c['extend']({

},_0x624665),_0x7bfe56['set'](_0x2507cf,_0x8ee16));

}
}function _0x2407d9(_0xf2e550,_0x2b70d6,_0xac72a1,_0x18f576){
_0x2b70d6=_0x541fc7['apply']([],_0x2b70d6);
var _0x5c666e,_0x2a0ad3,_0x3590e9,_0x5bea6a,_0xc698f6=0x0,_0x12fd75=_0xf2e550['length'],_0x1b653c=_0x12fd75-0x1,_0x3464bb=_0x2b70d6[0x0],_0x5f4841=_0x36de6c['isFunction'](_0x3464bb);
if(_0x5f4841||0x1<_0x12fd75&&'string'==typeof _0x3464bb&&!_0x2779de['checkClone']&&_0x56ab35['test'](_0x3464bb))return _0xf2e550['each'](function(_0x3f2d42){
var _0x2904a3=_0xf2e550['eq'](_0x3f2d42);
_0x5f4841&&(_0x2b70d6[0x0]=_0x3464bb['call'](this,_0x3f2d42,_0x2904a3['html']()));
_0x2407d9(_0x2904a3,_0x2b70d6,_0xac72a1,_0x18f576);

});
if(_0x12fd75&&(_0x5c666e=_0xd4176b(_0x2b70d6,_0xf2e550[0x0]['ownerDocument'],!0x1,_0xf2e550,_0x18f576),_0x2a0ad3=_0x5c666e['firstChild'],0x1===_0x5c666e['childNodes']['length']&&(_0x5c666e=_0x2a0ad3),_0x2a0ad3||_0x18f576)){
_0x2a0ad3=_0x36de6c['map'](_0x47ee06(_0x5c666e,'script'),_0x36433f);
for(_0x3590e9=_0x2a0ad3['length'];
_0xc698f6<_0x12fd75;
_0xc698f6++)_0x5bea6a=_0x5c666e,_0xc698f6!==_0x1b653c&&(_0x5bea6a=_0x36de6c['clone'](_0x5bea6a,!0x0,!0x0),_0x3590e9&&_0x36de6c['merge'](_0x2a0ad3,_0x47ee06(_0x5bea6a,'script'))),_0xac72a1['call'](_0xf2e550[_0xc698f6],_0x5bea6a,_0xc698f6);
if(_0x3590e9){
_0x5c666e=_0x2a0ad3[_0x2a0ad3['length']-0x1]['ownerDocument'];
_0x36de6c['map'](_0x2a0ad3,_0x5095b8);
for(_0xc698f6=0x0;
_0xc698f6<_0x3590e9;
_0xc698f6++)_0x5bea6a=_0x2a0ad3[_0xc698f6],_0x165c1c['test'](_0x5bea6a['type']||'')&&!_0xff3d0a['access'](_0x5bea6a,'globalEval')&&_0x36de6c['contains'](_0x5c666e,_0x5bea6a)&&(_0x5bea6a['src']?_0x36de6c['_evalUrl']&&_0x36de6c['_evalUrl'](_0x5bea6a['src']):_0x5c469d(_0x5bea6a['textContent']['replace'](_0x586ee7,''),_0x5c666e));

}
}return _0xf2e550;

}function _0x4da45f(_0x231601,_0x1ca4b1,_0x570b30){
for(var _0x10f63d=_0x1ca4b1?_0x36de6c['filter'](_0x1ca4b1,_0x231601):_0x231601,_0x4aa016=0x0;
null!=(_0x1ca4b1=_0x10f63d[_0x4aa016]);
_0x4aa016++)_0x570b30||0x1!==_0x1ca4b1['nodeType']||_0x36de6c['cleanData'](_0x47ee06(_0x1ca4b1)),_0x1ca4b1['parentNode']&&(_0x570b30&&_0x36de6c['contains'](_0x1ca4b1['ownerDocument'],_0x1ca4b1)&&_0x48a142(_0x47ee06(_0x1ca4b1,'script')),_0x1ca4b1['parentNode']['removeChild'](_0x1ca4b1));
return _0x231601;

}function _0x24fe19(_0x163518,_0x2c8eb7,_0x1df336){
var _0x330bf1,_0xba7d9a,_0x5ae368,_0x260cda,_0x42af03=_0x163518['style'];
return _0x1df336=_0x1df336||_0x4b1764(_0x163518),_0x1df336&&(_0x260cda=_0x1df336['getPropertyValue'](_0x2c8eb7)||_0x1df336[_0x2c8eb7],''!==_0x260cda||_0x36de6c['contains'](_0x163518['ownerDocument'],_0x163518)||(_0x260cda=_0x36de6c['style'](_0x163518,_0x2c8eb7)),!_0x2779de['pixelMarginRight']()&&_0x5cfcb7['test'](_0x260cda)&&_0x5b9d91['test'](_0x2c8eb7)&&(_0x330bf1=_0x42af03['width'],_0xba7d9a=_0x42af03['minWidth'],_0x5ae368=_0x42af03['maxWidth'],_0x42af03['minWidth']=_0x42af03['maxWidth']=_0x42af03['width']=_0x260cda,_0x260cda=_0x1df336['width'],_0x42af03['width']=_0x330bf1,_0x42af03['minWidth']=_0xba7d9a,_0x42af03['maxWidth']=_0x5ae368)),void 0x0!==_0x260cda?_0x260cda+'':_0x260cda;

}function _0x40deaa(_0x46d386,_0x3a9b69){
return{
'get':function(){
return _0x46d386()?void delete this['get']:(this['get']=_0x3a9b69)['apply'](this,arguments);

}
};

}function _0x1c7ad8(_0x147c87){
var _0x43c8aa=_0x36de6c['cssProps'][_0x147c87];
if(!_0x43c8aa){
var _0x43c8aa=_0x36de6c['cssProps'],_0xd6a183;
_0x2866fb:if(_0xd6a183=_0x147c87,!(_0xd6a183 in _0x28fa84)){
for(var _0x170e93=_0xd6a183[0x0]['toUpperCase']()+_0xd6a183['slice'](0x1),_0x42c900=_0x3354ec['length'];
_0x42c900--;
)if(_0xd6a183=_0x3354ec[_0x42c900]+_0x170e93,_0xd6a183 in _0x28fa84)break _0x2866fb;
_0xd6a183=void 0x0;

}_0x43c8aa=_0x43c8aa[_0x147c87]=_0xd6a183||_0x147c87;

}return _0x43c8aa;

}function _0x130d38(_0x2f3e81,_0x34a91e,_0x3be605){
return(_0x2f3e81=_0x5707c4['exec'](_0x34a91e))?Math['max'](0x0,_0x2f3e81[0x2]-(_0x3be605||0x0))+(_0x2f3e81[0x3]||'px'):_0x34a91e;

}function _0x2dea00(_0x10352e,_0x3a3f90,_0x4c727d,_0x36577c,_0x5dc045){
var _0x5f5168=0x0;
for(_0x3a3f90=_0x4c727d===(_0x36577c?'border':'content')?0x4:'width'===_0x3a3f90?0x1:0x0;
0x4>_0x3a3f90;
_0x3a3f90+=0x2)'margin'===_0x4c727d&&(_0x5f5168+=_0x36de6c['css'](_0x10352e,_0x4c727d+_0x288228[_0x3a3f90],!0x0,_0x5dc045)),_0x36577c?('content'===_0x4c727d&&(_0x5f5168-=_0x36de6c['css'](_0x10352e,'padding'+_0x288228[_0x3a3f90],!0x0,_0x5dc045)),'margin'!==_0x4c727d&&(_0x5f5168-=_0x36de6c['css'](_0x10352e,'border'+_0x288228[_0x3a3f90]+'Width',!0x0,_0x5dc045))):(_0x5f5168+=_0x36de6c['css'](_0x10352e,'padding'+_0x288228[_0x3a3f90],!0x0,_0x5dc045),'padding'!==_0x4c727d&&(_0x5f5168+=_0x36de6c['css'](_0x10352e,'border'+_0x288228[_0x3a3f90]+'Width',!0x0,_0x5dc045)));
return _0x5f5168;

}function _0x40f9b7(_0x1d3a28,_0x2672aa,_0x252843){
var _0xbab065,_0x3102a7=_0x4b1764(_0x1d3a28),_0x5cc2bd=_0x24fe19(_0x1d3a28,_0x2672aa,_0x3102a7),_0x32e85e='border-box'===_0x36de6c['css'](_0x1d3a28,'boxSizing',!0x1,_0x3102a7);
return _0x5cfcb7['test'](_0x5cc2bd)?_0x5cc2bd:(_0xbab065=_0x32e85e&&(_0x2779de['boxSizingReliable']()||_0x5cc2bd===_0x1d3a28['style'][_0x2672aa]),'auto'===_0x5cc2bd&&(_0x5cc2bd=_0x1d3a28['offset'+_0x2672aa[0x0]['toUpperCase']()+_0x2672aa['slice'](0x1)]),_0x5cc2bd=parseFloat(_0x5cc2bd)||0x0,_0x5cc2bd+_0x2dea00(_0x1d3a28,_0x2672aa,_0x252843||(_0x32e85e?'border':'content'),_0xbab065,_0x3102a7)+'px');

}function _0x477a13(_0x4f274d,_0x77f993,_0x5252fc,_0x34a96a,_0x2cc1ae){
return new _0x477a13['prototype']['init'](_0x4f274d,_0x77f993,_0x5252fc,_0x34a96a,_0x2cc1ae);

}function _0x3b2db1(){
_0x6b3237&&(!0x1===_0x4c3006['hidden']&&_0x490376['requestAnimationFrame']?_0x490376['requestAnimationFrame'](_0x3b2db1):_0x490376['setTimeout'](_0x3b2db1,_0x36de6c['fx']['interval']),_0x36de6c['fx']['tick']());

}function _0x108b22(){
return _0x490376['setTimeout'](function(){
_0x393faa=void 0x0;

}),_0x393faa=_0x36de6c['now']();

}function _0x3fc2e1(_0x36add3,_0x2c1228){
var _0x595903,_0x375868=0x0,_0x3cd476={
'height':_0x36add3
};
for(_0x2c1228=_0x2c1228?0x1:0x0;
0x4>_0x375868;
_0x375868+=0x2-_0x2c1228)_0x595903=_0x288228[_0x375868],_0x3cd476['margin'+_0x595903]=_0x3cd476['padding'+_0x595903]=_0x36add3;
return _0x2c1228&&(_0x3cd476['opacity']=_0x3cd476['width']=_0x36add3),_0x3cd476;

}function _0x49769e(_0x13bc03,_0x1517dc,_0x1ac512){
for(var _0x118dfa,_0x369a90=(_0x183d05['tweeners'][_0x1517dc]||[])['concat'](_0x183d05['tweeners']['*']),_0x439779=0x0,_0x276af3=_0x369a90['length'];
_0x439779<_0x276af3;
_0x439779++)if(_0x118dfa=_0x369a90[_0x439779]['call'](_0x1ac512,_0x1517dc,_0x13bc03))return _0x118dfa;

}function _0x183d05(_0x1ebe68,_0x20dbad,_0x4d923e){
var _0x5c9692,_0x3b9438,_0x1ab415=0x0,_0x3fddbe=_0x183d05['prefilters']['length'],_0x323745=_0x36de6c['Deferred']()['always'](function(){
delete _0x25850e['elem'];

}),_0x25850e=function(){
if(_0x3b9438)return!0x1;
for(var _0x35af79=_0x393faa||_0x108b22(),_0x35af79=Math['max'](0x0,_0x500e9a['startTime']+_0x500e9a['duration']-_0x35af79),_0x71f131=0x1-(_0x35af79/_0x500e9a['duration']||0x0),_0x33339b=0x0,_0x45e9bf=_0x500e9a['tweens']['length'];
_0x33339b<_0x45e9bf;
_0x33339b++)_0x500e9a['tweens'][_0x33339b]['run'](_0x71f131);
return _0x323745['notifyWith'](_0x1ebe68,[_0x500e9a,_0x71f131,_0x35af79]),0x1>_0x71f131&&_0x45e9bf?_0x35af79:(_0x45e9bf||_0x323745['notifyWith'](_0x1ebe68,[_0x500e9a,0x1,0x0]),_0x323745['resolveWith'](_0x1ebe68,[_0x500e9a]),!0x1);

},_0x500e9a=_0x323745['promise']({
'elem':_0x1ebe68,'props':_0x36de6c['extend']({

},_0x20dbad),'opts':_0x36de6c['extend'](!0x0,{
'specialEasing':{

},'easing':_0x36de6c['easing']['_default']
},_0x4d923e),'originalProperties':_0x20dbad,'originalOptions':_0x4d923e,'startTime':_0x393faa||_0x108b22(),'duration':_0x4d923e['duration'],'tweens':[],'createTween':function(_0x554b80,_0x598d68){
var _0xc348cd=_0x36de6c['Tween'](_0x1ebe68,_0x500e9a['opts'],_0x554b80,_0x598d68,_0x500e9a['opts']['specialEasing'][_0x554b80]||_0x500e9a['opts']['easing']);
return _0x500e9a['tweens']['push'](_0xc348cd),_0xc348cd;

},'stop':function(_0x59ded1){
var _0x452b25=0x0,_0x59e58e=_0x59ded1?_0x500e9a['tweens']['length']:0x0;
if(_0x3b9438)return this;
for(_0x3b9438=!0x0;
_0x452b25<_0x59e58e;
_0x452b25++)_0x500e9a['tweens'][_0x452b25]['run'](0x1);
return _0x59ded1?(_0x323745['notifyWith'](_0x1ebe68,[_0x500e9a,0x1,0x0]),_0x323745['resolveWith'](_0x1ebe68,[_0x500e9a,_0x59ded1])):_0x323745['rejectWith'](_0x1ebe68,[_0x500e9a,_0x59ded1]),this;

}
});
_0x20dbad=_0x500e9a['props'];
_0x4d923e=_0x500e9a['opts']['specialEasing'];
var _0x10edcc,_0x135927,_0x2ce014,_0x44e85d;
for(_0x5c9692 in _0x20dbad)if(_0x10edcc=_0x36de6c['camelCase'](_0x5c9692),_0x135927=_0x4d923e[_0x10edcc],_0x2ce014=_0x20dbad[_0x5c9692],Array['isArray'](_0x2ce014)&&(_0x135927=_0x2ce014[0x1],_0x2ce014=_0x20dbad[_0x5c9692]=_0x2ce014[0x0]),_0x5c9692!==_0x10edcc&&(_0x20dbad[_0x10edcc]=_0x2ce014,delete _0x20dbad[_0x5c9692]),_0x44e85d=_0x36de6c['cssHooks'][_0x10edcc],_0x44e85d&&'expand'in _0x44e85d)for(_0x5c9692 in(_0x2ce014=_0x44e85d['expand'](_0x2ce014),delete _0x20dbad[_0x10edcc],_0x2ce014))_0x5c9692 in _0x20dbad||(_0x20dbad[_0x5c9692]=_0x2ce014[_0x5c9692],_0x4d923e[_0x5c9692]=_0x135927);
else _0x4d923e[_0x10edcc]=_0x135927;
for(;
_0x1ab415<_0x3fddbe;
_0x1ab415++)if(_0x5c9692=_0x183d05['prefilters'][_0x1ab415]['call'](_0x500e9a,_0x1ebe68,_0x20dbad,_0x500e9a['opts']))return _0x36de6c['isFunction'](_0x5c9692['stop'])&&(_0x36de6c['_queueHooks'](_0x500e9a['elem'],_0x500e9a['opts']['queue'])['stop']=_0x36de6c['proxy'](_0x5c9692['stop'],_0x5c9692)),_0x5c9692;
return _0x36de6c['map'](_0x20dbad,_0x49769e,_0x500e9a),_0x36de6c['isFunction'](_0x500e9a['opts']['start'])&&_0x500e9a['opts']['start']['call'](_0x1ebe68,_0x500e9a),_0x500e9a['progress'](_0x500e9a['opts']['progress'])['done'](_0x500e9a['opts']['done'],_0x500e9a['opts']['complete'])['fail'](_0x500e9a['opts']['fail'])['always'](_0x500e9a['opts']['always']),_0x36de6c['fx']['timer'](_0x36de6c['extend'](_0x25850e,{
'elem':_0x1ebe68,'anim':_0x500e9a,'queue':_0x500e9a['opts']['queue']
})),_0x500e9a;

}function _0x4a1c83(_0x44e7a6){
return(_0x44e7a6['match'](_0x2d65c3)||[])['join']('\x20');

}function _0x2657b5(_0x424db8){
return _0x424db8['getAttribute']&&_0x424db8['getAttribute']('class')||'';

}function _0x354566(_0x7fb553,_0x5d8852,_0x15b155,_0x177da1){
var _0x5e2229;
if(Array['isArray'](_0x5d8852))_0x36de6c['each'](_0x5d8852,function(_0x3c34d6,_0x2b4e83){
_0x15b155||_0x1a7fb7['test'](_0x7fb553)?_0x177da1(_0x7fb553,_0x2b4e83):_0x354566(_0x7fb553+'['+('object'==typeof _0x2b4e83&&null!=_0x2b4e83?_0x3c34d6:'')+']',_0x2b4e83,_0x15b155,_0x177da1);

});
else if(_0x15b155||'object'!==_0x36de6c['type'](_0x5d8852))_0x177da1(_0x7fb553,_0x5d8852);
else for(_0x5e2229 in _0x5d8852)_0x354566(_0x7fb553+'['+_0x5e2229+']',_0x5d8852[_0x5e2229],_0x15b155,_0x177da1);

}function _0x77f3d0(_0x36d3fa){
return function(_0x1ace0a,_0x33b1af){
'string'!=typeof _0x1ace0a&&(_0x33b1af=_0x1ace0a,_0x1ace0a='*');
var _0x4a92ae,_0x31dd5b=0x0,_0x1083e0=_0x1ace0a['toLowerCase']()['match'](_0x2d65c3)||[];
if(_0x36de6c['isFunction'](_0x33b1af))for(;
_0x4a92ae=_0x1083e0[_0x31dd5b++];
)'+'===_0x4a92ae[0x0]?(_0x4a92ae=_0x4a92ae['slice'](0x1)||'*',(_0x36d3fa[_0x4a92ae]=_0x36d3fa[_0x4a92ae]||[])['unshift'](_0x33b1af)):(_0x36d3fa[_0x4a92ae]=_0x36d3fa[_0x4a92ae]||[])['push'](_0x33b1af);

};

}function _0x469734(_0x3ad4f6,_0x2f6fa1,_0x540bd4,_0x3cc38e){
function _0x21b7b5(_0xfc9504){
var _0x41a8c5;
return _0xe84c68[_0xfc9504]=!0x0,_0x36de6c['each'](_0x3ad4f6[_0xfc9504]||[],function(_0x163952,_0x3734e7){
var _0x34f3ce=_0x3734e7(_0x2f6fa1,_0x540bd4,_0x3cc38e);
return'string'!=typeof _0x34f3ce||_0x2099e1||_0xe84c68[_0x34f3ce]?_0x2099e1?!(_0x41a8c5=_0x34f3ce):void 0x0:(_0x2f6fa1['dataTypes']['unshift'](_0x34f3ce),_0x21b7b5(_0x34f3ce),!0x1);

}),_0x41a8c5;

}var _0xe84c68={

},_0x2099e1=_0x3ad4f6===_0x315937;
return _0x21b7b5(_0x2f6fa1['dataTypes'][0x0])||!_0xe84c68['*']&&_0x21b7b5('*');

}function _0x2af3cb(_0x10eb99,_0x3347bf){
var _0x4323ac,_0x4efbbd,_0x39c0d4=_0x36de6c['ajaxSettings']['flatOptions']||{

};
for(_0x4323ac in _0x3347bf)void 0x0!==_0x3347bf[_0x4323ac]&&((_0x39c0d4[_0x4323ac]?_0x10eb99:_0x4efbbd||(_0x4efbbd={

}))[_0x4323ac]=_0x3347bf[_0x4323ac]);
return _0x4efbbd&&_0x36de6c['extend'](!0x0,_0x10eb99,_0x4efbbd),_0x10eb99;

}var _0x226a39=[],_0x4c3006=_0x490376['document'],_0x985bd7=Object['getPrototypeOf'],_0x196e3a=_0x226a39['slice'],_0x541fc7=_0x226a39['concat'],_0x1c043b=_0x226a39['push'],_0x487b5a=_0x226a39['indexOf'],_0x479d50={

},_0x132a2c=_0x479d50['toString'],_0x5ba795=_0x479d50['hasOwnProperty'],_0x3044be=_0x5ba795['toString'],_0x11ecfb=_0x3044be['call'](Object),_0x2779de={

},_0x36de6c=function(_0x4aeb5b,_0x20e68c){
return new _0x36de6c['fn']['init'](_0x4aeb5b,_0x20e68c);

},_0x3386fe=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x34ee57=/^-ms-/,_0x31f21a=/-([a-z])/g,_0x22581f=function(_0xb6d1de,_0x478f1a){
return _0x478f1a['toUpperCase']();

};
_0x36de6c['fn']=_0x36de6c['prototype']={
'jquery':'3.2.1','constructor':_0x36de6c,'length':0x0,'toArray':function(){
return _0x196e3a['call'](this);

},'get':function(_0x3c51b1){
return null==_0x3c51b1?_0x196e3a['call'](this):0x0>_0x3c51b1?this[_0x3c51b1+this['length']]:this[_0x3c51b1];

},'pushStack':function(_0x5f431d){
_0x5f431d=_0x36de6c['merge'](this['constructor'](),_0x5f431d);
return _0x5f431d['prevObject']=this,_0x5f431d;

},'each':function(_0x27fed0){
return _0x36de6c['each'](this,_0x27fed0);

},'map':function(_0x1d4e88){
return this['pushStack'](_0x36de6c['map'](this,function(_0x209750,_0x5194d2){
return _0x1d4e88['call'](_0x209750,_0x5194d2,_0x209750);

}));

},'slice':function(){
return this['pushStack'](_0x196e3a['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x1b5bca){
var _0x27174f=this['length'];
_0x1b5bca=+_0x1b5bca+(0x0>_0x1b5bca?_0x27174f:0x0);
return this['pushStack'](0x0<=_0x1b5bca&&_0x1b5bca<_0x27174f?[this[_0x1b5bca]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x1c043b,'sort':_0x226a39['sort'],'splice':_0x226a39['splice']
};
_0x36de6c['extend']=_0x36de6c['fn']['extend']=function(){
var _0xf4e4c9,_0x544408,_0xd45466,_0x3989b3,_0xb4ae7b,_0x21f295,_0xe4f62f=arguments[0x0]||{

},_0x39ef70=0x1,_0x352221=arguments['length'],_0x23a5cf=!0x1;
'boolean'==typeof _0xe4f62f&&(_0x23a5cf=_0xe4f62f,_0xe4f62f=arguments[_0x39ef70]||{

},_0x39ef70++);
'object'==typeof _0xe4f62f||_0x36de6c['isFunction'](_0xe4f62f)||(_0xe4f62f={

});
for(_0x39ef70===_0x352221&&(_0xe4f62f=this,_0x39ef70--);
_0x39ef70<_0x352221;
_0x39ef70++)if(null!=(_0xf4e4c9=arguments[_0x39ef70]))for(_0x544408 in _0xf4e4c9)_0xd45466=_0xe4f62f[_0x544408],_0x3989b3=_0xf4e4c9[_0x544408],_0xe4f62f!==_0x3989b3&&(_0x23a5cf&&_0x3989b3&&(_0x36de6c['isPlainObject'](_0x3989b3)||(_0xb4ae7b=Array['isArray'](_0x3989b3)))?(_0xb4ae7b?(_0xb4ae7b=!0x1,_0x21f295=_0xd45466&&Array['isArray'](_0xd45466)?_0xd45466:[]):_0x21f295=_0xd45466&&_0x36de6c['isPlainObject'](_0xd45466)?_0xd45466:{

},_0xe4f62f[_0x544408]=_0x36de6c['extend'](_0x23a5cf,_0x21f295,_0x3989b3)):void 0x0!==_0x3989b3&&(_0xe4f62f[_0x544408]=_0x3989b3));
return _0xe4f62f;

};
_0x36de6c['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0xdae147){
throw Error(_0xdae147);

},'noop':function(){

},'isFunction':function(_0x58f615){
return'function'===_0x36de6c['type'](_0x58f615);

},'isWindow':function(_0x48d54a){
return null!=_0x48d54a&&_0x48d54a===_0x48d54a['window'];

},'isNumeric':function(_0xde22e0){
var _0x20b00b=_0x36de6c['type'](_0xde22e0);
return('number'===_0x20b00b||'string'===_0x20b00b)&&!isNaN(_0xde22e0-parseFloat(_0xde22e0));

},'isPlainObject':function(_0x3bb016){
var _0x2ae51d,_0x56d609;
return!(!_0x3bb016||'[object\x20Object]'!==_0x132a2c['call'](_0x3bb016))&&(!(_0x2ae51d=_0x985bd7(_0x3bb016))||(_0x56d609=_0x5ba795['call'](_0x2ae51d,'constructor')&&_0x2ae51d['constructor'],'function'==typeof _0x56d609&&_0x3044be['call'](_0x56d609)===_0x11ecfb));

},'isEmptyObject':function(_0x17d5c8){
for(var _0x4c0e7e in _0x17d5c8)return!0x1;
return!0x0;

},'type':function(_0x3c5bbd){
return null==_0x3c5bbd?_0x3c5bbd+'':'object'==typeof _0x3c5bbd||'function'==typeof _0x3c5bbd?_0x479d50[_0x132a2c['call'](_0x3c5bbd)]||'object':typeof _0x3c5bbd;

},'globalEval':function(_0x3dcf1f){
_0x5c469d(_0x3dcf1f);

},'camelCase':function(_0x3bcae6){
return _0x3bcae6['replace'](_0x34ee57,'ms-')['replace'](_0x31f21a,_0x22581f);

},'each':function(_0x483ca4,_0x2c81c4){
var _0x7c5a2a,_0xfabf78=0x0;
if(_0x2b8de6(_0x483ca4))for(_0x7c5a2a=_0x483ca4['length'];
_0xfabf78<_0x7c5a2a&&!0x1!==_0x2c81c4['call'](_0x483ca4[_0xfabf78],_0xfabf78,_0x483ca4[_0xfabf78]);
_0xfabf78++);
else for(_0xfabf78 in _0x483ca4)if(!0x1===_0x2c81c4['call'](_0x483ca4[_0xfabf78],_0xfabf78,_0x483ca4[_0xfabf78]))break;
return _0x483ca4;

},'trim':function(_0x122101){
return null==_0x122101?'':(_0x122101+'')['replace'](_0x3386fe,'');

},'makeArray':function(_0x487837,_0x7285c5){
var _0x209179=_0x7285c5||[];
return null!=_0x487837&&(_0x2b8de6(Object(_0x487837))?_0x36de6c['merge'](_0x209179,'string'==typeof _0x487837?[_0x487837]:_0x487837):_0x1c043b['call'](_0x209179,_0x487837)),_0x209179;

},'inArray':function(_0x48652e,_0x5a3236,_0x2ef1a8){
return null==_0x5a3236?-0x1:_0x487b5a['call'](_0x5a3236,_0x48652e,_0x2ef1a8);

},'merge':function(_0x28f5c6,_0x283f54){
for(var _0x2cdfd6=+_0x283f54['length'],_0x1cbcd2=0x0,_0x22f044=_0x28f5c6['length'];
_0x1cbcd2<_0x2cdfd6;
_0x1cbcd2++)_0x28f5c6[_0x22f044++]=_0x283f54[_0x1cbcd2];
return _0x28f5c6['length']=_0x22f044,_0x28f5c6;

},'grep':function(_0x6f18ba,_0x2b4411,_0x17d473){
for(var _0x4dc0a7=[],_0x36c9c6=0x0,_0x4cbd61=_0x6f18ba['length'],_0x3258bc=!_0x17d473;
_0x36c9c6<_0x4cbd61;
_0x36c9c6++)_0x17d473=!_0x2b4411(_0x6f18ba[_0x36c9c6],_0x36c9c6),_0x17d473!==_0x3258bc&&_0x4dc0a7['push'](_0x6f18ba[_0x36c9c6]);
return _0x4dc0a7;

},'map':function(_0x705f8d,_0x31a0d2,_0x242d12){
var _0x441aae,_0x568463,_0x402bf9=0x0,_0xf31988=[];
if(_0x2b8de6(_0x705f8d))for(_0x441aae=_0x705f8d['length'];
_0x402bf9<_0x441aae;
_0x402bf9++)_0x568463=_0x31a0d2(_0x705f8d[_0x402bf9],_0x402bf9,_0x242d12),null!=_0x568463&&_0xf31988['push'](_0x568463);
else for(_0x402bf9 in _0x705f8d)_0x568463=_0x31a0d2(_0x705f8d[_0x402bf9],_0x402bf9,_0x242d12),null!=_0x568463&&_0xf31988['push'](_0x568463);
return _0x541fc7['apply']([],_0xf31988);

},'guid':0x1,'proxy':function(_0x42e709,_0xde3b04){
var _0x56f2e2,_0x3398c8,_0x2149ec;
if('string'==typeof _0xde3b04&&(_0x56f2e2=_0x42e709[_0xde3b04],_0xde3b04=_0x42e709,_0x42e709=_0x56f2e2),_0x36de6c['isFunction'](_0x42e709))return _0x3398c8=_0x196e3a['call'](arguments,0x2),_0x2149ec=function(){
return _0x42e709['apply'](_0xde3b04||this,_0x3398c8['concat'](_0x196e3a['call'](arguments)));

},_0x2149ec['guid']=_0x42e709['guid']=_0x42e709['guid']||_0x36de6c['guid']++,_0x2149ec;

},'now':Date['now'],'support':_0x2779de
});
'function'==typeof Symbol&&(_0x36de6c['fn'][Symbol['iterator']]=_0x226a39[Symbol['iterator']]);
_0x36de6c['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x36991e,_0x18eaa9){
_0x479d50['[object\x20'+_0x18eaa9+']']=_0x18eaa9['toLowerCase']();

});
var _0x2af51b,_0xa1e571=_0x490376,_0x330227=function(_0x21f58b,_0x3d7c5f,_0x2ab0cd,_0x1aacaf){
var _0x4bcece,_0x487c37,_0xa4d2eb,_0x3d755c,_0x2d045b,_0x1ec27c=_0x3d7c5f&&_0x3d7c5f['ownerDocument'],_0x8a4c2b=_0x3d7c5f?_0x3d7c5f['nodeType']:0x9;
if(_0x2ab0cd=_0x2ab0cd||[],'string'!=typeof _0x21f58b||!_0x21f58b||0x1!==_0x8a4c2b&&0x9!==_0x8a4c2b&&0xb!==_0x8a4c2b)return _0x2ab0cd;
if(!_0x1aacaf&&((_0x3d7c5f?_0x3d7c5f['ownerDocument']||_0x3d7c5f:_0x9c8e90)!==_0x4cc64b&&_0x14bddf(_0x3d7c5f),_0x3d7c5f=_0x3d7c5f||_0x4cc64b,_0x250645)){
if(0xb!==_0x8a4c2b&&(_0x3d755c=_0x4707b0['exec'](_0x21f58b)))if(_0x4bcece=_0x3d755c[0x1])if(0x9===_0x8a4c2b){
if(!(_0x487c37=_0x3d7c5f['getElementById'](_0x4bcece)))return _0x2ab0cd;
if(_0x487c37['id']===_0x4bcece)return _0x2ab0cd['push'](_0x487c37),_0x2ab0cd;

}else{
if(_0x1ec27c&&(_0x487c37=_0x1ec27c['getElementById'](_0x4bcece))&&_0x42809a(_0x3d7c5f,_0x487c37)&&_0x487c37['id']===_0x4bcece)return _0x2ab0cd['push'](_0x487c37),_0x2ab0cd;

}else{
if(_0x3d755c[0x2])return _0x6e2c30['apply'](_0x2ab0cd,_0x3d7c5f['getElementsByTagName'](_0x21f58b)),_0x2ab0cd;
if((_0x4bcece=_0x3d755c[0x3])&&_0x4f6ed5['getElementsByClassName']&&_0x3d7c5f['getElementsByClassName'])return _0x6e2c30['apply'](_0x2ab0cd,_0x3d7c5f['getElementsByClassName'](_0x4bcece)),_0x2ab0cd;

}if(_0x4f6ed5['qsa']&&!_0x834dcc[_0x21f58b+'\x20']&&(!_0x3c75c4||!_0x3c75c4['test'](_0x21f58b))){
if(0x1!==_0x8a4c2b)_0x1ec27c=_0x3d7c5f,_0x2d045b=_0x21f58b;
else if('object'!==_0x3d7c5f['nodeName']['toLowerCase']()){
(_0xa4d2eb=_0x3d7c5f['getAttribute']('id'))?_0xa4d2eb=_0xa4d2eb['replace'](_0x345b39,_0x20f40b):_0x3d7c5f['setAttribute']('id',_0xa4d2eb=_0x581280);
_0x487c37=_0x58e03b(_0x21f58b);
for(_0x4bcece=_0x487c37['length'];
_0x4bcece--;
)_0x487c37[_0x4bcece]='#'+_0xa4d2eb+'\x20'+_0x3fb9d5(_0x487c37[_0x4bcece]);
_0x2d045b=_0x487c37['join'](',');
_0x1ec27c=_0x883e92['test'](_0x21f58b)&&_0x4e01c1(_0x3d7c5f['parentNode'])||_0x3d7c5f;

}if(_0x2d045b)try{
return _0x6e2c30['apply'](_0x2ab0cd,_0x1ec27c['querySelectorAll'](_0x2d045b)),_0x2ab0cd;

}catch(_0x1d24d0){

}finally{
_0xa4d2eb===_0x581280&&_0x3d7c5f['removeAttribute']('id');

}
}
}return _0x880fa2(_0x21f58b['replace'](_0xf0f4eb,'$1'),_0x3d7c5f,_0x2ab0cd,_0x1aacaf);

},_0x3ef4d3=function(){
function _0x260786(_0x5a4c9f,_0x5ec001){
return _0x4c0b1c['push'](_0x5a4c9f+'\x20')>_0x448a1f['cacheLength']&&delete _0x260786[_0x4c0b1c['shift']()],_0x260786[_0x5a4c9f+'\x20']=_0x5ec001;

}var _0x4c0b1c=[];
return _0x260786;

},_0xbf6fdc=function(_0x115a55){
return _0x115a55[_0x581280]=!0x0,_0x115a55;

},_0x256514=function(_0x52280d){
var _0x4d2fa6=_0x4cc64b['createElement']('fieldset');
try{
return!!_0x52280d(_0x4d2fa6);

}catch(_0x3af7bc){
return!0x1;

}finally{
_0x4d2fa6['parentNode']&&_0x4d2fa6['parentNode']['removeChild'](_0x4d2fa6);

}
},_0x403382=function(_0x95a371,_0x20db23){
for(var _0x506076=_0x95a371['split']('|'),_0x111cf0=_0x506076['length'];
_0x111cf0--;
)_0x448a1f['attrHandle'][_0x506076[_0x111cf0]]=_0x20db23;

},_0x3d53ed=function(_0x58e7db,_0x4638a4){
var _0x28769d=_0x4638a4&&_0x58e7db,_0x21e930=_0x28769d&&0x1===_0x58e7db['nodeType']&&0x1===_0x4638a4['nodeType']&&_0x58e7db['sourceIndex']-_0x4638a4['sourceIndex'];
if(_0x21e930)return _0x21e930;
if(_0x28769d)for(;
_0x28769d=_0x28769d['nextSibling'];
)if(_0x28769d===_0x4638a4)return-0x1;
return _0x58e7db?0x1:-0x1;

},_0x32d226=function(_0x22f0b8){
return function(_0x1dc92b){
return'input'===_0x1dc92b['nodeName']['toLowerCase']()&&_0x1dc92b['type']===_0x22f0b8;

};

},_0x202a62=function(_0x2c4996){
return function(_0x2431ef){
var _0x5ca529=_0x2431ef['nodeName']['toLowerCase']();
return('input'===_0x5ca529||'button'===_0x5ca529)&&_0x2431ef['type']===_0x2c4996;

};

},_0x3d1833=function(_0x49862c){
return function(_0x161901){
return'form'in _0x161901?_0x161901['parentNode']&&!0x1===_0x161901['disabled']?'label'in _0x161901?'label'in _0x161901['parentNode']?_0x161901['parentNode']['disabled']===_0x49862c:_0x161901['disabled']===_0x49862c:_0x161901['isDisabled']===_0x49862c||_0x161901['isDisabled']!==!_0x49862c&&_0x529e5c(_0x161901)===_0x49862c:_0x161901['disabled']===_0x49862c:'label'in _0x161901&&_0x161901['disabled']===_0x49862c;

};

},_0x45c126=function(_0x3a02b7){
return _0xbf6fdc(function(_0x29d57e){
return _0x29d57e=+_0x29d57e,_0xbf6fdc(function(_0x5b5fca,_0x4c6b49){
for(var _0x1b9288,_0x4b5851=_0x3a02b7([],_0x5b5fca['length'],_0x29d57e),_0x2264f1=_0x4b5851['length'];
_0x2264f1--;
)_0x5b5fca[_0x1b9288=_0x4b5851[_0x2264f1]]&&(_0x5b5fca[_0x1b9288]=!(_0x4c6b49[_0x1b9288]=_0x5b5fca[_0x1b9288]));

});

});

},_0x4e01c1=function(_0x2e5b41){
return _0x2e5b41&&'undefined'!=typeof _0x2e5b41['getElementsByTagName']&&_0x2e5b41;

},_0x53f1d1=function(){

},_0x3fb9d5=function(_0xa4c8){
for(var _0x324108=0x0,_0x5f4e55=_0xa4c8['length'],_0x317451='';
_0x324108<_0x5f4e55;
_0x324108++)_0x317451+=_0xa4c8[_0x324108]['value'];
return _0x317451;

},_0x353443=function(_0x2ca451,_0x33221e,_0x1d5be0){
var _0x768fe1=_0x33221e['dir'],_0x3c0954=_0x33221e['next'],_0x359222=_0x3c0954||_0x768fe1,_0x122829=_0x1d5be0&&'parentNode'===_0x359222,_0x1a127a=_0x5cc911++;
return _0x33221e['first']?function(_0x45503b,_0x19fb7d,_0x2d8185){
for(;
_0x45503b=_0x45503b[_0x768fe1];
)if(0x1===_0x45503b['nodeType']||_0x122829)return _0x2ca451(_0x45503b,_0x19fb7d,_0x2d8185);
return!0x1;

}:function(_0x417efd,_0xfd4447,_0x242f3a){
var _0x395910,_0x2be147,_0x52e67b,_0x5991c9=[_0xd86729,_0x1a127a];
if(_0x242f3a)for(;
_0x417efd=_0x417efd[_0x768fe1];
){
if((0x1===_0x417efd['nodeType']||_0x122829)&&_0x2ca451(_0x417efd,_0xfd4447,_0x242f3a))return!0x0;

}else for(;
_0x417efd=_0x417efd[_0x768fe1];
)if(0x1===_0x417efd['nodeType']||_0x122829)if(_0x52e67b=_0x417efd[_0x581280]||(_0x417efd[_0x581280]={

}),_0x2be147=_0x52e67b[_0x417efd['uniqueID']]||(_0x52e67b[_0x417efd['uniqueID']]={

}),_0x3c0954&&_0x3c0954===_0x417efd['nodeName']['toLowerCase']())_0x417efd=_0x417efd[_0x768fe1]||_0x417efd;
else{
if((_0x395910=_0x2be147[_0x359222])&&_0x395910[0x0]===_0xd86729&&_0x395910[0x1]===_0x1a127a)return _0x5991c9[0x2]=_0x395910[0x2];
if(_0x2be147[_0x359222]=_0x5991c9,_0x5991c9[0x2]=_0x2ca451(_0x417efd,_0xfd4447,_0x242f3a))return!0x0;

}return!0x1;

};

},_0x188357=function(_0xad62b4){
return 0x1<_0xad62b4['length']?function(_0x393df0,_0x3304f3,_0x41b8a3){
for(var _0x32c352=_0xad62b4['length'];
_0x32c352--;
)if(!_0xad62b4[_0x32c352](_0x393df0,_0x3304f3,_0x41b8a3))return!0x1;
return!0x0;

}:_0xad62b4[0x0];

},_0x3ae50b=function(_0xbf40d4,_0x4149ec,_0x35f7db,_0x4fbd09,_0x2fe7bd){
for(var _0x40605d,_0xec7bed=[],_0x11f181=0x0,_0x1c0355=_0xbf40d4['length'],_0x53803a=null!=_0x4149ec;
_0x11f181<_0x1c0355;
_0x11f181++)(_0x40605d=_0xbf40d4[_0x11f181])&&(_0x35f7db&&!_0x35f7db(_0x40605d,_0x4fbd09,_0x2fe7bd)||(_0xec7bed['push'](_0x40605d),_0x53803a&&_0x4149ec['push'](_0x11f181)));
return _0xec7bed;

},_0xc4f601=function(_0x4f407e,_0x3bc763,_0x2dd08a,_0x515a6b,_0xcc37a0,_0x3e30e9){
return _0x515a6b&&!_0x515a6b[_0x581280]&&(_0x515a6b=_0xc4f601(_0x515a6b)),_0xcc37a0&&!_0xcc37a0[_0x581280]&&(_0xcc37a0=_0xc4f601(_0xcc37a0,_0x3e30e9)),_0xbf6fdc(function(_0x5d6058,_0x257735,_0x5a805b,_0x47e366){
var _0x36b87c,_0xe6e153,_0x3d4f97=[],_0x5e7173=[],_0x455e28=_0x257735['length'],_0x2d5e59;
if(!(_0x2d5e59=_0x5d6058)){
_0x2d5e59=_0x3bc763||'*';
for(var _0x4c3c2e=_0x5a805b['nodeType']?[_0x5a805b]:_0x5a805b,_0x9a3755=[],_0x2233b5=0x0,_0x39cd02=_0x4c3c2e['length'];
_0x2233b5<_0x39cd02;
_0x2233b5++)_0x330227(_0x2d5e59,_0x4c3c2e[_0x2233b5],_0x9a3755);
_0x2d5e59=_0x9a3755;

}_0x2d5e59=!_0x4f407e||!_0x5d6058&&_0x3bc763?_0x2d5e59:_0x3ae50b(_0x2d5e59,_0x3d4f97,_0x4f407e,_0x5a805b,_0x47e366);
_0x4c3c2e=_0x2dd08a?_0xcc37a0||(_0x5d6058?_0x4f407e:_0x455e28||_0x515a6b)?[]:_0x257735:_0x2d5e59;
if(_0x2dd08a&&_0x2dd08a(_0x2d5e59,_0x4c3c2e,_0x5a805b,_0x47e366),_0x515a6b){
_0x36b87c=_0x3ae50b(_0x4c3c2e,_0x5e7173);
_0x515a6b(_0x36b87c,[],_0x5a805b,_0x47e366);
for(_0x5a805b=_0x36b87c['length'];
_0x5a805b--;
)(_0xe6e153=_0x36b87c[_0x5a805b])&&(_0x4c3c2e[_0x5e7173[_0x5a805b]]=!(_0x2d5e59[_0x5e7173[_0x5a805b]]=_0xe6e153));

}if(_0x5d6058){
if(_0xcc37a0||_0x4f407e){
if(_0xcc37a0){
_0x36b87c=[];
for(_0x5a805b=_0x4c3c2e['length'];
_0x5a805b--;
)(_0xe6e153=_0x4c3c2e[_0x5a805b])&&_0x36b87c['push'](_0x2d5e59[_0x5a805b]=_0xe6e153);
_0xcc37a0(null,_0x4c3c2e=[],_0x36b87c,_0x47e366);

}for(_0x5a805b=_0x4c3c2e['length'];
_0x5a805b--;
)(_0xe6e153=_0x4c3c2e[_0x5a805b])&&-0x1<(_0x36b87c=_0xcc37a0?_0x1754a8(_0x5d6058,_0xe6e153):_0x3d4f97[_0x5a805b])&&(_0x5d6058[_0x36b87c]=!(_0x257735[_0x36b87c]=_0xe6e153));

}
}else _0x4c3c2e=_0x3ae50b(_0x4c3c2e===_0x257735?_0x4c3c2e['splice'](_0x455e28,_0x4c3c2e['length']):_0x4c3c2e),_0xcc37a0?_0xcc37a0(null,_0x257735,_0x4c3c2e,_0x47e366):_0x6e2c30['apply'](_0x257735,_0x4c3c2e);

});

},_0x290b67=function(_0x18e506){
var _0x9969a7,_0x3dd791,_0x3073ba,_0x78347f=_0x18e506['length'],_0x3ac7bc=_0x448a1f['relative'][_0x18e506[0x0]['type']];
_0x3dd791=_0x3ac7bc||_0x448a1f['relative']['\x20'];
for(var _0x5691d6=_0x3ac7bc?0x1:0x0,_0x5642e0=_0x353443(function(_0x363cdc){
return _0x363cdc===_0x9969a7;

},_0x3dd791,!0x0),_0x3a9c33=_0x353443(function(_0x3da25a){
return-0x1<_0x1754a8(_0x9969a7,_0x3da25a);

},_0x3dd791,!0x0),_0x1a9d1e=[function(_0x2d53b3,_0x6508d2,_0x622fd1){
_0x2d53b3=!_0x3ac7bc&&(_0x622fd1||_0x6508d2!==_0x88103)||((_0x9969a7=_0x6508d2)['nodeType']?_0x5642e0(_0x2d53b3,_0x6508d2,_0x622fd1):_0x3a9c33(_0x2d53b3,_0x6508d2,_0x622fd1));
return _0x9969a7=null,_0x2d53b3;

}];
_0x5691d6<_0x78347f;
_0x5691d6++)if(_0x3dd791=_0x448a1f['relative'][_0x18e506[_0x5691d6]['type']])_0x1a9d1e=[_0x353443(_0x188357(_0x1a9d1e),_0x3dd791)];
else{
if(_0x3dd791=_0x448a1f['filter'][_0x18e506[_0x5691d6]['type']]['apply'](null,_0x18e506[_0x5691d6]['matches']),_0x3dd791[_0x581280]){
for(_0x3073ba=++_0x5691d6;
_0x3073ba<_0x78347f&&!_0x448a1f['relative'][_0x18e506[_0x3073ba]['type']];
_0x3073ba++);
return _0xc4f601(0x1<_0x5691d6&&_0x188357(_0x1a9d1e),0x1<_0x5691d6&&_0x3fb9d5(_0x18e506['slice'](0x0,_0x5691d6-0x1)['concat']({
'value':'\x20'===_0x18e506[_0x5691d6-0x2]['type']?'*':''
}))['replace'](_0xf0f4eb,'$1'),_0x3dd791,_0x5691d6<_0x3073ba&&_0x290b67(_0x18e506['slice'](_0x5691d6,_0x3073ba)),_0x3073ba<_0x78347f&&_0x290b67(_0x18e506=_0x18e506['slice'](_0x3073ba)),_0x3073ba<_0x78347f&&_0x3fb9d5(_0x18e506));

}_0x1a9d1e['push'](_0x3dd791);

}return _0x188357(_0x1a9d1e);

},_0x5e9e13,_0x4f6ed5,_0x448a1f,_0x157d6a,_0x5c38e5,_0x58e03b,_0x2f446f,_0x880fa2,_0x88103,_0x24a07d,_0x5d4c0d,_0x14bddf,_0x4cc64b,_0x52cb69,_0x250645,_0x3c75c4,_0x20ab95,_0x1723eb,_0x42809a,_0x581280='sizzle'+0x1*new Date(),_0x9c8e90=_0xa1e571['document'],_0xd86729=0x0,_0x5cc911=0x0,_0xb1f6d4=_0x3ef4d3(),_0x973d31=_0x3ef4d3(),_0x834dcc=_0x3ef4d3(),_0x4badba=function(_0x24c951,_0x21c1df){
return _0x24c951===_0x21c1df&&(_0x5d4c0d=!0x0),0x0;

},_0x3a138e={

}['hasOwnProperty'],_0x109483=[],_0x106767=_0x109483['pop'],_0x360834=_0x109483['push'],_0x6e2c30=_0x109483['push'],_0x33e470=_0x109483['slice'],_0x1754a8=function(_0x574db4,_0x32acea){
for(var _0x9a8a60=0x0,_0x370b04=_0x574db4['length'];
_0x9a8a60<_0x370b04;
_0x9a8a60++)if(_0x574db4[_0x9a8a60]===_0x32acea)return _0x9a8a60;
return-0x1;

},_0x1f02b0=/[\x20\t\r\n\f]+/g,_0xf0f4eb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x27b8bf=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x47038c=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x5abce2=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xca72a0=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x130c16=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x132e1f={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x2fa720=/^(?:input|select|textarea|button)$/i,_0x3d3d3d=/^h\d$/i,_0x51bbca=/^[^{
]+\{
\s*\[native \w/,_0x4707b0=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x883e92=/[+~]/,_0x564bdd=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x45359f=function(_0x4f8e7f,_0x1e69f0,_0x3fbf7c){
_0x4f8e7f='0x'+_0x1e69f0-0x10000;
return _0x4f8e7f!==_0x4f8e7f||_0x3fbf7c?_0x1e69f0:0x0>_0x4f8e7f?String['fromCharCode'](_0x4f8e7f+0x10000):String['fromCharCode'](_0x4f8e7f>>0xa|0xd800,0x3ff&_0x4f8e7f|0xdc00);

},_0x345b39=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x20f40b=function(_0x23c9db,_0xf33168){
return _0xf33168?' '===_0x23c9db?'�':_0x23c9db['slice'](0x0,-0x1)+'\x5c'+_0x23c9db['charCodeAt'](_0x23c9db['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x23c9db;

},_0x257b24=function(){
_0x14bddf();

},_0x529e5c=_0x353443(function(_0x1e868f){
return!0x0===_0x1e868f['disabled']&&('form'in _0x1e868f||'label'in _0x1e868f);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x6e2c30['apply'](_0x109483=_0x33e470['call'](_0x9c8e90['childNodes']),_0x9c8e90['childNodes']),_0x109483[_0x9c8e90['childNodes']['length']]['nodeType'];

}catch(_0x56540f){
_0x6e2c30={
'apply':_0x109483['length']?function(_0xf773d1,_0x414faf){
_0x360834['apply'](_0xf773d1,_0x33e470['call'](_0x414faf));

}:function(_0x345a0d,_0x30bd91){
for(var _0x462312=_0x345a0d['length'],_0x54f89a=0x0;
_0x345a0d[_0x462312++]=_0x30bd91[_0x54f89a++];
);
_0x345a0d['length']=_0x462312-0x1;

}
};

}_0x4f6ed5=_0x330227['support']={

};
_0x5c38e5=_0x330227['isXML']=function(_0x3bb256){
_0x3bb256=_0x3bb256&&(_0x3bb256['ownerDocument']||_0x3bb256)['documentElement'];
return!!_0x3bb256&&'HTML'!==_0x3bb256['nodeName'];

};
_0x14bddf=_0x330227['setDocument']=function(_0x3d6f90){
var _0x1f6bb0,_0x454640;
_0x3d6f90=_0x3d6f90?_0x3d6f90['ownerDocument']||_0x3d6f90:_0x9c8e90;
return _0x3d6f90!==_0x4cc64b&&0x9===_0x3d6f90['nodeType']&&_0x3d6f90['documentElement']?(_0x4cc64b=_0x3d6f90,_0x52cb69=_0x4cc64b['documentElement'],_0x250645=!_0x5c38e5(_0x4cc64b),_0x9c8e90!==_0x4cc64b&&(_0x454640=_0x4cc64b['defaultView'])&&_0x454640['top']!==_0x454640&&(_0x454640['addEventListener']?_0x454640['addEventListener']('unload',_0x257b24,!0x1):_0x454640['attachEvent']&&_0x454640['attachEvent']('onunload',_0x257b24)),_0x4f6ed5['attributes']=_0x256514(function(_0x4eb403){
return _0x4eb403['className']='i',!_0x4eb403['getAttribute']('className');

}),_0x4f6ed5['getElementsByTagName']=_0x256514(function(_0xd75669){
return _0xd75669['appendChild'](_0x4cc64b['createComment']('')),!_0xd75669['getElementsByTagName']('*')['length'];

}),_0x4f6ed5['getElementsByClassName']=_0x51bbca['test'](_0x4cc64b['getElementsByClassName']),_0x4f6ed5['getById']=_0x256514(function(_0x533282){
return _0x52cb69['appendChild'](_0x533282)['id']=_0x581280,!_0x4cc64b['getElementsByName']||!_0x4cc64b['getElementsByName'](_0x581280)['length'];

}),_0x4f6ed5['getById']?(_0x448a1f['filter']['ID']=function(_0x565ad3){
var _0x13c622=_0x565ad3['replace'](_0x564bdd,_0x45359f);
return function(_0x48fe4c){
return _0x48fe4c['getAttribute']('id')===_0x13c622;

};

},_0x448a1f['find']['ID']=function(_0xcb576f,_0x4cca09){
if('undefined'!=typeof _0x4cca09['getElementById']&&_0x250645){
var _0x14f7dd=_0x4cca09['getElementById'](_0xcb576f);
return _0x14f7dd?[_0x14f7dd]:[];

}
}):(_0x448a1f['filter']['ID']=function(_0x243b5b){
var _0x30de89=_0x243b5b['replace'](_0x564bdd,_0x45359f);
return function(_0x526264){
return(_0x526264='undefined'!=typeof _0x526264['getAttributeNode']&&_0x526264['getAttributeNode']('id'))&&_0x526264['value']===_0x30de89;

};

},_0x448a1f['find']['ID']=function(_0x5c8375,_0x3b3aa0){
if('undefined'!=typeof _0x3b3aa0['getElementById']&&_0x250645){
var _0x445823,_0x136c84,_0x32b054,_0x51cf46=_0x3b3aa0['getElementById'](_0x5c8375);
if(_0x51cf46){
if(_0x445823=_0x51cf46['getAttributeNode']('id'),_0x445823&&_0x445823['value']===_0x5c8375)return[_0x51cf46];
_0x32b054=_0x3b3aa0['getElementsByName'](_0x5c8375);
for(_0x136c84=0x0;
_0x51cf46=_0x32b054[_0x136c84++];
)if(_0x445823=_0x51cf46['getAttributeNode']('id'),_0x445823&&_0x445823['value']===_0x5c8375)return[_0x51cf46];

}return[];

}
}),_0x448a1f['find']['TAG']=_0x4f6ed5['getElementsByTagName']?function(_0x411168,_0x32529a){
return'undefined'!=typeof _0x32529a['getElementsByTagName']?_0x32529a['getElementsByTagName'](_0x411168):_0x4f6ed5['qsa']?_0x32529a['querySelectorAll'](_0x411168):void 0x0;

}:function(_0x2a5b83,_0x306db6){
var _0x3b5838,_0x589ae0=[],_0x13afe6=0x0,_0x472cba=_0x306db6['getElementsByTagName'](_0x2a5b83);
if('*'===_0x2a5b83){
for(;
_0x3b5838=_0x472cba[_0x13afe6++];
)0x1===_0x3b5838['nodeType']&&_0x589ae0['push'](_0x3b5838);
return _0x589ae0;

}return _0x472cba;

},_0x448a1f['find']['CLASS']=_0x4f6ed5['getElementsByClassName']&&function(_0x1c5577,_0x79b3af){
if('undefined'!=typeof _0x79b3af['getElementsByClassName']&&_0x250645)return _0x79b3af['getElementsByClassName'](_0x1c5577);

},_0x20ab95=[],_0x3c75c4=[],(_0x4f6ed5['qsa']=_0x51bbca['test'](_0x4cc64b['querySelectorAll']))&&(_0x256514(function(_0x15a459){
_0x52cb69['appendChild'](_0x15a459)['innerHTML']='<a\x20id=\x27'+_0x581280+'\x27></a><select\x20id=\x27'+_0x581280+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x15a459['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x3c75c4['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x15a459['querySelectorAll']('[selected]')['length']||_0x3c75c4['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x15a459['querySelectorAll']('[id~='+_0x581280+'-]')['length']||_0x3c75c4['push']('~=');
_0x15a459['querySelectorAll'](':checked')['length']||_0x3c75c4['push'](':checked');
_0x15a459['querySelectorAll']('a#'+_0x581280+'+*')['length']||_0x3c75c4['push']('.#.+[+~]');

}),_0x256514(function(_0x5989e6){
_0x5989e6['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x3c2171=_0x4cc64b['createElement']('input');
_0x3c2171['setAttribute']('type','hidden');
_0x5989e6['appendChild'](_0x3c2171)['setAttribute']('name','D');
_0x5989e6['querySelectorAll']('[name=d]')['length']&&_0x3c75c4['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x5989e6['querySelectorAll'](':enabled')['length']&&_0x3c75c4['push'](':enabled',':disabled');
_0x52cb69['appendChild'](_0x5989e6)['disabled']=!0x0;
0x2!==_0x5989e6['querySelectorAll'](':disabled')['length']&&_0x3c75c4['push'](':enabled',':disabled');
_0x5989e6['querySelectorAll']('*,:x');
_0x3c75c4['push'](',.*:');

})),(_0x4f6ed5['matchesSelector']=_0x51bbca['test'](_0x1723eb=_0x52cb69['matches']||_0x52cb69['webkitMatchesSelector']||_0x52cb69['mozMatchesSelector']||_0x52cb69['oMatchesSelector']||_0x52cb69['msMatchesSelector']))&&_0x256514(function(_0x524dc8){
_0x4f6ed5['disconnectedMatch']=_0x1723eb['call'](_0x524dc8,'*');
_0x1723eb['call'](_0x524dc8,'[s!=\x27\x27]:x');
_0x20ab95['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x3c75c4=_0x3c75c4['length']&&RegExp(_0x3c75c4['join']('|')),_0x20ab95=_0x20ab95['length']&&RegExp(_0x20ab95['join']('|')),_0x1f6bb0=_0x51bbca['test'](_0x52cb69['compareDocumentPosition']),_0x42809a=_0x1f6bb0||_0x51bbca['test'](_0x52cb69['contains'])?function(_0x3ff0db,_0x6c8aa0){
var _0x1d4ab5=0x9===_0x3ff0db['nodeType']?_0x3ff0db['documentElement']:_0x3ff0db,_0x5d6377=_0x6c8aa0&&_0x6c8aa0['parentNode'];
return _0x3ff0db===_0x5d6377||!(!_0x5d6377||0x1!==_0x5d6377['nodeType']||!(_0x1d4ab5['contains']?_0x1d4ab5['contains'](_0x5d6377):_0x3ff0db['compareDocumentPosition']&&0x10&_0x3ff0db['compareDocumentPosition'](_0x5d6377)));

}:function(_0x5e2484,_0x52cbed){
if(_0x52cbed)for(;
_0x52cbed=_0x52cbed['parentNode'];
)if(_0x52cbed===_0x5e2484)return!0x0;
return!0x1;

},_0x4badba=_0x1f6bb0?function(_0x6f716b,_0x52bf63){
if(_0x6f716b===_0x52bf63)return _0x5d4c0d=!0x0,0x0;
var _0x18455c=!_0x6f716b['compareDocumentPosition']-!_0x52bf63['compareDocumentPosition'];
return _0x18455c?_0x18455c:(_0x18455c=(_0x6f716b['ownerDocument']||_0x6f716b)===(_0x52bf63['ownerDocument']||_0x52bf63)?_0x6f716b['compareDocumentPosition'](_0x52bf63):0x1,0x1&_0x18455c||!_0x4f6ed5['sortDetached']&&_0x52bf63['compareDocumentPosition'](_0x6f716b)===_0x18455c?_0x6f716b===_0x4cc64b||_0x6f716b['ownerDocument']===_0x9c8e90&&_0x42809a(_0x9c8e90,_0x6f716b)?-0x1:_0x52bf63===_0x4cc64b||_0x52bf63['ownerDocument']===_0x9c8e90&&_0x42809a(_0x9c8e90,_0x52bf63)?0x1:_0x24a07d?_0x1754a8(_0x24a07d,_0x6f716b)-_0x1754a8(_0x24a07d,_0x52bf63):0x0:0x4&_0x18455c?-0x1:0x1);

}:function(_0x5d9c1e,_0x40245b){
if(_0x5d9c1e===_0x40245b)return _0x5d4c0d=!0x0,0x0;
var _0x121130,_0x339ec9=0x0;
_0x121130=_0x5d9c1e['parentNode'];
var _0x31d89c=_0x40245b['parentNode'],_0x47ba2e=[_0x5d9c1e],_0x3b4ba5=[_0x40245b];
if(!_0x121130||!_0x31d89c)return _0x5d9c1e===_0x4cc64b?-0x1:_0x40245b===_0x4cc64b?0x1:_0x121130?-0x1:_0x31d89c?0x1:_0x24a07d?_0x1754a8(_0x24a07d,_0x5d9c1e)-_0x1754a8(_0x24a07d,_0x40245b):0x0;
if(_0x121130===_0x31d89c)return _0x3d53ed(_0x5d9c1e,_0x40245b);
for(_0x121130=_0x5d9c1e;
_0x121130=_0x121130['parentNode'];
)_0x47ba2e['unshift'](_0x121130);
for(_0x121130=_0x40245b;
_0x121130=_0x121130['parentNode'];
)_0x3b4ba5['unshift'](_0x121130);
for(;
_0x47ba2e[_0x339ec9]===_0x3b4ba5[_0x339ec9];
)_0x339ec9++;
return _0x339ec9?_0x3d53ed(_0x47ba2e[_0x339ec9],_0x3b4ba5[_0x339ec9]):_0x47ba2e[_0x339ec9]===_0x9c8e90?-0x1:_0x3b4ba5[_0x339ec9]===_0x9c8e90?0x1:0x0;

},_0x4cc64b):_0x4cc64b;

};
_0x330227['matches']=function(_0x518390,_0x1c9637){
return _0x330227(_0x518390,null,null,_0x1c9637);

};
_0x330227['matchesSelector']=function(_0x2667ee,_0x5b8a10){
if((_0x2667ee['ownerDocument']||_0x2667ee)!==_0x4cc64b&&_0x14bddf(_0x2667ee),_0x5b8a10=_0x5b8a10['replace'](_0x5abce2,'=\x27$1\x27]'),_0x4f6ed5['matchesSelector']&&_0x250645&&!_0x834dcc[_0x5b8a10+'\x20']&&(!_0x20ab95||!_0x20ab95['test'](_0x5b8a10))&&(!_0x3c75c4||!_0x3c75c4['test'](_0x5b8a10)))try{
var _0x5860bb=_0x1723eb['call'](_0x2667ee,_0x5b8a10);
if(_0x5860bb||_0x4f6ed5['disconnectedMatch']||_0x2667ee['document']&&0xb!==_0x2667ee['document']['nodeType'])return _0x5860bb;

}catch(_0x3865f3){

}return 0x0<_0x330227(_0x5b8a10,_0x4cc64b,null,[_0x2667ee])['length'];

};
_0x330227['contains']=function(_0x3f2b87,_0xdb3441){
return(_0x3f2b87['ownerDocument']||_0x3f2b87)!==_0x4cc64b&&_0x14bddf(_0x3f2b87),_0x42809a(_0x3f2b87,_0xdb3441);

};
_0x330227['attr']=function(_0x1ccebb,_0x33057a){
(_0x1ccebb['ownerDocument']||_0x1ccebb)!==_0x4cc64b&&_0x14bddf(_0x1ccebb);
var _0x51e086=_0x448a1f['attrHandle'][_0x33057a['toLowerCase']()],_0x51e086=_0x51e086&&_0x3a138e['call'](_0x448a1f['attrHandle'],_0x33057a['toLowerCase']())?_0x51e086(_0x1ccebb,_0x33057a,!_0x250645):void 0x0;
return void 0x0!==_0x51e086?_0x51e086:_0x4f6ed5['attributes']||!_0x250645?_0x1ccebb['getAttribute'](_0x33057a):(_0x51e086=_0x1ccebb['getAttributeNode'](_0x33057a))&&_0x51e086['specified']?_0x51e086['value']:null;

};
_0x330227['escape']=function(_0x71143b){
return(_0x71143b+'')['replace'](_0x345b39,_0x20f40b);

};
_0x330227['error']=function(_0x228a2e){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x228a2e);

};
_0x330227['uniqueSort']=function(_0x4237db){
var _0x43d4e6,_0x270fa2=[],_0x4baba0=0x0,_0x5869de=0x0;
if(_0x5d4c0d=!_0x4f6ed5['detectDuplicates'],_0x24a07d=!_0x4f6ed5['sortStable']&&_0x4237db['slice'](0x0),_0x4237db['sort'](_0x4badba),_0x5d4c0d){
for(;
_0x43d4e6=_0x4237db[_0x5869de++];
)_0x43d4e6===_0x4237db[_0x5869de]&&(_0x4baba0=_0x270fa2['push'](_0x5869de));
for(;
_0x4baba0--;
)_0x4237db['splice'](_0x270fa2[_0x4baba0],0x1);

}return _0x24a07d=null,_0x4237db;

};
_0x157d6a=_0x330227['getText']=function(_0x294a51){
var _0x57b3be,_0x11b952='',_0xea8fc3=0x0;
if(_0x57b3be=_0x294a51['nodeType'])if(0x1===_0x57b3be||0x9===_0x57b3be||0xb===_0x57b3be){
if('string'==typeof _0x294a51['textContent'])return _0x294a51['textContent'];
for(_0x294a51=_0x294a51['firstChild'];
_0x294a51;
_0x294a51=_0x294a51['nextSibling'])_0x11b952+=_0x157d6a(_0x294a51);

}else{
if(0x3===_0x57b3be||0x4===_0x57b3be)return _0x294a51['nodeValue'];

}else for(;
_0x57b3be=_0x294a51[_0xea8fc3++];
)_0x11b952+=_0x157d6a(_0x57b3be);
return _0x11b952;

};
_0x448a1f=_0x330227['selectors']={
'cacheLength':0x32,'createPseudo':_0xbf6fdc,'match':_0x132e1f,'attrHandle':{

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
'ATTR':function(_0x26bbce){
return _0x26bbce[0x1]=_0x26bbce[0x1]['replace'](_0x564bdd,_0x45359f),_0x26bbce[0x3]=(_0x26bbce[0x3]||_0x26bbce[0x4]||_0x26bbce[0x5]||'')['replace'](_0x564bdd,_0x45359f),'~='===_0x26bbce[0x2]&&(_0x26bbce[0x3]='\x20'+_0x26bbce[0x3]+'\x20'),_0x26bbce['slice'](0x0,0x4);

},'CHILD':function(_0x423f70){
return _0x423f70[0x1]=_0x423f70[0x1]['toLowerCase'](),'nth'===_0x423f70[0x1]['slice'](0x0,0x3)?(_0x423f70[0x3]||_0x330227['error'](_0x423f70[0x0]),_0x423f70[0x4]=+(_0x423f70[0x4]?_0x423f70[0x5]+(_0x423f70[0x6]||0x1):0x2*('even'===_0x423f70[0x3]||'odd'===_0x423f70[0x3])),_0x423f70[0x5]=+(_0x423f70[0x7]+_0x423f70[0x8]||'odd'===_0x423f70[0x3])):_0x423f70[0x3]&&_0x330227['error'](_0x423f70[0x0]),_0x423f70;

},'PSEUDO':function(_0x4ed772){
var _0x56065a,_0x4650f0=!_0x4ed772[0x6]&&_0x4ed772[0x2];
return _0x132e1f['CHILD']['test'](_0x4ed772[0x0])?null:(_0x4ed772[0x3]?_0x4ed772[0x2]=_0x4ed772[0x4]||_0x4ed772[0x5]||'':_0x4650f0&&_0xca72a0['test'](_0x4650f0)&&(_0x56065a=_0x58e03b(_0x4650f0,!0x0))&&(_0x56065a=_0x4650f0['indexOf'](')',_0x4650f0['length']-_0x56065a)-_0x4650f0['length'])&&(_0x4ed772[0x0]=_0x4ed772[0x0]['slice'](0x0,_0x56065a),_0x4ed772[0x2]=_0x4650f0['slice'](0x0,_0x56065a)),_0x4ed772['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x321c12){
var _0x45f9cb=_0x321c12['replace'](_0x564bdd,_0x45359f)['toLowerCase']();
return'*'===_0x321c12?function(){
return!0x0;

}:function(_0x15b2d7){
return _0x15b2d7['nodeName']&&_0x15b2d7['nodeName']['toLowerCase']()===_0x45f9cb;

};

},'CLASS':function(_0x333ff0){
var _0x46c353=_0xb1f6d4[_0x333ff0+'\x20'];
return _0x46c353||(_0x46c353=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x333ff0+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0xb1f6d4(_0x333ff0,function(_0x252da7){
return _0x46c353['test']('string'==typeof _0x252da7['className']&&_0x252da7['className']||'undefined'!=typeof _0x252da7['getAttribute']&&_0x252da7['getAttribute']('class')||'');

});

},'ATTR':function(_0x5bb849,_0x4df9bc,_0x2026fb){
return function(_0x267900){
_0x267900=_0x330227['attr'](_0x267900,_0x5bb849);
return null==_0x267900?'!='===_0x4df9bc:!_0x4df9bc||(_0x267900+='','='===_0x4df9bc?_0x267900===_0x2026fb:'!='===_0x4df9bc?_0x267900!==_0x2026fb:'^='===_0x4df9bc?_0x2026fb&&0x0===_0x267900['indexOf'](_0x2026fb):'*='===_0x4df9bc?_0x2026fb&&-0x1<_0x267900['indexOf'](_0x2026fb):'$='===_0x4df9bc?_0x2026fb&&_0x267900['slice'](-_0x2026fb['length'])===_0x2026fb:'~='===_0x4df9bc?-0x1<('\x20'+_0x267900['replace'](_0x1f02b0,'\x20')+'\x20')['indexOf'](_0x2026fb):'|='===_0x4df9bc&&(_0x267900===_0x2026fb||_0x267900['slice'](0x0,_0x2026fb['length']+0x1)===_0x2026fb+'-'));

};

},'CHILD':function(_0x135451,_0x4f1eef,_0x12eb7c,_0x313f16,_0x5072b8){
var _0x5edc89='nth'!==_0x135451['slice'](0x0,0x3),_0x24f726='last'!==_0x135451['slice'](-0x4),_0x43e264='of-type'===_0x4f1eef;
return 0x1===_0x313f16&&0x0===_0x5072b8?function(_0x5289ac){
return!!_0x5289ac['parentNode'];

}:function(_0x38fae1,_0x50df49,_0x2c444f){
var _0x59f6bc,_0x5bbb7f,_0xfeb142,_0x4d2848,_0x43c091,_0xa986ae;
_0x50df49=_0x5edc89!==_0x24f726?'nextSibling':'previousSibling';
var _0x33ef6f=_0x38fae1['parentNode'],_0x3545dd=_0x43e264&&_0x38fae1['nodeName']['toLowerCase']();
_0x2c444f=!_0x2c444f&&!_0x43e264;
var _0x4e167b=!0x1;
if(_0x33ef6f){
if(_0x5edc89){
for(;
_0x50df49;
){
for(_0x4d2848=_0x38fae1;
_0x4d2848=_0x4d2848[_0x50df49];
)if(_0x43e264?_0x4d2848['nodeName']['toLowerCase']()===_0x3545dd:0x1===_0x4d2848['nodeType'])return!0x1;
_0xa986ae=_0x50df49='only'===_0x135451&&!_0xa986ae&&'nextSibling';

}return!0x0;

}if(_0xa986ae=[_0x24f726?_0x33ef6f['firstChild']:_0x33ef6f['lastChild']],_0x24f726&&_0x2c444f){
_0x4d2848=_0x33ef6f;
_0xfeb142=_0x4d2848[_0x581280]||(_0x4d2848[_0x581280]={

});
_0x5bbb7f=_0xfeb142[_0x4d2848['uniqueID']]||(_0xfeb142[_0x4d2848['uniqueID']]={

});
_0x59f6bc=_0x5bbb7f[_0x135451]||[];
_0x4e167b=(_0x43c091=_0x59f6bc[0x0]===_0xd86729&&_0x59f6bc[0x1])&&_0x59f6bc[0x2];
for(_0x4d2848=_0x43c091&&_0x33ef6f['childNodes'][_0x43c091];
_0x4d2848=++_0x43c091&&_0x4d2848&&_0x4d2848[_0x50df49]||(_0x4e167b=_0x43c091=0x0)||_0xa986ae['pop']();
)if(0x1===_0x4d2848['nodeType']&&++_0x4e167b&&_0x4d2848===_0x38fae1){
_0x5bbb7f[_0x135451]=[_0xd86729,_0x43c091,_0x4e167b];
break;

}
}else if(_0x2c444f&&(_0x4d2848=_0x38fae1,_0xfeb142=_0x4d2848[_0x581280]||(_0x4d2848[_0x581280]={

}),_0x5bbb7f=_0xfeb142[_0x4d2848['uniqueID']]||(_0xfeb142[_0x4d2848['uniqueID']]={

}),_0x59f6bc=_0x5bbb7f[_0x135451]||[],_0x43c091=_0x59f6bc[0x0]===_0xd86729&&_0x59f6bc[0x1],_0x4e167b=_0x43c091),!0x1===_0x4e167b)for(;
(_0x4d2848=++_0x43c091&&_0x4d2848&&_0x4d2848[_0x50df49]||(_0x4e167b=_0x43c091=0x0)||_0xa986ae['pop']())&&(!(_0x43e264?_0x4d2848['nodeName']['toLowerCase']()===_0x3545dd:0x1===_0x4d2848['nodeType'])||!++_0x4e167b||!(_0x2c444f&&(_0xfeb142=_0x4d2848[_0x581280]||(_0x4d2848[_0x581280]={

}),_0x5bbb7f=_0xfeb142[_0x4d2848['uniqueID']]||(_0xfeb142[_0x4d2848['uniqueID']]={

}),_0x5bbb7f[_0x135451]=[_0xd86729,_0x4e167b]),_0x4d2848===_0x38fae1));
);
return _0x4e167b-=_0x5072b8,_0x4e167b===_0x313f16||0x0===_0x4e167b%_0x313f16&&0x0<=_0x4e167b/_0x313f16;

}
};

},'PSEUDO':function(_0x46825f,_0x4d00e4){
var _0x1a5665,_0x2a94e9=_0x448a1f['pseudos'][_0x46825f]||_0x448a1f['setFilters'][_0x46825f['toLowerCase']()]||_0x330227['error']('unsupported\x20pseudo:\x20'+_0x46825f);
return _0x2a94e9[_0x581280]?_0x2a94e9(_0x4d00e4):0x1<_0x2a94e9['length']?(_0x1a5665=[_0x46825f,_0x46825f,'',_0x4d00e4],_0x448a1f['setFilters']['hasOwnProperty'](_0x46825f['toLowerCase']())?_0xbf6fdc(function(_0x130ed6,_0x280ae4){
for(var _0x2937c4,_0x1a6894=_0x2a94e9(_0x130ed6,_0x4d00e4),_0x58a7ec=_0x1a6894['length'];
_0x58a7ec--;
)_0x2937c4=_0x1754a8(_0x130ed6,_0x1a6894[_0x58a7ec]),_0x130ed6[_0x2937c4]=!(_0x280ae4[_0x2937c4]=_0x1a6894[_0x58a7ec]);

}):function(_0x6f4e4a){
return _0x2a94e9(_0x6f4e4a,0x0,_0x1a5665);

}):_0x2a94e9;

}
},'pseudos':{
'not':_0xbf6fdc(function(_0x34ba40){
var _0x3145e2=[],_0xf5d2f8=[],_0x2549fe=_0x2f446f(_0x34ba40['replace'](_0xf0f4eb,'$1'));
return _0x2549fe[_0x581280]?_0xbf6fdc(function(_0x473c9d,_0x21bbf8,_0x245066,_0x409c55){
var _0x143dbf;
_0x245066=_0x2549fe(_0x473c9d,null,_0x409c55,[]);
for(_0x409c55=_0x473c9d['length'];
_0x409c55--;
)(_0x143dbf=_0x245066[_0x409c55])&&(_0x473c9d[_0x409c55]=!(_0x21bbf8[_0x409c55]=_0x143dbf));

}):function(_0x443592,_0x553d1c,_0x3f65c3){
return _0x3145e2[0x0]=_0x443592,_0x2549fe(_0x3145e2,null,_0x3f65c3,_0xf5d2f8),_0x3145e2[0x0]=null,!_0xf5d2f8['pop']();

};

}),'has':_0xbf6fdc(function(_0x149de7){
return function(_0x1f5383){
return 0x0<_0x330227(_0x149de7,_0x1f5383)['length'];

};

}),'contains':_0xbf6fdc(function(_0x32a37a){
return _0x32a37a=_0x32a37a['replace'](_0x564bdd,_0x45359f),function(_0x8900d9){
return-0x1<(_0x8900d9['textContent']||_0x8900d9['innerText']||_0x157d6a(_0x8900d9))['indexOf'](_0x32a37a);

};

}),'lang':_0xbf6fdc(function(_0x1d6326){
return _0x130c16['test'](_0x1d6326||'')||_0x330227['error']('unsupported\x20lang:\x20'+_0x1d6326),_0x1d6326=_0x1d6326['replace'](_0x564bdd,_0x45359f)['toLowerCase'](),function(_0x3d3275){
var _0x59ca4c;
do if(_0x59ca4c=_0x250645?_0x3d3275['lang']:_0x3d3275['getAttribute']('xml:lang')||_0x3d3275['getAttribute']('lang'))return _0x59ca4c=_0x59ca4c['toLowerCase'](),_0x59ca4c===_0x1d6326||0x0===_0x59ca4c['indexOf'](_0x1d6326+'-');
while((_0x3d3275=_0x3d3275['parentNode'])&&0x1===_0x3d3275['nodeType']);
return!0x1;

};

}),'target':function(_0x528613){
var _0x19978c=_0xa1e571['location']&&_0xa1e571['location']['hash'];
return _0x19978c&&_0x19978c['slice'](0x1)===_0x528613['id'];

},'root':function(_0x248caa){
return _0x248caa===_0x52cb69;

},'focus':function(_0x4ffb9d){
return _0x4ffb9d===_0x4cc64b['activeElement']&&(!_0x4cc64b['hasFocus']||_0x4cc64b['hasFocus']())&&!(!_0x4ffb9d['type']&&!_0x4ffb9d['href']&&!~_0x4ffb9d['tabIndex']);

},'enabled':_0x3d1833(!0x1),'disabled':_0x3d1833(!0x0),'checked':function(_0x311a1b){
var _0x9f781d=_0x311a1b['nodeName']['toLowerCase']();
return'input'===_0x9f781d&&!!_0x311a1b['checked']||'option'===_0x9f781d&&!!_0x311a1b['selected'];

},'selected':function(_0x373422){
return _0x373422['parentNode']&&_0x373422['parentNode']['selectedIndex'],!0x0===_0x373422['selected'];

},'empty':function(_0x222791){
for(_0x222791=_0x222791['firstChild'];
_0x222791;
_0x222791=_0x222791['nextSibling'])if(0x6>_0x222791['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x22b534){
return!_0x448a1f['pseudos']['empty'](_0x22b534);

},'header':function(_0x3f723f){
return _0x3d3d3d['test'](_0x3f723f['nodeName']);

},'input':function(_0x491203){
return _0x2fa720['test'](_0x491203['nodeName']);

},'button':function(_0x55f4ec){
var _0x3a54e2=_0x55f4ec['nodeName']['toLowerCase']();
return'input'===_0x3a54e2&&'button'===_0x55f4ec['type']||'button'===_0x3a54e2;

},'text':function(_0x16e7d6){
var _0x1a72b7;
return'input'===_0x16e7d6['nodeName']['toLowerCase']()&&'text'===_0x16e7d6['type']&&(null==(_0x1a72b7=_0x16e7d6['getAttribute']('type'))||'text'===_0x1a72b7['toLowerCase']());

},'first':_0x45c126(function(){
return[0x0];

}),'last':_0x45c126(function(_0x1b4c4b,_0x4fb3d4){
return[_0x4fb3d4-0x1];

}),'eq':_0x45c126(function(_0x4ecd3f,_0x1f8428,_0x520568){
return[0x0>_0x520568?_0x520568+_0x1f8428:_0x520568];

}),'even':_0x45c126(function(_0x45dbd3,_0x436548){
for(var _0x9812c9=0x0;
_0x9812c9<_0x436548;
_0x9812c9+=0x2)_0x45dbd3['push'](_0x9812c9);
return _0x45dbd3;

}),'odd':_0x45c126(function(_0x12518b,_0x231f5e){
for(var _0x38be36=0x1;
_0x38be36<_0x231f5e;
_0x38be36+=0x2)_0x12518b['push'](_0x38be36);
return _0x12518b;

}),'lt':_0x45c126(function(_0x41db48,_0x1080b1,_0x36d4b0){
for(_0x1080b1=0x0>_0x36d4b0?_0x36d4b0+_0x1080b1:_0x36d4b0;
0x0<=--_0x1080b1;
)_0x41db48['push'](_0x1080b1);
return _0x41db48;

}),'gt':_0x45c126(function(_0x46cf47,_0x9b9ba8,_0x4d4043){
for(_0x4d4043=0x0>_0x4d4043?_0x4d4043+_0x9b9ba8:_0x4d4043;
++_0x4d4043<_0x9b9ba8;
)_0x46cf47['push'](_0x4d4043);
return _0x46cf47;

})
}
};
_0x448a1f['pseudos']['nth']=_0x448a1f['pseudos']['eq'];
for(_0x5e9e13 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x448a1f['pseudos'][_0x5e9e13]=_0x32d226(_0x5e9e13);
for(_0x5e9e13 in{
'submit':!0x0,'reset':!0x0
})_0x448a1f['pseudos'][_0x5e9e13]=_0x202a62(_0x5e9e13);
_0x53f1d1['prototype']=_0x448a1f['filters']=_0x448a1f['pseudos'];
_0x448a1f['setFilters']=new _0x53f1d1();
_0x58e03b=_0x330227['tokenize']=function(_0x5abf97,_0x3e9df0){
var _0x497899,_0x4d1ebd,_0x5a9b28,_0x4b3759,_0x34cb95,_0x3c0887,_0x22f762;
if(_0x34cb95=_0x973d31[_0x5abf97+'\x20'])return _0x3e9df0?0x0:_0x34cb95['slice'](0x0);
_0x34cb95=_0x5abf97;
_0x3c0887=[];
for(_0x22f762=_0x448a1f['preFilter'];
_0x34cb95;
){
_0x497899&&!(_0x4d1ebd=_0x27b8bf['exec'](_0x34cb95))||(_0x4d1ebd&&(_0x34cb95=_0x34cb95['slice'](_0x4d1ebd[0x0]['length'])||_0x34cb95),_0x3c0887['push'](_0x5a9b28=[]));
_0x497899=!0x1;
(_0x4d1ebd=_0x47038c['exec'](_0x34cb95))&&(_0x497899=_0x4d1ebd['shift'](),_0x5a9b28['push']({
'value':_0x497899,'type':_0x4d1ebd[0x0]['replace'](_0xf0f4eb,'\x20')
}),_0x34cb95=_0x34cb95['slice'](_0x497899['length']));
for(_0x4b3759 in _0x448a1f['filter'])!(_0x4d1ebd=_0x132e1f[_0x4b3759]['exec'](_0x34cb95))||_0x22f762[_0x4b3759]&&!(_0x4d1ebd=_0x22f762[_0x4b3759](_0x4d1ebd))||(_0x497899=_0x4d1ebd['shift'](),_0x5a9b28['push']({
'value':_0x497899,'type':_0x4b3759,'matches':_0x4d1ebd
}),_0x34cb95=_0x34cb95['slice'](_0x497899['length']));
if(!_0x497899)break;

}return _0x3e9df0?_0x34cb95['length']:_0x34cb95?_0x330227['error'](_0x5abf97):_0x973d31(_0x5abf97,_0x3c0887)['slice'](0x0);

};
_0x2af51b=(_0x2f446f=_0x330227['compile']=function(_0x5d8257,_0x2f8a76){
var _0x37f42c,_0x362f11=[],_0x5893b4=[],_0x3aaed3=_0x834dcc[_0x5d8257+'\x20'];
if(!_0x3aaed3){
_0x2f8a76||(_0x2f8a76=_0x58e03b(_0x5d8257));
for(_0x37f42c=_0x2f8a76['length'];
_0x37f42c--;
)_0x3aaed3=_0x290b67(_0x2f8a76[_0x37f42c]),_0x3aaed3[_0x581280]?_0x362f11['push'](_0x3aaed3):_0x5893b4['push'](_0x3aaed3);
_0x37f42c=_0x834dcc;
var _0x3b89b7=0x0<_0x362f11['length'],_0x1fcb07=0x0<_0x5893b4['length'],_0x3aaed3=function(_0x5a4556,_0x43c852,_0x39391c,_0xaea6e3,_0x55c8a5){
var _0x2b6799,_0x16d67a,_0x1634d0,_0x209afe=0x0,_0xca4bc9='0',_0x90e315=_0x5a4556&&[],_0x5397c5=[],_0x3ca695=_0x88103,_0x44e0d8=_0x5a4556||_0x1fcb07&&_0x448a1f['find']['TAG']('*',_0x55c8a5),_0x80ef33=_0xd86729+=null==_0x3ca695?0x1:Math['random']()||0.1,_0x474aaf=_0x44e0d8['length'];
for(_0x55c8a5&&(_0x88103=_0x43c852===_0x4cc64b||_0x43c852||_0x55c8a5);
_0xca4bc9!==_0x474aaf&&null!=(_0x2b6799=_0x44e0d8[_0xca4bc9]);
_0xca4bc9++){
if(_0x1fcb07&&_0x2b6799){
_0x16d67a=0x0;
for(_0x43c852||_0x2b6799['ownerDocument']===_0x4cc64b||(_0x14bddf(_0x2b6799),_0x39391c=!_0x250645);
_0x1634d0=_0x5893b4[_0x16d67a++];
)if(_0x1634d0(_0x2b6799,_0x43c852||_0x4cc64b,_0x39391c)){
_0xaea6e3['push'](_0x2b6799);
break;

}_0x55c8a5&&(_0xd86729=_0x80ef33);

}_0x3b89b7&&((_0x2b6799=!_0x1634d0&&_0x2b6799)&&_0x209afe--,_0x5a4556&&_0x90e315['push'](_0x2b6799));

}if(_0x209afe+=_0xca4bc9,_0x3b89b7&&_0xca4bc9!==_0x209afe){
for(_0x16d67a=0x0;
_0x1634d0=_0x362f11[_0x16d67a++];
)_0x1634d0(_0x90e315,_0x5397c5,_0x43c852,_0x39391c);
if(_0x5a4556){
if(0x0<_0x209afe)for(;
_0xca4bc9--;
)_0x90e315[_0xca4bc9]||_0x5397c5[_0xca4bc9]||(_0x5397c5[_0xca4bc9]=_0x106767['call'](_0xaea6e3));
_0x5397c5=_0x3ae50b(_0x5397c5);

}_0x6e2c30['apply'](_0xaea6e3,_0x5397c5);
_0x55c8a5&&!_0x5a4556&&0x0<_0x5397c5['length']&&0x1<_0x209afe+_0x362f11['length']&&_0x330227['uniqueSort'](_0xaea6e3);

}return _0x55c8a5&&(_0xd86729=_0x80ef33,_0x88103=_0x3ca695),_0x90e315;

},_0x3aaed3=_0x3b89b7?_0xbf6fdc(_0x3aaed3):_0x3aaed3,_0x3aaed3=_0x37f42c(_0x5d8257,_0x3aaed3);
_0x3aaed3['selector']=_0x5d8257;

}return _0x3aaed3;

},_0x880fa2=_0x330227['select']=function(_0xdd052f,_0x4c7286,_0xe2e3d5,_0x5d0e50){
var _0x5af320,_0x59c4a0,_0x282618,_0x119617,_0x2dda98,_0x40edad='function'==typeof _0xdd052f&&_0xdd052f,_0x29a63b=!_0x5d0e50&&_0x58e03b(_0xdd052f=_0x40edad['selector']||_0xdd052f);
if(_0xe2e3d5=_0xe2e3d5||[],0x1===_0x29a63b['length']){
if(_0x59c4a0=_0x29a63b[0x0]=_0x29a63b[0x0]['slice'](0x0),0x2<_0x59c4a0['length']&&'ID'===(_0x282618=_0x59c4a0[0x0])['type']&&0x9===_0x4c7286['nodeType']&&_0x250645&&_0x448a1f['relative'][_0x59c4a0[0x1]['type']]){
if(_0x4c7286=(_0x448a1f['find']['ID'](_0x282618['matches'][0x0]['replace'](_0x564bdd,_0x45359f),_0x4c7286)||[])[0x0],!_0x4c7286)return _0xe2e3d5;
_0x40edad&&(_0x4c7286=_0x4c7286['parentNode']);
_0xdd052f=_0xdd052f['slice'](_0x59c4a0['shift']()['value']['length']);

}for(_0x5af320=_0x132e1f['needsContext']['test'](_0xdd052f)?0x0:_0x59c4a0['length'];
_0x5af320--&&!(_0x282618=_0x59c4a0[_0x5af320],_0x448a1f['relative'][_0x119617=_0x282618['type']]);
)if((_0x2dda98=_0x448a1f['find'][_0x119617])&&(_0x5d0e50=_0x2dda98(_0x282618['matches'][0x0]['replace'](_0x564bdd,_0x45359f),_0x883e92['test'](_0x59c4a0[0x0]['type'])&&_0x4e01c1(_0x4c7286['parentNode'])||_0x4c7286))){
if(_0x59c4a0['splice'](_0x5af320,0x1),_0xdd052f=_0x5d0e50['length']&&_0x3fb9d5(_0x59c4a0),!_0xdd052f)return _0x6e2c30['apply'](_0xe2e3d5,_0x5d0e50),_0xe2e3d5;
break;

}
}return(_0x40edad||_0x2f446f(_0xdd052f,_0x29a63b))(_0x5d0e50,_0x4c7286,!_0x250645,_0xe2e3d5,!_0x4c7286||_0x883e92['test'](_0xdd052f)&&_0x4e01c1(_0x4c7286['parentNode'])||_0x4c7286),_0xe2e3d5;

},_0x4f6ed5['sortStable']=_0x581280['split']('')['sort'](_0x4badba)['join']('')===_0x581280,_0x4f6ed5['detectDuplicates']=!!_0x5d4c0d,_0x14bddf(),_0x4f6ed5['sortDetached']=_0x256514(function(_0x220495){
return 0x1&_0x220495['compareDocumentPosition'](_0x4cc64b['createElement']('fieldset'));

}),_0x256514(function(_0x1995b8){
return _0x1995b8['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x1995b8['firstChild']['getAttribute']('href');

})||_0x403382('type|href|height|width',function(_0x121655,_0x4f80b8,_0x1c4eae){
if(!_0x1c4eae)return _0x121655['getAttribute'](_0x4f80b8,'type'===_0x4f80b8['toLowerCase']()?0x1:0x2);

}),_0x4f6ed5['attributes']&&_0x256514(function(_0x5dec00){
return _0x5dec00['innerHTML']='<input/>',_0x5dec00['firstChild']['setAttribute']('value',''),''===_0x5dec00['firstChild']['getAttribute']('value');

})||_0x403382('value',function(_0x3ad7eb,_0x56dfef,_0x5d8ae9){
if(!_0x5d8ae9&&'input'===_0x3ad7eb['nodeName']['toLowerCase']())return _0x3ad7eb['defaultValue'];

}),_0x256514(function(_0x2532c7){
return null==_0x2532c7['getAttribute']('disabled');

})||_0x403382('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0xbd4ae9,_0x16f9c3,_0x1def52){
var _0x108439;
if(!_0x1def52)return!0x0===_0xbd4ae9[_0x16f9c3]?_0x16f9c3['toLowerCase']():(_0x108439=_0xbd4ae9['getAttributeNode'](_0x16f9c3))&&_0x108439['specified']?_0x108439['value']:null;

}),_0x330227);
_0x36de6c['find']=_0x2af51b;
_0x36de6c['expr']=_0x2af51b['selectors'];
_0x36de6c['expr'][':']=_0x36de6c['expr']['pseudos'];
_0x36de6c['uniqueSort']=_0x36de6c['unique']=_0x2af51b['uniqueSort'];
_0x36de6c['text']=_0x2af51b['getText'];
_0x36de6c['isXMLDoc']=_0x2af51b['isXML'];
_0x36de6c['contains']=_0x2af51b['contains'];
_0x36de6c['escapeSelector']=_0x2af51b['escape'];
var _0x52f403=function(_0x30c754,_0x19c3bd,_0x2c1452){
for(var _0x19171f=[],_0x2b9e37=void 0x0!==_0x2c1452;
(_0x30c754=_0x30c754[_0x19c3bd])&&0x9!==_0x30c754['nodeType'];
)if(0x1===_0x30c754['nodeType']){
if(_0x2b9e37&&_0x36de6c(_0x30c754)['is'](_0x2c1452))break;
_0x19171f['push'](_0x30c754);

}return _0x19171f;

},_0x19f0f1=function(_0x35be62,_0x1907fb){
for(var _0x3ceb0e=[];
_0x35be62;
_0x35be62=_0x35be62['nextSibling'])0x1===_0x35be62['nodeType']&&_0x35be62!==_0x1907fb&&_0x3ceb0e['push'](_0x35be62);
return _0x3ceb0e;

},_0x355f00=_0x36de6c['expr']['match']['needsContext'],_0x14f007=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x2f8420=/^.[^:#\[\.,]*$/;
_0x36de6c['filter']=function(_0x35aa1d,_0x13a90b,_0x33caa0){
var _0x466659=_0x13a90b[0x0];
return _0x33caa0&&(_0x35aa1d=':not('+_0x35aa1d+')'),0x1===_0x13a90b['length']&&0x1===_0x466659['nodeType']?_0x36de6c['find']['matchesSelector'](_0x466659,_0x35aa1d)?[_0x466659]:[]:_0x36de6c['find']['matches'](_0x35aa1d,_0x36de6c['grep'](_0x13a90b,function(_0x51f89c){
return 0x1===_0x51f89c['nodeType'];

}));

};
_0x36de6c['fn']['extend']({
'find':function(_0x3880c9){
var _0x481994,_0x2bcf61,_0x2f73b2=this['length'],_0x22a539=this;
if('string'!=typeof _0x3880c9)return this['pushStack'](_0x36de6c(_0x3880c9)['filter'](function(){
for(_0x481994=0x0;
_0x481994<_0x2f73b2;
_0x481994++)if(_0x36de6c['contains'](_0x22a539[_0x481994],this))return!0x0;

}));
_0x2bcf61=this['pushStack']([]);
for(_0x481994=0x0;
_0x481994<_0x2f73b2;
_0x481994++)_0x36de6c['find'](_0x3880c9,_0x22a539[_0x481994],_0x2bcf61);
return 0x1<_0x2f73b2?_0x36de6c['uniqueSort'](_0x2bcf61):_0x2bcf61;

},'filter':function(_0x1c9b00){
return this['pushStack'](_0x3da5c4(this,_0x1c9b00||[],!0x1));

},'not':function(_0x2f39ec){
return this['pushStack'](_0x3da5c4(this,_0x2f39ec||[],!0x0));

},'is':function(_0x10bb8a){
return!!_0x3da5c4(this,'string'==typeof _0x10bb8a&&_0x355f00['test'](_0x10bb8a)?_0x36de6c(_0x10bb8a):_0x10bb8a||[],!0x1)['length'];

}
});
var _0x4a09e9,_0x1f8f0a=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x36de6c['fn']['init']=function(_0xc4b3a5,_0x132058,_0x4797c2){
var _0x3dff6b,_0x1ea919;
if(!_0xc4b3a5)return this;
if(_0x4797c2=_0x4797c2||_0x4a09e9,'string'==typeof _0xc4b3a5){
if(_0x3dff6b='<'===_0xc4b3a5[0x0]&&'>'===_0xc4b3a5[_0xc4b3a5['length']-0x1]&&0x3<=_0xc4b3a5['length']?[null,_0xc4b3a5,null]:_0x1f8f0a['exec'](_0xc4b3a5),!_0x3dff6b||!_0x3dff6b[0x1]&&_0x132058)return!_0x132058||_0x132058['jquery']?(_0x132058||_0x4797c2)['find'](_0xc4b3a5):this['constructor'](_0x132058)['find'](_0xc4b3a5);
if(_0x3dff6b[0x1]){
if(_0x132058=_0x132058 instanceof _0x36de6c?_0x132058[0x0]:_0x132058,_0x36de6c['merge'](this,_0x36de6c['parseHTML'](_0x3dff6b[0x1],_0x132058&&_0x132058['nodeType']?_0x132058['ownerDocument']||_0x132058:_0x4c3006,!0x0)),_0x14f007['test'](_0x3dff6b[0x1])&&_0x36de6c['isPlainObject'](_0x132058))for(_0x3dff6b in _0x132058)_0x36de6c['isFunction'](this[_0x3dff6b])?this[_0x3dff6b](_0x132058[_0x3dff6b]):this['attr'](_0x3dff6b,_0x132058[_0x3dff6b]);
return this;

}return _0x1ea919=_0x4c3006['getElementById'](_0x3dff6b[0x2]),_0x1ea919&&(this[0x0]=_0x1ea919,this['length']=0x1),this;

}return _0xc4b3a5['nodeType']?(this[0x0]=_0xc4b3a5,this['length']=0x1,this):_0x36de6c['isFunction'](_0xc4b3a5)?void 0x0!==_0x4797c2['ready']?_0x4797c2['ready'](_0xc4b3a5):_0xc4b3a5(_0x36de6c):_0x36de6c['makeArray'](_0xc4b3a5,this);

})['prototype']=_0x36de6c['fn'];
_0x4a09e9=_0x36de6c(_0x4c3006);
var _0x40c6e5=/^(?:parents|prev(?:Until|All))/,_0x4843e6={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x36de6c['fn']['extend']({
'has':function(_0x467662){
var _0x2c7436=_0x36de6c(_0x467662,this),_0xc5c39=_0x2c7436['length'];
return this['filter'](function(){
for(var _0x521faa=0x0;
_0x521faa<_0xc5c39;
_0x521faa++)if(_0x36de6c['contains'](this,_0x2c7436[_0x521faa]))return!0x0;

});

},'closest':function(_0x10a156,_0x7d42d7){
var _0x4a5813,_0x481712=0x0,_0x29e774=this['length'],_0x1721c2=[],_0x518660='string'!=typeof _0x10a156&&_0x36de6c(_0x10a156);
if(!_0x355f00['test'](_0x10a156))for(;
_0x481712<_0x29e774;
_0x481712++)for(_0x4a5813=this[_0x481712];
_0x4a5813&&_0x4a5813!==_0x7d42d7;
_0x4a5813=_0x4a5813['parentNode'])if(0xb>_0x4a5813['nodeType']&&(_0x518660?-0x1<_0x518660['index'](_0x4a5813):0x1===_0x4a5813['nodeType']&&_0x36de6c['find']['matchesSelector'](_0x4a5813,_0x10a156))){
_0x1721c2['push'](_0x4a5813);
break;

}return this['pushStack'](0x1<_0x1721c2['length']?_0x36de6c['uniqueSort'](_0x1721c2):_0x1721c2);

},'index':function(_0x573cc6){
return _0x573cc6?'string'==typeof _0x573cc6?_0x487b5a['call'](_0x36de6c(_0x573cc6),this[0x0]):_0x487b5a['call'](this,_0x573cc6['jquery']?_0x573cc6[0x0]:_0x573cc6):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x4509b8,_0x313455){
return this['pushStack'](_0x36de6c['uniqueSort'](_0x36de6c['merge'](this['get'](),_0x36de6c(_0x4509b8,_0x313455))));

},'addBack':function(_0x361813){
return this['add'](null==_0x361813?this['prevObject']:this['prevObject']['filter'](_0x361813));

}
});
_0x36de6c['each']({
'parent':function(_0x37df08){
return(_0x37df08=_0x37df08['parentNode'])&&0xb!==_0x37df08['nodeType']?_0x37df08:null;

},'parents':function(_0x3b4e63){
return _0x52f403(_0x3b4e63,'parentNode');

},'parentsUntil':function(_0xb6eaa7,_0x145ed8,_0x34fa11){
return _0x52f403(_0xb6eaa7,'parentNode',_0x34fa11);

},'next':function(_0x35b9e2){
return _0x3086b0(_0x35b9e2,'nextSibling');

},'prev':function(_0x419b7b){
return _0x3086b0(_0x419b7b,'previousSibling');

},'nextAll':function(_0x3e209c){
return _0x52f403(_0x3e209c,'nextSibling');

},'prevAll':function(_0x155609){
return _0x52f403(_0x155609,'previousSibling');

},'nextUntil':function(_0x256a75,_0x4a0d89,_0x11a8ee){
return _0x52f403(_0x256a75,'nextSibling',_0x11a8ee);

},'prevUntil':function(_0x193272,_0x43fb7b,_0x401fbf){
return _0x52f403(_0x193272,'previousSibling',_0x401fbf);

},'siblings':function(_0x417f83){
return _0x19f0f1((_0x417f83['parentNode']||{

})['firstChild'],_0x417f83);

},'children':function(_0x1b4c36){
return _0x19f0f1(_0x1b4c36['firstChild']);

},'contents':function(_0x3820b7){
return _0x34783e(_0x3820b7,'iframe')?_0x3820b7['contentDocument']:(_0x34783e(_0x3820b7,'template')&&(_0x3820b7=_0x3820b7['content']||_0x3820b7),_0x36de6c['merge']([],_0x3820b7['childNodes']));

}
},function(_0x3e5fe6,_0x5ef2b0){
_0x36de6c['fn'][_0x3e5fe6]=function(_0x39b383,_0x1eba17){
var _0x24d15f=_0x36de6c['map'](this,_0x5ef2b0,_0x39b383);
return'Until'!==_0x3e5fe6['slice'](-0x5)&&(_0x1eba17=_0x39b383),_0x1eba17&&'string'==typeof _0x1eba17&&(_0x24d15f=_0x36de6c['filter'](_0x1eba17,_0x24d15f)),0x1<this['length']&&(_0x4843e6[_0x3e5fe6]||_0x36de6c['uniqueSort'](_0x24d15f),_0x40c6e5['test'](_0x3e5fe6)&&_0x24d15f['reverse']()),this['pushStack'](_0x24d15f);

};

});
var _0x2d65c3=/[^\x20\t\r\n\f]+/g;
_0x36de6c['Callbacks']=function(_0x30cab7){
var _0x4f3941;
if('string'==typeof _0x30cab7){
var _0x7c0ff={

};
_0x4f3941=(_0x36de6c['each'](_0x30cab7['match'](_0x2d65c3)||[],function(_0x4dc47b,_0x363e39){
_0x7c0ff[_0x363e39]=!0x0;

}),_0x7c0ff);

}else _0x4f3941=_0x36de6c['extend']({

},_0x30cab7);
_0x30cab7=_0x4f3941;
var _0x3e38dd,_0x355a5d,_0x2b478e,_0x49e06e,_0x36b836=[],_0x3943a1=[],_0x2e1d56=-0x1,_0x4d47d3=function(){
_0x49e06e=_0x49e06e||_0x30cab7['once'];
for(_0x2b478e=_0x3e38dd=!0x0;
_0x3943a1['length'];
_0x2e1d56=-0x1)for(_0x355a5d=_0x3943a1['shift']();
++_0x2e1d56<_0x36b836['length'];
)!0x1===_0x36b836[_0x2e1d56]['apply'](_0x355a5d[0x0],_0x355a5d[0x1])&&_0x30cab7['stopOnFalse']&&(_0x2e1d56=_0x36b836['length'],_0x355a5d=!0x1);
_0x30cab7['memory']||(_0x355a5d=!0x1);
_0x3e38dd=!0x1;
_0x49e06e&&(_0x36b836=_0x355a5d?[]:'');

},_0x275734={
'add':function(){
return _0x36b836&&(_0x355a5d&&!_0x3e38dd&&(_0x2e1d56=_0x36b836['length']-0x1,_0x3943a1['push'](_0x355a5d)),function _0x7ca44c(_0x2e4786){
_0x36de6c['each'](_0x2e4786,function(_0x5f324b,_0x40e9d1){
_0x36de6c['isFunction'](_0x40e9d1)?_0x30cab7['unique']&&_0x275734['has'](_0x40e9d1)||_0x36b836['push'](_0x40e9d1):_0x40e9d1&&_0x40e9d1['length']&&'string'!==_0x36de6c['type'](_0x40e9d1)&&_0x7ca44c(_0x40e9d1);

});

}(arguments),_0x355a5d&&!_0x3e38dd&&_0x4d47d3()),this;

},'remove':function(){
return _0x36de6c['each'](arguments,function(_0x151ec0,_0x109f0f){
for(var _0x542e0b;
-0x1<(_0x542e0b=_0x36de6c['inArray'](_0x109f0f,_0x36b836,_0x542e0b));
)_0x36b836['splice'](_0x542e0b,0x1),_0x542e0b<=_0x2e1d56&&_0x2e1d56--;

}),this;

},'has':function(_0x454e09){
return _0x454e09?-0x1<_0x36de6c['inArray'](_0x454e09,_0x36b836):0x0<_0x36b836['length'];

},'empty':function(){
return _0x36b836&&(_0x36b836=[]),this;

},'disable':function(){
return _0x49e06e=_0x3943a1=[],_0x36b836=_0x355a5d='',this;

},'disabled':function(){
return!_0x36b836;

},'lock':function(){
return _0x49e06e=_0x3943a1=[],_0x355a5d||_0x3e38dd||(_0x36b836=_0x355a5d=''),this;

},'locked':function(){
return!!_0x49e06e;

},'fireWith':function(_0x3c15b5,_0x42690d){
return _0x49e06e||(_0x42690d=_0x42690d||[],_0x42690d=[_0x3c15b5,_0x42690d['slice']?_0x42690d['slice']():_0x42690d],_0x3943a1['push'](_0x42690d),_0x3e38dd||_0x4d47d3()),this;

},'fire':function(){
return _0x275734['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x2b478e;

}
};
return _0x275734;

};
_0x36de6c['extend']({
'Deferred':function(_0x17dd53){
var _0xb8eb98=[['notify','progress',_0x36de6c['Callbacks']('memory'),_0x36de6c['Callbacks']('memory'),0x2],['resolve','done',_0x36de6c['Callbacks']('once\x20memory'),_0x36de6c['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x36de6c['Callbacks']('once\x20memory'),_0x36de6c['Callbacks']('once\x20memory'),0x1,'rejected']],_0x1f2b60='pending',_0x48102e={
'state':function(){
return _0x1f2b60;

},'always':function(){
return _0x3b8723['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x11baa6){
return _0x48102e['then'](null,_0x11baa6);

},'pipe':function(){
var _0x5d77e7=arguments;
return _0x36de6c['Deferred'](function(_0x4a713a){
_0x36de6c['each'](_0xb8eb98,function(_0x2a85c2,_0x563981){
var _0x5ac4ee=_0x36de6c['isFunction'](_0x5d77e7[_0x563981[0x4]])&&_0x5d77e7[_0x563981[0x4]];
_0x3b8723[_0x563981[0x1]](function(){
var _0x1404b7=_0x5ac4ee&&_0x5ac4ee['apply'](this,arguments);
_0x1404b7&&_0x36de6c['isFunction'](_0x1404b7['promise'])?_0x1404b7['promise']()['progress'](_0x4a713a['notify'])['done'](_0x4a713a['resolve'])['fail'](_0x4a713a['reject']):_0x4a713a[_0x563981[0x0]+'With'](this,_0x5ac4ee?[_0x1404b7]:arguments);

});

});
_0x5d77e7=null;

})['promise']();

},'then':function(_0x3cf981,_0x25d9dc,_0x56b778){
function _0x3d6384(_0x3723e4,_0x2583c3,_0x2e317f,_0x499d69){
return function(){
var _0x4c898e=this,_0x42bb9f=arguments,_0x6d4e27=function(){
var _0xbef568,_0x339c5a;
if(!(_0x3723e4<_0x23eafe)){
if(_0xbef568=_0x2e317f['apply'](_0x4c898e,_0x42bb9f),_0xbef568===_0x2583c3['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x339c5a=_0xbef568&&('object'==typeof _0xbef568||'function'==typeof _0xbef568)&&_0xbef568['then'];
_0x36de6c['isFunction'](_0x339c5a)?_0x499d69?_0x339c5a['call'](_0xbef568,_0x3d6384(_0x23eafe,_0x2583c3,_0x55286f,_0x499d69),_0x3d6384(_0x23eafe,_0x2583c3,_0x4a09ac,_0x499d69)):(_0x23eafe++,_0x339c5a['call'](_0xbef568,_0x3d6384(_0x23eafe,_0x2583c3,_0x55286f,_0x499d69),_0x3d6384(_0x23eafe,_0x2583c3,_0x4a09ac,_0x499d69),_0x3d6384(_0x23eafe,_0x2583c3,_0x55286f,_0x2583c3['notifyWith']))):(_0x2e317f!==_0x55286f&&(_0x4c898e=void 0x0,_0x42bb9f=[_0xbef568]),(_0x499d69||_0x2583c3['resolveWith'])(_0x4c898e,_0x42bb9f));

}
},_0x538ca0=_0x499d69?_0x6d4e27:function(){
try{
_0x6d4e27();

}catch(_0x109898){
_0x36de6c['Deferred']['exceptionHook']&&_0x36de6c['Deferred']['exceptionHook'](_0x109898,_0x538ca0['stackTrace']),_0x3723e4+0x1>=_0x23eafe&&(_0x2e317f!==_0x4a09ac&&(_0x4c898e=void 0x0,_0x42bb9f=[_0x109898]),_0x2583c3['rejectWith'](_0x4c898e,_0x42bb9f));

}
};
_0x3723e4?_0x538ca0():(_0x36de6c['Deferred']['getStackHook']&&(_0x538ca0['stackTrace']=_0x36de6c['Deferred']['getStackHook']()),_0x490376['setTimeout'](_0x538ca0));

};

}var _0x23eafe=0x0;
return _0x36de6c['Deferred'](function(_0x208a5c){
_0xb8eb98[0x0][0x3]['add'](_0x3d6384(0x0,_0x208a5c,_0x36de6c['isFunction'](_0x56b778)?_0x56b778:_0x55286f,_0x208a5c['notifyWith']));
_0xb8eb98[0x1][0x3]['add'](_0x3d6384(0x0,_0x208a5c,_0x36de6c['isFunction'](_0x3cf981)?_0x3cf981:_0x55286f));
_0xb8eb98[0x2][0x3]['add'](_0x3d6384(0x0,_0x208a5c,_0x36de6c['isFunction'](_0x25d9dc)?_0x25d9dc:_0x4a09ac));

})['promise']();

},'promise':function(_0x12f44d){
return null!=_0x12f44d?_0x36de6c['extend'](_0x12f44d,_0x48102e):_0x48102e;

}
},_0x3b8723={

};
return _0x36de6c['each'](_0xb8eb98,function(_0x32c409,_0x56f4cb){
var _0x484ce8=_0x56f4cb[0x2],_0x5de8a3=_0x56f4cb[0x5];
_0x48102e[_0x56f4cb[0x1]]=_0x484ce8['add'];
_0x5de8a3&&_0x484ce8['add'](function(){
_0x1f2b60=_0x5de8a3;

},_0xb8eb98[0x3-_0x32c409][0x2]['disable'],_0xb8eb98[0x0][0x2]['lock']);
_0x484ce8['add'](_0x56f4cb[0x3]['fire']);
_0x3b8723[_0x56f4cb[0x0]]=function(){
return _0x3b8723[_0x56f4cb[0x0]+'With'](this===_0x3b8723?void 0x0:this,arguments),this;

};
_0x3b8723[_0x56f4cb[0x0]+'With']=_0x484ce8['fireWith'];

}),_0x48102e['promise'](_0x3b8723),_0x17dd53&&_0x17dd53['call'](_0x3b8723,_0x3b8723),_0x3b8723;

},'when':function(_0x323b08){
var _0x21d119=arguments['length'],_0x1116a1=_0x21d119,_0x5a15cf=Array(_0x1116a1),_0x197885=_0x196e3a['call'](arguments),_0x14a6f4=_0x36de6c['Deferred'](),_0x291ad9=function(_0x30c7d7){
return function(_0x15be47){
_0x5a15cf[_0x30c7d7]=this;
_0x197885[_0x30c7d7]=0x1<arguments['length']?_0x196e3a['call'](arguments):_0x15be47;
--_0x21d119||_0x14a6f4['resolveWith'](_0x5a15cf,_0x197885);

};

};
if(0x1>=_0x21d119&&(_0x15ec67(_0x323b08,_0x14a6f4['done'](_0x291ad9(_0x1116a1))['resolve'],_0x14a6f4['reject'],!_0x21d119),'pending'===_0x14a6f4['state']()||_0x36de6c['isFunction'](_0x197885[_0x1116a1]&&_0x197885[_0x1116a1]['then'])))return _0x14a6f4['then']();
for(;
_0x1116a1--;
)_0x15ec67(_0x197885[_0x1116a1],_0x291ad9(_0x1116a1),_0x14a6f4['reject']);
return _0x14a6f4['promise']();

}
});
var _0x57b03d=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x36de6c['Deferred']['exceptionHook']=function(_0x648f65,_0x4ad73d){
_0x490376['console']&&_0x490376['console']['warn']&&_0x648f65&&_0x57b03d['test'](_0x648f65['name'])&&_0x490376['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x648f65['message'],_0x648f65['stack'],_0x4ad73d);

};
_0x36de6c['readyException']=function(_0x28e52a){
_0x490376['setTimeout'](function(){
throw _0x28e52a;

});

};
var _0x5e249e=_0x36de6c['Deferred']();
_0x36de6c['fn']['ready']=function(_0x2812b8){
return _0x5e249e['then'](_0x2812b8)['catch'](function(_0x1c8959){
_0x36de6c['readyException'](_0x1c8959);

}),this;

};
_0x36de6c['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x2659b9){
(!0x0===_0x2659b9?--_0x36de6c['readyWait']:_0x36de6c['isReady'])||(_0x36de6c['isReady']=!0x0,!0x0!==_0x2659b9&&0x0<--_0x36de6c['readyWait']||_0x5e249e['resolveWith'](_0x4c3006,[_0x36de6c]));

}
});
_0x36de6c['ready']['then']=_0x5e249e['then'];
'complete'===_0x4c3006['readyState']||'loading'!==_0x4c3006['readyState']&&!_0x4c3006['documentElement']['doScroll']?_0x490376['setTimeout'](_0x36de6c['ready']):(_0x4c3006['addEventListener']('DOMContentLoaded',_0x163fc4),_0x490376['addEventListener']('load',_0x163fc4));
var _0x521883=function(_0x51f729,_0x580da3,_0x2f2404,_0x3b191d,_0x426502,_0x1fee73,_0x3840c7){
var _0x47dc76=0x0,_0x39d0c8=_0x51f729['length'],_0x36dd03=null==_0x2f2404;
if('object'===_0x36de6c['type'](_0x2f2404))for(_0x47dc76 in(_0x426502=!0x0,_0x2f2404))_0x521883(_0x51f729,_0x580da3,_0x47dc76,_0x2f2404[_0x47dc76],!0x0,_0x1fee73,_0x3840c7);
else if(void 0x0!==_0x3b191d&&(_0x426502=!0x0,_0x36de6c['isFunction'](_0x3b191d)||(_0x3840c7=!0x0),_0x36dd03&&(_0x3840c7?(_0x580da3['call'](_0x51f729,_0x3b191d),_0x580da3=null):(_0x36dd03=_0x580da3,_0x580da3=function(_0x13345b,_0x4c3583,_0x31f239){
return _0x36dd03['call'](_0x36de6c(_0x13345b),_0x31f239);

})),_0x580da3))for(;
_0x47dc76<_0x39d0c8;
_0x47dc76++)_0x580da3(_0x51f729[_0x47dc76],_0x2f2404,_0x3840c7?_0x3b191d:_0x3b191d['call'](_0x51f729[_0x47dc76],_0x47dc76,_0x580da3(_0x51f729[_0x47dc76],_0x2f2404)));
return _0x426502?_0x51f729:_0x36dd03?_0x580da3['call'](_0x51f729):_0x39d0c8?_0x580da3(_0x51f729[0x0],_0x2f2404):_0x1fee73;

},_0x9d8cdd=function(_0x28eb53){
return 0x1===_0x28eb53['nodeType']||0x9===_0x28eb53['nodeType']||!+_0x28eb53['nodeType'];

};
_0x579329['uid']=0x1;
_0x579329['prototype']={
'cache':function(_0x59bceb){
var _0x496348=_0x59bceb[this['expando']];
return _0x496348||(_0x496348={

},_0x9d8cdd(_0x59bceb)&&(_0x59bceb['nodeType']?_0x59bceb[this['expando']]=_0x496348:Object['defineProperty'](_0x59bceb,this['expando'],{
'value':_0x496348,'configurable':!0x0
}))),_0x496348;

},'set':function(_0x41e2af,_0x1bedde,_0x5804c0){
var _0x11c513;
_0x41e2af=this['cache'](_0x41e2af);
if('string'==typeof _0x1bedde)_0x41e2af[_0x36de6c['camelCase'](_0x1bedde)]=_0x5804c0;
else for(_0x11c513 in _0x1bedde)_0x41e2af[_0x36de6c['camelCase'](_0x11c513)]=_0x1bedde[_0x11c513];
return _0x41e2af;

},'get':function(_0x559e5d,_0x142036){
return void 0x0===_0x142036?this['cache'](_0x559e5d):_0x559e5d[this['expando']]&&_0x559e5d[this['expando']][_0x36de6c['camelCase'](_0x142036)];

},'access':function(_0x3be89b,_0x266747,_0x292ba8){
return void 0x0===_0x266747||_0x266747&&'string'==typeof _0x266747&&void 0x0===_0x292ba8?this['get'](_0x3be89b,_0x266747):(this['set'](_0x3be89b,_0x266747,_0x292ba8),void 0x0!==_0x292ba8?_0x292ba8:_0x266747);

},'remove':function(_0xf1556,_0x26f544){
var _0x20f727,_0x189a43=_0xf1556[this['expando']];
if(void 0x0!==_0x189a43){
if(void 0x0!==_0x26f544){
Array['isArray'](_0x26f544)?_0x26f544=_0x26f544['map'](_0x36de6c['camelCase']):(_0x26f544=_0x36de6c['camelCase'](_0x26f544),_0x26f544=_0x26f544 in _0x189a43?[_0x26f544]:_0x26f544['match'](_0x2d65c3)||[]);
for(_0x20f727=_0x26f544['length'];
_0x20f727--;
)delete _0x189a43[_0x26f544[_0x20f727]];

}(void 0x0===_0x26f544||_0x36de6c['isEmptyObject'](_0x189a43))&&(_0xf1556['nodeType']?_0xf1556[this['expando']]=void 0x0:delete _0xf1556[this['expando']]);

}
},'hasData':function(_0x3b6541){
_0x3b6541=_0x3b6541[this['expando']];
return void 0x0!==_0x3b6541&&!_0x36de6c['isEmptyObject'](_0x3b6541);

}
};
var _0xff3d0a=new _0x579329(),_0x7bfe56=new _0x579329(),_0x2f481b=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x21a2a3=/[A-Z]/g;
_0x36de6c['extend']({
'hasData':function(_0x4ebd3e){
return _0x7bfe56['hasData'](_0x4ebd3e)||_0xff3d0a['hasData'](_0x4ebd3e);

},'data':function(_0x53e5c8,_0x355c75,_0x274bef){
return _0x7bfe56['access'](_0x53e5c8,_0x355c75,_0x274bef);

},'removeData':function(_0x382353,_0x2b0e12){
_0x7bfe56['remove'](_0x382353,_0x2b0e12);

},'_data':function(_0x535238,_0x358465,_0x3d11b7){
return _0xff3d0a['access'](_0x535238,_0x358465,_0x3d11b7);

},'_removeData':function(_0x2726ff,_0xc0cf28){
_0xff3d0a['remove'](_0x2726ff,_0xc0cf28);

}
});
_0x36de6c['fn']['extend']({
'data':function(_0x59302d,_0x2acdf5){
var _0x49fa9d,_0x3507c0,_0x433419,_0x2d6c64=this[0x0],_0x146f8c=_0x2d6c64&&_0x2d6c64['attributes'];
if(void 0x0===_0x59302d){
if(this['length']&&(_0x433419=_0x7bfe56['get'](_0x2d6c64),0x1===_0x2d6c64['nodeType']&&!_0xff3d0a['get'](_0x2d6c64,'hasDataAttrs'))){
for(_0x49fa9d=_0x146f8c['length'];
_0x49fa9d--;
)_0x146f8c[_0x49fa9d]&&(_0x3507c0=_0x146f8c[_0x49fa9d]['name'],0x0===_0x3507c0['indexOf']('data-')&&(_0x3507c0=_0x36de6c['camelCase'](_0x3507c0['slice'](0x5)),_0x4e8a64(_0x2d6c64,_0x3507c0,_0x433419[_0x3507c0])));
_0xff3d0a['set'](_0x2d6c64,'hasDataAttrs',!0x0);

}return _0x433419;

}return'object'==typeof _0x59302d?this['each'](function(){
_0x7bfe56['set'](this,_0x59302d);

}):_0x521883(this,function(_0x4a13f0){
var _0x3d1208;
if(_0x2d6c64&&void 0x0===_0x4a13f0){
if((_0x3d1208=_0x7bfe56['get'](_0x2d6c64,_0x59302d),void 0x0!==_0x3d1208)||(_0x3d1208=_0x4e8a64(_0x2d6c64,_0x59302d),void 0x0!==_0x3d1208))return _0x3d1208;

}else this['each'](function(){
_0x7bfe56['set'](this,_0x59302d,_0x4a13f0);

});

},null,_0x2acdf5,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x2845cd){
return this['each'](function(){
_0x7bfe56['remove'](this,_0x2845cd);

});

}
});
_0x36de6c['extend']({
'queue':function(_0x2de73c,_0x928ba,_0x34ca23){
var _0x1cbd0b;
if(_0x2de73c)return _0x928ba=(_0x928ba||'fx')+'queue',_0x1cbd0b=_0xff3d0a['get'](_0x2de73c,_0x928ba),_0x34ca23&&(!_0x1cbd0b||Array['isArray'](_0x34ca23)?_0x1cbd0b=_0xff3d0a['access'](_0x2de73c,_0x928ba,_0x36de6c['makeArray'](_0x34ca23)):_0x1cbd0b['push'](_0x34ca23)),_0x1cbd0b||[];

},'dequeue':function(_0x5393b1,_0x3dbe59){
_0x3dbe59=_0x3dbe59||'fx';
var _0x64020=_0x36de6c['queue'](_0x5393b1,_0x3dbe59),_0x7f88df=_0x64020['length'],_0xcf6c79=_0x64020['shift'](),_0x2de567=_0x36de6c['_queueHooks'](_0x5393b1,_0x3dbe59),_0x1e9127=function(){
_0x36de6c['dequeue'](_0x5393b1,_0x3dbe59);

};
'inprogress'===_0xcf6c79&&(_0xcf6c79=_0x64020['shift'](),_0x7f88df--);
_0xcf6c79&&('fx'===_0x3dbe59&&_0x64020['unshift']('inprogress'),delete _0x2de567['stop'],_0xcf6c79['call'](_0x5393b1,_0x1e9127,_0x2de567));
!_0x7f88df&&_0x2de567&&_0x2de567['empty']['fire']();

},'_queueHooks':function(_0x1d172d,_0x2b33e1){
var _0x123ab7=_0x2b33e1+'queueHooks';
return _0xff3d0a['get'](_0x1d172d,_0x123ab7)||_0xff3d0a['access'](_0x1d172d,_0x123ab7,{
'empty':_0x36de6c['Callbacks']('once\x20memory')['add'](function(){
_0xff3d0a['remove'](_0x1d172d,[_0x2b33e1+'queue',_0x123ab7]);

})
});

}
});
_0x36de6c['fn']['extend']({
'queue':function(_0x74cd2c,_0x2793ae){
var _0x25e4ca=0x2;
return'string'!=typeof _0x74cd2c&&(_0x2793ae=_0x74cd2c,_0x74cd2c='fx',_0x25e4ca--),arguments['length']<_0x25e4ca?_0x36de6c['queue'](this[0x0],_0x74cd2c):void 0x0===_0x2793ae?this:this['each'](function(){
var _0x1edf47=_0x36de6c['queue'](this,_0x74cd2c,_0x2793ae);
_0x36de6c['_queueHooks'](this,_0x74cd2c);
'fx'===_0x74cd2c&&'inprogress'!==_0x1edf47[0x0]&&_0x36de6c['dequeue'](this,_0x74cd2c);

});

},'dequeue':function(_0x299a47){
return this['each'](function(){
_0x36de6c['dequeue'](this,_0x299a47);

});

},'clearQueue':function(_0x2d5f29){
return this['queue'](_0x2d5f29||'fx',[]);

},'promise':function(_0x6e63fa,_0x885bcb){
var _0x4ce91b,_0x4fe604=0x1,_0x58075b=_0x36de6c['Deferred'](),_0x3cbb6e=this,_0x25dd25=this['length'],_0xeace0b=function(){
--_0x4fe604||_0x58075b['resolveWith'](_0x3cbb6e,[_0x3cbb6e]);

};
'string'!=typeof _0x6e63fa&&(_0x885bcb=_0x6e63fa,_0x6e63fa=void 0x0);
for(_0x6e63fa=_0x6e63fa||'fx';
_0x25dd25--;
)(_0x4ce91b=_0xff3d0a['get'](_0x3cbb6e[_0x25dd25],_0x6e63fa+'queueHooks'))&&_0x4ce91b['empty']&&(_0x4fe604++,_0x4ce91b['empty']['add'](_0xeace0b));
return _0xeace0b(),_0x58075b['promise'](_0x885bcb);

}
});
var _0x148668=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x5707c4=RegExp('^(?:([+-])=|)('+_0x148668+')([a-z%]*)$','i'),_0x288228=['Top','Right','Bottom','Left'],_0x1e07f7=function(_0x3cf0f1,_0x1c4537){
return _0x3cf0f1=_0x1c4537||_0x3cf0f1,'none'===_0x3cf0f1['style']['display']||''===_0x3cf0f1['style']['display']&&_0x36de6c['contains'](_0x3cf0f1['ownerDocument'],_0x3cf0f1)&&'none'===_0x36de6c['css'](_0x3cf0f1,'display');

},_0x5d6e9c=function(_0x2c6f99,_0x500741,_0x260077,_0x2ba64a){
var _0x5e4e81,_0x3b1f85={

};
for(_0x5e4e81 in _0x500741)_0x3b1f85[_0x5e4e81]=_0x2c6f99['style'][_0x5e4e81],_0x2c6f99['style'][_0x5e4e81]=_0x500741[_0x5e4e81];
_0x260077=_0x260077['apply'](_0x2c6f99,_0x2ba64a||[]);
for(_0x5e4e81 in _0x500741)_0x2c6f99['style'][_0x5e4e81]=_0x3b1f85[_0x5e4e81];
return _0x260077;

},_0x53f632={

};
_0x36de6c['fn']['extend']({
'show':function(){
return _0x1af51d(this,!0x0);

},'hide':function(){
return _0x1af51d(this);

},'toggle':function(_0x117a01){
return'boolean'==typeof _0x117a01?_0x117a01?this['show']():this['hide']():this['each'](function(){
_0x1e07f7(this)?_0x36de6c(this)['show']():_0x36de6c(this)['hide']();

});

}
});
var _0x25d81f=/^(?:checkbox|radio)$/i,_0x291c23=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x165c1c=/^$|\/(?:java|ecma)script/i,_0x379951={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x379951['optgroup']=_0x379951['option'];
_0x379951['tbody']=_0x379951['tfoot']=_0x379951['colgroup']=_0x379951['caption']=_0x379951['thead'];
_0x379951['th']=_0x379951['td'];
var _0x2c89b6=/<|&#?\w+;
/,_0x52c965=_0x4c3006['createDocumentFragment']()['appendChild'](_0x4c3006['createElement']('div')),_0x3e0cc9=_0x4c3006['createElement']('input');
_0x3e0cc9['setAttribute']('type','radio');
_0x3e0cc9['setAttribute']('checked','checked');
_0x3e0cc9['setAttribute']('name','t');
_0x52c965['appendChild'](_0x3e0cc9);
_0x2779de['checkClone']=_0x52c965['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x52c965['innerHTML']='<textarea>x</textarea>';
_0x2779de['noCloneChecked']=!!_0x52c965['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x2c1b73=_0x4c3006['documentElement'],_0x30721e=/^key/,_0x6453a3=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x58987a=/^([^.]*)(?:\.(.+)|)/;
_0x36de6c['event']={
'global':{

},'add':function(_0x46d7c3,_0xe4fe12,_0x377c89,_0x4e695e,_0x177510){
var _0x29f3f3,_0x3cbc0f,_0x2401cf,_0x224d08,_0x4b3d92,_0x4b431c,_0x24cfc5,_0x190a8a,_0x514fce,_0x247d5a;
if(_0x4b3d92=_0xff3d0a['get'](_0x46d7c3)){
_0x377c89['handler']&&(_0x29f3f3=_0x377c89,_0x377c89=_0x29f3f3['handler'],_0x177510=_0x29f3f3['selector']);
_0x177510&&_0x36de6c['find']['matchesSelector'](_0x2c1b73,_0x177510);
_0x377c89['guid']||(_0x377c89['guid']=_0x36de6c['guid']++);
(_0x224d08=_0x4b3d92['events'])||(_0x224d08=_0x4b3d92['events']={

});
(_0x3cbc0f=_0x4b3d92['handle'])||(_0x3cbc0f=_0x4b3d92['handle']=function(_0x11b098){
return'undefined'!=typeof _0x36de6c&&_0x36de6c['event']['triggered']!==_0x11b098['type']?_0x36de6c['event']['dispatch']['apply'](_0x46d7c3,arguments):void 0x0;

});
_0xe4fe12=(_0xe4fe12||'')['match'](_0x2d65c3)||[''];
for(_0x4b3d92=_0xe4fe12['length'];
_0x4b3d92--;
)_0x2401cf=_0x58987a['exec'](_0xe4fe12[_0x4b3d92])||[],_0x514fce=_0x247d5a=_0x2401cf[0x1],_0x2401cf=(_0x2401cf[0x2]||'')['split']('.')['sort'](),_0x514fce&&(_0x24cfc5=_0x36de6c['event']['special'][_0x514fce]||{

},_0x514fce=(_0x177510?_0x24cfc5['delegateType']:_0x24cfc5['bindType'])||_0x514fce,_0x24cfc5=_0x36de6c['event']['special'][_0x514fce]||{

},_0x4b431c=_0x36de6c['extend']({
'type':_0x514fce,'origType':_0x247d5a,'data':_0x4e695e,'handler':_0x377c89,'guid':_0x377c89['guid'],'selector':_0x177510,'needsContext':_0x177510&&_0x36de6c['expr']['match']['needsContext']['test'](_0x177510),'namespace':_0x2401cf['join']('.')
},_0x29f3f3),(_0x190a8a=_0x224d08[_0x514fce])||(_0x190a8a=_0x224d08[_0x514fce]=[],_0x190a8a['delegateCount']=0x0,_0x24cfc5['setup']&&!0x1!==_0x24cfc5['setup']['call'](_0x46d7c3,_0x4e695e,_0x2401cf,_0x3cbc0f)||_0x46d7c3['addEventListener']&&_0x46d7c3['addEventListener'](_0x514fce,_0x3cbc0f)),_0x24cfc5['add']&&(_0x24cfc5['add']['call'](_0x46d7c3,_0x4b431c),_0x4b431c['handler']['guid']||(_0x4b431c['handler']['guid']=_0x377c89['guid'])),_0x177510?_0x190a8a['splice'](_0x190a8a['delegateCount']++,0x0,_0x4b431c):_0x190a8a['push'](_0x4b431c),_0x36de6c['event']['global'][_0x514fce]=!0x0);

}
},'remove':function(_0x490394,_0x2b833d,_0x4b609d,_0xb9a43,_0x1c88a8){
var _0x4c885c,_0x356ab5,_0x82a6cf,_0x464b59,_0x506ea9,_0x2806c1,_0x453c69,_0x248513,_0x1c4c39,_0xf308e5,_0x671167,_0x5a6212=_0xff3d0a['hasData'](_0x490394)&&_0xff3d0a['get'](_0x490394);
if(_0x5a6212&&(_0x464b59=_0x5a6212['events'])){
_0x2b833d=(_0x2b833d||'')['match'](_0x2d65c3)||[''];
for(_0x506ea9=_0x2b833d['length'];
_0x506ea9--;
)if(_0x82a6cf=_0x58987a['exec'](_0x2b833d[_0x506ea9])||[],_0x1c4c39=_0x671167=_0x82a6cf[0x1],_0xf308e5=(_0x82a6cf[0x2]||'')['split']('.')['sort'](),_0x1c4c39){
_0x453c69=_0x36de6c['event']['special'][_0x1c4c39]||{

};
_0x1c4c39=(_0xb9a43?_0x453c69['delegateType']:_0x453c69['bindType'])||_0x1c4c39;
_0x248513=_0x464b59[_0x1c4c39]||[];
_0x82a6cf=_0x82a6cf[0x2]&&RegExp('(^|\x5c.)'+_0xf308e5['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x356ab5=_0x4c885c=_0x248513['length'];
_0x4c885c--;
)_0x2806c1=_0x248513[_0x4c885c],!_0x1c88a8&&_0x671167!==_0x2806c1['origType']||_0x4b609d&&_0x4b609d['guid']!==_0x2806c1['guid']||_0x82a6cf&&!_0x82a6cf['test'](_0x2806c1['namespace'])||_0xb9a43&&_0xb9a43!==_0x2806c1['selector']&&('**'!==_0xb9a43||!_0x2806c1['selector'])||(_0x248513['splice'](_0x4c885c,0x1),_0x2806c1['selector']&&_0x248513['delegateCount']--,_0x453c69['remove']&&_0x453c69['remove']['call'](_0x490394,_0x2806c1));
_0x356ab5&&!_0x248513['length']&&(_0x453c69['teardown']&&!0x1!==_0x453c69['teardown']['call'](_0x490394,_0xf308e5,_0x5a6212['handle'])||_0x36de6c['removeEvent'](_0x490394,_0x1c4c39,_0x5a6212['handle']),delete _0x464b59[_0x1c4c39]);

}else for(_0x1c4c39 in _0x464b59)_0x36de6c['event']['remove'](_0x490394,_0x1c4c39+_0x2b833d[_0x506ea9],_0x4b609d,_0xb9a43,!0x0);
_0x36de6c['isEmptyObject'](_0x464b59)&&_0xff3d0a['remove'](_0x490394,'handle\x20events');

}
},'dispatch':function(_0x5cf76e){
var _0x4ee568=_0x36de6c['event']['fix'](_0x5cf76e),_0x24abd6,_0x5a1361,_0x560910,_0x3a13b3,_0x28468d,_0x4a0f4a,_0xf29a7f=Array(arguments['length']);
_0x5a1361=(_0xff3d0a['get'](this,'events')||{

})[_0x4ee568['type']]||[];
var _0x135b7a=_0x36de6c['event']['special'][_0x4ee568['type']]||{

};
_0xf29a7f[0x0]=_0x4ee568;
for(_0x24abd6=0x1;
_0x24abd6<arguments['length'];
_0x24abd6++)_0xf29a7f[_0x24abd6]=arguments[_0x24abd6];
if(_0x4ee568['delegateTarget']=this,!_0x135b7a['preDispatch']||!0x1!==_0x135b7a['preDispatch']['call'](this,_0x4ee568)){
_0x4a0f4a=_0x36de6c['event']['handlers']['call'](this,_0x4ee568,_0x5a1361);
for(_0x24abd6=0x0;
(_0x3a13b3=_0x4a0f4a[_0x24abd6++])&&!_0x4ee568['isPropagationStopped']();
){
_0x4ee568['currentTarget']=_0x3a13b3['elem'];
for(_0x5a1361=0x0;
(_0x28468d=_0x3a13b3['handlers'][_0x5a1361++])&&!_0x4ee568['isImmediatePropagationStopped']();
)_0x4ee568['rnamespace']&&!_0x4ee568['rnamespace']['test'](_0x28468d['namespace'])||(_0x4ee568['handleObj']=_0x28468d,_0x4ee568['data']=_0x28468d['data'],_0x560910=((_0x36de6c['event']['special'][_0x28468d['origType']]||{

})['handle']||_0x28468d['handler'])['apply'](_0x3a13b3['elem'],_0xf29a7f),void 0x0!==_0x560910&&!0x1===(_0x4ee568['result']=_0x560910)&&(_0x4ee568['preventDefault'](),_0x4ee568['stopPropagation']()));

}return _0x135b7a['postDispatch']&&_0x135b7a['postDispatch']['call'](this,_0x4ee568),_0x4ee568['result'];

}
},'handlers':function(_0x230e4b,_0x3002f7){
var _0x4c7d92,_0x52685a,_0x16b9de,_0x47623f,_0x455928,_0x2aee25=[],_0x578b50=_0x3002f7['delegateCount'],_0x4ae5b3=_0x230e4b['target'];
if(_0x578b50&&_0x4ae5b3['nodeType']&&!('click'===_0x230e4b['type']&&0x1<=_0x230e4b['button']))for(;
_0x4ae5b3!==this;
_0x4ae5b3=_0x4ae5b3['parentNode']||this)if(0x1===_0x4ae5b3['nodeType']&&('click'!==_0x230e4b['type']||!0x0!==_0x4ae5b3['disabled'])){
_0x47623f=[];
_0x455928={

};
for(_0x4c7d92=0x0;
_0x4c7d92<_0x578b50;
_0x4c7d92++)_0x52685a=_0x3002f7[_0x4c7d92],_0x16b9de=_0x52685a['selector']+'\x20',void 0x0===_0x455928[_0x16b9de]&&(_0x455928[_0x16b9de]=_0x52685a['needsContext']?-0x1<_0x36de6c(_0x16b9de,this)['index'](_0x4ae5b3):_0x36de6c['find'](_0x16b9de,this,null,[_0x4ae5b3])['length']),_0x455928[_0x16b9de]&&_0x47623f['push'](_0x52685a);
_0x47623f['length']&&_0x2aee25['push']({
'elem':_0x4ae5b3,'handlers':_0x47623f
});

}return _0x4ae5b3=this,_0x578b50<_0x3002f7['length']&&_0x2aee25['push']({
'elem':_0x4ae5b3,'handlers':_0x3002f7['slice'](_0x578b50)
}),_0x2aee25;

},'addProp':function(_0x3f8020,_0x3cd917){
Object['defineProperty'](_0x36de6c['Event']['prototype'],_0x3f8020,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x36de6c['isFunction'](_0x3cd917)?function(){
if(this['originalEvent'])return _0x3cd917(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x3f8020];

},'set':function(_0x22d12c){
Object['defineProperty'](this,_0x3f8020,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x22d12c
});

}
});

},'fix':function(_0x303b6e){
return _0x303b6e[_0x36de6c['expando']]?_0x303b6e:new _0x36de6c['Event'](_0x303b6e);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0xd2367f()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0xd2367f()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x34783e(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x485eae){
return _0x34783e(_0x485eae['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x43c2a1){
void 0x0!==_0x43c2a1['result']&&_0x43c2a1['originalEvent']&&(_0x43c2a1['originalEvent']['returnValue']=_0x43c2a1['result']);

}
}
}
};
_0x36de6c['removeEvent']=function(_0x14a2ee,_0x11a162,_0x3809bc){
_0x14a2ee['removeEventListener']&&_0x14a2ee['removeEventListener'](_0x11a162,_0x3809bc);

};
_0x36de6c['Event']=function(_0x5eb131,_0x5ad509){
return this instanceof _0x36de6c['Event']?(_0x5eb131&&_0x5eb131['type']?(this['originalEvent']=_0x5eb131,this['type']=_0x5eb131['type'],this['isDefaultPrevented']=_0x5eb131['defaultPrevented']||void 0x0===_0x5eb131['defaultPrevented']&&!0x1===_0x5eb131['returnValue']?_0x11f533:_0x1be37f,this['target']=_0x5eb131['target']&&0x3===_0x5eb131['target']['nodeType']?_0x5eb131['target']['parentNode']:_0x5eb131['target'],this['currentTarget']=_0x5eb131['currentTarget'],this['relatedTarget']=_0x5eb131['relatedTarget']):this['type']=_0x5eb131,_0x5ad509&&_0x36de6c['extend'](this,_0x5ad509),this['timeStamp']=_0x5eb131&&_0x5eb131['timeStamp']||_0x36de6c['now'](),void(this[_0x36de6c['expando']]=!0x0)):new _0x36de6c['Event'](_0x5eb131,_0x5ad509);

};
_0x36de6c['Event']['prototype']={
'constructor':_0x36de6c['Event'],'isDefaultPrevented':_0x1be37f,'isPropagationStopped':_0x1be37f,'isImmediatePropagationStopped':_0x1be37f,'isSimulated':!0x1,'preventDefault':function(){
var _0x35c42c=this['originalEvent'];
this['isDefaultPrevented']=_0x11f533;
_0x35c42c&&!this['isSimulated']&&_0x35c42c['preventDefault']();

},'stopPropagation':function(){
var _0x3ca048=this['originalEvent'];
this['isPropagationStopped']=_0x11f533;
_0x3ca048&&!this['isSimulated']&&_0x3ca048['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x22f846=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x11f533;
_0x22f846&&!this['isSimulated']&&_0x22f846['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x36de6c['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x4907d0){
var _0x13a94a=_0x4907d0['button'];
return null==_0x4907d0['which']&&_0x30721e['test'](_0x4907d0['type'])?null!=_0x4907d0['charCode']?_0x4907d0['charCode']:_0x4907d0['keyCode']:!_0x4907d0['which']&&void 0x0!==_0x13a94a&&_0x6453a3['test'](_0x4907d0['type'])?0x1&_0x13a94a?0x1:0x2&_0x13a94a?0x3:0x4&_0x13a94a?0x2:0x0:_0x4907d0['which'];

}
},_0x36de6c['event']['addProp']);
_0x36de6c['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x5ac06a,_0x3900f8){
_0x36de6c['event']['special'][_0x5ac06a]={
'delegateType':_0x3900f8,'bindType':_0x3900f8,'handle':function(_0x381ad6){
var _0x9e6539,_0xab3abe=_0x381ad6['relatedTarget'],_0x345ad7=_0x381ad6['handleObj'];
return _0xab3abe&&(_0xab3abe===this||_0x36de6c['contains'](this,_0xab3abe))||(_0x381ad6['type']=_0x345ad7['origType'],_0x9e6539=_0x345ad7['handler']['apply'](this,arguments),_0x381ad6['type']=_0x3900f8),_0x9e6539;

}
};

});
_0x36de6c['fn']['extend']({
'on':function(_0x11a303,_0x1aa1e0,_0x4f9d50,_0x28a3a4){
return _0x3426bc(this,_0x11a303,_0x1aa1e0,_0x4f9d50,_0x28a3a4);

},'one':function(_0x288d7b,_0xd94ae3,_0x55c1de,_0x33734b){
return _0x3426bc(this,_0x288d7b,_0xd94ae3,_0x55c1de,_0x33734b,0x1);

},'off':function(_0x19abce,_0x4f7770,_0x3a75cb){
var _0x52a39d,_0x41863c;
if(_0x19abce&&_0x19abce['preventDefault']&&_0x19abce['handleObj'])return _0x52a39d=_0x19abce['handleObj'],_0x36de6c(_0x19abce['delegateTarget'])['off'](_0x52a39d['namespace']?_0x52a39d['origType']+'.'+_0x52a39d['namespace']:_0x52a39d['origType'],_0x52a39d['selector'],_0x52a39d['handler']),this;
if('object'==typeof _0x19abce){
for(_0x41863c in _0x19abce)this['off'](_0x41863c,_0x4f7770,_0x19abce[_0x41863c]);
return this;

}return!0x1!==_0x4f7770&&'function'!=typeof _0x4f7770||(_0x3a75cb=_0x4f7770,_0x4f7770=void 0x0),!0x1===_0x3a75cb&&(_0x3a75cb=_0x1be37f),this['each'](function(){
_0x36de6c['event']['remove'](this,_0x19abce,_0x3a75cb,_0x4f7770);

});

}
});
var _0x12f958=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x568507=/<script|<style|<link/i,_0x56ab35=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x4877ae=/^true\/(.*)/,_0x586ee7=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x36de6c['extend']({
'htmlPrefilter':function(_0x524df5){
return _0x524df5['replace'](_0x12f958,'<$1></$2>');

},'clone':function(_0xaae2db,_0x58a4bd,_0xd99bbc){
var _0x37b526,_0x1456f6,_0x56c549,_0x47924c,_0x1c0e02=_0xaae2db['cloneNode'](!0x0),_0x4fd754=_0x36de6c['contains'](_0xaae2db['ownerDocument'],_0xaae2db);
if(!_0x2779de['noCloneChecked']&&!(0x1!==_0xaae2db['nodeType']&&0xb!==_0xaae2db['nodeType']||_0x36de6c['isXMLDoc'](_0xaae2db))){
_0x47924c=_0x47ee06(_0x1c0e02);
_0x56c549=_0x47ee06(_0xaae2db);
_0x37b526=0x0;
for(_0x1456f6=_0x56c549['length'];
_0x37b526<_0x1456f6;
_0x37b526++){
var _0x1a023d=_0x56c549[_0x37b526],_0xba61a5=_0x47924c[_0x37b526],_0x597d5a=_0xba61a5['nodeName']['toLowerCase']();
'input'===_0x597d5a&&_0x25d81f['test'](_0x1a023d['type'])?_0xba61a5['checked']=_0x1a023d['checked']:'input'!==_0x597d5a&&'textarea'!==_0x597d5a||(_0xba61a5['defaultValue']=_0x1a023d['defaultValue']);

}
}if(_0x58a4bd)if(_0xd99bbc){
_0x56c549=_0x56c549||_0x47ee06(_0xaae2db);
_0x47924c=_0x47924c||_0x47ee06(_0x1c0e02);
_0x37b526=0x0;
for(_0x1456f6=_0x56c549['length'];
_0x37b526<_0x1456f6;
_0x37b526++)_0x98efc7(_0x56c549[_0x37b526],_0x47924c[_0x37b526]);

}else _0x98efc7(_0xaae2db,_0x1c0e02);
return _0x47924c=_0x47ee06(_0x1c0e02,'script'),0x0<_0x47924c['length']&&_0x48a142(_0x47924c,!_0x4fd754&&_0x47ee06(_0xaae2db,'script')),_0x1c0e02;

},'cleanData':function(_0x302711){
for(var _0x38e70b,_0x83f9e1,_0x279299,_0x12c2d7=_0x36de6c['event']['special'],_0x1825a1=0x0;
void 0x0!==(_0x83f9e1=_0x302711[_0x1825a1]);
_0x1825a1++)if(_0x9d8cdd(_0x83f9e1)){
if(_0x38e70b=_0x83f9e1[_0xff3d0a['expando']]){
if(_0x38e70b['events'])for(_0x279299 in _0x38e70b['events'])_0x12c2d7[_0x279299]?_0x36de6c['event']['remove'](_0x83f9e1,_0x279299):_0x36de6c['removeEvent'](_0x83f9e1,_0x279299,_0x38e70b['handle']);
_0x83f9e1[_0xff3d0a['expando']]=void 0x0;

}_0x83f9e1[_0x7bfe56['expando']]&&(_0x83f9e1[_0x7bfe56['expando']]=void 0x0);

}
}
});
_0x36de6c['fn']['extend']({
'detach':function(_0x921454){
return _0x4da45f(this,_0x921454,!0x0);

},'remove':function(_0x1ceb8b){
return _0x4da45f(this,_0x1ceb8b);

},'text':function(_0x56a503){
return _0x521883(this,function(_0x23e2fb){
return void 0x0===_0x23e2fb?_0x36de6c['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x23e2fb);

});

},null,_0x56a503,arguments['length']);

},'append':function(){
return _0x2407d9(this,arguments,function(_0x4327d3){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x3269ff(this,_0x4327d3)['appendChild'](_0x4327d3);

});

},'prepend':function(){
return _0x2407d9(this,arguments,function(_0x11a3fa){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x2157af=_0x3269ff(this,_0x11a3fa);
_0x2157af['insertBefore'](_0x11a3fa,_0x2157af['firstChild']);

}
});

},'before':function(){
return _0x2407d9(this,arguments,function(_0x5675f5){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5675f5,this);

});

},'after':function(){
return _0x2407d9(this,arguments,function(_0x9f665f){
this['parentNode']&&this['parentNode']['insertBefore'](_0x9f665f,this['nextSibling']);

});

},'empty':function(){
for(var _0x416714,_0x41df5d=0x0;
null!=(_0x416714=this[_0x41df5d]);
_0x41df5d++)0x1===_0x416714['nodeType']&&(_0x36de6c['cleanData'](_0x47ee06(_0x416714,!0x1)),_0x416714['textContent']='');
return this;

},'clone':function(_0x2f0316,_0x22eee6){
return _0x2f0316=null!=_0x2f0316&&_0x2f0316,_0x22eee6=null==_0x22eee6?_0x2f0316:_0x22eee6,this['map'](function(){
return _0x36de6c['clone'](this,_0x2f0316,_0x22eee6);

});

},'html':function(_0x4d8a40){
return _0x521883(this,function(_0x3d77b0){
var _0x16720e=this[0x0]||{

},_0x419ba1=0x0,_0x4a72c2=this['length'];
if(void 0x0===_0x3d77b0&&0x1===_0x16720e['nodeType'])return _0x16720e['innerHTML'];
if('string'==typeof _0x3d77b0&&!_0x568507['test'](_0x3d77b0)&&!_0x379951[(_0x291c23['exec'](_0x3d77b0)||['',''])[0x1]['toLowerCase']()]){
_0x3d77b0=_0x36de6c['htmlPrefilter'](_0x3d77b0);
try{
for(;
_0x419ba1<_0x4a72c2;
_0x419ba1++)_0x16720e=this[_0x419ba1]||{

},0x1===_0x16720e['nodeType']&&(_0x36de6c['cleanData'](_0x47ee06(_0x16720e,!0x1)),_0x16720e['innerHTML']=_0x3d77b0);
_0x16720e=0x0;

}catch(_0x5a3c6c){

}
}_0x16720e&&this['empty']()['append'](_0x3d77b0);

},null,_0x4d8a40,arguments['length']);

},'replaceWith':function(){
var _0x59b4da=[];
return _0x2407d9(this,arguments,function(_0x365934){
var _0x3ea3c2=this['parentNode'];
0x0>_0x36de6c['inArray'](this,_0x59b4da)&&(_0x36de6c['cleanData'](_0x47ee06(this)),_0x3ea3c2&&_0x3ea3c2['replaceChild'](_0x365934,this));

},_0x59b4da);

}
});
_0x36de6c['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x2eab6b,_0x2ef171){
_0x36de6c['fn'][_0x2eab6b]=function(_0x225fb5){
for(var _0x54dd11=[],_0x3ba6dc=_0x36de6c(_0x225fb5),_0x2af2ca=_0x3ba6dc['length']-0x1,_0x4d43a6=0x0;
_0x4d43a6<=_0x2af2ca;
_0x4d43a6++)_0x225fb5=_0x4d43a6===_0x2af2ca?this:this['clone'](!0x0),_0x36de6c(_0x3ba6dc[_0x4d43a6])[_0x2ef171](_0x225fb5),_0x1c043b['apply'](_0x54dd11,_0x225fb5['get']());
return this['pushStack'](_0x54dd11);

};

});
var _0x5b9d91=/^margin/,_0x5cfcb7=RegExp('^('+_0x148668+')(?!px)[a-z%]+$','i'),_0x4b1764=function(_0x3b611f){
var _0x4e4f9d=_0x3b611f['ownerDocument']['defaultView'];
return _0x4e4f9d&&_0x4e4f9d['opener']||(_0x4e4f9d=_0x490376),_0x4e4f9d['getComputedStyle'](_0x3b611f);

},_0x24f4d7=function(){
if(_0x407272){
_0x407272['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x407272['innerHTML']='';
_0x2c1b73['appendChild'](_0x2df3b5);
var _0x1a8d6b=_0x490376['getComputedStyle'](_0x407272);
_0xe44cd='1%'!==_0x1a8d6b['top'];
_0x292497='2px'===_0x1a8d6b['marginLeft'];
_0x24dc54='4px'===_0x1a8d6b['width'];
_0x407272['style']['marginRight']='50%';
_0x50f93c='4px'===_0x1a8d6b['marginRight'];
_0x2c1b73['removeChild'](_0x2df3b5);
_0x407272=null;

}
},_0xe44cd,_0x24dc54,_0x50f93c,_0x292497,_0x2df3b5=_0x4c3006['createElement']('div'),_0x407272=_0x4c3006['createElement']('div');
_0x407272['style']&&(_0x407272['style']['backgroundClip']='content-box',_0x407272['cloneNode'](!0x0)['style']['backgroundClip']='',_0x2779de['clearCloneStyle']='content-box'===_0x407272['style']['backgroundClip'],_0x2df3b5['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x2df3b5['appendChild'](_0x407272),_0x36de6c['extend'](_0x2779de,{
'pixelPosition':function(){
return _0x24f4d7(),_0xe44cd;

},'boxSizingReliable':function(){
return _0x24f4d7(),_0x24dc54;

},'pixelMarginRight':function(){
return _0x24f4d7(),_0x50f93c;

},'reliableMarginLeft':function(){
return _0x24f4d7(),_0x292497;

}
}));
!0x0;
var _0x131105=/^(none|table(?!-c[ea]).+)/,_0x19d2d6=/^--/,_0x4f43e0={
'position':'absolute','visibility':'hidden','display':'block'
},_0x37fd9f={
'letterSpacing':'0','fontWeight':'400'
},_0x3354ec=['Webkit','Moz','ms'],_0x28fa84=_0x4c3006['createElement']('div')['style'];
_0x36de6c['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x223260,_0x4dabe7){
if(_0x4dabe7){
var _0x242b7d=_0x24fe19(_0x223260,'opacity');
return''===_0x242b7d?'1':_0x242b7d;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x526896,_0x1dffd6,_0x4cfb4a,_0x19f9f6){
if(_0x526896&&0x3!==_0x526896['nodeType']&&0x8!==_0x526896['nodeType']&&_0x526896['style']){
var _0x50f670,_0x52295e,_0x19021a,_0x40645d=_0x36de6c['camelCase'](_0x1dffd6),_0x281ddf=_0x19d2d6['test'](_0x1dffd6),_0x269a54=_0x526896['style'];
return _0x281ddf||(_0x1dffd6=_0x1c7ad8(_0x40645d)),_0x19021a=_0x36de6c['cssHooks'][_0x1dffd6]||_0x36de6c['cssHooks'][_0x40645d],void 0x0===_0x4cfb4a?_0x19021a&&'get'in _0x19021a&&void 0x0!==(_0x50f670=_0x19021a['get'](_0x526896,!0x1,_0x19f9f6))?_0x50f670:_0x269a54[_0x1dffd6]:(_0x52295e=typeof _0x4cfb4a,'string'===_0x52295e&&(_0x50f670=_0x5707c4['exec'](_0x4cfb4a))&&_0x50f670[0x1]&&(_0x4cfb4a=_0x723c9b(_0x526896,_0x1dffd6,_0x50f670),_0x52295e='number'),null!=_0x4cfb4a&&_0x4cfb4a===_0x4cfb4a&&('number'===_0x52295e&&(_0x4cfb4a+=_0x50f670&&_0x50f670[0x3]||(_0x36de6c['cssNumber'][_0x40645d]?'':'px')),_0x2779de['clearCloneStyle']||''!==_0x4cfb4a||0x0!==_0x1dffd6['indexOf']('background')||(_0x269a54[_0x1dffd6]='inherit'),_0x19021a&&'set'in _0x19021a&&void 0x0===(_0x4cfb4a=_0x19021a['set'](_0x526896,_0x4cfb4a,_0x19f9f6))||(_0x281ddf?_0x269a54['setProperty'](_0x1dffd6,_0x4cfb4a):_0x269a54[_0x1dffd6]=_0x4cfb4a)),void 0x0);

}
},'css':function(_0x45e122,_0x464fee,_0x5a857f,_0x487a16){
var _0x26857a,_0x31f355,_0x5121e3,_0xab1bd1=_0x36de6c['camelCase'](_0x464fee);
return _0x19d2d6['test'](_0x464fee)||(_0x464fee=_0x1c7ad8(_0xab1bd1)),_0x5121e3=_0x36de6c['cssHooks'][_0x464fee]||_0x36de6c['cssHooks'][_0xab1bd1],_0x5121e3&&'get'in _0x5121e3&&(_0x26857a=_0x5121e3['get'](_0x45e122,!0x0,_0x5a857f)),void 0x0===_0x26857a&&(_0x26857a=_0x24fe19(_0x45e122,_0x464fee,_0x487a16)),'normal'===_0x26857a&&_0x464fee in _0x37fd9f&&(_0x26857a=_0x37fd9f[_0x464fee]),''===_0x5a857f||_0x5a857f?(_0x31f355=parseFloat(_0x26857a),!0x0===_0x5a857f||isFinite(_0x31f355)?_0x31f355||0x0:_0x26857a):_0x26857a;

}
});
_0x36de6c['each'](['height','width'],function(_0x405b79,_0x4475cf){
_0x36de6c['cssHooks'][_0x4475cf]={
'get':function(_0x5757ee,_0x577d0c,_0x438a8e){
if(_0x577d0c)return!_0x131105['test'](_0x36de6c['css'](_0x5757ee,'display'))||_0x5757ee['getClientRects']()['length']&&_0x5757ee['getBoundingClientRect']()['width']?_0x40f9b7(_0x5757ee,_0x4475cf,_0x438a8e):_0x5d6e9c(_0x5757ee,_0x4f43e0,function(){
return _0x40f9b7(_0x5757ee,_0x4475cf,_0x438a8e);

});

},'set':function(_0x11ba20,_0x70f71e,_0x37df3d){
var _0x3bf674,_0x170714=_0x37df3d&&_0x4b1764(_0x11ba20);
_0x37df3d=_0x37df3d&&_0x2dea00(_0x11ba20,_0x4475cf,_0x37df3d,'border-box'===_0x36de6c['css'](_0x11ba20,'boxSizing',!0x1,_0x170714),_0x170714);
return _0x37df3d&&(_0x3bf674=_0x5707c4['exec'](_0x70f71e))&&'px'!==(_0x3bf674[0x3]||'px')&&(_0x11ba20['style'][_0x4475cf]=_0x70f71e,_0x70f71e=_0x36de6c['css'](_0x11ba20,_0x4475cf)),_0x130d38(_0x11ba20,_0x70f71e,_0x37df3d);

}
};

});
_0x36de6c['cssHooks']['marginLeft']=_0x40deaa(_0x2779de['reliableMarginLeft'],function(_0x18b59f,_0x35e5e3){
if(_0x35e5e3)return(parseFloat(_0x24fe19(_0x18b59f,'marginLeft'))||_0x18b59f['getBoundingClientRect']()['left']-_0x5d6e9c(_0x18b59f,{
'marginLeft':0x0
},function(){
return _0x18b59f['getBoundingClientRect']()['left'];

}))+'px';

});
_0x36de6c['each']({
'margin':'','padding':'','border':'Width'
},function(_0x19d777,_0x47b379){
_0x36de6c['cssHooks'][_0x19d777+_0x47b379]={
'expand':function(_0x342e48){
var _0x4e20a5=0x0,_0x461ea9={

};
for(_0x342e48='string'==typeof _0x342e48?_0x342e48['split']('\x20'):[_0x342e48];
0x4>_0x4e20a5;
_0x4e20a5++)_0x461ea9[_0x19d777+_0x288228[_0x4e20a5]+_0x47b379]=_0x342e48[_0x4e20a5]||_0x342e48[_0x4e20a5-0x2]||_0x342e48[0x0];
return _0x461ea9;

}
};
_0x5b9d91['test'](_0x19d777)||(_0x36de6c['cssHooks'][_0x19d777+_0x47b379]['set']=_0x130d38);

});
_0x36de6c['fn']['extend']({
'css':function(_0x97ca5f,_0x5af368){
return _0x521883(this,function(_0x16e869,_0x1efcf1,_0x1e60cc){
var _0x551b9d,_0x595f03={

},_0x268d90=0x0;
if(Array['isArray'](_0x1efcf1)){
_0x1e60cc=_0x4b1764(_0x16e869);
for(_0x551b9d=_0x1efcf1['length'];
_0x268d90<_0x551b9d;
_0x268d90++)_0x595f03[_0x1efcf1[_0x268d90]]=_0x36de6c['css'](_0x16e869,_0x1efcf1[_0x268d90],!0x1,_0x1e60cc);
return _0x595f03;

}return void 0x0!==_0x1e60cc?_0x36de6c['style'](_0x16e869,_0x1efcf1,_0x1e60cc):_0x36de6c['css'](_0x16e869,_0x1efcf1);

},_0x97ca5f,_0x5af368,0x1<arguments['length']);

}
});
_0x36de6c['Tween']=_0x477a13;
_0x477a13['prototype']={
'constructor':_0x477a13,'init':function(_0x3ad0f1,_0x58ff79,_0x111c3f,_0x3fa634,_0x411624,_0x45b905){
this['elem']=_0x3ad0f1;
this['prop']=_0x111c3f;
this['easing']=_0x411624||_0x36de6c['easing']['_default'];
this['options']=_0x58ff79;
this['start']=this['now']=this['cur']();
this['end']=_0x3fa634;
this['unit']=_0x45b905||(_0x36de6c['cssNumber'][_0x111c3f]?'':'px');

},'cur':function(){
var _0x2d193d=_0x477a13['propHooks'][this['prop']];
return _0x2d193d&&_0x2d193d['get']?_0x2d193d['get'](this):_0x477a13['propHooks']['_default']['get'](this);

},'run':function(_0x4ce741){
var _0x30f550,_0x597bb5=_0x477a13['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x30f550=_0x36de6c['easing'][this['easing']](_0x4ce741,this['options']['duration']*_0x4ce741,0x0,0x1,this['options']['duration']):this['pos']=_0x30f550=_0x4ce741,this['now']=(this['end']-this['start'])*_0x30f550+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x597bb5&&_0x597bb5['set']?_0x597bb5['set'](this):_0x477a13['propHooks']['_default']['set'](this),this;

}
};
_0x477a13['prototype']['init']['prototype']=_0x477a13['prototype'];
_0x477a13['propHooks']={
'_default':{
'get':function(_0x39e90d){
var _0x1ec9a6;
return 0x1!==_0x39e90d['elem']['nodeType']||null!=_0x39e90d['elem'][_0x39e90d['prop']]&&null==_0x39e90d['elem']['style'][_0x39e90d['prop']]?_0x39e90d['elem'][_0x39e90d['prop']]:(_0x1ec9a6=_0x36de6c['css'](_0x39e90d['elem'],_0x39e90d['prop'],''),_0x1ec9a6&&'auto'!==_0x1ec9a6?_0x1ec9a6:0x0);

},'set':function(_0x12b34c){
_0x36de6c['fx']['step'][_0x12b34c['prop']]?_0x36de6c['fx']['step'][_0x12b34c['prop']](_0x12b34c):0x1!==_0x12b34c['elem']['nodeType']||null==_0x12b34c['elem']['style'][_0x36de6c['cssProps'][_0x12b34c['prop']]]&&!_0x36de6c['cssHooks'][_0x12b34c['prop']]?_0x12b34c['elem'][_0x12b34c['prop']]=_0x12b34c['now']:_0x36de6c['style'](_0x12b34c['elem'],_0x12b34c['prop'],_0x12b34c['now']+_0x12b34c['unit']);

}
}
};
_0x477a13['propHooks']['scrollTop']=_0x477a13['propHooks']['scrollLeft']={
'set':function(_0x23808a){
_0x23808a['elem']['nodeType']&&_0x23808a['elem']['parentNode']&&(_0x23808a['elem'][_0x23808a['prop']]=_0x23808a['now']);

}
};
_0x36de6c['easing']={
'linear':function(_0x3a675d){
return _0x3a675d;

},'swing':function(_0x24f047){
return 0.5-Math['cos'](_0x24f047*Math['PI'])/0x2;

},'_default':'swing'
};
_0x36de6c['fx']=_0x477a13['prototype']['init'];
_0x36de6c['fx']['step']={

};
var _0x393faa,_0x6b3237,_0x24b624=/^(?:toggle|show|hide)$/,_0x1e5b65=/queueHooks$/;
_0x36de6c['Animation']=_0x36de6c['extend'](_0x183d05,{
'tweeners':{
'*':[function(_0x400b9e,_0x42539a){
var _0x59c5ba=this['createTween'](_0x400b9e,_0x42539a);
return _0x723c9b(_0x59c5ba['elem'],_0x400b9e,_0x5707c4['exec'](_0x42539a),_0x59c5ba),_0x59c5ba;

}]
},'tweener':function(_0x57f198,_0x18a170){
_0x36de6c['isFunction'](_0x57f198)?(_0x18a170=_0x57f198,_0x57f198=['*']):_0x57f198=_0x57f198['match'](_0x2d65c3);
for(var _0x2b26e8,_0x5bc367=0x0,_0x7fd0aa=_0x57f198['length'];
_0x5bc367<_0x7fd0aa;
_0x5bc367++)_0x2b26e8=_0x57f198[_0x5bc367],_0x183d05['tweeners'][_0x2b26e8]=_0x183d05['tweeners'][_0x2b26e8]||[],_0x183d05['tweeners'][_0x2b26e8]['unshift'](_0x18a170);

},'prefilters':[function(_0x169735,_0x3cc6fb,_0x526c64){
var _0x4d9272,_0x316139,_0x27e15b,_0x5db426,_0xae24ab,_0x42a9db,_0x7df3e0,_0x245d23,_0x56d427='width'in _0x3cc6fb||'height'in _0x3cc6fb,_0x9b7013=this,_0x2642d3={

},_0x4952e4=_0x169735['style'],_0x1bd8ac=_0x169735['nodeType']&&_0x1e07f7(_0x169735),_0x119d7d=_0xff3d0a['get'](_0x169735,'fxshow');
_0x526c64['queue']||(_0x5db426=_0x36de6c['_queueHooks'](_0x169735,'fx'),null==_0x5db426['unqueued']&&(_0x5db426['unqueued']=0x0,_0xae24ab=_0x5db426['empty']['fire'],_0x5db426['empty']['fire']=function(){
_0x5db426['unqueued']||_0xae24ab();

}),_0x5db426['unqueued']++,_0x9b7013['always'](function(){
_0x9b7013['always'](function(){
_0x5db426['unqueued']--;
_0x36de6c['queue'](_0x169735,'fx')['length']||_0x5db426['empty']['fire']();

});

}));
for(_0x4d9272 in _0x3cc6fb)if(_0x316139=_0x3cc6fb[_0x4d9272],_0x24b624['test'](_0x316139)){
if(delete _0x3cc6fb[_0x4d9272],_0x27e15b=_0x27e15b||'toggle'===_0x316139,_0x316139===(_0x1bd8ac?'hide':'show')){
if('show'!==_0x316139||!_0x119d7d||void 0x0===_0x119d7d[_0x4d9272])continue;
_0x1bd8ac=!0x0;

}_0x2642d3[_0x4d9272]=_0x119d7d&&_0x119d7d[_0x4d9272]||_0x36de6c['style'](_0x169735,_0x4d9272);

}if(_0x42a9db=!_0x36de6c['isEmptyObject'](_0x3cc6fb),_0x42a9db||!_0x36de6c['isEmptyObject'](_0x2642d3))for(_0x4d9272 in(_0x56d427&&0x1===_0x169735['nodeType']&&(_0x526c64['overflow']=[_0x4952e4['overflow'],_0x4952e4['overflowX'],_0x4952e4['overflowY']],_0x7df3e0=_0x119d7d&&_0x119d7d['display'],null==_0x7df3e0&&(_0x7df3e0=_0xff3d0a['get'](_0x169735,'display')),_0x245d23=_0x36de6c['css'](_0x169735,'display'),'none'===_0x245d23&&(_0x7df3e0?_0x245d23=_0x7df3e0:(_0x1af51d([_0x169735],!0x0),_0x7df3e0=_0x169735['style']['display']||_0x7df3e0,_0x245d23=_0x36de6c['css'](_0x169735,'display'),_0x1af51d([_0x169735]))),('inline'===_0x245d23||'inline-block'===_0x245d23&&null!=_0x7df3e0)&&'none'===_0x36de6c['css'](_0x169735,'float')&&(_0x42a9db||(_0x9b7013['done'](function(){
_0x4952e4['display']=_0x7df3e0;

}),null==_0x7df3e0&&(_0x245d23=_0x4952e4['display'],_0x7df3e0='none'===_0x245d23?'':_0x245d23)),_0x4952e4['display']='inline-block')),_0x526c64['overflow']&&(_0x4952e4['overflow']='hidden',_0x9b7013['always'](function(){
_0x4952e4['overflow']=_0x526c64['overflow'][0x0];
_0x4952e4['overflowX']=_0x526c64['overflow'][0x1];
_0x4952e4['overflowY']=_0x526c64['overflow'][0x2];

})),_0x42a9db=!0x1,_0x2642d3))_0x42a9db||(_0x119d7d?'hidden'in _0x119d7d&&(_0x1bd8ac=_0x119d7d['hidden']):_0x119d7d=_0xff3d0a['access'](_0x169735,'fxshow',{
'display':_0x7df3e0
}),_0x27e15b&&(_0x119d7d['hidden']=!_0x1bd8ac),_0x1bd8ac&&_0x1af51d([_0x169735],!0x0),_0x9b7013['done'](function(){
_0x1bd8ac||_0x1af51d([_0x169735]);
_0xff3d0a['remove'](_0x169735,'fxshow');
for(_0x4d9272 in _0x2642d3)_0x36de6c['style'](_0x169735,_0x4d9272,_0x2642d3[_0x4d9272]);

})),_0x42a9db=_0x49769e(_0x1bd8ac?_0x119d7d[_0x4d9272]:0x0,_0x4d9272,_0x9b7013),_0x4d9272 in _0x119d7d||(_0x119d7d[_0x4d9272]=_0x42a9db['start'],_0x1bd8ac&&(_0x42a9db['end']=_0x42a9db['start'],_0x42a9db['start']=0x0));

}],'prefilter':function(_0x539c87,_0xac98e4){
_0xac98e4?_0x183d05['prefilters']['unshift'](_0x539c87):_0x183d05['prefilters']['push'](_0x539c87);

}
});
_0x36de6c['speed']=function(_0x4c005e,_0x5c68d6,_0x17e0cd){
var _0x4b2f9e=_0x4c005e&&'object'==typeof _0x4c005e?_0x36de6c['extend']({

},_0x4c005e):{
'complete':_0x17e0cd||!_0x17e0cd&&_0x5c68d6||_0x36de6c['isFunction'](_0x4c005e)&&_0x4c005e,'duration':_0x4c005e,'easing':_0x17e0cd&&_0x5c68d6||_0x5c68d6&&!_0x36de6c['isFunction'](_0x5c68d6)&&_0x5c68d6
};
return _0x36de6c['fx']['off']?_0x4b2f9e['duration']=0x0:'number'!=typeof _0x4b2f9e['duration']&&(_0x4b2f9e['duration']in _0x36de6c['fx']['speeds']?_0x4b2f9e['duration']=_0x36de6c['fx']['speeds'][_0x4b2f9e['duration']]:_0x4b2f9e['duration']=_0x36de6c['fx']['speeds']['_default']),null!=_0x4b2f9e['queue']&&!0x0!==_0x4b2f9e['queue']||(_0x4b2f9e['queue']='fx'),_0x4b2f9e['old']=_0x4b2f9e['complete'],_0x4b2f9e['complete']=function(){
_0x36de6c['isFunction'](_0x4b2f9e['old'])&&_0x4b2f9e['old']['call'](this);
_0x4b2f9e['queue']&&_0x36de6c['dequeue'](this,_0x4b2f9e['queue']);

},_0x4b2f9e;

};
_0x36de6c['fn']['extend']({
'fadeTo':function(_0x30ed4e,_0x2be9ea,_0x51d511,_0x5d8b54){
return this['filter'](_0x1e07f7)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x2be9ea
},_0x30ed4e,_0x51d511,_0x5d8b54);

},'animate':function(_0x3dc67d,_0x3319bc,_0x4d6590,_0x51ee33){
var _0x31ae67=_0x36de6c['isEmptyObject'](_0x3dc67d),_0x5af26a=_0x36de6c['speed'](_0x3319bc,_0x4d6590,_0x51ee33);
_0x3319bc=function(){
var _0x2ed853=_0x183d05(this,_0x36de6c['extend']({

},_0x3dc67d),_0x5af26a);
(_0x31ae67||_0xff3d0a['get'](this,'finish'))&&_0x2ed853['stop'](!0x0);

};
return _0x3319bc['finish']=_0x3319bc,_0x31ae67||!0x1===_0x5af26a['queue']?this['each'](_0x3319bc):this['queue'](_0x5af26a['queue'],_0x3319bc);

},'stop':function(_0x4469ba,_0x38f9a1,_0x3ec209){
var _0x1e0110=function(_0x319bf6){
var _0x2df3e4=_0x319bf6['stop'];
delete _0x319bf6['stop'];
_0x2df3e4(_0x3ec209);

};
return'string'!=typeof _0x4469ba&&(_0x3ec209=_0x38f9a1,_0x38f9a1=_0x4469ba,_0x4469ba=void 0x0),_0x38f9a1&&!0x1!==_0x4469ba&&this['queue'](_0x4469ba||'fx',[]),this['each'](function(){
var _0x55c147=!0x0,_0x42b9f1=null!=_0x4469ba&&_0x4469ba+'queueHooks',_0x34ffe8=_0x36de6c['timers'],_0x3b91e2=_0xff3d0a['get'](this);
if(_0x42b9f1)_0x3b91e2[_0x42b9f1]&&_0x3b91e2[_0x42b9f1]['stop']&&_0x1e0110(_0x3b91e2[_0x42b9f1]);
else for(_0x42b9f1 in _0x3b91e2)_0x3b91e2[_0x42b9f1]&&_0x3b91e2[_0x42b9f1]['stop']&&_0x1e5b65['test'](_0x42b9f1)&&_0x1e0110(_0x3b91e2[_0x42b9f1]);
for(_0x42b9f1=_0x34ffe8['length'];
_0x42b9f1--;
)_0x34ffe8[_0x42b9f1]['elem']!==this||null!=_0x4469ba&&_0x34ffe8[_0x42b9f1]['queue']!==_0x4469ba||(_0x34ffe8[_0x42b9f1]['anim']['stop'](_0x3ec209),_0x55c147=!0x1,_0x34ffe8['splice'](_0x42b9f1,0x1));
!_0x55c147&&_0x3ec209||_0x36de6c['dequeue'](this,_0x4469ba);

});

},'finish':function(_0x3941dc){
return!0x1!==_0x3941dc&&(_0x3941dc=_0x3941dc||'fx'),this['each'](function(){
var _0x3fd8a5,_0x66532d=_0xff3d0a['get'](this),_0x1cb839=_0x66532d[_0x3941dc+'queue'];
_0x3fd8a5=_0x66532d[_0x3941dc+'queueHooks'];
var _0x11cbf9=_0x36de6c['timers'],_0x19a8e6=_0x1cb839?_0x1cb839['length']:0x0;
_0x66532d['finish']=!0x0;
_0x36de6c['queue'](this,_0x3941dc,[]);
_0x3fd8a5&&_0x3fd8a5['stop']&&_0x3fd8a5['stop']['call'](this,!0x0);
for(_0x3fd8a5=_0x11cbf9['length'];
_0x3fd8a5--;
)_0x11cbf9[_0x3fd8a5]['elem']===this&&_0x11cbf9[_0x3fd8a5]['queue']===_0x3941dc&&(_0x11cbf9[_0x3fd8a5]['anim']['stop'](!0x0),_0x11cbf9['splice'](_0x3fd8a5,0x1));
for(_0x3fd8a5=0x0;
_0x3fd8a5<_0x19a8e6;
_0x3fd8a5++)_0x1cb839[_0x3fd8a5]&&_0x1cb839[_0x3fd8a5]['finish']&&_0x1cb839[_0x3fd8a5]['finish']['call'](this);
delete _0x66532d['finish'];

});

}
});
_0x36de6c['each'](['toggle','show','hide'],function(_0x32ebdb,_0x3fdda6){
var _0x38ae16=_0x36de6c['fn'][_0x3fdda6];
_0x36de6c['fn'][_0x3fdda6]=function(_0x221a1d,_0x4ff275,_0x39ab59){
return null==_0x221a1d||'boolean'==typeof _0x221a1d?_0x38ae16['apply'](this,arguments):this['animate'](_0x3fc2e1(_0x3fdda6,!0x0),_0x221a1d,_0x4ff275,_0x39ab59);

};

});
_0x36de6c['each']({
'slideDown':_0x3fc2e1('show'),'slideUp':_0x3fc2e1('hide'),'slideToggle':_0x3fc2e1('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x3adab8,_0x346166){
_0x36de6c['fn'][_0x3adab8]=function(_0x5c19bc,_0x5b87cd,_0x362476){
return this['animate'](_0x346166,_0x5c19bc,_0x5b87cd,_0x362476);

};

});
_0x36de6c['timers']=[];
_0x36de6c['fx']['tick']=function(){
var _0x16bea0,_0x5301a2=0x0,_0x4289d0=_0x36de6c['timers'];
for(_0x393faa=_0x36de6c['now']();
_0x5301a2<_0x4289d0['length'];
_0x5301a2++)_0x16bea0=_0x4289d0[_0x5301a2],_0x16bea0()||_0x4289d0[_0x5301a2]!==_0x16bea0||_0x4289d0['splice'](_0x5301a2--,0x1);
_0x4289d0['length']||_0x36de6c['fx']['stop']();
_0x393faa=void 0x0;

};
_0x36de6c['fx']['timer']=function(_0x182208){
_0x36de6c['timers']['push'](_0x182208);
_0x36de6c['fx']['start']();

};
_0x36de6c['fx']['interval']=0xd;
_0x36de6c['fx']['start']=function(){
_0x6b3237||(_0x6b3237=!0x0,_0x3b2db1());

};
_0x36de6c['fx']['stop']=function(){
_0x6b3237=null;

};
_0x36de6c['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x36de6c['fn']['delay']=function(_0x56c03d,_0xe2e9b1){
return _0x56c03d=_0x36de6c['fx']?_0x36de6c['fx']['speeds'][_0x56c03d]||_0x56c03d:_0x56c03d,_0xe2e9b1=_0xe2e9b1||'fx',this['queue'](_0xe2e9b1,function(_0x10b5fb,_0xa004a2){
var _0x3fbfde=_0x490376['setTimeout'](_0x10b5fb,_0x56c03d);
_0xa004a2['stop']=function(){
_0x490376['clearTimeout'](_0x3fbfde);

};

});

};
var _0x27997b=_0x4c3006['createElement']('input'),_0x153a3e=_0x4c3006['createElement']('select')['appendChild'](_0x4c3006['createElement']('option'));
_0x27997b['type']='checkbox';
_0x2779de['checkOn']=''!==_0x27997b['value'];
_0x2779de['optSelected']=_0x153a3e['selected'];
_0x27997b=_0x4c3006['createElement']('input');
_0x27997b['value']='t';
_0x27997b['type']='radio';
_0x2779de['radioValue']='t'===_0x27997b['value'];
var _0xe26f43,_0x308748=_0x36de6c['expr']['attrHandle'];
_0x36de6c['fn']['extend']({
'attr':function(_0x36649e,_0x54aba9){
return _0x521883(this,_0x36de6c['attr'],_0x36649e,_0x54aba9,0x1<arguments['length']);

},'removeAttr':function(_0x456e52){
return this['each'](function(){
_0x36de6c['removeAttr'](this,_0x456e52);

});

}
});
_0x36de6c['extend']({
'attr':function(_0x218fbd,_0x2593b7,_0x145032){
var _0x646631,_0x4fd20f,_0x322da0=_0x218fbd['nodeType'];
if(0x3!==_0x322da0&&0x8!==_0x322da0&&0x2!==_0x322da0)return'undefined'==typeof _0x218fbd['getAttribute']?_0x36de6c['prop'](_0x218fbd,_0x2593b7,_0x145032):(0x1===_0x322da0&&_0x36de6c['isXMLDoc'](_0x218fbd)||(_0x4fd20f=_0x36de6c['attrHooks'][_0x2593b7['toLowerCase']()]||(_0x36de6c['expr']['match']['bool']['test'](_0x2593b7)?_0xe26f43:void 0x0)),void 0x0!==_0x145032?null===_0x145032?void _0x36de6c['removeAttr'](_0x218fbd,_0x2593b7):_0x4fd20f&&'set'in _0x4fd20f&&void 0x0!==(_0x646631=_0x4fd20f['set'](_0x218fbd,_0x145032,_0x2593b7))?_0x646631:(_0x218fbd['setAttribute'](_0x2593b7,_0x145032+''),_0x145032):_0x4fd20f&&'get'in _0x4fd20f&&null!==(_0x646631=_0x4fd20f['get'](_0x218fbd,_0x2593b7))?_0x646631:(_0x646631=_0x36de6c['find']['attr'](_0x218fbd,_0x2593b7),null==_0x646631?void 0x0:_0x646631));

},'attrHooks':{
'type':{
'set':function(_0x5c5514,_0x5bbe7e){
if(!_0x2779de['radioValue']&&'radio'===_0x5bbe7e&&_0x34783e(_0x5c5514,'input')){
var _0x5c9caa=_0x5c5514['value'];
return _0x5c5514['setAttribute']('type',_0x5bbe7e),_0x5c9caa&&(_0x5c5514['value']=_0x5c9caa),_0x5bbe7e;

}
}
}
},'removeAttr':function(_0x413d14,_0x3393b9){
var _0x4e92f9,_0x13d569=0x0,_0x15f56e=_0x3393b9&&_0x3393b9['match'](_0x2d65c3);
if(_0x15f56e&&0x1===_0x413d14['nodeType'])for(;
_0x4e92f9=_0x15f56e[_0x13d569++];
)_0x413d14['removeAttribute'](_0x4e92f9);

}
});
_0xe26f43={
'set':function(_0x3d9a8f,_0x5d0003,_0xedfe0){
return!0x1===_0x5d0003?_0x36de6c['removeAttr'](_0x3d9a8f,_0xedfe0):_0x3d9a8f['setAttribute'](_0xedfe0,_0xedfe0),_0xedfe0;

}
};
_0x36de6c['each'](_0x36de6c['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x485e7a,_0x46b336){
var _0x1e91d5=_0x308748[_0x46b336]||_0x36de6c['find']['attr'];
_0x308748[_0x46b336]=function(_0x190bee,_0x3713bd,_0x26d1dc){
var _0x5e55ca,_0xf39754,_0x56aede=_0x3713bd['toLowerCase']();
return _0x26d1dc||(_0xf39754=_0x308748[_0x56aede],_0x308748[_0x56aede]=_0x5e55ca,_0x5e55ca=null!=_0x1e91d5(_0x190bee,_0x3713bd,_0x26d1dc)?_0x56aede:null,_0x308748[_0x56aede]=_0xf39754),_0x5e55ca;

};

});
var _0x444632=/^(?:input|select|textarea|button)$/i,_0x1424da=/^(?:a|area)$/i;
_0x36de6c['fn']['extend']({
'prop':function(_0x8bf11a,_0x3afea1){
return _0x521883(this,_0x36de6c['prop'],_0x8bf11a,_0x3afea1,0x1<arguments['length']);

},'removeProp':function(_0x5341ce){
return this['each'](function(){
delete this[_0x36de6c['propFix'][_0x5341ce]||_0x5341ce];

});

}
});
_0x36de6c['extend']({
'prop':function(_0x53ea40,_0xb9ad19,_0x274181){
var _0x3aede9,_0x2a5532,_0x4bd8e6=_0x53ea40['nodeType'];
if(0x3!==_0x4bd8e6&&0x8!==_0x4bd8e6&&0x2!==_0x4bd8e6)return 0x1===_0x4bd8e6&&_0x36de6c['isXMLDoc'](_0x53ea40)||(_0xb9ad19=_0x36de6c['propFix'][_0xb9ad19]||_0xb9ad19,_0x2a5532=_0x36de6c['propHooks'][_0xb9ad19]),void 0x0!==_0x274181?_0x2a5532&&'set'in _0x2a5532&&void 0x0!==(_0x3aede9=_0x2a5532['set'](_0x53ea40,_0x274181,_0xb9ad19))?_0x3aede9:_0x53ea40[_0xb9ad19]=_0x274181:_0x2a5532&&'get'in _0x2a5532&&null!==(_0x3aede9=_0x2a5532['get'](_0x53ea40,_0xb9ad19))?_0x3aede9:_0x53ea40[_0xb9ad19];

},'propHooks':{
'tabIndex':{
'get':function(_0x5228af){
var _0x2c78a3=_0x36de6c['find']['attr'](_0x5228af,'tabindex');
return _0x2c78a3?parseInt(_0x2c78a3,0xa):_0x444632['test'](_0x5228af['nodeName'])||_0x1424da['test'](_0x5228af['nodeName'])&&_0x5228af['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x2779de['optSelected']||(_0x36de6c['propHooks']['selected']={
'get':function(_0x334805){
_0x334805=_0x334805['parentNode'];
return _0x334805&&_0x334805['parentNode']&&_0x334805['parentNode']['selectedIndex'],null;

},'set':function(_0x4dfdb5){
_0x4dfdb5=_0x4dfdb5['parentNode'];
_0x4dfdb5&&(_0x4dfdb5['selectedIndex'],_0x4dfdb5['parentNode']&&_0x4dfdb5['parentNode']['selectedIndex']);

}
});
_0x36de6c['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x36de6c['propFix'][this['toLowerCase']()]=this;

});
_0x36de6c['fn']['extend']({
'addClass':function(_0x1ef9eb){
var _0x162c88,_0x3494f9,_0x57d36c,_0x777263,_0x481e0c,_0x359ab1,_0xb6b6ae=0x0;
if(_0x36de6c['isFunction'](_0x1ef9eb))return this['each'](function(_0x175458){
_0x36de6c(this)['addClass'](_0x1ef9eb['call'](this,_0x175458,_0x2657b5(this)));

});
if('string'==typeof _0x1ef9eb&&_0x1ef9eb)for(_0x162c88=_0x1ef9eb['match'](_0x2d65c3)||[];
_0x3494f9=this[_0xb6b6ae++];
)if(_0x777263=_0x2657b5(_0x3494f9),_0x57d36c=0x1===_0x3494f9['nodeType']&&'\x20'+_0x4a1c83(_0x777263)+'\x20'){
for(_0x359ab1=0x0;
_0x481e0c=_0x162c88[_0x359ab1++];
)0x0>_0x57d36c['indexOf']('\x20'+_0x481e0c+'\x20')&&(_0x57d36c+=_0x481e0c+'\x20');
_0x57d36c=_0x4a1c83(_0x57d36c);
_0x777263!==_0x57d36c&&_0x3494f9['setAttribute']('class',_0x57d36c);

}return this;

},'removeClass':function(_0x2f8f66){
var _0x52fc32,_0x3cc457,_0xd698f4,_0x210709,_0x365bc4,_0x4e467e,_0x47ac04=0x0;
if(_0x36de6c['isFunction'](_0x2f8f66))return this['each'](function(_0x5e8c0f){
_0x36de6c(this)['removeClass'](_0x2f8f66['call'](this,_0x5e8c0f,_0x2657b5(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2f8f66&&_0x2f8f66)for(_0x52fc32=_0x2f8f66['match'](_0x2d65c3)||[];
_0x3cc457=this[_0x47ac04++];
)if(_0x210709=_0x2657b5(_0x3cc457),_0xd698f4=0x1===_0x3cc457['nodeType']&&'\x20'+_0x4a1c83(_0x210709)+'\x20'){
for(_0x4e467e=0x0;
_0x365bc4=_0x52fc32[_0x4e467e++];
)for(;
-0x1<_0xd698f4['indexOf']('\x20'+_0x365bc4+'\x20');
)_0xd698f4=_0xd698f4['replace']('\x20'+_0x365bc4+'\x20','\x20');
_0xd698f4=_0x4a1c83(_0xd698f4);
_0x210709!==_0xd698f4&&_0x3cc457['setAttribute']('class',_0xd698f4);

}return this;

},'toggleClass':function(_0x8c068c,_0x186aaf){
var _0x37b4d5=typeof _0x8c068c;
return'boolean'==typeof _0x186aaf&&'string'===_0x37b4d5?_0x186aaf?this['addClass'](_0x8c068c):this['removeClass'](_0x8c068c):_0x36de6c['isFunction'](_0x8c068c)?this['each'](function(_0x28f9ed){
_0x36de6c(this)['toggleClass'](_0x8c068c['call'](this,_0x28f9ed,_0x2657b5(this),_0x186aaf),_0x186aaf);

}):this['each'](function(){
var _0xe268c2,_0x3a3606,_0xda8a23,_0x4c5a87;
if('string'===_0x37b4d5){
_0x3a3606=0x0;
_0xda8a23=_0x36de6c(this);
for(_0x4c5a87=_0x8c068c['match'](_0x2d65c3)||[];
_0xe268c2=_0x4c5a87[_0x3a3606++];
)_0xda8a23['hasClass'](_0xe268c2)?_0xda8a23['removeClass'](_0xe268c2):_0xda8a23['addClass'](_0xe268c2);

}else void 0x0!==_0x8c068c&&'boolean'!==_0x37b4d5||(_0xe268c2=_0x2657b5(this),_0xe268c2&&_0xff3d0a['set'](this,'__className__',_0xe268c2),this['setAttribute']&&this['setAttribute']('class',_0xe268c2||!0x1===_0x8c068c?'':_0xff3d0a['get'](this,'__className__')||''));

});

},'hasClass':function(_0x3ff427){
var _0x4d0443,_0x20a96d=0x0;
for(_0x3ff427='\x20'+_0x3ff427+'\x20';
_0x4d0443=this[_0x20a96d++];
)if(0x1===_0x4d0443['nodeType']&&-0x1<('\x20'+_0x4a1c83(_0x2657b5(_0x4d0443))+'\x20')['indexOf'](_0x3ff427))return!0x0;
return!0x1;

}
});
var _0x457b5b=/\r/g;
_0x36de6c['fn']['extend']({
'val':function(_0x445db7){
var _0x18a8b0,_0x3f1cfb,_0x2a0c7b,_0x23b095=this[0x0];
if(arguments['length'])return _0x2a0c7b=_0x36de6c['isFunction'](_0x445db7),this['each'](function(_0xdc8d4a){
var _0x2f604b;
0x1===this['nodeType']&&(_0x2f604b=_0x2a0c7b?_0x445db7['call'](this,_0xdc8d4a,_0x36de6c(this)['val']()):_0x445db7,null==_0x2f604b?_0x2f604b='':'number'==typeof _0x2f604b?_0x2f604b+='':Array['isArray'](_0x2f604b)&&(_0x2f604b=_0x36de6c['map'](_0x2f604b,function(_0x4b4319){
return null==_0x4b4319?'':_0x4b4319+'';

})),_0x18a8b0=_0x36de6c['valHooks'][this['type']]||_0x36de6c['valHooks'][this['nodeName']['toLowerCase']()],_0x18a8b0&&'set'in _0x18a8b0&&void 0x0!==_0x18a8b0['set'](this,_0x2f604b,'value')||(this['value']=_0x2f604b));

});
if(_0x23b095)return _0x18a8b0=_0x36de6c['valHooks'][_0x23b095['type']]||_0x36de6c['valHooks'][_0x23b095['nodeName']['toLowerCase']()],_0x18a8b0&&'get'in _0x18a8b0&&void 0x0!==(_0x3f1cfb=_0x18a8b0['get'](_0x23b095,'value'))?_0x3f1cfb:(_0x3f1cfb=_0x23b095['value'],'string'==typeof _0x3f1cfb?_0x3f1cfb['replace'](_0x457b5b,''):null==_0x3f1cfb?'':_0x3f1cfb);

}
});
_0x36de6c['extend']({
'valHooks':{
'option':{
'get':function(_0x3fa256){
var _0x48a8f7=_0x36de6c['find']['attr'](_0x3fa256,'value');
return null!=_0x48a8f7?_0x48a8f7:_0x4a1c83(_0x36de6c['text'](_0x3fa256));

}
},'select':{
'get':function(_0x4a355c){
var _0x2b2f8c,_0x5a896a,_0x4e4e18=_0x4a355c['options'],_0x151e77=_0x4a355c['selectedIndex'],_0x24cacb='select-one'===_0x4a355c['type'],_0xb51912=_0x24cacb?null:[],_0x18d4b3=_0x24cacb?_0x151e77+0x1:_0x4e4e18['length'];
for(_0x5a896a=0x0>_0x151e77?_0x18d4b3:_0x24cacb?_0x151e77:0x0;
_0x5a896a<_0x18d4b3;
_0x5a896a++)if(_0x2b2f8c=_0x4e4e18[_0x5a896a],(_0x2b2f8c['selected']||_0x5a896a===_0x151e77)&&!_0x2b2f8c['disabled']&&(!_0x2b2f8c['parentNode']['disabled']||!_0x34783e(_0x2b2f8c['parentNode'],'optgroup'))){
if(_0x4a355c=_0x36de6c(_0x2b2f8c)['val'](),_0x24cacb)return _0x4a355c;
_0xb51912['push'](_0x4a355c);

}return _0xb51912;

},'set':function(_0x18dd18,_0x5b1cf5){
for(var _0x49038d,_0x1f6831,_0x141d3f=_0x18dd18['options'],_0x306436=_0x36de6c['makeArray'](_0x5b1cf5),_0x4e466a=_0x141d3f['length'];
_0x4e466a--;
)_0x1f6831=_0x141d3f[_0x4e466a],(_0x1f6831['selected']=-0x1<_0x36de6c['inArray'](_0x36de6c['valHooks']['option']['get'](_0x1f6831),_0x306436))&&(_0x49038d=!0x0);
return _0x49038d||(_0x18dd18['selectedIndex']=-0x1),_0x306436;

}
}
}
});
_0x36de6c['each'](['radio','checkbox'],function(){
_0x36de6c['valHooks'][this]={
'set':function(_0xcbecb5,_0x41f337){
if(Array['isArray'](_0x41f337))return _0xcbecb5['checked']=-0x1<_0x36de6c['inArray'](_0x36de6c(_0xcbecb5)['val'](),_0x41f337);

}
};
_0x2779de['checkOn']||(_0x36de6c['valHooks'][this]['get']=function(_0xe8c9a8){
return null===_0xe8c9a8['getAttribute']('value')?'on':_0xe8c9a8['value'];

});

});
var _0x3c4983=/^(?:focusinfocus|focusoutblur)$/;
_0x36de6c['extend'](_0x36de6c['event'],{
'trigger':function(_0x31dac2,_0x261a3c,_0x27dc1e,_0x4de861){
var _0x3224ad,_0x19ba7a,_0x4e86be,_0x3ab8c9,_0x15ceeb,_0xed5e7e,_0x15708b,_0x408e26=[_0x27dc1e||_0x4c3006],_0x16839c=_0x5ba795['call'](_0x31dac2,'type')?_0x31dac2['type']:_0x31dac2;
_0x3224ad=_0x5ba795['call'](_0x31dac2,'namespace')?_0x31dac2['namespace']['split']('.'):[];
if(_0x19ba7a=_0x4e86be=_0x27dc1e=_0x27dc1e||_0x4c3006,0x3!==_0x27dc1e['nodeType']&&0x8!==_0x27dc1e['nodeType']&&!_0x3c4983['test'](_0x16839c+_0x36de6c['event']['triggered'])&&(-0x1<_0x16839c['indexOf']('.')&&(_0x3224ad=_0x16839c['split']('.'),_0x16839c=_0x3224ad['shift'](),_0x3224ad['sort']()),_0x15ceeb=0x0>_0x16839c['indexOf'](':')&&'on'+_0x16839c,_0x31dac2=_0x31dac2[_0x36de6c['expando']]?_0x31dac2:new _0x36de6c['Event'](_0x16839c,'object'==typeof _0x31dac2&&_0x31dac2),_0x31dac2['isTrigger']=_0x4de861?0x2:0x3,_0x31dac2['namespace']=_0x3224ad['join']('.'),_0x31dac2['rnamespace']=_0x31dac2['namespace']?RegExp('(^|\x5c.)'+_0x3224ad['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x31dac2['result']=void 0x0,_0x31dac2['target']||(_0x31dac2['target']=_0x27dc1e),_0x261a3c=null==_0x261a3c?[_0x31dac2]:_0x36de6c['makeArray'](_0x261a3c,[_0x31dac2]),_0x15708b=_0x36de6c['event']['special'][_0x16839c]||{

},_0x4de861||!_0x15708b['trigger']||!0x1!==_0x15708b['trigger']['apply'](_0x27dc1e,_0x261a3c))){
if(!_0x4de861&&!_0x15708b['noBubble']&&!_0x36de6c['isWindow'](_0x27dc1e)){
_0x3ab8c9=_0x15708b['delegateType']||_0x16839c;
for(_0x3c4983['test'](_0x3ab8c9+_0x16839c)||(_0x19ba7a=_0x19ba7a['parentNode']);
_0x19ba7a;
_0x19ba7a=_0x19ba7a['parentNode'])_0x408e26['push'](_0x19ba7a),_0x4e86be=_0x19ba7a;
_0x4e86be===(_0x27dc1e['ownerDocument']||_0x4c3006)&&_0x408e26['push'](_0x4e86be['defaultView']||_0x4e86be['parentWindow']||_0x490376);

}for(_0x3224ad=0x0;
(_0x19ba7a=_0x408e26[_0x3224ad++])&&!_0x31dac2['isPropagationStopped']();
)_0x31dac2['type']=0x1<_0x3224ad?_0x3ab8c9:_0x15708b['bindType']||_0x16839c,(_0xed5e7e=(_0xff3d0a['get'](_0x19ba7a,'events')||{

})[_0x31dac2['type']]&&_0xff3d0a['get'](_0x19ba7a,'handle'))&&_0xed5e7e['apply'](_0x19ba7a,_0x261a3c),(_0xed5e7e=_0x15ceeb&&_0x19ba7a[_0x15ceeb])&&_0xed5e7e['apply']&&_0x9d8cdd(_0x19ba7a)&&(_0x31dac2['result']=_0xed5e7e['apply'](_0x19ba7a,_0x261a3c),!0x1===_0x31dac2['result']&&_0x31dac2['preventDefault']());
return _0x31dac2['type']=_0x16839c,_0x4de861||_0x31dac2['isDefaultPrevented']()||_0x15708b['_default']&&!0x1!==_0x15708b['_default']['apply'](_0x408e26['pop'](),_0x261a3c)||!_0x9d8cdd(_0x27dc1e)||_0x15ceeb&&_0x36de6c['isFunction'](_0x27dc1e[_0x16839c])&&!_0x36de6c['isWindow'](_0x27dc1e)&&(_0x4e86be=_0x27dc1e[_0x15ceeb],_0x4e86be&&(_0x27dc1e[_0x15ceeb]=null),_0x36de6c['event']['triggered']=_0x16839c,_0x27dc1e[_0x16839c](),_0x36de6c['event']['triggered']=void 0x0,_0x4e86be&&(_0x27dc1e[_0x15ceeb]=_0x4e86be)),_0x31dac2['result'];

}
},'simulate':function(_0x282984,_0x230379,_0x2343d5){
_0x282984=_0x36de6c['extend'](new _0x36de6c['Event'](),_0x2343d5,{
'type':_0x282984,'isSimulated':!0x0
});
_0x36de6c['event']['trigger'](_0x282984,null,_0x230379);

}
});
_0x36de6c['fn']['extend']({
'trigger':function(_0x55ddbf,_0x271cd5){
return this['each'](function(){
_0x36de6c['event']['trigger'](_0x55ddbf,_0x271cd5,this);

});

},'triggerHandler':function(_0x3af286,_0x5343e1){
var _0x536d6e=this[0x0];
if(_0x536d6e)return _0x36de6c['event']['trigger'](_0x3af286,_0x5343e1,_0x536d6e,!0x0);

}
});
_0x36de6c['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x2d3bb1,_0x214501){
_0x36de6c['fn'][_0x214501]=function(_0x5d1717,_0x6b0a1f){
return 0x0<arguments['length']?this['on'](_0x214501,null,_0x5d1717,_0x6b0a1f):this['trigger'](_0x214501);

};

});
_0x36de6c['fn']['extend']({
'hover':function(_0x524c6f,_0x185722){
return this['mouseenter'](_0x524c6f)['mouseleave'](_0x185722||_0x524c6f);

}
});
_0x2779de['focusin']='onfocusin'in _0x490376;
_0x2779de['focusin']||_0x36de6c['each']({
'focus':'focusin','blur':'focusout'
},function(_0x1176b6,_0x4f796){
var _0xdf3c6=function(_0x54cf7b){
_0x36de6c['event']['simulate'](_0x4f796,_0x54cf7b['target'],_0x36de6c['event']['fix'](_0x54cf7b));

};
_0x36de6c['event']['special'][_0x4f796]={
'setup':function(){
var _0x89b79b=this['ownerDocument']||this,_0x3f33d8=_0xff3d0a['access'](_0x89b79b,_0x4f796);
_0x3f33d8||_0x89b79b['addEventListener'](_0x1176b6,_0xdf3c6,!0x0);
_0xff3d0a['access'](_0x89b79b,_0x4f796,(_0x3f33d8||0x0)+0x1);

},'teardown':function(){
var _0x2d356d=this['ownerDocument']||this,_0x185048=_0xff3d0a['access'](_0x2d356d,_0x4f796)-0x1;
_0x185048?_0xff3d0a['access'](_0x2d356d,_0x4f796,_0x185048):(_0x2d356d['removeEventListener'](_0x1176b6,_0xdf3c6,!0x0),_0xff3d0a['remove'](_0x2d356d,_0x4f796));

}
};

});
var _0x5d88f6=_0x490376['location'],_0x317b16=_0x36de6c['now'](),_0x3b0d98=/\?/;
_0x36de6c['parseXML']=function(_0x386dc5){
var _0x33ede1;
if(!_0x386dc5||'string'!=typeof _0x386dc5)return null;
try{
_0x33ede1=new _0x490376['DOMParser']()['parseFromString'](_0x386dc5,'text/xml');

}catch(_0x261191){
_0x33ede1=void 0x0;

}return _0x33ede1&&!_0x33ede1['getElementsByTagName']('parsererror')['length']||_0x36de6c['error']('Invalid\x20XML:\x20'+_0x386dc5),_0x33ede1;

};
var _0x1a7fb7=/\[\]$/,_0x54dcf4=/\r?\n/g,_0x24fac4=/^(?:submit|button|image|reset|file)$/i,_0x23e9e2=/^(?:input|select|textarea|keygen)/i;
_0x36de6c['param']=function(_0x5d1131,_0x4351fc){
var _0x565544,_0x4118dd=[],_0x548ecd=function(_0x4d508d,_0xba1bd3){
var _0x356465=_0x36de6c['isFunction'](_0xba1bd3)?_0xba1bd3():_0xba1bd3;
_0x4118dd[_0x4118dd['length']]=encodeURIComponent(_0x4d508d)+'='+encodeURIComponent(null==_0x356465?'':_0x356465);

};
if(Array['isArray'](_0x5d1131)||_0x5d1131['jquery']&&!_0x36de6c['isPlainObject'](_0x5d1131))_0x36de6c['each'](_0x5d1131,function(){
_0x548ecd(this['name'],this['value']);

});
else for(_0x565544 in _0x5d1131)_0x354566(_0x565544,_0x5d1131[_0x565544],_0x4351fc,_0x548ecd);
return _0x4118dd['join']('&');

};
_0x36de6c['fn']['extend']({
'serialize':function(){
return _0x36de6c['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x3f4cae=_0x36de6c['prop'](this,'elements');
return _0x3f4cae?_0x36de6c['makeArray'](_0x3f4cae):this;

})['filter'](function(){
var _0x539826=this['type'];
return this['name']&&!_0x36de6c(this)['is'](':disabled')&&_0x23e9e2['test'](this['nodeName'])&&!_0x24fac4['test'](_0x539826)&&(this['checked']||!_0x25d81f['test'](_0x539826));

})['map'](function(_0xa64f5e,_0x1f2254){
var _0x25a895=_0x36de6c(this)['val']();
return null==_0x25a895?null:Array['isArray'](_0x25a895)?_0x36de6c['map'](_0x25a895,function(_0x2767bb){
return{
'name':_0x1f2254['name'],'value':_0x2767bb['replace'](_0x54dcf4,'\x0d\x0a')
};

}):{
'name':_0x1f2254['name'],'value':_0x25a895['replace'](_0x54dcf4,'\x0d\x0a')
};

})['get']();

}
});
var _0x508f2c=/%20/g,_0x4702d7=/#.*$/,_0x41cd49=/([?&])_=[^&]*/,_0x4dd181=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x1b972d=/^(?:GET|HEAD)$/,_0x22e69a=/^\/\//,_0x55524d={

},_0x315937={

},_0x4d8a86='*/'['concat']('*'),_0x2f9ad6=_0x4c3006['createElement']('a');
_0x2f9ad6['href']=_0x5d88f6['href'];
_0x36de6c['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x5d88f6['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x5d88f6['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x4d8a86,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x36de6c['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0xf7e536,_0x30e448){
return _0x30e448?_0x2af3cb(_0x2af3cb(_0xf7e536,_0x36de6c['ajaxSettings']),_0x30e448):_0x2af3cb(_0x36de6c['ajaxSettings'],_0xf7e536);

},'ajaxPrefilter':_0x77f3d0(_0x55524d),'ajaxTransport':_0x77f3d0(_0x315937),'ajax':function(_0x3565fd,_0x22b353){
function _0x2a3962(_0x34ff29,_0x267352,_0x208343,_0x120aaf){
var _0x2323ba,_0x51d88e,_0x2e437d,_0x1bbd0b,_0x34725e=_0x267352;
if(!_0x3eb228){
_0x3eb228=!0x0;
_0x21a920&&_0x490376['clearTimeout'](_0x21a920);
_0x2b029c=void 0x0;
_0xdf3227=_0x120aaf||'';
_0xe87c4b['readyState']=0x0<_0x34ff29?0x4:0x0;
_0x120aaf=0xc8<=_0x34ff29&&0x12c>_0x34ff29||0x130===_0x34ff29;
if(_0x208343){
_0x2e437d=_0xf7d46e;
for(var _0x5207a5=_0xe87c4b,_0xd25b03,_0x2d42ce,_0x2c4f40,_0x26f6ac,_0x1fa7d9=_0x2e437d['contents'],_0x90833c=_0x2e437d['dataTypes'];
'*'===_0x90833c[0x0];
)_0x90833c['shift'](),void 0x0===_0xd25b03&&(_0xd25b03=_0x2e437d['mimeType']||_0x5207a5['getResponseHeader']('Content-Type'));
if(_0xd25b03)for(_0x2d42ce in _0x1fa7d9)if(_0x1fa7d9[_0x2d42ce]&&_0x1fa7d9[_0x2d42ce]['test'](_0xd25b03)){
_0x90833c['unshift'](_0x2d42ce);
break;

}if(_0x90833c[0x0]in _0x208343)_0x2c4f40=_0x90833c[0x0];
else{
for(_0x2d42ce in _0x208343){
if(!_0x90833c[0x0]||_0x2e437d['converters'][_0x2d42ce+'\x20'+_0x90833c[0x0]]){
_0x2c4f40=_0x2d42ce;
break;

}_0x26f6ac||(_0x26f6ac=_0x2d42ce);

}_0x2c4f40=_0x2c4f40||_0x26f6ac;

}_0x2e437d=_0x208343=_0x2c4f40?(_0x2c4f40!==_0x90833c[0x0]&&_0x90833c['unshift'](_0x2c4f40),_0x208343[_0x2c4f40]):void 0x0;

}var _0x14c163;
_0x63c9e4:{
_0x208343=_0xf7d46e;
_0xd25b03=_0x2e437d;
_0x2d42ce=_0xe87c4b;
_0x2c4f40=_0x120aaf;
var _0x44e799,_0x561c5e,_0x493b45;
_0x2e437d={

};
_0x5207a5=_0x208343['dataTypes']['slice']();
if(_0x5207a5[0x1])for(_0x44e799 in _0x208343['converters'])_0x2e437d[_0x44e799['toLowerCase']()]=_0x208343['converters'][_0x44e799];
for(_0x26f6ac=_0x5207a5['shift']();
_0x26f6ac;
)if(_0x208343['responseFields'][_0x26f6ac]&&(_0x2d42ce[_0x208343['responseFields'][_0x26f6ac]]=_0xd25b03),!_0x493b45&&_0x2c4f40&&_0x208343['dataFilter']&&(_0xd25b03=_0x208343['dataFilter'](_0xd25b03,_0x208343['dataType'])),_0x493b45=_0x26f6ac,_0x26f6ac=_0x5207a5['shift']())if('*'===_0x26f6ac)_0x26f6ac=_0x493b45;
else if('*'!==_0x493b45&&_0x493b45!==_0x26f6ac){
if(_0x44e799=_0x2e437d[_0x493b45+'\x20'+_0x26f6ac]||_0x2e437d['*\x20'+_0x26f6ac],!_0x44e799)for(_0x14c163 in _0x2e437d)if(_0x561c5e=_0x14c163['split']('\x20'),_0x561c5e[0x1]===_0x26f6ac&&(_0x44e799=_0x2e437d[_0x493b45+'\x20'+_0x561c5e[0x0]]||_0x2e437d['*\x20'+_0x561c5e[0x0]])){
!0x0===_0x44e799?_0x44e799=_0x2e437d[_0x14c163]:!0x0!==_0x2e437d[_0x14c163]&&(_0x26f6ac=_0x561c5e[0x0],_0x5207a5['unshift'](_0x561c5e[0x1]));
break;

}if(!0x0!==_0x44e799)if(_0x44e799&&_0x208343['throws'])_0xd25b03=_0x44e799(_0xd25b03);
else try{
_0xd25b03=_0x44e799(_0xd25b03);

}catch(_0x4599f3){
_0x14c163={
'state':'parsererror','error':_0x44e799?_0x4599f3:'No\x20conversion\x20from\x20'+_0x493b45+'\x20to\x20'+_0x26f6ac
};
break _0x63c9e4;

}
}_0x14c163={
'state':'success','data':_0xd25b03
};

}_0x2e437d=_0x14c163;
_0x120aaf?(_0xf7d46e['ifModified']&&(_0x1bbd0b=_0xe87c4b['getResponseHeader']('Last-Modified'),_0x1bbd0b&&(_0x36de6c['lastModified'][_0x2d7670]=_0x1bbd0b),_0x1bbd0b=_0xe87c4b['getResponseHeader']('etag'),_0x1bbd0b&&(_0x36de6c['etag'][_0x2d7670]=_0x1bbd0b)),0xcc===_0x34ff29||'HEAD'===_0xf7d46e['type']?_0x34725e='nocontent':0x130===_0x34ff29?_0x34725e='notmodified':(_0x34725e=_0x2e437d['state'],_0x2323ba=_0x2e437d['data'],_0x51d88e=_0x2e437d['error'],_0x120aaf=!_0x51d88e)):(_0x51d88e=_0x34725e,!_0x34ff29&&_0x34725e||(_0x34725e='error',0x0>_0x34ff29&&(_0x34ff29=0x0)));
_0xe87c4b['status']=_0x34ff29;
_0xe87c4b['statusText']=(_0x267352||_0x34725e)+'';
_0x120aaf?_0x4d0e1f['resolveWith'](_0x30073f,[_0x2323ba,_0x34725e,_0xe87c4b]):_0x4d0e1f['rejectWith'](_0x30073f,[_0xe87c4b,_0x34725e,_0x51d88e]);
_0xe87c4b['statusCode'](_0x366d82);
_0x366d82=void 0x0;
_0x7eb966&&_0x3d6bfa['trigger'](_0x120aaf?'ajaxSuccess':'ajaxError',[_0xe87c4b,_0xf7d46e,_0x120aaf?_0x2323ba:_0x51d88e]);
_0x43dc7b['fireWith'](_0x30073f,[_0xe87c4b,_0x34725e]);
_0x7eb966&&(_0x3d6bfa['trigger']('ajaxComplete',[_0xe87c4b,_0xf7d46e]),--_0x36de6c['active']||_0x36de6c['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x3565fd&&(_0x22b353=_0x3565fd,_0x3565fd=void 0x0);
_0x22b353=_0x22b353||{

};
var _0x2b029c,_0x2d7670,_0xdf3227,_0x4790dd,_0x21a920,_0x37e099,_0x3eb228,_0x7eb966,_0x4214a4,_0x5eac11,_0xf7d46e=_0x36de6c['ajaxSetup']({

},_0x22b353),_0x30073f=_0xf7d46e['context']||_0xf7d46e,_0x3d6bfa=_0xf7d46e['context']&&(_0x30073f['nodeType']||_0x30073f['jquery'])?_0x36de6c(_0x30073f):_0x36de6c['event'],_0x4d0e1f=_0x36de6c['Deferred'](),_0x43dc7b=_0x36de6c['Callbacks']('once\x20memory'),_0x366d82=_0xf7d46e['statusCode']||{

},_0x405e8e={

},_0x4c031e={

},_0x56685e='canceled',_0xe87c4b={
'readyState':0x0,'getResponseHeader':function(_0x1cff65){
var _0x15d4e6;
if(_0x3eb228){
if(!_0x4790dd)for(_0x4790dd={

};
_0x15d4e6=_0x4dd181['exec'](_0xdf3227);
)_0x4790dd[_0x15d4e6[0x1]['toLowerCase']()]=_0x15d4e6[0x2];
_0x15d4e6=_0x4790dd[_0x1cff65['toLowerCase']()];

}return null==_0x15d4e6?null:_0x15d4e6;

},'getAllResponseHeaders':function(){
return _0x3eb228?_0xdf3227:null;

},'setRequestHeader':function(_0x27ff53,_0x38a2e4){
return null==_0x3eb228&&(_0x27ff53=_0x4c031e[_0x27ff53['toLowerCase']()]=_0x4c031e[_0x27ff53['toLowerCase']()]||_0x27ff53,_0x405e8e[_0x27ff53]=_0x38a2e4),this;

},'overrideMimeType':function(_0x3041e9){
return null==_0x3eb228&&(_0xf7d46e['mimeType']=_0x3041e9),this;

},'statusCode':function(_0xe3942a){
var _0x4f59a1;
if(_0xe3942a)if(_0x3eb228)_0xe87c4b['always'](_0xe3942a[_0xe87c4b['status']]);
else for(_0x4f59a1 in _0xe3942a)_0x366d82[_0x4f59a1]=[_0x366d82[_0x4f59a1],_0xe3942a[_0x4f59a1]];
return this;

},'abort':function(_0x437851){
_0x437851=_0x437851||_0x56685e;
return _0x2b029c&&_0x2b029c['abort'](_0x437851),_0x2a3962(0x0,_0x437851),this;

}
};
if(_0x4d0e1f['promise'](_0xe87c4b),_0xf7d46e['url']=((_0x3565fd||_0xf7d46e['url']||_0x5d88f6['href'])+'')['replace'](_0x22e69a,_0x5d88f6['protocol']+'//'),_0xf7d46e['type']=_0x22b353['method']||_0x22b353['type']||_0xf7d46e['method']||_0xf7d46e['type'],_0xf7d46e['dataTypes']=(_0xf7d46e['dataType']||'*')['toLowerCase']()['match'](_0x2d65c3)||[''],null==_0xf7d46e['crossDomain']){
_0x37e099=_0x4c3006['createElement']('a');
try{
_0x37e099['href']=_0xf7d46e['url'],_0x37e099['href']=_0x37e099['href'],_0xf7d46e['crossDomain']=_0x2f9ad6['protocol']+'//'+_0x2f9ad6['host']!=_0x37e099['protocol']+'//'+_0x37e099['host'];

}catch(_0x501ef8){
_0xf7d46e['crossDomain']=!0x0;

}
}if(_0xf7d46e['data']&&_0xf7d46e['processData']&&'string'!=typeof _0xf7d46e['data']&&(_0xf7d46e['data']=_0x36de6c['param'](_0xf7d46e['data'],_0xf7d46e['traditional'])),_0x469734(_0x55524d,_0xf7d46e,_0x22b353,_0xe87c4b),_0x3eb228)return _0xe87c4b;
(_0x7eb966=_0x36de6c['event']&&_0xf7d46e['global'])&&0x0===_0x36de6c['active']++&&_0x36de6c['event']['trigger']('ajaxStart');
_0xf7d46e['type']=_0xf7d46e['type']['toUpperCase']();
_0xf7d46e['hasContent']=!_0x1b972d['test'](_0xf7d46e['type']);
_0x2d7670=_0xf7d46e['url']['replace'](_0x4702d7,'');
_0xf7d46e['hasContent']?_0xf7d46e['data']&&_0xf7d46e['processData']&&0x0===(_0xf7d46e['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0xf7d46e['data']=_0xf7d46e['data']['replace'](_0x508f2c,'+')):(_0x5eac11=_0xf7d46e['url']['slice'](_0x2d7670['length']),_0xf7d46e['data']&&(_0x2d7670+=(_0x3b0d98['test'](_0x2d7670)?'&':'?')+_0xf7d46e['data'],delete _0xf7d46e['data']),!0x1===_0xf7d46e['cache']&&(_0x2d7670=_0x2d7670['replace'](_0x41cd49,'$1'),_0x5eac11=(_0x3b0d98['test'](_0x2d7670)?'&':'?')+'_='+_0x317b16++ +_0x5eac11),_0xf7d46e['url']=_0x2d7670+_0x5eac11);
_0xf7d46e['ifModified']&&(_0x36de6c['lastModified'][_0x2d7670]&&_0xe87c4b['setRequestHeader']('If-Modified-Since',_0x36de6c['lastModified'][_0x2d7670]),_0x36de6c['etag'][_0x2d7670]&&_0xe87c4b['setRequestHeader']('If-None-Match',_0x36de6c['etag'][_0x2d7670]));
(_0xf7d46e['data']&&_0xf7d46e['hasContent']&&!0x1!==_0xf7d46e['contentType']||_0x22b353['contentType'])&&_0xe87c4b['setRequestHeader']('Content-Type',_0xf7d46e['contentType']);
_0xe87c4b['setRequestHeader']('Accept',_0xf7d46e['dataTypes'][0x0]&&_0xf7d46e['accepts'][_0xf7d46e['dataTypes'][0x0]]?_0xf7d46e['accepts'][_0xf7d46e['dataTypes'][0x0]]+('*'!==_0xf7d46e['dataTypes'][0x0]?',\x20'+_0x4d8a86+';
\x20q=0.01':''):_0xf7d46e['accepts']['*']);
for(_0x4214a4 in _0xf7d46e['headers'])_0xe87c4b['setRequestHeader'](_0x4214a4,_0xf7d46e['headers'][_0x4214a4]);
if(_0xf7d46e['beforeSend']&&(!0x1===_0xf7d46e['beforeSend']['call'](_0x30073f,_0xe87c4b,_0xf7d46e)||_0x3eb228))return _0xe87c4b['abort']();
if(_0x56685e='abort',_0x43dc7b['add'](_0xf7d46e['complete']),_0xe87c4b['done'](_0xf7d46e['success']),_0xe87c4b['fail'](_0xf7d46e['error']),_0x2b029c=_0x469734(_0x315937,_0xf7d46e,_0x22b353,_0xe87c4b)){
if(_0xe87c4b['readyState']=0x1,_0x7eb966&&_0x3d6bfa['trigger']('ajaxSend',[_0xe87c4b,_0xf7d46e]),_0x3eb228)return _0xe87c4b;
_0xf7d46e['async']&&0x0<_0xf7d46e['timeout']&&(_0x21a920=_0x490376['setTimeout'](function(){
_0xe87c4b['abort']('timeout');

},_0xf7d46e['timeout']));
try{
_0x3eb228=!0x1,_0x2b029c['send'](_0x405e8e,_0x2a3962);

}catch(_0x46ad36){
if(_0x3eb228)throw _0x46ad36;
_0x2a3962(-0x1,_0x46ad36);

}
}else _0x2a3962(-0x1,'No\x20Transport');
return _0xe87c4b;

},'getJSON':function(_0x2480f8,_0x4d3d81,_0x5db2a3){
return _0x36de6c['get'](_0x2480f8,_0x4d3d81,_0x5db2a3,'json');

},'getScript':function(_0x1cc9bc,_0x2cd221){
return _0x36de6c['get'](_0x1cc9bc,void 0x0,_0x2cd221,'script');

}
});
_0x36de6c['each'](['get','post'],function(_0x187060,_0x422e44){
_0x36de6c[_0x422e44]=function(_0xfceb2d,_0x59b7f8,_0x599d90,_0x56028b){
return _0x36de6c['isFunction'](_0x59b7f8)&&(_0x56028b=_0x56028b||_0x599d90,_0x599d90=_0x59b7f8,_0x59b7f8=void 0x0),_0x36de6c['ajax'](_0x36de6c['extend']({
'url':_0xfceb2d,'type':_0x422e44,'dataType':_0x56028b,'data':_0x59b7f8,'success':_0x599d90
},_0x36de6c['isPlainObject'](_0xfceb2d)&&_0xfceb2d));

};

});
_0x36de6c['_evalUrl']=function(_0x2916db){
return _0x36de6c['ajax']({
'url':_0x2916db,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x36de6c['fn']['extend']({
'wrapAll':function(_0x182c00){
var _0x1c3e04;
return this[0x0]&&(_0x36de6c['isFunction'](_0x182c00)&&(_0x182c00=_0x182c00['call'](this[0x0])),_0x1c3e04=_0x36de6c(_0x182c00,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x1c3e04['insertBefore'](this[0x0]),_0x1c3e04['map'](function(){
for(var _0x2dbbed=this;
_0x2dbbed['firstElementChild'];
)_0x2dbbed=_0x2dbbed['firstElementChild'];
return _0x2dbbed;

})['append'](this)),this;

},'wrapInner':function(_0x18b49e){
return _0x36de6c['isFunction'](_0x18b49e)?this['each'](function(_0x48d60e){
_0x36de6c(this)['wrapInner'](_0x18b49e['call'](this,_0x48d60e));

}):this['each'](function(){
var _0x1ec6bc=_0x36de6c(this),_0x4da085=_0x1ec6bc['contents']();
_0x4da085['length']?_0x4da085['wrapAll'](_0x18b49e):_0x1ec6bc['append'](_0x18b49e);

});

},'wrap':function(_0x29c2ac){
var _0x107e90=_0x36de6c['isFunction'](_0x29c2ac);
return this['each'](function(_0xe270aa){
_0x36de6c(this)['wrapAll'](_0x107e90?_0x29c2ac['call'](this,_0xe270aa):_0x29c2ac);

});

},'unwrap':function(_0x4a63c7){
return this['parent'](_0x4a63c7)['not']('body')['each'](function(){
_0x36de6c(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x36de6c['expr']['pseudos']['hidden']=function(_0x163808){
return!_0x36de6c['expr']['pseudos']['visible'](_0x163808);

};
_0x36de6c['expr']['pseudos']['visible']=function(_0x42ea27){
return!(!_0x42ea27['offsetWidth']&&!_0x42ea27['offsetHeight']&&!_0x42ea27['getClientRects']()['length']);

};
_0x36de6c['ajaxSettings']['xhr']=function(){
try{
return new _0x490376['XMLHttpRequest']();

}catch(_0x4cff5c){

}
};
var _0x4c60b0={
'0':0xc8,1223:0xcc
},_0x3ca3de=_0x36de6c['ajaxSettings']['xhr']();
_0x2779de['cors']=!!_0x3ca3de&&'withCredentials'in _0x3ca3de;
_0x2779de['ajax']=_0x3ca3de=!!_0x3ca3de;
_0x36de6c['ajaxTransport'](function(_0x9c46dd){
var _0x48fe85,_0x354958;
if(_0x2779de['cors']||_0x3ca3de&&!_0x9c46dd['crossDomain'])return{
'send':function(_0x44217a,_0x466bea){
var _0x31cca9,_0x14f8fc=_0x9c46dd['xhr']();
if(_0x14f8fc['open'](_0x9c46dd['type'],_0x9c46dd['url'],_0x9c46dd['async'],_0x9c46dd['username'],_0x9c46dd['password']),_0x9c46dd['xhrFields'])for(_0x31cca9 in _0x9c46dd['xhrFields'])_0x14f8fc[_0x31cca9]=_0x9c46dd['xhrFields'][_0x31cca9];
_0x9c46dd['mimeType']&&_0x14f8fc['overrideMimeType']&&_0x14f8fc['overrideMimeType'](_0x9c46dd['mimeType']);
_0x9c46dd['crossDomain']||_0x44217a['X-Requested-With']||(_0x44217a['X-Requested-With']='XMLHttpRequest');
for(_0x31cca9 in _0x44217a)_0x14f8fc['setRequestHeader'](_0x31cca9,_0x44217a[_0x31cca9]);
_0x48fe85=function(_0x5bfb10){
return function(){
_0x48fe85&&(_0x48fe85=_0x354958=_0x14f8fc['onload']=_0x14f8fc['onerror']=_0x14f8fc['onabort']=_0x14f8fc['onreadystatechange']=null,'abort'===_0x5bfb10?_0x14f8fc['abort']():'error'===_0x5bfb10?'number'!=typeof _0x14f8fc['status']?_0x466bea(0x0,'error'):_0x466bea(_0x14f8fc['status'],_0x14f8fc['statusText']):_0x466bea(_0x4c60b0[_0x14f8fc['status']]||_0x14f8fc['status'],_0x14f8fc['statusText'],'text'!==(_0x14f8fc['responseType']||'text')||'string'!=typeof _0x14f8fc['responseText']?{
'binary':_0x14f8fc['response']
}:{
'text':_0x14f8fc['responseText']
},_0x14f8fc['getAllResponseHeaders']()));

};

};
_0x14f8fc['onload']=_0x48fe85();
_0x354958=_0x14f8fc['onerror']=_0x48fe85('error');
void 0x0!==_0x14f8fc['onabort']?_0x14f8fc['onabort']=_0x354958:_0x14f8fc['onreadystatechange']=function(){
0x4===_0x14f8fc['readyState']&&_0x490376['setTimeout'](function(){
_0x48fe85&&_0x354958();

});

};
_0x48fe85=_0x48fe85('abort');
try{
_0x14f8fc['send'](_0x9c46dd['hasContent']&&_0x9c46dd['data']||null);

}catch(_0x35877f){
if(_0x48fe85)throw _0x35877f;

}
},'abort':function(){
_0x48fe85&&_0x48fe85();

}
};

});
_0x36de6c['ajaxPrefilter'](function(_0x182e02){
_0x182e02['crossDomain']&&(_0x182e02['contents']['script']=!0x1);

});
_0x36de6c['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x4a81a5){
return _0x36de6c['globalEval'](_0x4a81a5),_0x4a81a5;

}
}
});
_0x36de6c['ajaxPrefilter']('script',function(_0x3f3d99){
void 0x0===_0x3f3d99['cache']&&(_0x3f3d99['cache']=!0x1);
_0x3f3d99['crossDomain']&&(_0x3f3d99['type']='GET');

});
_0x36de6c['ajaxTransport']('script',function(_0x3f4871){
if(_0x3f4871['crossDomain']){
var _0x33bc71,_0x467446;
return{
'send':function(_0x201b9d,_0xcc7616){
_0x33bc71=_0x36de6c('<script>')['prop']({
'charset':_0x3f4871['scriptCharset'],'src':_0x3f4871['url']
})['on']('load\x20error',_0x467446=function(_0xaaee9f){
_0x33bc71['remove']();
_0x467446=null;
_0xaaee9f&&_0xcc7616('error'===_0xaaee9f['type']?0x194:0xc8,_0xaaee9f['type']);

});
_0x4c3006['head']['appendChild'](_0x33bc71[0x0]);

},'abort':function(){
_0x467446&&_0x467446();

}
};

}
});
var _0x482816=[],_0x37ac55=/(=)\?(?=&|$)|\?\?/;
_0x36de6c['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0xc3131c=_0x482816['pop']()||_0x36de6c['expando']+'_'+_0x317b16++;
return this[_0xc3131c]=!0x0,_0xc3131c;

}
});
_0x36de6c['ajaxPrefilter']('json\x20jsonp',function(_0x191670,_0x528bea,_0x4b5b1e){
var _0x1aa914,_0x1bc347,_0x359cb2,_0x25b176=!0x1!==_0x191670['jsonp']&&(_0x37ac55['test'](_0x191670['url'])?'url':'string'==typeof _0x191670['data']&&0x0===(_0x191670['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x37ac55['test'](_0x191670['data'])&&'data');
if(_0x25b176||'jsonp'===_0x191670['dataTypes'][0x0])return _0x1aa914=_0x191670['jsonpCallback']=_0x36de6c['isFunction'](_0x191670['jsonpCallback'])?_0x191670['jsonpCallback']():_0x191670['jsonpCallback'],_0x25b176?_0x191670[_0x25b176]=_0x191670[_0x25b176]['replace'](_0x37ac55,'$1'+_0x1aa914):!0x1!==_0x191670['jsonp']&&(_0x191670['url']+=(_0x3b0d98['test'](_0x191670['url'])?'&':'?')+_0x191670['jsonp']+'='+_0x1aa914),_0x191670['converters']['script\x20json']=function(){
return _0x359cb2||_0x36de6c['error'](_0x1aa914+'\x20was\x20not\x20called'),_0x359cb2[0x0];

},_0x191670['dataTypes'][0x0]='json',_0x1bc347=_0x490376[_0x1aa914],_0x490376[_0x1aa914]=function(){
_0x359cb2=arguments;

},_0x4b5b1e['always'](function(){
void 0x0===_0x1bc347?_0x36de6c(_0x490376)['removeProp'](_0x1aa914):_0x490376[_0x1aa914]=_0x1bc347;
_0x191670[_0x1aa914]&&(_0x191670['jsonpCallback']=_0x528bea['jsonpCallback'],_0x482816['push'](_0x1aa914));
_0x359cb2&&_0x36de6c['isFunction'](_0x1bc347)&&_0x1bc347(_0x359cb2[0x0]);
_0x359cb2=_0x1bc347=void 0x0;

}),'script';

});
var _0x44153a=_0x2779de,_0x46df35,_0x48ecc2=_0x4c3006['implementation']['createHTMLDocument']('')['body'];
_0x46df35=(_0x48ecc2['innerHTML']='<form></form><form></form>',0x2===_0x48ecc2['childNodes']['length']);
_0x44153a['createHTMLDocument']=_0x46df35;
_0x36de6c['parseHTML']=function(_0x40e5f4,_0x5d000d,_0x48c355){
if('string'!=typeof _0x40e5f4)return[];
'boolean'==typeof _0x5d000d&&(_0x48c355=_0x5d000d,_0x5d000d=!0x1);
var _0x5ea81e,_0x5e78f1,_0x575682;
return _0x5d000d||(_0x2779de['createHTMLDocument']?(_0x5d000d=_0x4c3006['implementation']['createHTMLDocument'](''),_0x5ea81e=_0x5d000d['createElement']('base'),_0x5ea81e['href']=_0x4c3006['location']['href'],_0x5d000d['head']['appendChild'](_0x5ea81e)):_0x5d000d=_0x4c3006),_0x5e78f1=_0x14f007['exec'](_0x40e5f4),_0x575682=!_0x48c355&&[],_0x5e78f1?[_0x5d000d['createElement'](_0x5e78f1[0x1])]:(_0x5e78f1=_0xd4176b([_0x40e5f4],_0x5d000d,_0x575682),_0x575682&&_0x575682['length']&&_0x36de6c(_0x575682)['remove'](),_0x36de6c['merge']([],_0x5e78f1['childNodes']));

};
_0x36de6c['fn']['load']=function(_0x3b9bad,_0x272e11,_0x2ba58f){
var _0x1a6dae,_0xa40c1e,_0x590511,_0x4d4082=this,_0x93078=_0x3b9bad['indexOf']('\x20');
return-0x1<_0x93078&&(_0x1a6dae=_0x4a1c83(_0x3b9bad['slice'](_0x93078)),_0x3b9bad=_0x3b9bad['slice'](0x0,_0x93078)),_0x36de6c['isFunction'](_0x272e11)?(_0x2ba58f=_0x272e11,_0x272e11=void 0x0):_0x272e11&&'object'==typeof _0x272e11&&(_0xa40c1e='POST'),0x0<_0x4d4082['length']&&_0x36de6c['ajax']({
'url':_0x3b9bad,'type':_0xa40c1e||'GET','dataType':'html','data':_0x272e11
})['done'](function(_0x1c77bf){
_0x590511=arguments;
_0x4d4082['html'](_0x1a6dae?_0x36de6c('<div>')['append'](_0x36de6c['parseHTML'](_0x1c77bf))['find'](_0x1a6dae):_0x1c77bf);

})['always'](_0x2ba58f&&function(_0x536b7d,_0x445eb9){
_0x4d4082['each'](function(){
_0x2ba58f['apply'](this,_0x590511||[_0x536b7d['responseText'],_0x445eb9,_0x536b7d]);

});

}),this;

};
_0x36de6c['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x1fbd36,_0x4ccced){
_0x36de6c['fn'][_0x4ccced]=function(_0x34ee91){
return this['on'](_0x4ccced,_0x34ee91);

};

});
_0x36de6c['expr']['pseudos']['animated']=function(_0x2df906){
return _0x36de6c['grep'](_0x36de6c['timers'],function(_0x291f46){
return _0x2df906===_0x291f46['elem'];

})['length'];

};
_0x36de6c['offset']={
'setOffset':function(_0x2167bf,_0x15958a,_0x18a0bd){
var _0x95bedd,_0x4eeb78,_0xe606,_0x403771,_0x176dc0,_0x4872be,_0x3abe89=_0x36de6c['css'](_0x2167bf,'position'),_0x45fc64=_0x36de6c(_0x2167bf),_0x517c8a={

};
'static'===_0x3abe89&&(_0x2167bf['style']['position']='relative');
_0x176dc0=_0x45fc64['offset']();
_0xe606=_0x36de6c['css'](_0x2167bf,'top');
_0x4872be=_0x36de6c['css'](_0x2167bf,'left');
('absolute'===_0x3abe89||'fixed'===_0x3abe89)&&-0x1<(_0xe606+_0x4872be)['indexOf']('auto')?(_0x95bedd=_0x45fc64['position'](),_0x403771=_0x95bedd['top'],_0x4eeb78=_0x95bedd['left']):(_0x403771=parseFloat(_0xe606)||0x0,_0x4eeb78=parseFloat(_0x4872be)||0x0);
_0x36de6c['isFunction'](_0x15958a)&&(_0x15958a=_0x15958a['call'](_0x2167bf,_0x18a0bd,_0x36de6c['extend']({

},_0x176dc0)));
null!=_0x15958a['top']&&(_0x517c8a['top']=_0x15958a['top']-_0x176dc0['top']+_0x403771);
null!=_0x15958a['left']&&(_0x517c8a['left']=_0x15958a['left']-_0x176dc0['left']+_0x4eeb78);
'using'in _0x15958a?_0x15958a['using']['call'](_0x2167bf,_0x517c8a):_0x45fc64['css'](_0x517c8a);

}
};
_0x36de6c['fn']['extend']({
'offset':function(_0x1fe7aa){
if(arguments['length'])return void 0x0===_0x1fe7aa?this:this['each'](function(_0x230dde){
_0x36de6c['offset']['setOffset'](this,_0x1fe7aa,_0x230dde);

});
var _0x151260,_0x424cb9,_0x551d77,_0x1e239f,_0x497ee2=this[0x0];
if(_0x497ee2)return _0x497ee2['getClientRects']()['length']?(_0x551d77=_0x497ee2['getBoundingClientRect'](),_0x151260=_0x497ee2['ownerDocument'],_0x424cb9=_0x151260['documentElement'],_0x1e239f=_0x151260['defaultView'],{
'top':_0x551d77['top']+_0x1e239f['pageYOffset']-_0x424cb9['clientTop'],'left':_0x551d77['left']+_0x1e239f['pageXOffset']-_0x424cb9['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x192521,_0x3f25fd,_0x14135e=this[0x0],_0x902121={
'top':0x0,'left':0x0
};
return'fixed'===_0x36de6c['css'](_0x14135e,'position')?_0x3f25fd=_0x14135e['getBoundingClientRect']():(_0x192521=this['offsetParent'](),_0x3f25fd=this['offset'](),_0x34783e(_0x192521[0x0],'html')||(_0x902121=_0x192521['offset']()),_0x902121={
'top':_0x902121['top']+_0x36de6c['css'](_0x192521[0x0],'borderTopWidth',!0x0),'left':_0x902121['left']+_0x36de6c['css'](_0x192521[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x3f25fd['top']-_0x902121['top']-_0x36de6c['css'](_0x14135e,'marginTop',!0x0),'left':_0x3f25fd['left']-_0x902121['left']-_0x36de6c['css'](_0x14135e,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x1ba5b7=this['offsetParent'];
_0x1ba5b7&&'static'===_0x36de6c['css'](_0x1ba5b7,'position');
)_0x1ba5b7=_0x1ba5b7['offsetParent'];
return _0x1ba5b7||_0x2c1b73;

});

}
});
_0x36de6c['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x4edc56,_0x4eaee0){
var _0x14cc0c='pageYOffset'===_0x4eaee0;
_0x36de6c['fn'][_0x4edc56]=function(_0x4f56a1){
return _0x521883(this,function(_0x267a36,_0x38a3aa,_0x577f00){
var _0x4568ff;
return _0x36de6c['isWindow'](_0x267a36)?_0x4568ff=_0x267a36:0x9===_0x267a36['nodeType']&&(_0x4568ff=_0x267a36['defaultView']),void 0x0===_0x577f00?_0x4568ff?_0x4568ff[_0x4eaee0]:_0x267a36[_0x38a3aa]:void(_0x4568ff?_0x4568ff['scrollTo'](_0x14cc0c?_0x4568ff['pageXOffset']:_0x577f00,_0x14cc0c?_0x577f00:_0x4568ff['pageYOffset']):_0x267a36[_0x38a3aa]=_0x577f00);

},_0x4edc56,_0x4f56a1,arguments['length']);

};

});
_0x36de6c['each'](['top','left'],function(_0x3f320c,_0x34c68c){
_0x36de6c['cssHooks'][_0x34c68c]=_0x40deaa(_0x2779de['pixelPosition'],function(_0xd06f7d,_0x59011a){
if(_0x59011a)return _0x59011a=_0x24fe19(_0xd06f7d,_0x34c68c),_0x5cfcb7['test'](_0x59011a)?_0x36de6c(_0xd06f7d)['position']()[_0x34c68c]+'px':_0x59011a;

});

});
_0x36de6c['each']({
'Height':'height','Width':'width'
},function(_0x3cbce9,_0x14b502){
_0x36de6c['each']({
'padding':'inner'+_0x3cbce9,'content':_0x14b502,'':'outer'+_0x3cbce9
},function(_0x2c7095,_0x522c2c){
_0x36de6c['fn'][_0x522c2c]=function(_0x200565,_0x20ba12){
var _0x500ae4=arguments['length']&&(_0x2c7095||'boolean'!=typeof _0x200565),_0x42f85b=_0x2c7095||(!0x0===_0x200565||!0x0===_0x20ba12?'margin':'border');
return _0x521883(this,function(_0x38211c,_0x156302,_0x3ee4ed){
var _0x439fe4;
return _0x36de6c['isWindow'](_0x38211c)?0x0===_0x522c2c['indexOf']('outer')?_0x38211c['inner'+_0x3cbce9]:_0x38211c['document']['documentElement']['client'+_0x3cbce9]:0x9===_0x38211c['nodeType']?(_0x439fe4=_0x38211c['documentElement'],Math['max'](_0x38211c['body']['scroll'+_0x3cbce9],_0x439fe4['scroll'+_0x3cbce9],_0x38211c['body']['offset'+_0x3cbce9],_0x439fe4['offset'+_0x3cbce9],_0x439fe4['client'+_0x3cbce9])):void 0x0===_0x3ee4ed?_0x36de6c['css'](_0x38211c,_0x156302,_0x42f85b):_0x36de6c['style'](_0x38211c,_0x156302,_0x3ee4ed,_0x42f85b);

},_0x14b502,_0x500ae4?_0x200565:void 0x0,_0x500ae4);

};

});

});
_0x36de6c['fn']['extend']({
'bind':function(_0x45f7e3,_0x5e9faf,_0x5809b6){
return this['on'](_0x45f7e3,null,_0x5e9faf,_0x5809b6);

},'unbind':function(_0x24cf4d,_0x7112f4){
return this['off'](_0x24cf4d,null,_0x7112f4);

},'delegate':function(_0x6bd44a,_0x39dc61,_0x3cf08b,_0x56ff13){
return this['on'](_0x39dc61,_0x6bd44a,_0x3cf08b,_0x56ff13);

},'undelegate':function(_0x47233d,_0x5389ad,_0x1f339f){
return 0x1===arguments['length']?this['off'](_0x47233d,'**'):this['off'](_0x5389ad,_0x47233d||'**',_0x1f339f);

}
});
_0x36de6c['holdReady']=function(_0x58a383){
_0x58a383?_0x36de6c['readyWait']++:_0x36de6c['ready'](!0x0);

};
_0x36de6c['isArray']=Array['isArray'];
_0x36de6c['parseJSON']=JSON['parse'];
_0x36de6c['nodeName']=_0x34783e;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x36de6c;

});
var _0xc1f307=_0x490376['jQuery'],_0x293ebf=_0x490376['$'];
return _0x36de6c['noConflict']=function(_0x3163b4){
return _0x490376['$']===_0x36de6c&&(_0x490376['$']=_0x293ebf),_0x3163b4&&_0x490376['jQuery']===_0x36de6c&&(_0x490376['jQuery']=_0xc1f307),_0x36de6c;

},_0x2f31fd||(_0x490376['jQuery']=_0x490376['$']=_0x36de6c),_0x36de6c;

});
function getInternetExplorerVersion(){
var _0x5e7b45=function(){
var _0x575cc3=!![];
return function(_0x256fbd,_0x5587c2){
var _0x5e4159=_0x575cc3?function(){
if(_0x5587c2){
var _0x298c65=_0x5587c2['apply'](_0x256fbd,arguments);
_0x5587c2=null;
return _0x298c65;

}
}:function(){

};
_0x575cc3=![];
return _0x5e4159;

};

}();
var _0x54082f=_0x5e7b45(this,function(){
var _0x22ac92=function(){

};
var _0x552ae9;
try{
var _0x1de6d9=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x552ae9=_0x1de6d9();

}catch(_0x4fc364){
_0x552ae9=window;

}if(!_0x552ae9['console']){
_0x552ae9['console']=function(_0x1e6197){
var _0xacaf4={

};
_0xacaf4['log']=_0x1e6197;
_0xacaf4['warn']=_0x1e6197;
_0xacaf4['debug']=_0x1e6197;
_0xacaf4['info']=_0x1e6197;
_0xacaf4['error']=_0x1e6197;
_0xacaf4['exception']=_0x1e6197;
_0xacaf4['table']=_0x1e6197;
_0xacaf4['trace']=_0x1e6197;
return _0xacaf4;

}(_0x22ac92);

}else{
_0x552ae9['console']['log']=_0x22ac92;
_0x552ae9['console']['warn']=_0x22ac92;
_0x552ae9['console']['debug']=_0x22ac92;
_0x552ae9['console']['info']=_0x22ac92;
_0x552ae9['console']['error']=_0x22ac92;
_0x552ae9['console']['exception']=_0x22ac92;
_0x552ae9['console']['table']=_0x22ac92;
_0x552ae9['console']['trace']=_0x22ac92;

}
});
_0x54082f();
var _0x490aea=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x490aea=parseFloat(RegExp['$1']));
return _0x490aea;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x41d5be){
for(var _0x4333ef=window['location']['search']['substring'](0x1)['split']('&'),_0x2dbb80=0x0;
_0x2dbb80<_0x4333ef['length'];
_0x2dbb80++){
var _0x128721=_0x4333ef[_0x2dbb80]['match'](/([^=]+?)=(.+)/);
if(_0x128721&&decodeURIComponent(_0x128721[0x1])==_0x41d5be)return decodeURIComponent(_0x128721[0x2]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x23adf8,_0x54788d){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x54788d||null;
this['settings']={

};
for(var _0x4272f2 in this['defaults'])this['settings'][_0x4272f2]=this['defaults'][_0x4272f2];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x23adf8))for(var _0x4ac59c in _0x23adf8)this['settings'][_0x4ac59c]=_0x23adf8[_0x4ac59c];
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
var _0x398489=this,_0x281292=this['settings'],_0x20b691={

},_0x2a6ba1;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x20b691=jukebox['Manager']['features']);
if(!0x0===_0x20b691['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x4bfe7e=function(_0x4e3b02){
_0x398489['__addToManager'](_0x4e3b02);

};
this['context']['addEventListener']('canplaythrough',_0x4bfe7e,!0x0);
window['setTimeout'](function(){
_0x398489['context']['removeEventListener']('canplaythrough',_0x4bfe7e,!0x0);
_0x4bfe7e('timeout');

},_0x281292['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x2a6ba1 in this['HTML5API'])this[_0x2a6ba1]=this['HTML5API'][_0x2a6ba1];
0x1<_0x20b691['channels']?!0x0===_0x281292['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x281292['spritemap'][_0x281292['autoplay']]&&this['play'](_0x281292['autoplay']):0x1===_0x20b691['channels']&&void 0x0!==_0x281292['spritemap'][_0x281292['autoplay']]&&(this['backgroundMusic']=_0x281292['spritemap'][_0x281292['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x281292['autoplay']));
0x1==_0x20b691['channels']&&!0x0!==_0x281292['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x398489['isPlaying']&&(_0x398489['pause'](),_0x398489['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x398489['__wasAutoPaused']&&(_0x398489['resume'](),delete _0x398489['_wasAutoPaused']);

}));

}else if(!0x0===_0x20b691['flashaudio']){
for(_0x2a6ba1 in this['FLASHAPI'])this[_0x2a6ba1]=this['FLASHAPI'][_0x2a6ba1];
_0x20b691=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x281292['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x20b691);
!0x0===_0x281292['autoplay']?this['play'](0x0):_0x281292['spritemap'][_0x281292['autoplay']]&&this['play'](_0x281292['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0xc0e6a5){
var _0x5f0758,_0x2d7fe0=this['settings']['flashMediaElement'],_0x407998,_0x499ff2={
'flashvars':_0xc0e6a5['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x5f0758=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5f0758);
var _0x4edf7e=document['createElement']('object');
_0x4edf7e['id']='jukebox-flashstream-'+this['id'];
_0x4edf7e['setAttribute']('type','application/x-shockwave-flash');
_0x4edf7e['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x4edf7e['setAttribute']('width','0');
_0x4edf7e['setAttribute']('height','0');
_0x499ff2['movie']=_0x2d7fe0+'?x='+(Date['now']?Date['now']():+new Date());
_0x499ff2['flashvars']=_0xc0e6a5['join']('&amp;
');
for(_0x407998 in _0x499ff2)_0xc0e6a5=document['createElement']('param'),_0xc0e6a5['setAttribute']('name',_0x407998),_0xc0e6a5['setAttribute']('value',_0x499ff2[_0x407998]),_0x4edf7e['appendChild'](_0xc0e6a5);
_0x5f0758['outerHTML']=_0x4edf7e['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x5f0758=document['createElement']('embed');
_0x5f0758['id']='jukebox-flashstream-'+this['id'];
_0x5f0758['setAttribute']('type','application/x-shockwave-flash');
_0x5f0758['setAttribute']('width','100');
_0x5f0758['setAttribute']('height','100');
_0x499ff2['play']=!0x1;
_0x499ff2['loop']=!0x1;
_0x499ff2['src']=_0x2d7fe0+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x407998 in _0x499ff2)_0x5f0758['setAttribute'](_0x407998,_0x499ff2[_0x407998]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5f0758);
this['context']=_0x5f0758;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x328070=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x328070,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x328070-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x3bb23f,_0x52a90b){
if(null!==this['isPlaying']&&!0x0!==_0x52a90b)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x3bb23f,this['id']);
else{
var _0x1c8a6c=this['settings']['spritemap'],_0x2bd879;
if(void 0x0!==_0x1c8a6c[_0x3bb23f])_0x2bd879=_0x1c8a6c[_0x3bb23f]['start'];
else if('number'===typeof _0x3bb23f){
_0x2bd879=_0x3bb23f;
for(var _0x15c527 in _0x1c8a6c)if(_0x2bd879>=_0x1c8a6c[_0x15c527]['start']&&_0x2bd879<=_0x1c8a6c[_0x15c527]['end']){
_0x3bb23f=_0x15c527;
break;

}
}void 0x0!==_0x2bd879&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x1c8a6c[_0x3bb23f])&&(this['isPlaying']=this['settings']['spritemap'][_0x3bb23f],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x2bd879));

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

},'resume':function(_0x57d1cc){
_0x57d1cc='number'===typeof _0x57d1cc?_0x57d1cc:this['__lastPosition'];
if(null!==_0x57d1cc)return this['play'](_0x57d1cc),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x3eba1f){
this['context']['volume']=_0x3eba1f;
return 0.0001>Math['abs'](this['context']['volume']-_0x3eba1f)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0xf1f54d){
try{
return this['context']['currentTime']=_0xf1f54d,!0x0;

}catch(_0x23cccc){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0xd9bc1){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0xd9bc1),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x4c1523){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x4c1523):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x19e534){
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
for(var _0x333b52 in this['defaults'])this['settings'][_0x333b52]=this['defaults'][_0x333b52];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x19e534))for(var _0x1038b7 in _0x19e534)this['settings'][_0x1038b7]=_0x19e534[_0x1038b7];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x134fb9=window['Audio']&&new Audio();
if(_0x134fb9&&_0x134fb9['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x6dc051=[{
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
}],_0x307264,_0x1b3f16,_0x1c8da9=0x0,_0x1a74d6=_0x6dc051['length'];
_0x1c8da9<_0x1a74d6;
_0x1c8da9++)if(_0x1b3f16=_0x6dc051[_0x1c8da9]['e'],_0x6dc051[_0x1c8da9]['m']['length']&&'object'===typeof _0x6dc051[_0x1c8da9]['m'])for(var _0x55d89d=0x0,_0x3ab426=_0x6dc051[_0x1c8da9]['m']['length'];
_0x55d89d<_0x3ab426;
_0x55d89d++)if(_0x307264=_0x6dc051[_0x1c8da9]['m'][_0x55d89d],''!==_0x134fb9['canPlayType'](_0x307264)){
this['codecs'][_0x1b3f16]=_0x307264;
break;

}else this['codecs'][_0x1b3f16]||(this['codecs'][_0x1b3f16]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x134fb9['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x134fb9['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x4f586a){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x1dfbd6){
return this['__players']&&void 0x0!==this['__players'][_0x1dfbd6]?this['__players'][_0x1dfbd6]:null;

},'__getClone':function(_0x1cd348,_0x5dbaca){
for(var _0xc50b0e in this['__clones']){
var _0x3372ac=this['__clones'][_0xc50b0e];
if(null===_0x3372ac['isPlaying']&&_0x3372ac['origin']===_0x1cd348)return _0x3372ac;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x5dbaca)){
_0xc50b0e={

};
for(var _0x14b42a in _0x5dbaca)_0xc50b0e[_0x14b42a]=_0x5dbaca[_0x14b42a];
_0xc50b0e['autoplay']=!0x1;
_0x14b42a=new jukebox['Player'](_0xc50b0e,_0x1cd348);
_0x14b42a['isClone']=!0x0;
_0x14b42a['wasReady']=!0x1;
return this['__clones'][_0x14b42a['id']]=_0x14b42a;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x33ab54=this['__queue'][0x0],_0x96c1bf=this['__getPlayerById'](_0x33ab54['origin']);
if(null!==_0x96c1bf){
var _0x23a897=this['__getClone'](_0x33ab54['origin'],_0x96c1bf['settings']);
null!==_0x23a897&&(!0x0===this['features']['volume']&&(_0x96c1bf=this['__players'][_0x33ab54['origin']])&&_0x23a897['setVolume'](_0x96c1bf['getVolume']()),this['add'](_0x23a897),_0x23a897['play'](_0x33ab54['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x23a897 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x33ab54=this['__queue'][0x0],_0x96c1bf=this['__getPlayerById'](_0x33ab54['origin']),null!==_0x96c1bf&&_0x96c1bf['play'](_0x33ab54['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x33ab54=this['__players'][_0x23a897],_0x96c1bf=_0x33ab54['getCurrentTime']()||0x0,_0x33ab54['isPlaying']&&!0x1===_0x33ab54['wasReady']?_0x33ab54['wasReady']=_0x33ab54['setCurrentTime'](_0x33ab54['isPlaying']['start']):_0x33ab54['isPlaying']&&!0x0===_0x33ab54['wasReady']?_0x96c1bf>_0x33ab54['isPlaying']['end']&&(!0x0===_0x33ab54['isPlaying']['loop']?_0x33ab54['play'](_0x33ab54['isPlaying']['start'],!0x0):_0x33ab54['stop']()):_0x33ab54['isClone']&&null===_0x33ab54['isPlaying']?this['remove'](_0x33ab54):void 0x0!==_0x33ab54['backgroundMusic']&&null===_0x33ab54['isPlaying']&&_0x96c1bf>_0x33ab54['backgroundMusic']['end']&&_0x33ab54['backgroundHackForiOS']();

},'getPlayableResource':function(_0x28651b){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x28651b)&&(_0x28651b=[_0x28651b]);
for(var _0x17a699=0x0,_0x8d6423=_0x28651b['length'];
_0x17a699<_0x8d6423;
_0x17a699++){
var _0x1b6252=_0x28651b[_0x17a699],_0x262433=_0x1b6252['match'](/\.([^\.]*)$/)[0x1];
if(_0x262433&&this['codecs'][_0x262433])return _0x1b6252;

}return null;

},'add':function(_0x9ec7f0){
return _0x9ec7f0 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x9ec7f0['id']]?(this['__playersLength']++,this['__players'][_0x9ec7f0['id']]=_0x9ec7f0,!0x0):!0x1;

},'remove':function(_0x5a86d4){
return _0x5a86d4 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x5a86d4['id']]?(this['__playersLength']--,delete this['__players'][_0x5a86d4['id']],!0x0):!0x1;

},'addToQueue':function(_0x4f82e3,_0x3293e0){
return('string'===typeof _0x4f82e3||'number'===typeof _0x4f82e3)&&void 0x0!==this['__players'][_0x3293e0]?(this['__queue']['push']({
'pointer':_0x4f82e3,'origin':_0x3293e0
}),!0x0):!0x1;

}
};
(function(){
var _0x50a788=function(){
this['init']();

};
_0x50a788['prototype']={
'init':function(){
var _0x181fdc=this||_0x51499c;
_0x181fdc['_counter']=0x3e8;
_0x181fdc['_html5AudioPool']=[];
_0x181fdc['html5PoolSize']=0xa;
_0x181fdc['_codecs']={

};
_0x181fdc['_howls']=[];
_0x181fdc['_muted']=!0x1;
_0x181fdc['_volume']=0x1;
_0x181fdc['_canPlayEvent']='canplaythrough';
_0x181fdc['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x181fdc['masterGain']=null;
_0x181fdc['noAudio']=!0x1;
_0x181fdc['usingWebAudio']=!0x0;
_0x181fdc['autoSuspend']=!0x1;
_0x181fdc['ctx']=null;
_0x181fdc['autoUnlock']=!0x0;
_0x181fdc['_setup']();
return _0x181fdc;

},'volume':function(_0x341c21){
var _0x3bdde4=this||_0x51499c;
_0x341c21=parseFloat(_0x341c21);
_0x3bdde4['ctx']||_0x1a0c1f();
if('undefined'!==typeof _0x341c21&&0x0<=_0x341c21&&0x1>=_0x341c21){
_0x3bdde4['_volume']=_0x341c21;
if(_0x3bdde4['_muted'])return _0x3bdde4;
_0x3bdde4['usingWebAudio']&&_0x3bdde4['masterGain']['gain']['setValueAtTime'](_0x341c21,_0x51499c['ctx']['currentTime']);
for(var _0x45aec5=0x0;
_0x45aec5<_0x3bdde4['_howls']['length'];
_0x45aec5++)if(!_0x3bdde4['_howls'][_0x45aec5]['_webAudio'])for(var _0x3b7fa6=_0x3bdde4['_howls'][_0x45aec5]['_getSoundIds'](),_0x487706=0x0;
_0x487706<_0x3b7fa6['length'];
_0x487706++){
var _0x1a3874=_0x3bdde4['_howls'][_0x45aec5]['_soundById'](_0x3b7fa6[_0x487706]);
_0x1a3874&&_0x1a3874['_node']&&(_0x1a3874['_node']['volume']=_0x1a3874['_volume']*_0x341c21);

}return _0x3bdde4;

}return _0x3bdde4['_volume'];

},'mute':function(_0x5319e4){
var _0xde63ee=this||_0x51499c;
_0xde63ee['ctx']||_0x1a0c1f();
_0xde63ee['_muted']=_0x5319e4;
_0xde63ee['usingWebAudio']&&_0xde63ee['masterGain']['gain']['setValueAtTime'](_0x5319e4?0x0:_0xde63ee['_volume'],_0x51499c['ctx']['currentTime']);
for(var _0xb38752=0x0;
_0xb38752<_0xde63ee['_howls']['length'];
_0xb38752++)if(!_0xde63ee['_howls'][_0xb38752]['_webAudio'])for(var _0x53bc9b=_0xde63ee['_howls'][_0xb38752]['_getSoundIds'](),_0x253afe=0x0;
_0x253afe<_0x53bc9b['length'];
_0x253afe++){
var _0x525354=_0xde63ee['_howls'][_0xb38752]['_soundById'](_0x53bc9b[_0x253afe]);
_0x525354&&_0x525354['_node']&&(_0x525354['_node']['muted']=_0x5319e4?!0x0:_0x525354['_muted']);

}return _0xde63ee;

},'stop':function(){
for(var _0x473bd9=this||_0x51499c,_0xb01eb9=0x0;
_0xb01eb9<_0x473bd9['_howls']['length'];
_0xb01eb9++)_0x473bd9['_howls'][_0xb01eb9]['stop']();
return _0x473bd9;

},'unload':function(){
for(var _0x247fd5=this||_0x51499c,_0x489246=_0x247fd5['_howls']['length']-0x1;
0x0<=_0x489246;
_0x489246--)_0x247fd5['_howls'][_0x489246]['unload']();
_0x247fd5['usingWebAudio']&&_0x247fd5['ctx']&&'undefined'!==typeof _0x247fd5['ctx']['close']&&(_0x247fd5['ctx']['close'](),_0x247fd5['ctx']=null,_0x1a0c1f());
return _0x247fd5;

},'codecs':function(_0x1dc859){
return(this||_0x51499c)['_codecs'][_0x1dc859['replace'](/^x-/,'')];

},'_setup':function(){
var _0x16f946=this||_0x51499c;
_0x16f946['state']=_0x16f946['ctx']?_0x16f946['ctx']['state']||'suspended':'suspended';
_0x16f946['_autoSuspend']();
if(!_0x16f946['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x26f8f4=new Audio();
'undefined'===typeof _0x26f8f4['oncanplaythrough']&&(_0x16f946['_canPlayEvent']='canplay');

}catch(_0xbaf7e4){
_0x16f946['noAudio']=!0x0;

}else _0x16f946['noAudio']=!0x0;
try{
_0x26f8f4=new Audio(),_0x26f8f4['muted']&&(_0x16f946['noAudio']=!0x0);

}catch(_0x3e226d){

}_0x16f946['noAudio']||_0x16f946['_setupCodecs']();
return _0x16f946;

},'_setupCodecs':function(){
var _0x5988b0=this||_0x51499c,_0x2bf375=null;
try{
_0x2bf375='undefined'!==typeof Audio?new Audio():null;

}catch(_0x5343bb){
return _0x5988b0;

}if(!_0x2bf375||'function'!==typeof _0x2bf375['canPlayType'])return _0x5988b0;
var _0x233e9f=_0x2bf375['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x35c30c=_0x5988b0['_navigator']&&_0x5988b0['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x35c30c=_0x35c30c&&0x21>parseInt(_0x35c30c[0x0]['split']('/')[0x1],0xa);
_0x5988b0['_codecs']={
'mp3':!(_0x35c30c||!_0x233e9f&&!_0x2bf375['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x233e9f,'opus':!!_0x2bf375['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2bf375['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x2bf375['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2bf375['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2bf375['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x2bf375['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x2bf375['canPlayType']('audio/x-m4a;
')||_0x2bf375['canPlayType']('audio/m4a;
')||_0x2bf375['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x2bf375['canPlayType']('audio/x-m4b;
')||_0x2bf375['canPlayType']('audio/m4b;
')||_0x2bf375['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2bf375['canPlayType']('audio/x-mp4;
')||_0x2bf375['canPlayType']('audio/mp4;
')||_0x2bf375['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2bf375['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x2bf375['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x2bf375['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x2bf375['canPlayType']('audio/x-flac;
')||_0x2bf375['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x5988b0;

},'_unlockAudio':function(){
var _0x65b972=this||_0x51499c;
if(!_0x65b972['_audioUnlocked']&&_0x65b972['ctx']){
_0x65b972['_audioUnlocked']=!0x1;
_0x65b972['autoUnlock']=!0x1;
!_0x65b972['_mobileUnloaded']&&0xac44!==_0x65b972['ctx']['sampleRate']&&(_0x65b972['_mobileUnloaded']=!0x0,_0x65b972['unload']());
_0x65b972['_scratchBuffer']=_0x65b972['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x18f6e7=function(){
for(;
_0x65b972['_html5AudioPool']['length']<_0x65b972['html5PoolSize'];
)try{
var _0x5f0b63=new Audio();
_0x5f0b63['_unlocked']=!0x0;
_0x65b972['_releaseHtml5Audio'](_0x5f0b63);

}catch(_0x120691){
_0x65b972['noAudio']=!0x0;
break;

}for(_0x5f0b63=0x0;
_0x5f0b63<_0x65b972['_howls']['length'];
_0x5f0b63++)if(!_0x65b972['_howls'][_0x5f0b63]['_webAudio'])for(var _0x3df57c=_0x65b972['_howls'][_0x5f0b63]['_getSoundIds'](),_0x2b493f=0x0;
_0x2b493f<_0x3df57c['length'];
_0x2b493f++){
var _0x1b023c=_0x65b972['_howls'][_0x5f0b63]['_soundById'](_0x3df57c[_0x2b493f]);
_0x1b023c&&_0x1b023c['_node']&&!_0x1b023c['_node']['_unlocked']&&(_0x1b023c['_node']['_unlocked']=!0x0,_0x1b023c['_node']['load']());

}_0x65b972['_autoResume']();
var _0x5b16dc=_0x65b972['ctx']['createBufferSource']();
_0x5b16dc['buffer']=_0x65b972['_scratchBuffer'];
_0x5b16dc['connect'](_0x65b972['ctx']['destination']);
'undefined'===typeof _0x5b16dc['start']?_0x5b16dc['noteOn'](0x0):_0x5b16dc['start'](0x0);
'function'===typeof _0x65b972['ctx']['resume']&&_0x65b972['ctx']['resume']();
_0x5b16dc['onended']=function(){
_0x5b16dc['disconnect'](0x0);
_0x65b972['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x18f6e7,!0x0);
document['removeEventListener']('touchend',_0x18f6e7,!0x0);
document['removeEventListener']('click',_0x18f6e7,!0x0);
for(var _0x514899=0x0;
_0x514899<_0x65b972['_howls']['length'];
_0x514899++)_0x65b972['_howls'][_0x514899]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x18f6e7,!0x0);
document['addEventListener']('touchend',_0x18f6e7,!0x0);
document['addEventListener']('click',_0x18f6e7,!0x0);
return _0x65b972;

}
},'_obtainHtml5Audio':function(){
var _0x2c86e8=this||_0x51499c;
if(_0x2c86e8['_html5AudioPool']['length'])return _0x2c86e8['_html5AudioPool']['pop']();
(_0x2c86e8=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x2c86e8 instanceof Promise||'function'===typeof _0x2c86e8['then'])&&_0x2c86e8['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x578d41){
var _0xbcf618=this||_0x51499c;
_0x578d41['_unlocked']&&_0xbcf618['_html5AudioPool']['push'](_0x578d41);
return _0xbcf618;

},'_autoSuspend':function(){
var _0x3d6bc4=this;
if(_0x3d6bc4['autoSuspend']&&_0x3d6bc4['ctx']&&'undefined'!==typeof _0x3d6bc4['ctx']['suspend']&&_0x51499c['usingWebAudio']){
for(var _0x9fdd27=0x0;
_0x9fdd27<_0x3d6bc4['_howls']['length'];
_0x9fdd27++)if(_0x3d6bc4['_howls'][_0x9fdd27]['_webAudio'])for(var _0x5a5fdd=0x0;
_0x5a5fdd<_0x3d6bc4['_howls'][_0x9fdd27]['_sounds']['length'];
_0x5a5fdd++)if(!_0x3d6bc4['_howls'][_0x9fdd27]['_sounds'][_0x5a5fdd]['_paused'])return _0x3d6bc4;
_0x3d6bc4['_suspendTimer']&&clearTimeout(_0x3d6bc4['_suspendTimer']);
_0x3d6bc4['_suspendTimer']=setTimeout(function(){
if(_0x3d6bc4['autoSuspend']){
_0x3d6bc4['_suspendTimer']=null;
_0x3d6bc4['state']='suspending';
var _0xed0174=function(){
_0x3d6bc4['state']='suspended';
_0x3d6bc4['_resumeAfterSuspend']&&(delete _0x3d6bc4['_resumeAfterSuspend'],_0x3d6bc4['_autoResume']());

};
_0x3d6bc4['ctx']['suspend']()['then'](_0xed0174,_0xed0174);

}
},0x7530);
return _0x3d6bc4;

}
},'_autoResume':function(){
var _0x1af7da=this;
if(_0x1af7da['ctx']&&'undefined'!==typeof _0x1af7da['ctx']['resume']&&_0x51499c['usingWebAudio'])return'running'===_0x1af7da['state']&&'interrupted'!==_0x1af7da['ctx']['state']&&_0x1af7da['_suspendTimer']?(clearTimeout(_0x1af7da['_suspendTimer']),_0x1af7da['_suspendTimer']=null):'suspended'===_0x1af7da['state']||'running'===_0x1af7da['state']&&'interrupted'===_0x1af7da['ctx']['state']?(_0x1af7da['ctx']['resume']()['then'](function(){
_0x1af7da['state']='running';
for(var _0xe85162=0x0;
_0xe85162<_0x1af7da['_howls']['length'];
_0xe85162++)_0x1af7da['_howls'][_0xe85162]['_emit']('resume');

}),_0x1af7da['_suspendTimer']&&(clearTimeout(_0x1af7da['_suspendTimer']),_0x1af7da['_suspendTimer']=null)):'suspending'===_0x1af7da['state']&&(_0x1af7da['_resumeAfterSuspend']=!0x0),_0x1af7da;

}
};
var _0x51499c=new _0x50a788(),_0x2a3a68=function(_0x477b11){
!_0x477b11['src']||0x0===_0x477b11['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x477b11);

};
_0x2a3a68['prototype']={
'init':function(_0x4e3610){
var _0x2c6bdb=this;
_0x51499c['ctx']||_0x1a0c1f();
_0x2c6bdb['_autoplay']=_0x4e3610['autoplay']||!0x1;
_0x2c6bdb['_format']='string'!==typeof _0x4e3610['format']?_0x4e3610['format']:[_0x4e3610['format']];
_0x2c6bdb['_html5']=_0x4e3610['html5']||!0x1;
_0x2c6bdb['_muted']=_0x4e3610['mute']||!0x1;
_0x2c6bdb['_loop']=_0x4e3610['loop']||!0x1;
_0x2c6bdb['_pool']=_0x4e3610['pool']||0x5;
_0x2c6bdb['_preload']='boolean'===typeof _0x4e3610['preload']||'metadata'===_0x4e3610['preload']?_0x4e3610['preload']:!0x0;
_0x2c6bdb['_rate']=_0x4e3610['rate']||0x1;
_0x2c6bdb['_sprite']=_0x4e3610['sprite']||{

};
_0x2c6bdb['_src']='string'!==typeof _0x4e3610['src']?_0x4e3610['src']:[_0x4e3610['src']];
_0x2c6bdb['_volume']=void 0x0!==_0x4e3610['volume']?_0x4e3610['volume']:0x1;
_0x2c6bdb['_xhr']={
'method':_0x4e3610['xhr']&&_0x4e3610['xhr']['method']?_0x4e3610['xhr']['method']:'GET','headers':_0x4e3610['xhr']&&_0x4e3610['xhr']['headers']?_0x4e3610['xhr']['headers']:null,'withCredentials':_0x4e3610['xhr']&&_0x4e3610['xhr']['withCredentials']?_0x4e3610['xhr']['withCredentials']:!0x1
};
_0x2c6bdb['_duration']=0x0;
_0x2c6bdb['_state']='unloaded';
_0x2c6bdb['_sounds']=[];
_0x2c6bdb['_endTimers']={

};
_0x2c6bdb['_queue']=[];
_0x2c6bdb['_playLock']=!0x1;
_0x2c6bdb['_onend']=_0x4e3610['onend']?[{
'fn':_0x4e3610['onend']
}]:[];
_0x2c6bdb['_onfade']=_0x4e3610['onfade']?[{
'fn':_0x4e3610['onfade']
}]:[];
_0x2c6bdb['_onload']=_0x4e3610['onload']?[{
'fn':_0x4e3610['onload']
}]:[];
_0x2c6bdb['_onloaderror']=_0x4e3610['onloaderror']?[{
'fn':_0x4e3610['onloaderror']
}]:[];
_0x2c6bdb['_onplayerror']=_0x4e3610['onplayerror']?[{
'fn':_0x4e3610['onplayerror']
}]:[];
_0x2c6bdb['_onpause']=_0x4e3610['onpause']?[{
'fn':_0x4e3610['onpause']
}]:[];
_0x2c6bdb['_onplay']=_0x4e3610['onplay']?[{
'fn':_0x4e3610['onplay']
}]:[];
_0x2c6bdb['_onstop']=_0x4e3610['onstop']?[{
'fn':_0x4e3610['onstop']
}]:[];
_0x2c6bdb['_onmute']=_0x4e3610['onmute']?[{
'fn':_0x4e3610['onmute']
}]:[];
_0x2c6bdb['_onvolume']=_0x4e3610['onvolume']?[{
'fn':_0x4e3610['onvolume']
}]:[];
_0x2c6bdb['_onrate']=_0x4e3610['onrate']?[{
'fn':_0x4e3610['onrate']
}]:[];
_0x2c6bdb['_onseek']=_0x4e3610['onseek']?[{
'fn':_0x4e3610['onseek']
}]:[];
_0x2c6bdb['_onunlock']=_0x4e3610['onunlock']?[{
'fn':_0x4e3610['onunlock']
}]:[];
_0x2c6bdb['_onresume']=[];
_0x2c6bdb['_webAudio']=_0x51499c['usingWebAudio']&&!_0x2c6bdb['_html5'];
'undefined'!==typeof _0x51499c['ctx']&&_0x51499c['ctx']&&_0x51499c['autoUnlock']&&_0x51499c['_unlockAudio']();
_0x51499c['_howls']['push'](_0x2c6bdb);
_0x2c6bdb['_autoplay']&&_0x2c6bdb['_queue']['push']({
'event':'play','action':function(){
_0x2c6bdb['play']();

}
});
_0x2c6bdb['_preload']&&'none'!==_0x2c6bdb['_preload']&&_0x2c6bdb['load']();
return _0x2c6bdb;

},'load':function(){
var _0x24f91f=null;
if(_0x51499c['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x195a16=0x0;
_0x195a16<this['_src']['length'];
_0x195a16++){
var _0x5bb3fe,_0x2bcfe6;
if(this['_format']&&this['_format'][_0x195a16])_0x5bb3fe=this['_format'][_0x195a16];
else{
_0x2bcfe6=this['_src'][_0x195a16];
if('string'!==typeof _0x2bcfe6){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x5bb3fe=/^data:audio\/([^;
,]+);
/i['exec'](_0x2bcfe6))||(_0x5bb3fe=/\.([^.]+)$/['exec'](_0x2bcfe6['split']('?',0x1)[0x0]));
_0x5bb3fe&&(_0x5bb3fe=_0x5bb3fe[0x1]['toLowerCase']());

}_0x5bb3fe||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x5bb3fe&&_0x51499c['codecs'](_0x5bb3fe)){
_0x24f91f=this['_src'][_0x195a16];
break;

}
}if(_0x24f91f){
this['_src']=_0x24f91f;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x24f91f['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x2688e0(this);
if(this['_webAudio']){
var _0x38bfc3=this,_0x146517=_0x38bfc3['_src'];
if(_0x134e01[_0x146517])_0x38bfc3['_duration']=_0x134e01[_0x146517]['duration'],_0xe64187(_0x38bfc3);
else if(/^data:[^;
]+;
base64,/['test'](_0x146517)){
_0x24f91f=atob(_0x146517['split'](',')[0x1]);
_0x195a16=new Uint8Array(_0x24f91f['length']);
for(_0x5bb3fe=0x0;
_0x5bb3fe<_0x24f91f['length'];
++_0x5bb3fe)_0x195a16[_0x5bb3fe]=_0x24f91f['charCodeAt'](_0x5bb3fe);
_0x56b690(_0x195a16['buffer'],_0x38bfc3);

}else{
var _0x58de57=new XMLHttpRequest();
_0x58de57['open'](_0x38bfc3['_xhr']['method'],_0x146517,!0x0);
_0x58de57['withCredentials']=_0x38bfc3['_xhr']['withCredentials'];
_0x58de57['responseType']='arraybuffer';
_0x38bfc3['_xhr']['headers']&&Object['keys'](_0x38bfc3['_xhr']['headers'])['forEach'](function(_0x50c18c){
_0x58de57['setRequestHeader'](_0x50c18c,_0x38bfc3['_xhr']['headers'][_0x50c18c]);

});
_0x58de57['onload']=function(){
var _0x3189cb=(_0x58de57['status']+'')[0x0];
'0'!==_0x3189cb&&'2'!==_0x3189cb&&'3'!==_0x3189cb?_0x38bfc3['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x58de57['status']+'.'):_0x56b690(_0x58de57['response'],_0x38bfc3);

};
_0x58de57['onerror']=function(){
_0x38bfc3['_webAudio']&&(_0x38bfc3['_html5']=!0x0,_0x38bfc3['_webAudio']=!0x1,_0x38bfc3['_sounds']=[],delete _0x134e01[_0x146517],_0x38bfc3['load']());

};
try{
_0x58de57['send']();

}catch(_0x40c114){
_0x58de57['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x309aa6,_0x3d5e0d){
var _0x56878d=this,_0x3a33c3=null;
if('number'===typeof _0x309aa6)_0x3a33c3=_0x309aa6,_0x309aa6=null;
else{
if('string'===typeof _0x309aa6&&'loaded'===_0x56878d['_state']&&!_0x56878d['_sprite'][_0x309aa6])return null;
if('undefined'===typeof _0x309aa6&&(_0x309aa6='__default',!_0x56878d['_playLock'])){
for(var _0x2d0a0a=0x0,_0x4b4a14=0x0;
_0x4b4a14<_0x56878d['_sounds']['length'];
_0x4b4a14++)_0x56878d['_sounds'][_0x4b4a14]['_paused']&&!_0x56878d['_sounds'][_0x4b4a14]['_ended']&&(_0x2d0a0a++,_0x3a33c3=_0x56878d['_sounds'][_0x4b4a14]['_id']);
0x1===_0x2d0a0a?_0x309aa6=null:_0x3a33c3=null;

}
}var _0x464692=_0x3a33c3?_0x56878d['_soundById'](_0x3a33c3):_0x56878d['_inactiveSound']();
if(!_0x464692)return null;
_0x3a33c3&&!_0x309aa6&&(_0x309aa6=_0x464692['_sprite']||'__default');
if('loaded'!==_0x56878d['_state']){
_0x464692['_sprite']=_0x309aa6;
_0x464692['_ended']=!0x1;
var _0x2d18bb=_0x464692['_id'];
_0x56878d['_queue']['push']({
'event':'play','action':function(){
_0x56878d['play'](_0x2d18bb);

}
});
return _0x2d18bb;

}if(_0x3a33c3&&!_0x464692['_paused'])return _0x3d5e0d||_0x56878d['_loadQueue']('play'),_0x464692['_id'];
_0x56878d['_webAudio']&&_0x51499c['_autoResume']();
var _0x487c3f=Math['max'](0x0,0x0<_0x464692['_seek']?_0x464692['_seek']:_0x56878d['_sprite'][_0x309aa6][0x0]/0x3e8),_0xa3d480=Math['max'](0x0,(_0x56878d['_sprite'][_0x309aa6][0x0]+_0x56878d['_sprite'][_0x309aa6][0x1])/0x3e8-_0x487c3f),_0x39c10a=0x3e8*_0xa3d480/Math['abs'](_0x464692['_rate']),_0x2cf4f4=_0x56878d['_sprite'][_0x309aa6][0x0]/0x3e8,_0x4923fd=(_0x56878d['_sprite'][_0x309aa6][0x0]+_0x56878d['_sprite'][_0x309aa6][0x1])/0x3e8;
_0x464692['_sprite']=_0x309aa6;
_0x464692['_ended']=!0x1;
var _0x1f266c=function(){
_0x464692['_paused']=!0x1;
_0x464692['_seek']=_0x487c3f;
_0x464692['_start']=_0x2cf4f4;
_0x464692['_stop']=_0x4923fd;
_0x464692['_loop']=!(!_0x464692['_loop']&&!_0x56878d['_sprite'][_0x309aa6][0x2]);

};
if(_0x487c3f>=_0x4923fd)_0x56878d['_ended'](_0x464692);
else{
var _0x4de69a=_0x464692['_node'];
if(_0x56878d['_webAudio'])_0x3a33c3=function(){
_0x56878d['_playLock']=!0x1;
_0x1f266c();
_0x56878d['_refreshBuffer'](_0x464692);
_0x4de69a['gain']['setValueAtTime'](_0x464692['_muted']||_0x56878d['_muted']?0x0:_0x464692['_volume'],_0x51499c['ctx']['currentTime']);
_0x464692['_playStart']=_0x51499c['ctx']['currentTime'];
'undefined'===typeof _0x4de69a['bufferSource']['start']?_0x464692['_loop']?_0x4de69a['bufferSource']['noteGrainOn'](0x0,_0x487c3f,0x15180):_0x4de69a['bufferSource']['noteGrainOn'](0x0,_0x487c3f,_0xa3d480):_0x464692['_loop']?_0x4de69a['bufferSource']['start'](0x0,_0x487c3f,0x15180):_0x4de69a['bufferSource']['start'](0x0,_0x487c3f,_0xa3d480);
Infinity!==_0x39c10a&&(_0x56878d['_endTimers'][_0x464692['_id']]=setTimeout(_0x56878d['_ended']['bind'](_0x56878d,_0x464692),_0x39c10a));
_0x3d5e0d||setTimeout(function(){
_0x56878d['_emit']('play',_0x464692['_id']);
_0x56878d['_loadQueue']();

},0x0);

},'running'===_0x51499c['state']&&'interrupted'!==_0x51499c['ctx']['state']?_0x3a33c3():(_0x56878d['_playLock']=!0x0,_0x56878d['once']('resume',_0x3a33c3),_0x56878d['_clearTimer'](_0x464692['_id']));
else{
var _0x585315=function(){
_0x4de69a['currentTime']=_0x487c3f;
_0x4de69a['muted']=_0x464692['_muted']||_0x56878d['_muted']||_0x51499c['_muted']||_0x4de69a['muted'];
_0x4de69a['volume']=_0x464692['_volume']*_0x51499c['volume']();
_0x4de69a['playbackRate']=_0x464692['_rate'];
try{
var _0x4b1547=_0x4de69a['play']();
_0x4b1547&&'undefined'!==typeof Promise&&(_0x4b1547 instanceof Promise||'function'===typeof _0x4b1547['then'])?(_0x56878d['_playLock']=!0x0,_0x1f266c(),_0x4b1547['then'](function(){
_0x56878d['_playLock']=!0x1;
_0x4de69a['_unlocked']=!0x0;
_0x3d5e0d||(_0x56878d['_emit']('play',_0x464692['_id']),_0x56878d['_loadQueue']());

})['catch'](function(){
_0x56878d['_playLock']=!0x1;
_0x56878d['_emit']('playerror',_0x464692['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x464692['_ended']=!0x0;
_0x464692['_paused']=!0x0;

})):_0x3d5e0d||(_0x56878d['_playLock']=!0x1,_0x1f266c(),_0x56878d['_emit']('play',_0x464692['_id']),_0x56878d['_loadQueue']());
_0x4de69a['playbackRate']=_0x464692['_rate'];
_0x4de69a['paused']?_0x56878d['_emit']('playerror',_0x464692['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x309aa6||_0x464692['_loop']?_0x56878d['_endTimers'][_0x464692['_id']]=setTimeout(_0x56878d['_ended']['bind'](_0x56878d,_0x464692),_0x39c10a):(_0x56878d['_endTimers'][_0x464692['_id']]=function(){
_0x56878d['_ended'](_0x464692);
_0x4de69a['removeEventListener']('ended',_0x56878d['_endTimers'][_0x464692['_id']],!0x1);

},_0x4de69a['addEventListener']('ended',_0x56878d['_endTimers'][_0x464692['_id']],!0x1));

}catch(_0x2a7c80){
_0x56878d['_emit']('playerror',_0x464692['_id'],_0x2a7c80);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4de69a['src']&&(_0x4de69a['src']=_0x56878d['_src'],_0x4de69a['load']());
_0x3a33c3=window&&window['ejecta']||!_0x4de69a['readyState']&&_0x51499c['_navigator']['isCocoonJS'];
if(0x3<=_0x4de69a['readyState']||_0x3a33c3)_0x585315();
else{
_0x56878d['_playLock']=!0x0;
var _0x481db8=function(){
_0x585315();
_0x4de69a['removeEventListener'](_0x51499c['_canPlayEvent'],_0x481db8,!0x1);

};
_0x4de69a['addEventListener'](_0x51499c['_canPlayEvent'],_0x481db8,!0x1);
_0x56878d['_clearTimer'](_0x464692['_id']);

}
}return _0x464692['_id'];

}
},'pause':function(_0x13cb0c,_0x3774fc){
var _0x4d9304=this;
if('loaded'!==_0x4d9304['_state']||_0x4d9304['_playLock'])return _0x4d9304['_queue']['push']({
'event':'pause','action':function(){
_0x4d9304['pause'](_0x13cb0c);

}
}),_0x4d9304;
for(var _0x4b2fd6=_0x4d9304['_getSoundIds'](_0x13cb0c),_0x3838fe=0x0;
_0x3838fe<_0x4b2fd6['length'];
_0x3838fe++){
_0x4d9304['_clearTimer'](_0x4b2fd6[_0x3838fe]);
var _0xf04695=_0x4d9304['_soundById'](_0x4b2fd6[_0x3838fe]);
if(_0xf04695&&!_0xf04695['_paused']&&(_0xf04695['_seek']=_0x4d9304['seek'](_0x4b2fd6[_0x3838fe]),_0xf04695['_rateSeek']=0x0,_0xf04695['_paused']=!0x0,_0x4d9304['_stopFade'](_0x4b2fd6[_0x3838fe]),_0xf04695['_node']))if(_0x4d9304['_webAudio']){
if(!_0xf04695['_node']['bufferSource'])continue;
'undefined'===typeof _0xf04695['_node']['bufferSource']['stop']?_0xf04695['_node']['bufferSource']['noteOff'](0x0):_0xf04695['_node']['bufferSource']['stop'](0x0);
_0x4d9304['_cleanBuffer'](_0xf04695['_node']);

}else(!isNaN(_0xf04695['_node']['duration'])||Infinity===_0xf04695['_node']['duration'])&&_0xf04695['_node']['pause']();
_0x3774fc||_0x4d9304['_emit']('pause',_0xf04695?_0xf04695['_id']:null);

}return _0x4d9304;

},'stop':function(_0x2962e8,_0x3be86a){
var _0x5cbb26=this;
if('loaded'!==_0x5cbb26['_state']||_0x5cbb26['_playLock'])return _0x5cbb26['_queue']['push']({
'event':'stop','action':function(){
_0x5cbb26['stop'](_0x2962e8);

}
}),_0x5cbb26;
for(var _0x5b80be=_0x5cbb26['_getSoundIds'](_0x2962e8),_0x2c7ebc=0x0;
_0x2c7ebc<_0x5b80be['length'];
_0x2c7ebc++){
_0x5cbb26['_clearTimer'](_0x5b80be[_0x2c7ebc]);
var _0x1311ae=_0x5cbb26['_soundById'](_0x5b80be[_0x2c7ebc]);
if(_0x1311ae){
_0x1311ae['_seek']=_0x1311ae['_start']||0x0;
_0x1311ae['_rateSeek']=0x0;
_0x1311ae['_paused']=!0x0;
_0x1311ae['_ended']=!0x0;
_0x5cbb26['_stopFade'](_0x5b80be[_0x2c7ebc]);
if(_0x1311ae['_node'])if(_0x5cbb26['_webAudio'])_0x1311ae['_node']['bufferSource']&&('undefined'===typeof _0x1311ae['_node']['bufferSource']['stop']?_0x1311ae['_node']['bufferSource']['noteOff'](0x0):_0x1311ae['_node']['bufferSource']['stop'](0x0),_0x5cbb26['_cleanBuffer'](_0x1311ae['_node']));
else if(!isNaN(_0x1311ae['_node']['duration'])||Infinity===_0x1311ae['_node']['duration'])_0x1311ae['_node']['currentTime']=_0x1311ae['_start']||0x0,_0x1311ae['_node']['pause'](),Infinity===_0x1311ae['_node']['duration']&&_0x5cbb26['_clearSound'](_0x1311ae['_node']);
_0x3be86a||_0x5cbb26['_emit']('stop',_0x1311ae['_id']);

}
}return _0x5cbb26;

},'mute':function(_0x27eb9f,_0x3f9c8c){
var _0x235be9=this;
if('loaded'!==_0x235be9['_state']||_0x235be9['_playLock'])return _0x235be9['_queue']['push']({
'event':'mute','action':function(){
_0x235be9['mute'](_0x27eb9f,_0x3f9c8c);

}
}),_0x235be9;
if('undefined'===typeof _0x3f9c8c)if('boolean'===typeof _0x27eb9f)_0x235be9['_muted']=_0x27eb9f;
else return _0x235be9['_muted'];
for(var _0x3bf33a=_0x235be9['_getSoundIds'](_0x3f9c8c),_0x3ff1a9=0x0;
_0x3ff1a9<_0x3bf33a['length'];
_0x3ff1a9++){
var _0x3c54f4=_0x235be9['_soundById'](_0x3bf33a[_0x3ff1a9]);
_0x3c54f4&&(_0x3c54f4['_muted']=_0x27eb9f,_0x3c54f4['_interval']&&_0x235be9['_stopFade'](_0x3c54f4['_id']),_0x235be9['_webAudio']&&_0x3c54f4['_node']?_0x3c54f4['_node']['gain']['setValueAtTime'](_0x27eb9f?0x0:_0x3c54f4['_volume'],_0x51499c['ctx']['currentTime']):_0x3c54f4['_node']&&(_0x3c54f4['_node']['muted']=_0x51499c['_muted']?!0x0:_0x27eb9f),_0x235be9['_emit']('mute',_0x3c54f4['_id']));

}return _0x235be9;

},'volume':function(){
var _0x1c8667=this,_0x552925=arguments,_0x1d8fca,_0x2e7dd3;
if(0x0===_0x552925['length'])return _0x1c8667['_volume'];
0x1===_0x552925['length']||0x2===_0x552925['length']&&'undefined'===typeof _0x552925[0x1]?0x0<=_0x1c8667['_getSoundIds']()['indexOf'](_0x552925[0x0])?_0x2e7dd3=parseInt(_0x552925[0x0],0xa):_0x1d8fca=parseFloat(_0x552925[0x0]):0x2<=_0x552925['length']&&(_0x1d8fca=parseFloat(_0x552925[0x0]),_0x2e7dd3=parseInt(_0x552925[0x1],0xa));
var _0x3e51d8;
if('undefined'!==typeof _0x1d8fca&&0x0<=_0x1d8fca&&0x1>=_0x1d8fca){
if('loaded'!==_0x1c8667['_state']||_0x1c8667['_playLock'])return _0x1c8667['_queue']['push']({
'event':'volume','action':function(){
_0x1c8667['volume']['apply'](_0x1c8667,_0x552925);

}
}),_0x1c8667;
'undefined'===typeof _0x2e7dd3&&(_0x1c8667['_volume']=_0x1d8fca);
_0x2e7dd3=_0x1c8667['_getSoundIds'](_0x2e7dd3);
for(var _0x33025c=0x0;
_0x33025c<_0x2e7dd3['length'];
_0x33025c++)if(_0x3e51d8=_0x1c8667['_soundById'](_0x2e7dd3[_0x33025c]))_0x3e51d8['_volume']=_0x1d8fca,_0x552925[0x2]||_0x1c8667['_stopFade'](_0x2e7dd3[_0x33025c]),_0x1c8667['_webAudio']&&_0x3e51d8['_node']&&!_0x3e51d8['_muted']?_0x3e51d8['_node']['gain']['setValueAtTime'](_0x1d8fca,_0x51499c['ctx']['currentTime']):_0x3e51d8['_node']&&!_0x3e51d8['_muted']&&(_0x3e51d8['_node']['volume']=_0x1d8fca*_0x51499c['volume']()),_0x1c8667['_emit']('volume',_0x3e51d8['_id']);

}else return(_0x3e51d8=_0x2e7dd3?_0x1c8667['_soundById'](_0x2e7dd3):_0x1c8667['_sounds'][0x0])?_0x3e51d8['_volume']:0x0;
return _0x1c8667;

},'fade':function(_0x119d0c,_0x5dffb8,_0x311fe1,_0x1bc0a4){
var _0x315d08=this;
if('loaded'!==_0x315d08['_state']||_0x315d08['_playLock'])return _0x315d08['_queue']['push']({
'event':'fade','action':function(){
_0x315d08['fade'](_0x119d0c,_0x5dffb8,_0x311fe1,_0x1bc0a4);

}
}),_0x315d08;
_0x119d0c=Math['min'](Math['max'](0x0,parseFloat(_0x119d0c)),0x1);
_0x5dffb8=Math['min'](Math['max'](0x0,parseFloat(_0x5dffb8)),0x1);
_0x311fe1=parseFloat(_0x311fe1);
_0x315d08['volume'](_0x119d0c,_0x1bc0a4);
for(var _0x135bd7=_0x315d08['_getSoundIds'](_0x1bc0a4),_0x580a6a=0x0;
_0x580a6a<_0x135bd7['length'];
_0x580a6a++){
var _0x24ed38=_0x315d08['_soundById'](_0x135bd7[_0x580a6a]);
if(_0x24ed38){
_0x1bc0a4||_0x315d08['_stopFade'](_0x135bd7[_0x580a6a]);
if(_0x315d08['_webAudio']&&!_0x24ed38['_muted']){
var _0x49b795=_0x51499c['ctx']['currentTime'],_0x48f77f=_0x49b795+_0x311fe1/0x3e8;
_0x24ed38['_volume']=_0x119d0c;
_0x24ed38['_node']['gain']['setValueAtTime'](_0x119d0c,_0x49b795);
_0x24ed38['_node']['gain']['linearRampToValueAtTime'](_0x5dffb8,_0x48f77f);

}_0x315d08['_startFadeInterval'](_0x24ed38,_0x119d0c,_0x5dffb8,_0x311fe1,_0x135bd7[_0x580a6a],'undefined'===typeof _0x1bc0a4);

}
}return _0x315d08;

},'_startFadeInterval':function(_0x19e03b,_0x1a34c8,_0x1347d4,_0x439c6c,_0x32638f,_0x2d23c2){
var _0x1b68d7=this,_0x756df8=_0x1a34c8,_0x325c41=_0x1347d4-_0x1a34c8;
_0x32638f=Math['abs'](_0x325c41/0.01);
_0x32638f=Math['max'](0x4,0x0<_0x32638f?_0x439c6c/_0x32638f:_0x439c6c);
var _0x1db19c=Date['now']();
_0x19e03b['_fadeTo']=_0x1347d4;
_0x19e03b['_interval']=setInterval(function(){
var _0x5dbced=(Date['now']()-_0x1db19c)/_0x439c6c;
_0x1db19c=Date['now']();
_0x756df8+=_0x325c41*_0x5dbced;
_0x756df8=0x0>_0x325c41?Math['max'](_0x1347d4,_0x756df8):Math['min'](_0x1347d4,_0x756df8);
_0x756df8=Math['round'](0x64*_0x756df8)/0x64;
_0x1b68d7['_webAudio']?_0x19e03b['_volume']=_0x756df8:_0x1b68d7['volume'](_0x756df8,_0x19e03b['_id'],!0x0);
_0x2d23c2&&(_0x1b68d7['_volume']=_0x756df8);
if(_0x1347d4<_0x1a34c8&&_0x756df8<=_0x1347d4||_0x1347d4>_0x1a34c8&&_0x756df8>=_0x1347d4)clearInterval(_0x19e03b['_interval']),_0x19e03b['_interval']=null,_0x19e03b['_fadeTo']=null,_0x1b68d7['volume'](_0x1347d4,_0x19e03b['_id']),_0x1b68d7['_emit']('fade',_0x19e03b['_id']);

},_0x32638f);

},'_stopFade':function(_0x5488d4){
var _0x38a141=this['_soundById'](_0x5488d4);
_0x38a141&&_0x38a141['_interval']&&(this['_webAudio']&&_0x38a141['_node']['gain']['cancelScheduledValues'](_0x51499c['ctx']['currentTime']),clearInterval(_0x38a141['_interval']),_0x38a141['_interval']=null,this['volume'](_0x38a141['_fadeTo'],_0x5488d4),_0x38a141['_fadeTo']=null,this['_emit']('fade',_0x5488d4));
return this;

},'loop':function(){
var _0x56677e=arguments,_0x5b2139,_0x2c4327;
if(0x0===_0x56677e['length'])return this['_loop'];
if(0x1===_0x56677e['length'])if('boolean'===typeof _0x56677e[0x0])this['_loop']=_0x5b2139=_0x56677e[0x0];
else return(_0x56677e=this['_soundById'](parseInt(_0x56677e[0x0],0xa)))?_0x56677e['_loop']:!0x1;
else 0x2===_0x56677e['length']&&(_0x5b2139=_0x56677e[0x0],_0x2c4327=parseInt(_0x56677e[0x1],0xa));
_0x2c4327=this['_getSoundIds'](_0x2c4327);
for(var _0x2c13dc=0x0;
_0x2c13dc<_0x2c4327['length'];
_0x2c13dc++)if(_0x56677e=this['_soundById'](_0x2c4327[_0x2c13dc]))if(_0x56677e['_loop']=_0x5b2139,this['_webAudio']&&_0x56677e['_node']&&_0x56677e['_node']['bufferSource']&&(_0x56677e['_node']['bufferSource']['loop']=_0x5b2139))_0x56677e['_node']['bufferSource']['loopStart']=_0x56677e['_start']||0x0,_0x56677e['_node']['bufferSource']['loopEnd']=_0x56677e['_stop'];
return this;

},'rate':function(){
var _0x4209c2=this,_0x16f596=arguments,_0xf32d0d,_0x476664;
0x0===_0x16f596['length']?_0x476664=_0x4209c2['_sounds'][0x0]['_id']:0x1===_0x16f596['length']?0x0<=_0x4209c2['_getSoundIds']()['indexOf'](_0x16f596[0x0])?_0x476664=parseInt(_0x16f596[0x0],0xa):_0xf32d0d=parseFloat(_0x16f596[0x0]):0x2===_0x16f596['length']&&(_0xf32d0d=parseFloat(_0x16f596[0x0]),_0x476664=parseInt(_0x16f596[0x1],0xa));
var _0x3dd7c8;
if('number'===typeof _0xf32d0d){
if('loaded'!==_0x4209c2['_state']||_0x4209c2['_playLock'])return _0x4209c2['_queue']['push']({
'event':'rate','action':function(){
_0x4209c2['rate']['apply'](_0x4209c2,_0x16f596);

}
}),_0x4209c2;
'undefined'===typeof _0x476664&&(_0x4209c2['_rate']=_0xf32d0d);
_0x476664=_0x4209c2['_getSoundIds'](_0x476664);
for(var _0x1013d6=0x0;
_0x1013d6<_0x476664['length'];
_0x1013d6++)if(_0x3dd7c8=_0x4209c2['_soundById'](_0x476664[_0x1013d6])){
_0x4209c2['playing'](_0x476664[_0x1013d6])&&(_0x3dd7c8['_rateSeek']=_0x4209c2['seek'](_0x476664[_0x1013d6]),_0x3dd7c8['_playStart']=_0x4209c2['_webAudio']?_0x51499c['ctx']['currentTime']:_0x3dd7c8['_playStart']);
_0x3dd7c8['_rate']=_0xf32d0d;
_0x4209c2['_webAudio']&&_0x3dd7c8['_node']&&_0x3dd7c8['_node']['bufferSource']?_0x3dd7c8['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0xf32d0d,_0x51499c['ctx']['currentTime']):_0x3dd7c8['_node']&&(_0x3dd7c8['_node']['playbackRate']=_0xf32d0d);
var _0xb791cb=_0x4209c2['seek'](_0x476664[_0x1013d6]),_0xb791cb=0x3e8*((_0x4209c2['_sprite'][_0x3dd7c8['_sprite']][0x0]+_0x4209c2['_sprite'][_0x3dd7c8['_sprite']][0x1])/0x3e8-_0xb791cb)/Math['abs'](_0x3dd7c8['_rate']);
if(_0x4209c2['_endTimers'][_0x476664[_0x1013d6]]||!_0x3dd7c8['_paused'])_0x4209c2['_clearTimer'](_0x476664[_0x1013d6]),_0x4209c2['_endTimers'][_0x476664[_0x1013d6]]=setTimeout(_0x4209c2['_ended']['bind'](_0x4209c2,_0x3dd7c8),_0xb791cb);
_0x4209c2['_emit']('rate',_0x3dd7c8['_id']);

}
}else return(_0x3dd7c8=_0x4209c2['_soundById'](_0x476664))?_0x3dd7c8['_rate']:_0x4209c2['_rate'];
return _0x4209c2;

},'seek':function(){
var _0xfc6f8a=this,_0x45e80d=arguments,_0x235f1e,_0x3eeb9d;
0x0===_0x45e80d['length']?_0x3eeb9d=_0xfc6f8a['_sounds'][0x0]['_id']:0x1===_0x45e80d['length']?0x0<=_0xfc6f8a['_getSoundIds']()['indexOf'](_0x45e80d[0x0])?_0x3eeb9d=parseInt(_0x45e80d[0x0],0xa):_0xfc6f8a['_sounds']['length']&&(_0x3eeb9d=_0xfc6f8a['_sounds'][0x0]['_id'],_0x235f1e=parseFloat(_0x45e80d[0x0])):0x2===_0x45e80d['length']&&(_0x235f1e=parseFloat(_0x45e80d[0x0]),_0x3eeb9d=parseInt(_0x45e80d[0x1],0xa));
if('undefined'===typeof _0x3eeb9d)return _0xfc6f8a;
if('loaded'!==_0xfc6f8a['_state']||_0xfc6f8a['_playLock'])return _0xfc6f8a['_queue']['push']({
'event':'seek','action':function(){
_0xfc6f8a['seek']['apply'](_0xfc6f8a,_0x45e80d);

}
}),_0xfc6f8a;
var _0x19fcf8=_0xfc6f8a['_soundById'](_0x3eeb9d);
if(_0x19fcf8)if('number'===typeof _0x235f1e&&0x0<=_0x235f1e){
var _0x1bd294=_0xfc6f8a['playing'](_0x3eeb9d);
_0x1bd294&&_0xfc6f8a['pause'](_0x3eeb9d,!0x0);
_0x19fcf8['_seek']=_0x235f1e;
_0x19fcf8['_ended']=!0x1;
_0xfc6f8a['_clearTimer'](_0x3eeb9d);
!_0xfc6f8a['_webAudio']&&_0x19fcf8['_node']&&!isNaN(_0x19fcf8['_node']['duration'])&&(_0x19fcf8['_node']['currentTime']=_0x235f1e);
var _0x3377ac=function(){
_0xfc6f8a['_emit']('seek',_0x3eeb9d);
_0x1bd294&&_0xfc6f8a['play'](_0x3eeb9d,!0x0);

};
if(_0x1bd294&&!_0xfc6f8a['_webAudio']){
var _0x12f659=function(){
_0xfc6f8a['_playLock']?setTimeout(_0x12f659,0x0):_0x3377ac();

};
setTimeout(_0x12f659,0x0);

}else _0x3377ac();

}else return _0xfc6f8a['_webAudio']?(_0x235f1e=_0xfc6f8a['playing'](_0x3eeb9d)?_0x51499c['ctx']['currentTime']-_0x19fcf8['_playStart']:0x0,_0x19fcf8['_seek']+((_0x19fcf8['_rateSeek']?_0x19fcf8['_rateSeek']-_0x19fcf8['_seek']:0x0)+_0x235f1e*Math['abs'](_0x19fcf8['_rate']))):_0x19fcf8['_node']['currentTime'];
return _0xfc6f8a;

},'playing':function(_0x3c24de){
if('number'===typeof _0x3c24de)return(_0x3c24de=this['_soundById'](_0x3c24de))?!_0x3c24de['_paused']:!0x1;
for(_0x3c24de=0x0;
_0x3c24de<this['_sounds']['length'];
_0x3c24de++)if(!this['_sounds'][_0x3c24de]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x16a75e){
var _0x306699=this['_duration'];
(_0x16a75e=this['_soundById'](_0x16a75e))&&(_0x306699=this['_sprite'][_0x16a75e['_sprite']][0x1]/0x3e8);
return _0x306699;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x4c967c=this['_sounds'],_0x2c191a=0x0;
_0x2c191a<_0x4c967c['length'];
_0x2c191a++)_0x4c967c[_0x2c191a]['_paused']||this['stop'](_0x4c967c[_0x2c191a]['_id']),this['_webAudio']||(this['_clearSound'](_0x4c967c[_0x2c191a]['_node']),_0x4c967c[_0x2c191a]['_node']['removeEventListener']('error',_0x4c967c[_0x2c191a]['_errorFn'],!0x1),_0x4c967c[_0x2c191a]['_node']['removeEventListener'](_0x51499c['_canPlayEvent'],_0x4c967c[_0x2c191a]['_loadFn'],!0x1),_0x51499c['_releaseHtml5Audio'](_0x4c967c[_0x2c191a]['_node'])),delete _0x4c967c[_0x2c191a]['_node'],this['_clearTimer'](_0x4c967c[_0x2c191a]['_id']);
_0x2c191a=_0x51499c['_howls']['indexOf'](this);
0x0<=_0x2c191a&&_0x51499c['_howls']['splice'](_0x2c191a,0x1);
_0x4c967c=!0x0;
for(_0x2c191a=0x0;
_0x2c191a<_0x51499c['_howls']['length'];
_0x2c191a++)if(_0x51499c['_howls'][_0x2c191a]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x51499c['_howls'][_0x2c191a]['_src'])){
_0x4c967c=!0x1;
break;

}_0x134e01&&_0x4c967c&&delete _0x134e01[this['_src']];
_0x51499c['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x479b99,_0x393eb7,_0x2543b4,_0x1db1b1){
_0x479b99=this['_on'+_0x479b99];
'function'===typeof _0x393eb7&&_0x479b99['push'](_0x1db1b1?{
'id':_0x2543b4,'fn':_0x393eb7,'once':_0x1db1b1
}:{
'id':_0x2543b4,'fn':_0x393eb7
});
return this;

},'off':function(_0x1d87e1,_0x2ee909,_0x520878){
var _0x5bee60=this['_on'+_0x1d87e1],_0x2b1411=0x0;
'number'===typeof _0x2ee909&&(_0x520878=_0x2ee909,_0x2ee909=null);
if(_0x2ee909||_0x520878)for(_0x2b1411=0x0;
_0x2b1411<_0x5bee60['length'];
_0x2b1411++){
if(_0x1d87e1=_0x520878===_0x5bee60[_0x2b1411]['id'],_0x2ee909===_0x5bee60[_0x2b1411]['fn']&&_0x1d87e1||!_0x2ee909&&_0x1d87e1){
_0x5bee60['splice'](_0x2b1411,0x1);
break;

}
}else if(_0x1d87e1)this['_on'+_0x1d87e1]=[];
else{
_0x2ee909=Object['keys'](this);
for(_0x2b1411=0x0;
_0x2b1411<_0x2ee909['length'];
_0x2b1411++)0x0===_0x2ee909[_0x2b1411]['indexOf']('_on')&&Array['isArray'](this[_0x2ee909[_0x2b1411]])&&(this[_0x2ee909[_0x2b1411]]=[]);

}return this;

},'once':function(_0x160617,_0x20e8b1,_0x41b46a){
this['on'](_0x160617,_0x20e8b1,_0x41b46a,0x1);
return this;

},'_emit':function(_0x45166c,_0x526071,_0x99f295){
for(var _0x56b6d4=this['_on'+_0x45166c],_0x1ef8d6=_0x56b6d4['length']-0x1;
0x0<=_0x1ef8d6;
_0x1ef8d6--)if(!_0x56b6d4[_0x1ef8d6]['id']||_0x56b6d4[_0x1ef8d6]['id']===_0x526071||'load'===_0x45166c)setTimeout(function(_0x29c5ef){
_0x29c5ef['call'](this,_0x526071,_0x99f295);

}['bind'](this,_0x56b6d4[_0x1ef8d6]['fn']),0x0),_0x56b6d4[_0x1ef8d6]['once']&&this['off'](_0x45166c,_0x56b6d4[_0x1ef8d6]['fn'],_0x56b6d4[_0x1ef8d6]['id']);
this['_loadQueue'](_0x45166c);
return this;

},'_loadQueue':function(_0xa1b065){
if(0x0<this['_queue']['length']){
var _0x53f45c=this['_queue'][0x0];
_0x53f45c['event']===_0xa1b065&&(this['_queue']['shift'](),this['_loadQueue']());
_0xa1b065||_0x53f45c['action']();

}return this;

},'_ended':function(_0x5c251c){
var _0x4c5c46=_0x5c251c['_sprite'];
if(!this['_webAudio']&&_0x5c251c['_node']&&!_0x5c251c['_node']['paused']&&!_0x5c251c['_node']['ended']&&_0x5c251c['_node']['currentTime']<_0x5c251c['_stop'])return setTimeout(this['_ended']['bind'](this,_0x5c251c),0x64),this;
_0x4c5c46=!(!_0x5c251c['_loop']&&!this['_sprite'][_0x4c5c46][0x2]);
this['_emit']('end',_0x5c251c['_id']);
!this['_webAudio']&&_0x4c5c46&&this['stop'](_0x5c251c['_id'],!0x0)['play'](_0x5c251c['_id']);
if(this['_webAudio']&&_0x4c5c46){
this['_emit']('play',_0x5c251c['_id']);
_0x5c251c['_seek']=_0x5c251c['_start']||0x0;
_0x5c251c['_rateSeek']=0x0;
_0x5c251c['_playStart']=_0x51499c['ctx']['currentTime'];
var _0x2a3a5e=0x3e8*(_0x5c251c['_stop']-_0x5c251c['_start'])/Math['abs'](_0x5c251c['_rate']);
this['_endTimers'][_0x5c251c['_id']]=setTimeout(this['_ended']['bind'](this,_0x5c251c),_0x2a3a5e);

}this['_webAudio']&&!_0x4c5c46&&(_0x5c251c['_paused']=!0x0,_0x5c251c['_ended']=!0x0,_0x5c251c['_seek']=_0x5c251c['_start']||0x0,_0x5c251c['_rateSeek']=0x0,this['_clearTimer'](_0x5c251c['_id']),this['_cleanBuffer'](_0x5c251c['_node']),_0x51499c['_autoSuspend']());
!this['_webAudio']&&!_0x4c5c46&&this['stop'](_0x5c251c['_id'],!0x0);
return this;

},'_clearTimer':function(_0x4a0afe){
if(this['_endTimers'][_0x4a0afe]){
if('function'!==typeof this['_endTimers'][_0x4a0afe])clearTimeout(this['_endTimers'][_0x4a0afe]);
else{
var _0x115633=this['_soundById'](_0x4a0afe);
_0x115633&&_0x115633['_node']&&_0x115633['_node']['removeEventListener']('ended',this['_endTimers'][_0x4a0afe],!0x1);

}delete this['_endTimers'][_0x4a0afe];

}return this;

},'_soundById':function(_0x4f4276){
for(var _0x2873c2=0x0;
_0x2873c2<this['_sounds']['length'];
_0x2873c2++)if(_0x4f4276===this['_sounds'][_0x2873c2]['_id'])return this['_sounds'][_0x2873c2];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2b5b3e=0x0;
_0x2b5b3e<this['_sounds']['length'];
_0x2b5b3e++)if(this['_sounds'][_0x2b5b3e]['_ended'])return this['_sounds'][_0x2b5b3e]['reset']();
return new _0x2688e0(this);

},'_drain':function(){
var _0x4c6648=this['_pool'],_0x6ea562=0x0,_0x449587=0x0;
if(!(this['_sounds']['length']<_0x4c6648)){
for(_0x449587=0x0;
_0x449587<this['_sounds']['length'];
_0x449587++)this['_sounds'][_0x449587]['_ended']&&_0x6ea562++;
for(_0x449587=this['_sounds']['length']-0x1;
0x0<=_0x449587&&!(_0x6ea562<=_0x4c6648);
_0x449587--)this['_sounds'][_0x449587]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x449587]['_node']&&this['_sounds'][_0x449587]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x449587,0x1),_0x6ea562--);

}
},'_getSoundIds':function(_0x22585){
if('undefined'===typeof _0x22585){
_0x22585=[];
for(var _0x2f0028=0x0;
_0x2f0028<this['_sounds']['length'];
_0x2f0028++)_0x22585['push'](this['_sounds'][_0x2f0028]['_id']);
return _0x22585;

}return[_0x22585];

},'_refreshBuffer':function(_0x101d4c){
_0x101d4c['_node']['bufferSource']=_0x51499c['ctx']['createBufferSource']();
_0x101d4c['_node']['bufferSource']['buffer']=_0x134e01[this['_src']];
_0x101d4c['_panner']?_0x101d4c['_node']['bufferSource']['connect'](_0x101d4c['_panner']):_0x101d4c['_node']['bufferSource']['connect'](_0x101d4c['_node']);
if(_0x101d4c['_node']['bufferSource']['loop']=_0x101d4c['_loop'])_0x101d4c['_node']['bufferSource']['loopStart']=_0x101d4c['_start']||0x0,_0x101d4c['_node']['bufferSource']['loopEnd']=_0x101d4c['_stop']||0x0;
_0x101d4c['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x101d4c['_rate'],_0x51499c['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x2c4d5d){
var _0x3e8978=_0x51499c['_navigator']&&0x0<=_0x51499c['_navigator']['vendor']['indexOf']('Apple');
if(_0x51499c['_scratchBuffer']&&_0x2c4d5d['bufferSource']&&(_0x2c4d5d['bufferSource']['onended']=null,_0x2c4d5d['bufferSource']['disconnect'](0x0),_0x3e8978))try{
_0x2c4d5d['bufferSource']['buffer']=_0x51499c['_scratchBuffer'];

}catch(_0x5d766a){

}_0x2c4d5d['bufferSource']=null;
return this;

},'_clearSound':function(_0x406f01){
/MSIE |Trident\//['test'](_0x51499c['_navigator']&&_0x51499c['_navigator']['userAgent'])||(_0x406f01['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x2688e0=function(_0x8d1b10){
this['_parent']=_0x8d1b10;
this['init']();

};
_0x2688e0['prototype']={
'init':function(){
var _0x19766c=this['_parent'];
this['_muted']=_0x19766c['_muted'];
this['_loop']=_0x19766c['_loop'];
this['_volume']=_0x19766c['_volume'];
this['_rate']=_0x19766c['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x51499c['_counter'];
_0x19766c['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x3212b7=this['_parent'],_0x27a931=_0x51499c['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x3212b7['_webAudio']?(this['_node']='undefined'===typeof _0x51499c['ctx']['createGain']?_0x51499c['ctx']['createGainNode']():_0x51499c['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x27a931,_0x51499c['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x51499c['masterGain'])):_0x51499c['noAudio']||(this['_node']=_0x51499c['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x51499c['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x3212b7['_src'],this['_node']['preload']=!0x0===_0x3212b7['_preload']?'auto':_0x3212b7['_preload'],this['_node']['volume']=_0x27a931*_0x51499c['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x23e396=this['_parent'];
this['_muted']=_0x23e396['_muted'];
this['_loop']=_0x23e396['_loop'];
this['_volume']=_0x23e396['_volume'];
this['_rate']=_0x23e396['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x51499c['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x4c6c8a=this['_parent'];
_0x4c6c8a['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x4c6c8a['_sprite'])['length']&&(_0x4c6c8a['_sprite']={
'__default':[0x0,0x3e8*_0x4c6c8a['_duration']]
});
'loaded'!==_0x4c6c8a['_state']&&(_0x4c6c8a['_state']='loaded',_0x4c6c8a['_emit']('load'),_0x4c6c8a['_loadQueue']());
this['_node']['removeEventListener'](_0x51499c['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x134e01={

},_0x56b690=function(_0x248a82,_0x1bf252){
var _0x51401b=function(){
_0x1bf252['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x16173a=function(_0x3ae9c4){
_0x3ae9c4&&0x0<_0x1bf252['_sounds']['length']?(_0x134e01[_0x1bf252['_src']]=_0x3ae9c4,_0xe64187(_0x1bf252,_0x3ae9c4)):_0x51401b();

};
'undefined'!==typeof Promise&&0x1===_0x51499c['ctx']['decodeAudioData']['length']?_0x51499c['ctx']['decodeAudioData'](_0x248a82)['then'](_0x16173a)['catch'](_0x51401b):_0x51499c['ctx']['decodeAudioData'](_0x248a82,_0x16173a,_0x51401b);

},_0xe64187=function(_0x162050,_0x2a80e2){
_0x2a80e2&&!_0x162050['_duration']&&(_0x162050['_duration']=_0x2a80e2['duration']);
0x0===Object['keys'](_0x162050['_sprite'])['length']&&(_0x162050['_sprite']={
'__default':[0x0,0x3e8*_0x162050['_duration']]
});
'loaded'!==_0x162050['_state']&&(_0x162050['_state']='loaded',_0x162050['_emit']('load'),_0x162050['_loadQueue']());

},_0x1a0c1f=function(){
if(_0x51499c['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x51499c['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x51499c['ctx']=new webkitAudioContext():_0x51499c['usingWebAudio']=!0x1;

}catch(_0x23c6a4){
_0x51499c['usingWebAudio']=!0x1;

}_0x51499c['ctx']||(_0x51499c['usingWebAudio']=!0x1);
var _0x3cdf60=/iP(hone|od|ad)/['test'](_0x51499c['_navigator']&&_0x51499c['_navigator']['platform']),_0x585353=_0x51499c['_navigator']&&_0x51499c['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x585353=_0x585353?parseInt(_0x585353[0x1],0xa):null;
_0x3cdf60&&_0x585353&&0x9>_0x585353&&(_0x3cdf60=/safari/['test'](_0x51499c['_navigator']&&_0x51499c['_navigator']['userAgent']['toLowerCase']()),_0x51499c['_navigator']&&!_0x3cdf60&&(_0x51499c['usingWebAudio']=!0x1));
_0x51499c['usingWebAudio']&&(_0x51499c['masterGain']='undefined'===typeof _0x51499c['ctx']['createGain']?_0x51499c['ctx']['createGainNode']():_0x51499c['ctx']['createGain'](),_0x51499c['masterGain']['gain']['setValueAtTime'](_0x51499c['_muted']?0x0:_0x51499c['_volume'],_0x51499c['ctx']['currentTime']),_0x51499c['masterGain']['connect'](_0x51499c['ctx']['destination']));
_0x51499c['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x51499c,'Howl':_0x2a3a68
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x51499c,exports['Howl']=_0x2a3a68);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x50a788,global['Howler']=_0x51499c,global['Howl']=_0x2a3a68,global['Sound']=_0x2688e0):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x50a788,window['Howler']=_0x51499c,window['Howl']=_0x2a3a68,window['Sound']=_0x2688e0);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x3d93a8){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x5cc63b=this['_howls']['length']-0x1;
0x0<=_0x5cc63b;
_0x5cc63b--)this['_howls'][_0x5cc63b]['stereo'](_0x3d93a8);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x57a6c6,_0x2839cf,_0x3106ae){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x2839cf='number'!==typeof _0x2839cf?this['_pos'][0x1]:_0x2839cf;
_0x3106ae='number'!==typeof _0x3106ae?this['_pos'][0x2]:_0x3106ae;
if('number'===typeof _0x57a6c6)this['_pos']=[_0x57a6c6,_0x2839cf,_0x3106ae],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x238112,_0x5cf711,_0x5d26ff,_0x200e97,_0xe01b88,_0x1ccc38){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x3e6a85=this['_orientation'];
_0x5cf711='number'!==typeof _0x5cf711?_0x3e6a85[0x1]:_0x5cf711;
_0x5d26ff='number'!==typeof _0x5d26ff?_0x3e6a85[0x2]:_0x5d26ff;
_0x200e97='number'!==typeof _0x200e97?_0x3e6a85[0x3]:_0x200e97;
_0xe01b88='number'!==typeof _0xe01b88?_0x3e6a85[0x4]:_0xe01b88;
_0x1ccc38='number'!==typeof _0x1ccc38?_0x3e6a85[0x5]:_0x1ccc38;
if('number'===typeof _0x238112)this['_orientation']=[_0x238112,_0x5cf711,_0x5d26ff,_0x200e97,_0xe01b88,_0x1ccc38],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x238112,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x5cf711,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x5d26ff,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x200e97,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0xe01b88,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x1ccc38,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x238112,_0x5cf711,_0x5d26ff,_0x200e97,_0xe01b88,_0x1ccc38);
else return _0x3e6a85;
return this;

};
var _0xe8a668=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1c7605){
this['_orientation']=_0x1c7605['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x1c7605['stereo']||null;
this['_pos']=_0x1c7605['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1c7605['coneInnerAngle']?_0x1c7605['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1c7605['coneOuterAngle']?_0x1c7605['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1c7605['coneOuterGain']?_0x1c7605['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1c7605['distanceModel']?_0x1c7605['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1c7605['maxDistance']?_0x1c7605['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1c7605['panningModel']?_0x1c7605['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1c7605['refDistance']?_0x1c7605['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1c7605['rolloffFactor']?_0x1c7605['rolloffFactor']:0x1
};
this['_onstereo']=_0x1c7605['onstereo']?[{
'fn':_0x1c7605['onstereo']
}]:[];
this['_onpos']=_0x1c7605['onpos']?[{
'fn':_0x1c7605['onpos']
}]:[];
this['_onorientation']=_0x1c7605['onorientation']?[{
'fn':_0x1c7605['onorientation']
}]:[];
return _0xe8a668['call'](this,_0x1c7605);

};
Howl['prototype']['stereo']=function(_0x23c14b,_0x1416cf){
var _0xa3c088=this;
if(!_0xa3c088['_webAudio'])return _0xa3c088;
if('loaded'!==_0xa3c088['_state'])return _0xa3c088['_queue']['push']({
'event':'stereo','action':function(){
_0xa3c088['stereo'](_0x23c14b,_0x1416cf);

}
}),_0xa3c088;
var _0x10af5f='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x1416cf)if('number'===typeof _0x23c14b)_0xa3c088['_stereo']=_0x23c14b,_0xa3c088['_pos']=[_0x23c14b,0x0,0x0];
else return _0xa3c088['_stereo'];
for(var _0x3aebff=_0xa3c088['_getSoundIds'](_0x1416cf),_0xa4b5e1=0x0;
_0xa4b5e1<_0x3aebff['length'];
_0xa4b5e1++){
var _0x4cd352=_0xa3c088['_soundById'](_0x3aebff[_0xa4b5e1]);
if(_0x4cd352)if('number'===typeof _0x23c14b)_0x4cd352['_stereo']=_0x23c14b,_0x4cd352['_pos']=[_0x23c14b,0x0,0x0],_0x4cd352['_node']&&(_0x4cd352['_pannerAttr']['panningModel']='equalpower',(!_0x4cd352['_panner']||!_0x4cd352['_panner']['pan'])&&_0x25ba15(_0x4cd352,_0x10af5f),'spatial'===_0x10af5f?'undefined'!==typeof _0x4cd352['_panner']['positionX']?(_0x4cd352['_panner']['positionX']['setValueAtTime'](_0x23c14b,Howler['ctx']['currentTime']),_0x4cd352['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x4cd352['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x4cd352['_panner']['setPosition'](_0x23c14b,0x0,0x0):_0x4cd352['_panner']['pan']['setValueAtTime'](_0x23c14b,Howler['ctx']['currentTime'])),_0xa3c088['_emit']('stereo',_0x4cd352['_id']);
else return _0x4cd352['_stereo'];

}return _0xa3c088;

};
Howl['prototype']['pos']=function(_0x4eaccb,_0x535a5d,_0x296ef1,_0x54b762){
var _0x1c0ef7=this;
if(!_0x1c0ef7['_webAudio'])return _0x1c0ef7;
if('loaded'!==_0x1c0ef7['_state'])return _0x1c0ef7['_queue']['push']({
'event':'pos','action':function(){
_0x1c0ef7['pos'](_0x4eaccb,_0x535a5d,_0x296ef1,_0x54b762);

}
}),_0x1c0ef7;
_0x535a5d='number'!==typeof _0x535a5d?0x0:_0x535a5d;
_0x296ef1='number'!==typeof _0x296ef1?-0.5:_0x296ef1;
if('undefined'===typeof _0x54b762)if('number'===typeof _0x4eaccb)_0x1c0ef7['_pos']=[_0x4eaccb,_0x535a5d,_0x296ef1];
else return _0x1c0ef7['_pos'];
for(var _0x3ed432=_0x1c0ef7['_getSoundIds'](_0x54b762),_0x3ae9d8=0x0;
_0x3ae9d8<_0x3ed432['length'];
_0x3ae9d8++){
var _0x4babc0=_0x1c0ef7['_soundById'](_0x3ed432[_0x3ae9d8]);
if(_0x4babc0)if('number'===typeof _0x4eaccb)_0x4babc0['_pos']=[_0x4eaccb,_0x535a5d,_0x296ef1],_0x4babc0['_node']&&((!_0x4babc0['_panner']||_0x4babc0['_panner']['pan'])&&_0x25ba15(_0x4babc0,'spatial'),'undefined'!==typeof _0x4babc0['_panner']['positionX']?(_0x4babc0['_panner']['positionX']['setValueAtTime'](_0x4eaccb,Howler['ctx']['currentTime']),_0x4babc0['_panner']['positionY']['setValueAtTime'](_0x535a5d,Howler['ctx']['currentTime']),_0x4babc0['_panner']['positionZ']['setValueAtTime'](_0x296ef1,Howler['ctx']['currentTime'])):_0x4babc0['_panner']['setPosition'](_0x4eaccb,_0x535a5d,_0x296ef1)),_0x1c0ef7['_emit']('pos',_0x4babc0['_id']);
else return _0x4babc0['_pos'];

}return _0x1c0ef7;

};
Howl['prototype']['orientation']=function(_0x621d59,_0x46392b,_0x4c692b,_0x474bc3){
var _0xc1949d=this;
if(!_0xc1949d['_webAudio'])return _0xc1949d;
if('loaded'!==_0xc1949d['_state'])return _0xc1949d['_queue']['push']({
'event':'orientation','action':function(){
_0xc1949d['orientation'](_0x621d59,_0x46392b,_0x4c692b,_0x474bc3);

}
}),_0xc1949d;
_0x46392b='number'!==typeof _0x46392b?_0xc1949d['_orientation'][0x1]:_0x46392b;
_0x4c692b='number'!==typeof _0x4c692b?_0xc1949d['_orientation'][0x2]:_0x4c692b;
if('undefined'===typeof _0x474bc3)if('number'===typeof _0x621d59)_0xc1949d['_orientation']=[_0x621d59,_0x46392b,_0x4c692b];
else return _0xc1949d['_orientation'];
for(var _0x22a018=_0xc1949d['_getSoundIds'](_0x474bc3),_0x30111c=0x0;
_0x30111c<_0x22a018['length'];
_0x30111c++){
var _0xea8b60=_0xc1949d['_soundById'](_0x22a018[_0x30111c]);
if(_0xea8b60)if('number'===typeof _0x621d59)_0xea8b60['_orientation']=[_0x621d59,_0x46392b,_0x4c692b],_0xea8b60['_node']&&(_0xea8b60['_panner']||(_0xea8b60['_pos']||(_0xea8b60['_pos']=_0xc1949d['_pos']||[0x0,0x0,-0.5]),_0x25ba15(_0xea8b60,'spatial')),'undefined'!==typeof _0xea8b60['_panner']['orientationX']?(_0xea8b60['_panner']['orientationX']['setValueAtTime'](_0x621d59,Howler['ctx']['currentTime']),_0xea8b60['_panner']['orientationY']['setValueAtTime'](_0x46392b,Howler['ctx']['currentTime']),_0xea8b60['_panner']['orientationZ']['setValueAtTime'](_0x4c692b,Howler['ctx']['currentTime'])):_0xea8b60['_panner']['setOrientation'](_0x621d59,_0x46392b,_0x4c692b)),_0xc1949d['_emit']('orientation',_0xea8b60['_id']);
else return _0xea8b60['_orientation'];

}return _0xc1949d;

};
Howl['prototype']['pannerAttr']=function(){
var _0x57e43d=arguments,_0x540da4,_0x3812c3;
if(!this['_webAudio'])return this;
if(0x0===_0x57e43d['length'])return this['_pannerAttr'];
if(0x1===_0x57e43d['length'])if('object'===typeof _0x57e43d[0x0])_0x540da4=_0x57e43d[0x0],'undefined'===typeof _0x3812c3&&(_0x540da4['pannerAttr']||(_0x540da4['pannerAttr']={
'coneInnerAngle':_0x540da4['coneInnerAngle'],'coneOuterAngle':_0x540da4['coneOuterAngle'],'coneOuterGain':_0x540da4['coneOuterGain'],'distanceModel':_0x540da4['distanceModel'],'maxDistance':_0x540da4['maxDistance'],'refDistance':_0x540da4['refDistance'],'rolloffFactor':_0x540da4['rolloffFactor'],'panningModel':_0x540da4['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x540da4['pannerAttr']['coneInnerAngle']?_0x540da4['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x540da4['pannerAttr']['coneOuterAngle']?_0x540da4['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x540da4['pannerAttr']['coneOuterGain']?_0x540da4['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x540da4['pannerAttr']['distanceModel']?_0x540da4['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x540da4['pannerAttr']['maxDistance']?_0x540da4['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x540da4['pannerAttr']['refDistance']?_0x540da4['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x540da4['pannerAttr']['rolloffFactor']?_0x540da4['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x540da4['pannerAttr']['panningModel']?_0x540da4['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x57e43d=this['_soundById'](parseInt(_0x57e43d[0x0],0xa)))?_0x57e43d['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x57e43d['length']&&(_0x540da4=_0x57e43d[0x0],_0x3812c3=parseInt(_0x57e43d[0x1],0xa));
_0x3812c3=this['_getSoundIds'](_0x3812c3);
for(var _0x1a0cda=0x0;
_0x1a0cda<_0x3812c3['length'];
_0x1a0cda++)if(_0x57e43d=this['_soundById'](_0x3812c3[_0x1a0cda])){
var _0x3f2d16=_0x57e43d['_pannerAttr'],_0x3f2d16={
'coneInnerAngle':'undefined'!==typeof _0x540da4['coneInnerAngle']?_0x540da4['coneInnerAngle']:_0x3f2d16['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x540da4['coneOuterAngle']?_0x540da4['coneOuterAngle']:_0x3f2d16['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x540da4['coneOuterGain']?_0x540da4['coneOuterGain']:_0x3f2d16['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x540da4['distanceModel']?_0x540da4['distanceModel']:_0x3f2d16['distanceModel'],'maxDistance':'undefined'!==typeof _0x540da4['maxDistance']?_0x540da4['maxDistance']:_0x3f2d16['maxDistance'],'refDistance':'undefined'!==typeof _0x540da4['refDistance']?_0x540da4['refDistance']:_0x3f2d16['refDistance'],'rolloffFactor':'undefined'!==typeof _0x540da4['rolloffFactor']?_0x540da4['rolloffFactor']:_0x3f2d16['rolloffFactor'],'panningModel':'undefined'!==typeof _0x540da4['panningModel']?_0x540da4['panningModel']:_0x3f2d16['panningModel']
},_0x1e1e8f=_0x57e43d['_panner'];
_0x1e1e8f?(_0x1e1e8f['coneInnerAngle']=_0x3f2d16['coneInnerAngle'],_0x1e1e8f['coneOuterAngle']=_0x3f2d16['coneOuterAngle'],_0x1e1e8f['coneOuterGain']=_0x3f2d16['coneOuterGain'],_0x1e1e8f['distanceModel']=_0x3f2d16['distanceModel'],_0x1e1e8f['maxDistance']=_0x3f2d16['maxDistance'],_0x1e1e8f['refDistance']=_0x3f2d16['refDistance'],_0x1e1e8f['rolloffFactor']=_0x3f2d16['rolloffFactor'],_0x1e1e8f['panningModel']=_0x3f2d16['panningModel']):(_0x57e43d['_pos']||(_0x57e43d['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x25ba15(_0x57e43d,'spatial'));

}return this;

};
var _0x3f8684=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x3014e1=this['_parent'];
this['_orientation']=_0x3014e1['_orientation'];
this['_stereo']=_0x3014e1['_stereo'];
this['_pos']=_0x3014e1['_pos'];
this['_pannerAttr']=_0x3014e1['_pannerAttr'];
_0x3f8684['call'](this);
this['_stereo']?_0x3014e1['stereo'](this['_stereo']):this['_pos']&&_0x3014e1['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x2b163f=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x7479e2=this['_parent'];
this['_orientation']=_0x7479e2['_orientation'];
this['_stereo']=_0x7479e2['_stereo'];
this['_pos']=_0x7479e2['_pos'];
this['_pannerAttr']=_0x7479e2['_pannerAttr'];
this['_stereo']?_0x7479e2['stereo'](this['_stereo']):this['_pos']?_0x7479e2['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x7479e2['_refreshBuffer'](this));
return _0x2b163f['call'](this);

};
var _0x25ba15=function(_0x448da7,_0x29c7b6){
'spatial'===(_0x29c7b6||'spatial')?(_0x448da7['_panner']=Howler['ctx']['createPanner'](),_0x448da7['_panner']['coneInnerAngle']=_0x448da7['_pannerAttr']['coneInnerAngle'],_0x448da7['_panner']['coneOuterAngle']=_0x448da7['_pannerAttr']['coneOuterAngle'],_0x448da7['_panner']['coneOuterGain']=_0x448da7['_pannerAttr']['coneOuterGain'],_0x448da7['_panner']['distanceModel']=_0x448da7['_pannerAttr']['distanceModel'],_0x448da7['_panner']['maxDistance']=_0x448da7['_pannerAttr']['maxDistance'],_0x448da7['_panner']['refDistance']=_0x448da7['_pannerAttr']['refDistance'],_0x448da7['_panner']['rolloffFactor']=_0x448da7['_pannerAttr']['rolloffFactor'],_0x448da7['_panner']['panningModel']=_0x448da7['_pannerAttr']['panningModel'],'undefined'!==typeof _0x448da7['_panner']['positionX']?(_0x448da7['_panner']['positionX']['setValueAtTime'](_0x448da7['_pos'][0x0],Howler['ctx']['currentTime']),_0x448da7['_panner']['positionY']['setValueAtTime'](_0x448da7['_pos'][0x1],Howler['ctx']['currentTime']),_0x448da7['_panner']['positionZ']['setValueAtTime'](_0x448da7['_pos'][0x2],Howler['ctx']['currentTime'])):_0x448da7['_panner']['setPosition'](_0x448da7['_pos'][0x0],_0x448da7['_pos'][0x1],_0x448da7['_pos'][0x2]),'undefined'!==typeof _0x448da7['_panner']['orientationX']?(_0x448da7['_panner']['orientationX']['setValueAtTime'](_0x448da7['_orientation'][0x0],Howler['ctx']['currentTime']),_0x448da7['_panner']['orientationY']['setValueAtTime'](_0x448da7['_orientation'][0x1],Howler['ctx']['currentTime']),_0x448da7['_panner']['orientationZ']['setValueAtTime'](_0x448da7['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x448da7['_panner']['setOrientation'](_0x448da7['_orientation'][0x0],_0x448da7['_orientation'][0x1],_0x448da7['_orientation'][0x2])):(_0x448da7['_panner']=Howler['ctx']['createStereoPanner'](),_0x448da7['_panner']['pan']['setValueAtTime'](_0x448da7['_stereo'],Howler['ctx']['currentTime']));
_0x448da7['_panner']['connect'](_0x448da7['_node']);
_0x448da7['_paused']||_0x448da7['_parent']['pause'](_0x448da7['_id'],!0x0)['play'](_0x448da7['_id'],!0x0);

};

}());
!function(_0x3d238e,_0x9789f2){
'object'==typeof exports&&'undefined'!=typeof module?_0x9789f2():'function'==typeof define&&define['amd']?define(_0x9789f2):_0x9789f2();

}(0x0,function(){
function _0x28df5e(_0x9ef6f){
var _0x14824e=this['constructor'];
return this['then'](function(_0x11b205){
return _0x14824e['resolve'](_0x9ef6f())['then'](function(){
return _0x11b205;

});

},function(_0x1f9fa5){
return _0x14824e['resolve'](_0x9ef6f())['then'](function(){
return _0x14824e['reject'](_0x1f9fa5);

});

});

}function _0x28ff6d(){

}function _0x58e0cb(_0x268570){
if(!(this instanceof _0x58e0cb))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x268570)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x20dd97(_0x268570,this);

}function _0x4f268b(_0x20312a,_0x1b23a4){
for(;
0x3===_0x20312a['_state'];
)_0x20312a=_0x20312a['_value'];
0x0!==_0x20312a['_state']?(_0x20312a['_handled']=!0x0,_0x58e0cb['_immediateFn'](function(){
var _0x55f3d3=0x1===_0x20312a['_state']?_0x1b23a4['onFulfilled']:_0x1b23a4['onRejected'];
if(null!==_0x55f3d3){
var _0x2b099a;
try{
_0x2b099a=_0x55f3d3(_0x20312a['_value']);

}catch(_0x2f7a6f){
return void _0xd2a815(_0x1b23a4['promise'],_0x2f7a6f);

}_0x4b1b4d(_0x1b23a4['promise'],_0x2b099a);

}else(0x1===_0x20312a['_state']?_0x4b1b4d:_0xd2a815)(_0x1b23a4['promise'],_0x20312a['_value']);

})):_0x20312a['_deferreds']['push'](_0x1b23a4);

}function _0x4b1b4d(_0x1d6959,_0x2fe791){
try{
if(_0x2fe791===_0x1d6959)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x2fe791&&('object'==typeof _0x2fe791||'function'==typeof _0x2fe791)){
var _0x199787=_0x2fe791['then'];
if(_0x2fe791 instanceof _0x58e0cb)return _0x1d6959['_state']=0x3,_0x1d6959['_value']=_0x2fe791,void _0x13e55b(_0x1d6959);
if('function'==typeof _0x199787)return void _0x20dd97(function(){
_0x199787['apply'](_0x2fe791,arguments);

},_0x1d6959);

}_0x1d6959['_state']=0x1;
_0x1d6959['_value']=_0x2fe791;
_0x13e55b(_0x1d6959);

}catch(_0x4a059c){
_0xd2a815(_0x1d6959,_0x4a059c);

}
}function _0xd2a815(_0x42a434,_0x5457eb){
_0x42a434['_state']=0x2;
_0x42a434['_value']=_0x5457eb;
_0x13e55b(_0x42a434);

}function _0x13e55b(_0x26a5a0){
0x2===_0x26a5a0['_state']&&0x0===_0x26a5a0['_deferreds']['length']&&_0x58e0cb['_immediateFn'](function(){
_0x26a5a0['_handled']||_0x58e0cb['_unhandledRejectionFn'](_0x26a5a0['_value']);

});
for(var _0x5861d8=0x0,_0x36ea8f=_0x26a5a0['_deferreds']['length'];
_0x36ea8f>_0x5861d8;
_0x5861d8++)_0x4f268b(_0x26a5a0,_0x26a5a0['_deferreds'][_0x5861d8]);
_0x26a5a0['_deferreds']=null;

}function _0x20dd97(_0x5f40a9,_0x475166){
var _0x1f2698=!0x1;
try{
_0x5f40a9(function(_0xc77aae){
_0x1f2698||(_0x1f2698=!0x0,_0x4b1b4d(_0x475166,_0xc77aae));

},function(_0x1679d9){
_0x1f2698||(_0x1f2698=!0x0,_0xd2a815(_0x475166,_0x1679d9));

});

}catch(_0x43499d){
_0x1f2698||(_0x1f2698=!0x0,_0xd2a815(_0x475166,_0x43499d));

}
}var _0x5bd043=setTimeout;
_0x58e0cb['prototype']['catch']=function(_0x298e52){
return this['then'](null,_0x298e52);

};
_0x58e0cb['prototype']['then']=function(_0x4c0caa,_0xf968ad){
var _0x2423e5=new this['constructor'](_0x28ff6d);
return _0x4f268b(this,new function(_0x18c977,_0x2c98eb,_0x3d2c2e){
this['onFulfilled']='function'==typeof _0x18c977?_0x18c977:null;
this['onRejected']='function'==typeof _0x2c98eb?_0x2c98eb:null;
this['promise']=_0x3d2c2e;

}(_0x4c0caa,_0xf968ad,_0x2423e5)),_0x2423e5;

};
_0x58e0cb['prototype']['finally']=_0x28df5e;
_0x58e0cb['all']=function(_0x1fee84){
return new _0x58e0cb(function(_0x5cdbf5,_0x20f159){
function _0x2a6a6a(_0x589b70,_0x58c74f){
try{
if(_0x58c74f&&('object'==typeof _0x58c74f||'function'==typeof _0x58c74f)){
var _0x3a4a9d=_0x58c74f['then'];
if('function'==typeof _0x3a4a9d)return void _0x3a4a9d['call'](_0x58c74f,function(_0x52a3e6){
_0x2a6a6a(_0x589b70,_0x52a3e6);

},_0x20f159);

}_0x1520af[_0x589b70]=_0x58c74f;
0x0==--_0x5390e0&&_0x5cdbf5(_0x1520af);

}catch(_0x26b93b){
_0x20f159(_0x26b93b);

}
}if(!_0x1fee84||'undefined'==typeof _0x1fee84['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x1520af=Array['prototype']['slice']['call'](_0x1fee84);
if(0x0===_0x1520af['length'])return _0x5cdbf5([]);
for(var _0x5390e0=_0x1520af['length'],_0x9bd8fe=0x0;
_0x1520af['length']>_0x9bd8fe;
_0x9bd8fe++)_0x2a6a6a(_0x9bd8fe,_0x1520af[_0x9bd8fe]);

});

};
_0x58e0cb['resolve']=function(_0xb73ae9){
return _0xb73ae9&&'object'==typeof _0xb73ae9&&_0xb73ae9['constructor']===_0x58e0cb?_0xb73ae9:new _0x58e0cb(function(_0x53a436){
_0x53a436(_0xb73ae9);

});

};
_0x58e0cb['reject']=function(_0x19d037){
return new _0x58e0cb(function(_0x3a3cc8,_0x424d85){
_0x424d85(_0x19d037);

});

};
_0x58e0cb['race']=function(_0x18a9a8){
return new _0x58e0cb(function(_0x142b17,_0x3fbe25){
for(var _0x4cb3c7=0x0,_0x2c5f2d=_0x18a9a8['length'];
_0x2c5f2d>_0x4cb3c7;
_0x4cb3c7++)_0x18a9a8[_0x4cb3c7]['then'](_0x142b17,_0x3fbe25);

});

};
_0x58e0cb['_immediateFn']='function'==typeof setImmediate&&function(_0x31534c){
setImmediate(_0x31534c);

}||function(_0x5d7522){
_0x5bd043(_0x5d7522,0x0);

};
_0x58e0cb['_unhandledRejectionFn']=function(_0x4c7161){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x4c7161);

};
var _0xe7ded=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0xe7ded?_0xe7ded['Promise']['prototype']['finally']||(_0xe7ded['Promise']['prototype']['finally']=_0x28df5e):_0xe7ded['Promise']=_0x58e0cb;

});
(function(){
function _0xbb6f95(_0x43d721,_0x1312eb){
document['addEventListener']?_0x43d721['addEventListener']('scroll',_0x1312eb,!0x1):_0x43d721['attachEvent']('scroll',_0x1312eb);

}function _0x5306df(_0x1231d7){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x1231d7));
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

}function _0x3a2d51(_0x303871,_0x2323ff){
_0x303871['a']['style']['cssText']='max-width:none;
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
font:'+_0x2323ff+';
';

}function _0x25fb99(_0x264f82){
var _0x593260=_0x264f82['a']['offsetWidth'],_0x118d90=_0x593260+0x64;
_0x264f82['f']['style']['width']=_0x118d90+'px';
_0x264f82['c']['scrollLeft']=_0x118d90;
_0x264f82['b']['scrollLeft']=_0x264f82['b']['scrollWidth']+0x64;
return _0x264f82['g']!==_0x593260?(_0x264f82['g']=_0x593260,!0x0):!0x1;

}function _0x2269ae(_0x470126,_0x5444cd){
function _0x220845(){
var _0x134dee=_0x3c4ff3;
_0x25fb99(_0x134dee)&&_0x134dee['a']['parentNode']&&_0x5444cd(_0x134dee['g']);

}var _0x3c4ff3=_0x470126;
_0xbb6f95(_0x470126['b'],_0x220845);
_0xbb6f95(_0x470126['c'],_0x220845);
_0x25fb99(_0x470126);

}function _0x488096(_0x32fcf7,_0x142cb8){
var _0x2f96ad=_0x142cb8||{

};
this['family']=_0x32fcf7;
this['style']=_0x2f96ad['style']||'normal';
this['weight']=_0x2f96ad['weight']||'normal';
this['stretch']=_0x2f96ad['stretch']||'normal';

}function _0x25cf63(){
null===_0x340794&&(_0x340794=!!document['fonts']);
return _0x340794;

}function _0x215627(){
if(null===_0x2bebc7){
var _0xe8d4aa=document['createElement']('div');
try{
_0xe8d4aa['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x776f24){

}_0x2bebc7=''!==_0xe8d4aa['style']['font'];

}return _0x2bebc7;

}function _0x5d33ae(_0x4bf70d,_0x76ac6d){
return[_0x4bf70d['style'],_0x4bf70d['weight'],_0x215627()?_0x4bf70d['stretch']:'','100px',_0x76ac6d]['join']('\x20');

}var _0x59c0f8=null,_0x3833bd=null,_0x2bebc7=null,_0x340794=null;
_0x488096['prototype']['load']=function(_0x2c050c,_0x1b5732){
var _0x3a8822=this,_0x3109bc=_0x2c050c||'BESbswy',_0x375f5f=0x0,_0x135f42=_0x1b5732||0xbb8,_0x1b3638=new Date()['getTime']();
return new Promise(function(_0xb61b2d,_0x5e57d0){
var _0xf44ef6;
if(_0xf44ef6=_0x25cf63())null===_0x3833bd&&(_0x25cf63()&&/Apple/['test'](window['navigator']['vendor'])?(_0xf44ef6=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3833bd=!!_0xf44ef6&&0x25b>parseInt(_0xf44ef6[0x1],0xa)):_0x3833bd=!0x1),_0xf44ef6=!_0x3833bd;
if(_0xf44ef6){
_0xf44ef6=new Promise(function(_0x5b4f2b,_0x40b711){
function _0x261ee3(){
new Date()['getTime']()-_0x1b3638>=_0x135f42?_0x40b711(Error(''+_0x135f42+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x5d33ae(_0x3a8822,'\x22'+_0x3a8822['family']+'\x22'),_0x3109bc)['then'](function(_0x3f4d13){
0x1<=_0x3f4d13['length']?_0x5b4f2b():setTimeout(_0x261ee3,0x19);

},_0x40b711);

}_0x261ee3();

});
var _0x1843f3=new Promise(function(_0x11038e,_0x1ee2ee){
_0x375f5f=setTimeout(function(){
_0x1ee2ee(Error(''+_0x135f42+'ms\x20timeout\x20exceeded'));

},_0x135f42);

});
Promise['race']([_0x1843f3,_0xf44ef6])['then'](function(){
clearTimeout(_0x375f5f);
_0xb61b2d(_0x3a8822);

},_0x5e57d0);

}else{
var _0x5b14e2=function(){
function _0xa961b8(){
var _0x2c88ee;
if(_0x2c88ee=-0x1!=_0x283707&&-0x1!=_0x24cb2c||-0x1!=_0x283707&&-0x1!=_0x52ffb4||-0x1!=_0x24cb2c&&-0x1!=_0x52ffb4)(_0x2c88ee=_0x283707!=_0x24cb2c&&_0x283707!=_0x52ffb4&&_0x24cb2c!=_0x52ffb4)||(null===_0x59c0f8&&(_0x2c88ee=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x59c0f8=!!_0x2c88ee&&(0x218>parseInt(_0x2c88ee[0x1],0xa)||0x218===parseInt(_0x2c88ee[0x1],0xa)&&0xb>=parseInt(_0x2c88ee[0x2],0xa))),_0x2c88ee=_0x59c0f8&&(_0x283707==_0x273b63&&_0x24cb2c==_0x273b63&&_0x52ffb4==_0x273b63||_0x283707==_0x1b6867&&_0x24cb2c==_0x1b6867&&_0x52ffb4==_0x1b6867||_0x283707==_0x2b02fe&&_0x24cb2c==_0x2b02fe&&_0x52ffb4==_0x2b02fe)),_0x2c88ee=!_0x2c88ee;
_0x2c88ee&&(_0x378467['parentNode']&&_0x378467['parentNode']['removeChild'](_0x378467),clearTimeout(_0x375f5f),_0xb61b2d(_0x3a8822));

}function _0x40b421(){
if(new Date()['getTime']()-_0x1b3638>=_0x135f42)_0x378467['parentNode']&&_0x378467['parentNode']['removeChild'](_0x378467),_0x5e57d0(Error(''+_0x135f42+'ms\x20timeout\x20exceeded'));
else{
var _0x1ad3d7=document['hidden'];
if(!0x0===_0x1ad3d7||void 0x0===_0x1ad3d7)_0x283707=_0x2fa3f9['a']['offsetWidth'],_0x24cb2c=_0x324cbc['a']['offsetWidth'],_0x52ffb4=_0x372e04['a']['offsetWidth'],_0xa961b8();
_0x375f5f=setTimeout(_0x40b421,0x32);

}
}var _0x2fa3f9=new _0x5306df(_0x3109bc),_0x324cbc=new _0x5306df(_0x3109bc),_0x372e04=new _0x5306df(_0x3109bc),_0x283707=-0x1,_0x24cb2c=-0x1,_0x52ffb4=-0x1,_0x273b63=-0x1,_0x1b6867=-0x1,_0x2b02fe=-0x1,_0x378467=document['createElement']('div');
_0x378467['dir']='ltr';
_0x3a2d51(_0x2fa3f9,_0x5d33ae(_0x3a8822,'sans-serif'));
_0x3a2d51(_0x324cbc,_0x5d33ae(_0x3a8822,'serif'));
_0x3a2d51(_0x372e04,_0x5d33ae(_0x3a8822,'monospace'));
_0x378467['appendChild'](_0x2fa3f9['a']);
_0x378467['appendChild'](_0x324cbc['a']);
_0x378467['appendChild'](_0x372e04['a']);
document['body']['appendChild'](_0x378467);
_0x273b63=_0x2fa3f9['a']['offsetWidth'];
_0x1b6867=_0x324cbc['a']['offsetWidth'];
_0x2b02fe=_0x372e04['a']['offsetWidth'];
_0x40b421();
_0x2269ae(_0x2fa3f9,function(_0x19201d){
_0x283707=_0x19201d;
_0xa961b8();

});
_0x3a2d51(_0x2fa3f9,_0x5d33ae(_0x3a8822,'\x22'+_0x3a8822['family']+'\x22,sans-serif'));
_0x2269ae(_0x324cbc,function(_0x1e690f){
_0x24cb2c=_0x1e690f;
_0xa961b8();

});
_0x3a2d51(_0x324cbc,_0x5d33ae(_0x3a8822,'\x22'+_0x3a8822['family']+'\x22,serif'));
_0x2269ae(_0x372e04,function(_0x1a9b1c){
_0x52ffb4=_0x1a9b1c;
_0xa961b8();

});
_0x3a2d51(_0x372e04,_0x5d33ae(_0x3a8822,'\x22'+_0x3a8822['family']+'\x22,monospace'));

};
document['body']?_0x5b14e2():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x17b5ec(){
document['removeEventListener']('DOMContentLoaded',_0x17b5ec);
_0x5b14e2();

}):document['attachEvent']('onreadystatechange',function _0x43302c(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x43302c),_0x5b14e2();

});

}
});

};
'object'===typeof module?module['exports']=_0x488096:(window['FontFaceObserver']=_0x488096,window['FontFaceObserver']['prototype']['load']=_0x488096['prototype']['load']);

}());
(function(_0x15b182){
Number['prototype']['map']=function(_0x1d4ddd,_0x7eb25d,_0x5dbd62,_0x2d154c){
return _0x5dbd62+(_0x2d154c-_0x5dbd62)*((this-_0x1d4ddd)/(_0x7eb25d-_0x1d4ddd));

};
Number['prototype']['limit']=function(_0x9850c6,_0x42d408){
return Math['min'](_0x42d408,Math['max'](_0x9850c6,this));

};
Number['prototype']['round']=function(_0x4bd5bf){
_0x4bd5bf=Math['pow'](0xa,_0x4bd5bf||0x0);
return Math['round'](this*_0x4bd5bf)/_0x4bd5bf;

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
Array['prototype']['erase']=function(_0x5e4d24){
for(var _0x246c23=this['length'];
_0x246c23--;
)this[_0x246c23]===_0x5e4d24&&this['splice'](_0x246c23,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x510981){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x589732=Array['prototype']['slice']['call'](arguments,0x1),_0x450a92=this,_0x6b9b7e=function(){

},_0x2f9002=function(){
return _0x450a92['apply'](this instanceof _0x6b9b7e&&_0x510981?this:_0x510981,_0x589732['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x6b9b7e['prototype']=this['prototype'];
_0x2f9002['prototype']=new _0x6b9b7e();
return _0x2f9002;

};
_0x15b182['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x15b182,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x15b182['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x31733c){
return'#'==_0x31733c['charAt'](0x0)?document['getElementById'](_0x31733c['substr'](0x1)):document['getElementsByTagName'](_0x31733c);

},'$new':function(_0x6e88bd){
return document['createElement'](_0x6e88bd);

},'copy':function(_0x24ddec){
if(!_0x24ddec||'object'!=typeof _0x24ddec||_0x24ddec instanceof HTMLElement||_0x24ddec instanceof ig['Class'])return _0x24ddec;
if(_0x24ddec instanceof Array)for(var _0x6af014=[],_0x1181d8=0x0,_0x43c446=_0x24ddec['length'];
_0x1181d8<_0x43c446;
_0x1181d8++)_0x6af014[_0x1181d8]=ig['copy'](_0x24ddec[_0x1181d8]);
else for(_0x1181d8 in(_0x6af014={

},_0x24ddec))_0x6af014[_0x1181d8]=ig['copy'](_0x24ddec[_0x1181d8]);
return _0x6af014;

},'merge':function(_0x41e2c,_0x3432c0){
for(var _0x2272a4 in _0x3432c0){
var _0x5f243f=_0x3432c0[_0x2272a4];
if('object'!=typeof _0x5f243f||_0x5f243f instanceof HTMLElement||_0x5f243f instanceof ig['Class']||null===_0x5f243f)_0x41e2c[_0x2272a4]=_0x5f243f;
else{
if(!_0x41e2c[_0x2272a4]||'object'!=typeof _0x41e2c[_0x2272a4])_0x41e2c[_0x2272a4]=_0x5f243f instanceof Array?[]:{

};
ig['merge'](_0x41e2c[_0x2272a4],_0x5f243f);

}
}return _0x41e2c;

},'ksort':function(_0x1961bd){
if(!_0x1961bd||'object'!=typeof _0x1961bd)return[];
var _0x8e569a=[],_0x49e4ff=[],_0x339fa0;
for(_0x339fa0 in _0x1961bd)_0x8e569a['push'](_0x339fa0);
_0x8e569a['sort']();
for(_0x339fa0=0x0;
_0x339fa0<_0x8e569a['length'];
_0x339fa0++)_0x49e4ff['push'](_0x1961bd[_0x8e569a[_0x339fa0]]);
return _0x49e4ff;

},'setVendorAttribute':function(_0xce4b1,_0x3a2510,_0x4088d9){
var _0x1c2961=_0x3a2510['charAt'](0x0)['toUpperCase']()+_0x3a2510['substr'](0x1);
_0xce4b1[_0x3a2510]='undefined'!==typeof _0xce4b1['imageSmoothingEnabled']?_0xce4b1['ms'+_0x1c2961]=_0xce4b1['moz'+_0x1c2961]=_0xce4b1['o'+_0x1c2961]=_0x4088d9:_0xce4b1['ms'+_0x1c2961]=_0xce4b1['moz'+_0x1c2961]=_0xce4b1['webkit'+_0x1c2961]=_0xce4b1['o'+_0x1c2961]=_0x4088d9;

},'getVendorAttribute':function(_0x272268,_0x3343f3){
var _0x3a1537=_0x3343f3['charAt'](0x0)['toUpperCase']()+_0x3343f3['substr'](0x1);
return'undefined'!==typeof _0x272268['imageSmoothingEnabled']?_0x272268[_0x3343f3]||_0x272268['ms'+_0x3a1537]||_0x272268['moz'+_0x3a1537]||_0x272268['o'+_0x3a1537]:_0x272268[_0x3343f3]||_0x272268['ms'+_0x3a1537]||_0x272268['moz'+_0x3a1537]||_0x272268['webkit'+_0x3a1537]||_0x272268['o'+_0x3a1537];

},'normalizeVendorAttribute':function(_0x132937,_0x50f8f3){
var _0x589fc3=ig['getVendorAttribute'](_0x132937,_0x50f8f3);
!_0x132937[_0x50f8f3]&&_0x589fc3&&(_0x132937[_0x50f8f3]=_0x589fc3);

},'getImagePixels':function(_0x1ad76c,_0x47b310,_0xd3d56d,_0x42f8d4,_0x21ad4c){
var _0x1939ef=ig['$new']('canvas');
_0x1939ef['width']=_0x1ad76c['width'];
_0x1939ef['height']=_0x1ad76c['height'];
var _0x3b415d=_0x1939ef['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x1939ef,_0x3b415d);
var _0x2512eb=ig['getVendorAttribute'](_0x3b415d,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x3b415d,'getImageDataHD');
var _0x15e496=_0x1ad76c['width']/_0x2512eb,_0x12d96a=_0x1ad76c['height']/_0x2512eb;
_0x1939ef['width']=Math['ceil'](_0x15e496);
_0x1939ef['height']=Math['ceil'](_0x12d96a);
_0x3b415d['drawImage'](_0x1ad76c,0x0,0x0,_0x15e496,_0x12d96a);
return 0x1===_0x2512eb?_0x3b415d['getImageData'](_0x47b310,_0xd3d56d,_0x42f8d4,_0x21ad4c):_0x3b415d['getImageDataHD'](_0x47b310,_0xd3d56d,_0x42f8d4,_0x21ad4c);

},'module':function(_0x14337d){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x14337d]&&ig['modules'][_0x14337d]['body'])throw'Module\x20\x27'+_0x14337d+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x14337d,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x14337d]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x1b220a){
ig['_current']['body']=_0x1b220a;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x270d86){
ig['resources']['push'](_0x270d86);

},'setNocache':function(_0x5c28a6){
ig['nocache']=_0x5c28a6?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x49b0ca,_0x5238df){
ig['modules'][_0x49b0ca]={
'name':_0x49b0ca,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x44a498=ig['prefix']+ig['lib']+_0x49b0ca['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x3528c9=ig['$new']('script');
_0x3528c9['type']='text/javascript';
_0x3528c9['src']=_0x44a498;
_0x3528c9['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x3528c9['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x49b0ca+'\x20at\x20'+_0x44a498+'\x20required\x20from\x20'+_0x5238df;

};
ig['$']('head')[0x0]['appendChild'](_0x3528c9);

},'_execModules':function(){
for(var _0x3c6836=!0x1,_0x55a9fb=0x0;
_0x55a9fb<ig['_loadQueue']['length'];
_0x55a9fb++){
for(var _0x137d90=ig['_loadQueue'][_0x55a9fb],_0xbe4fd7=!0x0,_0x3d887f=0x0;
_0x3d887f<_0x137d90['requires']['length'];
_0x3d887f++){
var _0x1f1211=_0x137d90['requires'][_0x3d887f];
ig['modules'][_0x1f1211]?ig['modules'][_0x1f1211]['loaded']||(_0xbe4fd7=!0x1):(_0xbe4fd7=!0x1,ig['_loadScript'](_0x1f1211,_0x137d90['name']));

}_0xbe4fd7&&_0x137d90['body']&&(ig['_loadQueue']['splice'](_0x55a9fb,0x1),_0x137d90['loaded']=!0x0,_0x137d90['body'](),_0x3c6836=!0x0,_0x55a9fb--);

}if(_0x3c6836)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x3c6836=[];
for(_0x55a9fb=0x0;
_0x55a9fb<ig['_loadQueue']['length'];
_0x55a9fb++){
_0xbe4fd7=[];
_0x1f1211=ig['_loadQueue'][_0x55a9fb]['requires'];
for(_0x3d887f=0x0;
_0x3d887f<_0x1f1211['length'];
_0x3d887f++)_0x137d90=ig['modules'][_0x1f1211[_0x3d887f]],(!_0x137d90||!_0x137d90['loaded'])&&_0xbe4fd7['push'](_0x1f1211[_0x3d887f]);
_0x3c6836['push'](ig['_loadQueue'][_0x55a9fb]['name']+'\x20(requires:\x20'+_0xbe4fd7['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x3c6836['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x15b182['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x15b182['innerWidth'],'height':_0x15b182['innerHeight']
};
ig['ua']['screen']={
'width':_0x15b182['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x15b182['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x15b182||_0x15b182['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x15b182['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x15b182,'requestAnimationFrame');
if(_0x15b182['requestAnimationFrame']){
var _0x3ded0a=0x1,_0x48a3e1={

};
_0x15b182['ig']['setAnimation']=function(_0x6a6a48){
var _0x2a8a8b=_0x3ded0a++;
_0x48a3e1[_0x2a8a8b]=!0x0;
var _0x5f3ec8=function(){
_0x48a3e1[_0x2a8a8b]&&(_0x15b182['requestAnimationFrame'](_0x5f3ec8),_0x6a6a48());

};
_0x15b182['requestAnimationFrame'](_0x5f3ec8);
return _0x2a8a8b;

};
_0x15b182['ig']['clearAnimation']=function(_0x2bb102){
delete _0x48a3e1[_0x2bb102];

};

}else _0x15b182['ig']['setAnimation']=function(_0x3d1985){
return _0x15b182['setInterval'](_0x3d1985,0x3e8/0x3c);

},_0x15b182['ig']['clearAnimation']=function(_0x329d0f){
_0x15b182['clearInterval'](_0x329d0f);

};
var _0xcb574d=!0x1,_0xa2f62=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x424b2f=0x0;
_0x15b182['ig']['Class']=function(){

};
var _0x2455c6=function(_0x192fe6){
var _0x34fa4b=this['prototype'],_0x5642ad={

},_0x4510ad;
for(_0x4510ad in _0x192fe6)'function'==typeof _0x192fe6[_0x4510ad]&&'function'==typeof _0x34fa4b[_0x4510ad]&&_0xa2f62['test'](_0x192fe6[_0x4510ad])?(_0x5642ad[_0x4510ad]=_0x34fa4b[_0x4510ad],_0x34fa4b[_0x4510ad]=function(_0x304a68,_0x180a74){
return function(){
var _0x4568a5=this['parent'];
this['parent']=_0x5642ad[_0x304a68];
var _0x368454=_0x180a74['apply'](this,arguments);
this['parent']=_0x4568a5;
return _0x368454;

};

}(_0x4510ad,_0x192fe6[_0x4510ad])):_0x34fa4b[_0x4510ad]=_0x192fe6[_0x4510ad];

};
_0x15b182['ig']['Class']['extend']=function(_0x222ffd){
function _0x44c02a(){
if(!_0xcb574d){
if(this['staticInstantiate']){
var _0x1070da=this['staticInstantiate']['apply'](this,arguments);
if(_0x1070da)return _0x1070da;

}for(var _0x41885d in this)'object'==typeof this[_0x41885d]&&(this[_0x41885d]=ig['copy'](this[_0x41885d]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x43a3ae=this['prototype'];
_0xcb574d=!0x0;
var _0x4f4954=new this();
_0xcb574d=!0x1;
for(var _0x44d50e in _0x222ffd)_0x4f4954[_0x44d50e]='function'==typeof _0x222ffd[_0x44d50e]&&'function'==typeof _0x43a3ae[_0x44d50e]&&_0xa2f62['test'](_0x222ffd[_0x44d50e])?function(_0x1453bb,_0x5c731e){
return function(){
var _0xa79bfa=this['parent'];
this['parent']=_0x43a3ae[_0x1453bb];
var _0x33c762=_0x5c731e['apply'](this,arguments);
this['parent']=_0xa79bfa;
return _0x33c762;

};

}(_0x44d50e,_0x222ffd[_0x44d50e]):_0x222ffd[_0x44d50e];
_0x44c02a['prototype']=_0x4f4954;
_0x44c02a['prototype']['constructor']=_0x44c02a;
_0x44c02a['extend']=_0x15b182['ig']['Class']['extend'];
_0x44c02a['inject']=_0x2455c6;
_0x44c02a['classId']=_0x4f4954['classId']=++_0x424b2f;
return _0x44c02a;

};
_0x15b182['ImpactMixin']&&ig['merge'](ig,_0x15b182['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x4c17d0){
return ig['Image']['cache'][_0x4c17d0]||null;

},'init':function(_0x11a2d4){
this['path']=_0x11a2d4;
this['load']();

},'load':function(_0xaf85d1){
this['loaded']?_0xaf85d1&&_0xaf85d1(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0xaf85d1||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x46306f){
var _0x3dcf8a=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x9823b0=this['width']*_0x46306f,_0x12c001=this['height']*_0x46306f,_0x562aa=ig['$new']('canvas');
_0x562aa['width']=_0x9823b0;
_0x562aa['height']=_0x12c001;
for(var _0xb650d5=_0x562aa['getContext']('2d'),_0x5ecccd=_0xb650d5['getImageData'](0x0,0x0,_0x9823b0,_0x12c001),_0x5d821c=0x0;
_0x5d821c<_0x12c001;
_0x5d821c++)for(var _0x1429a7=0x0;
_0x1429a7<_0x9823b0;
_0x1429a7++){
var _0x4d4920=0x4*(Math['floor'](_0x5d821c/_0x46306f)*this['width']+Math['floor'](_0x1429a7/_0x46306f)),_0x4c05eb=0x4*(_0x5d821c*_0x9823b0+_0x1429a7);
_0x5ecccd['data'][_0x4c05eb]=_0x3dcf8a['data'][_0x4d4920];
_0x5ecccd['data'][_0x4c05eb+0x1]=_0x3dcf8a['data'][_0x4d4920+0x1];
_0x5ecccd['data'][_0x4c05eb+0x2]=_0x3dcf8a['data'][_0x4d4920+0x2];
_0x5ecccd['data'][_0x4c05eb+0x3]=_0x3dcf8a['data'][_0x4d4920+0x3];

}_0xb650d5['putImageData'](_0x5ecccd,0x0,0x0);
this['data']=_0x562aa;

},'draw':function(_0x58dc18,_0x1cb27d,_0x11ba55,_0x4fd0f9,_0x50fd03,_0x4ddf70){
if(this['loaded']){
var _0x37d274=ig['system']['scale'];
_0x50fd03=(_0x50fd03?_0x50fd03:this['width'])*_0x37d274;
_0x4ddf70=(_0x4ddf70?_0x4ddf70:this['height'])*_0x37d274;
ig['system']['context']['drawImage'](this['data'],_0x11ba55?_0x11ba55*_0x37d274:0x0,_0x4fd0f9?_0x4fd0f9*_0x37d274:0x0,_0x50fd03,_0x4ddf70,ig['system']['getDrawPos'](_0x58dc18),ig['system']['getDrawPos'](_0x1cb27d),_0x50fd03,_0x4ddf70);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0xdb77ba,_0x393f0e,_0x33a56a,_0x298ece,_0xd14904,_0x4e3a5b,_0x1df523){
_0xd14904=_0xd14904?_0xd14904:_0x298ece;
if(this['loaded']&&!(_0x298ece>this['width']||_0xd14904>this['height'])){
var _0x3f930a=ig['system']['scale'],_0x15d108=Math['floor'](_0x298ece*_0x3f930a),_0xecec7e=Math['floor'](_0xd14904*_0x3f930a),_0x3057e3=_0x4e3a5b?-0x1:0x1,_0x249378=_0x1df523?-0x1:0x1;
if(_0x4e3a5b||_0x1df523)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x3057e3,_0x249378);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x33a56a*_0x298ece)%this['width']*_0x3f930a,Math['floor'](_0x33a56a*_0x298ece/this['width'])*_0xd14904*_0x3f930a,_0x15d108,_0xecec7e,ig['system']['getDrawPos'](_0xdb77ba)*_0x3057e3-(_0x4e3a5b?_0x15d108:0x0),ig['system']['getDrawPos'](_0x393f0e)*_0x249378-(_0x1df523?_0xecec7e:0x0),_0x15d108,_0xecec7e);
(_0x4e3a5b||_0x1df523)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x72fc9 in ig['Image']['cache'])ig['Image']['cache'][_0x72fc9]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x2dba4b){
this['_loadMetrics'](this['data']);
this['parent'](_0x2dba4b);

},'widthForString':function(_0x34726f){
if(-0x1!==_0x34726f['indexOf']('\x0a')){
_0x34726f=_0x34726f['split']('\x0a');
for(var _0xd3a039=0x0,_0x4f895f=0x0;
_0x4f895f<_0x34726f['length'];
_0x4f895f++)_0xd3a039=Math['max'](_0xd3a039,this['_widthForLine'](_0x34726f[_0x4f895f]));
return _0xd3a039;

}return this['_widthForLine'](_0x34726f);

},'_widthForLine':function(_0x3c1ccb){
for(var _0x5ab097=0x0,_0x5afbcc=0x0;
_0x5afbcc<_0x3c1ccb['length'];
_0x5afbcc++)_0x5ab097+=this['widthMap'][_0x3c1ccb['charCodeAt'](_0x5afbcc)-this['firstChar']]+this['letterSpacing'];
return _0x5ab097;

},'heightForString':function(_0x3f9eb9){
return _0x3f9eb9['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x2b2919,_0x44833e,_0x524f37,_0x311f3e){
'string'!=typeof _0x2b2919&&(_0x2b2919=_0x2b2919['toString']());
if(-0x1!==_0x2b2919['indexOf']('\x0a')){
_0x2b2919=_0x2b2919['split']('\x0a');
for(var _0x7bf90=this['height']+this['lineSpacing'],_0x2d315d=0x0;
_0x2d315d<_0x2b2919['length'];
_0x2d315d++)this['draw'](_0x2b2919[_0x2d315d],_0x44833e,_0x524f37+_0x2d315d*_0x7bf90,_0x311f3e);

}else{
if(_0x311f3e==ig['Font']['ALIGN']['RIGHT']||_0x311f3e==ig['Font']['ALIGN']['CENTER'])_0x2d315d=this['_widthForLine'](_0x2b2919),_0x44833e-=_0x311f3e==ig['Font']['ALIGN']['CENTER']?_0x2d315d/0x2:_0x2d315d;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x2d315d=0x0;
_0x2d315d<_0x2b2919['length'];
_0x2d315d++)_0x311f3e=_0x2b2919['charCodeAt'](_0x2d315d),_0x44833e+=this['_drawChar'](_0x311f3e-this['firstChar'],_0x44833e,_0x524f37);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x2b2919['length'];

}
},'_drawChar':function(_0x2f8c4c,_0x3027ea,_0x2c68e7){
if(!this['loaded']||0x0>_0x2f8c4c||_0x2f8c4c>=this['indices']['length'])return 0x0;
var _0x1c4eb6=ig['system']['scale'],_0x45b9fc=this['widthMap'][_0x2f8c4c]*_0x1c4eb6,_0x115d66=(this['height']-0x2)*_0x1c4eb6;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x2f8c4c]*_0x1c4eb6,0x0,_0x45b9fc,_0x115d66,ig['system']['getDrawPos'](_0x3027ea),ig['system']['getDrawPos'](_0x2c68e7),_0x45b9fc,_0x115d66);
return this['widthMap'][_0x2f8c4c]+this['letterSpacing'];

},'_loadMetrics':function(_0x29ec25){
this['height']=_0x29ec25['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x519b23=ig['getImagePixels'](_0x29ec25,0x0,_0x29ec25['height']-0x1,_0x29ec25['width'],0x1),_0x427107=0x0,_0x124740=0x0,_0x5ed1da=0x0;
_0x5ed1da<_0x29ec25['width'];
_0x5ed1da++){
var _0x39b639=0x4*_0x5ed1da+0x3;
0x7f<_0x519b23['data'][_0x39b639]?_0x124740++:0x80>_0x519b23['data'][_0x39b639]&&_0x124740&&(this['widthMap']['push'](_0x124740),this['indices']['push'](_0x5ed1da-_0x124740),_0x427107++,_0x124740=0x0);

}this['widthMap']['push'](_0x124740);
this['indices']['push'](_0x5ed1da-_0x124740);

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
for(var _0x5beac5=new Audio(),_0x27475b=0x0;
_0x27475b<ig['Sound']['use']['length'];
_0x27475b++){
var _0x16ae73=ig['Sound']['use'][_0x27475b];
if(_0x5beac5['canPlayType'](_0x16ae73['mime'])){
this['format']=_0x16ae73;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x401463,_0x8b374e,_0x2a756a){
var _0x254919=ig['prefix']+_0x401463['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x401463]){
if(_0x8b374e&&this['clips'][_0x401463]['length']<ig['Sound']['channels'])for(_0x8b374e=this['clips'][_0x401463]['length'];
_0x8b374e<ig['Sound']['channels'];
_0x8b374e++){
var _0x18f6dd=new Audio(_0x254919);
_0x18f6dd['load']();
this['clips'][_0x401463]['push'](_0x18f6dd);

}return this['clips'][_0x401463][0x0];

}var _0x36f50d=new Audio(_0x254919);
_0x2a756a&&(_0x36f50d['addEventListener']('canplaythrough',function _0x322d77(_0x1bc982){
_0x36f50d['removeEventListener']('canplaythrough',_0x322d77,!0x1);
_0x2a756a(_0x401463,!0x0,_0x1bc982);

},!0x1),_0x36f50d['addEventListener']('error',function(_0x23842d){
_0x2a756a(_0x401463,!0x1,_0x23842d);

},!0x1));
_0x36f50d['preload']='auto';
_0x36f50d['load']();
this['clips'][_0x401463]=[_0x36f50d];
if(_0x8b374e)for(_0x8b374e=0x1;
_0x8b374e<ig['Sound']['channels'];
_0x8b374e++)_0x18f6dd=new Audio(_0x254919),_0x18f6dd['load'](),this['clips'][_0x401463]['push'](_0x18f6dd);
return _0x36f50d;

},'get':function(_0x1af7a0){
_0x1af7a0=this['clips'][_0x1af7a0];
for(var _0x8c7968=0x0,_0x5f56c1;
_0x5f56c1=_0x1af7a0[_0x8c7968++];
)if(_0x5f56c1['paused']||_0x5f56c1['ended'])return _0x5f56c1['ended']&&(_0x5f56c1['currentTime']=0x0),_0x5f56c1;
_0x1af7a0[0x0]['pause']();
_0x1af7a0[0x0]['currentTime']=0x0;
return _0x1af7a0[0x0];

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

},'add':function(_0x2745a5,_0x2cab57){
if(ig['Sound']['enabled']){
var _0x475540=ig['soundManager']['load'](_0x2745a5 instanceof ig['Sound']?_0x2745a5['path']:_0x2745a5,!0x1);
_0x475540['loop']=this['_loop'];
_0x475540['volume']=this['_volume'];
_0x475540['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x475540);
_0x2cab57&&(this['namedTracks'][_0x2cab57]=_0x475540);
this['currentTrack']||(this['currentTrack']=_0x475540);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x26328f){
if(_0x26328f&&this['namedTracks'][_0x26328f])_0x26328f=this['namedTracks'][_0x26328f],_0x26328f!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x26328f);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x7033b5){
this['_loop']=_0x7033b5;
for(var _0x2fdb23 in this['tracks'])this['tracks'][_0x2fdb23]['loop']=_0x7033b5;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x463852){
this['_volume']=_0x463852['limit'](0x0,0x1);
for(var _0x4fdda8 in this['tracks'])this['tracks'][_0x4fdda8]['volume']=this['_volume'];

},'fadeOut':function(_0xd9c063){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0xd9c063),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x59d19c=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x59d19c?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x59d19c;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x3b637c,_0x1ad60f){
this['path']=_0x3b637c;
this['multiChannel']=!0x1!==_0x1ad60f;
this['load']();

},'load':function(_0x4240ad){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x4240ad):ig['addResource'](this):_0x4240ad&&_0x4240ad(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x1ddfa2,_0x2310ff){
this['gameClass']=_0x1ddfa2;
this['resources']=_0x2310ff;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0xda3508=0x0;
_0xda3508<this['resources']['length'];
_0xda3508++)this['_unloaded']['push'](this['resources'][_0xda3508]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x3f5702=0x0;
_0x3f5702<this['resources']['length'];
_0x3f5702++)this['loadResource'](this['resources'][_0x3f5702]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x88a3e7){
_0x88a3e7['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x1d53ab,_0x4b1bcc){
if(_0x4b1bcc)this['_unloaded']['erase'](_0x1d53ab);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x1d53ab;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x4b82f9){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x4b82f9||0x0;

},'set':function(_0x315b90){
this['target']=_0x315b90||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x1d683d=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x1d683d;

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
var _0x3701ac=Date['now']();
ig['Timer']['time']+=Math['min']((_0x3701ac-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x3701ac;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x57839c,_0x533836,_0x389d69,_0x27a058,_0x442454){
this['fps']=_0x533836;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x57839c);
this['resize'](_0x389d69,_0x27a058,_0x442454);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x5b8062,_0x3b08a6,_0x33659e){
this['width']=_0x5b8062;
this['height']=_0x3b08a6;
this['scale']=_0x33659e||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x5ec597){
this['running']?this['newGameClass']=_0x5ec597:this['setGameNow'](_0x5ec597);

},'setGameNow':function(_0xe8f53a){
ig['game']=new _0xe8f53a();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x5abb22){
if('function'==typeof _0x5abb22['run'])this['delegate']=_0x5abb22,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this));
this['running']=!0x0;

},'clear':function(_0x5038d7){
this['context']['fillStyle']=_0x5038d7;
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
'AUTHENTIC':function(_0x3c8c6e){
return Math['round'](_0x3c8c6e)*this['scale'];

},'SMOOTH':function(_0x46443a){
return Math['round'](_0x46443a*this['scale']);

},'SUBPIXEL':function(_0x2b804c){
return _0x2b804c*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x307986,_0x1c0a2a){
ig['setVendorAttribute'](_0x1c0a2a,'imageSmoothingEnabled',!0x1);
_0x307986['style']['imageRendering']='-moz-crisp-edges';
_0x307986['style']['imageRendering']='-o-crisp-edges';
_0x307986['style']['imageRendering']='-webkit-optimize-contrast';
_0x307986['style']['imageRendering']='crisp-edges';
_0x307986['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x4a833f,_0x3c3a24){
ig['setVendorAttribute'](_0x3c3a24,'imageSmoothingEnabled',!0x0);
_0x4a833f['style']['imageRendering']='';
_0x4a833f['style']['msInterpolationMode']='';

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
var _0x164cfd=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x164cfd,!0x1);
ig['system']['canvas']['addEventListener']('mousewheel',_0x164cfd,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x164cfd,!0x1);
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

},'mousewheel':function(_0x25b1ae){
var _0x165d11=this['bindings'][0x0<(_0x25b1ae['wheelDelta']?_0x25b1ae['wheelDelta']:-0x1*_0x25b1ae['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x165d11&&(this['actions'][_0x165d11]=!0x0,this['presses'][_0x165d11]=!0x0,this['delayedKeyup'][_0x165d11]=!0x0,_0x25b1ae['stopPropagation'](),_0x25b1ae['preventDefault']());

},'mousemove':function(_0x5c45a8){
var _0x3498ec=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3498ec=ig['system']['scale']*(_0x3498ec/ ig['system']['realWidth']),_0x2746fb={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2746fb=ig['system']['canvas']['getBoundingClientRect']());
_0x5c45a8=_0x5c45a8['touches']?_0x5c45a8['touches'][0x0]:_0x5c45a8;
this['mouse']['x']=(_0x5c45a8['clientX']-_0x2746fb['left'])/_0x3498ec;
this['mouse']['y']=(_0x5c45a8['clientY']-_0x2746fb['top'])/_0x3498ec;

},'contextmenu':function(_0x1cb725){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x1cb725['stopPropagation'](),_0x1cb725['preventDefault']());

},'keydown':function(_0x4c3cb1){
var _0x59421c=_0x4c3cb1['target']['tagName'];
if(!('INPUT'==_0x59421c||'TEXTAREA'==_0x59421c))if(_0x59421c='keydown'==_0x4c3cb1['type']?_0x4c3cb1['keyCode']:0x2==_0x4c3cb1['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x4c3cb1['type']||'mousedown'==_0x4c3cb1['type'])&&this['mousemove'](_0x4c3cb1),_0x59421c=this['bindings'][_0x59421c])this['actions'][_0x59421c]=!0x0,this['locks'][_0x59421c]||(this['presses'][_0x59421c]=!0x0,this['locks'][_0x59421c]=!0x0),_0x4c3cb1['stopPropagation'](),_0x4c3cb1['preventDefault']();

},'keyup':function(_0x191bd6){
var _0x57ca5f=_0x191bd6['target']['tagName'];
if(!('INPUT'==_0x57ca5f||'TEXTAREA'==_0x57ca5f))if(_0x57ca5f=this['bindings']['keyup'==_0x191bd6['type']?_0x191bd6['keyCode']:0x2==_0x191bd6['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x57ca5f]=!0x0,_0x191bd6['stopPropagation'](),_0x191bd6['preventDefault']();

},'devicemotion':function(_0x19f5b5){
this['accel']=_0x19f5b5['accelerationIncludingGravity'];

},'bind':function(_0x1d6451,_0x366be1){
0x0>_0x1d6451?this['initMouse']():0x0<_0x1d6451&&this['initKeyboard']();
this['bindings'][_0x1d6451]=_0x366be1;

},'bindTouch':function(_0x4602c1,_0x8b8bc0){
var _0x45a744=ig['$'](_0x4602c1),_0x332a20=this;
_0x45a744['addEventListener']('touchstart',function(_0x556ae1){
_0x332a20['touchStart'](_0x556ae1,_0x8b8bc0);

},!0x1);
_0x45a744['addEventListener']('touchend',function(_0x4841b6){
_0x332a20['touchEnd'](_0x4841b6,_0x8b8bc0);

},!0x1);
_0x45a744['addEventListener']('MSPointerDown',function(_0x25f763){
_0x332a20['touchStart'](_0x25f763,_0x8b8bc0);

},!0x1);
_0x45a744['addEventListener']('MSPointerUp',function(_0x56ea97){
_0x332a20['touchEnd'](_0x56ea97,_0x8b8bc0);

},!0x1);

},'unbind':function(_0x3edb54){
this['delayedKeyup'][this['bindings'][_0x3edb54]]=!0x0;
this['bindings'][_0x3edb54]=null;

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

},'state':function(_0xe55a2e){
return this['actions'][_0xe55a2e];

},'pressed':function(_0x40faf3){
return this['presses'][_0x40faf3];

},'released':function(_0x2340c7){
return!!this['delayedKeyup'][_0x2340c7];

},'clearPressed':function(){
for(var _0x1491e1 in this['delayedKeyup'])this['actions'][_0x1491e1]=!0x1,this['locks'][_0x1491e1]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0xba596b,_0x1ff2c3){
this['actions'][_0x1ff2c3]=!0x0;
this['presses'][_0x1ff2c3]=!0x0;
_0xba596b['stopPropagation']();
_0xba596b['preventDefault']();
return!0x1;

},'touchEnd':function(_0x5bcb9e,_0x3bb6e8){
this['delayedKeyup'][_0x3bb6e8]=!0x0;
_0x5bcb9e['stopPropagation']();
_0x5bcb9e['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x5a0f66,_0x50d64e,_0x481a22,_0xf85c00,_0x3eb1f7,_0x20f8de,_0x8f1b9e){
ig['system']=new ig['System'](_0x5a0f66,_0x481a22,_0xf85c00,_0x3eb1f7,_0x20f8de||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['loader']=new(_0x8f1b9e||ig['Loader'])(_0x50d64e,ig['resources']);
ig['loader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x3910bb,_0x2c8735,_0x37f38f){
this['width']=_0x2c8735;
this['height']=_0x37f38f;
this['image']=new ig['Image'](_0x3910bb);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x3e3022,_0x3e783a,_0x4ac1bd,_0x4f7d1b){
this['sheet']=_0x3e3022;
this['pivot']={
'x':_0x3e3022['width']/0x2,'y':_0x3e3022['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x3e783a;
this['sequence']=_0x4ac1bd;
this['stop']=!!_0x4f7d1b;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x3de808){
this['timer']['set'](this['frameTime']*-_0x3de808-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x353619=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x353619/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x353619%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x2f43a1,_0x342d54){
var _0x1f9886=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x2f43a1>ig['system']['width']||_0x342d54>ig['system']['height']||(0x0>_0x2f43a1+_0x1f9886||0x0>_0x342d54+_0x1f9886)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x2f43a1,_0x342d54,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x2f43a1+this['pivot']['x']),ig['system']['getDrawPos'](_0x342d54+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x1753f9,_0x421ee2,_0x458ff5){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x1753f9;
this['pos']['y']=this['last']['y']=_0x421ee2;
ig['merge'](this,_0x458ff5);

},'reset':function(_0x4bd4ef,_0x2cfc42,_0x44f7d3){
var _0x40570f=this['constructor']['prototype'];
this['pos']['x']=_0x4bd4ef;
this['pos']['y']=_0x2cfc42;
this['last']['x']=_0x4bd4ef;
this['last']['y']=_0x2cfc42;
this['vel']['x']=_0x40570f['vel']['x'];
this['vel']['y']=_0x40570f['vel']['y'];
this['accel']['x']=_0x40570f['accel']['x'];
this['accel']['y']=_0x40570f['accel']['y'];
this['health']=_0x40570f['health'];
this['_killed']=_0x40570f['_killed'];
this['standing']=_0x40570f['standing'];
this['type']=_0x40570f['type'];
this['checkAgainst']=_0x40570f['checkAgainst'];
this['collides']=_0x40570f['collides'];
ig['merge'](this,_0x44f7d3);

},'addAnim':function(_0x40ad19,_0x257727,_0x47bcdf,_0x1d053f){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x40ad19+'\x20to.';
_0x257727=new ig['Animation'](this['animSheet'],_0x257727,_0x47bcdf,_0x1d053f);
this['anims'][_0x40ad19]=_0x257727;
this['currentAnim']||(this['currentAnim']=_0x257727);
return _0x257727;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x2769f9=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x2769f9);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x3b9895,_0x3a4d46,_0x1354f7,_0x3da035){
return _0x3a4d46?(_0x3b9895+_0x3a4d46*ig['system']['tick'])['limit'](-_0x3da035,_0x3da035):_0x1354f7?(_0x3a4d46=_0x1354f7*ig['system']['tick'],0x0<_0x3b9895-_0x3a4d46?_0x3b9895-_0x3a4d46:0x0>_0x3b9895+_0x3a4d46?_0x3b9895+_0x3a4d46:0x0):_0x3b9895['limit'](-_0x3da035,_0x3da035);

},'handleMovementTrace':function(_0x5c501c){
this['standing']=!0x1;
_0x5c501c['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x5c501c['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5c501c['collision']['slope']){
var _0x23d140=_0x5c501c['collision']['slope'];
if(0x0<this['bounciness']){
var _0x2a7119=this['vel']['x']*_0x23d140['nx']+this['vel']['y']*_0x23d140['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x23d140['nx']*_0x2a7119)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x23d140['ny']*_0x2a7119)*this['bounciness'];

}else _0x2a7119=(this['vel']['x']*_0x23d140['x']+this['vel']['y']*_0x23d140['y'])/(_0x23d140['x']*_0x23d140['x']+_0x23d140['y']*_0x23d140['y']),this['vel']['x']=_0x23d140['x']*_0x2a7119,this['vel']['y']=_0x23d140['y']*_0x2a7119,_0x23d140=Math['atan2'](_0x23d140['x'],_0x23d140['y']),_0x23d140>this['slopeStanding']['min']&&_0x23d140<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x5c501c['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x3e18fc){
this['health']-=_0x3e18fc;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x535a11){
return!(this['pos']['x']>=_0x535a11['pos']['x']+_0x535a11['size']['x']||this['pos']['x']+this['size']['x']<=_0x535a11['pos']['x']||this['pos']['y']>=_0x535a11['pos']['y']+_0x535a11['size']['y']||this['pos']['y']+this['size']['y']<=_0x535a11['pos']['y']);

},'distanceTo':function(_0x4bbcb3){
var _0x543600=this['pos']['x']+this['size']['x']/0x2-(_0x4bbcb3['pos']['x']+_0x4bbcb3['size']['x']/0x2);
_0x4bbcb3=this['pos']['y']+this['size']['y']/0x2-(_0x4bbcb3['pos']['y']+_0x4bbcb3['size']['y']/0x2);
return Math['sqrt'](_0x543600*_0x543600+_0x4bbcb3*_0x4bbcb3);

},'angleTo':function(_0x4391c7){
return Math['atan2'](_0x4391c7['pos']['y']+_0x4391c7['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x4391c7['pos']['x']+_0x4391c7['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x515291,_0x2ac127){
_0x515291['checkAgainst']&_0x2ac127['type']&&_0x515291['check'](_0x2ac127);
_0x2ac127['checkAgainst']&_0x515291['type']&&_0x2ac127['check'](_0x515291);
_0x515291['collides']&&_0x2ac127['collides']&&_0x515291['collides']+_0x2ac127['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x515291,_0x2ac127);

};
ig['Entity']['solveCollision']=function(_0xf986db,_0x171642){
var _0xc9aef=null;
if(_0xf986db['collides']==ig['Entity']['COLLIDES']['LITE']||_0x171642['collides']==ig['Entity']['COLLIDES']['FIXED'])_0xc9aef=_0xf986db;
else if(_0x171642['collides']==ig['Entity']['COLLIDES']['LITE']||_0xf986db['collides']==ig['Entity']['COLLIDES']['FIXED'])_0xc9aef=_0x171642;
_0xf986db['last']['x']+_0xf986db['size']['x']>_0x171642['last']['x']&&_0xf986db['last']['x']<_0x171642['last']['x']+_0x171642['size']['x']?(_0xf986db['last']['y']<_0x171642['last']['y']?ig['Entity']['seperateOnYAxis'](_0xf986db,_0x171642,_0xc9aef):ig['Entity']['seperateOnYAxis'](_0x171642,_0xf986db,_0xc9aef),_0xf986db['collideWith'](_0x171642,'y'),_0x171642['collideWith'](_0xf986db,'y')):_0xf986db['last']['y']+_0xf986db['size']['y']>_0x171642['last']['y']&&_0xf986db['last']['y']<_0x171642['last']['y']+_0x171642['size']['y']&&(_0xf986db['last']['x']<_0x171642['last']['x']?ig['Entity']['seperateOnXAxis'](_0xf986db,_0x171642,_0xc9aef):ig['Entity']['seperateOnXAxis'](_0x171642,_0xf986db,_0xc9aef),_0xf986db['collideWith'](_0x171642,'x'),_0x171642['collideWith'](_0xf986db,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0xf18087,_0x3cc68d,_0x139747){
var _0x5e0a39=_0xf18087['pos']['x']+_0xf18087['size']['x']-_0x3cc68d['pos']['x'];
_0x139747?(_0x139747['vel']['x']=-_0x139747['vel']['x']*_0x139747['bounciness']+(_0xf18087===_0x139747?_0x3cc68d:_0xf18087)['vel']['x'],_0x3cc68d=ig['game']['collisionMap']['trace'](_0x139747['pos']['x'],_0x139747['pos']['y'],_0x139747==_0xf18087?-_0x5e0a39:_0x5e0a39,0x0,_0x139747['size']['x'],_0x139747['size']['y']),_0x139747['pos']['x']=_0x3cc68d['pos']['x']):(_0x139747=(_0xf18087['vel']['x']-_0x3cc68d['vel']['x'])/0x2,_0xf18087['vel']['x']=-_0x139747,_0x3cc68d['vel']['x']=_0x139747,_0x139747=ig['game']['collisionMap']['trace'](_0xf18087['pos']['x'],_0xf18087['pos']['y'],-_0x5e0a39/0x2,0x0,_0xf18087['size']['x'],_0xf18087['size']['y']),_0xf18087['pos']['x']=Math['floor'](_0x139747['pos']['x']),_0xf18087=ig['game']['collisionMap']['trace'](_0x3cc68d['pos']['x'],_0x3cc68d['pos']['y'],_0x5e0a39/0x2,0x0,_0x3cc68d['size']['x'],_0x3cc68d['size']['y']),_0x3cc68d['pos']['x']=Math['ceil'](_0xf18087['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x9c1784,_0x34bfe3,_0x1cade9){
var _0x472cb7=_0x9c1784['pos']['y']+_0x9c1784['size']['y']-_0x34bfe3['pos']['y'];
if(_0x1cade9){
_0x34bfe3=_0x9c1784===_0x1cade9?_0x34bfe3:_0x9c1784;
_0x1cade9['vel']['y']=-_0x1cade9['vel']['y']*_0x1cade9['bounciness']+_0x34bfe3['vel']['y'];
var _0x4e65f8=0x0;
_0x1cade9==_0x9c1784&&Math['abs'](_0x1cade9['vel']['y']-_0x34bfe3['vel']['y'])<_0x1cade9['minBounceVelocity']&&(_0x1cade9['standing']=!0x0,_0x4e65f8=_0x34bfe3['vel']['x']*ig['system']['tick']);
_0x9c1784=ig['game']['collisionMap']['trace'](_0x1cade9['pos']['x'],_0x1cade9['pos']['y'],_0x4e65f8,_0x1cade9==_0x9c1784?-_0x472cb7:_0x472cb7,_0x1cade9['size']['x'],_0x1cade9['size']['y']);
_0x1cade9['pos']['y']=_0x9c1784['pos']['y'];
_0x1cade9['pos']['x']=_0x9c1784['pos']['x'];

}else ig['game']['gravity']&&(_0x34bfe3['standing']||0x0<_0x9c1784['vel']['y'])?(_0x1cade9=ig['game']['collisionMap']['trace'](_0x9c1784['pos']['x'],_0x9c1784['pos']['y'],0x0,-(_0x9c1784['pos']['y']+_0x9c1784['size']['y']-_0x34bfe3['pos']['y']),_0x9c1784['size']['x'],_0x9c1784['size']['y']),_0x9c1784['pos']['y']=_0x1cade9['pos']['y'],0x0<_0x9c1784['bounciness']&&_0x9c1784['vel']['y']>_0x9c1784['minBounceVelocity']?_0x9c1784['vel']['y']*=-_0x9c1784['bounciness']:(_0x9c1784['standing']=!0x0,_0x9c1784['vel']['y']=0x0)):(_0x1cade9=(_0x9c1784['vel']['y']-_0x34bfe3['vel']['y'])/0x2,_0x9c1784['vel']['y']=-_0x1cade9,_0x34bfe3['vel']['y']=_0x1cade9,_0x4e65f8=_0x34bfe3['vel']['x']*ig['system']['tick'],_0x1cade9=ig['game']['collisionMap']['trace'](_0x9c1784['pos']['x'],_0x9c1784['pos']['y'],_0x4e65f8,-_0x472cb7/0x2,_0x9c1784['size']['x'],_0x9c1784['size']['y']),_0x9c1784['pos']['y']=_0x1cade9['pos']['y'],_0x9c1784=ig['game']['collisionMap']['trace'](_0x34bfe3['pos']['x'],_0x34bfe3['pos']['y'],0x0,_0x472cb7/0x2,_0x34bfe3['size']['x'],_0x34bfe3['size']['y']),_0x34bfe3['pos']['y']=_0x9c1784['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x533448,_0xb2336e){
this['tilesize']=_0x533448;
this['data']=_0xb2336e;
this['height']=_0xb2336e['length'];
this['width']=_0xb2336e[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x12b2cc,_0x399945){
var _0x3cf2a7=Math['floor'](_0x12b2cc/this['tilesize']),_0x55cb69=Math['floor'](_0x399945/this['tilesize']);
return 0x0<=_0x3cf2a7&&_0x3cf2a7<this['width']&&0x0<=_0x55cb69&&_0x55cb69<this['height']?this['data'][_0x55cb69][_0x3cf2a7]:0x0;

},'setTile':function(_0x14f34e,_0x50a50e,_0xa02814){
_0x14f34e=Math['floor'](_0x14f34e/this['tilesize']);
_0x50a50e=Math['floor'](_0x50a50e/this['tilesize']);
0x0<=_0x14f34e&&_0x14f34e<this['width']&&0x0<=_0x50a50e&&_0x50a50e<this['height']&&(this['data'][_0x50a50e][_0x14f34e]=_0xa02814);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x18f5ae,_0x351989,_0x201f5d){
this['parent'](_0x18f5ae,_0x351989);
this['tiledef']=_0x201f5d||ig['CollisionMap']['defaultTileDef'];
for(var _0x30d990 in this['tiledef'])_0x30d990|0x0>this['lastSlope']&&(this['lastSlope']=_0x30d990|0x0);

},'trace':function(_0x35ad60,_0x52f18f,_0x15136b,_0x10c283,_0x36f7d7,_0x29fec6){
var _0x59a7f9={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x35ad60,'y':_0x52f18f
},'tile':{
'x':0x0,'y':0x0
}
},_0x3a22d8=Math['ceil'](Math['max'](Math['abs'](_0x15136b),Math['abs'](_0x10c283))/this['tilesize']);
if(0x1<_0x3a22d8)for(var _0x1746ac=_0x15136b/_0x3a22d8,_0x5e6b9d=_0x10c283/_0x3a22d8,_0x4effbd=0x0;
_0x4effbd<_0x3a22d8&&(_0x1746ac||_0x5e6b9d)&&!(this['_traceStep'](_0x59a7f9,_0x35ad60,_0x52f18f,_0x1746ac,_0x5e6b9d,_0x36f7d7,_0x29fec6,_0x15136b,_0x10c283,_0x4effbd),_0x35ad60=_0x59a7f9['pos']['x'],_0x52f18f=_0x59a7f9['pos']['y'],_0x59a7f9['collision']['x']&&(_0x15136b=_0x1746ac=0x0),_0x59a7f9['collision']['y']&&(_0x10c283=_0x5e6b9d=0x0),_0x59a7f9['collision']['slope']);
_0x4effbd++);
else this['_traceStep'](_0x59a7f9,_0x35ad60,_0x52f18f,_0x15136b,_0x10c283,_0x36f7d7,_0x29fec6,_0x15136b,_0x10c283,0x0);
return _0x59a7f9;

},'_traceStep':function(_0x5522b5,_0x406a4f,_0x386daf,_0x2725c3,_0x23e58b,_0x301e6d,_0x39cf0d,_0x13c0cd,_0x17937e,_0x2aeba8){
_0x5522b5['pos']['x']+=_0x2725c3;
_0x5522b5['pos']['y']+=_0x23e58b;
var _0x3f00ab=0x0;
if(_0x2725c3){
var _0xa97897=0x0<_0x2725c3?_0x301e6d:0x0,_0x5e0f96=0x0>_0x2725c3?this['tilesize']:0x0,_0x3f00ab=Math['max'](Math['floor'](_0x386daf/this['tilesize']),0x0),_0x1c313c=Math['min'](Math['ceil']((_0x386daf+_0x39cf0d)/this['tilesize']),this['height']);
_0x2725c3=Math['floor']((_0x5522b5['pos']['x']+_0xa97897)/this['tilesize']);
var _0x347a9c=Math['floor']((_0x406a4f+_0xa97897)/this['tilesize']);
if(0x0<_0x2aeba8||_0x2725c3==_0x347a9c||0x0>_0x347a9c||_0x347a9c>=this['width'])_0x347a9c=-0x1;
if(0x0<=_0x2725c3&&_0x2725c3<this['width'])for(var _0x42c13f=_0x3f00ab;
_0x42c13f<_0x1c313c&&!(-0x1!=_0x347a9c&&(_0x3f00ab=this['data'][_0x42c13f][_0x347a9c],0x1<_0x3f00ab&&_0x3f00ab<=this['lastSlope']&&this['_checkTileDef'](_0x5522b5,_0x3f00ab,_0x406a4f,_0x386daf,_0x13c0cd,_0x17937e,_0x301e6d,_0x39cf0d,_0x347a9c,_0x42c13f)));
_0x42c13f++)if(_0x3f00ab=this['data'][_0x42c13f][_0x2725c3],0x1==_0x3f00ab||_0x3f00ab>this['lastSlope']||0x1<_0x3f00ab&&this['_checkTileDef'](_0x5522b5,_0x3f00ab,_0x406a4f,_0x386daf,_0x13c0cd,_0x17937e,_0x301e6d,_0x39cf0d,_0x2725c3,_0x42c13f)){
if(0x1<_0x3f00ab&&_0x3f00ab<=this['lastSlope']&&_0x5522b5['collision']['slope'])break;
_0x5522b5['collision']['x']=!0x0;
_0x5522b5['tile']['x']=_0x3f00ab;
_0x406a4f=_0x5522b5['pos']['x']=_0x2725c3*this['tilesize']-_0xa97897+_0x5e0f96;
_0x13c0cd=0x0;
break;

}
}if(_0x23e58b){
_0xa97897=0x0<_0x23e58b?_0x39cf0d:0x0;
_0x23e58b=0x0>_0x23e58b?this['tilesize']:0x0;
_0x3f00ab=Math['max'](Math['floor'](_0x5522b5['pos']['x']/this['tilesize']),0x0);
_0x5e0f96=Math['min'](Math['ceil']((_0x5522b5['pos']['x']+_0x301e6d)/this['tilesize']),this['width']);
_0x42c13f=Math['floor']((_0x5522b5['pos']['y']+_0xa97897)/this['tilesize']);
_0x1c313c=Math['floor']((_0x386daf+_0xa97897)/this['tilesize']);
if(0x0<_0x2aeba8||_0x42c13f==_0x1c313c||0x0>_0x1c313c||_0x1c313c>=this['height'])_0x1c313c=-0x1;
if(0x0<=_0x42c13f&&_0x42c13f<this['height'])for(_0x2725c3=_0x3f00ab;
_0x2725c3<_0x5e0f96&&!(-0x1!=_0x1c313c&&(_0x3f00ab=this['data'][_0x1c313c][_0x2725c3],0x1<_0x3f00ab&&_0x3f00ab<=this['lastSlope']&&this['_checkTileDef'](_0x5522b5,_0x3f00ab,_0x406a4f,_0x386daf,_0x13c0cd,_0x17937e,_0x301e6d,_0x39cf0d,_0x2725c3,_0x1c313c)));
_0x2725c3++)if(_0x3f00ab=this['data'][_0x42c13f][_0x2725c3],0x1==_0x3f00ab||_0x3f00ab>this['lastSlope']||0x1<_0x3f00ab&&this['_checkTileDef'](_0x5522b5,_0x3f00ab,_0x406a4f,_0x386daf,_0x13c0cd,_0x17937e,_0x301e6d,_0x39cf0d,_0x2725c3,_0x42c13f)){
if(0x1<_0x3f00ab&&_0x3f00ab<=this['lastSlope']&&_0x5522b5['collision']['slope'])break;
_0x5522b5['collision']['y']=!0x0;
_0x5522b5['tile']['y']=_0x3f00ab;
_0x5522b5['pos']['y']=_0x42c13f*this['tilesize']-_0xa97897+_0x23e58b;
break;

}
}
},'_checkTileDef':function(_0xa3fabb,_0x284f5d,_0x1310a7,_0x53b0d1,_0x7ead94,_0x1bb7c7,_0x337964,_0x640f78,_0x43f798,_0xac09e){
var _0x34c6b1=this['tiledef'][_0x284f5d];
if(!_0x34c6b1)return!0x1;
_0x284f5d=(_0x34c6b1[0x2]-_0x34c6b1[0x0])*this['tilesize'];
var _0x5134e6=(_0x34c6b1[0x3]-_0x34c6b1[0x1])*this['tilesize'],_0xf5aae4=_0x34c6b1[0x4];
_0x337964=_0x1310a7+_0x7ead94+(0x0>_0x5134e6?_0x337964:0x0)-(_0x43f798+_0x34c6b1[0x0])*this['tilesize'];
_0x640f78=_0x53b0d1+_0x1bb7c7+(0x0<_0x284f5d?_0x640f78:0x0)-(_0xac09e+_0x34c6b1[0x1])*this['tilesize'];
if(0x0<_0x284f5d*_0x640f78-_0x5134e6*_0x337964){
if(0x0>_0x7ead94*-_0x5134e6+_0x1bb7c7*_0x284f5d)return _0xf5aae4;
_0x43f798=Math['sqrt'](_0x284f5d*_0x284f5d+_0x5134e6*_0x5134e6);
_0xac09e=_0x5134e6/_0x43f798;
_0x43f798=-_0x284f5d/_0x43f798;
var _0x13a0b2=_0x337964*_0xac09e+_0x640f78*_0x43f798,_0x34c6b1=_0xac09e*_0x13a0b2,_0x13a0b2=_0x43f798*_0x13a0b2;
if(_0x34c6b1*_0x34c6b1+_0x13a0b2*_0x13a0b2>=_0x7ead94*_0x7ead94+_0x1bb7c7*_0x1bb7c7)return _0xf5aae4||0.5>_0x284f5d*(_0x640f78-_0x1bb7c7)-_0x5134e6*(_0x337964-_0x7ead94);
_0xa3fabb['pos']['x']=_0x1310a7+_0x7ead94-_0x34c6b1;
_0xa3fabb['pos']['y']=_0x53b0d1+_0x1bb7c7-_0x13a0b2;
_0xa3fabb['collision']['slope']={
'x':_0x284f5d,'y':_0x5134e6,'nx':_0xac09e,'ny':_0x43f798
};
return!0x0;

}return!0x1;

}
});
var _0x51bc44=0x1/0x3,_0x316475=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x316475,!0x0],6:[0x0,_0x316475,0x1,_0x51bc44,!0x0],7:[0x0,_0x51bc44,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x316475,0x1,0x1,0x0,!0x0],43:[_0x51bc44,0x1,_0x316475,0x0,!0x0],54:[0x0,0x1,_0x51bc44,0x0,!0x0],27:[0x0,0x0,0x1,_0x51bc44,!0x0],28:[0x0,_0x51bc44,0x1,_0x316475,!0x0],29:[0x0,_0x316475,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x51bc44,0x1,!0x0],44:[_0x51bc44,0x0,_0x316475,0x1,!0x0],55:[_0x316475,0x0,0x1,0x1,!0x0],16:[0x1,_0x51bc44,0x0,0x0,!0x0],17:[0x1,_0x316475,0x0,_0x51bc44,!0x0],18:[0x1,0x1,0x0,_0x316475,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x51bc44,0x1,0x0,0x0,!0x0],41:[_0x316475,0x1,_0x51bc44,0x0,!0x0],52:[0x1,0x1,_0x316475,0x0,!0x0],38:[0x1,_0x316475,0x0,0x1,!0x0],39:[0x1,_0x51bc44,0x0,_0x316475,!0x0],40:[0x1,0x0,0x0,_0x51bc44,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x316475,0x1,!0x0],42:[_0x316475,0x0,_0x51bc44,0x1,!0x0],53:[_0x51bc44,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x4b442f,_0x144ad8,_0x1c35fe,_0x4c5021){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4b442f+_0x1c35fe,'y':_0x144ad8+_0x4c5021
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

},'init':function(_0x3b7bd0,_0x55d9e7,_0x198386){
this['parent'](_0x3b7bd0,_0x55d9e7);
this['setTileset'](_0x198386);

},'setTileset':function(_0x2d3a06){
this['tilesetName']=_0x2d3a06 instanceof ig['Image']?_0x2d3a06['path']:_0x2d3a06;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x3d1b5b,_0x10e773){
this['scroll']['x']=_0x3d1b5b/this['distance'];
this['scroll']['y']=_0x10e773/this['distance'];

},'preRenderMapToChunks':function(){
var _0x42c8ed=this['width']*this['tilesize']*ig['system']['scale'],_0xc0ed11=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x42c8ed,_0xc0ed11),this['chunkSize']);
var _0xceeec0=Math['ceil'](_0x42c8ed/this['chunkSize']),_0xc7a251=Math['ceil'](_0xc0ed11/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x666844=0x0;
_0x666844<_0xc7a251;
_0x666844++){
this['preRenderedChunks'][_0x666844]=[];
for(var _0x481de5=0x0;
_0x481de5<_0xceeec0;
_0x481de5++)this['preRenderedChunks'][_0x666844][_0x481de5]=this['preRenderChunk'](_0x481de5,_0x666844,_0x481de5==_0xceeec0-0x1?_0x42c8ed-_0x481de5*this['chunkSize']:this['chunkSize'],_0x666844==_0xc7a251-0x1?_0xc0ed11-_0x666844*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x5dfe92,_0x498042,_0x42b741,_0x55eb38){
var _0x256b12=_0x42b741/this['tilesize']/ ig['system']['scale']+0x1,_0x268ad8=_0x55eb38/this['tilesize']/ ig['system']['scale']+0x1,_0x557eb8=_0x5dfe92*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x2293fa=_0x498042*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x5dfe92=Math['floor'](_0x5dfe92*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x498042=Math['floor'](_0x498042*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x34094f=ig['$new']('canvas');
_0x34094f['width']=_0x42b741;
_0x34094f['height']=_0x55eb38;
_0x34094f['retinaResolutionEnabled']=!0x1;
_0x55eb38=_0x34094f['getContext']('2d');
ig['System']['scaleMode'](_0x34094f,_0x55eb38);
_0x42b741=ig['system']['context'];
ig['system']['context']=_0x55eb38;
for(_0x55eb38=0x0;
_0x55eb38<_0x256b12;
_0x55eb38++)for(var _0x4bb536=0x0;
_0x4bb536<_0x268ad8;
_0x4bb536++)if(_0x55eb38+_0x5dfe92<this['width']&&_0x4bb536+_0x498042<this['height']){
var _0x3af657=this['data'][_0x4bb536+_0x498042][_0x55eb38+_0x5dfe92];
_0x3af657&&this['tiles']['drawTile'](_0x55eb38*this['tilesize']-_0x557eb8,_0x4bb536*this['tilesize']-_0x2293fa,_0x3af657-0x1,this['tilesize']);

}ig['system']['context']=_0x42b741;
return _0x34094f;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x420da1=ig['system']['getDrawPos'](this['scroll']['x']),_0x4f99d5=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x122763=this['width']*this['tilesize']*ig['system']['scale'],_0x420da1=(_0x420da1%_0x122763+_0x122763)%_0x122763,_0x122763=this['height']*this['tilesize']*ig['system']['scale'],_0x4f99d5=(_0x4f99d5%_0x122763+_0x122763)%_0x122763;
var _0x122763=Math['max'](Math['floor'](_0x420da1/this['chunkSize']),0x0),_0x5e74c6=Math['max'](Math['floor'](_0x4f99d5/this['chunkSize']),0x0),_0x389c7d=Math['ceil']((_0x420da1+ig['system']['realWidth'])/this['chunkSize']),_0x2ea8c1=Math['ceil']((_0x4f99d5+ig['system']['realHeight'])/this['chunkSize']),_0x33f128=this['preRenderedChunks'][0x0]['length'],_0x117fe5=this['preRenderedChunks']['length'];
this['repeat']||(_0x389c7d=Math['min'](_0x389c7d,_0x33f128),_0x2ea8c1=Math['min'](_0x2ea8c1,_0x117fe5));
for(var _0x30d559=0x0;
_0x5e74c6<_0x2ea8c1;
_0x5e74c6++){
for(var _0xf44693=0x0,_0x2fc9c8=_0x122763;
_0x2fc9c8<_0x389c7d;
_0x2fc9c8++){
var _0x3bd9f7=this['preRenderedChunks'][_0x5e74c6%_0x117fe5][_0x2fc9c8%_0x33f128],_0x3bf067=-_0x420da1+_0x2fc9c8*this['chunkSize']-_0xf44693,_0x48ff99=-_0x4f99d5+_0x5e74c6*this['chunkSize']-_0x30d559;
ig['system']['context']['drawImage'](_0x3bd9f7,_0x3bf067,_0x48ff99);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x3bf067,_0x48ff99,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x3bd9f7['width']<this['chunkSize']&&_0x3bf067+_0x3bd9f7['width']<ig['system']['realWidth']&&(_0xf44693+=this['chunkSize']-_0x3bd9f7['width'],_0x389c7d++);

}this['repeat']&&_0x3bd9f7['height']<this['chunkSize']&&_0x48ff99+_0x3bd9f7['height']<ig['system']['realHeight']&&(_0x30d559+=this['chunkSize']-_0x3bd9f7['height'],_0x2ea8c1++);

}
},'drawTiled':function(){
for(var _0x3c3f78=0x0,_0x542149=null,_0x29a244=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x33ff6b=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x172495=this['scroll']['x']%this['tilesize'],_0x432d57=this['scroll']['y']%this['tilesize'],_0x1ea6d6=-_0x172495-this['tilesize'],_0x172495=ig['system']['width']+this['tilesize']-_0x172495,_0x5c05c1=ig['system']['height']+this['tilesize']-_0x432d57,_0x9e06d7=-0x1,_0x432d57=-_0x432d57-this['tilesize'];
_0x432d57<_0x5c05c1;
_0x9e06d7++,_0x432d57+=this['tilesize']){
var _0x5dd3dc=_0x9e06d7+_0x33ff6b;
if(_0x5dd3dc>=this['height']||0x0>_0x5dd3dc){
if(!this['repeat'])continue;
_0x5dd3dc=(_0x5dd3dc%this['height']+this['height'])%this['height'];

}for(var _0x21cd1d=-0x1,_0x46c3b5=_0x1ea6d6;
_0x46c3b5<_0x172495;
_0x21cd1d++,_0x46c3b5+=this['tilesize']){
_0x3c3f78=_0x21cd1d+_0x29a244;
if(_0x3c3f78>=this['width']||0x0>_0x3c3f78){
if(!this['repeat'])continue;
_0x3c3f78=(_0x3c3f78%this['width']+this['width'])%this['width'];

}if(_0x3c3f78=this['data'][_0x5dd3dc][_0x3c3f78])(_0x542149=this['anims'][_0x3c3f78-0x1])?_0x542149['draw'](_0x46c3b5,_0x432d57):this['tiles']['drawTile'](_0x46c3b5,_0x432d57,_0x3c3f78-0x1,this['tilesize']);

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

},'loadLevel':function(_0x2fbda6){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x4f7dd2=0x0;
_0x4f7dd2<_0x2fbda6['entities']['length'];
_0x4f7dd2++){
var _0x1526a3=_0x2fbda6['entities'][_0x4f7dd2];
this['spawnEntity'](_0x1526a3['type'],_0x1526a3['x'],_0x1526a3['y'],_0x1526a3['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x4f7dd2=0x0;
_0x4f7dd2<_0x2fbda6['layer']['length'];
_0x4f7dd2++)if(_0x1526a3=_0x2fbda6['layer'][_0x4f7dd2],'collision'==_0x1526a3['name'])this['collisionMap']=new ig['CollisionMap'](_0x1526a3['tilesize'],_0x1526a3['data']);
else{
var _0x409e88=new ig['BackgroundMap'](_0x1526a3['tilesize'],_0x1526a3['data'],_0x1526a3['tilesetName']);
_0x409e88['anims']=this['backgroundAnims'][_0x1526a3['tilesetName']]||{

};
_0x409e88['repeat']=_0x1526a3['repeat'];
_0x409e88['distance']=_0x1526a3['distance'];
_0x409e88['foreground']=!!_0x1526a3['foreground'];
_0x409e88['preRender']=!!_0x1526a3['preRender'];
_0x409e88['name']=_0x1526a3['name'];
this['backgroundMaps']['push'](_0x409e88);

}for(_0x4f7dd2=0x0;
_0x4f7dd2<this['entities']['length'];
_0x4f7dd2++)this['entities'][_0x4f7dd2]['ready']();

},'loadLevelDeferred':function(_0x4cc98a){
this['_levelToLoad']=_0x4cc98a;

},'getMapByName':function(_0x31f05a){
if('collision'==_0x31f05a)return this['collisionMap'];
for(var _0x1c3f78=0x0;
_0x1c3f78<this['backgroundMaps']['length'];
_0x1c3f78++)if(this['backgroundMaps'][_0x1c3f78]['name']==_0x31f05a)return this['backgroundMaps'][_0x1c3f78];
return null;

},'getEntityByName':function(_0x2116c5){
return this['namedEntities'][_0x2116c5];

},'getEntitiesByType':function(_0x501d8){
_0x501d8='string'===typeof _0x501d8?ig['global'][_0x501d8]:_0x501d8;
for(var _0x45cd0e=[],_0x50b5be=0x0;
_0x50b5be<this['entities']['length'];
_0x50b5be++){
var _0x15b67e=this['entities'][_0x50b5be];
_0x15b67e instanceof _0x501d8&&!_0x15b67e['_killed']&&_0x45cd0e['push'](_0x15b67e);

}return _0x45cd0e;

},'spawnEntity':function(_0x3468a2,_0x1ced1f,_0x20610f,_0x4a0ade){
var _0x226115='string'===typeof _0x3468a2?ig['global'][_0x3468a2]:_0x3468a2;
if(!_0x226115)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x3468a2;
_0x3468a2=new _0x226115(_0x1ced1f,_0x20610f,_0x4a0ade||{

});
this['entities']['push'](_0x3468a2);
_0x3468a2['name']&&(this['namedEntities'][_0x3468a2['name']]=_0x3468a2);
return _0x3468a2;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x59b41d){
_0x59b41d['name']&&delete this['namedEntities'][_0x59b41d['name']];
_0x59b41d['_killed']=!0x0;
_0x59b41d['type']=ig['Entity']['TYPE']['NONE'];
_0x59b41d['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x59b41d['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x59b41d);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x30ab6f=0x0;
_0x30ab6f<this['_deferredKill']['length'];
_0x30ab6f++)this['_deferredKill'][_0x30ab6f]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x30ab6f]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x2a45e6 in this['backgroundAnims']){
var _0x30ab6f=this['backgroundAnims'][_0x2a45e6],_0xc37dd5;
for(_0xc37dd5 in _0x30ab6f)_0x30ab6f[_0xc37dd5]['update']();

}
},'updateEntities':function(){
for(var _0x3dbaac=0x0;
_0x3dbaac<this['entities']['length'];
_0x3dbaac++){
var _0x481388=this['entities'][_0x3dbaac];
_0x481388['_killed']||_0x481388['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x4ad9e4;
for(_0x4ad9e4=0x0;
_0x4ad9e4<this['backgroundMaps']['length'];
_0x4ad9e4++){
var _0x2ed6cb=this['backgroundMaps'][_0x4ad9e4];
if(_0x2ed6cb['foreground'])break;
_0x2ed6cb['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x2ed6cb['draw']();

}this['drawEntities']();
for(_0x4ad9e4;
_0x4ad9e4<this['backgroundMaps']['length'];
_0x4ad9e4++)_0x2ed6cb=this['backgroundMaps'][_0x4ad9e4],_0x2ed6cb['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x2ed6cb['draw']();

},'drawEntities':function(){
for(var _0x4096ad=0x0;
_0x4096ad<this['entities']['length'];
_0x4096ad++)this['entities'][_0x4096ad]['draw']();

},'checkEntities':function(){
for(var _0x5014a2={

},_0x337b6a=0x0;
_0x337b6a<this['entities']['length'];
_0x337b6a++){
var _0xb0745f=this['entities'][_0x337b6a];
if(!(_0xb0745f['type']==ig['Entity']['TYPE']['NONE']&&_0xb0745f['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0xb0745f['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x50049a={

},_0x1ddc23=Math['floor'](_0xb0745f['pos']['y']/this['cellSize']),_0x52fb49=Math['floor']((_0xb0745f['pos']['x']+_0xb0745f['size']['x'])/this['cellSize'])+0x1,_0x2c04ce=Math['floor']((_0xb0745f['pos']['y']+_0xb0745f['size']['y'])/this['cellSize'])+0x1,_0xd4f689=Math['floor'](_0xb0745f['pos']['x']/this['cellSize']);
_0xd4f689<_0x52fb49;
_0xd4f689++)for(var _0x4f4f5c=_0x1ddc23;
_0x4f4f5c<_0x2c04ce;
_0x4f4f5c++)if(_0x5014a2[_0xd4f689])if(_0x5014a2[_0xd4f689][_0x4f4f5c]){
for(var _0x4c97d6=_0x5014a2[_0xd4f689][_0x4f4f5c],_0x174067=0x0;
_0x174067<_0x4c97d6['length'];
_0x174067++)_0xb0745f['touches'](_0x4c97d6[_0x174067])&&!_0x50049a[_0x4c97d6[_0x174067]['id']]&&(_0x50049a[_0x4c97d6[_0x174067]['id']]=!0x0,ig['Entity']['checkPair'](_0xb0745f,_0x4c97d6[_0x174067]));
_0x4c97d6['push'](_0xb0745f);

}else _0x5014a2[_0xd4f689][_0x4f4f5c]=[_0xb0745f];
else _0x5014a2[_0xd4f689]={

},_0x5014a2[_0xd4f689][_0x4f4f5c]=[_0xb0745f];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x5014cd,_0x532a16){
return _0x5014cd['zIndex']-_0x532a16['zIndex'];

},'POS_X':function(_0x31aed2,_0x3fcf45){
return _0x31aed2['pos']['x']+_0x31aed2['size']['x']-(_0x3fcf45['pos']['x']+_0x3fcf45['size']['x']);

},'POS_Y':function(_0x32b72c,_0x297daf){
return _0x32b72c['pos']['y']+_0x32b72c['size']['y']-(_0x297daf['pos']['y']+_0x297daf['size']['y']);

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
'CRISP':function(_0x2fcf11,_0xcc0758){
_0xcc0758['imageSmoothingEnabled']=_0xcc0758['msImageSmoothingEnabled']=_0xcc0758['mozImageSmoothingEnabled']=_0xcc0758['oImageSmoothingEnabled']=!0x1;
_0x2fcf11['style']['imageRendering']='-moz-crisp-edges';
_0x2fcf11['style']['imageRendering']='-o-crisp-edges';
_0x2fcf11['style']['imageRendering']='-webkit-optimize-contrast';
_0x2fcf11['style']['imageRendering']='crisp-edges';
_0x2fcf11['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x1c6d02,_0x35b31e){
_0x35b31e['imageSmoothingEnabled']=_0x35b31e['msImageSmoothingEnabled']=_0x35b31e['mozImageSmoothingEnabled']=_0x35b31e['oImageSmoothingEnabled']=!0x0;
_0x1c6d02['style']['imageRendering']='';
_0x1c6d02['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x30371a=!0x1;
try{
_0x30371a=window['self']!==window['top'],!0x1===_0x30371a&&(_0x30371a=0x0<window['frames']['length']);

}catch(_0x3c3cce){
_0x30371a=!0x0;

}ig['Input']['inject']({
'keydown':function(_0xbbb911){
var _0xd2e989=_0xbbb911['target']['tagName'];
if(!('INPUT'==_0xd2e989||'TEXTAREA'==_0xd2e989))if(_0xd2e989='keydown'==_0xbbb911['type']?_0xbbb911['keyCode']:0x2==_0xbbb911['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x30371a&&0x0>_0xd2e989&&window['focus'](),('touchstart'==_0xbbb911['type']||'mousedown'==_0xbbb911['type'])&&this['mousemove'](_0xbbb911),_0xd2e989=this['bindings'][_0xd2e989])this['actions'][_0xd2e989]=!0x0,this['locks'][_0xd2e989]||(this['presses'][_0xd2e989]=!0x0,this['locks'][_0xd2e989]=!0x0),_0xbbb911['stopPropagation'](),_0xbbb911['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x1047b7){
var _0x3b2330=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x238230={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x238230=ig['system']['canvas']['getBoundingClientRect']());
_0x1047b7=_0x1047b7['touches']?_0x1047b7['touches'][0x0]:_0x1047b7;
this['mouse']['x']=(_0x1047b7['clientX']-_0x238230['left'])/_0x3b2330;
this['mouse']['y']=(_0x1047b7['clientY']-_0x238230['top'])/_0x3b2330;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4488a6){

}
},'keyup':function(_0x4942ea){
var _0x1828d3=_0x4942ea['target']['tagName'];
if(!('INPUT'==_0x1828d3||'TEXTAREA'==_0x1828d3))if(_0x1828d3=this['bindings']['keyup'==_0x4942ea['type']?_0x4942ea['keyCode']:0x2==_0x4942ea['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x1828d3]=!0x0;
_0x4942ea['stopPropagation']();
_0x4942ea['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1e4d3e){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
var _0xb533ca=[{
'ext':'ttf','format':'truetype'
}];
this['fonts']=[];
for(var _0x22333c in fonts){
var _0x550179={

};
_0x550179['name']=fonts[_0x22333c];
_0x550179['source']='media/fonts/'+fonts[_0x22333c];
this['fonts']['push'](_0x550179);

}if(0x0<this['fonts']['length']){
_0x22333c=document['createElement']('style');
_0x22333c['type']='text/css';
for(var _0x550179='',_0x5e6ba8=0x0;
_0x5e6ba8<this['fonts']['length'];
_0x5e6ba8++){
for(var _0x3b50bc=this['fonts'][_0x5e6ba8],_0x550179=_0x550179+('@font-face\x20{
font-family:\x20\x27'+_0x3b50bc['name']+'\x27;
src:'),_0x5242a8=0x0;
_0x5242a8<_0xb533ca['length'];
_0x5242a8++){
var _0x3009da=_0xb533ca[_0x5242a8],_0x3009da='url(\x27'+_0x3b50bc['source']+'.'+_0x3009da['ext']+'\x27)\x20format(\x27'+_0x3009da['format']+'\x27)';
_0x5242a8<_0xb533ca['length']-0x1&&(_0x3009da+=',');
_0x550179+=_0x3009da;

}_0x550179+='
}';

}_0x22333c['appendChild'](document['createTextNode'](_0x550179));
document['head']['appendChild'](_0x22333c);

}
},'isValid':function(){
for(var _0x2f3227=0x0;
_0x2f3227<this['fonts']['length'];
_0x2f3227++)if(!this['_isValidName'](this['fonts'][_0x2f3227]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x225192){
return-0x1==_0x225192['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x513ccf,_0x462230){
this['onload']=_0x513ccf;
this['onerror']=_0x462230;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x17e2d0=[],_0x3a3a97=0x0;
_0x3a3a97<this['fontInfo']['fonts']['length'];
_0x3a3a97++){
var _0x1f38ef=new FontFaceObserver(this['fontInfo']['fonts'][_0x3a3a97]['name']);
_0x17e2d0['push'](_0x1f38ef['load']());

}Promise['all'](_0x17e2d0)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x53f5ae,_0xf2537e,_0x3264d0,_0x141c51){
if(this['JQUERYAVAILABLE'])_0x53f5ae['on'](_0xf2537e,_0x3264d0);
else _0x53f5ae['addEventListener'](_0xf2537e,_0x3264d0,_0x141c51);

},'create':function(_0x50072f){
return this['JQUERYAVAILABLE']?$('<'+_0x50072f+'>'):ig['$new'](_0x50072f);

},'getElementByClass':function(_0x133d36){
return this['JQUERYAVAILABLE']?$('.'+_0x133d36):document['getElementsByClassName'](_0x133d36);

},'getElementById':function(_0x2f8036){
return this['JQUERYAVAILABLE']?0x0<$(_0x2f8036)['length']?$(_0x2f8036):null:ig['$'](_0x2f8036);

},'appendChild':function(_0x22c121,_0x41c206){
this['JQUERYAVAILABLE']?_0x22c121['append'](_0x41c206):_0x22c121['appendChild'](_0x41c206);

},'appendToBody':function(_0x3ae5b3){
this['JQUERYAVAILABLE']?$('body')['append'](_0x3ae5b3):document['body']['appendChild'](_0x3ae5b3);

},'resize':function(_0x4f7c28,_0x29e7d1,_0x3d0c3c){
if(this['JQUERYAVAILABLE'])_0x4f7c28['width'](_0x29e7d1['toFixed'](0x2)),_0x4f7c28['height'](_0x3d0c3c['toFixed'](0x2));
else{
var _0x3ac9f7=_0x4f7c28['style']['visibility'];
_0x29e7d1='width:'+_0x29e7d1['toFixed'](0x2)+'px;
\x20height:'+_0x3d0c3c['toFixed'](0x2)+'px;
';
this['attr'](_0x4f7c28,'style',_0x29e7d1);
_0x4f7c28['style']['visibility']=_0x3ac9f7;

}
},'resizeOffsetLeft':function(_0x483936,_0x5c739f,_0x1d80b6,_0x56c155){
if(this['JQUERYAVAILABLE'])_0x483936['width'](_0x5c739f['toFixed'](0x2)),_0x483936['height'](_0x1d80b6['toFixed'](0x2)),_0x483936['css']('left',_0x56c155);
else{
var _0x20117b=_0x483936['style']['visibility'];
_0x5c739f='width:'+_0x5c739f['toFixed'](0x2)+'px;
\x20height:'+_0x1d80b6['toFixed'](0x2)+'px;
\x20left:\x20'+_0x56c155['toFixed'](0x2)+'px;
';
this['attr'](_0x483936,'style',_0x5c739f);
_0x483936['style']['visibility']=_0x20117b;

}
},'resizeOffset':function(_0x3454e0,_0x23f0b6,_0x489436,_0x557209,_0x37c093){
if(this['JQUERYAVAILABLE'])_0x3454e0['width'](_0x23f0b6['toFixed'](0x2)),_0x3454e0['height'](_0x489436['toFixed'](0x2)),_0x3454e0['css']('left',_0x557209),_0x3454e0['css']('top',_0x37c093);
else{
var _0x45792f=_0x3454e0['style']['visibility'];
_0x23f0b6='width:'+_0x23f0b6['toFixed'](0x2)+'px;
\x20height:'+_0x489436['toFixed'](0x2)+'px;
\x20left:\x20'+_0x557209['toFixed'](0x2)+'px;
\x20top:\x20'+_0x37c093['toFixed'](0x2)+'px;
';
this['attr'](_0x3454e0,'style',_0x23f0b6);
_0x3454e0['style']['visibility']=_0x45792f;

}
},'css':function(_0x5432be,_0x9d96db){
if(this['JQUERYAVAILABLE'])_0x5432be['css'](_0x9d96db);
else{
var _0x26e3d1='',_0x3fc422;
for(_0x3fc422 in _0x9d96db)_0x26e3d1+=_0x3fc422+':'+_0x9d96db[_0x3fc422]+';
';
this['attr'](_0x5432be,'style',_0x26e3d1);

}
},'getOffsets':function(_0x4b92f3){
return this['JQUERYAVAILABLE']?(_0x4b92f3=_0x4b92f3['offset'](),{
'left':_0x4b92f3['left'],'top':_0x4b92f3['top']
}):{
'left':_0x4b92f3['offsetLeft'],'top':_0x4b92f3['offsetTop']
};

},'attr':function(_0x4ae9c7,_0x434041,_0x1df24a){
if('undefined'===typeof _0x1df24a)return this['JQUERYAVAILABLE']?_0x4ae9c7['attr'](_0x434041):_0x4ae9c7['getAttribute'](_0x434041);
this['JQUERYAVAILABLE']?_0x4ae9c7['attr'](_0x434041,_0x1df24a):_0x4ae9c7['setAttribute'](_0x434041,_0x1df24a);

},'show':function(_0x3a9e81){
_0x3a9e81&&'undefined'!==typeof _0x3a9e81&&(this['JQUERYAVAILABLE']?(_0x3a9e81['show'](),_0x3a9e81['css']('visibility','visible')):_0x3a9e81&&(_0x3a9e81['style']?_0x3a9e81['style']['visibility']='visible':_0x3a9e81[0x0]&&(_0x3a9e81[0x0]['style']['visibility']='visible')));

},'hide':function(_0x448bea){
_0x448bea&&'undefined'!==typeof _0x448bea&&(this['JQUERYAVAILABLE']?(_0x448bea['hide'](),_0x448bea['css']('visibility','hidden')):_0x448bea&&(_0x448bea['style']?_0x448bea['style']['visibility']='hidden':_0x448bea[0x0]&&(_0x448bea[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x129dbc){
for(var _0x382dc7=window['location']['search']['substring'](0x1)['split']('&'),_0x39d714=0x0;
_0x39d714<_0x382dc7['length'];
_0x39d714++){
var _0x4e7a6e=_0x382dc7[_0x39d714]['match'](/([^=]+?)=(.+)/);
if(_0x4e7a6e&&decodeURIComponent(_0x4e7a6e[0x1])==_0x129dbc)return decodeURIComponent(_0x4e7a6e[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x265b37=this['getQueryVariable']('device');
if(_0x265b37)switch(_0x265b37){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x217e9b=this['getQueryVariable']('force-rotate');
if(_0x217e9b)switch(_0x217e9b){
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
Vector2=function(_0x160f35,_0x171df0){
this['x']=_0x160f35||0x0;
this['y']=_0x171df0||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x395694){
typeof _0x395694===this['valType']&&(this['y']=_0x395694);
return this['y'];

},'col':function(_0x78438d){
typeof _0x78438d===this['valType']&&(this['x']=_0x78438d);
return this['x'];

},'add':function(_0x374e65){
_0x374e65 instanceof Vector2?(this['x']+=_0x374e65['x'],this['y']+=_0x374e65['y']):(this['x']+=_0x374e65,this['y']+=_0x374e65);
return this;

},'sub':function(_0xf17a23){
_0xf17a23 instanceof Vector2?(this['x']-=_0xf17a23['x'],this['y']-=_0xf17a23['y']):(this['x']-=_0xf17a23,this['y']-=_0xf17a23);
return this;

},'mul':function(_0x357c16){
_0x357c16 instanceof Vector2?(this['x']*=_0x357c16['x'],this['y']*=_0x357c16['y']):(this['x']*=_0x357c16,this['y']*=_0x357c16);
return this;

},'div':function(_0x3c5b82){
_0x3c5b82 instanceof Vector2?(0x0!=_0x3c5b82['x']&&(this['x']/=_0x3c5b82['x']),0x0!=_0x3c5b82['y']&&(this['y']/=_0x3c5b82['y'])):0x0!=_0x3c5b82&&(this['x']/=_0x3c5b82,this['y']/=_0x3c5b82);
return this;

},'equals':function(_0x19907d){
return this['x']==_0x19907d['x']&&this['y']==_0x19907d['y'];

},'dot':function(_0x5310a9){
return this['x']*_0x5310a9['x']+this['y']*_0x5310a9['y'];

},'cross':function(_0x24c613){
return this['x']*_0x24c613['y']-this['y']*_0x24c613['x'];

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

},'angleTo':function(_0x3f0dd3){
return Math['acos'](this['dot'](_0x3f0dd3)/(this['length']()*_0x3f0dd3['length']()));

},'toArray':function(_0x194f7a){
return[this['x'],this['y']]['slice'](0x0,_0x194f7a||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0xdea628,_0x258dc3){
this['x']=_0xdea628;
this['y']=_0x258dc3;
return this;

},'unit':function(){
var _0x5c13c6=this['length']();
if(0x0<_0x5c13c6)return new Vector2(this['x']/_0x5c13c6,this['y']/_0x5c13c6);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x4c5ce7=this['x'];
this['x']=-this['y'];
this['y']=_0x4c5ce7;
return this;

},'turnLeft':function(){
var _0x11ada7=this['x'];
this['x']=this['y'];
this['y']=-_0x11ada7;
return this;

},'rotate':function(_0x29fa0b){
var _0x2a3cc2=this['clone']();
this['x']=_0x2a3cc2['x']*Math['cos'](_0x29fa0b)-_0x2a3cc2['y']*Math['sin'](_0x29fa0b);
this['y']=_0x2a3cc2['x']*Math['sin'](_0x29fa0b)+_0x2a3cc2['y']*Math['cos'](_0x29fa0b);
return this;

}
};
Vector2['negative']=function(_0x2d9f5a){
return new Vector2(-_0x2d9f5a['x'],-_0x2d9f5a['y']);

};
Vector2['add']=function(_0x200975,_0x418995){
return _0x418995 instanceof Vector2?new Vector2(_0x200975['x']+_0x418995['x'],_0x200975['y']+_0x418995['y']):new Vector2(_0x200975['x']+v,_0x200975['y']+v);

};
Vector2['subtract']=function(_0x557ebf,_0x25d36c){
return _0x25d36c instanceof Vector2?new Vector2(_0x557ebf['x']-_0x25d36c['x'],_0x557ebf['y']-_0x25d36c['y']):new Vector2(_0x557ebf['x']-v,_0x557ebf['y']-v);

};
Vector2['multiply']=function(_0x5aac03,_0x3fd6c2){
return _0x3fd6c2 instanceof Vector2?new Vector2(_0x5aac03['x']*_0x3fd6c2['x'],_0x5aac03['y']*_0x3fd6c2['y']):new Vector2(_0x5aac03['x']*v,_0x5aac03['y']*v);

};
Vector2['divide']=function(_0x1fd0ac,_0x1d56a2){
return _0x1d56a2 instanceof Vector2?new Vector2(_0x1fd0ac['x']/_0x1d56a2['x'],_0x1fd0ac['y']/_0x1d56a2['y']):new Vector2(_0x1fd0ac['x']/v,_0x1fd0ac['y']/v);

};
Vector2['equals']=function(_0x2fda68,_0x3481fa){
return _0x2fda68['x']==_0x3481fa['x']&&_0x2fda68['y']==_0x3481fa['y'];

};
Vector2['dot']=function(_0x204f3b,_0x3a2313){
return _0x204f3b['x']*_0x3a2313['x']+_0x204f3b['y']*_0x3a2313['y'];

};
Vector2['cross']=function(_0x4bb7c6,_0x3719b8){
return _0x4bb7c6['x']*_0x3719b8['y']-_0x4bb7c6['y']*_0x3719b8['x'];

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
},'init':function(_0x41e1f2){
this['domHandler']=_0x41e1f2;
if('undefined'===typeof _0x41e1f2)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x58e50f=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x58e50f['x'],this['mobile']['actualSize']['y']/_0x58e50f['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x5a3f56=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x5a3f56=_0x5a3f56['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x58e50f['x']*_0x5a3f56;
this['mobile']['actualSize']['y']=_0x58e50f['y']*_0x5a3f56;
this['scaleRatioMultiplier']['x']=_0x5a3f56;
this['scaleRatioMultiplier']['y']=_0x5a3f56;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x58e50f=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x58e50f['x'],this['desktop']['actualSize']['y']/_0x58e50f['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x5a3f56=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x5a3f56=_0x5a3f56['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x58e50f['x']*_0x5a3f56,this['desktop']['actualSize']['y']=_0x58e50f['y']*_0x5a3f56,this['scaleRatioMultiplier']['x']=_0x5a3f56,this['scaleRatioMultiplier']['y']=_0x5a3f56);

},'resizeLayers':function(){
for(var _0x5257c7=0x0;
_0x5257c7<this['coreDivsToResize']['length'];
_0x5257c7++){
var _0x49df41=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x5257c7]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x3ed667=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x443639=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x3ed667&&(_0x3ed667=0x0);
0x0>_0x443639&&(_0x443639=0x0);
ig['domHandler']['resizeOffset'](_0x49df41,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x3ed667,_0x443639);
var _0x3979ff=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x49df41,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x3979ff=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x3ed667=Math['min'](_0x3979ff['x'],_0x3979ff['y']),_0x3979ff=this['mobile']['actualResolution']['y']*_0x3ed667,_0x2df01b=this['mobile']['actualResolution']['x']*_0x3ed667,_0x3ed667=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x3979ff/0x2),_0x443639=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2df01b/0x2);
0x0>_0x3ed667&&(_0x3ed667=0x0);
0x0>_0x443639&&(_0x443639=0x0);
ig['domHandler']['resizeOffset'](_0x49df41,Math['floor'](_0x3979ff),Math['floor'](_0x2df01b),_0x3ed667,_0x443639);

}
}else ig['domHandler']['resize'](_0x49df41,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x49df41,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x3ed667=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x443639=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x3ed667&&(_0x3ed667=0x0),0x0>_0x443639&&(_0x443639=0x0),ig['domHandler']['resizeOffset'](_0x49df41,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x3ed667,_0x443639));

}for(var _0xe8cefa in this['adsToResize'])_0x5257c7=ig['domHandler']['getElementById']('#'+_0xe8cefa),_0x49df41=ig['domHandler']['getElementById']('#'+_0xe8cefa+'-Box'),_0x3979ff=(window['innerWidth']-this['adsToResize'][_0xe8cefa]['box-width'])/0x2+'px',_0x3ed667=(window['innerHeight']-this['adsToResize'][_0xe8cefa]['box-height'])/0x2+'px',_0x5257c7&&ig['domHandler']['css'](_0x5257c7,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x49df41&&ig['domHandler']['css'](_0x49df41,{
'left':_0x3979ff,'top':_0x3ed667
});
_0x5257c7=ig['domHandler']['getElementById']('#canvas');
_0x49df41=ig['domHandler']['getOffsets'](_0x5257c7);
_0x5257c7=_0x49df41['left'];
_0x49df41=_0x49df41['top'];
_0x3979ff=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0xe8cefa in this['dynamicClickableEntityDivs']){
_0x3ed667=ig['domHandler']['getElementById']('#'+_0xe8cefa);
if(ig['ua']['mobile']){
var _0x2df01b=this['dynamicClickableEntityDivs'][_0xe8cefa]['entity_pos_x'],_0x174c97=this['dynamicClickableEntityDivs'][_0xe8cefa]['entity_pos_y'],_0x59cd70=this['dynamicClickableEntityDivs'][_0xe8cefa]['width'],_0x443639=this['dynamicClickableEntityDivs'][_0xe8cefa]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2df01b=Math['floor'](_0x5257c7+_0x2df01b*this['scaleRatioMultiplier']['x'])+'px',_0x174c97=Math['floor'](_0x49df41+_0x174c97*this['scaleRatioMultiplier']['y'])+'px',_0x59cd70=Math['floor'](_0x59cd70*this['scaleRatioMultiplier']['x'])+'px',_0x443639=Math['floor'](_0x443639*this['scaleRatioMultiplier']['y'])+'px'):(_0x2df01b=Math['floor'](_0x2df01b*this['sizeRatio']['x'])+'px',_0x174c97=Math['floor'](_0x174c97*this['sizeRatio']['y'])+'px',_0x59cd70=Math['floor'](_0x59cd70*this['sizeRatio']['x'])+'px',_0x443639=Math['floor'](_0x443639*this['sizeRatio']['y'])+'px');

}else _0x2df01b=this['dynamicClickableEntityDivs'][_0xe8cefa]['entity_pos_x'],_0x174c97=this['dynamicClickableEntityDivs'][_0xe8cefa]['entity_pos_y'],_0x59cd70=this['dynamicClickableEntityDivs'][_0xe8cefa]['width'],_0x443639=this['dynamicClickableEntityDivs'][_0xe8cefa]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2df01b=Math['floor'](_0x2df01b*this['sizeRatio']['x'])+'px',_0x174c97=Math['floor'](_0x174c97*this['sizeRatio']['y'])+'px',_0x59cd70=Math['floor'](_0x59cd70*this['sizeRatio']['x'])+'px',_0x443639=Math['floor'](_0x443639*this['sizeRatio']['y'])+'px'):(_0x2df01b=Math['floor'](_0x5257c7+_0x2df01b*this['scaleRatioMultiplier']['x'])+'px',_0x174c97=Math['floor'](_0x49df41+_0x174c97*this['scaleRatioMultiplier']['y'])+'px',_0x59cd70=Math['floor'](_0x59cd70*this['scaleRatioMultiplier']['x'])+'px',_0x443639=Math['floor'](_0x443639*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x3ed667,{
'float':'left','position':'absolute','left':_0x2df01b,'top':_0x174c97,'width':_0x59cd70,'height':_0x443639,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0xe8cefa]['font-size']&&ig['domHandler']['css'](_0x3ed667,{
'font-size':this['dynamicClickableEntityDivs'][_0xe8cefa]['font-size']*_0x3979ff+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x357259=!0x1,_0x357259=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x451220=this['domHandler']['getElementById']('#orientate'),_0x1334c6=this['domHandler']['getElementById']('#game');
_0x357259?(this['domHandler']['show'](_0x451220),this['domHandler']['hide'](_0x1334c6),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x1334c6),this['domHandler']['hide'](_0x451220),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x184c13 in this['adsToResize']){
var _0x1754f4=ig['domHandler']['getElementById']('#'+_0x184c13),_0x143006=ig['domHandler']['getElementById']('#'+_0x184c13+'-Box'),_0x753cae=(window['innerWidth']-this['adsToResize'][_0x184c13]['box-width'])/0x2+'px',_0x28ad09=(window['innerHeight']-this['adsToResize'][_0x184c13]['box-height'])/0x2+'px';
_0x1754f4&&ig['domHandler']['css'](_0x1754f4,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x143006&&ig['domHandler']['css'](_0x143006,{
'left':_0x753cae,'top':_0x28ad09
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x5e011a){
_0x5e011a['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x5966d5){
_0x5966d5['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x170601){
_0x170601['preventDefault']();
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
document['ontouchmove']=function(_0x1997c1){
window['scrollTo'](0x0,0x1);
_0x1997c1['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x434c8a=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x5404f4='ontouchstart'in document['documentElement'];
if(_0x434c8a&&_0x5404f4){
var _0x98d72f=_0x434c8a=!0x1,_0x18d4de=0x0,_0x3eb23c=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x434c8a=!0x0);

}catch(_0x585564){

}try{
if(_0x434c8a)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x29b2ed){

}_0x434c8a=document['head']||document['body'];
_0x5404f4=document['createElement']('style');
_0x5404f4['type']='text/css';
_0x5404f4['styleSheet']?_0x5404f4['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x5404f4['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x434c8a['appendChild'](_0x5404f4);
try{
addEventListener('test',null,{
get 'passive'(){
_0x98d72f=!0x0;

}
});

}catch(_0x2fb887){

}document['addEventListener']('touchstart',function(_0x1f7972){
0x1===_0x1f7972['touches']['length']&&(_0x18d4de=_0x1f7972['touches'][0x0]['clientY'],_0x3eb23c=0x0===window['pageYOffset']);

},!!_0x98d72f&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x5e0fb8){
var _0xcefd9;
if(_0xcefd9=_0x3eb23c){
_0x3eb23c=!0x1;
_0xcefd9=_0x5e0fb8['touches'][0x0]['clientY'];
var _0x2bdd58=_0xcefd9-_0x18d4de;
_0xcefd9=(_0x18d4de=_0xcefd9,0x0<_0x2bdd58);

}if(_0xcefd9)return _0x5e0fb8['preventDefault']();

},!!_0x98d72f&&{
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
},'run':function(_0x55bf37,_0x339124){
if(this['apiAvailable'][_0x55bf37])this['apiAvailable'][_0x55bf37](_0x339124);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x2b5726){
this['debug']&&console['log']('play\x20sound\x20',_0x2b5726);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x5ae34b){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x5ae34b?this['stayMuteFlag']=!0x0:_0x5ae34b&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x34d319){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x34d319?this['stayMuteFlag']=!0x1:_0x34d319&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x350993,_0x57411a){
this['parent'](_0x350993,_0x57411a);
for(var _0x3a4942 in _0x350993)this['soundList'][_0x3a4942]=_0x3a4942,ig['music']['add'](_0x350993[_0x3a4942]['path']+'.*',_0x3a4942);
_0x57411a&&_0x57411a['loop']&&(ig['music']['loop']=_0x57411a['loop']);

},'play':function(_0x4add56){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x4add56?ig['music']['play'](_0x4add56):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x1506b3){
console['log']('impactmusic:',_0x1506b3);
ig['music']['volume']=0x0>_0x1506b3?0x0:isNaN(_0x1506b3)?0x1:0x1<_0x1506b3?0x1:_0x1506b3;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x5436cf){
this['parent'](_0x5436cf);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x259260){
this['parent'](_0x259260);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x94accf,_0x584d12){
this['parent'](_0x94accf,_0x584d12);
for(var _0x486f85 in _0x94accf){
var _0xc4ca72=new ig['Sound'](_0x94accf[_0x486f85]['path']+'.*');
this['soundList'][_0x486f85]=_0xc4ca72;

}
},'play':function(_0x198f10){
this['stayMuteFlag']||('object'===typeof _0x198f10?(console['log'](_0x198f10+'\x20exists'),_0x198f10['play']()):'string'===typeof _0x198f10&&this['soundList'][_0x198f10]['play']());

},'stop':function(_0x43d8c1){
this['parent'](_0x43d8c1);
_0x43d8c1['stop']();

},'volume':function(_0x30c0a8){
ig['soundManager']['volume']=0x0>_0x30c0a8?0x0:isNaN(_0x30c0a8)?0x1:0x1<_0x30c0a8?0x1:_0x30c0a8;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x36e7ae){
this['parent'](_0x36e7ae);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x5c122d){
this['parent'](_0x5c122d);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x17bef8,_0x55464c){
this['parent'](_0x17bef8,_0x55464c);
for(var _0x1ad1ba in _0x17bef8){
var _0x5a161e=_0x17bef8[_0x1ad1ba]['path'],_0x5a161e=new Howl({
'src':[_0x5a161e+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5a161e+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x1ad1ba]=_0x5a161e;

}
},'play':function(_0x47ead8){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x47ead8?_0x47ead8['play']():'string'===typeof _0x47ead8&&this['soundList'][_0x47ead8]['play']());

},'stop':function(_0x2ba690){
this['parent'](_0x2ba690);
'object'===typeof _0x2ba690?_0x2ba690['stop']():'string'===typeof _0x2ba690&&this['soundList'][_0x2ba690]['stop']();

},'volume':function(_0x3f420b){
for(var _0x1ea305 in this['soundList']){
if(0x0>_0x3f420b){
this['soundList'][_0x1ea305]['volume'](0x0);
break;

}isNaN(_0x3f420b)?this['soundList'][_0x1ea305]['volume'](0x1):0x1<_0x3f420b?this['soundList'][_0x1ea305]['volume'](0x1):this['soundList'][_0x1ea305]['volume'](_0x3f420b);

}
},'getVolume':function(){
for(var _0x5514b8 in this['soundList'])return this['soundList'][_0x5514b8]['volume']();

},'mute':function(_0x136c71){
this['parent'](_0x136c71);
Howler['mute'](!0x0);

},'unmute':function(_0x562e34){
this['parent'](_0x562e34);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2c6207,_0x560214){
this['parent'](_0x2c6207,_0x560214);
for(var _0xf35630 in _0x2c6207){
var _0x4dc1cf=_0x2c6207[_0xf35630]['path'],_0x4dc1cf=new Howl({
'src':[_0x4dc1cf+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4dc1cf+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0xf35630]=_0x4dc1cf;

}
},'play':function(_0x1a25d6){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x1a25d6)this['bgmPlaying']=!0x0,_0x1a25d6['play']();
else if('string'===typeof _0x1a25d6)this['bgmPlaying']=!0x0,this['soundList'][_0x1a25d6]['play']();
else for(var _0x2bf286 in this['soundList']){
this['soundList'][_0x2bf286]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x34a8f3){
this['parent'](_0x34a8f3);
if(this['bgmPlaying']){
for(var _0x1944b7 in this['soundList'])this['soundList'][_0x1944b7]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x5bf905){
console['log']('howler',_0x5bf905);
for(var _0x1c74f5 in this['soundList']){
if(0x0>_0x5bf905){
this['soundList'][_0x1c74f5]['volume'](0x0);
break;

}isNaN(_0x5bf905)?this['soundList'][_0x1c74f5]['volume'](0x1):0x1<_0x5bf905?this['soundList'][_0x1c74f5]['volume'](0x1):this['soundList'][_0x1c74f5]['volume'](_0x5bf905);

}
},'getVolume':function(){
for(var _0x48b1ad in this['soundList'])return this['soundList'][_0x48b1ad]['volume']();

},'mute':function(_0x2ec19f){
this['parent'](_0x2ec19f);
Howler['mute'](!0x0);

},'unmute':function(_0x46f945){
this['parent'](_0x46f945);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x1a364d,_0x4d7e76){
this['parent'](_0x1a364d,_0x4d7e76);
for(var _0x6ec33b in _0x1a364d){
this['soundList'][_0x6ec33b]=_0x6ec33b;
var _0x3f7c83=_0x1a364d[_0x6ec33b]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x3f7c83+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3f7c83+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x1a364d[_0x6ec33b]['startMp3'],'end':_0x1a364d[_0x6ec33b]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x3ca847){
console['log']('jukebox:',_0x3ca847);
0x0>=_0x3ca847?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x3ca847)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x3ca847?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x3ca847);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x4b1ca3){
this['parent'](_0x4b1ca3);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x3be874){
this['parent'](_0x3be874);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x54d133){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x461bb1){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x3fa26a){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x54d133));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x54d133,this['initWebAudio'](_0x54d133));

},'initWebAudio':function(_0x320d57){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x490d03='start',_0xcd29f1='stop',_0x26eb2b=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x26eb2b['start']&&(_0x490d03='noteOn');
this['webaudio']['compatibility']['start']=_0x490d03;
'function'!==typeof _0x26eb2b['stop']&&(_0xcd29f1='noteOff');
this['webaudio']['compatibility']['stop']=_0xcd29f1;
for(var _0x2c5f5b in _0x320d57){
this['soundList'][_0x2c5f5b]=_0x2c5f5b;
var _0xcd29f1=_0x320d57[_0x2c5f5b]['path'],_0x490d03=_0xcd29f1+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x5f3a37=_0xcd29f1+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x5f3a37=_0x490d03):(_0xcd29f1=navigator['userAgent']['toLowerCase'](),-0x1!=_0xcd29f1['indexOf']('safari')&&-0x1>=_0xcd29f1['indexOf']('chrome')&&(_0x5f3a37=_0x490d03),_0xcd29f1['indexOf']('win64')&&(_0x5f3a37=_0x490d03));
var _0x4bed69=new XMLHttpRequest();
_0x4bed69['open']('GET',_0x5f3a37,!0x0);
_0x4bed69['responseType']='arraybuffer';
_0x4bed69['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x4bed69['response'],function(_0xf7dccb){
this['webaudio']['buffer']=_0xf7dccb;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x5f3a37+'\x22.');

});

}['bind'](this);
_0x4bed69['send']();
if(0x4==_0x4bed69['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x1c0403){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x320d57));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x5efb9b=function(){
var _0x17192d=webaudio['context'],_0x48cf3b=_0x17192d['createBuffer'](0x1,0x1,0x5622),_0x4b3e27=_0x17192d['createBufferSource']();
_0x4b3e27['buffer']=_0x48cf3b;
_0x4b3e27['connect'](_0x17192d['destination']);
'undefined'===typeof _0x4b3e27['start']?_0x4b3e27['noteOn'](0x0):_0x4b3e27['start'](0x0);
setTimeout(function(){
(_0x4b3e27['playbackState']===_0x4b3e27['PLAYING_STATE']||_0x4b3e27['playbackState']===_0x4b3e27['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x5efb9b,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x5efb9b,!0x1);

}
},'initHTML5Audio':function(_0x172e2d){
if(this['useHTML5Audio']&&this['audio']){
var _0xd7ed48=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0xd7ed48['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0xd7ed48['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xd7ed48['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xd7ed48['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xd7ed48['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0xd7ed48['canPlayType']('audio/x-m4a;
')||_0xd7ed48['canPlayType']('audio/m4a;
')||_0xd7ed48['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xd7ed48['canPlayType']('audio/x-mp4;
')||_0xd7ed48['canPlayType']('audio/mp4;
')||_0xd7ed48['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xd7ed48['canPlayType']('audio/webm;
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
for(var _0x3fb64f in _0x172e2d){
this['soundList'][_0x3fb64f]=_0x3fb64f;
var _0x44cf13=_0x172e2d[_0x3fb64f]['path'],_0xd7ed48=_0x44cf13+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x44cf13=_0x44cf13+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2f0b3d=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x2f0b3d=_0xd7ed48:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x2f0b3d=_0x44cf13);
if(_0x2f0b3d){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2f0b3d=_0x44cf13):(_0x172e2d=navigator['userAgent']['toLowerCase'](),-0x1!=_0x172e2d['indexOf']('safari')&&-0x1>=_0x172e2d['indexOf']('chrome')&&(_0x2f0b3d=_0x44cf13));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x2f0b3d;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x2f0b3d;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x395324=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x395324,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x395324,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x49ce22,_0x274e41){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x274e41&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x268060='start',_0x4ac138='stop',_0x190bb7=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x190bb7['start']&&(_0x268060='noteOn');
this['webaudio']['compatibility']['start']=_0x268060;
'function'!==typeof _0x190bb7['stop']&&(_0x4ac138='noteOff');
this['webaudio']['compatibility']['stop']=_0x4ac138;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x27c4ac){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x49ce22||isNaN(_0x49ce22))_0x49ce22=0x0,this['pausedTime']&&(_0x49ce22=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x49ce22,this['webaudio']['buffer']['duration']-_0x49ce22),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x49ce22));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x49ce22);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x478fb8=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x49ce22)&&(_0x49ce22=0x0,this['pausedTime']&&(_0x49ce22=this['pausedTime'])),_0x268060=this['_duration']-_0x49ce22,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x33e292=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x33e292;

}this['play']();

}['bind'](this),0x3e8*_0x268060+this['playDelay']),0x4===_0x478fb8['readyState']||!_0x478fb8['readyState']&&navigator['isCocoonJS'])_0x478fb8['readyState']=0x4,_0x478fb8['currentTime']=_0x49ce22,_0x478fb8['muted']=this['muteFlag']||_0x478fb8['muted'],_0x478fb8['volume']=this['_volume'],setTimeout(function(){
_0x478fb8['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x2b784a=function(){
typeof('function'==this['play'])&&(this['play'](),_0x478fb8['removeEventListener']('canplaythrough',_0x2b784a,!0x1));

}['bind'](this);
_0x478fb8['addEventListener']('canplaythrough',_0x2b784a,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x224ad8=this['audio'];
0x4==_0x224ad8['readyState']&&(this['pausedTime']=_0x224ad8['currentTime'],_0x224ad8['currentTime']=0x0,_0x224ad8['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x3c720c){
if(isNaN(_0x3c720c)||null==_0x3c720c)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x3c720c,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x35199c){
this['parent'](_0x35199c);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x4c8217){
this['parent'](_0x4c8217);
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
},'fail':{
'path':'media/audio/sfx/fail'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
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

},'muteSFX':function(_0x295ec3){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x295ec3);

},'muteBGM':function(_0x390b58){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x390b58);

},'unmuteSFX':function(_0x34d778){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x34d778);

},'unmuteBGM':function(_0x9e653f){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x9e653f);

},'muteAll':function(_0x4e9bc9){
this['muteSFX'](_0x4e9bc9);
this['muteBGM'](_0x4e9bc9);

},'unmuteAll':function(_0x44cafb){
this['unlockWebAudio']();
this['unmuteSFX'](_0x44cafb);
this['unmuteBGM'](_0x44cafb);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x11a94a;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x140b27=this['bgmPlayer']['jukeboxPlayer'];
if(_0x140b27){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x11a94a=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x41063a=0.1;
ig['ua']['mobile']&&(_0x41063a=0.115,ig['ua']['android']&&(_0x41063a=0.45,_0x11a94a&&(_0x41063a=0.3)));
_0x140b27['settings']['spritemap']['music']&&(_0x11a94a=_0x140b27['settings']['spritemap']['music']['end']-_0x41063a,_0x140b27['getCurrentTime']()>=_0x11a94a&&(_0x11a94a=_0x140b27['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x140b27['play'](_0x11a94a,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x41063a)):_0x140b27['setCurrentTime'](_0x11a94a)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x11a94a=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x41063a=0.1,ig['ua']['mobile']&&(_0x41063a=0.115,ig['ua']['android']&&(_0x41063a=0.45,_0x11a94a&&(_0x41063a=0.3))),_0x140b27=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x140b27=0.05),ig['music']['currentTrack']&&(_0x11a94a=ig['music']['currentTrack']['duration']-_0x41063a,ig['music']['currentTrack']['currentTime']>=_0x11a94a&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x140b27,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x41063a)):ig['music']['currentTrack']['currentTime']=_0x140b27)));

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
var _0x13e18c=null;
this['browserPrefixes']['forEach'](function(_0x3bdad6){
if(this['getHiddenPropertyName'](_0x3bdad6)in document)return _0x13e18c=_0x3bdad6;

}['bind'](this));
return _0x13e18c;

},'getHiddenPropertyName':function(_0x4f3324){
return _0x4f3324?_0x4f3324+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x1b600a){
return(_0x1b600a?_0x1b600a:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x2a28a4){
return _0x2a28a4?_0x2a28a4+'VisibilityState':'visibilityState';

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

},'focus':function(_0x54f0f4){
window['focus']&&_0x54f0f4&&window['focus']();

},'handleDelayedEvent':function(_0x4da6bb){
if(!this['hasView']()||'pause'===_0x4da6bb['type']||'pageHide'===_0x4da6bb['type']||'blur'===_0x4da6bb['type']||'focusout'===_0x4da6bb['type']){
if('blur'===_0x4da6bb['type']||'focusout'===_0x4da6bb['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x4da6bb);

}if('focus'===_0x4da6bb['type']||'focusin'===_0x4da6bb['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x4da6bb);

},'startDelayedEventHandler':function(_0x5e2392){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x4730ca){
this['handleDelayedEvent'](_0x4730ca);

}['bind'](this,_0x5e2392),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x5e2392):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x4de71f){
this['handleDelayedEvent'](_0x4de71f);

}['bind'](this,_0x5e2392),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x5e2392):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0xc21c5a){
this['handleDelayedEvent'](_0xc21c5a);

}['bind'](this,_0x5e2392),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x5e2392);

},'onChange':function(_0x266b90){
this['startDelayedEventHandler'](_0x266b90);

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

},'isSet':function(_0x278c51){
return null!==this['get'](_0x278c51);

},'initUnset':function(_0x179a69,_0x324190){
null===this['get'](_0x179a69)&&this['set'](_0x179a69,_0x324190);

},'get':function(_0x43f149){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x43f149));

}catch(_0x3e17d9){
return window['localStorage']['getItem'](_0x43f149);

}
},'getInt':function(_0x25453c){
return~~this['get'](_0x25453c);

},'getFloat':function(_0x2e2c24){
return parseFloat(this['get'](_0x2e2c24));

},'getBool':function(_0x27f95e){
return!!this['get'](_0x27f95e);

},'key':function(_0x53f538){
return this['isCapable']()?window['localStorage']['key'](_0x53f538):null;

},'set':function(_0x4c3a4b,_0x4245b5){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x4c3a4b,JSON['stringify'](_0x4245b5));

}catch(_0x2c3587){
console['log'](_0x2c3587);

}
},'setHighest':function(_0x395f80,_0x15b727){
_0x15b727>this['getFloat'](_0x395f80)&&this['set'](_0x395f80,_0x15b727);

},'remove':function(_0x1cfd03){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1cfd03);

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
for(var _0x9700e5 in this['bindings']){
this[_0x9700e5]=_0x9700e5;
for(var _0x308f45=0x0;
_0x308f45<this['bindings'][_0x9700e5]['length'];
_0x308f45++)ig['input']['bind'](this['bindings'][_0x9700e5][_0x308f45],_0x9700e5);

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
for(var _0x3070b1 in this['bindings']){
this[_0x3070b1]=_0x3070b1;
for(var _0x1eed92=0x0;
_0x1eed92<this['bindings'][_0x3070b1]['length'];
_0x1eed92++)ig['input']['bind'](this['bindings'][_0x3070b1][_0x1eed92],_0x3070b1);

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
var _0x3297e7=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x3297e7&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x3297e7;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x2e965d){
return'object'==typeof _0x2e965d?_0x2e965d['pressed']:0x1==_0x2e965d;

},'buttonDown':function(_0x53a0ed){
if(_0x53a0ed=this['bindings'][_0x53a0ed])this['states'][_0x53a0ed]=!0x0,this['downLocks'][_0x53a0ed]||(this['presses'][_0x53a0ed]=!0x0,this['downLocks'][_0x53a0ed]=!0x0);

},'buttonUp':function(_0x9532cc){
if((_0x9532cc=this['bindings'][_0x9532cc])&&this['downLocks'][_0x9532cc]&&!this['upLocks'][_0x9532cc])this['states'][_0x9532cc]=!0x1,this['releases'][_0x9532cc]=!0x0,this['upLocks'][_0x9532cc]=!0x0;

},'clearPressed':function(){
for(var _0x2588e2 in this['releases'])this['states'][_0x2588e2]=!0x1,this['downLocks'][_0x2588e2]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x1b9fdc,_0x1d3489){
this['bindings'][_0x1b9fdc]=_0x1d3489;

},'unbind':function(_0x270b61){
this['releases'][this['bindings'][_0x270b61]]=!0x0;
this['bindings'][_0x270b61]=null;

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

},'state':function(_0x5cf18e){
return this['states'][_0x5cf18e];

},'pressed':function(_0x5bcdbd){
return this['presses'][_0x5bcdbd];

},'released':function(_0x55871d){
return this['releases'][_0x55871d];

},'clamp':function(_0x4695d0,_0x1604d3,_0x1f5a7e){
return _0x4695d0<_0x1604d3?_0x1604d3:_0x4695d0>_0x1f5a7e?_0x1f5a7e:_0x4695d0;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x20475f in this['bindings']){
for(var _0x7b11c3=!0x1,_0x4d9a75=0x0;
_0x4d9a75<this['list']['length'];
_0x4d9a75++){
var _0x349dae=this['list'][_0x4d9a75];
if(_0x349dae&&_0x349dae['buttons']&&this['buttonPressed'](_0x349dae['buttons'][_0x20475f])){
_0x7b11c3=!0x0;
break;

}
}_0x7b11c3?this['buttonDown'](_0x20475f):this['buttonUp'](_0x20475f);

}for(_0x4d9a75=0x0;
_0x4d9a75<this['list']['length'];
_0x4d9a75++)if((_0x349dae=this['list'][_0x4d9a75])&&_0x349dae['axes']){
_0x20475f=_0x349dae['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x7b11c3=_0x349dae['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x3395c1=_0x349dae['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x349dae=_0x349dae['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x20475f)?0x0:_0x20475f;
this['leftStick']['y']+=isNaN(_0x7b11c3)?0x0:_0x7b11c3;
this['rightStick']['x']+=isNaN(_0x3395c1)?0x0:_0x3395c1;
this['rightStick']['y']+=isNaN(_0x349dae)?0x0:_0x349dae;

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
for(var _0x4fe246 in this['bindings'])for(var _0xe7f0db=0x0;
_0xe7f0db<this['bindings'][_0x4fe246]['length'];
_0xe7f0db++)ig['gamepadInput']['bind'](this['bindings'][_0x4fe246][_0xe7f0db],_0x4fe246);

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
for(var _0x102cd3=[],_0x426145=0x0;
_0x426145<ig['multitouchInput']['touches']['length'];
_0x426145++){
var _0x591ab4=ig['multitouchInput']['touches'][_0x426145];
_0x102cd3['push']({
'x':_0x591ab4['x'],'y':_0x591ab4['y']
});

}return _0x102cd3;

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

},'touchmove':function(_0x2adbfa){
if(ig['ua']['touchDevice']){
var _0x23162d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3add13=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x23162d=ig['system']['scale']*(_0x23162d/ ig['system']['realWidth']),_0x3add13=ig['system']['scale']*(_0x3add13/ ig['system']['realHeight']);
if(_0x2adbfa['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x2adbfa['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x29eab2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x29eab2=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1d7f3c=0x0;
_0x1d7f3c<_0x2adbfa['touches']['length'];
_0x1d7f3c++){
var _0x3efbb9=_0x2adbfa['touches'][_0x1d7f3c];
_0x3efbb9&&this['touches']['push']({
'x':(_0x3efbb9['clientX']-_0x29eab2['left'])/_0x23162d,'y':(_0x3efbb9['clientY']-_0x29eab2['top'])/_0x3add13
});

}
}else this['windowMove'](_0x2adbfa);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x468ae8){

}
},'touchdown':function(_0x835712){
var _0x2e233d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5a56ae=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2e233d=ig['system']['scale']*(_0x2e233d/ ig['system']['realWidth']),_0x5a56ae=ig['system']['scale']*(_0x5a56ae/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x835712);
else if(ig['ua']['touchDevice']&&_0x835712['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x835712['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x1649e8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1649e8=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2edca2=0x0;
_0x2edca2<_0x835712['touches']['length'];
_0x2edca2++){
var _0x10a591=_0x835712['touches'][_0x2edca2];
_0x10a591&&this['touches']['push']({
'x':(_0x10a591['clientX']-_0x1649e8['left'])/_0x2e233d,'y':(_0x10a591['clientY']-_0x1649e8['top'])/_0x5a56ae
});

}
}
},'touchup':function(_0x1fd580){
var _0x421622=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x421622=ig['system']['scale']*(_0x421622/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x1fd580);
else{
this['lastEventUp']=_0x1fd580;
var _0x4170c0={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4170c0=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x1fd580=(_0x1fd580['changedTouches'][0x0]['clientX']-_0x4170c0['left'])/_0x421622;
for(_0x421622=0x0;
_0x421622<this['touches']['length'];
_0x421622++)this['touches'][_0x421622]['x']>=_0x1fd580-0x28&&this['touches'][_0x421622]['x']<=_0x1fd580+0x28&&this['touches']['splice'](_0x421622,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x381b7e){

}
},'windowKeyDown':function(_0x16d977){
var _0x350a73=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xf3cdb3=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x350a73=ig['system']['scale']*(_0x350a73/ ig['system']['realWidth']),_0xf3cdb3=ig['system']['scale']*(_0xf3cdb3/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x461bbd={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x461bbd=ig['system']['canvas']['getBoundingClientRect']());
_0x16d977=_0x16d977['changedTouches']?_0x16d977['changedTouches']:[_0x16d977];
for(var _0x1e03a6=0x0;
_0x1e03a6<_0x16d977['length'];
++_0x1e03a6){
for(var _0x5bcde0=_0x16d977[_0x1e03a6],_0x5d4314='undefined'!=typeof _0x5bcde0['identifier']?_0x5bcde0['identifier']:'undefined'!=typeof _0x5bcde0['pointerId']?_0x5bcde0['pointerId']:0x1,_0x24ee2c=(_0x5bcde0['clientX']-_0x461bbd['left'])/_0x350a73,_0x5bcde0=(_0x5bcde0['clientY']-_0x461bbd['top'])/_0xf3cdb3,_0x33d175=0x0;
_0x33d175<this['touches']['length'];
++_0x33d175)this['touches'][_0x33d175]['identifier']==_0x5d4314&&this['touches']['splice'](_0x33d175,0x1);
this['touches']['push']({
'x':_0x24ee2c,'y':_0x5bcde0,'identifier':_0x5d4314
});

}for(_0x350a73=0x0;
_0x350a73<this['touches']['length'];
_0x350a73++);

}
},'windowKeyUp':function(_0x381a68){
_0x381a68='undefined'!=typeof _0x381a68['identifier']?_0x381a68['identifier']:'undefined'!=typeof _0x381a68['pointerId']?_0x381a68['pointerId']:0x1;
for(var _0x370b7b=0x0;
_0x370b7b<this['touches']['length'];
++_0x370b7b)this['touches'][_0x370b7b]['identifier']==_0x381a68&&this['touches']['splice'](_0x370b7b,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x8254a4){

}
},'windowMove':function(_0x331fcb){
var _0x5d35c8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x108d8d=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5d35c8=ig['system']['scale']*(_0x5d35c8/ ig['system']['realWidth']),_0x108d8d=ig['system']['scale']*(_0x108d8d/ ig['system']['realHeight']),_0x5958d4={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5958d4=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x74f15a='undefined'!=typeof _0x331fcb['identifier']?_0x331fcb['identifier']:'undefined'!=typeof _0x331fcb['pointerId']?_0x331fcb['pointerId']:0x1,_0x5431ee=0x0;
_0x5431ee<this['touches']['length'];
++_0x5431ee)if(this['touches'][_0x5431ee]['identifier']==_0x74f15a){
var _0x156d2b=(_0x331fcb['clientY']-_0x5958d4['top'])/_0x108d8d;
this['touches'][_0x5431ee]['x']=(_0x331fcb['clientX']-_0x5958d4['left'])/_0x5d35c8;
this['touches'][_0x5431ee]['y']=_0x156d2b;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x209610){

}
},'clear':function(){
for(var _0x272d09=0x0;
_0x272d09<this['released']['length'];
++_0x272d09)this['released'][_0x272d09]&&(this['released']['splice'](_0x272d09,0x1),_0x272d09--);

},'pollMultitouch':function(_0xc9f5f){
!this['multitouchCapable']&&0x1<_0xc9f5f&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x3730b5,_0xe91a89){
for(var _0x29ff36=0x0;
_0x29ff36<_0xe91a89['length'];
_0x29ff36++)for(var _0x583464=0x0;
_0x583464<_0x3730b5['length'];
_0x583464++)_0x3730b5[_0x583464]['identifier']===_0xe91a89[_0x29ff36]['identifier']&&(_0x3730b5['splice'](_0x583464,0x1),_0x583464--);

},'updateSizeProperties':function(){
var _0x1be5e0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x15c054=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x1be5e0/ ig['system']['realWidth']);
this['scaleY']=ig['system']['scale']*(_0x15c054/ ig['system']['realHeight']);

},'upgrade':function(_0x51590e,_0x4a09ed,_0x2c4124){
var _0x581518={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x581518=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4ba1ae=(_0x2c4124['clientX']-_0x581518['left'])/this['scaleX'],_0x581518=(_0x2c4124['clientY']-_0x581518['top'])/this['scaleY'],_0x17f123=0x0;
_0x17f123<_0x51590e['length'];
_0x17f123++)if(void 0x0!==typeof _0x51590e[_0x17f123]['identifier']&&void 0x0!==typeof _0x2c4124['identifier']&&_0x2c4124['identifier']===_0x51590e[_0x17f123]['identifier']){
_0x51590e['splice'](_0x17f123,0x1);
_0x4a09ed['push']({
'identifier':_0x2c4124['identifier'],'x':_0x4ba1ae,'y':_0x581518
});
break;

}
},'updateArray':function(_0x406d76,_0x5b4c02){
var _0x48178e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x48178e=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2670bf=(_0x5b4c02['clientX']-_0x48178e['left'])/this['scaleX'],_0x48178e=(_0x5b4c02['clientY']-_0x48178e['top'])/this['scaleY'],_0x1d9963=0x0;
_0x1d9963<_0x406d76['length'];
_0x1d9963++)if(void 0x0!==typeof _0x406d76[_0x1d9963]['identifier']&&void 0x0!==typeof _0x5b4c02['identifier']&&_0x5b4c02['identifier']===_0x406d76[_0x1d9963]['identifier']){
_0x406d76[_0x1d9963]['x']=_0x2670bf;
_0x406d76[_0x1d9963]['y']=_0x48178e;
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

},'initUnset':function(_0x70a6de,_0xa3f950){
null===this['get'](_0x70a6de)&&this['set'](_0x70a6de,_0xa3f950);

},'set':function(_0x4f17cb,_0x43aded){
this['tempData'][_0x4f17cb]=JSON['stringify'](_0x43aded);

},'setHighest':function(_0x13e01d,_0x331f24){
_0x331f24>this['getFloat'](_0x13e01d)&&this['set'](_0x13e01d,_0x331f24);

},'get':function(_0x4f96ce){
return'undefined'==typeof this['tempData'][_0x4f96ce]?null:JSON['parse'](this['tempData'][_0x4f96ce]);

},'getInt':function(_0x46ad17){
return~~this['get'](_0x46ad17);

},'getFloat':function(_0x45a4be){
return parseFloat(this['get'](_0x45a4be));

},'getBool':function(_0x329eeb){
return!!this['get'](_0x329eeb);

},'isSet':function(_0x3edcb3){
return null!==this['get'](_0x3edcb3);

},'remove':function(_0x575967){
delete this['tempData'][_0x575967];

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

}catch(_0x32c86c){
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

},'press':function(_0x56ff44){
return ig['input']['pressed'](_0x56ff44)||this['gamepad']&&this['gamepad']['press'](_0x56ff44)?!0x0:!0x1;

},'held':function(_0x12e0c3){
return ig['input']['state'](_0x12e0c3)||this['gamepad']&&this['gamepad']['state'](_0x12e0c3)?!0x0:!0x1;

},'release':function(_0x926a80){
return ig['input']['released'](_0x926a80)||this['gamepad']&&this['gamepad']['released'](_0x926a80)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x1ce68a,_0x33e5d3,_0xd1cc2d,_0x33aa03,_0x515fd2){
return _0x1ce68a['x']>_0x33e5d3+_0x33aa03||_0x1ce68a['x']<_0x33e5d3||_0x1ce68a['y']>_0xd1cc2d+_0x515fd2||_0x1ce68a['y']<_0xd1cc2d?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x5b146a){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x13283e){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x13283e):null;

},'storageGet':function(_0x47bd7b){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x47bd7b):null;

},'storageSet':function(_0x169764,_0x17711e){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x169764,_0x17711e):null;

},'assert':function(_0x189320,_0x51e7c9,_0x5a4685){
if(_0x51e7c9!==_0x5a4685)throw'actualValue:'+_0x51e7c9+'\x20not\x20equal\x20to\x20testValue:'+_0x5a4685+'\x20at\x20'+_0x189320;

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
var _0x444666=this['storage']['get'](this['storageName']);
if(null===_0x444666||'undefined'===typeof _0x444666)_0x444666=this['initData']();
for(var _0x726562 in _0x444666)this['sessionData'][_0x726562]=_0x444666[_0x726562];
this['storage']['set'](this['storageName'],_0x444666);

};
ig['Game']['prototype']['saveAll']=function(){
var _0xf45ef0=this['storage']['get'](this['storageName']),_0x6807d4;
for(_0x6807d4 in _0xf45ef0)_0xf45ef0[_0x6807d4]=this['sessionData'][_0x6807d4];
this['storage']['set'](this['storageName'],_0xf45ef0);

};
ig['Game']['prototype']['load']=function(_0x45977d){
return this['storage']['get'](this['storageName'])[_0x45977d];

};
ig['Game']['prototype']['save']=function(_0x3db9c3,_0x1175f9){
var _0x4a64e6=this['storage']['get'](this['storageName']);
_0x4a64e6[_0x3db9c3]=_0x1175f9;
this['storage']['set'](this['storageName'],_0x4a64e6);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','resources':[new ig['Image']('media/graphics/backgrounds/grey-bg.png'),new ig['Image']('media/graphics/sprites/ingame.png')],'loadAssets':[{
'type':'image','name':'title-en','path':'media/graphics/sprites/title.png'
},{
'type':'image','name':'bg-en','path':'media/graphics/sprites/bg.png'
},{
'type':'image','name':'popup-en','path':'media/graphics/sprites/popupborder.png'
},{
'type':'image','name':'popup-en1','path':'media/graphics/sprites/popupborder1.png'
},{
'type':'image','name':'result-en','path':'media/graphics/sprites/result-ox-bg.png'
},{
'type':'json','name':'ingame'
}],'_unloadedAtlas':[],'bg':new ig['Image']('media/graphics/sprites/bg.png'),'logo':new ig['Image']('media/graphics/sprites/title.png'),'loadBg':new ig['Image']('media/graphics/loading/loading-bg.png'),'loadBar':new ig['Image']('media/graphics/loading/loading-bar.png'),'init':function(_0x5537d0,_0x135032){
for(var _0x561c43=0x0;
_0x561c43<this['loadAssets']['length'];
_0x561c43++){
var _0x2202b8=this['loadAssets'][_0x561c43];
_0x2202b8['loaded']=!0x1;
this['_unloadedAtlas']['push'](_0x2202b8);

}this['parent'](_0x5537d0,_0x135032);
ig['apiHandler']['run']('MJSPreroll');

},'load':function(){
ig['system']['clear']('#000');
if(!this['resources']['length']){
if(!this['loadAssets']['length']){
this['end']();
return;

}this['loadingAssets']();

}for(var _0x1118a1=0x0;
_0x1118a1<this['resources']['length'];
_0x1118a1++)this['loadResource'](this['resources'][_0x1118a1]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);
this['draw']();

},'tapToStartDiv':function(_0x2d6131){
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
\x20font-family:\x20'+fonts['font1']+';
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x18af5e){
console['log'](_0x18af5e);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x2d6131&&_0x2d6131();

});

}
},'_loadCallback':function(_0x65bca2,_0x2fe9e0){
if(_0x2fe9e0){
for(var _0x1aa4fe=_0x65bca2['split']('.'),_0x279d4d='',_0x229925=0x0;
_0x229925<_0x1aa4fe['length']-0x1;
_0x229925++)_0x279d4d+=_0x1aa4fe[_0x229925];
_0x279d4d=_0x279d4d['split']('/');
_0x279d4d=_0x279d4d[_0x279d4d['length']-0x1];
imgCache[_0x279d4d]?imgCache[_0x279d4d]['path']['img']=_0x65bca2:(imgCache[_0x279d4d]={
'path':{
'img':'','json':''
}
},_0x229925=_0x1aa4fe[_0x1aa4fe['length']-0x1],'png'==_0x229925||'PNG'==_0x229925||'jpg'==_0x229925||'JPG'==_0x229925?imgCache[_0x279d4d]['path']['img']=_0x65bca2:imgCache[_0x279d4d]['path'][_0x1aa4fe[_0x1aa4fe['length']-0x1]]=_0x65bca2);
this['_unloaded']['erase'](_0x65bca2);

}else throw'Failed\x20to\x20load\x20resource:\x20'+_0x65bca2;
this['status']=0x1-(this['_unloaded']['length']+this['_unloadedAtlas']['length'])/(this['resources']['length']+this['loadAssets']['length']);
0x0==this['_unloaded']['length']&&this['loadingAssets']();

},'loadingAssets':function(){
for(var _0x29f251=0x0;
_0x29f251<this['loadAssets']['length'];
_0x29f251++){
var _0x406e66=this['loadAssets'][_0x29f251],_0xc510d6=null;
'image'==_0x406e66['type']?_0xc510d6=this['imgLoaded']['bind'](this):'json'==_0x406e66['type']&&(_0x406e66['path']='',_0xc510d6=this['jsonLoaded']['bind'](this));
ig['Asset'][_0x406e66['type']](_0x406e66['name'],_0x406e66['path'],_0xc510d6);

}this['loadAssets']['length']||this['end']();

},'jsonLoaded':function(_0x588201,_0x228758){
if(_0x588201){
for(var _0x942208=0x0;
_0x942208<this['_unloadedAtlas']['length'];
_0x942208++)_0x588201=this['_unloadedAtlas'][_0x942208],_0x588201['name']==_0x228758&&(this['_unloadedAtlas'][_0x942208]['loaded']=!0x0);
console['log']('Json\x20Loaded');

}else throw'Failed\x20to\x20load\x20atlas:\x20'+_0x228758;
this['checkUnloadedAtlas']();

},'imgLoaded':function(_0x343b74,_0x2aeb3e){
if(_0x2aeb3e)for(var _0x223d3b=0x0;
_0x223d3b<this['_unloadedAtlas']['length'];
_0x223d3b++)this['_unloadedAtlas'][_0x223d3b]['path']==_0x343b74&&(this['_unloadedAtlas'][_0x223d3b]['loaded']=!0x0);
else throw'Failed\x20to\x20load\x20image:\x20'+_0x343b74;
imageCache[_0x343b74]||(imageCache[_0x343b74]=ig['Image']['cache'][_0x343b74]);
this['checkUnloadedAtlas']();

},'checkUnloadedAtlas':function(){
for(var _0x4f7a1c=0x0,_0x3eb5f7=0x0;
_0x3eb5f7<this['_unloadedAtlas']['length'];
_0x3eb5f7++)this['_unloadedAtlas'][_0x3eb5f7]['loaded']&&_0x4f7a1c++;
this['status']=0x1-(this['_unloaded']['length']+(this['_unloadedAtlas']['length']-_0x4f7a1c))/(this['resources']['length']+this['loadAssets']['length']);
_0x4f7a1c==this['loadAssets']['length']&&setTimeout(this['end']['bind'](this),0xfa);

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
var _0x486201=ig['system']['context'],_0x4a8963=ig['system']['width'],_0x597948=ig['system']['height'],_0x8b4fba=_0x4a8963/0x2;
_0x486201['save']();
_0x486201['fillStyle']='red';
_0x486201['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x506fc8=0x1;
_0x597948>_0x4a8963&&(_0x506fc8=1.5);
_0x486201['save']();
_0x486201['translate'](ig['system']['getDrawPos'](_0x8b4fba),ig['system']['getDrawPos'](0x0));
_0x486201['scale'](_0x506fc8,_0x506fc8);
this['bg']['draw'](-this['bg']['width']/0x2,0x0);
_0x486201['restore']();
var _0x506fc8=0.1*_0x597948,_0x55f90c=0x1,_0x4fa0a2=0x1;
_0x597948>_0x4a8963&&(_0x55f90c=0.7,_0x506fc8=0.3*_0x597948,_0x4fa0a2=0.7);
_0x4a8963=_0x506fc8+this['logo']['height']*_0x55f90c+0x3c;
_0x486201['save']();
_0x486201['translate'](ig['system']['getDrawPos'](_0x8b4fba),ig['system']['getDrawPos'](_0x506fc8));
_0x486201['scale'](_0x55f90c,_0x55f90c);
this['logo']['draw'](-this['logo']['width']/0x2,0x0);
_0x486201['restore']();
_0x486201['font']='30px\x20'+fonts['font1'];
_0x486201['textAlign']='center';
_0x486201['fillStyle']='black';
_0x486201['fillText']('',_0x8b4fba,_0x4a8963+0x18);
_0x486201['save']();
_0x486201['translate'](ig['system']['getDrawPos'](_0x8b4fba),ig['system']['getDrawPos'](_0x4a8963+0x1e+0xa));
_0x486201['scale'](_0x4fa0a2,_0x4fa0a2);
_0x8b4fba=-(this['loadBg']['width']/0x2);
this['loadBg']['draw'](_0x8b4fba,0x0);
this['loadBar']['draw'](_0x8b4fba,0x2,0x0,0x0,this['_drawStatus']*this['loadBar']['width'],this['loadBar']['height']);
_0x486201['restore']();
_0x486201['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1d73f8){
for(var _0x983065=0x0;
_0x983065<this['length'];
++_0x983065)if(this[_0x983065]===_0x1d73f8)return _0x983065;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x34ec0a=[],_0x180ee9=0x0;
_0x180ee9<this['tweens']['length'];
_0x180ee9++)this['tweens'][_0x180ee9]['update'](),this['tweens'][_0x180ee9]['complete']||_0x34ec0a['push'](this['tweens'][_0x180ee9]);
this['tweens']=_0x34ec0a;

}
};
ig['Entity']['prototype']['tween']=function(_0x2f3176,_0x2c7d32,_0x5c8f0b){
_0x2f3176=new ig['Tween'](this,_0x2f3176,_0x2c7d32,_0x5c8f0b);
this['tweens']['push'](_0x2f3176);
return _0x2f3176;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x38c26b=0x0;
_0x38c26b<this['tweens']['length'];
_0x38c26b++)this['tweens'][_0x38c26b]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x5e4463=0x0;
_0x5e4463<this['tweens']['length'];
_0x5e4463++)this['tweens'][_0x5e4463]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x4f89d5){
for(var _0x19e160=0x0;
_0x19e160<this['tweens']['length'];
_0x19e160++)this['tweens'][_0x19e160]['stop'](_0x4f89d5);

};
ig['Tween']=function(_0xe0eeb4,_0x28ac70,_0x257357,_0x1bbf01){
var _0x96b8ca={

},_0x15bfb6={

},_0x438758={

},_0x4cbc90=0x0,_0xefca0e=!0x1,_0x3bad5a=!0x1,_0x1924e6=!0x1;
this['duration']=_0x257357;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x1bbf01);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x3072f9){
_0x1924e6=_0x3072f9;

};
this['initEnd']=function(_0x5d61a3,_0x4cc287,_0x4fe6cb){
if('object'!==typeof _0x4cc287[_0x5d61a3])_0x4fe6cb[_0x5d61a3]=_0x4cc287[_0x5d61a3];
else for(subprop in _0x4cc287[_0x5d61a3])_0x4fe6cb[_0x5d61a3]||(_0x4fe6cb[_0x5d61a3]={

}),this['initEnd'](subprop,_0x4cc287[_0x5d61a3],_0x4fe6cb[_0x5d61a3]);

};
this['initStart']=function(_0x4a7aba,_0x556d3d,_0x151792,_0x36f982){
if('object'!==typeof _0x151792[_0x4a7aba])'undefined'!==typeof _0x556d3d[_0x4a7aba]&&(_0x36f982[_0x4a7aba]=_0x151792[_0x4a7aba]);
else for(subprop in _0x151792[_0x4a7aba])_0x36f982[_0x4a7aba]||(_0x36f982[_0x4a7aba]={

}),'undefined'!==typeof _0x556d3d[_0x4a7aba]&&this['initStart'](subprop,_0x556d3d[_0x4a7aba],_0x151792[_0x4a7aba],_0x36f982[_0x4a7aba]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x4cbc90=0x0;
-0x1==_0xe0eeb4['tweens']['indexOf'](this)&&_0xe0eeb4['tweens']['push'](this);
_0x3bad5a=!0x0;
_0xefca0e=new ig['Timer']();
for(var _0xdbab0f in _0x28ac70)this['initEnd'](_0xdbab0f,_0x28ac70,_0x15bfb6);
for(_0xdbab0f in _0x15bfb6)this['initStart'](_0xdbab0f,_0x15bfb6,_0xe0eeb4,_0x96b8ca),this['initDelta'](_0xdbab0f,_0x438758,_0xe0eeb4,_0x15bfb6);

};
this['initDelta']=function(_0x5a3514,_0x43de79,_0x48effd,_0x1ab2dc){
if('object'!==typeof _0x1ab2dc[_0x5a3514])_0x43de79[_0x5a3514]=_0x1ab2dc[_0x5a3514]-_0x48effd[_0x5a3514];
else for(subprop in _0x1ab2dc[_0x5a3514])_0x43de79[_0x5a3514]||(_0x43de79[_0x5a3514]={

}),this['initDelta'](subprop,_0x43de79[_0x5a3514],_0x48effd[_0x5a3514],_0x1ab2dc[_0x5a3514]);

};
this['propUpdate']=function(_0x7fa914,_0x158d88,_0xd5b5c4,_0x5563c1,_0x5be594){
if('object'!==typeof _0xd5b5c4[_0x7fa914])_0x158d88[_0x7fa914]='undefined'!=typeof _0xd5b5c4[_0x7fa914]?_0xd5b5c4[_0x7fa914]+_0x5563c1[_0x7fa914]*_0x5be594:_0x158d88[_0x7fa914];
else for(subprop in _0xd5b5c4[_0x7fa914])this['propUpdate'](subprop,_0x158d88[_0x7fa914],_0xd5b5c4[_0x7fa914],_0x5563c1[_0x7fa914],_0x5be594);

};
this['propSet']=function(_0x5d0e97,_0x237eed,_0x311fe4){
if('object'!==typeof _0x237eed[_0x5d0e97])_0x311fe4[_0x5d0e97]=_0x237eed[_0x5d0e97];
else for(subprop in _0x237eed[_0x5d0e97])_0x311fe4[_0x5d0e97]||(_0x311fe4[_0x5d0e97]={

}),this['propSet'](subprop,_0x237eed[_0x5d0e97],_0x311fe4[_0x5d0e97]);

};
this['update']=function(){
if(!_0x3bad5a)return!0x1;
if(this['delay']){
if(_0xefca0e['delta']()<this['delay'])return;
this['delay']=0x0;
_0xefca0e['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x3d6198=(_0xefca0e['delta']()+_0x4cbc90)/this['duration'],_0x3d6198=0x1<_0x3d6198?0x1:_0x3d6198,_0x5ac928=this['easing'](_0x3d6198);
for(property in _0x438758)this['propUpdate'](property,_0xe0eeb4,_0x96b8ca,_0x438758,_0x5ac928);
if(0x1<=_0x3d6198){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x1924e6&&_0x1924e6['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x96b8ca)this['propSet'](property,_0x96b8ca,_0xe0eeb4);
_0x4cbc90=0x0;
_0xefca0e['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x3d6198={

};
_0x5ac928={

};
ig['merge'](_0x3d6198,_0x15bfb6);
ig['merge'](_0x5ac928,_0x96b8ca);
ig['merge'](_0x96b8ca,_0x3d6198);
ig['merge'](_0x15bfb6,_0x5ac928);
for(property in _0x15bfb6)this['initDelta'](property,_0x438758,_0xe0eeb4,_0x15bfb6);
_0x4cbc90=0x0;
_0xefca0e['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0xefca0e&&_0xefca0e['delta']&&(_0x4cbc90+=_0xefca0e['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0xefca0e&&_0xefca0e['reset']&&_0xefca0e['reset']();

};
this['stop']=function(_0x52dc2f){
_0x52dc2f&&(this['loop']=this['complete']=this['paused']=!0x1,_0x4cbc90+=_0x257357,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x266a3d){
return _0x266a3d;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x1c706b){
return _0x1c706b*_0x1c706b;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x39190e){
return-_0x39190e*(_0x39190e-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x3d8a0d){
return 0x1>(_0x3d8a0d*=0x2)?0.5*_0x3d8a0d*_0x3d8a0d:-0.5*(--_0x3d8a0d*(_0x3d8a0d-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0xe5d2ed){
return _0xe5d2ed*_0xe5d2ed*_0xe5d2ed;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x492d67){
return--_0x492d67*_0x492d67*_0x492d67+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x415226){
return 0x1>(_0x415226*=0x2)?0.5*_0x415226*_0x415226*_0x415226:0.5*((_0x415226-=0x2)*_0x415226*_0x415226+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x1a30c8){
return _0x1a30c8*_0x1a30c8*_0x1a30c8*_0x1a30c8;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x2c323c){
return-(--_0x2c323c*_0x2c323c*_0x2c323c*_0x2c323c-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x21bb13){
return 0x1>(_0x21bb13*=0x2)?0.5*_0x21bb13*_0x21bb13*_0x21bb13*_0x21bb13:-0.5*((_0x21bb13-=0x2)*_0x21bb13*_0x21bb13*_0x21bb13-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x51fff2){
return _0x51fff2*_0x51fff2*_0x51fff2*_0x51fff2*_0x51fff2;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x37c632){
return(_0x37c632-=0x1)*_0x37c632*_0x37c632*_0x37c632*_0x37c632+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x578b86){
return 0x1>(_0x578b86*=0x2)?0.5*_0x578b86*_0x578b86*_0x578b86*_0x578b86*_0x578b86:0.5*((_0x578b86-=0x2)*_0x578b86*_0x578b86*_0x578b86*_0x578b86+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x385146){
return-Math['cos'](_0x385146*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x5d7700){
return Math['sin'](_0x5d7700*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x322b37){
return-0.5*(Math['cos'](Math['PI']*_0x322b37)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x35939d){
return 0x0==_0x35939d?0x0:Math['pow'](0x2,0xa*(_0x35939d-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x5b9a26){
return 0x1==_0x5b9a26?0x1:-Math['pow'](0x2,-0xa*_0x5b9a26)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x36bd72){
return 0x0==_0x36bd72?0x0:0x1==_0x36bd72?0x1:0x1>(_0x36bd72*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x36bd72-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x36bd72-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x599c8d){
return-(Math['sqrt'](0x1-_0x599c8d*_0x599c8d)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0xdba2cf){
return Math['sqrt'](0x1- --_0xdba2cf*_0xdba2cf);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x153b01){
return 0x1>(_0x153b01/=0.5)?-0.5*(Math['sqrt'](0x1-_0x153b01*_0x153b01)-0x1):0.5*(Math['sqrt'](0x1-(_0x153b01-=0x2)*_0x153b01)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x3f6310){
var _0x4704c8,_0x46a7db=0.1,_0x46fdee=0.4;
if(0x0==_0x3f6310)return 0x0;
if(0x1==_0x3f6310)return 0x1;
_0x46fdee||(_0x46fdee=0.3);
!_0x46a7db||0x1>_0x46a7db?(_0x46a7db=0x1,_0x4704c8=_0x46fdee/0x4):_0x4704c8=_0x46fdee/(0x2*Math['PI'])*Math['asin'](0x1/_0x46a7db);
return-(_0x46a7db*Math['pow'](0x2,0xa*(_0x3f6310-=0x1))*Math['sin'](0x2*(_0x3f6310-_0x4704c8)*Math['PI']/_0x46fdee));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x1ec269){
var _0x2f94bb,_0x54bf92=0.1,_0x386136=0.4;
if(0x0==_0x1ec269)return 0x0;
if(0x1==_0x1ec269)return 0x1;
_0x386136||(_0x386136=0.3);
!_0x54bf92||0x1>_0x54bf92?(_0x54bf92=0x1,_0x2f94bb=_0x386136/0x4):_0x2f94bb=_0x386136/(0x2*Math['PI'])*Math['asin'](0x1/_0x54bf92);
return _0x54bf92*Math['pow'](0x2,-0xa*_0x1ec269)*Math['sin'](0x2*(_0x1ec269-_0x2f94bb)*Math['PI']/_0x386136)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x41efb0){
var _0x42658a,_0x274bb7=0.1,_0x5175d9=0.4;
if(0x0==_0x41efb0)return 0x0;
if(0x1==_0x41efb0)return 0x1;
_0x5175d9||(_0x5175d9=0.3);
!_0x274bb7||0x1>_0x274bb7?(_0x274bb7=0x1,_0x42658a=_0x5175d9/0x4):_0x42658a=_0x5175d9/(0x2*Math['PI'])*Math['asin'](0x1/_0x274bb7);
return 0x1>(_0x41efb0*=0x2)?-0.5*_0x274bb7*Math['pow'](0x2,0xa*(_0x41efb0-=0x1))*Math['sin'](0x2*(_0x41efb0-_0x42658a)*Math['PI']/_0x5175d9):0.5*_0x274bb7*Math['pow'](0x2,-0xa*(_0x41efb0-=0x1))*Math['sin'](0x2*(_0x41efb0-_0x42658a)*Math['PI']/_0x5175d9)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x2c4d91){
return _0x2c4d91*_0x2c4d91*(2.70158*_0x2c4d91-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0xc221a6){
return(_0xc221a6-=0x1)*_0xc221a6*(2.70158*_0xc221a6+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x304bde){
return 0x1>(_0x304bde*=0x2)?0.5*_0x304bde*_0x304bde*(3.5949095*_0x304bde-2.5949095):0.5*((_0x304bde-=0x2)*_0x304bde*(3.5949095*_0x304bde+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x4f310c){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x4f310c);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x595248){
return(_0x595248/=0x1)<0x1/2.75?7.5625*_0x595248*_0x595248:_0x595248<0x2/2.75?7.5625*(_0x595248-=1.5/2.75)*_0x595248+0.75:_0x595248<2.5/2.75?7.5625*(_0x595248-=2.25/2.75)*_0x595248+0.9375:7.5625*(_0x595248-=2.625/2.75)*_0x595248+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x518c46){
return 0.5>_0x518c46?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x518c46):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x518c46-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x55764e,_0x19a023){
var _0x497b53=_0x55764e['length']-0x1,_0x5a364f=_0x497b53*_0x19a023,_0x3a150b=Math['floor'](_0x5a364f),_0x4a8b81=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x19a023?_0x4a8b81(_0x55764e[0x0],_0x55764e[0x1],_0x5a364f):0x1<_0x19a023?_0x4a8b81(_0x55764e[_0x497b53],_0x55764e[_0x497b53-0x1],_0x497b53-_0x5a364f):_0x4a8b81(_0x55764e[_0x3a150b],_0x55764e[_0x3a150b+0x1>_0x497b53?_0x497b53:_0x3a150b+0x1],_0x5a364f-_0x3a150b);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x54ba55){
this['standing']=!0x1;
_0x54ba55['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x54ba55['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x54ba55['collision']['slope']){
var _0x50c615=_0x54ba55['collision']['slope'];
if(0x0<this['bounciness']){
var _0x549d81=this['vel']['x']*_0x50c615['nx']+this['vel']['y']*_0x50c615['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x50c615['nx']*_0x549d81)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x50c615['ny']*_0x549d81)*this['bounciness'];

}else _0x549d81=(this['vel']['x']*_0x50c615['x']+this['vel']['y']*_0x50c615['y'])/(_0x50c615['x']*_0x50c615['x']+_0x50c615['y']*_0x50c615['y']),this['vel']['x']=_0x50c615['x']*_0x549d81,this['vel']['y']=_0x50c615['y']*_0x549d81,_0x50c615=Math['atan2'](_0x50c615['x'],_0x50c615['y']),_0x50c615>this['slopeStanding']['min']&&_0x50c615<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x54ba55['pos']['x'];
this['pos']['y']=_0x54ba55['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xeebbfc){
for(var _0x565eb9=0x0;
_0x565eb9<this['length'];
++_0x565eb9)if(this[_0x565eb9]===_0xeebbfc)return _0x565eb9;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0xe10051){
this['_tweens']['push'](_0xe10051);

},'remove':function(_0x1c1e56){
_0x1c1e56=this['_tweens']['indexOf'](_0x1c1e56);
-0x1!==_0x1c1e56&&this['_tweens']['splice'](_0x1c1e56,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x2a8cb2=0x0,_0x5dd79f=null;
_0x2a8cb2<this['_tweens']['length'];
)_0x5dd79f=this['_tweens'][_0x2a8cb2],_0x5dd79f['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x5dd79f),_0x5dd79f['pause']()),_0x2a8cb2++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x35f33b=0x0;
_0x35f33b<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x35f33b]['resume'](),_0x35f33b++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0xbf5c25,_0x344f80){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x3fb82d=0x0;
for(_0xbf5c25=void 0x0!==_0xbf5c25?_0xbf5c25:ig['game']['tweens']['now']();
_0x3fb82d<this['_tweens']['length'];
)this['_tweens'][_0x3fb82d]['update'](_0xbf5c25)||_0x344f80?_0x3fb82d++:this['_tweens']['splice'](_0x3fb82d,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x276196){
this['_object']=_0x276196;

},'to':function(_0x1b8bce,_0x42965d){
this['_valuesEnd']=_0x1b8bce;
void 0x0!==_0x42965d&&(this['_duration']=_0x42965d);
return this;

},'start':function(_0x3814b9){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x3814b9?_0x3814b9:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x551826 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x551826]instanceof Array){
if(0x0===this['_valuesEnd'][_0x551826]['length'])continue;
this['_valuesEnd'][_0x551826]=[this['_object'][_0x551826]]['concat'](this['_valuesEnd'][_0x551826]);

}void 0x0!==this['_object'][_0x551826]&&(this['_valuesStart'][_0x551826]=this['_object'][_0x551826],!0x1===this['_valuesStart'][_0x551826]instanceof Array&&(this['_valuesStart'][_0x551826]*=0x1),this['_valuesStartRepeat'][_0x551826]=this['_valuesStart'][_0x551826]||0x0);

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
var _0x232197=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x232197;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x45ad78=0x0,_0x24ce71=this['_chainedTweens']['length'];
_0x45ad78<_0x24ce71;
_0x45ad78++)this['_chainedTweens'][_0x45ad78]['stop']();

},'delay':function(_0x44ebb8){
this['_delayTime']=_0x44ebb8;
return this;

},'repeat':function(_0x1bb7cf){
this['_repeat']=_0x1bb7cf;
return this;

},'repeatDelay':function(_0x1bc550){
this['_repeatDelayTime']=_0x1bc550;
return this;

},'yoyo':function(_0x3fb1e0){
this['_yoyo']=_0x3fb1e0;
return this;

},'easing':function(_0x473549){
this['_easingFunction']=_0x473549;
return this;

},'interpolation':function(_0x356903){
this['_interpolationFunction']=_0x356903;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x5706c4){
this['_onStartCallback']=_0x5706c4;
return this;

},'onUpdate':function(_0x266bb3){
this['_onUpdateCallback']=_0x266bb3;
return this;

},'onComplete':function(_0x2ec537){
this['_onCompleteCallback']=_0x2ec537;
return this;

},'onStop':function(_0x55accf){
this['_onStopCallback']=_0x55accf;
return this;

},'onPause':function(_0x11d2a3){
this['_onPauseCallback']=_0x11d2a3;
return this;

},'onResume':function(_0x1ce86f){
this['_onResumeCallback']=_0x1ce86f;
return this;

},'update':function(_0xeb91c9){
var _0x26113b,_0x5e08e5,_0x7397e;
if(_0xeb91c9<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x5e08e5=(_0xeb91c9-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x5e08e5=0x1<_0x5e08e5?0x1:_0x5e08e5;
_0x7397e=this['_easingFunction'](_0x5e08e5);
for(_0x26113b in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x26113b]){
var _0x304c3e=this['_valuesStart'][_0x26113b]||0x0,_0x396d5f=this['_valuesEnd'][_0x26113b];
_0x396d5f instanceof Array?this['_object'][_0x26113b]=this['_interpolationFunction'](_0x396d5f,_0x7397e):('string'===typeof _0x396d5f&&(_0x396d5f='+'===_0x396d5f['charAt'](0x0)||'-'===_0x396d5f['charAt'](0x0)?_0x304c3e+parseFloat(_0x396d5f):parseFloat(_0x396d5f)),'number'===typeof _0x396d5f&&(this['_object'][_0x26113b]=_0x304c3e+(_0x396d5f-_0x304c3e)*_0x7397e));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x7397e);
if(0x1===_0x5e08e5)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x26113b in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x26113b]&&(this['_valuesStartRepeat'][_0x26113b]=_valuesStartRepeat[_0x26113b]+parseFloat(_valuesEnd[_0x26113b])),this['_yoyo']&&(_0x5e08e5=this['_valuesStartRepeat'][_0x26113b],this['_valuesStartRepeat'][_0x26113b]=this['_valuesEnd'][_0x26113b],this['_valuesEnd'][_0x26113b]=_0x5e08e5),this['_valuesStart'][_0x26113b]=this['_valuesStartRepeat'][_0x26113b];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0xeb91c9+this['_repeatDelayTime']:_0xeb91c9+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0xeb91c9=0x0;
for(_0x26113b=this['_chainedTweens']['length'];
_0xeb91c9<_0x26113b;
_0xeb91c9++)this['_chainedTweens'][_0xeb91c9]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x5a866f=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x3673d5,_0x59b36f){
var _0x3b4839=_0x3673d5['length']-0x1,_0x3fce5e=_0x3b4839*_0x59b36f,_0x1f358=Math['floor'](_0x3fce5e),_0x302c32=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x59b36f?_0x302c32(_0x3673d5[0x0],_0x3673d5[0x1],_0x3fce5e):0x1<_0x59b36f?_0x302c32(_0x3673d5[_0x3b4839],_0x3673d5[_0x3b4839-0x1],_0x3b4839-_0x3fce5e):_0x302c32(_0x3673d5[_0x1f358],_0x3673d5[_0x1f358+0x1>_0x3b4839?_0x3b4839:_0x1f358+0x1],_0x3fce5e-_0x1f358);

},'Bezier':function(_0x5d14e9,_0x5e46b3){
for(var _0x41a4d3=0x0,_0x538cd4=_0x5d14e9['length']-0x1,_0x7b3d6f=Math['pow'],_0x5c550a=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x33fad7=0x0;
_0x33fad7<=_0x538cd4;
_0x33fad7++)_0x41a4d3+=_0x7b3d6f(0x1-_0x5e46b3,_0x538cd4-_0x33fad7)*_0x7b3d6f(_0x5e46b3,_0x33fad7)*_0x5d14e9[_0x33fad7]*_0x5c550a(_0x538cd4,_0x33fad7);
return _0x41a4d3;

},'CatmullRom':function(_0x331548,_0x41aab0){
var _0xb71154=_0x331548['length']-0x1,_0x4979d1=_0xb71154*_0x41aab0,_0x60ab18=Math['floor'](_0x4979d1),_0x56308e=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x331548[0x0]===_0x331548[_0xb71154]?(0x0>_0x41aab0&&(_0x60ab18=Math['floor'](_0x4979d1=_0xb71154*(0x1+_0x41aab0))),_0x56308e(_0x331548[(_0x60ab18-0x1+_0xb71154)%_0xb71154],_0x331548[_0x60ab18],_0x331548[(_0x60ab18+0x1)%_0xb71154],_0x331548[(_0x60ab18+0x2)%_0xb71154],_0x4979d1-_0x60ab18)):0x0>_0x41aab0?_0x331548[0x0]-(_0x56308e(_0x331548[0x0],_0x331548[0x0],_0x331548[0x1],_0x331548[0x1],-_0x4979d1)-_0x331548[0x0]):0x1<_0x41aab0?_0x331548[_0xb71154]-(_0x56308e(_0x331548[_0xb71154],_0x331548[_0xb71154],_0x331548[_0xb71154-0x1],_0x331548[_0xb71154-0x1],_0x4979d1-_0xb71154)-_0x331548[_0xb71154]):_0x56308e(_0x331548[_0x60ab18?_0x60ab18-0x1:0x0],_0x331548[_0x60ab18],_0x331548[_0xb71154<_0x60ab18+0x1?_0xb71154:_0x60ab18+0x1],_0x331548[_0xb71154<_0x60ab18+0x2?_0xb71154:_0x60ab18+0x2],_0x4979d1-_0x60ab18);

},'Utils':{
'Linear':function(_0x3e67f0,_0x451342,_0x46d695){
return(_0x451342-_0x3e67f0)*_0x46d695+_0x3e67f0;

},'Bernstein':function(_0x51516f,_0x169905){
var _0x41eecc=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x41eecc(_0x51516f)/_0x41eecc(_0x169905)/_0x41eecc(_0x51516f-_0x169905);

},'Factorial':function(_0x281ae2){
var _0x6490ca=0x1;
if(_0x5a866f[_0x281ae2])return _0x5a866f[_0x281ae2];
for(var _0x44b183=_0x281ae2;
0x1<_0x44b183;
_0x44b183--)_0x6490ca*=_0x44b183;
return _0x5a866f[_0x281ae2]=_0x6490ca;

},'CatmullRom':function(_0x443510,_0x26333e,_0x31ad7e,_0x409279,_0x3841d2){
_0x443510=0.5*(_0x31ad7e-_0x443510);
_0x409279=0.5*(_0x409279-_0x26333e);
var _0x13f1dd=_0x3841d2*_0x3841d2;
return(0x2*_0x26333e-0x2*_0x31ad7e+_0x443510+_0x409279)*_0x3841d2*_0x13f1dd+(-0x3*_0x26333e+0x3*_0x31ad7e-0x2*_0x443510-_0x409279)*_0x13f1dd+_0x443510*_0x3841d2+_0x26333e;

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

}var _0x3b89f4=getQueryVariable('webview');
if(_0x3b89f4)switch(_0x3b89f4){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x3b89f4=getQueryVariable('debug'))switch(_0x3b89f4){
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
'init':function(_0x39e0b0,_0x4331d0){
this['game']=_0x39e0b0;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x4331d0);

},'loadLevel':function(_0x46e298){
for(var _0x1762c2 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x115798=ig['domHandler']['getElementById']('#'+_0x1762c2);
ig['domHandler']['hide'](_0x115798);

}this['currentLevel']=_0x46e298;
this['game']['loadLevel'](this['levels'][_0x46e298]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x446156){
this['currentLevel']=_0x446156;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x446156]);
return!0x0;

},'append':function(_0x6e5be7){
newLevels=[];
return'object'===typeof _0x6e5be7?(_0x6e5be7['constructor']===[]['constructor']?newLevels=_0x6e5be7:newLevels[0x0]=_0x6e5be7,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x28ac7b){
var _0x25fe04=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x28ac7b&&(_0x25fe04=i);
return 0x0<=_0x25fe04?this['loadLevel'](_0x25fe04):!0x1;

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

},'isSet':function(_0x5f3a8b){
return null!==this['get'](_0x5f3a8b);

},'initUnset':function(_0xf485ba,_0x559df7){
null===this['get'](_0xf485ba)&&this['set'](_0xf485ba,_0x559df7);

},'get':function(_0x1fe327){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1fe327));

}catch(_0x2257eb){
return window['localStorage']['getItem'](_0x1fe327);

}
},'getInt':function(_0x3c9cd8){
return~~this['get'](_0x3c9cd8);

},'getFloat':function(_0x47e134){
return parseFloat(this['get'](_0x47e134));

},'getBool':function(_0x230c54){
return!!this['get'](_0x230c54);

},'key':function(_0x45cde1){
return this['isCapable']()?window['localStorage']['key'](_0x45cde1):null;

},'set':function(_0x105bb1,_0x1da129){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x105bb1,JSON['stringify'](_0x1da129));

}catch(_0x2bf46a){
console['log'](_0x2bf46a);

}
},'setHighest':function(_0x277736,_0x3041a9){
_0x3041a9>this['getFloat'](_0x277736)&&this['set'](_0x277736,_0x3041a9);

},'remove':function(_0x265384){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x265384);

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

}catch(_0x3a34c0){

}
},'requestFullscreen':function(){
var _0x2f7241=document['documentElement'];
_0x2f7241['requestFullscreen']?_0x2f7241['requestFullscreen']():_0x2f7241['webkitRequestFullscreen']?_0x2f7241['webkitRequestFullscreen']():_0x2f7241['mozRequestFullScreen']?_0x2f7241['mozRequestFullScreen']():_0x2f7241['msRequestFullscreen']?_0x2f7241['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x3e6cbf){
var _0x397d26=ig['Fullscreen']['divs'],_0x41c232;
for(_0x41c232 in _0x397d26)_0x397d26=ig['domHandler']['getElementById']('#'+_0x41c232),ig['domHandler']['hide'](_0x397d26);
return this['parent'](_0x3e6cbf);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x5d4d95=ig['Fullscreen']['divs'],_0x5280c6;
for(_0x5280c6 in _0x5d4d95){
var _0x33e47a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0xdd6760=ig['domHandler']['getElementById']('#'+_0x5280c6),_0xfaecd4=_0x5d4d95[_0x5280c6]['entity_pos_x'],_0x417ca0=_0x5d4d95[_0x5280c6]['entity_pos_y'],_0x3a5fed=_0x5d4d95[_0x5280c6]['width'],_0x71b749=_0x5d4d95[_0x5280c6]['height'],_0x365606=ig['domHandler']['getElementById']('#canvas'),_0x365606=ig['domHandler']['getOffsets'](_0x365606);
ig['domHandler']['css'](_0xdd6760,{
'float':'left','position':'absolute','left':Math['floor'](_0x365606['left']+_0xfaecd4*_0x33e47a)+'px','top':Math['floor'](_0x365606['top']+_0x417ca0*_0x33e47a)+'px','width':Math['floor'](_0x3a5fed*_0x33e47a)+'px','height':Math['floor'](_0x71b749*_0x33e47a)+'px','z-index':0x3
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x142733,_0x31c8b2,_0x465eb1){
this['parent'](_0x142733,_0x31c8b2,_0x465eb1);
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
var _0x4ca139=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4ca139?(ig['domHandler']['show'](_0x4ca139),ig['domHandler']['attr'](_0x4ca139,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0xfb230f,_0x266f27){
_0xfb230f=this['pos']['x'];
_0x266f27=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0xfb230f&&this['prevPos']['y']===_0x266f27)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0xfb230f,this['prevPos']['y']=_0x266f27);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x5ad598=this['identifier'],_0x4bda7b=this['invisImagePath'],_0x2255de=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2255de,'id',_0x5ad598);
ig['domHandler']['attr'](_0x2255de,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0xb322d2=ig['domHandler']['create']('a'),_0x530cce=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x530cce,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x530cce,'src',_0x4bda7b);
_0x4bda7b=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x48baee=ig['domHandler']['getElementById']('#canvas'),_0x48baee=ig['domHandler']['getOffsets'](_0x48baee),_0x1f809b=_0x48baee['left'],_0xc44e49=_0x48baee['top'];
console['log'](_0x48baee['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x48baee=Math['floor'](_0x1f809b+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xc44e49=Math['floor'](_0xc44e49+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1f809b=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4bda7b=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x48baee=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xc44e49=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1f809b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4bda7b=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x48baee=ig['domHandler']['getElementById']('#canvas'),_0x48baee=ig['domHandler']['getOffsets'](_0x48baee),_0x1f809b=_0x48baee['left'],_0xc44e49=_0x48baee['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x48baee=Math['floor'](_0x1f809b+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xc44e49=Math['floor'](_0xc44e49+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1f809b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4bda7b=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x48baee=Math['floor'](_0x1f809b+this['pos']['x']*_0x4bda7b)+'px',_0xc44e49=Math['floor'](_0xc44e49+this['pos']['y']*_0x4bda7b)+'px',_0x1f809b=Math['floor'](this['size']['x']*_0x4bda7b)+'px',_0x4bda7b=Math['floor'](this['size']['y']*_0x4bda7b)+'px');
ig['domHandler']['css'](_0x2255de,{
'float':'left','position':'absolute','left':_0x48baee,'top':_0xc44e49,'width':_0x1f809b,'height':_0x4bda7b,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x2255de,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0xb322d2,_0x530cce);
ig['domHandler']['appendChild'](_0x2255de,_0xb322d2);
ig['domHandler']['appendToBody'](_0x2255de);
ig['Fullscreen']['divs'][_0x5ad598]={

};
ig['Fullscreen']['divs'][_0x5ad598]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x5ad598]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x5ad598]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x5ad598]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-storage')['requires']('impact.game','plugins.io.storage-manager')['defines'](function(){
ig['Game']['inject']({
'loadAll':function(){
var _0x4b2bc1=this['storage']['get'](this['storageName']);
if(null===_0x4b2bc1||'undefined'===typeof _0x4b2bc1)_0x4b2bc1=this['initData']();
else{
try{
var _0x12693c=LZString['decompressFromUTF16'](_0x4b2bc1),_0x12693c=JSON['parse'](atob(_0x12693c));

}catch(_0x4688db){
_0x12693c=this['initData']();

}_0x4b2bc1=_0x12693c;

}for(var _0xa0d992 in _0x4b2bc1)this['sessionData'][_0xa0d992]=_0x4b2bc1[_0xa0d992];
this['saveAll']();

},'saveAll':function(){
var _0x619ba8=btoa(JSON['stringify'](this['sessionData'])),_0x619ba8=LZString['compressToUTF16'](_0x619ba8);
this['storage']['set'](this['storageName'],_0x619ba8);

},'load':function(_0x2525d4){
var _0x8510bd=this['storage']['get'](this['storageName']);
try{
var _0x53e865=LZString['decompressFromUTF16'](_0x8510bd),_0x53e865=JSON['parse'](atob(_0x53e865));

}catch(_0x3d6492){
_0x53e865=this['initData']();

}this['sessionData'][_0x2525d4]=_0x53e865[_0x2525d4];

},'save':function(_0x47ccbd,_0x4041c3){
var _0x467d26=this['storage']['get'](this['storageName']);
try{
var _0x30d8f7=LZString['decompressFromUTF16'](_0x467d26),_0x30d8f7=JSON['parse'](atob(_0x30d8f7));

}catch(_0x52a4fe){
_0x30d8f7=this['initData']();

}_0x467d26=_0x30d8f7;
_0x467d26[_0x47ccbd]=_0x4041c3;
_0x467d26=btoa(JSON['stringify'](_0x467d26));
_0x467d26=LZString['compressToUTF16'](_0x467d26);
this['storage']['set'](this['storageName'],_0x467d26);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.random-generator')['defines'](function(){
ig['RandomGenerator']=ig['Class']['extend']({
'init':function(_0x30d32e){
'undefined'===typeof _0x30d32e&&(_0x30d32e=[]);
this['c']=0x1;
this['s2']=this['s1']=this['s0']=0x0;
this['sow'](_0x30d32e);

},'sow':function(_0x2ee0dd){
this['s0']=this['hash']('\x20');
this['s1']=this['hash'](this['s0']);
this['s2']=this['hash'](this['s1']);
this['c']=0x1;
if(_0x2ee0dd)for(var _0x546036=0x0;
_0x546036<_0x2ee0dd['length']&&null!=_0x2ee0dd[_0x546036];
_0x546036++){
var _0x432c12=_0x2ee0dd[_0x546036];
this['s0']-=this['hash'](_0x432c12);
this['s0']+=~~(0x0>this['s0']);
this['s1']-=this['hash'](_0x432c12);
this['s1']+=~~(0x0>this['s1']);
this['s2']-=this['hash'](_0x432c12);
this['s2']+=~~(0x0>this['s2']);

}
},'rnd':function(){
var _0x49dbba=0x1fea77*this['s0']+2.3283064365386963e-10*this['c'];
this['c']=_0x49dbba|0x0;
this['s0']=this['s1'];
this['s1']=this['s2'];
return this['s2']=_0x49dbba-this['c'];

},'hash':function(_0x4a6e43){
var _0x41c350,_0x56920d,_0x59d086;
_0x59d086=0xefc8249d;
_0x4a6e43=_0x4a6e43['toString']();
for(_0x56920d=0x0;
_0x56920d<_0x4a6e43['length'];
_0x56920d++)_0x59d086+=_0x4a6e43['charCodeAt'](_0x56920d),_0x41c350=0.02519603282416938*_0x59d086,_0x59d086=_0x41c350>>>0x0,_0x41c350-=_0x59d086,_0x41c350*=_0x59d086,_0x59d086=_0x41c350>>>0x0,_0x41c350-=_0x59d086,_0x59d086+=0x100000000*_0x41c350;
return 2.3283064365386963e-10*(_0x59d086>>>0x0);

},'frac':function(){
return this['rnd']['apply'](this)+1.1102230246251565e-16*(0x200000*this['rnd']['apply'](this)|0x0);

},'realInRange':function(_0x367b27,_0x2238b4){
return this['frac']()*(_0x2238b4-_0x367b27)+_0x367b27;

},'integerInRange':function(_0x48ff3f,_0x4b2b26){
return Math['floor'](this['realInRange'](0x0,_0x4b2b26-_0x48ff3f+0x1)+_0x48ff3f);

},'pick':function(_0x28acf5){
var _0x3e0783=this['integerInRange'](0x0,_0x28acf5['length']-0x1);
return _0x28acf5[_0x3e0783];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.math-collection')['defines'](function(){
ig['MathCollection']=ig['Class']['extend']({
'DEG_TO_RAD':Math['PI']/0xb4,'RAD_TO_DEG':0xb4/Math['PI'],'degToRad':function(_0x23f2f6){
return _0x23f2f6*this['DEG_TO_RAD'];

},'radToDeg':function(_0x5773ba){
return _0x5773ba*this['RAD_TO_DEG'];

},'angleBetween':function(_0x4d62a2,_0x4ac5fc,_0x3954cd,_0x51d709){
return Math['atan2'](_0x51d709-_0x4ac5fc,_0x3954cd-_0x4d62a2);

},'angleBetweenPoints':function(_0x7b48dd,_0x4eb8b9){
return this['angleBetween'](_0x7b48dd['x'],_0x7b48dd['y'],_0x4eb8b9['x'],_0x4eb8b9['y']);

},'distance':function(_0x2b9477,_0x1fe1d6,_0x29f43b,_0x12098f){
_0x2b9477-=_0x29f43b;
_0x1fe1d6-=_0x12098f;
return Math['sqrt'](_0x2b9477*_0x2b9477+_0x1fe1d6*_0x1fe1d6);

},'rectContains':function(_0x4f6bb2,_0x3b4cfd,_0x3e57d9){
return 0x0>=_0x4f6bb2['width']||0x0>=_0x4f6bb2['height']?!0x1:_0x3b4cfd>=_0x4f6bb2['x']&&_0x3b4cfd<_0x4f6bb2['right']&&_0x3e57d9>=_0x4f6bb2['y']&&_0x3e57d9<_0x4f6bb2['bottom'];

},'rectIntersects':function(_0x4405dd,_0x3fa9c8){
return 0x0>=_0x4405dd['width']||0x0>=_0x4405dd['height']||0x0>=_0x3fa9c8['width']||0x0>=_0x3fa9c8['height']?!0x1:!(_0x4405dd['right']<_0x3fa9c8['x']||_0x4405dd['bottom']<_0x3fa9c8['y']||_0x4405dd['x']>_0x3fa9c8['right']||_0x4405dd['y']>_0x3fa9c8['bottom']);

},'polygonContains':function(_0x287992,_0x360d49,_0x4d1b6f){
for(var _0x10f5e6=!0x1,_0x3d6701=-0x1,_0x2308ab=_0x287992['points']['length']-0x1;
++_0x3d6701<_0x287992['points']['length'];
_0x2308ab=_0x3d6701){
var _0x3394a9=_0x287992['points'][_0x3d6701]['x'],_0x425b97=_0x287992['points'][_0x3d6701]['y'],_0x135ca4=_0x287992['points'][_0x2308ab]['x'],_0x2308ab=_0x287992['points'][_0x2308ab]['y'];
if((_0x425b97<=_0x4d1b6f&&_0x4d1b6f<_0x2308ab||_0x2308ab<=_0x4d1b6f&&_0x4d1b6f<_0x425b97)&&_0x360d49<(_0x135ca4-_0x3394a9)*(_0x4d1b6f-_0x425b97)/(_0x2308ab-_0x425b97)+_0x3394a9)_0x10f5e6=!_0x10f5e6;

}return _0x10f5e6;

},'circleContains':function(_0x4319bd,_0x564b53,_0x47e7e6){
return 0x0<_0x4319bd['radius']&&_0x564b53>=_0x4319bd['left']&&_0x564b53<=_0x4319bd['right']&&_0x47e7e6>=_0x4319bd['top']&&_0x47e7e6<=_0x4319bd['bottom']?(_0x4319bd['x']-_0x564b53)*(_0x4319bd['x']-_0x564b53)+(_0x4319bd['y']-_0x47e7e6)*(_0x4319bd['y']-_0x47e7e6)<=_0x4319bd['radius']*_0x4319bd['radius']:!0x1;

},'catmullRom':function(_0x1f7afb,_0x3347f1,_0x5a6e27,_0x143784,_0x4b8694){
_0x1f7afb=0.5*(_0x5a6e27-_0x1f7afb);
_0x143784=0.5*(_0x143784-_0x3347f1);
var _0x331602=_0x4b8694*_0x4b8694;
return(0x2*_0x3347f1-0x2*_0x5a6e27+_0x1f7afb+_0x143784)*_0x4b8694*_0x331602+(-0x3*_0x3347f1+0x3*_0x5a6e27-0x2*_0x1f7afb-_0x143784)*_0x331602+_0x1f7afb*_0x4b8694+_0x3347f1;

},'catmullRomInterpolation':function(_0xb588ea,_0x26635f){
var _0x2658dc=_0xb588ea['length']-0x1,_0x24e8a3=_0x2658dc*_0x26635f,_0x40e4fc=Math['floor'](_0x24e8a3);
return _0xb588ea[0x0]===_0xb588ea[_0x2658dc]?(0x0>_0x26635f&&(_0x40e4fc=Math['floor'](_0x24e8a3=_0x2658dc*(0x1+_0x26635f))),this['catmullRom'](_0xb588ea[(_0x40e4fc-0x1+_0x2658dc)%_0x2658dc],_0xb588ea[_0x40e4fc],_0xb588ea[(_0x40e4fc+0x1)%_0x2658dc],_0xb588ea[(_0x40e4fc+0x2)%_0x2658dc],_0x24e8a3-_0x40e4fc)):0x0>_0x26635f?_0xb588ea[0x0]-(this['catmullRom'](_0xb588ea[0x0],_0xb588ea[0x0],_0xb588ea[0x1],_0xb588ea[0x1],-_0x24e8a3)-_0xb588ea[0x0]):0x1<_0x26635f?_0xb588ea[_0x2658dc]-(this['catmullRom'](_0xb588ea[_0x2658dc],_0xb588ea[_0x2658dc],_0xb588ea[_0x2658dc-0x1],_0xb588ea[_0x2658dc-0x1],_0x24e8a3-_0x2658dc)-_0xb588ea[_0x2658dc]):this['catmullRom'](_0xb588ea[_0x40e4fc?_0x40e4fc-0x1:0x0],_0xb588ea[_0x40e4fc],_0xb588ea[_0x2658dc<_0x40e4fc+0x1?_0x2658dc:_0x40e4fc+0x1],_0xb588ea[_0x2658dc<_0x40e4fc+0x2?_0x2658dc:_0x40e4fc+0x2],_0x24e8a3-_0x40e4fc);

},'factorial':function(_0x8cf46b){
if(0x0===_0x8cf46b)return 0x1;
for(var _0x24bca1=_0x8cf46b;
--_0x8cf46b;
)_0x24bca1*=_0x8cf46b;
return _0x24bca1;

},'bernstein':function(_0x5ea614,_0x97557b){
return this['factorial'](_0x5ea614)/this['factorial'](_0x97557b)/this['factorial'](_0x5ea614-_0x97557b);

},'bezierInterpolation':function(_0x1353de,_0x24fb7a){
for(var _0x117ddb=0x0,_0xedd828=_0x1353de['length']-0x1,_0x4692b9=0x0;
_0x4692b9<=_0xedd828;
_0x4692b9++)_0x117ddb+=Math['pow'](0x1-_0x24fb7a,_0xedd828-_0x4692b9)*Math['pow'](_0x24fb7a,_0x4692b9)*_0x1353de[_0x4692b9]*this['bernstein'](_0xedd828,_0x4692b9);
return _0x117ddb;

},'linear':function(_0xd8eb9a,_0x30a0c6,_0x56fac4){
return(_0x30a0c6-_0xd8eb9a)*_0x56fac4+_0xd8eb9a;

},'linearInterpolation':function(_0x215b3b,_0x3d988f){
var _0x1a3dc0=_0x215b3b['length']-0x1,_0x32d55c=_0x1a3dc0*_0x3d988f,_0x2edf4d=Math['floor'](_0x32d55c);
return 0x0>_0x3d988f?this['linear'](_0x215b3b[0x0],_0x215b3b[0x1],_0x32d55c):0x1<_0x3d988f?this['linear'](_0x215b3b[_0x1a3dc0],_0x215b3b[_0x1a3dc0-0x1],_0x1a3dc0-_0x32d55c):this['linear'](_0x215b3b[_0x2edf4d],_0x215b3b[_0x2edf4d+0x1>_0x1a3dc0?_0x1a3dc0:_0x2edf4d+0x1],_0x32d55c-_0x2edf4d);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-debug')['defines'](function(){
ig['CustomDebug']=ig['Class']['extend']({
'init':function(){

},'rect':function(_0x10ec44,_0x5974fd,_0x305e19,_0x52695f){
var _0x5c3b06=ig['system']['context'];
_0x5c3b06['save']();
_0x5c3b06['globalAlpha']=_0x305e19;
_0x52695f&&(_0x5c3b06['strokeStyle']=_0x52695f['fill'],_0x5c3b06['lineWidth']=_0x52695f['lineWidth'],_0x5c3b06['strokeRect'](_0x10ec44['x'],_0x10ec44['y'],_0x10ec44['width'],_0x10ec44['height']));
_0x5c3b06['fillStyle']=_0x5974fd;
_0x5c3b06['fillRect'](_0x10ec44['x'],_0x10ec44['y'],_0x10ec44['width'],_0x10ec44['height']);
_0x5c3b06['restore']();

},'circle':function(_0x111e2d,_0x3cb689,_0x434e57,_0x5555d4){
var _0x144b23=ig['system']['context'];
_0x144b23['save']();
_0x144b23['globalAlpha']=_0x434e57;
_0x144b23['beginPath']();
_0x144b23['arc'](_0x111e2d['x'],_0x111e2d['y'],_0x111e2d['radius'],0x0,0x2*Math['PI'],!0x1);
_0x5555d4&&(ctx['strokeStyle']=_0x5555d4['fill'],ctx['lineWidth']=_0x5555d4['lineWidth'],ctx['stroke']());
_0x144b23['fillStyle']=_0x3cb689;
_0x144b23['fill']();
_0x144b23['restore']();

},'polygon':function(_0x72d086,_0x14a5a9,_0xf73406,_0x527c2b){
if(_0x72d086['points']&&0x0!=_0x72d086['points']['length']){
var _0x30a252=ig['system']['context'];
_0x30a252['save']();
_0x30a252['globalAlpha']=_0xf73406;
_0x30a252['beginPath']();
_0xf73406=_0x72d086['points'][0x0];
_0x30a252['moveTo'](_0xf73406['x'],_0xf73406['y']);
_0x72d086=_0x72d086['points'];
for(var _0x465dd1=0x1;
_0x465dd1<_0x72d086['length'];
_0x465dd1++)_0xf73406=_0x72d086[_0x465dd1],_0x30a252['lineTo'](_0xf73406['x'],_0xf73406['y']);
_0x30a252['closePath']();
_0x527c2b&&(_0x30a252['strokeStyle']=_0x527c2b['fill'],_0x30a252['lineWidth']=_0x527c2b['lineWidth'],_0x30a252['stroke']());
_0x30a252['fillStyle']=_0x14a5a9;
_0x30a252['fill']();
_0x30a252['restore']();

}
},'satPolygon':function(_0x1151ed,_0x57ae92,_0x5a9e24,_0x5d03ee){
var _0x43f368=ig['system']['context'];
_0x43f368['save']();
_0x43f368['globalAlpha']=_0x5a9e24;
_0x43f368['beginPath']();
_0x5a9e24=_0x1151ed['pointList'][0x0];
_0x43f368['moveTo'](_0x5a9e24['x'],_0x5a9e24['y']);
_0x1151ed=_0x1151ed['pointList'];
for(var _0x5a421c=0x1;
_0x5a421c<_0x1151ed['length'];
_0x5a421c++)_0x5a9e24=_0x1151ed[_0x5a421c],_0x43f368['lineTo'](_0x5a9e24['x'],_0x5a9e24['y']);
_0x43f368['closePath']();
_0x5d03ee&&(_0x43f368['strokeStyle']=_0x5d03ee['fill'],_0x43f368['lineWidth']=_0x5d03ee['lineWidth'],_0x43f368['stroke']());
_0x43f368['fillStyle']=_0x57ae92;
_0x43f368['fill']();
_0x43f368['restore']();

},'satCircle':function(_0x4b1ff4,_0x17cb35,_0x523218,_0x2ef17d){
var _0x287a4d=ig['system']['context'];
_0x287a4d['save']();
_0x287a4d['globalAlpha']=_0x523218;
_0x287a4d['beginPath']();
_0x287a4d['arc'](_0x4b1ff4['center']['x'],_0x4b1ff4['center']['y'],_0x4b1ff4['radius'],0x0,0x2*Math['PI'],!0x1);
_0x2ef17d&&(ctx['strokeStyle']=_0x2ef17d['fill'],ctx['lineWidth']=_0x2ef17d['lineWidth'],ctx['stroke']());
_0x287a4d['fillStyle']=_0x17cb35;
_0x287a4d['fill']();
_0x287a4d['restore']();

},'roundRect':function(_0x4d2a72,_0x133271,_0xe482b7,_0x3f571d){
var _0x17aa92=ig['system']['context'];
_0x17aa92['save']();
_0x17aa92['beginPath']();
_0x17aa92['moveTo'](_0x4d2a72['x']+_0x4d2a72['radius'],_0x4d2a72['y']);
_0x17aa92['lineTo'](_0x4d2a72['x']+_0x4d2a72['width']-_0x4d2a72['radius'],_0x4d2a72['y']);
_0x17aa92['quadraticCurveTo'](_0x4d2a72['x']+_0x4d2a72['width'],_0x4d2a72['y'],_0x4d2a72['x']+_0x4d2a72['width'],_0x4d2a72['y']+_0x4d2a72['radius']);
_0x17aa92['lineTo'](_0x4d2a72['x']+_0x4d2a72['width'],_0x4d2a72['y']+_0x4d2a72['height']-_0x4d2a72['radius']);
_0x17aa92['quadraticCurveTo'](_0x4d2a72['x']+_0x4d2a72['width'],_0x4d2a72['y']+_0x4d2a72['height'],_0x4d2a72['x']+_0x4d2a72['width']-_0x4d2a72['radius'],_0x4d2a72['y']+_0x4d2a72['height']);
_0x17aa92['lineTo'](_0x4d2a72['x']+_0x4d2a72['radius'],_0x4d2a72['y']+_0x4d2a72['height']);
_0x17aa92['quadraticCurveTo'](_0x4d2a72['x'],_0x4d2a72['y']+_0x4d2a72['height'],_0x4d2a72['x'],_0x4d2a72['y']+_0x4d2a72['height']-_0x4d2a72['radius']);
_0x17aa92['lineTo'](_0x4d2a72['x'],_0x4d2a72['y']+_0x4d2a72['radius']);
_0x17aa92['quadraticCurveTo'](_0x4d2a72['x'],_0x4d2a72['y'],_0x4d2a72['x']+_0x4d2a72['radius'],_0x4d2a72['y']);
_0x17aa92['closePath']();
_0x17aa92['globalAlpha']=_0xe482b7;
_0x3f571d&&(_0x17aa92['strokeStyle']=_0x3f571d['fill'],_0x17aa92['lineWidth']=_0x3f571d['lineWidth'],_0x17aa92['stroke']());
_0x17aa92['fillStyle']=_0x133271;
_0x17aa92['fill']();
_0x17aa92['restore']();

},'halfCircleRect':function(_0xfb8c6f,_0x32f830,_0x5cd486,_0x5d4d5c){
var _0x5d6b03=ig['system']['context'];
_0x5d6b03['save']();
_0x5d6b03['beginPath']();
var _0x3cea89=_0xfb8c6f['x']+_0xfb8c6f['radius']+_0xfb8c6f['tipRad'],_0x3b3fdd=_0xfb8c6f['width']-0x2*_0xfb8c6f['radius']-0x2*_0xfb8c6f['tipRad'];
_0x5d6b03['moveTo'](_0x3cea89,_0xfb8c6f['y']);
_0x5d6b03['lineTo'](_0x3cea89+_0x3b3fdd,_0xfb8c6f['y']);
var _0x4a0e82=_0xfb8c6f['x']+_0xfb8c6f['width'],_0x261044=_0xfb8c6f['y']+_0xfb8c6f['height']/0x2,_0x224797=_0x3cea89+_0x3b3fdd+_0xfb8c6f['tipRad'],_0x82a68c=_0xfb8c6f['y'],_0xfea47c=ig['game']['math']['angleBetween'](_0x224797,_0x82a68c,_0x4a0e82,_0x261044),_0x45ccf5=_0x224797+Math['cos'](_0xfea47c)*_0xfb8c6f['tipRad'],_0xfea47c=_0x82a68c+Math['sin'](_0xfea47c)*_0xfb8c6f['tipRad'];
_0x5d6b03['quadraticCurveTo'](_0x224797,_0x82a68c,_0x45ccf5,_0xfea47c);
_0x82a68c=_0xfb8c6f['y']+_0xfb8c6f['height'];
_0xfea47c=ig['game']['math']['angleBetween'](_0x224797,_0x82a68c,_0x4a0e82,_0x261044);
_0x45ccf5=_0x224797+Math['cos'](_0xfea47c)*_0xfb8c6f['tipRad'];
_0xfea47c=_0x82a68c+Math['sin'](_0xfea47c)*_0xfb8c6f['tipRad'];
_0x5d6b03['quadraticCurveTo'](_0x4a0e82,_0x261044,_0x45ccf5,_0xfea47c);
_0x5d6b03['quadraticCurveTo'](_0x224797,_0x82a68c,_0x3cea89+_0x3b3fdd,_0xfb8c6f['y']+_0xfb8c6f['height']);
_0x4a0e82=_0xfb8c6f['y']+_0xfb8c6f['height'];
_0x5d6b03['lineTo'](_0x3cea89,_0x4a0e82);
_0x3b3fdd=_0x3cea89-_0xfb8c6f['tipRad'];
_0x82a68c=ig['game']['math']['angleBetween'](_0x3b3fdd,_0x4a0e82,_0xfb8c6f['x'],_0x261044);
_0x224797=_0x3b3fdd+Math['cos'](_0x82a68c)*_0xfb8c6f['tipRad'];
_0x82a68c=_0x4a0e82+Math['sin'](_0x82a68c)*_0xfb8c6f['tipRad'];
_0x5d6b03['quadraticCurveTo'](_0x3b3fdd,_0x4a0e82,_0x224797,_0x82a68c);
_0x4a0e82=_0xfb8c6f['y'];
_0x82a68c=ig['game']['math']['angleBetween'](_0x3b3fdd,_0x4a0e82,_0xfb8c6f['x'],_0x261044);
_0x224797=_0x3b3fdd+Math['cos'](_0x82a68c)*_0xfb8c6f['tipRad'];
_0x82a68c=_0x4a0e82+Math['sin'](_0x82a68c)*_0xfb8c6f['tipRad'];
_0x5d6b03['quadraticCurveTo'](_0xfb8c6f['x'],_0x261044,_0x224797,_0x82a68c);
_0x5d6b03['quadraticCurveTo'](_0x3b3fdd,_0x4a0e82,_0x3cea89,_0xfb8c6f['y']);
_0x5d6b03['globalAlpha']=_0x5cd486;
_0x5d4d5c&&(_0x5d6b03['strokeStyle']=_0x5d4d5c['fill'],_0x5d6b03['lineWidth']=_0x5d4d5c['lineWidth'],_0x5d6b03['stroke']());
_0x5d6b03['fillStyle']=_0x32f830;
_0x5d6b03['fill']();
_0x5d6b03['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-signal')['defines'](function(){
ig['AddSignal']=ig['Class']['extend']({
'init':function(_0x3be39f){
this['events']=[];
this['bindObject']=_0x3be39f;

},'add':function(_0x4aa9bc,_0x328b44){
if('function'!==typeof _0x4aa9bc)throw'Argument\x20not\x20a\x20function';
this['events']['push'](_0x4aa9bc['bind'](_0x328b44));

},'dispatch':function(){
for(var _0x13e148=0x0;
_0x13e148<this['events']['length'];
_0x13e148++)(0x0,this['events'][_0x13e148])(this['bindObject']);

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

},'setTime':function(_0x2287e9){
this['_desiredFps']=_0x2287e9;
this['physicsElapsed']=0x1/_0x2287e9;
this['physicsElapsedMS']=0x3e8*this['physicsElapsed'];

},'update':function(){
var _0x553c50=0x1/ ig['system']['tick'];
_0x553c50!=this['_desiredFps']&&this['setTime'](_0x553c50);

}
});
ig['TimeEvent']=ig['Class']['extend']({
'events':[],'add':function(_0x20c82f,_0x140f25,_0x5e11b2,_0x57be29){
_0x20c82f={
'curTime':0x0,'duration':_0x20c82f,'callFunction':_0x140f25,'bindObject':null,'isLooping':_0x57be29?_0x57be29:!0x1,'timer':new ig['Timer'](),'loopCount':0x0,'isPaused':!0x1
};
_0x20c82f['callFunction']=new ig['AddSignal'](_0x20c82f);
_0x20c82f['callFunction']['add'](_0x140f25,_0x5e11b2);
_0x20c82f['bindObject']=_0x5e11b2;
this['events']['push'](_0x20c82f);
return _0x20c82f;

},'pauseAll':function(){
for(var _0xf68490=0x0;
_0xf68490<this['events']['length'];
_0xf68490++)this['events'][_0xf68490]['isPaused']=!0x0;

},'resumeAll':function(){
for(var _0x1f0b8b=0x0;
_0x1f0b8b<this['events']['length'];
_0x1f0b8b++){
var _0x5108ce=this['events'][_0x1f0b8b];
_0x5108ce['timer']=new ig['Timer']();
_0x5108ce['isPaused']=!0x1;

}
},'pause':function(_0x18e323){
_0x18e323['isPaused']=!0x0;

},'resume':function(_0x40e167){
_0x40e167['timer']=new ig['Timer']();
_0x40e167['isPaused']=!0x1;

},'remove':function(_0x413e54){
_0x413e54=this['events']['indexOf'](_0x413e54);
0x0>_0x413e54||this['events']['splice'](_0x413e54,0x1);

},'removeAll':function(){
this['events']=[];

},'updateEvent':function(_0x5f3b20){
!_0x5f3b20['isPaused']&&_0x5f3b20['curTime']<_0x5f3b20['duration']&&(_0x5f3b20['curTime']+=0.001*ig['game']['customTime']['physicsElapsedMS'],_0x5f3b20['curTime']>=_0x5f3b20['duration']&&(_0x5f3b20['callFunction']['dispatch'](),_0x5f3b20['isLooping']?(_0x5f3b20['curTime']=0x0,_0x5f3b20['loopCount']++):this['remove'](_0x5f3b20)));

},'update':function(){
for(var _0x516740=0x0;
_0x516740<this['events']['length'];
_0x516740++)this['updateEvent'](this['events'][_0x516740]);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.geometry')['defines'](function(){
ig['Geometry']=ig['Class']['extend']({
'rectangle':function(_0x6df76c,_0x59ce2f,_0x549ad5,_0x31f782){
var _0x599041={
'x':0x0,'y':0x0,'width':0x0,'height':0x0,'right':0x0,'bottom':0x0,'halfWidth':0x0,'halfHeight':0x0
};
_0x599041['x']=_0x6df76c;
_0x599041['y']=_0x59ce2f;
_0x599041['width']=_0x549ad5;
_0x599041['height']=_0x31f782;
_0x599041['right']=_0x6df76c+_0x549ad5;
_0x599041['bottom']=_0x59ce2f+_0x31f782;
_0x599041['halfWidth']=0.5*_0x549ad5;
_0x599041['halfHeight']=0.5*_0x31f782;
_0x599041['centerX']=_0x599041['x']+_0x599041['halfWidth'];
_0x599041['centerY']=_0x599041['y']+_0x599041['halfHeight'];
return _0x599041;

},'roundRect':function(_0x20b106,_0xa5ebcc,_0x6f42fe,_0x44f1c1,_0x41b9ef){
_0x20b106=this['rectangle'](_0x20b106,_0xa5ebcc,_0x6f42fe,_0x44f1c1);
_0x20b106['radius']=_0x41b9ef;
return _0x20b106;

},'halfCircleRect':function(_0x3d115c,_0x22f723,_0x5d079e,_0x34f6c5,_0x5c96a3,_0x110f1a){
_0x3d115c=this['rectangle'](_0x3d115c,_0x22f723,_0x5d079e,_0x34f6c5);
_0x3d115c['radius']=_0x5c96a3;
_0x3d115c['tipRad']=_0x110f1a;
return _0x3d115c;

},'circle':function(_0x354b18,_0x389d81,_0x5c19f4){
var _0x26853d={
'x':0x0,'y':0x0,'diameter':0x0,'radius':0x0,'right':0x0,'left':0x0,'top':0x0,'bottom':0x0
};
_0x26853d['x']=_0x354b18;
_0x26853d['y']=_0x389d81;
_0x26853d['diameter']=_0x5c19f4;
_0x26853d['radius']=0.5*_0x5c19f4;
_0x26853d['left']=_0x354b18-_0x26853d['radius'];
_0x26853d['right']=_0x354b18+_0x26853d['radius'];
_0x26853d['top']=_0x389d81-_0x26853d['radius'];
_0x26853d['bottom']=_0x389d81+_0x26853d['radius'];
return _0x26853d;

},'polygon':function(_0x2b10e4){
var _0xead1b9={
'points':[],'closed':!0x0
};
_0xead1b9['points']=_0x2b10e4;
return _0xead1b9;

}
});
ig['Polygon']=ig['Class']['extend']({
'points':[],'closed':!0x0,'init':function(_0x4108ee){
this['points']=_0x4108ee;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.world')['defines'](function(){
ig['World']={

};
ig['World']['globalPos']=function(_0x2b4144){
var _0x2d06a0=_0x2b4144['x'],_0x5805a0=_0x2b4144['y'];
return _0x2b4144['groupParent']?ig['World']['parentPos'](_0x2b4144['groupParent'],_0x2d06a0,_0x5805a0):{
'x':_0x2d06a0,'y':_0x5805a0
};

};
ig['World']['parentPos']=function(_0x579bcb,_0x54aa28,_0x4e288f){
_0x54aa28={
'x':_0x54aa28?_0x54aa28:0x0,'y':_0x4e288f?_0x4e288f:0x0
};
for(_0x4e288f=!0x1;
!_0x4e288f;
)_0x54aa28=ig['World']['countPos'](_0x579bcb,_0x54aa28),_0x579bcb['groupParent']?_0x579bcb=_0x579bcb['groupParent']:_0x4e288f=!0x0;
return _0x54aa28;

};
ig['World']['countPos']=function(_0xa7e383,_0x2c7e58){
_0x2c7e58['x']=_0x2c7e58['x']*_0xa7e383['scale']['x']+_0xa7e383['x'];
_0x2c7e58['y']=_0x2c7e58['y']*_0xa7e383['scale']['y']+_0xa7e383['y'];
return ig['World']['checkPointRotate'](_0xa7e383,_0xa7e383['_rotation'],_0x2c7e58);

};
ig['World']['checkPointRotate']=function(_0x5c9277,_0x50a8d7,_0x313e23){
var _0x813afd=_0x5c9277['x'];
_0x5c9277=_0x5c9277['y'];
var _0x356c6a=_0x313e23['x'],_0x5bbf7e=_0x313e23['y'];
_0x313e23=ig['game']['math']['distance'](_0x813afd,_0x5c9277,_0x356c6a,_0x5bbf7e);
_0x356c6a=ig['game']['math']['angleBetween'](_0x813afd,_0x5c9277,_0x356c6a,_0x5bbf7e);
_0x5bbf7e={
'x':0x0,'y':0x0
};
_0x5bbf7e['x']=_0x813afd+_0x313e23*Math['cos'](_0x50a8d7+_0x356c6a);
_0x5bbf7e['y']=_0x5c9277+_0x313e23*Math['sin'](_0x50a8d7+_0x356c6a);
return _0x5bbf7e;

};
ig['World']['getBounds']=function(_0x12404f){
for(var _0x361d01=_0x12404f[0x0],_0x2510c4=_0x361d01['x'],_0x495e2a=_0x361d01['x'],_0x2388b8=_0x361d01['y'],_0x361d01=_0x361d01['y'],_0x57a721=0x0;
_0x57a721<_0x12404f['length'];
_0x57a721++){
var _0x4b3412=_0x12404f[_0x57a721];
_0x4b3412['x']<_0x2510c4&&(_0x2510c4=_0x4b3412['x']);
_0x4b3412['x']>_0x495e2a&&(_0x495e2a=_0x4b3412['x']);
_0x4b3412['y']<_0x2388b8&&(_0x2388b8=_0x4b3412['y']);
_0x4b3412['y']>_0x361d01&&(_0x361d01=_0x4b3412['y']);

}return ig['game']['geom']['rectangle'](_0x2510c4,_0x2388b8,_0x495e2a-_0x2510c4,_0x361d01-_0x2388b8);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.asset-reader')['requires']('impact.image')['defines'](function(){
ig['Asset']={

};
ig['Asset']['image']=function(_0x52f0a2,_0x113f7d,_0x577a28){
imgCache[_0x52f0a2]?imgCache[_0x52f0a2]['path']['img']=_0x113f7d:imgCache[_0x52f0a2]={
'path':{
'img':_0x113f7d,'json':''
}
};
new ig['Image'](_0x113f7d)['load'](_0x577a28);

};
ig['Asset']['json']=function(_0x14873f,_0x453653,_0x34d67d){
_0x453653=_SPRITESHEET[_0x14873f];
imgCache[_0x14873f]||(imgCache[_0x14873f]={
'path':{
'img':'','json':''
}
});
ig['Asset']['getJsonDataByKey'](_0x14873f)?console['log']('json\x20data\x20exists'):jsonCache[_0x14873f]=_0x453653;
_0x34d67d&&_0x34d67d(_0x453653,_0x14873f);

};
ig['Asset']['getJsonDataByKey']=function(_0x1f3f74){
var _0xd05e73=null;
(_0x1f3f74=jsonCache[_0x1f3f74])&&(_0xd05e73=_0x1f3f74);
return _0xd05e73;

};
ig['Asset']['getJsonDataByImageName']=function(_0x1d0697){
var _0x4ae2c5=null,_0x1fa279;
for(_0x1fa279 in jsonCache){
var _0x40333f=jsonCache[_0x1fa279];
_0x40333f['meta']['image']==_0x1d0697&&(_0x4ae2c5=_0x40333f);

}return _0x4ae2c5;

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.call-asset')['defines'](function(){
ig['CallAsset']={

};
ig['CallAsset']['checkJson']=function(_0x2431d6){
var _0x1fb5ed=[],_0x2a8418;
for(_0x2a8418 in jsonCache)for(var _0x5010ff=jsonCache[_0x2a8418],_0x4a870b=0x0;
_0x4a870b<_0x5010ff['frames']['length'];
_0x4a870b++)if(_0x5010ff['frames'][_0x4a870b]['filename']==_0x2431d6){
_0x1fb5ed['push'](_0x2a8418);
_0x1fb5ed['push'](_0x2431d6);
break;

}return _0x1fb5ed;

};
ig['CallAsset']['addImage']=function(_0x4d83e8,_0x7bbbf4,_0x51524b,_0x199794,_0x39b78a){
var _0x3cfc76='';
if(0x1<_0x51524b['split']('.')['length'])_0x3cfc76=_0x51524b;
else if(_0x3cfc76=imgCache[_0x51524b])_0x3cfc76=_0x3cfc76['path']['img'];
else throw'Image\x20is\x20not\x20found\x20'+_0x51524b;
_0x199794=_0x199794?_0x199794:{

};
_0x39b78a=_0x39b78a?_0x39b78a:'ig.AddImage';
'string'==typeof _0x39b78a&&(_0x39b78a=stringToFunction(_0x39b78a));
return new _0x39b78a(_0x4d83e8,_0x7bbbf4,_0x3cfc76,_0x199794);

};
ig['CallAsset']['addFrameImage']=function(_0x13d93f,_0x24305f,_0x4886d6,_0x568cdd,_0x30f49f){
var _0x172ccb=ig['CallAsset']['checkJson'](_0x4886d6);
if(0x2>_0x172ccb['length'])throw'not\x20a\x20frame\x20in\x20image',_0x4886d6;
if(_0x13d93f=ig['CallAsset']['addImage'](_0x13d93f,_0x24305f,_0x172ccb[0x0],_0x568cdd,_0x30f49f))_0x13d93f['frameName']=_0x4886d6,_0x13d93f['setFrame'](),_0x13d93f['setProperty']();
return _0x13d93f;

};
ig['CallAsset']['addSprite']=function(_0x49e894,_0x8b6373,_0x5168ce,_0x3ee46c,_0x18bae4){
var _0x2d303a='';
if(0x1<_0x5168ce['split']('.')['length'])_0x2d303a=_0x5168ce;
else if(_0x2d303a=imgCache[_0x5168ce])_0x2d303a=_0x2d303a['path']['img'];
else throw'Image\x20is\x20not\x20found',_0x5168ce;
_0x3ee46c=_0x3ee46c?_0x3ee46c:{

};
_0x18bae4=_0x18bae4?_0x18bae4:EntitySprite;
_0x49e894=ig['game']['spawnEntity'](_0x18bae4,_0x49e894,_0x8b6373,_0x3ee46c);
_0x49e894['setProperties'](_0x2d303a);
return _0x49e894;

};
ig['CallAsset']['addFrame']=function(_0x11d293,_0x2a9e00,_0x4ab2e4,_0xba47cb,_0x3104a3){
var _0x5af4c3=ig['CallAsset']['checkJson'](_0x4ab2e4);
if(0x2>_0x5af4c3['length'])throw'not\x20a\x20frame\x20in\x20image',_0x4ab2e4;
if(_0x11d293=ig['CallAsset']['addSprite'](_0x11d293,_0x2a9e00,_0x5af4c3[0x0],_0xba47cb,_0x3104a3))_0x11d293['frameName']=_0x4ab2e4,_0x11d293['setFrame'](),_0x11d293['setProperty']();
return _0x11d293;

};
ig['CallAsset']['addSpriter']=function(_0x4cf097,_0x24a057,_0x30c0e6,_0x1d8f59,_0x235a8b){
if(_0x30c0e6=SpriterScml['cache'][imgCache[_0x30c0e6]['path']['scml']])return _0x1d8f59=_0x1d8f59?_0x1d8f59:{

},_0x235a8b=_0x235a8b?_0x235a8b:EntitySpriterGroup,_0x1d8f59['scml']=_0x30c0e6,ig['game']['addGroup'](_0x4cf097,_0x24a057,_0x1d8f59,_0x235a8b);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-image')['defines'](function(){
ig['CustomImage']=ig['Class']['extend']({
'x':0x0,'y':0x0,'children':[],'groupParent':null,'visible':!0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x4c2e6e,_0x26f908){
this['x']=_0x4c2e6e;
this['y']=_0x26f908;

},'pos':{
'x':0x0,'y':0x0,'setTo':function(_0x599a70,_0x354524){
this['x']=_0x599a70;
this['y']=_0x354524;

}
},'size':{
'x':0x0,'y':0x0
},'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x3f6fee,_0x54eebe){
this['x']=_0x3f6fee;
this['y']=0x0==_0x54eebe?_0x54eebe:_0x54eebe?_0x54eebe:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x472774,_0x33d71a){
this['x']=_0x472774;
this['y']=0x0==_0x33d71a?_0x33d71a:_0x33d71a?_0x33d71a:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x4c4343,_0x423ebe){
this['x']=_0x4c4343*ig['system']['scale'];
this['y']=0x0==_0x423ebe?_0x423ebe:_0x423ebe?_0x423ebe*ig['system']['scale']:this['x'];

}
},'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x13257e,_0x56555c){
this['x']=_0x13257e;
this['y']=0x0==_0x56555c?0x0:_0x56555c?_0x56555c:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'exists':!0x0,'alive':!0x0,'_alive':!0x0,'data':null,'image':null,'loaded':!0x1,'width':0x0,'height':0x0,'init':function(_0x2833cf){
this['path']=_0x2833cf;
if(_0x2833cf=ig['Image']['cache'][_0x2833cf])this['image']=_0x2833cf,this['data']=this['image']['data'],this['loaded']=!0x0;

},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x8af966=0x0;
_0x8af966<this['children']['length'];
_0x8af966++)this['children'][_0x8af966]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x2b09f7=0x0;
_0x2b09f7<this['children']['length'];
_0x2b09f7++){
var _0x43c1c0=this['children'][_0x2b09f7];
_0x43c1c0['_alive']&&_0x43c1c0['revive']();

}
},'sorting':function(){
for(var _0x5046ea=[],_0x1fe269=0x0;
_0x1fe269<this['children']['length'];
_0x1fe269++){
var _0x67a480=this['children'][_0x1fe269];
_0x67a480&&_0x67a480['exists']&&_0x5046ea['push'](_0x67a480);

}this['children']=[];
for(_0x1fe269=0x0;
_0x1fe269<_0x5046ea['length'];
_0x1fe269++)this['children']['push'](_0x5046ea[_0x1fe269]);

},'update':function(){
this['sorting']();

},'draw':function(_0x1cf059,_0x2f3b0b,_0x58d7c3,_0x51dc12,_0x10962f,_0x56f2f2){
if(this['loaded']&&this['visible']){
_0x58d7c3=_0x58d7c3?_0x58d7c3:0x0;
_0x51dc12=_0x51dc12?_0x51dc12:0x0;
_0x10962f=_0x10962f?_0x10962f:this['width'];
_0x56f2f2=_0x56f2f2?_0x56f2f2:this['height'];
var _0x586487=0x0,_0x461030=0x0,_0x3dc47b=_0x10962f,_0xb2c9eb=_0x56f2f2,_0x4133c6=_0x10962f,_0x3a854a=_0x56f2f2;
if(this['curFrameData']){
this['curFrameData']['trimmed']&&(_0x586487=this['curFrameData']['spriteSourceSize']['x'],_0x461030=this['curFrameData']['spriteSourceSize']['y']);
var _0x4133c6=this['curFrameData']['frame']['w'],_0x3a854a=this['curFrameData']['frame']['h'],_0x3dc47b=_0x586487+_0x4133c6,_0x25da79=_0x461030+_0x3a854a,_0x5a676c=0x0,_0xb2c9eb=0x0;
_0x10962f<_0x3dc47b&&(_0x5a676c=_0x3dc47b-_0x10962f);
_0x56f2f2<_0x25da79&&(_0xb2c9eb=_0x25da79-_0x56f2f2);
_0x3dc47b=_0x4133c6-_0x5a676c;
_0xb2c9eb=_0x3a854a-_0xb2c9eb;
if(0x0>=_0x3dc47b||0x0>=_0xb2c9eb)return;

}_0x1cf059+=_0x586487;
_0x2f3b0b+=_0x461030;
ig['system']['context']['save']();
ig['system']['context']['drawImage'](this['data'],_0x58d7c3,_0x51dc12,_0x3dc47b,_0xb2c9eb,ig['system']['getDrawPos'](_0x1cf059),ig['system']['getDrawPos'](_0x2f3b0b),_0x3dc47b,_0xb2c9eb);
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
},'init':function(_0x55025c,_0x400938){
ig['merge'](this,_0x400938);
this['imgName']='';
for(var _0x2e4518 in imgCache)imgCache[_0x2e4518]['path']['img']==_0x55025c&&(this['imgName']=_0x2e4518);
this['parent'](_0x55025c);
this['checkProperties']();

},'checkProperties':function(){
var _0x2e5ffe=ig['Image']['cache'][this['path']],_0x1e95d7=this['imgName']['split']('.'),_0x1e95d7=jsonCache[_0x1e95d7[0x0]];
if(_0x2e5ffe)this['width']=_0x2e5ffe['width'],this['height']=_0x2e5ffe['height'];
else throw'image\x20hasn\x27t\x20been\x20loaded',this['imgName'];
_0x1e95d7&&(this['spriteData']=_0x1e95d7);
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
for(var _0x6e5c94=null,_0x49a5a7=0x0;
_0x49a5a7<this['spriteData']['frames']['length'];
_0x49a5a7++){
var _0x2c5671=this['spriteData']['frames'][_0x49a5a7];
if(_0x2c5671['filename']==this['frameName']){
_0x6e5c94=_0x2c5671;
break;

}
}if(_0x6e5c94)this['sourceX']=_0x6e5c94['frame']['x'],this['sourceY']=_0x6e5c94['frame']['y'],this['width']=_0x6e5c94['sourceSize']['w'],this['height']=_0x6e5c94['sourceSize']['h'],this['size']['x']=_0x6e5c94['sourceSize']['w'],this['size']['y']=_0x6e5c94['sourceSize']['h'],this['fullSize']['x']=this['size']['x'],this['fullSize']['y']=this['size']['y'],this['drawSize']['x']=this['size']['x'],this['drawSize']['y']=this['size']['y'],this['curFrameData']=_0x6e5c94;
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
'init':function(_0x373aa4,_0x38de55,_0x522875,_0x15d707){
this['parent'](_0x522875,_0x15d707);
this['x']=_0x373aa4;
this['y']=_0x38de55;

},'draw':function(){
0x1>this['size']['x']||0x1>this['size']['y']?(this['checkProperties'](),this['setFrame'](),this['spriteParent']['width']=this['width'],this['spriteParent']['height']=this['height'],this['spriteParent']['size']['x']=this['width'],this['spriteParent']['size']['y']=this['height']):0x1>this['drawSize']['x']||0x1>this['drawSize']['y']||this['parent'](this['x'],this['y'],this['sourceX'],this['sourceY'],this['drawSize']['x'],this['drawSize']['y']);

}
});
ig['SpriteAnimation']=ig['Class']['extend']({
'timer':null,'sequence':[],'frame':0x0,'tile':0x0,'loopCount':0x0,'isPlaying':!0x1,'init':function(_0xf487ed,_0x5e6d54,_0x145a16,_0x1d16d9,_0x1a6537){
this['spriteParent']=_0x1a6537;
this['sheet']=_0xf487ed;
this['pivot']={
'x':_0xf487ed['width']/0x2,'y':_0xf487ed['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x5e6d54;
this['sequence']=_0x145a16;
this['stop']=!!_0x1d16d9;
this['tile']=this['sequence'][0x0];
this['setFrame']();
this['onComplete']=new ig['AddSignal'](_0x1a6537);
this['onLoop']=new ig['AddSignal'](_0x1a6537);
this['onEnterFrame']=new ig['AddSignal'](_0x1a6537);
this['onStart']=new ig['AddSignal'](_0x1a6537);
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

},'gotoFrame':function(_0x526d41){
this['timer']['set'](this['frameTime']*-_0x526d41-0.0001);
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
var _0x3df400=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3df400/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3df400%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];
0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1;
0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1);
this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['setFrame'](),this['onEnterFrame']['dispatch']());
this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['onComplete']['dispatch']()):this['isComplete']=!0x1;

}
}
});
ig['GenerateFrameNames']=function(_0x3a11bf,_0x2dd9a4,_0x582840,_0x5eae3b,_0x39f933){
void 0x0===_0x5eae3b&&(_0x5eae3b='');
var _0x740b81=[],_0x1d57c7='';
if(_0x2dd9a4<_0x582840)for(;
_0x2dd9a4<=_0x582840;
_0x2dd9a4++){
_0x1d57c7='';
if('number'===typeof _0x39f933){
var _0x10197e=_0x2dd9a4['toString']();
if(_0x10197e['length']<_0x39f933)for(var _0x100d87=_0x39f933-_0x10197e['length'],_0x38aa05=0x0;
_0x38aa05<_0x100d87;
_0x38aa05++)_0x1d57c7+='0';
_0x1d57c7+=_0x10197e;

}else _0x1d57c7=_0x2dd9a4['toString']();
_0x1d57c7=_0x3a11bf+_0x1d57c7+_0x5eae3b;
_0x740b81['push'](_0x1d57c7);

}else for(;
_0x2dd9a4>=_0x582840;
_0x2dd9a4--){
if('number'===typeof _0x39f933){
_0x10197e=_0x2dd9a4['toString']();
if(_0x10197e['length']<_0x39f933){
_0x100d87=_0x39f933-_0x10197e['length'];
for(_0x38aa05=0x0;
_0x38aa05<_0x100d87;
_0x38aa05++)_0x1d57c7+='0';

}_0x1d57c7+=_0x10197e;

}else _0x1d57c7=_0x2dd9a4['toString']();
_0x1d57c7=_0x3a11bf+_0x1d57c7+_0x5eae3b;
_0x740b81['push'](_0x1d57c7);

}return _0x740b81;

};

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.custom-entity')['requires']('impact.entity')['defines'](function(){
EntityPos=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0x3cf5fd){
this['parentObj']=_0x3cf5fd;
this['x']=_0x3cf5fd['x'];
this['y']=_0x3cf5fd['y'];

},'setTo':function(_0x408c8b,_0x15e4e8){
this['x']=_0x408c8b?_0x408c8b:this['x'];
this['y']=_0x15e4e8?_0x15e4e8:this['y'];
this['parentObj']['x']=this['x'];
this['parentObj']['y']=this['y'];

}
});
EntityCustomEntity=ig['Entity']['extend']({
'name':'Entity','exists':!0x0,'alive':!0x0,'_alive':!0x0,'visible':!0x0,'_visible':!0x0,'zIndex':-0x1,'isResponsive':!0x0,'x':0x0,'y':0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x1244e6,_0x24ca45){
this['x']=_0x1244e6?_0x1244e6:this['x'];
this['y']=_0x24ca45?_0x24ca45:this['x'];

},'children':[],'groupParent':null,'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x559c78,_0x336b53){
this['x']=_0x559c78;
this['y']=0x0==_0x336b53?0x0:_0x336b53?_0x336b53:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x3a7712,_0xc6330b){
this['x']=_0x3a7712;
this['y']=0x0==_0xc6330b?0x0:_0xc6330b?_0xc6330b:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x1e5713,_0x252d2a){
this['x']=Math['abs'](_0x1e5713)*ig['system']['scale'];
this['y']=0x0==_0x252d2a?0x0:_0x252d2a?Math['abs'](_0x252d2a)*ig['system']['scale']:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','width':0x0,'height':0x0,'angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'isClicked':!0x1,'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x5c396c,_0x5b9962){
this['x']=_0x5c396c;
this['y']=0x0==_0x5b9962?0x0:_0x5b9962?_0x5b9962:this['x'];

}
},'gravityFactor':0x0,'forseenVisible':!0x1,'init':function(_0x595058,_0x4f9c06,_0x2389b5){
this['parent'](_0x595058,_0x4f9c06,_0x2389b5);
this['position']=new EntityPos(this);

},'setProperty':function(){

},'setRotation':function(_0x516c02){
this['_rotation']=_0x516c02;
this['angle']=this['rotation']['toDeg']();

},'setAngle':function(_0x2f55dc){
this['_angle']=_0x2f55dc;
this['rotation']=this['angle']['toRad']();

},'getBounds':function(_0x1db3fc,_0x39073e,_0x1d9a44,_0x18ebcd){
for(var _0x428757=0x0;
_0x428757<this['children']['length'];
_0x428757++){
var _0x2deae8=this['children'][_0x428757];
_0x2deae8&&_0x2deae8['exists']&&_0x2deae8['getBounds']&&(_0x2deae8=_0x2deae8['getBounds'](),null==_0x1db3fc?_0x1db3fc=_0x2deae8['x']:_0x2deae8['x']<_0x1db3fc&&(_0x1db3fc=_0x2deae8['x']),null==_0x39073e?_0x39073e=_0x2deae8['right']:_0x2deae8['right']>_0x39073e&&(_0x39073e=_0x2deae8['right']),null==_0x1d9a44?_0x1d9a44=_0x2deae8['y']:_0x2deae8['y']<_0x1d9a44&&(_0x1d9a44=_0x2deae8['y']),null==_0x18ebcd?_0x18ebcd=_0x2deae8['bottom']:_0x2deae8['bottom']>_0x18ebcd&&(_0x18ebcd=_0x2deae8['bottom']));

}return ig['game']['geom']['rectangle'](_0x1db3fc,_0x1d9a44,_0x39073e-_0x1db3fc,_0x18ebcd-_0x1d9a44);

},'toLocal':function(_0x25e321,_0xfb2b6f){
return new Vector2(_0x25e321-this['pos']['x'],_0xfb2b6f-this['pos']['y']);

},'toGlobal':function(_0x17f71a,_0x403a1c){
return ig['World']['parentPos'](this,_0x17f71a,_0x403a1c);

},'updateChildren':function(){
for(var _0x18add8=0x0;
_0x18add8<this['children']['length'];
_0x18add8++){
var _0x118859=this['children'][_0x18add8];
_0x118859&&_0x118859['exists']&&_0x118859['alive']&&_0x118859['update']&&_0x118859['update']();

}this['visible']!=this['_visible']&&(this['_visible']=this['visible']);

},'drawChildren':function(){
for(var _0x1ecd9b=0x0;
_0x1ecd9b<this['children']['length'];
_0x1ecd9b++){
var _0x269eba=this['children'][_0x1ecd9b];
_0x269eba&&_0x269eba['exists']&&_0x269eba['alive']&&_0x269eba['draw']&&_0x269eba['draw']();

}
},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x683532=0x0;
_0x683532<this['children']['length'];
_0x683532++)this['children'][_0x683532]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x597f9b=0x0;
_0x597f9b<this['children']['length'];
_0x597f9b++){
var _0x30ea7a=this['children'][_0x597f9b];
_0x30ea7a['_alive']&&_0x30ea7a['revive']();

}
},'sorting':function(){
for(var _0x28fd01=[],_0x2f5dbe=0x0;
_0x2f5dbe<this['children']['length'];
_0x2f5dbe++){
var _0xcb15a0=this['children'][_0x2f5dbe];
_0xcb15a0&&_0xcb15a0['exists']&&_0x28fd01['push'](_0xcb15a0);

}this['children']=[];
for(_0x2f5dbe=0x0;
_0x2f5dbe<_0x28fd01['length'];
_0x2f5dbe++)this['children']['push'](_0x28fd01[_0x2f5dbe]);

},'kill':function(){
this['exists']=!0x1;
for(var _0x5ff97e=0x0;
_0x5ff97e<this['children']['length'];
_0x5ff97e++)this['children'][_0x5ff97e]['kill']();
ig['game']['checkZIndexGroups']();
this['clearContext']();
this['parent']();

},'clearContext':function(){
var _0x19b4e3=ig['system']['context'];
_0x19b4e3['save']();
_0x19b4e3['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x19b4e3['restore']();

},'update':function(){
0x0>this['zIndex']||(this['sorting'](),this['parent']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-animation')['requires']('impact.animation','plugins.addon.raw-image','plugins.addon.add-signal')['defines'](function(){
ig['CustomAnimSheet']=ig['AnimationSheet']['extend']({
'init':function(_0x4302e1,_0x5d2203,_0x7db119){
this['image']=new ig['RawImage'](_0x4302e1);
this['width']=_0x5d2203?_0x5d2203:this['image']['size']['x'];
this['height']=_0x7db119?_0x7db119:this['image']['size']['y'];

}
});
ig['CustomAnimation']=ig['Animation']['extend']({
'init':function(_0x40756e,_0x1103ff,_0x26c0a9,_0x1ea568,_0xc8ccbd){
this['parent'](_0x40756e,_0x1103ff,_0x26c0a9,_0x1ea568);
this['onComplete']=new ig['AddSignal'](_0xc8ccbd);
this['onLoop']=new ig['AddSignal'](_0xc8ccbd);
this['onEnterFrame']=new ig['AddSignal'](_0xc8ccbd);
this['onStart']=new ig['AddSignal'](_0xc8ccbd);
this['isStarting']=this['isLooping']=this['isComplete']=!0x1;
this['prevFrame']=this['frame'];
this['isPaused']=!0x1;

},'update':function(){
this['isPaused']||(this['parent'](),this['sheet']['image']['update'](),0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1,0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1),this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['onEnterFrame']['dispatch']()),this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['onComplete']['dispatch']()):this['isComplete']=!0x1);

},'draw':function(_0x2da7db,_0x43f0d8){
var _0x2badd3=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x2da7db>ig['system']['width']||_0x43f0d8>ig['system']['height']||0x0>_0x2da7db+_0x2badd3||0x0>_0x43f0d8+_0x2badd3||0x1>this['sheet']['width']||0x1>this['sheet']['height']||this['sheet']['image']['drawTile'](_0x2da7db,_0x43f0d8,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.sprite')['requires']('game.entities.addon.custom-entity','plugins.addon.raw-image','plugins.addon.custom-animation','plugins.addon.sprite-animation','plugins.addon.add-signal')['defines'](function(){
EntitySprite=EntityCustomEntity['extend']({
'name':'Sprite','type':ig['Entity']['TYPE']['A'],'setAnimSheet':{

},'setAnims':{

},'typeSprite':0x0,'init':function(_0x20ec65,_0x34284a,_0x419ee0){
this['x']=_0x20ec65;
this['y']=_0x34284a;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x20ec65,_0x34284a,_0x419ee0);

},'setProperties':function(_0x2a91ac){
this['_frameName']=this['frameName']='';
this['anims']={

};
this['currentAnim']=null;
this['imgName']='';
for(var _0x3ca74d in imgCache)imgCache[_0x3ca74d]['path']['img']==_0x2a91ac&&(this['imgName']=_0x3ca74d);
this['path']=_0x2a91ac;
this['animSheet']=ig['CallAsset']['addImage'](0x0,0x0,this['imgName'],{
'spriteParent':this
},'ig.SpriteAnimationSheet');
this['width']=this['animSheet']['width'];
this['height']=this['animSheet']['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'addAnim':function(_0x2c9df8,_0x11f30e,_0x535335,_0x134e33){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x2c9df8+'\x20to.';
_0x11f30e=new ig['SpriteAnimation'](this['animSheet'],_0x11f30e,_0x535335,_0x134e33,this);
return this['anims'][_0x2c9df8]=_0x11f30e;

},'playAnim':function(_0x7c58e9){
var _0x542da7=this['anims'][_0x7c58e9];
_0x542da7&&!_0x542da7['isPlaying']&&(this['currentPlay']=_0x7c58e9,this['currentAnim']=_0x542da7,this['currentAnim']['isPlaying']=!0x0,this['currentAnim']['rewind']());

},'stopAnim':function(_0x3f08b5){
if((_0x3f08b5=this['anims'][_0x3f08b5])&&_0x3f08b5['isPlaying'])this['currentAnim']['isPlaying']=!0x1,this['currentPlay']='',this['currentAnim']=null,_0x3f08b5['rewind']();

},'addChild':function(_0x21ff1c){
_0x21ff1c['groupParent']=this;
this['children']['push'](_0x21ff1c);
ig['game']['checkZIndexGroups']();
try{
_0x21ff1c['setProperty']();

}catch(_0xcab940){

}
},'removeChild':function(_0x141503){
var _0x48971f=this['children']['indexOf'](_0x141503);
this['children']['splice'](_0x48971f,0x1);
_0x141503['zIndex']=-0x1;
_0x141503['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0x1813c8,_0x4637ca){
this['scale']['setTo'](_0x1813c8,_0x4637ca);
this['lastScale']['setTo'](_0x1813c8,_0x4637ca);
this['_scale']['setTo'](Math['abs'](_0x1813c8),Math['abs'](_0x4637ca));

},'getBounds':function(){
var _0x4eea96=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x4eea96['x'],_0x4eea96['right'],_0x4eea96['y'],_0x4eea96['bottom']);

},'setProperty':function(){
var _0x1effa3=this['width'],_0x1b217d=this['height'],_0x1b217d=ig['game']['geom']['rectangle'](-(_0x1effa3*this['anchor']['x']),-(_0x1b217d*this['anchor']['y']),_0x1effa3,_0x1b217d),_0x1effa3=[];
_0x1effa3[0x0]={
'x':_0x1b217d['x'],'y':_0x1b217d['y']
};
_0x1effa3[0x1]={
'x':_0x1b217d['right'],'y':_0x1b217d['y']
};
_0x1effa3[0x2]={
'x':_0x1b217d['right'],'y':_0x1b217d['bottom']
};
_0x1effa3[0x3]={
'x':_0x1b217d['x'],'y':_0x1b217d['bottom']
};
for(_0x1b217d=0x0;
_0x1b217d<_0x1effa3['length'];
_0x1b217d++){
var _0x22771f=ig['World']['parentPos'](this,_0x1effa3[_0x1b217d]['x'],_0x1effa3[_0x1b217d]['y']);
_0x1effa3[_0x1b217d]={
'x':_0x22771f['x'],'y':_0x22771f['y']
};

}_0x1effa3=ig['World']['getBounds'](_0x1effa3);
this['pos']['x']=_0x1effa3['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x1effa3['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x1b217d=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x1b217d['x'],this['pos']['y']=_0x1b217d['y']);
this['size']['x']=_0x1effa3['width'];
this['size']['y']=_0x1effa3['height'];
_0x1effa3=this['lastScale']['y'];
_0x1b217d=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x1b217d!=_0x1effa3)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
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
var _0x2b1c70=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x365a06=_0x2b1c70['x']+this['x']-ig['game']['screen']['x'],_0x2b1c70=_0x2b1c70['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x2b1c70=ig['responsive']['toAnchor'](_0x365a06,_0x2b1c70,ig['game']['anchorType']),_0x365a06=_0x2b1c70['x'],_0x2b1c70=_0x2b1c70['y']);
var _0x23c68b=0x1,_0x4c9a74=0x1;
0x0>this['scale']['x']&&(_0x23c68b=-0x1);
0x0>this['scale']['y']&&(_0x4c9a74=-0x1);
var _0x44f022=ig['system']['context'];
_0x44f022['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x44f022['translate'](ig['system']['getDrawPos'](_0x365a06),ig['system']['getDrawPos'](_0x2b1c70));
_0x44f022['rotate'](this['rotation']);
_0x44f022['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x23c68b||0x0>_0x4c9a74)_0x44f022['save'](),_0x44f022['scale'](_0x23c68b,_0x4c9a74);
_0x44f022['translate'](ig['system']['getDrawPos'](-_0x365a06),ig['system']['getDrawPos'](-_0x2b1c70));
this['drawImage']();
this['drawChildren']();
(0x0>_0x23c68b||0x0>_0x4c9a74)&&_0x44f022['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x44f022['restore']();

}
},'drawImage':function(){
var _0x518c8d=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x29d0c1=_0x518c8d['y'],_0x3244eb=this['height'];
targetX=this['x']+_0x518c8d['x']-this['width']*this['anchor']['x']-ig['game']['screen']['x'];
targetY=this['y']+_0x29d0c1-_0x3244eb*this['anchor']['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x518c8d=ig['responsive']['toAnchor'](targetX,targetY,ig['game']['anchorType']),targetX=_0x518c8d['x'],targetY=_0x518c8d['y']);
this['drawPos']=new Vector2(targetX,targetY);
_0x518c8d=ig['system']['context'];
_0x518c8d['save']();
_0x518c8d['translate'](ig['system']['getDrawPos'](targetX),ig['system']['getDrawPos'](targetY));
this['animSheet']['draw']();
_0x518c8d['translate'](ig['system']['getDrawPos'](-targetX),ig['system']['getDrawPos'](-targetY));
_0x518c8d['restore']();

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
'name':'Group','init':function(_0xd51edf,_0x3016d2,_0x36841d){
this['x']=_0xd51edf?_0xd51edf:0x0;
this['y']=_0x3016d2?_0x3016d2:0x0;
this['parent'](_0xd51edf,_0x3016d2,_0x36841d);

},'add':function(_0xf9cb78){
_0xf9cb78['groupParent']=this;
this['children']['push'](_0xf9cb78);
ig['game']['checkZIndexGroups']();
try{
_0xf9cb78['setProperty']();

}catch(_0x1fb794){

}this['setLength']();

},'remove':function(_0x2397ff){
var _0x8dd7cb=this['children']['indexOf'](_0x2397ff);
this['children']['splice'](_0x8dd7cb,0x1);
_0x2397ff['zIndex']=-0x1;
_0x2397ff['groupParent']=null;
ig['game']['checkZIndexGroups']();
_0x2397ff['setProperty']&&_0x2397ff['setProperty']();
this['setLength']();

},'removeAll':function(){
for(var _0x478e1a=0x0;
_0x478e1a<this['children']['length'];
_0x478e1a++){
var _0x305917=this['children'][_0x478e1a];
_0x305917['zIndex']=-0x1;
_0x305917['groupParent']=null;

}this['children']=[];
ig['game']['checkZIndexGroups']();
this['setProperty']();
this['setLength']();

},'bringToTop':function(_0x9fee70){
var _0x1a245b=this['children']['indexOf'](_0x9fee70);
this['children']['splice'](_0x1a245b,0x1);
this['children']['push'](_0x9fee70);
ig['game']['checkZIndexGroups']();

},'sendToBack':function(_0x38659a){
var _0x34b52f=this['children']['indexOf'](_0x38659a);
this['children']['splice'](_0x34b52f,0x1);
this['children']['splice'](0x0,0x0,_0x38659a);
ig['game']['checkZIndexGroups']();

},'getBounds':function(){
return this['parent'](this['pos']['x'],this['pos']['x'],this['pos']['y'],this['pos']['y']);

},'setProperty':function(){
var _0x5e9d34=this['groupParent']?ig['World']['parentPos'](this['groupParent'],this['x'],this['y']):{
'x':this['x'],'y':this['y']
},_0x381ae6=_0x5e9d34['y'];
this['pos']['x']=_0x5e9d34['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x381ae6-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5e9d34=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x5e9d34['x'],this['pos']['y']=_0x5e9d34['y']);
_0x5e9d34=this['lastScale']['y'];
_0x381ae6=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x381ae6!=_0x5e9d34)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);
this['anchor']['setTo'](0x0);

},'setScale':function(_0x5db4cb,_0x2173c7){
this['scale']['setTo'](_0x5db4cb,_0x2173c7);
this['lastScale']['setTo'](_0x5db4cb,_0x2173c7);
this['_scale']['setTo'](_0x5db4cb,_0x2173c7);

},'setLength':function(){
var _0x353865=this['getBounds']();
this['width']=_0x353865['width'];
this['height']=_0x353865['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'sortByYAscending':function(){
for(var _0xc43f23=[];
_0xc43f23['length']<this['children']['length'];
){
for(var _0x296c8c=null,_0x2c8fde=0x0;
_0x2c8fde<this['children']['length'];
_0x2c8fde++){
var _0x1780d1=this['children'][_0x2c8fde];
if(!(0x0<=_0xc43f23['indexOf'](_0x1780d1)))if(_0x296c8c){
var _0x396d28=_0x1780d1['getBounds'](),_0x396d28=_0x396d28['y']+_0x396d28['height'],_0x223c94=_0x296c8c['getBounds']();
_0x396d28<_0x223c94['y']+_0x223c94['height']&&(_0x296c8c=_0x1780d1);

}else _0x296c8c=_0x1780d1;

}_0xc43f23['push'](_0x296c8c);

}this['children']=[];
for(_0x2c8fde=0x0;
_0x2c8fde<_0xc43f23['length'];
_0x2c8fde++)_0x1780d1=_0xc43f23[_0x2c8fde],this['children']['push'](_0x1780d1);
ig['game']['checkZIndexGroups']();
this['setLength']();

},'update':function(){
this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&(this['sorting'](),this['updateChildren'](),this['setLength'](),this['setProperty']());

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']){
var _0x5d9766=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x3bb2b5=_0x5d9766['x']+this['x']-ig['game']['screen']['x'],_0x5d9766=_0x5d9766['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5d9766=ig['responsive']['toAnchor'](_0x3bb2b5,_0x5d9766,ig['game']['anchorType']),_0x3bb2b5=_0x5d9766['x'],_0x5d9766=_0x5d9766['y']);
var _0x18acb1=0x1,_0x3bea8f=0x1;
0x0>this['scale']['x']&&(_0x18acb1=-0x1);
0x0>this['scale']['y']&&(_0x3bea8f=-0x1);
var _0x430aff=ig['system']['context'];
_0x430aff['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x430aff['translate'](ig['system']['getDrawPos'](_0x3bb2b5),ig['system']['getDrawPos'](_0x5d9766));
_0x430aff['rotate'](this['rotation']);
_0x430aff['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x18acb1||0x0>_0x3bea8f)_0x430aff['save'](),_0x430aff['scale'](_0x18acb1,_0x3bea8f);
_0x430aff['translate'](ig['system']['getDrawPos'](-_0x3bb2b5),ig['system']['getDrawPos'](-_0x5d9766));
this['drawChildren']();
(0x0>_0x18acb1||0x0>_0x3bea8f)&&_0x430aff['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
_0x430aff['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-image')['requires']('plugins.addon.raw-image')['defines'](function(){
ig['AddImage']=ig['RawImage']['extend']({
'name':'Image','sourceX':0x0,'sourceY':0x0,'spriteData':null,'isReady':!0x1,'isResponsive':!0x0,'init':function(_0xf537ad,_0x1e5ba2,_0x5da15f,_0x3fec09){
this['parent'](_0x5da15f,_0x3fec09);
this['x']=_0xf537ad;
this['y']=_0x1e5ba2;
this['oriData']=this['data'];

},'addChild':function(_0x3fcd15){
_0x3fcd15['groupParent']=this;
this['children']['push'](_0x3fcd15);
ig['game']['checkZIndexGroups']();
try{
_0x3fcd15['setProperty']();

}catch(_0x6f8f87){

}
},'removeChild':function(_0x329773){
var _0x3d957a=this['children']['indexOf'](_0x329773);
this['children']['splice'](_0x3d957a,0x1);
_0x329773['zIndex']=-0x1;
_0x329773['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setProperty':function(){
var _0x54d747=this['setLength'](),_0x502439=_0x54d747['x'],_0x54d747=_0x54d747['y'],_0x484c07=-(_0x502439*this['anchor']['x']),_0x3b133c=-(_0x54d747*this['anchor']['y']);
this['groupParent']&&ig['World']['parentPos'](this['groupParent'],this['x'],this['y']);
_0x54d747=ig['game']['geom']['rectangle'](_0x484c07,_0x3b133c,_0x502439,_0x54d747);
_0x502439=[];
_0x502439[0x0]={
'x':_0x54d747['x'],'y':_0x54d747['y']
};
_0x502439[0x1]={
'x':_0x54d747['right'],'y':_0x54d747['y']
};
_0x502439[0x2]={
'x':_0x54d747['right'],'y':_0x54d747['bottom']
};
_0x502439[0x3]={
'x':_0x54d747['x'],'y':_0x54d747['bottom']
};
for(_0x54d747=0x0;
_0x54d747<_0x502439['length'];
_0x54d747++)_0x484c07=ig['World']['parentPos'](this,_0x502439[_0x54d747]['x'],_0x502439[_0x54d747]['y']),_0x502439[_0x54d747]={
'x':_0x484c07['x'],'y':_0x484c07['y']
};
_0x502439=ig['World']['getBounds'](_0x502439);
this['pos']['x']=_0x502439['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x502439['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x54d747=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x54d747['x'],this['pos']['y']=_0x54d747['y']);
this['size']['x']=_0x502439['width'];
this['size']['y']=_0x502439['height'];
_0x502439=this['lastScale']['y'];
_0x54d747=this['scale']['y'];
(this['scale']['x']!=this['lastScale']['x']||_0x54d747!=_0x502439)&&this['setScale'](this['scale']['x'],this['scale']['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'setLength':function(){
var _0x11af45={
'x':this['size']['x'],'y':this['size']['y']
};
this['curFrameData']?(_0x11af45['x']=this['curFrameData']['frame']['w'],_0x11af45['y']=this['curFrameData']['frame']['h']):0x0>=this['frameName']['length']&&(_0x11af45['x']=this['width'],_0x11af45['y']=this['height']);
return _0x11af45;

},'setAngle':function(_0x4a37c7){
this['_angle']=_0x4a37c7;
this['rotation']=this['angle']['toRad']();

},'setRotation':function(_0x1097ae){
this['_rotation']=_0x1097ae;
this['angle']=this['rotation']['toDeg']();

},'getBounds':function(){
return ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

},'updateChildren':function(){
for(var _0x287284=0x0;
_0x287284<this['children']['length'];
_0x287284++){
var _0x15e92a=this['children'][_0x287284];
_0x15e92a&&_0x15e92a['exists']&&_0x15e92a['alive']&&_0x15e92a['update']&&_0x15e92a['update']();

}
},'drawChildren':function(){
for(var _0x1c539b=0x0;
_0x1c539b<this['children']['length'];
_0x1c539b++){
var _0x55758f=this['children'][_0x1c539b];
_0x55758f&&_0x55758f['exists']&&_0x55758f['alive']&&_0x55758f['draw']&&_0x55758f['draw']();

}
},'kill':function(){
this['exists']=!0x1;
for(var _0x292d1a=0x0;
_0x292d1a<this['children']['length'];
_0x292d1a++)this['children'][_0x292d1a]['kill']();
ig['game']['checkZIndexGroups']();
_0x292d1a=ig['system']['context'];
_0x292d1a['save']();
_0x292d1a['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x292d1a['restore']();

},'setScale':function(_0x3cbeb4,_0x30ea5b){
this['scale']['setTo'](_0x3cbeb4,_0x30ea5b);
this['lastScale']['setTo'](_0x3cbeb4,_0x30ea5b);
this['_scale']['setTo'](Math['abs'](_0x3cbeb4),Math['abs'](_0x30ea5b));

},'update':function(){
this['parent']();
this['setProperty']();
this['updateChildren']();

},'draw':function(){
if(this['exists']&&this['visible'])if(0x1>this['size']['x']||0x1>this['size']['y'])this['checkProperties'](),this['setFrame']();
else if(!(0x1>this['drawSize']['x']||0x1>this['drawSize']['y'])){
var _0x530238=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x4399a6=_0x530238['x']+this['x']-ig['game']['screen']['x'],_0x530238=_0x530238['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x530238=ig['responsive']['toAnchor'](_0x4399a6,_0x530238,ig['game']['anchorType']),_0x4399a6=_0x530238['x'],_0x530238=_0x530238['y']);
var _0x1d3efb=this['sourceX'],_0x13862a=this['sourceY'],_0x29a818=this['drawSize']['x'],_0x28f4d9=this['drawSize']['y'],_0x2a6566=0x1,_0x4131fc=0x1;
0x0>this['scale']['x']&&(_0x2a6566=-0x1);
0x0>this['scale']['y']&&(_0x4131fc=-0x1);
this['rotation']['toDeg']();
var _0x1ce2f9=this['size']['x'],_0x447fae=this['size']['y'];
this['curFrameData']?(_0x1ce2f9=this['curFrameData']['frame']['w'],_0x447fae=this['curFrameData']['frame']['h']):0x0>=this['frameName']['length']&&(_0x1ce2f9=this['width'],_0x447fae=this['height']);
var _0x1ce2f9=_0x1ce2f9*this['anchor']['x'],_0x447fae=_0x447fae*this['anchor']['y'],_0x27a821=ig['system']['context'];
_0x27a821['save']();
0x1!=this['alpha']&&(_0x27a821['globalAlpha']=this['alpha']);
_0x27a821['translate'](ig['system']['getDrawPos'](_0x4399a6),ig['system']['getDrawPos'](_0x530238));
_0x27a821['rotate'](this['rotation']);
_0x27a821['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x2a6566||0x0>_0x4131fc)_0x27a821['save'](),_0x27a821['scale'](_0x2a6566,_0x4131fc);
_0x27a821['translate'](ig['system']['getDrawPos'](-_0x4399a6),ig['system']['getDrawPos'](-_0x530238));
_0x27a821['translate'](ig['system']['getDrawPos'](_0x4399a6-_0x1ce2f9),ig['system']['getDrawPos'](_0x530238-_0x447fae));
this['parent'](0x0,0x0,_0x1d3efb,_0x13862a,_0x29a818,_0x28f4d9,!0x1,!0x1);
_0x27a821['translate'](ig['system']['getDrawPos'](-_0x4399a6+_0x1ce2f9),ig['system']['getDrawPos'](-_0x530238+_0x447fae));
this['drawChildren']();
(0x0>_0x2a6566||0x0>_0x4131fc)&&_0x27a821['restore']();
0x1!=this['alpha']&&(_0x27a821['globalAlpha']=0x1);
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
},'init':function(_0x58d11b,_0x133a9b,_0x5db304){
this['x']=_0x58d11b;
this['y']=_0x133a9b;
this['parent'](_0x58d11b,_0x133a9b,_0x5db304);
this['showText']='';
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);

},'inputProperty':function(_0xab9b46,_0x1bca56,_0xf3a86a){
this['showText']=_0xab9b46;
this['fontSize']=_0x1bca56;
this['fontType']=_0xf3a86a;
this['updateText']();

},'setShadow':function(_0x261802,_0x2e6bb8,_0x448899,_0x41d649,_0x450e6c,_0x473c53){
void 0x0===_0x261802&&(_0x261802=0x0);
void 0x0===_0x2e6bb8&&(_0x2e6bb8=0x0);
void 0x0===_0x448899&&(_0x448899='rgba(0,\x200,\x200,\x201)');
void 0x0===_0x41d649&&(_0x41d649=0x0);
void 0x0===_0x450e6c&&(_0x450e6c=!0x0);
void 0x0===_0x473c53&&(_0x473c53=!0x0);
this['style']['shadowOffsetX']=_0x261802;
this['style']['shadowOffsetY']=_0x2e6bb8;
this['style']['shadowColor']=_0x448899;
this['style']['shadowBlur']=_0x41d649;
this['style']['shadowStroke']=_0x450e6c;
this['style']['shadowFill']=_0x473c53;
this['style']['enableShadow']=!0x0;
return this;

},'checkLines':function(){
var _0x3334ee='';
try{
var _0x187a2b=this['showText'],_0x1a09b6=_0x187a2b['split']('\x0a');

}catch(_0x21c410){
throw'text\x20not\x20detected';

}_0x187a2b=this['showText'];
_0x1a09b6=_0x187a2b['split']('\x0a');
if(this['wordWrap']){
var _0x187a2b=ig['system']['context'],_0x31182=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x187a2b['save']();
_0x187a2b['font']=_0x31182;
0x0<this['strokeThickness']&&(_0x187a2b['strokeStyle']=this['stroke'],_0x187a2b['lineWidth']=this['strokeThickness']);
for(_0x31182=0x0;
_0x31182<_0x1a09b6['length'];
_0x31182++){
for(var _0x8dd9f7=_0x1a09b6[_0x31182]['split']('\x20'),_0x2fbb5a=0x0,_0x17a31b=0x0;
_0x17a31b<_0x8dd9f7['length'];
_0x17a31b++){
var _0x49cde8=_0x8dd9f7[_0x17a31b],_0xb015ca='\x20';
_0x17a31b==_0x8dd9f7['length']-0x1&&(_0xb015ca='');
_0x49cde8+=_0xb015ca;
_0xb015ca=_0x187a2b['measureText'](_0x49cde8)['width'];
_0x2fbb5a+=_0xb015ca;
_0x2fbb5a>=this['wordWrapWidth']&&(_0x49cde8='\x0a'+_0x49cde8,_0x2fbb5a=_0xb015ca);
_0x3334ee+=_0x49cde8;

}_0x31182<_0x1a09b6['length']-0x1&&(_0x3334ee+='\x0a');

}_0x187a2b['restore']();
return _0x3334ee;

}return _0x187a2b;

},'updateText':function(){
this['lines']=[];
for(var _0x5d15db=this['checkLines']()['split']('\x0a'),_0x412df3=0x0;
_0x412df3<_0x5d15db['length'];
_0x412df3++)this['lines']['push'](_0x5d15db[_0x412df3]);
this['textAnchor']['x']=0x0;
switch(this['align']){
case'right':this['textAnchor']['x']=0x1;
break;
case'center':this['textAnchor']['x']=0.5;
break;
case'left':this['textAnchor']['x']=0x0;

}this['getDimension']();

},'getDimension':function(){
var _0x9445ab=ig['system']['context'],_0xf38eed=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x9445ab['save']();
_0x9445ab['font']=_0xf38eed;
for(var _0xf38eed=null,_0x81c233=0x0,_0x1b2ea5=0x0;
_0x1b2ea5<this['lines']['length'];
_0x1b2ea5++){
for(var _0x4d1c78=this['lines'][_0x1b2ea5],_0x727387=0x0,_0x2790ad=0x0;
_0x2790ad<_0x4d1c78['length'];
_0x2790ad++)var _0x438ed8=_0x9445ab['measureText'](_0x4d1c78[_0x2790ad])['width'],_0x727387=_0x727387+_0x438ed8;
_0xf38eed?_0x727387>_0xf38eed&&(_0xf38eed=_0x727387):_0xf38eed=_0x727387;
_0x81c233+=this['fontSize']+this['lineSpacing'];

}this['width']=_0xf38eed;
this['height']=_0x81c233;
_0x9445ab['restore']();

},'setLength':function(){
var _0x267e49=this['_scale']['x']*this['width'],_0x43076d=this['_scale']['y']*this['height'],_0x267e49=this['groupParent']?ig['World']['getGlobalDimension'](this['groupParent'],_0x267e49,_0x43076d):{
'width':_0x267e49,'height':_0x43076d
};
return{
'x':_0x267e49['width'],'y':_0x267e49['height']
};

},'setScale':function(_0x50c2cb,_0x38c96f){
this['scale']['setTo'](_0x50c2cb,_0x38c96f);
this['lastScale']['setTo'](_0x50c2cb,_0x38c96f);
this['_scale']['setTo'](Math['abs'](_0x50c2cb),Math['abs'](_0x38c96f));

},'setText':function(_0x575e7d){
this['showText']=_0x575e7d+'';

},'getBounds':function(){
var _0x3dc211=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x3dc211['x'],_0x3dc211['right'],_0x3dc211['y'],_0x3dc211['bottom']);

},'setProperty':function(){
var _0x14e0bb=this['width'],_0x5355c7=this['height'],_0xfd542a=-(_0x14e0bb*this['anchor']['x']),_0x34488c=-(_0x5355c7*this['anchor']['y']);
0x0>this['scale']['x']&&(_0xfd542a=-((0x1-this['anchor']['x'])*_0x14e0bb));
0x0>this['scale']['y']&&(_0x34488c=-((0x1-this['anchor']['y'])*_0x5355c7));
_0x5355c7=ig['game']['geom']['rectangle'](_0xfd542a,_0x34488c,_0x14e0bb,_0x5355c7);
_0x14e0bb=[];
_0x14e0bb[0x0]={
'x':_0x5355c7['x'],'y':_0x5355c7['y']
};
_0x14e0bb[0x1]={
'x':_0x5355c7['right'],'y':_0x5355c7['y']
};
_0x14e0bb[0x2]={
'x':_0x5355c7['right'],'y':_0x5355c7['bottom']
};
_0x14e0bb[0x3]={
'x':_0x5355c7['x'],'y':_0x5355c7['bottom']
};
for(_0x5355c7=0x0;
_0x5355c7<_0x14e0bb['length'];
_0x5355c7++)_0xfd542a=ig['World']['parentPos'](this,_0x14e0bb[_0x5355c7]['x'],_0x14e0bb[_0x5355c7]['y']),_0x14e0bb[_0x5355c7]={
'x':_0xfd542a['x'],'y':_0xfd542a['y']
};
_0x14e0bb=ig['World']['getBounds'](_0x14e0bb);
this['pos']['x']=_0x14e0bb['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x14e0bb['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5355c7=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x5355c7['x'],this['pos']['y']=_0x5355c7['y']);
this['size']['x']=_0x14e0bb['width'];
this['size']['y']=_0x14e0bb['height'];
_0x14e0bb=this['lastScale']['y'];
_0x5355c7=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x5355c7!=_0x14e0bb)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'addChild':function(_0x4be8e6){
_0x4be8e6['groupParent']=this;
this['children']['push'](_0x4be8e6);
ig['game']['checkZIndexGroups']();
try{
_0x4be8e6['setProperty']();

}catch(_0xc444ec){

}
},'removeChild':function(_0x1ed0d6){
var _0x347440=this['children']['indexOf'](_0x1ed0d6);
this['children']['splice'](_0x347440,0x1);
_0x1ed0d6['zIndex']=-0x1;
_0x1ed0d6['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'checkPointer':function(){
if(this['inputEnabled']){
var _0x473623=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x527b92=ig['game']['pointer']['pos'];
_0x527b92['x']>=_0x473623['x']&&_0x527b92['x']<=_0x473623['right']&&_0x527b92['y']>=_0x473623['y']&&_0x527b92['y']<=_0x473623['bottom']&&ig['game']['pointer']['check'](this);

}
},'update':function(){
this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&(this['sorting'](),this['updateText'](),this['setProperty'](),this['updateChildren'](),this['checkPointer'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'setGradient':function(_0x1a6816,_0x42a8ec,_0x270a7c){
0x2>_0x1a6816['length']||(this['gradientData']['enabled']=!0x0,this['gradientData']['colors']=_0x1a6816,this['gradientData']['typeGradient']=_0x270a7c?_0x270a7c:'none',this['gradientData']['gradientPos']=_0x42a8ec);

},'draw':function(){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x2a2e95=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x1b16c2=_0x2a2e95['x']+this['x']-ig['game']['screen']['x'],_0x5ea0d4=_0x2a2e95['y']+this['y']-ig['game']['screen']['y'],_0x2a2e95=_0x1b16c2-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x1f65a5=_0x5ea0d4-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0x2286bf=ig['responsive']['toAnchor'](_0x2a2e95,_0x1f65a5,ig['game']['anchorType']),_0x2a2e95=_0x2286bf['x'],_0x1f65a5=_0x2286bf['y'],_0x2286bf=ig['responsive']['toAnchor'](_0x1b16c2,_0x5ea0d4,ig['game']['anchorType']),_0x1b16c2=_0x2286bf['x'],_0x5ea0d4=_0x2286bf['y'];
var _0x1cd985=_0x2286bf=0x1;
0x0>this['scale']['x']&&(_0x2286bf=-0x1);
0x0>this['scale']['y']&&(_0x1cd985=-0x1);
var _0x4e5826=ig['system']['context'],_0x2f4fb2=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x4e5826['save']();
0x1!=this['alpha']&&(_0x4e5826['globalAlpha']=this['alpha']);
_0x4e5826['translate'](ig['system']['getDrawPos'](_0x1b16c2),ig['system']['getDrawPos'](_0x5ea0d4));
_0x4e5826['rotate'](this['rotation']);
_0x4e5826['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x2286bf||0x0>_0x1cd985)_0x4e5826['save'](),_0x4e5826['scale'](_0x2286bf,_0x1cd985);
_0x4e5826['translate'](ig['system']['getDrawPos'](-_0x1b16c2),ig['system']['getDrawPos'](-_0x5ea0d4));
if(this['gradientData']['enabled']){
for(var _0x1b16c2=this['gradientData']['gradientPos'],_0x5ea0d4=_0x4e5826['createLinearGradient'](this['pos']['x'],this['pos']['y'],this['pos']['x']+_0x1b16c2['x'],this['pos']['y']+_0x1b16c2['y']),_0x3d1e98=0x1/(this['gradientData']['colors']['length']-0x1),_0x1ef2fb=0x0,_0x1b16c2=0x0;
_0x1b16c2<this['gradientData']['colors']['length'];
_0x1b16c2++){
var _0x22a5f3=this['gradientData']['colors'][_0x1b16c2],_0x1ef2fb=_0x1ef2fb+_0x3d1e98*_0x1b16c2;
0x1<_0x1ef2fb&&(_0x1ef2fb=0x1);
_0x5ea0d4['addColorStop'](_0x1ef2fb+'',_0x22a5f3);

}_0x1b16c2=_0x5ea0d4;

}else _0x1b16c2=this['fill'];
_0x4e5826['fillStyle']=_0x1b16c2;
_0x4e5826['textBaseline']='alphabetic';
_0x4e5826['font']=_0x2f4fb2;
_0x4e5826['textAlign']=this['align'];
_0x4e5826['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x4e5826['save'](),_0x4e5826['shadowOffsetX']=this['style']['shadowOffsetX'],_0x4e5826['shadowOffsetY']=this['style']['shadowOffsetY'],_0x4e5826['shadowColor']=this['style']['shadowColor'],_0x4e5826['shadowBlur']=this['style']['shadowBlur']);
for(_0x1b16c2=0x0;
_0x1b16c2<this['lines']['length'];
_0x1b16c2++)_0x2f4fb2=this['lines'][_0x1b16c2],_0x5ea0d4=this['fontSize']+this['lineSpacing'],_0x5ea0d4=_0x1f65a5+0.8*_0x5ea0d4+_0x1b16c2*_0x5ea0d4,0x0<this['strokeThickness']&&(_0x4e5826['strokeStyle']=this['stroke'],_0x4e5826['lineWidth']=this['strokeThickness'],_0x4e5826['strokeText'](_0x2f4fb2,_0x2a2e95,_0x5ea0d4));
this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x4e5826['restore']();
for(_0x1b16c2=0x0;
_0x1b16c2<this['lines']['length'];
_0x1b16c2++)_0x2f4fb2=this['lines'][_0x1b16c2],_0x5ea0d4=this['fontSize']+this['lineSpacing'],_0x5ea0d4=_0x1f65a5+0.8*_0x5ea0d4+_0x1b16c2*_0x5ea0d4,_0x4e5826['fillText'](_0x2f4fb2,_0x2a2e95,_0x5ea0d4);
this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x4e5826['restore']();
this['drawChildren']();
(0x0>_0x2286bf||0x0>_0x1cd985)&&_0x4e5826['restore']();
0x1!=this['alpha']&&(_0x4e5826['globalAlpha']=0x1);
_0x4e5826['restore']();

}
},'rotateChar':function(_0x46e347,_0x273428,_0x4cfbce){
var _0x1ed4c9=ig['system']['context'];
_0x1ed4c9['save']();
_0x1ed4c9['translate'](ig['system']['getDrawPos'](_0x46e347['x']),ig['system']['getDrawPos'](_0x46e347['y']));
_0x1ed4c9['rotate'](_0x4cfbce);
_0x1ed4c9['translate'](ig['system']['getDrawPos'](-_0x46e347['x']),ig['system']['getDrawPos'](-_0x46e347['y']));
_0x1ed4c9['fillText'](_0x273428,_0x46e347['x'],_0x46e347['y']);
_0x1ed4c9['restore']();

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

},'measureText':function(_0x2607ee){
var _0x3a03b2=ig['system']['context'];
_0x3a03b2['save']();
_0x3a03b2['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x2607ee=_0x3a03b2['measureText'](_0x2607ee)['width'];
_0x3a03b2['restore']();
return _0x2607ee;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.manual-draw-entity')['requires']('game.entities.addon.custom-entity','plugins.addon.add-signal')['defines'](function(){
EntityManualDrawEntity=EntityCustomEntity['extend']({
'type':ig['Entity']['TYPE']['A'],'init':function(_0x1fd759,_0x5ef798,_0x2efb4a){
this['x']=_0x1fd759;
this['y']=_0x5ef798;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x1fd759,_0x5ef798,_0x2efb4a);

},'setShape':function(){

},'addChild':function(_0x2633f7){
_0x2633f7['groupParent']=this;
this['children']['push'](_0x2633f7);
ig['game']['checkZIndexGroups']();
try{
_0x2633f7['setProperty']();

}catch(_0x1a5142){

}
},'removeChild':function(_0x2c9cc7){
var _0x5c5309=this['children']['indexOf'](_0x2c9cc7);
this['children']['splice'](_0x5c5309,0x1);
_0x2c9cc7['zIndex']=-0x1;
_0x2c9cc7['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0x46200b,_0x28fafe){
this['scale']['setTo'](_0x46200b,_0x28fafe);
this['lastScale']['setTo'](_0x46200b,_0x28fafe);
this['_scale']['setTo'](Math['abs'](_0x46200b),Math['abs'](_0x28fafe));

},'getBounds':function(){
var _0x44cc14=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x44cc14['x'],_0x44cc14['right'],_0x44cc14['y'],_0x44cc14['bottom']);

},'setProperty':function(){
var _0x3ea15f=this['width'],_0xc4be04=this['height'],_0xc4be04=ig['game']['geom']['rectangle'](-(_0x3ea15f*this['anchor']['x']),-(_0xc4be04*this['anchor']['y']),_0x3ea15f,_0xc4be04),_0x3ea15f=[];
_0x3ea15f[0x0]={
'x':_0xc4be04['x'],'y':_0xc4be04['y']
};
_0x3ea15f[0x1]={
'x':_0xc4be04['right'],'y':_0xc4be04['y']
};
_0x3ea15f[0x2]={
'x':_0xc4be04['right'],'y':_0xc4be04['bottom']
};
_0x3ea15f[0x3]={
'x':_0xc4be04['x'],'y':_0xc4be04['bottom']
};
for(_0xc4be04=0x0;
_0xc4be04<_0x3ea15f['length'];
_0xc4be04++){
var _0x2ee3ea=ig['World']['parentPos'](this,_0x3ea15f[_0xc4be04]['x'],_0x3ea15f[_0xc4be04]['y']);
_0x3ea15f[_0xc4be04]={
'x':_0x2ee3ea['x'],'y':_0x2ee3ea['y']
};

}_0x3ea15f=ig['World']['getBounds'](_0x3ea15f);
this['pos']['x']=_0x3ea15f['x'];
this['pos']['y']=_0x3ea15f['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0xc4be04=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0xc4be04['x'],this['pos']['y']=_0xc4be04['y']);
this['size']['x']=_0x3ea15f['width'];
this['size']['y']=_0x3ea15f['height'];
_0x3ea15f=this['lastScale']['y'];
_0xc4be04=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0xc4be04!=_0x3ea15f)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'update':function(){
this['exists']&&!(0x0>this['zIndex'])&&(this['setProperty'](),this['parent'](),this['updateChildren'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']&&Math['floor'](this['size']['x'])&&Math['floor'](this['size']['y'])){
var _0x446f6e=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x1d51ab=_0x446f6e['x']+this['x'],_0x446f6e=_0x446f6e['y']+this['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x446f6e=ig['responsive']['toAnchor'](_0x1d51ab,_0x446f6e,ig['game']['anchorType']),_0x1d51ab=_0x446f6e['x'],_0x446f6e=_0x446f6e['y']);
var _0x38d6eb=0x1,_0xf1c049=0x1;
0x0>this['scale']['x']&&(_0x38d6eb=-0x1);
0x0>this['scale']['y']&&(_0xf1c049=-0x1);
var _0x1cdb9f=ig['system']['context'];
_0x1cdb9f['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x1cdb9f['translate'](ig['system']['getDrawPos'](_0x1d51ab),ig['system']['getDrawPos'](_0x446f6e));
_0x1cdb9f['rotate'](this['rotation']);
_0x1cdb9f['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x38d6eb||0x0>_0xf1c049)_0x1cdb9f['save'](),_0x1cdb9f['scale'](_0x38d6eb,_0xf1c049);
_0x1cdb9f['translate'](ig['system']['getDrawPos'](-_0x1d51ab),ig['system']['getDrawPos'](-_0x446f6e));
this['drawImage']();
this['drawChildren']();
(0x0>_0x38d6eb||0x0>_0xf1c049)&&_0x1cdb9f['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x1cdb9f['restore']();

}
},'drawImage':function(){
var _0x476605=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x35864e=_0x476605['y'],_0x5573f9=this['height'];
targetX=this['x']+_0x476605['x']-this['width']*this['anchor']['x'];
targetY=this['y']+_0x35864e-_0x5573f9*this['anchor']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x476605=ig['responsive']['toAnchor'](targetX,targetY,ig['game']['anchorType']),targetX=_0x476605['x'],targetY=_0x476605['y']);
_0x476605=ig['system']['context'];
_0x476605['save']();
_0x476605['translate'](ig['system']['getDrawPos'](targetX),ig['system']['getDrawPos'](targetY));
this['drawShape']();
_0x476605['translate'](ig['system']['getDrawPos'](-targetX),ig['system']['getDrawPos'](-targetY));
_0x476605['restore']();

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
'textDatas':[],'inputProperty':function(_0x3ba904,_0x301969,_0x1d4647){
if(Array['isArray'](_0x3ba904)){
this['textDatas']=[];
for(var _0x1ebf6f='',_0x224e96=0x0;
_0x224e96<_0x3ba904['length'];
_0x224e96++){
var _0xda18f7=_0x3ba904[_0x224e96],_0x1ebf6f=_0x1ebf6f+_0xda18f7['text'];
this['textDatas']['push'](_0xda18f7);

}_0x3ba904=_0x1ebf6f;

}this['parent'](_0x3ba904,_0x301969,_0x1d4647);

},'checkLines':function(){
if(this['textDatas']){
try{
var _0x5ec6ed=this['showText'],_0x1d391e=_0x5ec6ed['split']('\x0a');

}catch(_0x153594){
throw'text\x20not\x20detected';

}var _0x5ec6ed=[],_0x4aa3c4=ig['system']['context'],_0x1d391e=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x4aa3c4['save']();
_0x4aa3c4['font']=_0x1d391e;
0x0<this['strokeThickness']&&(_0x4aa3c4['strokeStyle']=this['stroke'],_0x4aa3c4['lineWidth']=this['strokeThickness']);
_0x5ec6ed['push']([]);
for(var _0x13224e=0x0,_0x46c456=0x0;
_0x46c456<this['textDatas']['length'];
_0x46c456++)for(var _0x2ee871=this['textDatas'][_0x46c456],_0x1d391e=_0x2ee871['text']['split']('\x0a'),_0x22bd06=0x0;
_0x22bd06<_0x1d391e['length'];
_0x22bd06++){
var _0x4e3bee=_0x1d391e[_0x22bd06]['split']('\x20');
0x0<_0x22bd06&&(_0x13224e=0x0,_0x5ec6ed['push']([]));
for(var _0xbe8d09=_0x5ec6ed[_0x5ec6ed['length']-0x1],_0x531c47=0x0;
_0x531c47<_0x4e3bee['length'];
_0x531c47++){
var _0x2d0c75=_0x4e3bee[_0x531c47];
if(0x0!=_0x2d0c75['length']){
var _0x552f74='\x20';
_0x46c456<this['textDatas']['length']-0x1?0x1<_0x1d391e['length']&&_0x22bd06<_0x1d391e['length']-0x1&&_0x531c47==_0x4e3bee['length']-0x1&&(_0x552f74=''):_0x531c47==_0x4e3bee['length']-0x1&&(_0x552f74='');
_0x2d0c75+=_0x552f74;
this['wordWrap']&&(_0x552f74=_0x4aa3c4['measureText'](_0x2d0c75)['width'],_0x13224e+=_0x552f74,_0x13224e>=this['wordWrapWidth']&&(_0x5ec6ed['push']([]),_0xbe8d09=_0x5ec6ed[_0x5ec6ed['length']-0x1],_0x13224e=_0x552f74));
_0xbe8d09['push']({
'text':_0x2d0c75,'fill':_0x2ee871['fill']
});

}
}
}return _0x5ec6ed;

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
var _0x36a762=ig['system']['context'],_0x486f9c=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x36a762['save']();
_0x36a762['font']=_0x486f9c;
for(var _0x486f9c=null,_0x5b55ed=0x0,_0x21e684=0x0;
_0x21e684<this['lines']['length'];
_0x21e684++){
for(var _0x1d939a=this['lines'][_0x21e684],_0x32f126=0x0,_0x44e8ec=0x0;
_0x44e8ec<_0x1d939a['length'];
_0x44e8ec++)var _0x284fb8=_0x36a762['measureText'](_0x1d939a[_0x44e8ec]['text'])['width'],_0x32f126=_0x32f126+_0x284fb8;
_0x486f9c?_0x32f126>_0x486f9c&&(_0x486f9c=_0x32f126):_0x486f9c=_0x32f126;
_0x5b55ed+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x486f9c+this['strokeThickness'];
this['height']=_0x5b55ed+this['strokeThickness'];
_0x36a762['restore']();

}else this['parent']();

},'draw':function(){
if(this['textDatas']){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x45a06c=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x336715=_0x45a06c['x']+this['x'],_0x21b43d=_0x45a06c['y']+this['y'],_0x45a06c=_0x336715-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x12d5fa=_0x21b43d-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0x326539=ig['responsive']['toAnchor'](_0x45a06c,_0x12d5fa,ig['game']['anchorType']),_0x45a06c=_0x326539['x'],_0x12d5fa=_0x326539['y'],_0x326539=ig['responsive']['toAnchor'](_0x336715,_0x21b43d,ig['game']['anchorType']),_0x336715=_0x326539['x'],_0x21b43d=_0x326539['y'];
var _0x3295cc=_0x326539=0x1;
0x0>this['scale']['x']&&(_0x326539=-0x1);
0x0>this['scale']['y']&&(_0x3295cc=-0x1);
var _0x413361=ig['system']['context'],_0x3d8ded=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x413361['save']();
0x1!=this['alpha']&&(_0x413361['globalAlpha']=this['alpha']);
_0x413361['translate'](ig['system']['getDrawPos'](_0x336715),ig['system']['getDrawPos'](_0x21b43d));
_0x413361['rotate'](this['rotation']);
_0x413361['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x326539||0x0>_0x3295cc)_0x413361['save'](),_0x413361['scale'](_0x326539,_0x3295cc);
_0x413361['translate'](ig['system']['getDrawPos'](-_0x336715),ig['system']['getDrawPos'](-_0x21b43d));
_0x413361['textBaseline']='alphabetic';
_0x413361['font']=_0x3d8ded;
_0x413361['textAlign']='left';
_0x413361['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x413361['save'](),_0x413361['shadowOffsetX']=this['style']['shadowOffsetX'],_0x413361['shadowOffsetY']=this['style']['shadowOffsetY'],_0x413361['shadowColor']=this['style']['shadowColor'],_0x413361['shadowBlur']=this['style']['shadowBlur']);
for(_0x336715=0x0;
_0x336715<this['lines']['length'];
_0x336715++){
for(var _0x21b43d=this['lines'][_0x336715],_0x3d8ded=this['fontSize']+this['lineSpacing'],_0x3d8ded=_0x12d5fa-this['lineSpacing']+0.8*_0x3d8ded+_0x336715*_0x3d8ded,_0x8f76e2=0x0,_0x28885f=0x0;
_0x28885f<_0x21b43d['length'];
_0x28885f++)var _0x29f995=_0x21b43d[_0x28885f],_0x3e62b7=_0x29f995['text'],_0x2338b4=_0x413361['measureText'](_0x3e62b7)['width'],_0x8f76e2=_0x8f76e2+_0x2338b4;
for(var _0x463541=_0x45a06c-_0x8f76e2*this['textAnchor']['x'],_0x28885f=_0x8f76e2=0x0;
_0x28885f<_0x21b43d['length'];
_0x28885f++){
var _0x29f995=_0x21b43d[_0x28885f],_0x3e62b7=_0x29f995['text'],_0x3d525a=_0x463541+_0x8f76e2,_0x2338b4=_0x413361['measureText'](_0x3e62b7)['width'];
0x0<this['strokeThickness']&&(_0x413361['strokeStyle']=this['stroke'],_0x413361['lineWidth']=this['strokeThickness'],_0x413361['strokeText'](_0x3e62b7,_0x3d525a,_0x3d8ded));
_0x8f76e2+=_0x2338b4;

}
}this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x413361['restore']();
for(_0x336715=0x0;
_0x336715<this['lines']['length'];
_0x336715++){
_0x21b43d=this['lines'][_0x336715];
_0x3d8ded=this['fontSize']+this['lineSpacing'];
_0x3d8ded=_0x12d5fa-this['lineSpacing']+0.8*_0x3d8ded+_0x336715*_0x3d8ded;
for(_0x28885f=_0x8f76e2=0x0;
_0x28885f<_0x21b43d['length'];
_0x28885f++)_0x29f995=_0x21b43d[_0x28885f],_0x3e62b7=_0x29f995['text'],_0x2338b4=_0x413361['measureText'](_0x3e62b7)['width'],_0x8f76e2+=_0x2338b4;
_0x463541=_0x45a06c-_0x8f76e2*this['textAnchor']['x'];
for(_0x28885f=_0x8f76e2=0x0;
_0x28885f<_0x21b43d['length'];
_0x28885f++)_0x29f995=_0x21b43d[_0x28885f],_0x3e62b7=_0x29f995['text'],_0x3d525a=_0x463541+_0x8f76e2,_0x2338b4=_0x413361['measureText'](_0x3e62b7)['width'],_0x413361['fillStyle']=_0x29f995['fill'],_0x413361['fillText'](_0x3e62b7,_0x3d525a,_0x3d8ded),_0x8f76e2+=_0x2338b4;

}this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x413361['restore']();
this['drawChildren']();
(0x0>_0x326539||0x0>_0x3295cc)&&_0x413361['restore']();
0x1!=this['alpha']&&(_0x413361['globalAlpha']=0x1);
_0x413361['restore']();

}
}else this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.click-btn')['requires']('game.entities.addon.sprite','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityClickBtn=EntitySprite['extend']({
'name':'click-btn','btnType':0x1,'clickableLayer':null,'setProperties':function(_0x9ab883){
this['parent'](_0x9ab883);
this['onStartClick']=new ig['AddSignal'](this);
this['onGoing']=!0x1;
this['inputEnabled']=!0x0;
this['anchor']['setTo'](0.5);

},'createEffect':function(_0x531bd9){
var _0x506e94=1.5*this['width'],_0x506e94=ig['game']['spawnEntity'](EntityClickEffect,0x0,0x0,{
'width':_0x506e94,'height':_0x506e94
});
_0x506e94['isResponsive']=this['isResponsive'];
_0x506e94['setShape']();
this['addChild'](_0x506e94);
_0x506e94['activate'](_0x531bd9);

},'setFrame':function(){
this['parent']();

},'changePage':function(_0x3dfc6a){
ig['game']['changePage'](_0x3dfc6a);

},'moreGames':function(){
this['setProperty']();
this['div_layer_name']=this['name']='more-games';
_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']();

},'show':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x3e60fb=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x3e60fb);

}
},'hide':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x481ecf=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x481ecf);

}
},'tweenClick':function(){
csound['sfxPlay']('click');
var _0x821d4c=0.9*this['scale']['x'],_0x40425b=0.9*this['scale']['y'];
this['createEffect'](97.5);
new Tweener(this['scale'])['to']({
'x':_0x821d4c,'y':_0x40425b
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
'fill':'white','init':function(_0x29366e,_0xf1fb26,_0x413a8e){
this['parent'](_0x29366e,_0xf1fb26,_0x413a8e);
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

},'activate':function(_0x4fa609){
var _0x1e3c74=this['width'];
this['outerCircle']['diameter']=0x0;
this['innerCircle']['diameter']=0x0;
var _0x4ad197=new ig['TweenDef'](this['innerCircle'])['to']({
'diameter':_0x1e3c74
},_0x4fa609)['onComplete'](function(){
this['kill']();

}['bind'](this));
new ig['TweenDef'](this['outerCircle'])['to']({
'diameter':_0x1e3c74
},_0x4fa609)['chain'](_0x4ad197)['start']();

},'drawShape':function(){
var _0x9b54b5=ig['system']['context'];
_0x9b54b5['save']();
var _0x49c087=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']),_0x49c087=ig['game']['geom']['circle'](_0x49c087['centerX'],_0x49c087['centerY'],this['outerCircle']['diameter']),_0x4e66f8=ig['game']['geom']['circle'](_0x49c087['x'],_0x49c087['y'],this['innerCircle']['diameter']);
_0x9b54b5['beginPath']();
_0x9b54b5['arc'](_0x49c087['x'],_0x49c087['y'],_0x49c087['radius'],0x0,0x2*Math['PI']);
_0x9b54b5['arc'](_0x4e66f8['x'],_0x4e66f8['y'],_0x4e66f8['radius'],0x0,0x2*Math['PI'],!0x0);
_0x9b54b5['fillStyle']=this['fill'];
_0x9b54b5['fill']();
_0x9b54b5['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.sound-btn')['requires']('game.entities.addon.sprite')['defines'](function(){
EntitySoundBtn=EntitySprite['extend']({
'mode':'music','init':function(_0x3fb339,_0x205f47,_0x3a9e3c){
this['parent'](_0x3fb339,_0x205f47,_0x3a9e3c);

},'setProperties':function(_0x253065){
this['parent'](_0x253065);
this['anchor']['setTo'](0.5);
this['text']=ig['game']['addText'](0x0,0x0,'',0x14,fonts['font1']);
this['text']['anchor']['setTo'](0.5);
this['text']['isResponsive']=this['isResponsive'];
this['addChild'](this['text']);
this['inputEnabled']=!0x0;
this['onClick']['add'](function(){
var _0x61819='musicOn';
'sound'==this['mode']&&(_0x61819='soundOn');
ig['game']['sessionData'][_0x61819]=!ig['game']['sessionData'][_0x61819];
ig['game']['save'](_0x61819,ig['game']['sessionData'][_0x61819]);
'music'==this['mode']?ig['game']['sessionData'][_0x61819]?ig['soundHandler']['bgmPlayer']['unmute']():ig['soundHandler']['bgmPlayer']['mute']():ig['game']['sessionData'][_0x61819]?ig['soundHandler']['sfxPlayer']['unmute']():ig['soundHandler']['sfxPlayer']['mute']();

},this);

},'update':function(){
this['parent']();
var _0x584526='musicOn';
'sound'==this['mode']&&(_0x584526='soundOn');
var _0x1adb3e='white',_0x3ea2e6='ingame/ui/base-btn';
ig['game']['sessionData'][_0x584526]&&(_0x1adb3e='#2a553a',_0x3ea2e6='ingame/ui/base-btn2');
this['frameName']=_0x3ea2e6;
this['text']['fill']=_0x1adb3e;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.options')['requires']('game.entities.addon.group','plugins.addon.add-signal')['defines'](function(){
EntityOptions=EntityGroup['extend']({
'name':'setting-group','init':function(_0x1aa810,_0x33aba9,_0x1fd24b){
this['parent'](_0x1aa810,_0x33aba9,_0x1fd24b);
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
var _0x39793d=ig['game']['addText'](-0x1,0x0,_STRINGS['Buttons']['ok'],0x23,fonts['font1']);
_0x39793d['anchor']['setTo'](0.5);
_0x39793d['fill']='white';
this['okBtn']['addChild'](_0x39793d);
this['setStartVolume']();

},'pauseFunction':function(){
this['mode']='pause';
this['showTitle']['setText'](_STRINGS['Game']['paused']);
this['okBtn']['x']+=0.6*this['okBtn']['size']['x'];
this['homeBtn']=ig['CallAsset']['addFrame'](this['okBtn']['x']-1.2*this['okBtn']['size']['x'],this['okBtn']['y'],'ingame/buttons/home-btn',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](ig['game']['disableBtns'],ig['game']);
this['homeBtn']['onClick']['add'](function(_0x3119b2){
curState()['bgmStop']();
_0x3119b2['changePage'](LevelMainmenu);

},this);
this['add'](this['homeBtn']);

},'setStartVolume':function(){
this['y']=1.1*-this['bg']['size']['y'];
this['alpha']=0x0;
this['visible']=!0x1;
curState()['greyBg']['alpha']=0x0;

},'moreBtnSetting':function(){
if(_SETTINGS['MoreGames']['Enabled']){
var _0x3428c4=ig['game']['director']['levels']['indexOf'](LevelMainmenu);
ig['game']['director']['currentLevel']==_0x3428c4&&(this['isActive']?curState()['moreBtn']['hide']():curState()['moreBtn']['show']());

}
},'buttonEnabled':function(){
this['okBtn']['inputEnabled']=this['isActive']?!0x0:!0x1;

},'appear':function(){
if(!this['onGoing']){
this['onStartPause']['dispatch']();
this['visible']=this['isActive']=this['onGoing']=!0x0;
this['buttonEnabled']();
this['moreBtnSetting']();
var _0x286a15=curState()['centerY']-0.5*this['bg']['size']['y'];
curState()['greyBg']['visible']=!0x0;
new Tweener(curState()['greyBg'])['to']({
'alpha':0x1
},0.3)['start']();
new Tweener(this)['to']({
'alpha':0x1,'y':_0x286a15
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
var _0x2137c4=1.1*-this['bg']['size']['y'];
new Tweener(this)['to']({
'alpha':0x0,'y':_0x2137c4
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
var _0x37d5bf=this['bgmBarBg']['size']['x'],_0x18bdf7=ig['game']['pointer']['pos']['x']-this['gBgmBar']['pos']['x'];
0x0>_0x18bdf7&&(_0x18bdf7=0x0);
_0x18bdf7>this['bgmBarBg']['size']['x']&&(_0x18bdf7=this['bgmBarBg']['size']['x']);
_0x37d5bf=_0x18bdf7/_0x37d5bf;
ig['soundHandler']['bgmPlayer']['volume'](_0x37d5bf);
ig['game']['sessionData']['bgmVol']=_0x37d5bf;
'vn-ctrl'==curState()['name']&&curState()['bgmVolume'](ig['game']['sessionData']['bgmVol']);

}
},'updateSfx':function(){
if(this['isActive']&&this['isSfxClicked']){
var _0x4946d2=this['sfxBarBg']['size']['x'],_0x343ebe=ig['game']['pointer']['pos']['x']-this['gSfxBar']['pos']['x'];
0x0>_0x343ebe&&(_0x343ebe=0x0);
_0x343ebe>this['sfxBarBg']['size']['x']&&(_0x343ebe=this['sfxBarBg']['size']['x']);
_0x4946d2=_0x343ebe/_0x4946d2;
ig['soundHandler']['sfxPlayer']['volume'](_0x4946d2);
ig['game']['sessionData']['sfxVol']=_0x4946d2;
'vn-ctrl'==curState()['name']&&curState()['bgmVolume'](ig['game']['sessionData']['bgmVol']);

}
},'update':function(){
this['parent']();
this['updateBgm']();
this['updateSfx']();
var _0x48b071=0.5*this['bgmSlider']['size']['x'],_0x4ab642=this['bgmBarBg']['size']['x']-0.5*this['bgmSlider']['size']['x'],_0x4878c5=ig['game']['sessionData']['bgmVol']*this['bgmBarBg']['size']['x'];
_0x4878c5<_0x48b071?_0x4878c5=_0x48b071:_0x4878c5>_0x4ab642&&(_0x4878c5=_0x4ab642);
var _0x5d8290=ig['game']['sessionData']['sfxVol']*this['sfxBarBg']['size']['x'];
_0x5d8290<_0x48b071?_0x5d8290=_0x48b071:_0x5d8290>_0x4ab642&&(_0x5d8290=_0x4ab642);
this['bgmSlider']['x']=_0x4878c5;
this['sfxSlider']['x']=_0x5d8290;
this['bgmBar']['size']['x']=_0x4878c5;
this['sfxBar']['size']['x']=_0x5d8290;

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

},'addSprite':function(_0x5266e8,_0x139b44,_0x5658df,_0x55be54,_0x3d6bb2){
_0x5266e8=new EntitySprite(_0x5266e8,_0x139b44,_0x3d6bb2);
_0x5266e8['setProperties'](_0x5658df,_0x55be54);
return _0x5266e8;

},'addZIndex':function(){
for(var _0xab611d=0x0;
_0xab611d<this['group']['length'];
_0xab611d++){
var _0x26f6fd=this['group'][_0xab611d],_0x47efcf=ig['game']['entities'][ig['game']['entities']['length']-0x1]['zIndex'];
ig['game']['entities']['push'](_0x26f6fd);
_0x26f6fd['zIndex']=_0x47efcf+_0xab611d+0x1;
ig['game']['sortEntitiesDeferred']();

}
},'update':function(){
for(var _0xe237cf=0x0;
_0xe237cf<this['group']['length'];
_0xe237cf++)this['group'][_0xe237cf]['update']();

},'draw':function(){
if(this['visible']){
for(var _0x30ca91=0x0;
_0x30ca91<this['group']['length'];
_0x30ca91++)this['group'][_0x30ca91]['draw']();
_0x30ca91=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['game']['geomDebug']['rect'](_0x30ca91,'white',this['alpha']);

}
},'close':function(_0xeba15a){
!this['isRunning']&&!this['isClosed']&&(curState()['curtainBg']&&(curState()['curtainBg']['visible']=!0x0),this['isRunning']=this['visible']=!0x0,this['stateIdx']=_0xeba15a,new Tweener(this)['to']({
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

},'loadLevel':function(_0x5b9814){
ig['game']['addOnReady']=!0x1;
this['parent'](_0x5b9814);

},'disableBtns':function(){
for(var _0x36120f=0x0;
_0x36120f<ig['game']['entities']['length'];
_0x36120f++)ig['game']['entities'][_0x36120f]['inputEnabled']=!0x1;
_SETTINGS['MoreGames']['Enabled']&&curState()['moreBtn']&&curState()['moreBtn']['exists']&&curState()['moreBtn']['hide']();

},'updateGroups':function(){
for(var _0xc04d05=0x0;
_0xc04d05<this['groups']['length'];
_0xc04d05++)this['groups'][_0xc04d05]['update']();

},'drawGroups':function(){
for(var _0x4f38ce=0x0;
_0x4f38ce<this['groups']['length'];
_0x4f38ce++)this['groups'][_0x4f38ce]['draw']();

},'update':function(){
if(ig['game']['addOnReady']){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['customTime']&&this['customTime']['update']();
this['updateGroups']();
this['transition']&&this['transition']['update']();
this['checkEntities']();
for(var _0x31cfe8=0x0;
_0x31cfe8<this['_deferredKill']['length'];
_0x31cfe8++)this['_deferredKill'][_0x31cfe8]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x31cfe8]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x47dd03 in this['backgroundAnims']){
var _0x31cfe8=this['backgroundAnims'][_0x47dd03],_0x48662a;
for(_0x48662a in _0x31cfe8)_0x31cfe8[_0x48662a]['update']();

}
}else this['parent']();

},'draw':function(){
if(ig['game']['addOnReady']){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x19cbee;
for(_0x19cbee=0x0;
_0x19cbee<this['backgroundMaps']['length'];
_0x19cbee++){
var _0x205326=this['backgroundMaps'][_0x19cbee];
if(_0x205326['foreground'])break;
_0x205326['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x205326['draw']();

}this['drawGroups']();
this['transition']&&this['transition']['draw']();
for(_0x19cbee;
_0x19cbee<this['backgroundMaps']['length'];
_0x19cbee++)_0x205326=this['backgroundMaps'][_0x19cbee],_0x205326['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x205326['draw']();

}else this['parent']();

},'parentPos':function(_0x2313fd){
for(var _0x569f5a={
'x':0x0,'y':0x0
},_0x450b8b=!0x1;
!_0x450b8b;
)_0x569f5a=this['countPos'](_0x2313fd,_0x569f5a),_0x2313fd['groupParent']?_0x2313fd=_0x2313fd['groupParent']:_0x450b8b=!0x0;
return _0x569f5a;

},'countPos':function(_0x53cf69,_0x59d67a){
_0x59d67a['x']+=_0x53cf69['x'];
_0x59d67a['y']+=_0x53cf69['y'];
return _0x59d67a;

},'checkVisibility':function(_0x11efcb){
var _0x5e2e18=!0x0;
if(_0x11efcb['visible'])for(var _0x47b5dd=!0x1;
!_0x47b5dd;
)_0x11efcb['groupParent']?(_0x11efcb=_0x11efcb['groupParent'],_0x11efcb['visible']||_0x11efcb['forseenVisible']||(_0x5e2e18=!0x1)):_0x47b5dd=!0x0;
else _0x11efcb['forseenVisible']||(_0x5e2e18=!0x1);
return _0x5e2e18;

},'checkZIndexGroups':function(){
for(var _0x3c6268=this['tempZIndex']=0x0;
_0x3c6268<this['groups']['length'];
_0x3c6268++){
var _0x5ce00b=this['groups'][_0x3c6268];
_0x5ce00b['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x5ce00b['children']&&0x0<_0x5ce00b['children']['length']&&this['checkZIndexChildren'](_0x5ce00b);

}this['sortEntitiesDeferred']();

},'checkZIndexChildren':function(_0x2af4fd){
_0x2af4fd=_0x2af4fd['children'];
for(var _0x342c26=0x0;
_0x342c26<_0x2af4fd['length'];
_0x342c26++){
var _0x4bb113=_0x2af4fd[_0x342c26];
_0x4bb113['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x4bb113['children']&&0x0<_0x4bb113['children']['length']&&this['checkZIndexChildren'](_0x4bb113);

}
},'generateFrameNames':function(_0x20f157,_0x2c980b,_0x4dbf68){
_0x4dbf68=_0x4dbf68?_0x4dbf68:[];
for(var _0x2e49ca=[];
_0x20f157<=_0x2c980b;
_0x20f157++)0x0<=_0x4dbf68['indexOf'](_0x20f157)||_0x2e49ca['push'](_0x20f157);
return _0x2e49ca;

},'addGroup':function(_0x10ab67,_0x45131f,_0x5bf86f,_0x5de81a){
_0x5de81a=_0x5de81a?_0x5de81a:EntityGroup;
return ig['game']['spawnEntity'](_0x5de81a,_0x10ab67,_0x45131f,_0x5bf86f);

},'addText':function(_0x2fbb03,_0x101233,_0x21aca1,_0x43c366,_0x20a928,_0x1bbfb4,_0x1db7a5){
_0x1db7a5=_0x1db7a5?_0x1db7a5:EntityCustomText;
_0x2fbb03=ig['game']['spawnEntity'](_0x1db7a5,_0x2fbb03,_0x101233,_0x1bbfb4);
_0x2fbb03['inputProperty'](_0x21aca1,_0x43c366,_0x20a928);
return _0x2fbb03;

},'changePage':function(_0x301192){
ig['game']['disableBtns']();
var _0x508f68=isNaN(_0x301192)?ig['game']['director']['levels']['indexOf'](_0x301192):_0x301192;
this['transition']?ig['game']['transition']['close'](_0x508f68):ig['game']['director']['jumpTo'](_0x301192);

},'decideHHMMSS':function(_0x4177b7){
_0x4177b7=this['countSec'](_0x4177b7);
var _0xb15099=parseInt(_0x4177b7/0xe10),_0x282ffc=_0x4177b7-0xe10*_0xb15099;
_0x4177b7=parseInt(_0x282ffc/0x3c);
var _0x282ffc=parseInt(_0x282ffc-0x3c*_0x4177b7),_0x464e86=_0xb15099+'';
0xa>_0xb15099&&(_0x464e86='0'+_0xb15099);
_0xb15099=_0x4177b7+'';
0xa>_0x4177b7&&(_0xb15099='0'+_0x4177b7);
_0x4177b7=_0x282ffc+'';
0xa>_0x282ffc&&(_0x4177b7='0'+_0x282ffc);
return{
'h':_0x464e86,'m':_0xb15099,'s':_0x4177b7
};

},'countMin':function(_0x513e2a){
_0x513e2a=this['countSec'](_0x513e2a);
var _0x44b017=parseInt(_0x513e2a/0x3c);
_0x513e2a=parseInt(_0x513e2a-0x3c*_0x44b017);
var _0x40adee=_0x44b017+'';
0xa>_0x44b017&&(_0x40adee='0'+_0x44b017);
_0x44b017=_0x513e2a+'';
0xa>_0x513e2a&&(_0x44b017='0'+_0x513e2a);
return _0x40adee+':'+_0x44b017;

},'countSec':function(_0x3ed12c){
var _0x5016a9=Math['floor'](_0x3ed12c),_0x501686=_0x5016a9;
0x0<_0x5016a9?0x0<_0x3ed12c%_0x5016a9&&(_0x501686=_0x5016a9+0x1):_0x501686=_0x3ed12c>_0x5016a9?_0x501686+0x1:0x0;
return _0x501686;

},'writeThousands':function(_0x59893e){
var _0x51d174=_0x59893e+'';
if(0x3e8<=_0x59893e){
_0x59893e=0x0;
for(var _0x2f1fb0=_0x51d174,_0x51d174='',_0x142c6b=_0x2f1fb0['length']-0x1;
0x0<=_0x142c6b;
_0x142c6b--){
var _0x10b0fc=_0x2f1fb0[_0x142c6b];
0x0==_0x59893e%0x3&&_0x142c6b<_0x2f1fb0['length']-0x1&&(_0x10b0fc+=',',_0x59893e=0x0);
_0x51d174=_0x10b0fc+_0x51d174;
_0x59893e++;

}
}return _0x51d174;

},'upperCase':function(_0x4c9341){
return _0x4c9341[0x0]['toUpperCase']()+_0x4c9341['slice'](0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweener')['requires']('impact.game','plugins.addon.state-addon')['defines'](function(){
ig['Game']['inject']({
'update':function(){
this['parent']();
for(var _0x4660c0=0x0;
_0x4660c0<ig['Tweener']['tweens']['length'];
_0x4660c0++){
var _0x49bd90=ig['Tweener']['tweens'][_0x4660c0];
_0x49bd90['_running']&&_0x49bd90['update']();

}
}
});
ig['Tweener']={
'tweens':[],'addTween':function(_0x4ca2b4){
this['tweens']['push'](_0x4ca2b4);

},'clearTweens':function(){
this['tweens']=[];

},'removeTween':function(_0x2fdb99){
_0x2fdb99=this['tweens']['indexOf'](_0x2fdb99);
this['tweens']['splice'](_0x2fdb99,0x1);

},'pause':function(){
for(var _0x34d069=0x0;
_0x34d069<this['tweens']['length'];
_0x34d069++)this['tweens'][_0x34d069]['pause']();

},'resume':function(){
for(var _0x185a45=0x0;
_0x185a45<this['tweens']['length'];
_0x185a45++)this['tweens'][_0x185a45]['resume']();

},'Easing':{
'Linear':{
'EaseNone':function(_0xce751a){
return _0xce751a;

}
},'Quadratic':{
'EaseIn':function(_0x4a84d3){
return _0x4a84d3*_0x4a84d3;

},'EaseOut':function(_0x573eef){
return-_0x573eef*(_0x573eef-0x2);

},'EaseInOut':function(_0x5a7a9a){
return 0x1>(_0x5a7a9a*=0x2)?0.5*_0x5a7a9a*_0x5a7a9a:-0.5*(--_0x5a7a9a*(_0x5a7a9a-0x2)-0x1);

}
},'Cubic':{
'EaseIn':function(_0x2ebff8){
return _0x2ebff8*_0x2ebff8*_0x2ebff8;

},'EaseOut':function(_0x41dd7c){
return--_0x41dd7c*_0x41dd7c*_0x41dd7c+0x1;

},'EaseInOut':function(_0x42f24e){
return 0x1>(_0x42f24e*=0x2)?0.5*_0x42f24e*_0x42f24e*_0x42f24e:0.5*((_0x42f24e-=0x2)*_0x42f24e*_0x42f24e+0x2);

}
},'Quartic':{
'EaseIn':function(_0x17417a){
return _0x17417a*_0x17417a*_0x17417a*_0x17417a;

},'EaseOut':function(_0x1df4fa){
return-(--_0x1df4fa*_0x1df4fa*_0x1df4fa*_0x1df4fa-0x1);

},'EaseInOut':function(_0x3b05db){
return 0x1>(_0x3b05db*=0x2)?0.5*_0x3b05db*_0x3b05db*_0x3b05db*_0x3b05db:-0.5*((_0x3b05db-=0x2)*_0x3b05db*_0x3b05db*_0x3b05db-0x2);

}
},'Quintic':{
'EaseIn':function(_0x536075){
return _0x536075*_0x536075*_0x536075*_0x536075*_0x536075;

},'EaseOut':function(_0x1c0682){
return(_0x1c0682-=0x1)*_0x1c0682*_0x1c0682*_0x1c0682*_0x1c0682+0x1;

},'EaseInOut':function(_0x57f864){
return 0x1>(_0x57f864*=0x2)?0.5*_0x57f864*_0x57f864*_0x57f864*_0x57f864*_0x57f864:0.5*((_0x57f864-=0x2)*_0x57f864*_0x57f864*_0x57f864*_0x57f864+0x2);

}
},'Sinusoidal':{
'EaseIn':function(_0x10e7f5){
return-Math['cos'](_0x10e7f5*Math['PI']/0x2)+0x1;

},'EaseOut':function(_0x577a78){
return Math['sin'](_0x577a78*Math['PI']/0x2);

},'EaseInOut':function(_0x3cde43){
return-0.5*(Math['cos'](Math['PI']*_0x3cde43)-0x1);

}
},'Exponential':{
'EaseIn':function(_0x4ef302){
return 0x0==_0x4ef302?0x0:Math['pow'](0x2,0xa*(_0x4ef302-0x1));

},'EaseOut':function(_0x1d6847){
return 0x1==_0x1d6847?0x1:-Math['pow'](0x2,-0xa*_0x1d6847)+0x1;

},'EaseInOut':function(_0x2855bd){
return 0x0==_0x2855bd?0x0:0x1==_0x2855bd?0x1:0x1>(_0x2855bd*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x2855bd-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x2855bd-0x1))+0x2);

}
},'Circular':{
'EaseIn':function(_0x26669a){
return-(Math['sqrt'](0x1-_0x26669a*_0x26669a)-0x1);

},'EaseOut':function(_0x34eb31){
return Math['sqrt'](0x1- --_0x34eb31*_0x34eb31);

},'EaseInOut':function(_0x451381){
return 0x1>(_0x451381/=0.5)?-0.5*(Math['sqrt'](0x1-_0x451381*_0x451381)-0x1):0.5*(Math['sqrt'](0x1-(_0x451381-=0x2)*_0x451381)+0x1);

}
},'Elastic':{
'EaseIn':function(_0x413786){
var _0xbc1571,_0x49da6e=0.1,_0x28a3f9=0.4;
if(0x0==_0x413786)return 0x0;
if(0x1==_0x413786)return 0x1;
_0x28a3f9||(_0x28a3f9=0.3);
!_0x49da6e||0x1>_0x49da6e?(_0x49da6e=0x1,_0xbc1571=_0x28a3f9/0x4):_0xbc1571=_0x28a3f9/(0x2*Math['PI'])*Math['asin'](0x1/_0x49da6e);
return-(_0x49da6e*Math['pow'](0x2,0xa*(_0x413786-=0x1))*Math['sin'](0x2*(_0x413786-_0xbc1571)*Math['PI']/_0x28a3f9));

},'EaseOut':function(_0x4d8a29){
var _0x52db6c,_0x3d4dc6=0.1,_0xc4bc99=0.4;
if(0x0==_0x4d8a29)return 0x0;
if(0x1==_0x4d8a29)return 0x1;
_0xc4bc99||(_0xc4bc99=0.3);
!_0x3d4dc6||0x1>_0x3d4dc6?(_0x3d4dc6=0x1,_0x52db6c=_0xc4bc99/0x4):_0x52db6c=_0xc4bc99/(0x2*Math['PI'])*Math['asin'](0x1/_0x3d4dc6);
return _0x3d4dc6*Math['pow'](0x2,-0xa*_0x4d8a29)*Math['sin'](0x2*(_0x4d8a29-_0x52db6c)*Math['PI']/_0xc4bc99)+0x1;

},'EaseInOut':function(_0x1e1f05){
var _0x25c585,_0x349064=0.1,_0x553c23=0.4;
if(0x0==_0x1e1f05)return 0x0;
if(0x1==_0x1e1f05)return 0x1;
_0x553c23||(_0x553c23=0.3);
!_0x349064||0x1>_0x349064?(_0x349064=0x1,_0x25c585=_0x553c23/0x4):_0x25c585=_0x553c23/(0x2*Math['PI'])*Math['asin'](0x1/_0x349064);
return 0x1>(_0x1e1f05*=0x2)?-0.5*_0x349064*Math['pow'](0x2,0xa*(_0x1e1f05-=0x1))*Math['sin'](0x2*(_0x1e1f05-_0x25c585)*Math['PI']/_0x553c23):0.5*_0x349064*Math['pow'](0x2,-0xa*(_0x1e1f05-=0x1))*Math['sin'](0x2*(_0x1e1f05-_0x25c585)*Math['PI']/_0x553c23)+0x1;

}
},'Back':{
'EaseIn':function(_0x2c2458){
return _0x2c2458*_0x2c2458*(2.70158*_0x2c2458-1.70158);

},'EaseOut':function(_0x1d08d3){
return(_0x1d08d3-=0x1)*_0x1d08d3*(2.70158*_0x1d08d3+1.70158)+0x1;

},'EaseInOut':function(_0x82480f){
return 0x1>(_0x82480f*=0x2)?0.5*_0x82480f*_0x82480f*(3.5949095*_0x82480f-2.5949095):0.5*((_0x82480f-=0x2)*_0x82480f*(3.5949095*_0x82480f+2.5949095)+0x2);

}
},'Bounce':{
'EaseIn':function(_0x24ff69){
return 0x1-ig['Tweener']['Easing']['Bounce']['EaseOut'](0x1-_0x24ff69);

},'EaseOut':function(_0x1ef0a7){
return(_0x1ef0a7/=0x1)<0x1/2.75?7.5625*_0x1ef0a7*_0x1ef0a7:_0x1ef0a7<0x2/2.75?7.5625*(_0x1ef0a7-=1.5/2.75)*_0x1ef0a7+0.75:_0x1ef0a7<2.5/2.75?7.5625*(_0x1ef0a7-=2.25/2.75)*_0x1ef0a7+0.9375:7.5625*(_0x1ef0a7-=2.625/2.75)*_0x1ef0a7+0.984375;

},'EaseInOut':function(_0x52369d){
return 0.5>_0x52369d?0.5*ig['Tweener']['Easing']['Bounce']['EaseIn'](0x2*_0x52369d):0.5*ig['Tweener']['Easing']['Bounce']['EaseOut'](0x2*_0x52369d-0x1)+0.5;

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
},'init':function(_0x167a47,_0x2440aa,_0x51b7bd){
this['_obj']=_0x167a47;
_0x2440aa&&ig['merge'](this['_props'],_0x2440aa);
_0x51b7bd&&ig['merge'](this['_settings'],_0x51b7bd);

},'start':function(){
ig['Tweener']['addTween'](this);
this['_loopIndex']=this['_settings']['loopCount'];
this['_started']=this['_running']=!0x0;
this['_elapsed']=0x0;
this['_timer']=new ig['Timer']();
this['_value']=0x0;
for(var _0x46fd34 in this['_props'])this['_initEnd'](_0x46fd34,this['_props'],this['_objEnd']);
for(var _0x1437a7 in this['_objEnd'])this['_initStart'](_0x1437a7,this['_objEnd'],this['_obj'],this['_objStart']),this['_initDelta'](_0x1437a7,this['_objDelta'],this['_obj'],this['_objEnd']);
this['_settings']['onStart']&&(this['_startCallbackCalled']=!0x0);
return this;

},'_isEmptyArray':function(_0x401b88){
return!(void 0x0!==typeof _0x401b88&&0x0<_0x401b88['length']);

},'_initEnd':function(_0x203a64,_0x5c9981,_0x4374cd){
if('object'!==typeof _0x5c9981[_0x203a64])_0x4374cd[_0x203a64]=_0x5c9981[_0x203a64];
else for(subprop in _0x5c9981[_0x203a64])_0x4374cd[_0x203a64]||(_0x4374cd[_0x203a64]={

}),this['_initEnd'](subprop,_0x5c9981[_0x203a64],_0x4374cd[_0x203a64]);

},'_initStart':function(_0x134a3c,_0x4b1129,_0x250eed,_0x4b5946){
if('object'!==typeof _0x250eed[_0x134a3c])'undefined'!==typeof _0x4b1129[_0x134a3c]&&(_0x4b5946[_0x134a3c]=_0x250eed[_0x134a3c]);
else for(var _0x5cb34c in _0x250eed[_0x134a3c])_0x4b5946[_0x134a3c]||(_0x4b5946[_0x134a3c]={

}),'undefined'!==typeof _0x4b1129[_0x134a3c]&&this['_initStart'](_0x5cb34c,_0x4b1129[_0x134a3c],_0x250eed[_0x134a3c],_0x4b5946[_0x134a3c]);

},'_initDelta':function(_0x3e1c60,_0x255a96,_0x5e1460,_0x3706db){
if('object'!==typeof _0x3706db[_0x3e1c60])_0x255a96[_0x3e1c60]=_0x3706db[_0x3e1c60]-_0x5e1460[_0x3e1c60];
else for(var _0x3c177b in _0x3706db[_0x3e1c60])_0x255a96[_0x3e1c60]||(_0x255a96[_0x3e1c60]={

}),this['_initDelta'](_0x3c177b,_0x255a96[_0x3e1c60],_0x5e1460[_0x3e1c60],_0x3706db[_0x3e1c60]);

},'_propSet':function(_0x5edff7,_0x5192dd,_0x29d602){
if('object'!==typeof _0x5192dd[_0x5edff7])_0x29d602[_0x5edff7]=_0x5192dd[_0x5edff7];
else for(var _0x5711da in _0x5192dd[_0x5edff7])_0x29d602[_0x5edff7]||(_0x29d602[_0x5edff7]={

}),this['_propSet'](_0x5711da,_0x5192dd[_0x5edff7],_0x29d602[_0x5edff7]);

},'_propUpdate':function(_0x215f42,_0x10bf31,_0x3fe2ed,_0x5a217f,_0x59d779){
if('object'!==typeof _0x3fe2ed[_0x215f42])_0x10bf31[_0x215f42]='undefined'!=typeof _0x3fe2ed[_0x215f42]?_0x3fe2ed[_0x215f42]+_0x5a217f[_0x215f42]*_0x59d779:_0x10bf31[_0x215f42];
else for(var _0x27d73d in _0x3fe2ed[_0x215f42])this['_propUpdate'](_0x27d73d,_0x10bf31[_0x215f42],_0x3fe2ed[_0x215f42],_0x5a217f[_0x215f42],_0x59d779);

},'update':function(){
if(this['_obj']['hasOwnProperty']('exists')&&!this['_obj']['exists'])ig['Tweener']['removeTween'](this);
else{
if(!this['_running'])return!0x1;
if(this['_settings']['delay']){
if(this['_timer']&&this['_timer']['delta']()<this['_settings']['delay'])return;
this['_settings']['delay']=0x0;
this['_timer']['reset']();

}this['_startCallbackCalled']&&(this['_settings']['onStart'](this['_obj'],this['_value']),this['_startCallbackCalled']=!0x1);
var _0x7b3240=(this['_timer']['delta']()+this['_elapsed'])/this['_settings']['duration'],_0x7b3240=0x1<_0x7b3240?0x1:_0x7b3240,_0x4aecac=this['_settings']['easing'](_0x7b3240);
this['_value']=_0x4aecac;
for(var _0x31e474 in this['_objDelta'])this['_propUpdate'](_0x31e474,this['_obj'],this['_objStart'],this['_objDelta'],_0x4aecac);
if(this['_settings']['onUpdate'])this['_settings']['onUpdate'](this['_obj'],this['_value']);
if(0x1<=_0x7b3240)if(0x0===this['_loopIndex']||!this['_settings']['loop']){
this['_running']=this['_started']=!0x1;
this['value']=0x0;
if(this['_settings']['onComplete'])this['_settings']['onComplete'](this['_obj'],this['_value']);
if(!this['_isEmptyArray'](this['_settings']['chains']))for(var _0x4656df=0x0;
_0x4656df<this['_settings']['chains']['length'];
_0x4656df++)this['_settings']['chains'][_0x4656df]['start']();
ig['Tweener']['removeTween'](this);

}else if(this['_settings']['loop']===ig['Tweener']['Loop']['Revert']){
for(var _0x271bee in this['_objStart'])this['_propSet'](_0x271bee,this['_objStart'],this['_obj']);
this['_elapsed']=0x0;
this['_timer']['reset']();
-0x1!=this['_loopIndex']&&this['_loopIndex']--;

}else if(this['_settings']['loop']===ig['Tweener']['Loop']['Reverse']){
_0x7b3240={

};
_0x4aecac={

};
ig['merge'](_0x7b3240,this['_objEnd']);
ig['merge'](_0x4aecac,this['_objStart']);
ig['merge'](this['_objStart'],_0x7b3240);
ig['merge'](this['_objEnd'],_0x4aecac);
for(_0x4656df in this['_objEnd'])this['_initDelta'](_0x4656df,this['_objDelta'],this['_obj'],this['_objEnd']);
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

},'stop':function(_0x44857a){
_0x44857a?(this['_loopIndex']=0x0,this['_elapsed']+=this['_settings']['duration'],this['_running']=!0x0,this['update']()):(this['_running']=this['_started']=!0x1,this['value']=0x0,ig['Tweener']['removeTween'](this));
return this;

},'to':function(_0x5a00d8,_0x50fa46){
ig['merge'](this['_props'],_0x5a00d8);
if(null!==_0x50fa46||void 0x0!==_0x50fa46)this['_settings']['duration']=_0x50fa46;
return this;

},'delay':function(_0x21ae64){
this['_settings']['delay']=_0x21ae64;
return this;

},'speed':function(_0x5aab25){
this['_settings']['duration']=_0x5aab25;
return this;

},'easing':function(_0x49edf7){
this['_settings']['easing']=_0x49edf7;
return this;

},'yoyo':function(_0x37a576){
this['_settings']['loop']=_0x37a576?ig['Tweener']['Loop']['Reverse']:ig['Tweener']['Loop']['Revert'];
return this;

},'repeat':function(_0x22d091){
this['_settings']['loopCount']=_0x22d091?_0x22d091:0x0;
this['_loopIndex']=this['_settings']['loopCount'];
return this;

},'onStart':function(_0x3f9502){
this['_settings']['onStart']=_0x3f9502;
return this;

},'onUpdate':function(_0x22900f){
this['_settings']['onUpdate']=_0x22900f;
return this;

},'onPause':function(_0x338b9d){
this['_settings']['onPause']=_0x338b9d;
return this;

},'onResume':function(_0xc9e609){
this['_settings']['onResume']=_0xc9e609;
return this;

},'onComplete':function(_0x1bddec){
this['_settings']['onComplete']=_0x1bddec;
return this;

},'addChain':function(_0xe99e5a){
0x1>this['_settings']['chains']['filter'](function(_0x147f44){
return _0xe99e5a===_0x147f44;

})['length']&&this['_settings']['chains']['push'](_0xe99e5a);
return this;

},'removeChain':function(_0x594424){
_0x594424=this['_settings']['chains']['indexOf'](_0x594424);
0x0<=_0x594424&&this['_settings']['chains']['splice'](_0x594424,0x1);
return this;

},'setChain':function(_0x4f4a5c){
for(var _0xd16f4c=0x0;
_0xd16f4c<_0x4f4a5c['length'];
_0xd16f4c++)this['addChain'](_0x4f4a5c[_0xd16f4c]);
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
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x10596e,_0xd3f701,_0x8ddf02){
switch(_0x8ddf02){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x10596e,_0xd3f701);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x10596e,_0xd3f701);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x10596e,_0xd3f701);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x10596e,_0xd3f701);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x10596e,_0xd3f701);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x10596e,_0xd3f701);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x10596e,_0xd3f701);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x10596e,_0xd3f701);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x10596e,_0xd3f701);
default:return this['toAnchorDefault'](_0x10596e,_0xd3f701);

}
},'toAnchorDefault':function(_0x5bb6dc,_0x2e92f8){
return{
'x':_0x5bb6dc+(this['width']-this['originalWidth'])/0x2,'y':_0x2e92f8+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x1a506b,_0x25e308){
return{
'x':_0x1a506b+this['halfWidth'],'y':_0x25e308+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x37d7f3,_0x544eba){
return{
'x':_0x37d7f3,'y':_0x544eba+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x3acddb,_0x256ffa){
return{
'x':_0x3acddb+this['halfWidth'],'y':_0x256ffa
};

},'toAnchorRightMiddle':function(_0x3e098b,_0x2a28bb){
return{
'x':_0x3e098b+this['width'],'y':_0x2a28bb+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x38ea75,_0x588881){
return{
'x':_0x38ea75+this['halfWidth'],'y':_0x588881+this['height']
};

},'toAnchorTopLeft':function(_0x131c48,_0x5f28a7){
return{
'x':_0x131c48,'y':_0x5f28a7
};

},'toAnchorBottomLeft':function(_0x5036f3,_0x4c7c59){
return{
'x':_0x5036f3,'y':_0x4c7c59+this['height']
};

},'toAnchorTopRight':function(_0x4e9533,_0x79a14b){
return{
'x':_0x4e9533+this['width'],'y':_0x79a14b
};

},'toAnchorBottomRight':function(_0x485aa3,_0x28c166){
return{
'x':_0x485aa3+this['width'],'y':_0x28c166+this['height']
};

},'drawScaledImage':function(_0x38cd40,_0x4ed8e5,_0x3ca5b4,_0xa149f5,_0x28506f,_0x13b917,_0x2ca8bc){
_0x13b917||(_0x13b917=0x0);
_0x2ca8bc||(_0x2ca8bc=0x0);
var _0x106698=ig['system']['context'];
_0x106698['save']();
_0x106698['translate'](_0x4ed8e5,_0x3ca5b4);
(0x1!=_0xa149f5||0x1!=_0x28506f)&&_0x106698['scale'](_0xa149f5,_0x28506f);
_0x38cd40['draw'](-_0x38cd40['width']*_0x13b917,-_0x38cd40['height']*_0x2ca8bc);
_0x106698['restore']();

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
var _0x47a8ff=window['innerWidth'],_0x18ca0c=window['innerHeight'],_0x14223a=_0x47a8ff/_0x18ca0c,_0x524443=this['originalResolution']['x']/this['originalResolution']['y'],_0x7aeef0=0x0,_0x521c22=0x0;
this['windowSize']=new Vector2(_0x47a8ff,_0x18ca0c);
_0x14223a<_0x524443?(_0x7aeef0=this['originalResolution']['x'],_0x521c22=_0x7aeef0/_0x14223a,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x521c22/this['originalResolution']['y']):(_0x521c22=this['originalResolution']['y'],_0x7aeef0=_0x521c22*_0x14223a,ig['responsive']['scaleX']=_0x7aeef0/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x47a8ff/_0x7aeef0,_0x18ca0c/_0x521c22);
this['desktop']['actualResolution']=new Vector2(_0x7aeef0,_0x521c22);
this['mobile']['actualResolution']=new Vector2(_0x7aeef0,_0x521c22);
this['desktop']['actualSize']=new Vector2(_0x47a8ff,_0x18ca0c);
this['mobile']['actualSize']=new Vector2(_0x47a8ff,_0x18ca0c);
ig['responsive']['width']=_0x7aeef0;
ig['responsive']['height']=_0x521c22;
ig['responsive']['halfWidth']=_0x7aeef0/0x2;
ig['responsive']['halfHeight']=_0x521c22/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x2f9aad=0x0;
_0x2f9aad<this['coreDivsToResize']['length'];
_0x2f9aad++){
var _0x586715=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x2f9aad]),_0x301f63=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x5ee660=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x301f63&&(_0x301f63=0x0);
0x0>_0x5ee660&&(_0x5ee660=0x0);
ig['domHandler']['resizeOffset'](_0x586715,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x301f63,_0x5ee660);

}for(var _0x1b3699 in this['adsToResize'])_0x2f9aad=ig['domHandler']['getElementById']('#'+_0x1b3699),_0x586715=ig['domHandler']['getElementById']('#'+_0x1b3699+'-Box'),_0x301f63=(window['innerWidth']-this['adsToResize'][_0x1b3699]['box-width'])/0x2+'px',_0x5ee660=(window['innerHeight']-this['adsToResize'][_0x1b3699]['box-height'])/0x2+'px',_0x2f9aad&&ig['domHandler']['css'](_0x2f9aad,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x586715&&ig['domHandler']['css'](_0x586715,{
'left':_0x301f63,'top':_0x5ee660
});
_0x2f9aad=ig['domHandler']['getElementById']('#canvas');
_0x586715=ig['domHandler']['getOffsets'](_0x2f9aad);
_0x2f9aad=_0x586715['left'];
_0x586715=_0x586715['top'];
_0x301f63=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1b3699 in this['dynamicClickableEntityDivs'])_0x5ee660=ig['domHandler']['getElementById']('#'+_0x1b3699),ig['domHandler']['css'](_0x5ee660,{
'float':'left','position':'absolute','left':Math['floor'](_0x2f9aad+this['dynamicClickableEntityDivs'][_0x1b3699]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x586715+this['dynamicClickableEntityDivs'][_0x1b3699]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x1b3699]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x1b3699]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x1b3699]['font-size']&&ig['domHandler']['css'](_0x5ee660,{
'font-size':this['dynamicClickableEntityDivs'][_0x1b3699]['font-size']*_0x301f63+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());
0x1==ig['loader']['_drawStatus']&&(console['log']('redraw\x20loader'),ig['loader']['draw']());

},'resizeBabylon':function(){
var _0x31d025=window['innerWidth'],_0xb2c9e2=window['innerHeight'],_0x1a8491=_0x31d025/_0xb2c9e2,_0xcb75bb=ig['responsive']['originalWidth'],_0x2ae098=ig['responsive']['originalHeight'],_0x10c4a5=_0xcb75bb/_0x2ae098,_0xd09662=Math['max'](_0xcb75bb,_0x2ae098);
ig['ua']['mobile']&&(_0xd09662=0x280);
minSize=Math['min'](_0xcb75bb,_0x2ae098);
_0x1a8491>_0x10c4a5?(_0xb2c9e2>_0x2ae098&&(_0xb2c9e2=_0x2ae098),_0x31d025=Math['floor'](window['innerWidth']/window['innerHeight']*_0xb2c9e2),_0x31d025>_0xd09662&&(_0x31d025=_0xd09662),_0xb2c9e2=Math['floor'](window['innerHeight']/window['innerWidth']*_0x31d025)):(_0x31d025>_0xcb75bb&&(_0x31d025=_0xcb75bb),_0xb2c9e2=Math['floor'](window['innerHeight']/window['innerWidth']*_0x31d025),_0xb2c9e2>_0xd09662&&(_0xb2c9e2=_0xd09662),_0x31d025=Math['floor'](window['innerWidth']/window['innerHeight']*_0xb2c9e2));
_0xcb75bb=_0x1a8491=0x1;
window['innerWidth']>_0xd09662&&(_0x1a8491=window['innerWidth']/_0xd09662);
window['innerHeight']>_0xd09662&&(_0xcb75bb=window['innerHeight']/_0xd09662);
wgl['system']['engine']['setSize'](_0x31d025,_0xb2c9e2);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x1a8491,_0xcb75bb));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0xd09662&&(ig['gameScene']['zoomFactor']=_0xd09662/minSize);
ig['wglW']=_0x31d025;
ig['wglH']=_0xb2c9e2;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x1c0a08,_0x3c6fa5,_0x26d7a0,_0x24aa5a){
this['r']=_0x1c0a08||0x0;
this['g']=_0x3c6fa5||0x0;
this['b']=_0x26d7a0||0x0;
this['a']=_0x24aa5a||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x572ae0=this['r']['toString'](0x10),_0x46dbe4=this['g']['toString'](0x10),_0x5a619e=this['b']['toString'](0x10);
0x2>_0x572ae0['length'];
)_0x572ae0='0'+_0x572ae0;
for(;
0x2>_0x46dbe4['length'];
)_0x46dbe4='0'+_0x46dbe4;
for(;
0x2>_0x5a619e['length'];
)_0x5a619e='0'+_0x5a619e;
return'#'+_0x572ae0+_0x46dbe4+_0x5a619e;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0xc5a88c,_0x372d01,_0x2ed251){
this['parent'](_0xc5a88c,_0x372d01,_0x2ed251);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0xc5a88c=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x372d01=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0xc5a88c['chain'](_0x372d01);
_0xc5a88c['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x4716d7){
for(k in dynamicClickableEntityDivs)if(k==_0x4716d7)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0xf1d77e,_0x3966c8,_0x13c6c9){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0xf1d77e)?(ig['game']['showOverlay']([_0xf1d77e]),$('#'+_0xf1d77e)['find']('[href]')['attr']('href',_0x3966c8)):this['createClickableOutboundLayer'](_0xf1d77e,_0x3966c8,'media/graphics/misc/invisible.png',_0x13c6c9));

},'createClickableOutboundLayer':function(_0x596dae,_0xf44d81,_0x5e5fc0,_0x15ea62){
var _0x587296=ig['$new']('div');
_0x587296['id']=_0x596dae;
document['body']['appendChild'](_0x587296);
_0x587296=$('#'+_0x587296['id']);
_0x587296['css']('float','left');
_0x587296['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x6be574=window['innerHeight']/mobileHeight,_0x54d49c=window['innerWidth']/mobileWidth;
_0x587296['css']('left',this['pos']['x']*_0x54d49c);
_0x587296['css']('top',this['pos']['y']*_0x6be574);
_0x587296['css']('width',this['size']['x']*_0x54d49c);
_0x587296['css']('height',this['size']['y']*_0x6be574);

}else _0x6be574=w/0x2-destW/0x2,_0x54d49c=h/0x2-destH/0x2,console['log'](_0x6be574,_0x54d49c),_0x587296['css']('left',_0x6be574+this['pos']['x']*multiplier),_0x587296['css']('top',_0x54d49c+this['pos']['y']*multiplier),_0x587296['css']('width',this['size']['x']*multiplier),_0x587296['css']('height',this['size']['y']*multiplier);
_0x15ea62?_0x587296['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0xf44d81+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5e5fc0+'\x27></a>'):_0x587296['html']('<a\x20href=\x27'+_0xf44d81+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5e5fc0+'\x27></a>');
dynamicClickableEntityDivs[_0x596dae]={

};
dynamicClickableEntityDivs[_0x596dae]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x596dae]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x596dae]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x596dae]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x4abaa3,_0x55c11e,_0x5dc5ba){
this['parent'](_0x4abaa3,_0x55c11e,_0x5dc5ba);
!ig['global']['wm']&&!isNaN(_0x5dc5ba['zIndex'])&&(this['zIndex']=_0x5dc5ba['zIndex']);
_0x4abaa3=Math['floor'](0x100*Math['random']());
_0x55c11e=Math['floor'](0x100*Math['random']());
_0x5dc5ba=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x4abaa3+','+_0x5dc5ba+','+_0x55c11e+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x12637e){
this['pos']=new Vector2(_0x12637e['pos']['x'],_0x12637e['pos']['y']);
this['size']=new Vector2(_0x12637e['size']['x'],_0x12637e['size']['y']);
var _0x364c50='more-games',_0xa61266='www.google.com',_0x1e7360=!0x1;
_0x12637e['div_layer_name']&&(_0x364c50=_0x12637e['div_layer_name']);
_0x12637e['link']&&(_0xa61266=_0x12637e['link']);
_0x12637e['newWindow']&&(_0x1e7360=_0x12637e['newWindow']);
this['createClickableLayer'](_0x364c50,_0xa61266,_0x1e7360);

},'createClickableLayer':function(_0x308170,_0x15e078,_0x5bffa3){
this['identifier']=_0x308170;
var _0x268498=ig['domHandler']['getElementById']('#'+_0x308170);
_0x268498?(ig['domHandler']['show'](_0x268498),ig['domHandler']['attr'](_0x268498,'href',_0x15e078)):this['createClickableOutboundLayer'](_0x308170,_0x15e078,this['invisImagePath'],_0x5bffa3);

},'update':function(_0x3b1529,_0xd2a912,_0x119719,_0x256eb8){
this['pos']['x']===_0x3b1529&&this['pos']['y']===_0xd2a912&&this['size']['x']===_0x119719&&this['size']['y']===_0x256eb8||(this['pos']['x']=_0x3b1529,this['pos']['y']=_0xd2a912,this['size']['x']=_0x119719,this['size']['y']=_0x256eb8,this['updateAttr'](),ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x140924,_0x5de40f,_0x8e6ddf,_0x2e0177){
var _0x2d0bd7=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2d0bd7,'id',_0x140924);
var _0x5dcb98=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x2d0bd7,'mousedown',function(_0x2d3bb2){
_0x2d3bb2['preventDefault']();

});
_0x2e0177?(ig['domHandler']['attr'](_0x5dcb98,'href',_0x5de40f),ig['domHandler']['attr'](_0x5dcb98,'target','_blank')):ig['domHandler']['attr'](_0x5dcb98,'href',_0x5de40f);
_0x5de40f=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x5de40f,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x5de40f,'src',_0x8e6ddf);
ig['domHandler']['addEvent'](_0x2d0bd7,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x5dcb98,_0x5de40f);
ig['domHandler']['appendChild'](_0x2d0bd7,_0x5dcb98);
ig['domHandler']['appendToBody'](_0x2d0bd7);
this['updateAttr']();
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x140924]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x140924]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x140924]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x140924]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x140924]['entity_pos_y']=this['pos']['y'];

},'updateAttr':function(){
var _0x2b4074=ig['domHandler']['getElementById']('#'+this['identifier']),_0x50c787=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x9239e3=ig['domHandler']['getElementById']('#canvas'),_0x140a7e=ig['domHandler']['getOffsets'](_0x9239e3),_0x9239e3=_0x140a7e['left'],_0x140a7e=_0x140a7e['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x9239e3=Math['floor'](_0x9239e3+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x140a7e=Math['floor'](_0x140a7e+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4334ef=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x50c787=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x9239e3=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x140a7e=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4334ef=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x50c787=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x9239e3=ig['domHandler']['getElementById']('#canvas'),_0x140a7e=ig['domHandler']['getOffsets'](_0x9239e3),_0x9239e3=_0x140a7e['left'],_0x140a7e=_0x140a7e['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x9239e3=Math['floor'](_0x9239e3+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x140a7e=Math['floor'](_0x140a7e+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4334ef=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x50c787=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x9239e3=Math['floor'](_0x9239e3+this['pos']['x']*_0x50c787)+'px',_0x140a7e=Math['floor'](_0x140a7e+this['pos']['y']*_0x50c787)+'px',_0x4334ef=Math['floor'](this['size']['x']*_0x50c787)+'px',_0x50c787=Math['floor'](this['size']['y']*_0x50c787)+'px');
ig['domHandler']['css'](_0x2b4074,{
'float':'left','position':'absolute','left':_0x9239e3,'top':_0x140a7e,'width':_0x4334ef,'height':_0x50c787,'z-index':0x3
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x1e81d2,_0x3f923d,_0x4e0026){
this['parent'](_0x1e81d2,_0x3f923d,_0x4e0026);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x4e0026&&_0x4e0026['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x4e0026['div_layer_name']?_0x4e0026['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x32984e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x32984e);

},'hide':function(){
var _0x164e52=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x164e52);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x48d4f6,_0x581714,_0x1fc456){
this['parent'](_0x48d4f6,_0x581714,_0x1fc456);
if(_0x1fc456)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x48d4f6=_0x1fc456['div_layer_name'],console['log']('settings.centralize:',_0x1fc456['centralize']),_0x1fc456['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x48d4f6='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x48d4f6,'centralize':centralize
});

}catch(_0x38b6a5){
console['log'](_0x38b6a5);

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
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x4c5589,_0x2d11da,_0x33f012){
this['parent'](_0x4c5589,_0x2d11da,_0x33f012);
ig['global']['wm']||(this['div_layer_name']=_0x33f012['div_layer_name']?_0x33f012['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x30b242=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x30b242&&ig['domHandler']['show'](_0x30b242);

},'hide':function(){
var _0x58ee0b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x58ee0b&&ig['domHandler']['hide'](_0x58ee0b);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x2c641c,_0x54c0b8,_0x42b41c){
this['parent'](_0x2c641c,_0x54c0b8,_0x42b41c);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x5e8805){
console['log'](_0x5e8805);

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
var _0xaa4442=ig['system']['context'];
_0xaa4442['save']();
var _0x1b39bd=ig['system']['width']/0x2,_0x4410e7=ig['system']['height']/0x2;
_0xaa4442['translate'](_0x1b39bd,_0x4410e7);
_0xaa4442['rotate'](this['move']*Math['PI']/0xb4);
_0xaa4442['beginPath']();
_0xaa4442['moveTo'](0x0,0x0);
for(var _0x316789=0x0,_0x594249=0x1;
0x30>=_0x594249;
_0x594249+=0x1)_0xaa4442['lineTo'](0x0+0x320*Math['cos'](0x2*_0x594249*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x594249*Math['PI']/0x30)),_0x316789++,0x2==_0x316789&&(_0x316789=0x0,_0xaa4442['lineTo'](0x0,0x0));
_0xaa4442['translate'](-_0x1b39bd,-_0x4410e7);
_0x1b39bd=_0xaa4442['createRadialGradient'](_0x1b39bd,_0x4410e7,0x64,_0x1b39bd,_0x4410e7,0xfa);
_0x1b39bd['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x1b39bd['addColorStop'](0x1,'rgba(0,0,0,0)');
_0xaa4442['fillStyle']=_0x1b39bd;
_0xaa4442['fill']();
_0xaa4442['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x1c2ae0,_0x42b860,_0x13253b){
this['parent'](_0x1c2ae0,_0x42b860,_0x13253b);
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

}catch(_0x48c164){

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

}catch(_0x3ffaab){
console['log'](_0x3ffaab);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x5cffed=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x5cffed['addColorStop'](0x0,'#ffed94');
_0x5cffed['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x5cffed;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x16711d){
this['objectArray']['push'](_0x16711d);

},'clickObject':function(_0x56034d){
this['isFirstPressed']&&'function'==typeof _0x56034d['clicked']&&(_0x56034d['clicked'](),this['addToClickedObjectList'](_0x56034d));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x56034d['clicking']&&_0x56034d['clicking']();
this['isReleased']&&'function'==typeof _0x56034d['released']&&(_0x56034d['released'](),this['removeFromClickedObjectList'](_0x56034d));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x376839=null,_0x40eb35=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x40eb35&&(_0x40eb35=this['objectArray'][a]['zIndex'],_0x376839=this['objectArray'][a]);
if(null!=_0x376839)null!=this['hoveringItem']?this['hoveringItem']!=_0x376839&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x376839['over']&&_0x376839['over']()):'function'==typeof _0x376839['over']&&_0x376839['over'](),this['hoveringItem']=_0x376839,this['clickObject'](_0x376839),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x376839=0x0;
_0x376839<this['clickedObjectList']['length'];
_0x376839++)_0x40eb35=this['clickedObjectList'][_0x376839],'function'==typeof _0x40eb35['releasedOutside']&&_0x40eb35['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0xe4f1fe){
this['clickedObjectList']['push'](_0xe4f1fe);

},'removeFromClickedObjectList':function(_0x51e957){
for(var _0x5676f2=[],_0xf065ce=0x0;
_0xf065ce<this['clickedObjectList']['length'];
_0xf065ce++){
var _0x1a99ea=this['clickedObjectList'][_0xf065ce];
_0x1a99ea!=_0x51e957&&_0x5676f2['push'](_0x1a99ea);

}this['clickedObjectList']=_0x5676f2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x595828,_0x147187,_0x4c160d){
this['parent'](_0x595828,_0x147187,_0x4c160d);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x551a1e,_0xac1b51,_0x3048c3){
this['parent'](_0x551a1e,_0xac1b51,_0x3048c3);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x2b8d4e){
for(k in dynamicClickableEntityDivs)if(k==_0x2b8d4e)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x592ea7,_0x3bc44e,_0x15d8a4){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x592ea7)?(ig['game']['showOverlay']([_0x592ea7]),$('#'+_0x592ea7)['find']('[href]')['attr']('href',_0x3bc44e)):this['createClickableOutboundLayer'](_0x592ea7,_0x3bc44e,'media/graphics/misc/invisible.png',_0x15d8a4));

},'createClickableOutboundLayer':function(_0x5d31ea,_0x4ffc6a,_0xea768e,_0x5f57ab){
var _0x4376fb=ig['$new']('div');
_0x4376fb['id']=_0x5d31ea;
document['body']['appendChild'](_0x4376fb);
$('#'+_0x4376fb['id'])['css']('float','left');
$('#'+_0x4376fb['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x4376fb['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x4376fb['id'])['css']('position','absolute');
var _0x28d37f=w/0x2-destW/0x2,_0x17df8a=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x4376fb['id'])['css']('left',this['pos']['x']),$('#'+_0x4376fb['id'])['css']('top',this['pos']['y'])):($('#'+_0x4376fb['id'])['css']('left',_0x28d37f+this['pos']['x']*multiplier),$('#'+_0x4376fb['id'])['css']('top',_0x17df8a+this['pos']['y']*multiplier));
_0x5f57ab?$('#'+_0x4376fb['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x4ffc6a+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xea768e+'\x27></a>'):$('#'+_0x4376fb['id'])['html']('<a\x20href=\x27'+_0x4ffc6a+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xea768e+'\x27></a>');
dynamicClickableEntityDivs[_0x5d31ea]={

};
dynamicClickableEntityDivs[_0x5d31ea]['width']=$('#'+_0x4376fb['id'])['width']();
dynamicClickableEntityDivs[_0x5d31ea]['height']=$('#'+_0x4376fb['id'])['height']();
dynamicClickableEntityDivs[_0x5d31ea]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x5d31ea]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x386001=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x386001['length'];
i++)_0x386001[i]!=this&&(_0x386001[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x3589b2=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3589b2['length'];
i++)_0x3589b2[i]!=this&&(_0x3589b2[i]['isSelected']=!0x1);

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
'type':'EntityOpeningKitty','x':0x208,'y':0xd4
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.custom-pointer')['requires']('game.entities.pointer-selector')['defines'](function(){
EntityCustomPointer=EntityPointerSelector['extend']({
'name':'Pointer','alive':!0x0,'exists':!0x0,'visible':!0x0,'size':{
'x':0x1,'y':0x1
},'check':function(_0xf6cc1b){
_0xf6cc1b['exists']&&_0xf6cc1b['inputEnabled']&&ig['game']['checkVisibility'](_0xf6cc1b)&&!(0x1>_0xf6cc1b['size']['x']||0x1>_0xf6cc1b['size']['y'])&&_0xf6cc1b['alive']&&this['objectArray']['push'](_0xf6cc1b);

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

},'isReady':!0x1,'init':function(_0xfde44e,_0x43b90d,_0x43fbb9){
this['parent'](_0xfde44e,_0x43b90d,_0x43fbb9);
ig['global']['wm']||(ig['Tweener']['clearTweens'](),ig['game']['tweens']['removeAll'](),this['gw']=ig['game']['gw'],this['gh']=ig['game']['gh'],this['centerX']=ig['game']['centerX'],this['centerY']=ig['game']['centerY'],this['timeEvent']=new ig['TimeEvent'](),ig['game']['addOnReady']=!0x0,ig['game']['groups']=[],this['gBG']=ig['game']['addGroup'](0x0,0x0),this['gCont']=ig['game']['addGroup'](0x0,0x0),this['gFront']=ig['game']['addGroup'](0x0,0x0),this['gPointer']=ig['game']['addGroup'](0x0,0x0),ig['game']['groups']['push'](this['gBG']),ig['game']['groups']['push'](this['gCont']),ig['game']['groups']['push'](this['gFront']),ig['game']['groups']['push'](this['gPointer']),ig['game']['checkZIndexGroups'](),this['gPointer']['add'](this),this['curtainBg']=ig['CallAsset']['addSprite'](this['centerX'],this['centerY'],'grey-bg'),this['curtainBg']['anchor']['setTo'](0.5),this['curtainBg']['inputEnabled']=!0x0,this['curtainBg']['alpha']=0x0,this['gPointer']['add'](this['curtainBg']),ig['game']['controller']=this,ig['game']['pointer']=ig['game']['spawnEntity'](EntityCustomPointer,ig['system']['width']/0x2,ig['system']['height']/0x2),this['gPointer']['add'](ig['game']['pointer']),ig['game']['fps']&&(this['showFps']=ig['game']['addText'](this['gw']-0xa,0xa,'',0x1e,fonts['font1']),this['showFps']['anchor']['setTo'](0x1,0x0),this['showFps']['align']='right',this['showFps']['fill']='white',this['gPointer']['add'](this['showFps'])));

},'createFSBtn':function(){
this['fsBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});

},'createSenteceTxt':function(_0x38b0c0){
_0x38b0c0=_0x38b0c0['split']('\x20');
for(var _0xfc2131=[],_0x314060=0x0;
_0x314060<_0x38b0c0['length'];
_0x314060++){
var _0x57f8bb=_0x38b0c0[_0x314060],_0x57f8bb=[_0x57f8bb[0x0],_0x57f8bb['slice'](0x1)];
_0xfc2131['push'](_0x57f8bb);

}return _0xfc2131;

},'groupTxts':function(_0x28b8cf,_0x56a5c2,_0x158d9a){
for(var _0x34008c=ig['game']['addGroup'](0x0,0x0),_0x104969=[],_0x4c215=0x0;
_0x4c215<_0x28b8cf['length'];
_0x4c215++){
for(var _0x413ed8=0x0;
_0x413ed8<_0x28b8cf[_0x4c215]['length'];
_0x413ed8++){
var _0x3343a6=_0x56a5c2[_0x413ed8],_0x1a811a=ig['game']['addText'](0x0,0x0,_0x28b8cf[_0x4c215][_0x413ed8],_0x3343a6,fonts['font1']);
_0x1a811a['anchor']['setTo'](0x0,0x1);
_0x1a811a['fill']=_0x158d9a;
_0x34008c['add'](_0x1a811a);
if(0x0<_0x104969['length']){
var _0x5723a4=_0x104969[_0x104969['length']-0x1];
_0x1a811a['x']=_0x5723a4['x']+_0x5723a4['size']['x'];

}_0x104969['push'](_0x1a811a);

}0x1<_0x28b8cf['length']&&(_0x1a811a=ig['game']['addText'](0x0,0x0,'\x20',_0x3343a6,fonts['font1']),_0x1a811a['anchor']['setTo'](0x0,0x1),_0x1a811a['fill']=_0x158d9a,_0x34008c['add'](_0x1a811a),_0x5723a4=_0x104969[_0x104969['length']-0x1],_0x1a811a['x']=_0x5723a4['x']+_0x5723a4['size']['x'],_0x104969['push'](_0x1a811a));

}return _0x34008c;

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
'isShowing':!0x1,'pauseMode':!0x1,'init':function(_0x7f7d68,_0x5e5d24,_0x2801ca){
this['parent'](_0x7f7d68,_0x5e5d24,_0x2801ca);
this['create']();

},'add':function(_0x243b34){
this['parent'](_0x243b34);
_0x243b34['isResponsive']=this['isResponsive'];

},'create':function(){
this['bgImage']=ig['CallAsset']['addImage'](0x0,0.5*this['size']['y'],'bg-en');
this['bgImage']['anchor']['setTo'](0.5,0.4);
ig['ua']['mobile']&&this['bgImage']['scale']['setTo'](1.5);
this['add'](this['bgImage']);
this['frame']=ig['CallAsset']['addImage'](0x0,0x0,'popup-en');
this['frame']['anchor']['setTo'](0.5,0.5);
this['frame']['scale']['setTo'](0.75,0.75);
this['add'](this['frame']);
this['titleTxt']=ig['game']['addText'](0x0,0x0,_STRINGS['Game']['pause'],0x50,fonts['font2']);
this['titleTxt']['anchor']['setTo'](0.5,0x0);
this['titleTxt']['fill']='#fff801';
this['add'](this['titleTxt']);
this['titleTxt']['updateText']();
this['musicIcon']=ig['CallAsset']['addFrameImage'](0x0,this['titleTxt']['height']+0x32,'ingame/ui/music-icon');
this['add'](this['musicIcon']);
this['musicBtn']=ig['CallAsset']['addFrame'](this['musicIcon']['width']+0x14,-0x5,'ingame/ui/base-btn',{
'isResponsive':this['musicIcon']['isResponsive']
},EntitySoundBtn);
this['musicBtn']['x']+=0.5*this['musicBtn']['size']['x'];
this['musicBtn']['y']+=0.5*this['musicBtn']['size']['y'];
this['musicIcon']['addChild'](this['musicBtn']);
this['musicIcon']['x']-=0.5*(this['musicBtn']['x']+0.5*this['musicBtn']['size']['x']);
this['soundIcon']=ig['CallAsset']['addFrameImage'](this['musicIcon']['x'],this['musicIcon']['y']+this['musicIcon']['size']['y']+0x14,'ingame/ui/sound-icon');
this['add'](this['soundIcon']);
this['soundBtn']=ig['CallAsset']['addFrame'](this['musicBtn']['x'],this['musicBtn']['y'],'ingame/ui/base-btn',{
'isResponsive':this['soundIcon']['isResponsive'],'mode':'sound'
},EntitySoundBtn);
this['soundIcon']['addChild'](this['soundBtn']);
this['resumeBtn']=ig['CallAsset']['addFrame'](0x0,this['soundIcon']['y']+this['soundIcon']['size']['y']+0x32,'ingame/ui/btn-back',{

},EntityClickBtn);
this['resumeBtn']['y']+=0.5*this['resumeBtn']['size']['y'];
this['resumeBtn']['x']+=0.6*this['resumeBtn']['size']['x'];
this['resumeBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['resumeBtn']['onClick']['add'](this['hide'],this);
this['add'](this['resumeBtn']);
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
this['homeBtn']['kill']();
this['resumeBtn']['x']=0.1;
this['pauseMode']||this['titleTxt']['setText'](_STRINGS['Game']['setting']);
this['y']-=0.5*this['size']['y'];
this['frame']['y']+=0.5*this['size']['y'];
this['alpha']=0x0;
this['ghostMode']();

},'show':function(){
this['isShowing']=!0x0;
this['tweenPause'](!0x0);

},'hide':function(){
this['tweenPause'](!0x1);

},'tweenPause':function(_0x45e346){
var _0x1caa17=curState()['gCont'];
curState()['curtainBg']['visible']=!0x0;
var _0x584685=0x0,_0x115a80=0x1,_0x2ccc96=function(){
this['gCont']['ghostMode']();

}['bind'](curState()),_0x36e34f=function(){
curState()['curtainBg']['visible']=!0x1;

}['bind'](this);
_0x45e346?this['revive']():(_0x584685=0x1,_0x115a80=0x0,_0x1caa17['revive'](),_0x2ccc96=function(){
this['curtainBg']['visible']=!0x1;

}['bind'](curState()),_0x36e34f=function(){
this['ghostMode']();
this['isShowing']=!0x1;
this['pauseMode']?curState()['gamePaused']=!0x1:curState()['moreBtn']['show']();

}['bind'](this));
new ig['TweenDef'](_0x1caa17)['to']({
'alpha':_0x584685
},0x96)['onComplete'](_0x2ccc96)['start']();
new ig['TweenDef'](this)['to']({
'alpha':_0x115a80
},0x96)['onComplete'](_0x36e34f)['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.mainmenu-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.pause-screen')['defines'](function(){
EntityMainmenuCtrl=EntityPageController['extend']({
'isPageReady':!0x1,'init':function(_0x5ddd3b,_0x3c9b99,_0x3c1725){
this['parent'](_0x5ddd3b,_0x3c9b99,_0x3c1725);
ig['global']['wm']||this['create']();
ig['loader']['_drawStatus']=0x0;

},'create':function(){
ig['soundHandler']['bgmPlayer']['bgmPlaying']||(this['bgmVolume']=ig['soundHandler']['bgmPlayer']['_volume'],this['bgmVolume']<ig['game']['sessionData']['music']&&new ig['TweenDef'](this)['to']({
'bgmVolume':ig['game']['sessionData']['music']
},0x3e8)['onUpdate'](function(){
ig['soundHandler']['bgmPlayer']['volume'](this['bgmVolume']);

}['bind'](this))['start'](),ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']));
this['bgImage']=ig['CallAsset']['addImage'](this['centerX'],this['centerY'],'bg-en');
this['bgImage']['anchor']['setTo'](0.5);
ig['ua']['mobile']&&this['bgImage']['scale']['setTo'](1.5);
this['gCont']['add'](this['bgImage']);
this['titleImg']=ig['CallAsset']['addImage'](this['centerX'],0.13*this['gh'],'title-en');
this['titleImg']['anchor']['setTo'](0.5);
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
var _0x472bea=new ig['TweenDef'](this['titleImg'])['to']({
'y':this['oriTitlePos']['y']
},0x1f4);
new ig['TweenDef'](this['titleImg'])['to']({
'y':this['oriTitlePos']['y']+0x32,'alpha':0x1
},0x1f4)['chain'](_0x472bea)['start']();
_0x472bea=[this['playBtn'],this['settingBtn']];
_SETTINGS['MoreGames']['Enabled']&&_0x472bea['push'](this['moreBtn']);
for(var _0x13ac90=0x0;
_0x13ac90<_0x472bea['length'];
_0x13ac90++){
var _0x1212a7=_0x472bea[_0x13ac90],_0x141655=new ig['TweenDef'](_0x1212a7['scale'])['to']({
'x':0x1,'y':0x1
},0xfa),_0x41bb27=0x1f4*(0x1+_0x13ac90);
new ig['TweenDef'](_0x1212a7['scale'])['to']({
'x':1.2,'y':1.2
},0xfa)['delay'](_0x41bb27)['chain'](_0x141655)['start']();

}this['timeEvent']['add'](_0x41bb27/0x3e8,function(){
this['playBtn']['inputEnabled']=!0x0;
this['settingBtn']['inputEnabled']=!0x0;
this['moreBtn']['show']();

},this);

},'update':function(){
this['parent']();
var _0x59b1ed=this['fsBtn']['pos']['x'];
_SETTINGS['MoreGames']['Enabled']||(this['settingBtn']['x']=ig['system']['width']-0.5*this['settingBtn']['width']-_0x59b1ed,this['settingBtn']['y']=0.5*this['settingBtn']['height']+_0x59b1ed);
ig['system']['width']>ig['system']['height']?this['titleImg']['scale']['setTo'](0x1):this['titleImg']['scale']['setTo'](0.9);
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
'lineWidth':0xa,'init':function(_0x526e7c,_0x349fd4,_0x454fb0){
this['parent'](_0x526e7c,_0x349fd4,_0x454fb0);
this['defaultStroke']='#2d2d2d';
this['defaultFill']='white';
this['strokeFill']=this['defaultStroke'];
this['fillColor']=this['defaultFill'];

},'setShape':function(){
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'drawShape':function(){
var _0x570cbd=ig['system']['context'],_0x5d135e=ig['game']['math']['angleBetween'](this['halfCircleR'],0x0,0x0,this['height']/0x2),_0x2c2c7a=ig['game']['math']['angleBetween'](this['width']-this['halfCircleR'],0x0,this['width'],this['height']/0x2),_0x5c3d7c=ig['game']['math']['angleBetween'](this['width']-this['halfCircleR'],this['height'],this['width'],this['height']/0x2),_0x4b2d18=ig['game']['math']['angleBetween'](this['halfCircleR'],this['height'],0x0,this['height']/0x2),_0x4cf367=this['halfCircleR']+Math['cos'](_0x5d135e)*this['radius'],_0x5d135e=Math['sin'](_0x5d135e)*this['radius'],_0x1dda16=this['width']-this['halfCircleR']+Math['cos'](_0x2c2c7a)*this['radius'],_0x2c2c7a=Math['sin'](_0x2c2c7a)*this['radius'],_0x40d6df=this['width']-this['halfCircleR']+Math['cos'](_0x5c3d7c)*this['radius'],_0x5c3d7c=this['height']+Math['sin'](_0x5c3d7c)*this['radius'],_0x15e148=this['halfCircleR']+Math['cos'](_0x4b2d18)*this['radius'],_0x4b2d18=this['height']+Math['sin'](_0x4b2d18)*this['radius'];
_0x570cbd['beginPath']();
_0x570cbd['moveTo'](this['radius']+this['halfCircleR'],0x0);
_0x570cbd['lineTo'](this['width']-this['halfCircleR']-this['radius'],0x0);
_0x570cbd['quadraticCurveTo'](this['width']-this['halfCircleR'],0x0,_0x1dda16,_0x2c2c7a);
_0x570cbd['quadraticCurveTo'](this['width'],this['height']/0x2,_0x40d6df,_0x5c3d7c);
_0x570cbd['quadraticCurveTo'](this['width']-this['halfCircleR'],this['height'],this['width']-this['halfCircleR']-this['radius'],this['height']);
_0x570cbd['lineTo'](this['radius']+this['halfCircleR'],this['height']);
_0x570cbd['quadraticCurveTo'](this['halfCircleR'],this['height'],_0x15e148,_0x4b2d18);
_0x570cbd['quadraticCurveTo'](0x0,this['height']/0x2,_0x4cf367,_0x5d135e);
_0x570cbd['quadraticCurveTo'](this['halfCircleR'],0x0,this['halfCircleR']+this['radius'],0x0);
_0x570cbd['closePath']();
_0x570cbd['strokeStyle']=this['strokeFill'];
_0x570cbd['lineWidth']=this['lineWidth'];
_0x570cbd['stroke']();
_0x570cbd['fillStyle']=this['fillColor'];
_0x570cbd['fill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.basket')['requires']('game.entities.addon.sprite','game.entities.objects.rounded-box')['defines'](function(){
EntityBasket=EntitySprite['extend']({
'speed':0x7,'floatingWords':[],'init':function(_0x2561dd,_0x162799,_0x32f053){
this['parent'](_0x2561dd,_0x162799,_0x32f053);
ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left');
ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right');
this['isResponsive']=!0x1;
this['setScale'](0.95,0.95);

},'clicked':function(){
this['parent']();
this['offsetX']=ig['game']['pointer']['pos']['x']-this['x'];
curState()['gTutor']['isActive']&&0x0==curState()['gTutor']['tutorId']&&curState()['gTutor']['endTutor']();

},'scanArea':function(){
var _0x1bd9a5=curState()['basket']['getBounds'](),_0x3e1790=0.75*_0x1bd9a5['width'];
return ig['game']['geom']['rectangle'](_0x1bd9a5['centerX']-0.5*_0x3e1790+0xf,_0x1bd9a5['y']+0x14,_0x3e1790,0x1e);

},'checkBorder':function(){
var _0x5f17e9=this['x']-0.27*this['size']['x'];
this['x']+0.27*this['size']['x']>ig['system']['width']&&(this['x']=ig['system']['width']-0.27*this['size']['x']);
0x0>_0x5f17e9&&(this['x']=0.27*this['size']['x']);

},'checkGift':function(_0x44c452){
var _0x2f1833=0x0,_0x4e2c83=_0x44c452['isPositive'];
_0x4e2c83?(csound['sfxPlay']('bubblein'),_0x2f1833=ig['GameData']['correctScore'],curState()['correctGift']++,_0x44c452=curState()['targets']['indexOf'](_0x44c452['idx']),_0x44c452=curState()['targetBox']['targets'][_0x44c452],_0x44c452['catched']++,_0x44c452['showGot']['setText'](_0x44c452['catched'])):(csound['sfxPlay']('fail'),_0x2f1833=ig['GameData']['wrongScore'],curState()['wrongGift']++);
curState()['score']+=_0x2f1833;
_0x44c452=ig['game']['writeThousands'](curState()['score']);
curState()['showScore']['setText'](_0x44c452);
this['createFloatingWord'](_0x2f1833,_0x4e2c83);

},'createFloatingWord':function(_0x3c1f34,_0x4d00f5){
var _0xc1a0fb='+\x20'+_0x3c1f34,_0x53ab0a='#ffc200';
_0x4d00f5||(_0xc1a0fb='-\x20'+Math['abs'](_0x3c1f34),_0x53ab0a='#FF0000');
_0xc1a0fb=ig['game']['addText'](this['x']+this['width']*(0x1-this['anchor']['x']),this['y']-this['size']['y']-0xa,_0xc1a0fb,0x28,fonts['font1']);
_0xc1a0fb['anchor']['setTo'](this['anchor']['x'],this['anchor']['y']);
_0xc1a0fb['fill']=_0x53ab0a;
_0xc1a0fb['setScale'](0x0,0x0);
_0xc1a0fb['visible']=!0x1;
_0xc1a0fb['isResponsive']=!0x1;
this['groupParent']['add'](_0xc1a0fb);
_0xc1a0fb['updateText']();
_0xc1a0fb['x']=ig['game']['rnd']['realInRange'](this['x']-0.3*this['size']['x'],this['x']+0.3*this['size']['x']-_0xc1a0fb['width']);
_0x53ab0a=0x0;
_0x53ab0a=0xc8*this['floatingWords']['length'];
this['floatingWords']['push'](_0xc1a0fb);
var _0x54bc65=new ig['TweenDef'](_0xc1a0fb)['to']({
'y':_0xc1a0fb['y']-0x14,'alpha':0x0
},0x12c)['onComplete'](function(){
this['kill']();

}['bind'](_0xc1a0fb)),_0x54bc65=new ig['TweenDef'](_0xc1a0fb['scale'])['to']({
'x':0x1,'y':0x1
},0xc8)['onComplete'](function(){
var _0x41f367=curState()['basket']['floatingWords'],_0x2350a1=_0x41f367['indexOf'](this);
_0x41f367['splice'](_0x2350a1,0x1);

}['bind'](_0xc1a0fb))['chain'](_0x54bc65);
new ig['TweenDef'](_0xc1a0fb['scale'])['to']({
'x':1.2,'y':1.2
},0xc8)['delay'](_0x53ab0a)['chain'](_0x54bc65)['onStart'](function(){
this['visible']=!0x0;

}['bind'](_0xc1a0fb))['start']();

},'update':function(){
this['parent']();
this['y']=1.025*ig['system']['height'];
ig['ua']['mobile']&&(this['y']=1.008*ig['system']['height']);
!curState()['gamePaused']&&!curState()['gameOver']&&(this['isClicked']?this['x']=ig['game']['pointer']['pos']['x']-this['offsetX']:curState()['gTutor']['isActive']?0x0==curState()['gTutor']['tutorId']&&(this['x']=ig['system']['width']/0x2):curState()['gameStart']||(this['x']=ig['system']['width']/0x2),this['checkBorder']());

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.bubble')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityBubble=EntitySprite['extend']({
'idx':0x1,'wordIdx':0x0,'isPositive':!0x0,'isCatched':!0x1,'isInBasket':!0x1,'toBasketSpeed':0x8,'isActive':!0x1,'timerSpeed':0x1/0x3c,'init':function(_0x54fefa,_0x2fbf5d,_0x10c07f){
this['parent'](_0x54fefa,_0x2fbf5d,_0x10c07f);
this['addTime']=0x0;
this['minSpeed']=0x4;
this['maxSpeed']=0x6;
0xf<curState()['countBubble']&&(this['minSpeed']=0x5,this['maxSpeed']=0x7);
this['speed']=ig['game']['rnd']['realInRange'](this['minSpeed'],this['maxSpeed'])['toFixed'](0x2);
this['speed']=parseFloat(this['speed']);
this['isResponsive']=!0x1;

},'checkBasket':function(){
if(!this['isCatched']&&this['isActive']){
var _0x447e20=curState()['basket']['scanArea']();
ig['game']['math']['rectContains'](_0x447e20,this['x'],this['y']+0.3*this['size']['y'])&&(this['isCatched']=!0x0,curState()['basket']['checkGift'](this),new ig['TweenDef'](this['scale'])['to']({
'x':0x0,'y':0x0
},0xc8)['onComplete'](function(){
this['kill']();

}['bind'](this))['start']());

}
},'kill':function(){
this['parent']();
var _0x5545a5=curState()['bubbles']['indexOf'](this);
curState()['bubbles']['splice'](_0x5545a5,0x1);

},'checkBorder':function(){
var _0x3e5f5f=this['x']-0.5*this['size']['x'];
this['x']+0.5*this['size']['x']>ig['system']['width']&&(this['x']=ig['system']['width']-0.5*this['size']['x']);
0x0>_0x3e5f5f&&(this['x']=0.5*this['size']['x']);

},'update':function(){
this['parent']();
if(curState()['gameStart']&&!curState()['gamePaused']&&!curState()['gameOver']){
this['checkBasket']();
this['addTime']+=ig['system']['tick'];
if(this['isCatched']){
if(!this['isInBasket']){
var _0x3beb23=curState()['basket'],_0x25d2c1=_0x3beb23['x'],_0x3beb23=_0x3beb23['y']-0.5*_0x3beb23['size']['y'];
ig['game']['math']['distance'](this['x'],this['y'],_0x25d2c1,_0x3beb23)>this['toBasketSpeed']?this['addTime']>=this['timerSpeed']&&(_0x25d2c1=ig['game']['math']['angleBetween'](this['x'],this['y'],_0x25d2c1,_0x3beb23),this['x']+=Math['cos'](_0x25d2c1)*this['toBasketSpeed'],this['y']+=Math['sin'](_0x25d2c1)*this['toBasketSpeed']):this['isInBasket']=!0x0;

}
}else this['addTime']>=this['timerSpeed']&&(this['y']+=this['speed']),0x0==this['y']&&(this['y']=0.1),_0x25d2c1=this['y']-this['size']['y']*this['anchor']['y'],!this['isActive']&&0x0<_0x25d2c1&&(this['isActive']=!0x0),this['y']>ig['system']['height']+this['size']['y']*this['anchor']['y']&&this['kill']();
this['addTime']>=this['timerSpeed']&&(this['addTime']-=this['timerSpeed']);
this['checkBorder']();

}
},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.end-screen')['requires']('game.entities.addon.group')['defines'](function(){
EntityEndScreen=EntityGroup['extend']({
'init':function(_0x80f2c8,_0x3d5fe4,_0x1e4fb5){
this['parent'](_0x80f2c8,_0x3d5fe4,_0x1e4fb5);
this['create']();

},'add':function(_0x23b6db){
this['parent'](_0x23b6db);
_0x23b6db['isResponsive']=this['isResponsive'];

},'create':function(){
this['bgImage']=ig['CallAsset']['addImage'](0x0,0x0,'bg-en');
this['bgImage']['anchor']['setTo'](0.5);
ig['ua']['mobile']&&this['bgImage']['scale']['setTo'](1.5);
this['add'](this['bgImage']);
this['frame']=ig['CallAsset']['addImage'](0x0,0x0,'popup-en1');
this['frame']['anchor']['setTo'](0.5,0.5);
this['frame']['scale']['setTo'](0.75,0.75);
this['add'](this['frame']);
this['resultbox']=ig['CallAsset']['addImage'](0x0,0x0,'result-en');
this['resultbox']['x']=-0x5f;
this['resultbox']['y']=0x82;
this['resultbox']['scale']['setTo'](0.75,0.75);
this['add'](this['resultbox']);
this['titleTxt']=ig['game']['addText'](0x0,0x14,_STRINGS['Game']['gameover'],0x4b,fonts['font2'],{
'fill':'#fff801'
});
this['titleTxt']['anchor']['setTo'](0.5,0x0);
this['add'](this['titleTxt']);
this['titleTxt']['updateText']();
this['targetBox']=ig['game']['spawnEntity'](EntityTargetBox,0x0,0xa0);
this['targetBox']['scale']['setTo'](0x1);
this['add'](this['targetBox']);
this['targetBox']['bg']['fillColor']='black';
this['targetBox']['x']-=this['targetBox']['bg']['width']*this['targetBox']['scale']['x']/0x2;
this['scoreTxt']=ig['game']['addText'](0x1*-this['targetBox']['bg']['width']*this['targetBox']['scale']['x']-0x4b,this['targetBox']['y']+(this['targetBox']['bg']['height']*this['targetBox']['scale']['y']+0x64)-0x28,_STRINGS['Game']['score'],0x23,fonts['font4'],{
'fill':'white'
});
this['add'](this['scoreTxt']);
this['showScore']=ig['game']['addText'](0x1*this['targetBox']['bg']['width']*this['targetBox']['scale']['x'],this['scoreTxt']['y'],curState()['score']+'',this['scoreTxt']['fontSize'],fonts['font4'],{
'fill':'white'
});
this['showScore']['anchor']['setTo'](0x0,0x0);
this['add'](this['showScore']);
this['highscoreTxt']=ig['game']['addText'](this['scoreTxt']['x'],this['scoreTxt']['y']+this['scoreTxt']['fontSize']+0xa,_STRINGS['Game']['highscore'],this['scoreTxt']['fontSize'],fonts['font4'],{
'fill':'white'
});
this['add'](this['highscoreTxt']);
this['showHighscore']=ig['game']['addText'](this['showScore']['x'],this['highscoreTxt']['y'],ig['game']['sessionData']['bestScore']+'',this['showScore']['fontSize'],fonts['font4'],{
'fill':'white'
});
this['showHighscore']['anchor']['setTo'](0x0,0x0);
this['add'](this['showHighscore']);
this['homeBtn']=ig['CallAsset']['addFrame'](0x0,this['showHighscore']['y']+this['showHighscore']['fontSize']+0x64-0x32,'ingame/ui/btn-home',{

},EntityClickBtn);
this['homeBtn']['y']+=0.5*this['homeBtn']['size']['y'];
this['homeBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['homeBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelMainmenu);

},this);
this['add'](this['homeBtn']);
this['alpha']=0x0;
this['ghostMode']();

},'prepareGroup':function(){

},'show':function(){
this['targetBox']['bg']['strokeSettings']={
'lineWidth':0x5,'fill':'#fff801'
};
this['targetBox']['bg']['fillColor']='white';
for(var _0x416586=0x0;
_0x416586<this['targetBox']['targets']['length'];
_0x416586++){
var _0x1cc7f7=this['targetBox']['targets'][_0x416586],_0x107cea=curState()['targetBox']['targets'][_0x416586];
_0x1cc7f7['showGot']['setText'](_0x107cea['catched']);

}curState()['score']>ig['game']['sessionData']['bestScore']&&(ig['game']['sessionData']['bestScore']=curState()['score'],ig['game']['save']('bestScore',ig['game']['sessionData']['bestScore']));
_0x416586=ig['game']['writeThousands'](curState()['score']);
this['showScore']['setText'](_0x416586);
_0x416586=ig['game']['writeThousands'](ig['game']['sessionData']['bestScore']);
this['showHighscore']['setText'](_0x416586);
this['y']-=(this['homeBtn']['y']+0.5*this['homeBtn']['size']['y'])/0x2;
this['bgImage']['y']+=(this['homeBtn']['y']+0.5*this['homeBtn']['size']['y'])/0x2;
this['frame']['y']+=(this['homeBtn']['y']+0.5*this['homeBtn']['size']['y'])/0x2;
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
'tutorId':0x0,'isActive':!0x1,'init':function(_0x35d1a6,_0x12c32e,_0x121612){
this['parent'](_0x35d1a6,_0x12c32e,_0x121612);

},'startTutor':function(){
this['isActive']=curState()['basket']['inputEnabled']=!0x0;
this['createBase']();
this['setTutor']();

},'add':function(_0x519c19){
this['parent'](_0x519c19);
_0x519c19['isResponsive']=this['isResponsive'];

},'createBase':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0);
this['bg']['setShape']=function(_0x318d69,_0x1c8e00){
this['width']=_0x318d69;
this['height']=_0x1c8e00;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;
this['fillColor']='#2c935b';

}['bind'](this['bg']);
this['bg']['drawShape']=function(){
var _0x49dd01=ig['system']['context'],_0x325f8f=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x325f8f,this['fillColor'],0.8*_0x49dd01['globalAlpha']);

};
this['bg']['anchor']['setTo'](0.5,0x0);
this['add'](this['bg']);
this['showText']=ig['game']['addText'](0x0,0xa,'',0x14,fonts['font1']);
this['showText']['anchor']['setTo'](0.5,0x0);
this['showText']['isResponsive']=this['bg']['isResponsive'];
this['bg']['addChild'](this['showText']);
this['hand']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/game/hand-0');
this['add'](this['hand']);
var _0x3aedf1=ig['GenerateFrameNames']('ingame/game/hand-',0x0,0x1);
this['hand']['addAnim']('click',0.5,_0x3aedf1,!0x1);

},'setTutor':function(){
if(this['isActive'])if(0x0==this['tutorId']){
var _0x2858ef=curState()['basket'];
this['showText']['setText'](_STRINGS['Game']['tutor1']);
this['bg']['setShape'](this['showText']['width']+0x14,this['showText']['height']+0x14);
this['bg']['x']=ig['system']['width']/0x2;
this['bg']['y']=_0x2858ef['y']-_0x2858ef['size']['y']-this['bg']['height']-0x14;
this['hand']['x']=_0x2858ef['x'];
this['hand']['y']=_0x2858ef['y']-0.6*_0x2858ef['size']['y'];
this['hand']['playAnim']('click');

}else if(0x1==this['tutorId']){
var _0x2858ef=curState()['targetBox'],_0x245f0d=curState()['headerBg'];
this['bg']['x']=_0x2858ef['pos']['x']+0.5*_0x2858ef['size']['x'];
this['bg']['y']=_0x245f0d['height']+0xa;
this['hand']['x']=_0x2858ef['pos']['x']+0.9*_0x2858ef['size']['x'];
this['hand']['y']=_0x2858ef['pos']['y']+0.7*_0x2858ef['size']['y'];
ig['system']['width']<ig['system']['height']?(this['hand']['x']=_0x2858ef['pos']['x']+0x14,this['hand']['y']-=0x14,this['hand']['angle']=-0xe6):this['hand']['angle']=-0x32;

}
},'endTutor':function(){
this['bg']['ghostMode']();
this['hand']['ghostMode']();
this['tutorId']++;
0x1==this['tutorId']?(this['tutorId']=-0x1,this['bg']['revive'](),curState()['timeEvent']['add'](0x2,function(){
this['bg']['ghostMode']();
this['tutorId']=0x1;
this['showText']['kill']();
this['showText']=ig['game']['addText'](0.1,this['showText']['y'],_STRINGS['Game']['instruction'],this['showText']['fontSize'],fonts['font1'],{

},EntityAdvancedCustomText);
this['showText']['anchor']['setTo'](0.5,0x0);
this['showText']['align']='center';
this['showText']['wordWrap']=!0x0;
this['showText']['wordWrapWidth']=0.8*this['bg']['width'];
this['showText']['lineSpacing']=0x3;
this['showText']['isResponsive']=!0x1;
this['bg']['addChild'](this['showText']);
this['showText']['updateText']();
this['startBtn']=ig['game']['spawnEntity'](EntityConfirmButton,0x0,this['showText']['y']+this['showText']['height']+0xa,{
'showText':_STRINGS['Game']['endtutor'],'fillColor':'#e0240d','isResponsive':this['bg']['isResponsive']
});
this['startBtn']['setShape'](0.8*this['bg']['width'],this['startBtn']['height']);
this['startBtn']['y']+=0.5*this['startBtn']['size']['y'];
this['startBtn']['onClick']['add'](function(){
this['endTutor']();

},this);
this['bg']['addChild'](this['startBtn']);
this['bg']['height']=this['startBtn']['y']+0.5*this['startBtn']['height']-this['showText']['y']+0x2*this['showText']['y'];
curState()['timeEvent']['add'](0.1,function(){
this['bg']['revive']();
this['hand']['revive']();

},this);
this['hand']['stopAnim']('click');
this['hand']['frameName']='ingame/game/hand-1';
this['hand']['angle']=-0x32;
new Tweener(this['hand']['scale'])['to']({
'x':1.2,'y':1.2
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
'init':function(_0x346837,_0xc32e92,_0xb1f621){
this['parent'](_0x346837,_0xc32e92,_0xb1f621);
this['create']();

},'add':function(_0x4834b6){
this['parent'](_0x4834b6);
_0x4834b6['isResponsive']=this['isResponsive'];

},'create':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':curState()['scoreBg']['fillColor']
});
this['bg']['setShape']=function(){
var _0x372aea=curState()['scoreBg'];
this['width']=0xc8;
this['height']=_0x372aea['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=_0x372aea['radius'];
this['tipRad']=_0x372aea['tipRad'];
this['strokeSettings']=null;

}['bind'](this['bg']);
this['bg']['setShape']();
this['bg']['drawShape']=function(){
var _0x1d85b0=ig['system']['context'],_0x51fede=ig['game']['geom']['halfCircleRect'](0x0,0x0,this['width'],this['height'],this['radius'],this['tipRad']);
ig['game']['geomDebug']['halfCircleRect'](_0x51fede,this['fillColor'],_0x1d85b0['globalAlpha'],this['strokeSettings']);

}['bind'](this['bg']);
this['targets']=[];
for(var _0x537c94=0x0;
_0x537c94<curState()['targets']['length'];
_0x537c94++){
var _0x43218e=curState()['targets'][_0x537c94],_0x43218e=ig['CallAsset']['addFrame'](0x19,this['bg']['height']/0x2,'ingame/game/gifts/'+_0x43218e,{
'idx':_0x43218e
});
_0x43218e['anchor']['setTo'](0x0,0.5);
this['add'](_0x43218e);
_0x43218e['scale']['setTo'](1.5*this['bg']['height']/_0x43218e['height']);
if(0x0<_0x537c94){
var _0x211597=this['targets'][_0x537c94-0x1];
_0x43218e['x']=_0x211597['x']+_0x211597['width']*_0x211597['scale']['x']+0x19;

}this['targets']['push'](_0x43218e);
_0x211597=ig['game']['spawnEntity'](EntityManualDrawEntity,_0x43218e['x']+_0x43218e['width']/0x2*_0x43218e['scale']['x'],_0x43218e['y']+0.5*_0x43218e['height']*_0x43218e['scale']['y']+0x2d,{
'fillColor':'#fff801'
});
_0x211597['anchor']['setTo'](0.5);
_0x211597['setShape']=function(_0x20be37,_0x3e84fd){
this['width']=_0x20be37;
this['height']=_0x3e84fd;
this['size']['x']=this['width'];
this['size']['y']=this['height'];

}['bind'](_0x211597);
_0x211597['setShape'](0x28,0x28);
_0x211597['drawShape']=function(){
var _0x234797=ig['game']['geom']['circle'](this['width']/0x2,this['height']/0x2,this['width']);
ig['game']['geomDebug']['circle'](_0x234797,this['fillColor'],ig['system']['context']['globalAlpha']);

}['bind'](_0x211597);
_0x211597['y']-=_0x211597['height']/0x2;
this['add'](_0x211597);
var _0x469cfb=ig['game']['addText'](0.1,0x1,'0',0x23,fonts['font4']);
_0x469cfb['anchor']['setTo'](0.5);
_0x469cfb['fill']='red';
_0x469cfb['isResponsive']=_0x211597['isResponsive'];
_0x211597['addChild'](_0x469cfb);
_0x43218e['showGot']=_0x469cfb;
_0x43218e['catched']=0x0;

}_0x537c94=this['targets'][0x0];
this['bg']['width']=_0x43218e['x']+_0x43218e['width']*_0x43218e['scale']['x']-_0x537c94['x']+0x2*_0x537c94['x'];

},'update':function(){
this['parent']();
for(var _0x424ba3=0x0;
_0x424ba3<this['targets']['length'];
_0x424ba3++){
var _0xcbcfeb=this['targets'][_0x424ba3],_0x4089f6=0.6*_0xcbcfeb['showGot']['groupParent']['width'];
_0xcbcfeb['showGot']['width']>_0x4089f6&&_0xcbcfeb['showGot']['scale']['setTo'](_0x4089f6/_0xcbcfeb['showGot']['width']);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.ask-tutor')['requires']('game.entities.addon.group','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityAskTutor=EntityGroup['extend']({
'init':function(_0x3b25c8,_0xcdf082,_0x22e4c4){
this['parent'](_0x3b25c8,_0xcdf082,_0x22e4c4);
this['create']();

},'add':function(_0x2b24b4){
this['parent'](_0x2b24b4);
_0x2b24b4['isResponsive']=this['isResponsive'];

},'create':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':'white'
});
this['bg']['anchor']['setTo'](0.5,0x0);
this['bg']['setShape']=function(_0x498fdf,_0x5530c5){
this['width']=_0x498fdf;
this['height']=_0x5530c5;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;
this['strokeSettings']={
'lineWidth':0x5,'fill':'#2c935b'
};

}['bind'](this['bg']);
this['bg']['drawShape']=function(){
var _0x3b2186=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x3b2186,this['fillColor'],0.8*ig['system']['context']['globalAlpha'],this['strokeSettings']);

}['bind'](this['bg']);
this['add'](this['bg']);
this['bg']['setShape'](0xfa,0xfa);
this['textDesc']=ig['game']['addText'](0x0,0xa,_STRINGS['Game']['starttutor'],0x19,fonts['font1']);
this['textDesc']['anchor']['setTo'](0.5,0x0);
this['textDesc']['fill']='black';
this['add'](this['textDesc']);
this['textDesc']['updateText']();
this['yesBtn']=ig['game']['spawnEntity'](EntityConfirmButton,0x0,this['textDesc']['y']+this['textDesc']['height']+0x14,{
'showText':_STRINGS['Game']['yes'],'fillColor':this['bg']['strokeSettings']['fill']
});
this['yesBtn']['onClick']['add'](function(){
curState()['gTutor']['startTutor']();
this['kill']();

},this);
this['yesBtn']['y']+=0.5*this['yesBtn']['size']['y'];
this['yesBtn']['x']-=0.5*this['yesBtn']['size']['x']+0xa;
this['add'](this['yesBtn']);
this['noBtn']=ig['game']['spawnEntity'](EntityConfirmButton,0x0,this['yesBtn']['y'],{
'showText':_STRINGS['Game']['no'],'fillColor':this['yesBtn']['fillColor']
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
'isClicked':!0x1,'onGoing':!0x1,'showText':'','fillColor':'black','init':function(_0x31e223,_0xf3ea19,_0x47f832){
this['parent'](_0x31e223,_0xf3ea19,_0x47f832);
this['anchor']['setTo'](0.5);
this['inputEnabled']=!0x0;
this['text']=ig['game']['addText'](0x0,0x0,this['showText'],0x19,fonts['font1'],{
'fill':'white'
});
this['text']['anchor']['setTo'](0.5);
this['text']['isResponsive']=this['isResponsive'];
this['addChild'](this['text']);
this['text']['updateText']();
this['setShape'](this['text']['width']+0x1e,this['text']['height']+0x14);

},'tweenClick':function(){
csound['sfxPlay']('click');
var _0xe3333e=0.9*this['scale']['x'],_0x10b940=0.9*this['scale']['y'];
new ig['TweenDef'](this['scale'])['to']({
'x':_0xe3333e,'y':_0x10b940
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

},'setShape':function(_0x1d24cc,_0x2ae5cc){
this['width']=_0x1d24cc;
this['height']=_0x2ae5cc;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;

},'drawShape':function(){
var _0x166b55=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x166b55,this['fillColor'],ig['system']['context']['globalAlpha']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.pop-effect')['requires']('game.entities.addon.group','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityPopEffect=EntityGroup['extend']({
'gift':null,'init':function(_0x3813a,_0x2c17e7,_0x4b64f1){
this['parent'](_0x3813a,_0x2c17e7,_0x4b64f1);
this['colors']=['#45ba9d','#e0240d','#b0cf02','#76912a','#e0240d'];

},'add':function(_0x335a57){
this['parent'](_0x335a57);
_0x335a57['isResponsive']=this['isResponsive'];

},'create':function(_0x114146){
var _0x4be56c=1.5*this['gift']['width'];
this['baseCircle']=ig['game']['spawnEntity'](EntityClickEffect,0x0,0x0,{
'width':_0x4be56c,'height':_0x4be56c
});
this['baseCircle']['setShape']();
this['add'](this['baseCircle']);
this['baseCircle']['activate'](_0x114146);
this['effects']=[];
for(var _0x2fc794=0x0,_0x4be56c=0x2d,_0x5d58c1=0x0;
0x8>_0x5d58c1;
_0x5d58c1++){
var _0x1bceef=1.6*(_0x114146/0x3e8),_0x1bceef=ig['game']['rnd']['realInRange'](_0x1bceef,_0x1bceef+0.2),_0x2fc794=ig['game']['rnd']['realInRange'](_0x2fc794,_0x4be56c),_0x500377=ig['game']['rnd']['pick'](this['colors']),_0x1bceef=ig['game']['spawnEntity'](EntityConfettiCircle,0x0,0x0,{
'toAngle':_0x2fc794,'curTimer':_0x1bceef,'isMoving':!0x0,'fillColor':_0x500377
});
_0x1bceef['anchor']['setTo'](0.5);
this['add'](_0x1bceef);
_0x2fc794=_0x4be56c;
_0x4be56c+=0x2d;
this['effects']['push'](_0x1bceef);

}
}
});
EntityConfettiCircle=EntityManualDrawEntity['extend']({
'isMoving':!0x1,'curTimer':0x0,'toAngle':0x0,'speed':0x6,'fillColor':'black','init':function(_0x28d334,_0x5267a5,_0x6c6956){
this['parent'](_0x28d334,_0x5267a5,_0x6c6956);
this['setShape'](0xa);

},'setShape':function(_0x13be81){
this['height']=this['width']=_0x13be81;
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'update':function(){
this['parent']();
if(this['isMoving']&&0x0<this['curTimer']){
this['curTimer']-=ig['system']['tick'];
var _0x4839ac=ig['game']['math']['degToRad'](this['toAngle']),_0x28b538=this['x']+Math['cos'](_0x4839ac)*this['speed'],_0x4839ac=this['y']+Math['sin'](_0x4839ac)*this['speed'];
this['x']=_0x28b538;
this['y']=_0x4839ac;
0x0>=this['curTimer']&&(this['isMoving']=!0x1,this['kill']());

}
},'drawShape':function(){
var _0x492cc7=ig['game']['geom']['circle'](this['width']/0x2,this['height']/0x2,this['width']);
ig['game']['geomDebug']['circle'](_0x492cc7,this['fillColor'],ig['system']['context']['globalAlpha']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.gameplay-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.basket','game.entities.objects.bubble','game.entities.objects.pause-screen','game.entities.objects.end-screen','game.entities.objects.tutorial-board','game.entities.objects.target-box','game.entities.objects.ask-tutor','game.entities.objects.pop-effect')['defines'](function(){
EntityGameplayCtrl=EntityPageController['extend']({
'targets':[],'init':function(_0x7a3dd1,_0x31127a,_0x43a9ae){
this['parent'](_0x7a3dd1,_0x31127a,_0x43a9ae);
ig['global']['wm']||this['create']();

},'create':function(){
ig['soundHandler']['bgmPlayer']['bgmPlaying']||(this['bgmVolume']=ig['soundHandler']['bgmPlayer']['_volume'],this['bgmVolume']<ig['game']['sessionData']['music']&&new ig['TweenDef'](this)['to']({
'bgmVolume':ig['game']['sessionData']['music']
},0x3e8)['onUpdate'](function(){
ig['soundHandler']['bgmPlayer']['volume'](this['bgmVolume']);

}['bind'](this))['start'](),ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']));
this['bubbles']=[];
this['minBubbleType']=0x1;
for(this['maxBubbleType']=0xc;
0x1>this['targets']['length'];
)0x0>this['targets']['indexOf'](0xa)&&this['targets']['push'](0xa);
this['gameOver']=this['gamePaused']=this['gameStart']=!0x1;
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
var _0x19ef55=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['game']['geomDebug']['rect'](_0x19ef55,this['fillColor'],this['alpha']);

}['bind'](this['bg']);
this['gBG']['add'](this['bg']);
this['groundImg']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/game/bg-ground');
this['groundImg']['anchor']['setTo'](0.5,0x1);
this['groundImg']['isResponsive']=!0x1;
this['gInGame']=ig['game']['addGroup']();
this['gUI']=ig['game']['addGroup']();
this['gBubbles']=ig['game']['addGroup']();
this['gInGame']['add'](this['gBubbles']);
this['basket']=ig['CallAsset']['addFrame'](ig['system']['width']/0x2,0x1*ig['system']['height'],'ingame/game/basket',{

},EntityBasket);
this['basket']['anchor']['setTo'](0.5,0x1);
this['gInGame']['add'](this['basket']);
this['headerBg']=ig['CallAsset']['addFrameImage'](0.1,0.1,'ingame/game/top-bar');
this['headerBg']['isResponsive']=!0x1;
this['gUI']['add'](this['headerBg']);
this['gHeader']=ig['game']['addGroup'](this['centerX'],0x0);
this['gHeader']['isResponsive']=!0x1;
this['gUI']['add'](this['gHeader']);
this['timerBg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0xb4,0x0,{
'fillColor':'#efefef'
});
this['timerBg']['setShape']=function(){
this['width']=0x96;
this['height']=0.8*curState()['headerBg']['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0x14;
this['tipRad']=0xa;

}['bind'](this['timerBg']);
this['timerBg']['drawShape']=function(){
var _0x24a339=ig['system']['context'],_0x20054d=ig['game']['geom']['halfCircleRect'](0x0,0x0,this['width'],this['height'],this['radius'],this['tipRad']);
ig['game']['geomDebug']['halfCircleRect'](_0x20054d,this['fillColor'],_0x24a339['globalAlpha']);

}['bind'](this['timerBg']);
this['timerBg']['setShape']();
this['timerBg']['y']-=this['timerBg']['height']/0x2;
this['timerBg']['isResponsive']=!0x1;
this['gHeader']['add'](this['timerBg']);
this['timerIcon']=ig['CallAsset']['addFrameImage'](0x1e,0.5*this['timerBg']['height'],'ingame/game/timer');
this['timerIcon']['anchor']['setTo'](0x0,0.5);
this['timerIcon']['isResponsive']=!0x1;
this['timerBg']['addChild'](this['timerIcon']);
this['showTimer']=ig['game']['addText'](this['timerIcon']['x']+this['timerIcon']['size']['x']+0xa,this['timerIcon']['y']+0x3,this['timeLimit']-this['curTime']+'',this['timerIcon']['height'],fonts['font3'],{
'fill':'black'
});
this['showTimer']['anchor']['setTo'](0x0,0.5);
this['showTimer']['isResponsive']=!0x1;
this['timerBg']['addChild'](this['showTimer']);
this['scoreBg']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['timerBg']['x']+this['timerBg']['size']['x']+-0x5,this['timerBg']['y'],{
'fillColor':this['timerBg']['fillColor']
});
this['scoreBg']['setShape']=function(){
this['width']=0xaa;
this['height']=0.8*curState()['headerBg']['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0x14;
this['tipRad']=0xa;

}['bind'](this['scoreBg']);
this['scoreBg']['drawShape']=function(){
var _0x3d8bbd=ig['system']['context'],_0x27a567=ig['game']['geom']['halfCircleRect'](0x0,0x0,this['width'],this['height'],this['radius'],this['tipRad']);
ig['game']['geomDebug']['halfCircleRect'](_0x27a567,this['fillColor'],_0x3d8bbd['globalAlpha']);

}['bind'](this['scoreBg']);
this['scoreBg']['setShape']();
this['scoreBg']['isResponsive']=!0x1;
this['gHeader']['add'](this['scoreBg']);
this['scoreIcon']=ig['CallAsset']['addFrameImage'](0x16,this['scoreBg']['height']/0x2,'ingame/game/star');
this['scoreIcon']['anchor']['setTo'](0x0,0.5);
this['scoreIcon']['isResponsive']=!0x1;
this['scoreBg']['addChild'](this['scoreIcon']);
this['showScore']=ig['game']['addText'](this['scoreIcon']['x']+this['scoreIcon']['size']['x']+0xa,this['showTimer']['y'],this['score']+'',this['showTimer']['fontSize'],fonts['font3']);
this['showScore']['fill']=this['showTimer']['fill'];
this['showScore']['anchor']['setTo'](0x0,0.5);
this['showScore']['isResponsive']=!0x1;
this['showScore']['isScaled']=!0x1;
this['scoreBg']['addChild'](this['showScore']);
this['targetBox']=ig['game']['addGroup'](this['scoreBg']['x']+this['scoreBg']['size']['x']+-0x5,this['timerBg']['y'],{
'isResponsive':!0x1
},EntityTargetBox);
this['pauseBtn']=ig['CallAsset']['addFrame'](0x0,this['headerBg']['height']/0x2,'ingame/ui/btn-paused',{

},EntityClickBtn);
this['pauseBtn']['isResponsive']=!0x1;
this['pauseBtn']['inputEnabled']=!0x1;
this['pauseBtn']['onStartClick']['add'](function(){
this['gamePaused']=this['curtainBg']['visible']=!0x0;

},this);
this['gUI']['add'](this['pauseBtn']);
this['gCont']['add'](this['gInGame']);
this['gCont']['add'](this['gUI']);
this['createGreyBg']();
this['textBegin']=ig['game']['addText'](this['centerX'],this['centerY'],_STRINGS['Game']['begin'],0x37,fonts['font1'],{
'fill':'#ffc200'
});
this['textBegin']['anchor']['setTo'](0.5);
this['textBegin']['isResponsive']=this['isResponsive'];
this['gFront']['add'](this['textBegin']);
this['rmText']=!0x1;
this['timeNow']=Date['now']();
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

},'startGame':function(){
this['gameStart']=!0x0;
this['pauseBtn']['inputEnabled']=!0x0;
this['basket']['inputEnabled']=!0x0;

},'generateBubble':function(){
var _0x3d2766=ig['system']['tick'];
this['curBubbleCD']<this['createBubbleTime']&&(this['curBubbleCD']+=_0x3d2766,this['curBubbleCD']>=this['createBubbleTime']&&(0x3<=this['bubbles']['length']?this['curBubbleCD']-=0x2*_0x3d2766:(this['createBubble'](),this['curBubbleCD']=0x0,_0x3d2766=0x1,0xa<=this['countBubble']&&(_0x3d2766=0.5),this['createBubbleTime']=ig['game']['rnd']['realInRange'](_0x3d2766,1.5))));

},'createBubble':function(){
this['countBubble']++;
var _0x50757e=ig['game']['rnd']['integerInRange'](0x0,0x2);
if(0x1<this['countBubble'])for(;
_0x50757e==this['lastArea'];
)_0x50757e=ig['game']['rnd']['integerInRange'](0x0,0x2);
for(var _0x4ebc60=ig['game']['rnd']['realInRange'](0x0,0x64),_0x1bd102=0x32,_0x373692=0x0,_0x4529cd=0x0;
_0x4529cd<this['bubbles']['length'];
_0x4529cd++)this['bubbles'][_0x4529cd]['isPositive']||_0x373692++;
_0x373692*=Math['abs'](ig['GameData']['wrongScore']);
if(0x5>=this['countBubble']||this['score']<=_0x373692)_0x1bd102=0x64;
if(_0x4ebc60<=_0x1bd102)_0x4ebc60=ig['game']['rnd']['pick'](this['targets']);
else for(_0x4ebc60=null;
null==_0x4ebc60;
)_0x1bd102=ig['game']['rnd']['integerInRange'](this['minBubbleType'],this['maxBubbleType']),0x0>this['targets']['indexOf'](_0x1bd102)&&(_0x4ebc60=_0x1bd102);
_0x4ebc60=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/game/gifts/'+_0x4ebc60,{
'idx':_0x4ebc60,'isPositive':0xa===_0x4ebc60?!0x0:!0x1
},EntityBubble);
_0x4ebc60['anchor']['setTo'](0.5);
this['gBubbles']['add'](_0x4ebc60);
this['lastArea']=_0x50757e;
var _0x50757e=ig['system']['width'],_0x1bd102=0x0,_0x373692=ig['system']['width'],_0x3bfab4,_0x3ecab3;
ig['system']['width']>ig['system']['height']&&(_0x50757e=0.7*ig['system']['width'],_0x1bd102=0.15*ig['system']['width'],_0x373692=0.85*ig['system']['width']);
switch(this['lastArea']){
case 0x0:_0x3bfab4=_0x1bd102+0.6*_0x4ebc60['size']['x'];
_0x3ecab3=_0x1bd102+_0x50757e/0x3-0.5*_0x4ebc60['size']['x'];
break;
case 0x1:_0x3bfab4=_0x1bd102+_0x50757e/0x3+0.5*_0x4ebc60['size']['x'];
_0x3ecab3=_0x1bd102+0x2*_0x50757e/0x3-0.5*_0x4ebc60['size']['x'];
break;
case 0x2:_0x3bfab4=_0x1bd102+_0x50757e*(0x2/0x3)+0.5*_0x4ebc60['size']['x'],_0x3ecab3=_0x373692-0.6*_0x4ebc60['size']['x'];

}_0x4ebc60['x']=ig['game']['rnd']['realInRange'](_0x3bfab4,_0x3ecab3);
_0x4ebc60['y']=-_0x4ebc60['size']['y']*_0x4ebc60['anchor']['y'];
_0x4ebc60['setScale'](0.25,0.25);
this['bubbles']['push'](_0x4ebc60);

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
for(var _0x5b2852=0x0;
_0x5b2852<this['bubbles']['length'];
_0x5b2852++){
var _0x8ebc71=this['bubbles'][_0x5b2852],_0x3e3199=ig['game']['addGroup'](_0x8ebc71['x'],_0x8ebc71['y'],{
'isResponsive':!0x1,'gift':_0x8ebc71
},EntityPopEffect);
_0x3e3199['create'](0x64);
_0x8ebc71['groupParent']['add'](_0x3e3199);
new ig['TweenDef'](_0x8ebc71['scale'])['to']({
'x':0x0,'y':0x0
},0x64)['onComplete'](function(){
this['ghostMode']();

}['bind'](_0x8ebc71))['start']();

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

},'update':function(){
this['parent']();
var _0x43f1fa=0x1;
ig['system']['width']>this['headerBg']['width']&&(_0x43f1fa=ig['system']['width']/this['headerBg']['width']);
this['headerBg']['scale']['x']=_0x43f1fa;
this['pauseBtn']['x']=ig['system']['width']-0.5*this['pauseBtn']['size']['x']-0xa;
var _0x43f1fa=this['targetBox']['x']+this['targetBox']['bg']['width'],_0x40784d=ig['system']['width']-(this['headerBg']['height']-this['timerBg']['height']),_0x40784d=_0x43f1fa>_0x40784d?_0x40784d/_0x43f1fa:0x1;
this['gHeader']['x']=ig['system']['width']/0x2-0.5*_0x43f1fa*_0x40784d;
this['gHeader']['y']=this['headerBg']['height']/0x2;
this['gHeader']['scale']['setTo'](_0x40784d);
this['groundImg']['x']=ig['system']['width']/0x2;
this['groundImg']['y']=ig['system']['height'];
_0x43f1fa=0x1;
this['groundImg']['width']<ig['system']['width']&&(_0x43f1fa=ig['system']['width']/this['groundImg']['width']);
this['groundImg']['scale']['x']=_0x43f1fa;
_0x43f1fa=0.4*this['scoreBg']['width'];
this['showScore']['width']>_0x43f1fa?(this['showScore']['isScaled']=!0x0,this['showScore']['scale']['setTo'](_0x43f1fa/this['showScore']['width'])):this['showScore']['width']<=_0x43f1fa&&0x1!=this['showScore']['scale']['x']&&this['showScore']['scale']['setTo'](0x1);
0x3e8<Date['now']()-this['timeNow']&&!this['rmText']&&(this['rmText']=!0x0,_0x43f1fa=new ig['TweenDef'](this['textBegin'])['to']({
'y':this['textBegin']['y']-0x14,'alpha':0x0
},0x12c)['onComplete'](function(){
this['kill']();

}['bind'](this['textBegin'])),_0x43f1fa=new ig['TweenDef'](this['textBegin']['scale'])['to']({
'x':0x1,'y':0x1
},0xc8)['onComplete'](function(){

}['bind'](this['textBegin']))['chain'](_0x43f1fa),new ig['TweenDef'](this['textBegin']['scale'])['to']({
'x':1.2,'y':1.2
},0xc8)['delay'](0x0)['chain'](_0x43f1fa)['onStart'](function(){
this['visible']=!0x0;

}['bind'](this['textBegin']))['start'](),curState()['startGame']());
this['gameStart']&&!this['gamePaused']&&!this['gameOver']&&(this['generateBubble'](),this['curTime']<this['timeLimit']&&(this['curTime']+=ig['system']['tick'],_0x43f1fa=Math['floor'](this['timeLimit']-this['curTime'])+0x1,this['curTime']>=this['timeLimit']&&(this['curTime']=this['timeLimit'],_0x43f1fa=0x0,this['gameEnd']()),this['showTimer']['setText'](_0x43f1fa)));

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
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.addon.state-addon','plugins.tweener','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.mainmenu','game.levels.gameplay')['defines'](function(){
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
'name':'MJS-CatchTheTiger','version':'1.0.2','frameworkVersion':'1.0.14','sessionData':{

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
'sound':0.8,'music':0.7,'soundOn':!![],'musicOn':!![],'bestScore':0x0,'firstTime':!![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x356589=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x356589,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x356589);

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

}catch(_0x253a2d){
console['log'](_0x253a2d);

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

}catch(_0x1d581a){
console['log'](_0x1d581a);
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

},'showOverlay':function(_0x5d4280){
for(i=0x0;
i<_0x5d4280['length'];
i++){
if($('#'+_0x5d4280[i]))$('#'+_0x5d4280[i])['show']();
if(document['getElementById'](_0x5d4280[i]))document['getElementById'](_0x5d4280[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x56db6d){
for(i=0x0;
i<_0x56db6d['length'];
i++){
if($('#'+_0x56db6d[i]))$('#'+_0x56db6d[i])['hide']();
if(document['getElementById'](_0x56db6d[i]))document['getElementById'](_0x56db6d[i])['style']['visibility']='hidden';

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
for(var _0x351df0=0x0;
_0x351df0<this['entities']['length'];
_0x351df0++){
if(this['entities'][_0x351df0]['ignorePause']){
this['entities'][_0x351df0]['update']();

}
}
},'checkWhilePaused':function(){
var _0x5b0e06={

};
for(var _0x23f5e0=0x0;
_0x23f5e0<this['entities']['length'];
_0x23f5e0++){
var _0x223950=this['entities'][_0x23f5e0];
if(_0x223950['ignorePause']){
if(_0x223950['type']==ig['Entity']['TYPE']['NONE']&&_0x223950['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x223950['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x23a45b={

},_0x312ba8=Math['floor'](_0x223950['pos']['x']/this['cellSize']),_0x18894b=Math['floor'](_0x223950['pos']['y']/this['cellSize']),_0x1dda20=Math['floor']((_0x223950['pos']['x']+_0x223950['size']['x'])/this['cellSize'])+0x1,_0x46667a=Math['floor']((_0x223950['pos']['y']+_0x223950['size']['y'])/this['cellSize'])+0x1;
for(var _0x28267c=_0x312ba8;
_0x28267c<_0x1dda20;
_0x28267c++){
for(var _0x26c2ec=_0x18894b;
_0x26c2ec<_0x46667a;
_0x26c2ec++){
if(!_0x5b0e06[_0x28267c]){
_0x5b0e06[_0x28267c]={

};
_0x5b0e06[_0x28267c][_0x26c2ec]=[_0x223950];

}else if(!_0x5b0e06[_0x28267c][_0x26c2ec]){
_0x5b0e06[_0x28267c][_0x26c2ec]=[_0x223950];

}else{
var _0x2c8590=_0x5b0e06[_0x28267c][_0x26c2ec];
for(var _0x33b6c9=0x0;
_0x33b6c9<_0x2c8590['length'];
_0x33b6c9++){
if(_0x223950['touches'](_0x2c8590[_0x33b6c9])&&!_0x23a45b[_0x2c8590[_0x33b6c9]['id']]){
_0x23a45b[_0x2c8590[_0x33b6c9]['id']]=!![];
ig['Entity']['checkPair'](_0x223950,_0x2c8590[_0x33b6c9]);

}
}_0x2c8590['push'](_0x223950);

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

},'clearCanvas':function(_0x3f9a66,_0x579b4c,_0x3f255a){
var _0x5c1778=_0x3f9a66['canvas'];
_0x3f9a66['clearRect'](0x0,0x0,_0x579b4c,_0x3f255a);
_0x5c1778['style']['display']='none';
_0x5c1778['offsetHeight'];
_0x5c1778['style']['display']='inherit';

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
},'debugCL':function(_0x4af94a){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x4af94a);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x4af94a);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x4af94a);

}this['debugLine']++;

}console['log'](_0x4af94a);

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
var _0x1b722c=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x1b722c,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x1b722c,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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
