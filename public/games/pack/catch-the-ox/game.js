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
}],'endtutor':'BEGIN','begin':'Catch\x20the\x20Ox!'
}
},fontReady=!0x1,fonts={
'font1':'chowfun_','font2':'chowfun_','font3':'asap','font4':'gothambold'
},_t=function(_0x301fb9){
for(var _0x22bdd8=_0x301fb9,_0xeb48ff=0x1;
_0xeb48ff<arguments['length'];
_0xeb48ff++)for(var _0x51bda8=!0x1;
!_0x51bda8;
){
var _0x166465=_0x22bdd8['replace']('%'+_0xeb48ff,arguments[_0xeb48ff]);
_0x166465!=_0x22bdd8?_0x22bdd8=_0x166465:_0x51bda8=!0x0;

}return _0x22bdd8;

},curState=function(){
return ig['game']['controller'];

},csound={
'sfxPlay':function(_0x1db3e5){
try{
return ig['soundHandler']['sfxPlayer']['play'](_0x1db3e5);

}catch(_0x963742){

}
},'sfxStop':function(_0x417443){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x417443]['stop']();

},'sfxIsPlaying':function(_0x50f4f9){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x50f4f9]['playing']();

},'sfxVol':function(_0x33fadf,_0x55508d){
ig['soundHandler']['sfxPlayer']['soundList'][_0x33fadf]['volume'](_0x55508d);

}
},stringToFunction=function(_0x58a101){
_0x58a101=_0x58a101['split']('.');
for(var _0x298d07=window||this,_0x52279f=0x0,_0x155140=_0x58a101['length'];
_0x52279f<_0x155140;
_0x52279f++)_0x298d07=_0x298d07[_0x58a101[_0x52279f]];
if('function'!==typeof _0x298d07)throw Error('function\x20not\x20found');
return _0x298d07;

},jsonCache={

},imgCache={

},imageCache={

},passSplash=!0x1,LZString=function(){
function _0x4ff1ed(_0x390ba6,_0x54fef4){
if(!_0x2910c8[_0x390ba6]){
_0x2910c8[_0x390ba6]={

};
for(var _0x1669cc=0x0;
_0x1669cc<_0x390ba6['length'];
_0x1669cc++)_0x2910c8[_0x390ba6][_0x390ba6['charAt'](_0x1669cc)]=_0x1669cc;

}return _0x2910c8[_0x390ba6][_0x54fef4];

}var _0x31a93b=String['fromCharCode'],_0x2910c8={

},_0x52c20f={
'compressToBase64':function(_0x53858e){
if(null==_0x53858e)return'';
_0x53858e=_0x52c20f['_compress'](_0x53858e,0x6,function(_0x1f3284){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='['charAt'](_0x1f3284);

});
switch(_0x53858e['length']%0x4){
default:case 0x0:return _0x53858e;
case 0x1:return _0x53858e+'===';
case 0x2:return _0x53858e+'==';
case 0x3:return _0x53858e+'=';

}
},'decompressFromBase64':function(_0x2459fb){
return null==_0x2459fb?'':''==_0x2459fb?null:_0x52c20f['_decompress'](_0x2459fb['length'],0x20,function(_0x308c7f){
return _0x4ff1ed('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=',_0x2459fb['charAt'](_0x308c7f));

});

},'compressToUTF16':function(_0x4e9dba){
return null==_0x4e9dba?'':_0x52c20f['_compress'](_0x4e9dba,0xf,function(_0x511fa5){
return _0x31a93b(_0x511fa5+0x20);

})+'\x20';

},'decompressFromUTF16':function(_0x823bc){
return null==_0x823bc?'':''==_0x823bc?null:_0x52c20f['_decompress'](_0x823bc['length'],0x4000,function(_0x512888){
return _0x823bc['charCodeAt'](_0x512888)-0x20;

});

},'compressToUint8Array':function(_0xe5d636){
_0xe5d636=_0x52c20f['compress'](_0xe5d636);
for(var _0x3e594f=new Uint8Array(0x2*_0xe5d636['length']),_0xd163da=0x0,_0x260043=_0xe5d636['length'];
_0x260043>_0xd163da;
_0xd163da++){
var _0x4a31d4=_0xe5d636['charCodeAt'](_0xd163da);
_0x3e594f[0x2*_0xd163da]=_0x4a31d4>>>0x8;
_0x3e594f[0x2*_0xd163da+0x1]=_0x4a31d4%0x100;

}return _0x3e594f;

},'decompressFromUint8Array':function(_0x1f0ace){
if(null===_0x1f0ace||void 0x0===_0x1f0ace)return _0x52c20f['decompress'](_0x1f0ace);
for(var _0x1857c6=Array(_0x1f0ace['length']/0x2),_0xcba9ad=0x0,_0x4dd6ff=_0x1857c6['length'];
_0x4dd6ff>_0xcba9ad;
_0xcba9ad++)_0x1857c6[_0xcba9ad]=0x100*_0x1f0ace[0x2*_0xcba9ad]+_0x1f0ace[0x2*_0xcba9ad+0x1];
var _0x4c805f=[];
return _0x1857c6['forEach'](function(_0x240097){
_0x4c805f['push'](_0x31a93b(_0x240097));

}),_0x52c20f['decompress'](_0x4c805f['join'](''));

},'compressToEncodedURIComponent':function(_0x18ceb9){
return null==_0x18ceb9?'':_0x52c20f['_compress'](_0x18ceb9,0x6,function(_0x14360d){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$'['charAt'](_0x14360d);

});

},'decompressFromEncodedURIComponent':function(_0x4a7416){
return null==_0x4a7416?'':''==_0x4a7416?null:(_0x4a7416=_0x4a7416['replace'](/ /g,'+'),_0x52c20f['_decompress'](_0x4a7416['length'],0x20,function(_0xfa875c){
return _0x4ff1ed('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$',_0x4a7416['charAt'](_0xfa875c));

}));

},'compress':function(_0x5d0d6c){
return _0x52c20f['_compress'](_0x5d0d6c,0x10,function(_0x5d725c){
return _0x31a93b(_0x5d725c);

});

},'_compress':function(_0x288ae0,_0x58d3c7,_0x212e2a){
if(null==_0x288ae0)return'';
var _0x4316ae,_0xf58b7a,_0x465fc2,_0x5adc16={

},_0x23e526={

},_0x367513='',_0x15c17b='',_0x4254bf='',_0x56bf59=0x2,_0x4958c3=0x3,_0x4217b9=0x2,_0x4aee56=[],_0x197fdb=0x0,_0x52ac85=0x0;
for(_0x465fc2=0x0;
_0x465fc2<_0x288ae0['length'];
_0x465fc2+=0x1)if(_0x367513=_0x288ae0['charAt'](_0x465fc2),Object['prototype']['hasOwnProperty']['call'](_0x5adc16,_0x367513)||(_0x5adc16[_0x367513]=_0x4958c3++,_0x23e526[_0x367513]=!0x0),_0x15c17b=_0x4254bf+_0x367513,Object['prototype']['hasOwnProperty']['call'](_0x5adc16,_0x15c17b))_0x4254bf=_0x15c17b;
else{
if(Object['prototype']['hasOwnProperty']['call'](_0x23e526,_0x4254bf)){
if(0x100>_0x4254bf['charCodeAt'](0x0)){
for(_0x4316ae=0x0;
_0x4217b9>_0x4316ae;
_0x4316ae++)_0x197fdb<<=0x1,_0x52ac85==_0x58d3c7-0x1?(_0x52ac85=0x0,_0x4aee56['push'](_0x212e2a(_0x197fdb)),_0x197fdb=0x0):_0x52ac85++;
_0xf58b7a=_0x4254bf['charCodeAt'](0x0);
for(_0x4316ae=0x0;
0x8>_0x4316ae;
_0x4316ae++)_0x197fdb=_0x197fdb<<0x1|0x1&_0xf58b7a,_0x52ac85==_0x58d3c7-0x1?(_0x52ac85=0x0,_0x4aee56['push'](_0x212e2a(_0x197fdb)),_0x197fdb=0x0):_0x52ac85++,_0xf58b7a>>=0x1;

}else{
_0xf58b7a=0x1;
for(_0x4316ae=0x0;
_0x4217b9>_0x4316ae;
_0x4316ae++)_0x197fdb=_0x197fdb<<0x1|_0xf58b7a,_0x52ac85==_0x58d3c7-0x1?(_0x52ac85=0x0,_0x4aee56['push'](_0x212e2a(_0x197fdb)),_0x197fdb=0x0):_0x52ac85++,_0xf58b7a=0x0;
_0xf58b7a=_0x4254bf['charCodeAt'](0x0);
for(_0x4316ae=0x0;
0x10>_0x4316ae;
_0x4316ae++)_0x197fdb=_0x197fdb<<0x1|0x1&_0xf58b7a,_0x52ac85==_0x58d3c7-0x1?(_0x52ac85=0x0,_0x4aee56['push'](_0x212e2a(_0x197fdb)),_0x197fdb=0x0):_0x52ac85++,_0xf58b7a>>=0x1;

}_0x56bf59--;
0x0==_0x56bf59&&(_0x56bf59=Math['pow'](0x2,_0x4217b9),_0x4217b9++);
delete _0x23e526[_0x4254bf];

}else{
_0xf58b7a=_0x5adc16[_0x4254bf];
for(_0x4316ae=0x0;
_0x4217b9>_0x4316ae;
_0x4316ae++)_0x197fdb=_0x197fdb<<0x1|0x1&_0xf58b7a,_0x52ac85==_0x58d3c7-0x1?(_0x52ac85=0x0,_0x4aee56['push'](_0x212e2a(_0x197fdb)),_0x197fdb=0x0):_0x52ac85++,_0xf58b7a>>=0x1;

}_0x56bf59--;
0x0==_0x56bf59&&(_0x56bf59=Math['pow'](0x2,_0x4217b9),_0x4217b9++);
_0x5adc16[_0x15c17b]=_0x4958c3++;
_0x4254bf=String(_0x367513);

}if(''!==_0x4254bf){
if(Object['prototype']['hasOwnProperty']['call'](_0x23e526,_0x4254bf)){
if(0x100>_0x4254bf['charCodeAt'](0x0)){
for(_0x4316ae=0x0;
_0x4217b9>_0x4316ae;
_0x4316ae++)_0x197fdb<<=0x1,_0x52ac85==_0x58d3c7-0x1?(_0x52ac85=0x0,_0x4aee56['push'](_0x212e2a(_0x197fdb)),_0x197fdb=0x0):_0x52ac85++;
_0xf58b7a=_0x4254bf['charCodeAt'](0x0);
for(_0x4316ae=0x0;
0x8>_0x4316ae;
_0x4316ae++)_0x197fdb=_0x197fdb<<0x1|0x1&_0xf58b7a,_0x52ac85==_0x58d3c7-0x1?(_0x52ac85=0x0,_0x4aee56['push'](_0x212e2a(_0x197fdb)),_0x197fdb=0x0):_0x52ac85++,_0xf58b7a>>=0x1;

}else{
_0xf58b7a=0x1;
for(_0x4316ae=0x0;
_0x4217b9>_0x4316ae;
_0x4316ae++)_0x197fdb=_0x197fdb<<0x1|_0xf58b7a,_0x52ac85==_0x58d3c7-0x1?(_0x52ac85=0x0,_0x4aee56['push'](_0x212e2a(_0x197fdb)),_0x197fdb=0x0):_0x52ac85++,_0xf58b7a=0x0;
_0xf58b7a=_0x4254bf['charCodeAt'](0x0);
for(_0x4316ae=0x0;
0x10>_0x4316ae;
_0x4316ae++)_0x197fdb=_0x197fdb<<0x1|0x1&_0xf58b7a,_0x52ac85==_0x58d3c7-0x1?(_0x52ac85=0x0,_0x4aee56['push'](_0x212e2a(_0x197fdb)),_0x197fdb=0x0):_0x52ac85++,_0xf58b7a>>=0x1;

}_0x56bf59--;
0x0==_0x56bf59&&(_0x56bf59=Math['pow'](0x2,_0x4217b9),_0x4217b9++);
delete _0x23e526[_0x4254bf];

}else{
_0xf58b7a=_0x5adc16[_0x4254bf];
for(_0x4316ae=0x0;
_0x4217b9>_0x4316ae;
_0x4316ae++)_0x197fdb=_0x197fdb<<0x1|0x1&_0xf58b7a,_0x52ac85==_0x58d3c7-0x1?(_0x52ac85=0x0,_0x4aee56['push'](_0x212e2a(_0x197fdb)),_0x197fdb=0x0):_0x52ac85++,_0xf58b7a>>=0x1;

}_0x56bf59--;
0x0==_0x56bf59&&(Math['pow'](0x2,_0x4217b9),_0x4217b9++);

}_0xf58b7a=0x2;
for(_0x4316ae=0x0;
_0x4217b9>_0x4316ae;
_0x4316ae++)_0x197fdb=_0x197fdb<<0x1|0x1&_0xf58b7a,_0x52ac85==_0x58d3c7-0x1?(_0x52ac85=0x0,_0x4aee56['push'](_0x212e2a(_0x197fdb)),_0x197fdb=0x0):_0x52ac85++,_0xf58b7a>>=0x1;
for(;
){
if(_0x197fdb<<=0x1,_0x52ac85==_0x58d3c7-0x1){
_0x4aee56['push'](_0x212e2a(_0x197fdb));
break;

}_0x52ac85++;

}return _0x4aee56['join']('');

},'decompress':function(_0x3b7457){
return null==_0x3b7457?'':''==_0x3b7457?null:_0x52c20f['_decompress'](_0x3b7457['length'],0x8000,function(_0x23fc60){
return _0x3b7457['charCodeAt'](_0x23fc60);

});

},'_decompress':function(_0x182ed5,_0x50d768,_0x3694bb){
var _0x38e0d8,_0x19071f,_0xceb709,_0x1efa0d,_0x3da006,_0x4f3bf3,_0x1ce769=[],_0x4e2817=0x4,_0x35c3c4=0x4,_0x1c7703=0x3;
_0x19071f='';
var _0x1f9685=[],_0x2f7240=_0x3694bb(0x0),_0x321022=_0x50d768,_0x478ca9=0x1;
for(_0x38e0d8=0x0;
0x3>_0x38e0d8;
_0x38e0d8+=0x1)_0x1ce769[_0x38e0d8]=_0x38e0d8;
_0x19071f=0x0;
_0x1efa0d=Math['pow'](0x2,0x2);
for(_0x3da006=0x1;
_0x3da006!=_0x1efa0d;
)_0xceb709=_0x2f7240&_0x321022,_0x321022>>=0x1,0x0==_0x321022&&(_0x321022=_0x50d768,_0x2f7240=_0x3694bb(_0x478ca9++)),_0x19071f|=(0x0<_0xceb709?0x1:0x0)*_0x3da006,_0x3da006<<=0x1;
switch(_0x19071f){
case 0x0:_0x19071f=0x0;
_0x1efa0d=Math['pow'](0x2,0x8);
for(_0x3da006=0x1;
_0x3da006!=_0x1efa0d;
)_0xceb709=_0x2f7240&_0x321022,_0x321022>>=0x1,0x0==_0x321022&&(_0x321022=_0x50d768,_0x2f7240=_0x3694bb(_0x478ca9++)),_0x19071f|=(0x0<_0xceb709?0x1:0x0)*_0x3da006,_0x3da006<<=0x1;
_0x4f3bf3=_0x31a93b(_0x19071f);
break;
case 0x1:_0x19071f=0x0;
_0x1efa0d=Math['pow'](0x2,0x10);
for(_0x3da006=0x1;
_0x3da006!=_0x1efa0d;
)_0xceb709=_0x2f7240&_0x321022,_0x321022>>=0x1,0x0==_0x321022&&(_0x321022=_0x50d768,_0x2f7240=_0x3694bb(_0x478ca9++)),_0x19071f|=(0x0<_0xceb709?0x1:0x0)*_0x3da006,_0x3da006<<=0x1;
_0x4f3bf3=_0x31a93b(_0x19071f);
break;
case 0x2:return'';

}_0x38e0d8=_0x1ce769[0x3]=_0x4f3bf3;
for(_0x1f9685['push'](_0x4f3bf3);
){
if(_0x478ca9>_0x182ed5)return'';
_0x19071f=0x0;
_0x1efa0d=Math['pow'](0x2,_0x1c7703);
for(_0x3da006=0x1;
_0x3da006!=_0x1efa0d;
)_0xceb709=_0x2f7240&_0x321022,_0x321022>>=0x1,0x0==_0x321022&&(_0x321022=_0x50d768,_0x2f7240=_0x3694bb(_0x478ca9++)),_0x19071f|=(0x0<_0xceb709?0x1:0x0)*_0x3da006,_0x3da006<<=0x1;
switch(_0x4f3bf3=_0x19071f){
case 0x0:_0x19071f=0x0;
_0x1efa0d=Math['pow'](0x2,0x8);
for(_0x3da006=0x1;
_0x3da006!=_0x1efa0d;
)_0xceb709=_0x2f7240&_0x321022,_0x321022>>=0x1,0x0==_0x321022&&(_0x321022=_0x50d768,_0x2f7240=_0x3694bb(_0x478ca9++)),_0x19071f|=(0x0<_0xceb709?0x1:0x0)*_0x3da006,_0x3da006<<=0x1;
_0x1ce769[_0x35c3c4++]=_0x31a93b(_0x19071f);
_0x4f3bf3=_0x35c3c4-0x1;
_0x4e2817--;
break;
case 0x1:_0x19071f=0x0;
_0x1efa0d=Math['pow'](0x2,0x10);
for(_0x3da006=0x1;
_0x3da006!=_0x1efa0d;
)_0xceb709=_0x2f7240&_0x321022,_0x321022>>=0x1,0x0==_0x321022&&(_0x321022=_0x50d768,_0x2f7240=_0x3694bb(_0x478ca9++)),_0x19071f|=(0x0<_0xceb709?0x1:0x0)*_0x3da006,_0x3da006<<=0x1;
_0x1ce769[_0x35c3c4++]=_0x31a93b(_0x19071f);
_0x4f3bf3=_0x35c3c4-0x1;
_0x4e2817--;
break;
case 0x2:return _0x1f9685['join']('');

}if(0x0==_0x4e2817&&(_0x4e2817=Math['pow'](0x2,_0x1c7703),_0x1c7703++),_0x1ce769[_0x4f3bf3])_0x19071f=_0x1ce769[_0x4f3bf3];
else{
if(_0x4f3bf3!==_0x35c3c4)return null;
_0x19071f=_0x38e0d8+_0x38e0d8['charAt'](0x0);

}_0x1f9685['push'](_0x19071f);
_0x1ce769[_0x35c3c4++]=_0x38e0d8+_0x19071f['charAt'](0x0);
_0x4e2817--;
_0x38e0d8=_0x19071f;
0x0==_0x4e2817&&(_0x4e2817=Math['pow'](0x2,_0x1c7703),_0x1c7703++);

}
}
};
return _0x52c20f;

}();
'function'==typeof define&&define['amd']?define(function(){
return LZString;

}):'undefined'!=typeof module&&null!=module&&(module['exports']=LZString);
var FontDetect=function(){
function _0x1ab74c(){
if(!_0x5986ea){
_0x5986ea=!0x0;
var _0x447418=document['body'],_0x336e4b=document['body']['firstChild'],_0x5cbc65=document['createElement']('div');
_0x5cbc65['id']='fontdetectHelper';
_0x5d5449=document['createElement']('span');
_0x5d5449['innerText']='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
_0x5cbc65['appendChild'](_0x5d5449);
_0x447418['insertBefore'](_0x5cbc65,_0x336e4b);
_0x5cbc65['style']['position']='absolute';
_0x5cbc65['style']['visibility']='hidden';
_0x5cbc65['style']['top']='-200px';
_0x5cbc65['style']['left']='-100000px';
_0x5cbc65['style']['width']='100000px';
_0x5cbc65['style']['height']='200px';
_0x5cbc65['style']['fontSize']='100px';

}
}var _0x5986ea=!0x1,_0x27e278=['serif','sans-serif','monospace','cursive','fantasy'],_0x5d5449=null;
return{
'onFontLoaded':function(_0x1bf82b,_0x3612e3,_0x5b7a31,_0x3595fc){
if(_0x1bf82b){
var _0x20f81d=_0x3595fc&&_0x3595fc['msInterval']?_0x3595fc['msInterval']:0x64,_0x24071a=_0x3595fc&&_0x3595fc['msTimeout']?_0x3595fc['msTimeout']:0x7d0;
if(_0x3612e3||_0x5b7a31){
if(_0x5986ea||_0x1ab74c(),this['isFontLoaded'](_0x1bf82b))return void(_0x3612e3&&_0x3612e3(_0x1bf82b));
var _0x2bb2e4=this,_0xfa078c=new Date()['getTime'](),_0x9cbe19=setInterval(function(){
if(_0x2bb2e4['isFontLoaded'](_0x1bf82b))return clearInterval(_0x9cbe19),void _0x3612e3(_0x1bf82b);
new Date()['getTime']()-_0xfa078c>_0x24071a&&(clearInterval(_0x9cbe19),_0x5b7a31&&_0x5b7a31(_0x1bf82b));

},_0x20f81d);

}
}
},'isFontLoaded':function(_0x156a12){
var _0x492c6a=0x0,_0x248293=0x0;
_0x5986ea||_0x1ab74c();
for(var _0x562eb7=0x0;
_0x562eb7<_0x27e278['length'];
++_0x562eb7){
if(_0x5d5449['style']['fontFamily']='\x22'+_0x156a12+'\x22,'+_0x27e278[_0x562eb7],_0x492c6a=_0x5d5449['offsetWidth'],0x0<_0x562eb7&&_0x492c6a!=_0x248293)return!0x1;
_0x248293=_0x492c6a;

}return!0x0;

},'whichFont':function(_0x14137c){
_0x14137c=(_0x14137c instanceof Element?window['getComputedStyle'](_0x14137c)['getPropertyValue']('font-family'):window['jQuery']?$(_0x14137c)['css']('font-family'):'')['split'](',');
for(var _0x293c3a=_0x14137c['shift']();
_0x293c3a;
){
for(var _0x293c3a=_0x293c3a['replace'](/^\s*['"]?\s*([^'"]*)\s*['"]?\s*$/,'$1'),_0x481df5=0x0;
_0x481df5<_0x27e278['length'];
_0x481df5++)if(_0x293c3a==_0x27e278[_0x481df5])return _0x293c3a;
if(this['isFontLoaded'](_0x293c3a))return _0x293c3a;
_0x293c3a=_0x14137c['shift']();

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
var _0x119ddc=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x350e65=_0x119ddc['MobileAdInGamePreroll'],_0x3d249f=_0x350e65+_0x119ddc['MobileAdInGamePreroll2'],_0x119ddc=_0x3d249f+_0x119ddc['MobileAdInGamePreroll3'],_0x518a0f=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x518a0f);
_0x518a0f<=_0x350e65?this['selectedOverlayName']='MobileAdInGamePreroll':_0x518a0f<=_0x3d249f?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x518a0f<=_0x119ddc&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x282ab4){
var _0xeb60c2=_0x282ab4,_0xa150e4=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0xeb60c2+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0xeb60c2--;
0x0>_0xeb60c2&&(clearInterval(_0xa150e4),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x224d9f=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x1cb8a2=_0x224d9f['MobileAdInGameHeader'],_0x2eee20=_0x1cb8a2+_0x224d9f['MobileAdInGameHeader2'],_0x224d9f=_0x2eee20+_0x224d9f['MobileAdInGameHeader3'],_0x3715fd=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3715fd);
_0x3715fd<=_0x1cb8a2?this['selectedOverlayName']='MobileAdInGameHeader':_0x3715fd<=_0x2eee20?this['selectedOverlayName']='MobileAdInGameHeader2':_0x3715fd<=_0x224d9f&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x29a119){
var _0x3b2e2d=setInterval(function(){
_0x29a119--;
0x0>_0x29a119&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x3b2e2d));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x42fa8c=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x14a61f=_0x42fa8c['MobileAdInGameFooter'],_0x2d6539=_0x14a61f+_0x42fa8c['MobileAdInGameFooter2'],_0x42fa8c=_0x2d6539+_0x42fa8c['MobileAdInGameFooter3'],_0x42b6bf=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x42b6bf);
_0x42b6bf<=_0x14a61f?this['selectedOverlayName']='MobileAdInGameFooter':_0x42b6bf<=_0x2d6539?this['selectedOverlayName']='MobileAdInGameFooter2':_0x42b6bf<=_0x42fa8c&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3021db){
var _0x30a332=setInterval(function(){
_0x3021db--;
0x0>_0x3021db&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x30a332));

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
var _0x281b34=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x48cf11=_0x281b34['MobileAdInGameEnd'],_0x206d90=_0x48cf11+_0x281b34['MobileAdInGameEnd2'],_0x281b34=_0x206d90+_0x281b34['MobileAdInGameEnd3'],_0x531df9=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x531df9);
_0x531df9<=_0x48cf11?this['selectedOverlayName']='MobileAdInGameEnd':_0x531df9<=_0x206d90?this['selectedOverlayName']='MobileAdInGameEnd2':_0x531df9<=_0x281b34&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x3a53b0){
var _0x414a2e=_0x3a53b0,_0x371fe7=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x414a2e+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x414a2e--;
0x0>_0x414a2e&&(clearInterval(_0x371fe7),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x4ecfb2,_0x27784e){
var _0x4771ab=function(){
var _0x4ab1dc=!![];
return function(_0xdd04e1,_0x219b04){
var _0x5bfaa5=_0x4ab1dc?function(){
if(_0x219b04){
var _0x130ccd=_0x219b04['apply'](_0xdd04e1,arguments);
_0x219b04=null;
return _0x130ccd;

}
}:function(){

};
_0x4ab1dc=![];
return _0x5bfaa5;

};

}();
var _0x2ff040=_0x4771ab(this,function(){
var _0x408539=function(){

};
var _0x43ad17;
try{
var _0x1e9720=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x43ad17=_0x1e9720();

}catch(_0x320337){
_0x43ad17=window;

}if(!_0x43ad17['console']){
_0x43ad17['console']=function(_0x4249ce){
var _0x141cfa={

};
_0x141cfa['log']=_0x4249ce;
_0x141cfa['warn']=_0x4249ce;
_0x141cfa['debug']=_0x4249ce;
_0x141cfa['info']=_0x4249ce;
_0x141cfa['error']=_0x4249ce;
_0x141cfa['exception']=_0x4249ce;
_0x141cfa['table']=_0x4249ce;
_0x141cfa['trace']=_0x4249ce;
return _0x141cfa;

}(_0x408539);

}else{
_0x43ad17['console']['log']=_0x408539;
_0x43ad17['console']['warn']=_0x408539;
_0x43ad17['console']['debug']=_0x408539;
_0x43ad17['console']['info']=_0x408539;
_0x43ad17['console']['error']=_0x408539;
_0x43ad17['console']['exception']=_0x408539;
_0x43ad17['console']['table']=_0x408539;
_0x43ad17['console']['trace']=_0x408539;

}
});
_0x2ff040();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x4ecfb2['document']?_0x27784e(_0x4ecfb2,!0x0):function(_0xca1b8){
if(!_0xca1b8['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x27784e(_0xca1b8);

}:_0x27784e(_0x4ecfb2);

}('undefined'!=typeof window?window:this,function(_0x5f032e,_0x344972){
function _0x204a6a(_0x5436af,_0x550b79){
_0x550b79=_0x550b79||_0x53721e;
var _0x53d543=_0x550b79['createElement']('script');
_0x53d543['text']=_0x5436af;
_0x550b79['head']['appendChild'](_0x53d543)['parentNode']['removeChild'](_0x53d543);

}function _0x1bea8b(_0x43908a){
var _0x55f211=!!_0x43908a&&'length'in _0x43908a&&_0x43908a['length'],_0x3984cc=_0x20abd5['type'](_0x43908a);
return'function'!==_0x3984cc&&!_0x20abd5['isWindow'](_0x43908a)&&('array'===_0x3984cc||0x0===_0x55f211||'number'==typeof _0x55f211&&0x0<_0x55f211&&_0x55f211-0x1 in _0x43908a);

}function _0x310d5b(_0x57f35e,_0x24cef4){
return _0x57f35e['nodeName']&&_0x57f35e['nodeName']['toLowerCase']()===_0x24cef4['toLowerCase']();

}function _0x174ef7(_0x4b2265,_0x1a92ae,_0x31f333){
return _0x20abd5['isFunction'](_0x1a92ae)?_0x20abd5['grep'](_0x4b2265,function(_0x2bad42,_0x12823d){
return!!_0x1a92ae['call'](_0x2bad42,_0x12823d,_0x2bad42)!==_0x31f333;

}):_0x1a92ae['nodeType']?_0x20abd5['grep'](_0x4b2265,function(_0x36f181){
return _0x36f181===_0x1a92ae!==_0x31f333;

}):'string'!=typeof _0x1a92ae?_0x20abd5['grep'](_0x4b2265,function(_0x5b1bf1){
return-0x1<_0x3c2976['call'](_0x1a92ae,_0x5b1bf1)!==_0x31f333;

}):_0x4ac7ff['test'](_0x1a92ae)?_0x20abd5['filter'](_0x1a92ae,_0x4b2265,_0x31f333):(_0x1a92ae=_0x20abd5['filter'](_0x1a92ae,_0x4b2265),_0x20abd5['grep'](_0x4b2265,function(_0x203e7b){
return-0x1<_0x3c2976['call'](_0x1a92ae,_0x203e7b)!==_0x31f333&&0x1===_0x203e7b['nodeType'];

}));

}function _0xd6542a(_0x585ef9,_0x1f65b5){
for(;
(_0x585ef9=_0x585ef9[_0x1f65b5])&&0x1!==_0x585ef9['nodeType'];
);
return _0x585ef9;

}function _0x4b990b(_0x10693d){
return _0x10693d;

}function _0x986aa5(_0x2d0e5a){
throw _0x2d0e5a;

}function _0xd064a1(_0x5b7d45,_0x3ace3f,_0x3cebc8,_0x1e0c24){
var _0x5ec3ed;
try{
_0x5b7d45&&_0x20abd5['isFunction'](_0x5ec3ed=_0x5b7d45['promise'])?_0x5ec3ed['call'](_0x5b7d45)['done'](_0x3ace3f)['fail'](_0x3cebc8):_0x5b7d45&&_0x20abd5['isFunction'](_0x5ec3ed=_0x5b7d45['then'])?_0x5ec3ed['call'](_0x5b7d45,_0x3ace3f,_0x3cebc8):_0x3ace3f['apply'](void 0x0,[_0x5b7d45]['slice'](_0x1e0c24));

}catch(_0x50dc96){
_0x3cebc8['apply'](void 0x0,[_0x50dc96]);

}
}function _0x4d0684(){
_0x53721e['removeEventListener']('DOMContentLoaded',_0x4d0684);
_0x5f032e['removeEventListener']('load',_0x4d0684);
_0x20abd5['ready']();

}function _0x49f745(){
this['expando']=_0x20abd5['expando']+_0x49f745['uid']++;

}function _0x4404ec(_0x4e23f4,_0x463238,_0x479964){
var _0x5ce0c7;
if(void 0x0===_0x479964&&0x1===_0x4e23f4['nodeType'])if(_0x5ce0c7='data-'+_0x463238['replace'](_0x58339b,'-$&')['toLowerCase'](),_0x479964=_0x4e23f4['getAttribute'](_0x5ce0c7),'string'==typeof _0x479964){
try{
_0x479964='true'===_0x479964||'false'!==_0x479964&&('null'===_0x479964?null:_0x479964===+_0x479964+''?+_0x479964:_0x17df78['test'](_0x479964)?JSON['parse'](_0x479964):_0x479964);

}catch(_0x5bb86d){

}_0x22d6da['set'](_0x4e23f4,_0x463238,_0x479964);

}else _0x479964=void 0x0;
return _0x479964;

}function _0xe56c32(_0x48f1bb,_0x50a6f5,_0x5d26e1,_0x291f02){
var _0x68553e,_0x3f3803=0x1,_0x2a396c=0x14,_0x17b368=_0x291f02?function(){
return _0x291f02['cur']();

}:function(){
return _0x20abd5['css'](_0x48f1bb,_0x50a6f5,'');

},_0xb335a6=_0x17b368(),_0x19d13a=_0x5d26e1&&_0x5d26e1[0x3]||(_0x20abd5['cssNumber'][_0x50a6f5]?'':'px'),_0x2080ee=(_0x20abd5['cssNumber'][_0x50a6f5]||'px'!==_0x19d13a&&+_0xb335a6)&&_0x15d934['exec'](_0x20abd5['css'](_0x48f1bb,_0x50a6f5));
if(_0x2080ee&&_0x2080ee[0x3]!==_0x19d13a){
_0x19d13a=_0x19d13a||_0x2080ee[0x3];
_0x5d26e1=_0x5d26e1||[];
_0x2080ee=+_0xb335a6||0x1;
do _0x3f3803=_0x3f3803||'.5',_0x2080ee/=_0x3f3803,_0x20abd5['style'](_0x48f1bb,_0x50a6f5,_0x2080ee+_0x19d13a);
while(_0x3f3803!==(_0x3f3803=_0x17b368()/_0xb335a6)&&0x1!==_0x3f3803&&--_0x2a396c);

}return _0x5d26e1&&(_0x2080ee=+_0x2080ee||+_0xb335a6||0x0,_0x68553e=_0x5d26e1[0x1]?_0x2080ee+(_0x5d26e1[0x1]+0x1)*_0x5d26e1[0x2]:+_0x5d26e1[0x2],_0x291f02&&(_0x291f02['unit']=_0x19d13a,_0x291f02['start']=_0x2080ee,_0x291f02['end']=_0x68553e)),_0x68553e;

}function _0x568316(_0x2f4deb,_0x3ec23b){
for(var _0x5b85bd,_0x9fd16,_0x404ed7=[],_0x50beac=0x0,_0x5c1f6f=_0x2f4deb['length'];
_0x50beac<_0x5c1f6f;
_0x50beac++)if(_0x9fd16=_0x2f4deb[_0x50beac],_0x9fd16['style'])if(_0x5b85bd=_0x9fd16['style']['display'],_0x3ec23b){
if('none'===_0x5b85bd&&(_0x404ed7[_0x50beac]=_0x41141b['get'](_0x9fd16,'display')||null,_0x404ed7[_0x50beac]||(_0x9fd16['style']['display']='')),''===_0x9fd16['style']['display']&&_0xf831b5(_0x9fd16)){
_0x5b85bd=_0x404ed7;
var _0xa00735=_0x50beac,_0xeda4d,_0x1af1cd=void 0x0;
_0xeda4d=_0x9fd16['ownerDocument'];
var _0x37d3ad=_0x9fd16['nodeName'];
_0xeda4d=(_0x9fd16=_0x2ec17c[_0x37d3ad])?_0x9fd16:(_0x1af1cd=_0xeda4d['body']['appendChild'](_0xeda4d['createElement'](_0x37d3ad)),_0x9fd16=_0x20abd5['css'](_0x1af1cd,'display'),_0x1af1cd['parentNode']['removeChild'](_0x1af1cd),'none'===_0x9fd16&&(_0x9fd16='block'),_0x2ec17c[_0x37d3ad]=_0x9fd16,_0x9fd16);
_0x5b85bd[_0xa00735]=_0xeda4d;

}
}else'none'!==_0x5b85bd&&(_0x404ed7[_0x50beac]='none',_0x41141b['set'](_0x9fd16,'display',_0x5b85bd));
for(_0x50beac=0x0;
_0x50beac<_0x5c1f6f;
_0x50beac++)null!=_0x404ed7[_0x50beac]&&(_0x2f4deb[_0x50beac]['style']['display']=_0x404ed7[_0x50beac]);
return _0x2f4deb;

}function _0x5c8fae(_0x19c9df,_0x17395c){
var _0x3bf544;
return _0x3bf544='undefined'!=typeof _0x19c9df['getElementsByTagName']?_0x19c9df['getElementsByTagName'](_0x17395c||'*'):'undefined'!=typeof _0x19c9df['querySelectorAll']?_0x19c9df['querySelectorAll'](_0x17395c||'*'):[],void 0x0===_0x17395c||_0x17395c&&_0x310d5b(_0x19c9df,_0x17395c)?_0x20abd5['merge']([_0x19c9df],_0x3bf544):_0x3bf544;

}function _0xc35f5c(_0x4bb345,_0x3b510d){
for(var _0x5e2196=0x0,_0x57d56f=_0x4bb345['length'];
_0x5e2196<_0x57d56f;
_0x5e2196++)_0x41141b['set'](_0x4bb345[_0x5e2196],'globalEval',!_0x3b510d||_0x41141b['get'](_0x3b510d[_0x5e2196],'globalEval'));

}function _0x4d94c0(_0x5b05a8,_0x2899f9,_0x352b76,_0xaa2bca,_0x1350df){
for(var _0x4a8b37,_0x372d25,_0x1a7b66,_0x5517d3,_0xce5c20=_0x2899f9['createDocumentFragment'](),_0x4ade2b=[],_0xd1eceb=0x0,_0x13f54b=_0x5b05a8['length'];
_0xd1eceb<_0x13f54b;
_0xd1eceb++)if(_0x4a8b37=_0x5b05a8[_0xd1eceb],_0x4a8b37||0x0===_0x4a8b37)if('object'===_0x20abd5['type'](_0x4a8b37))_0x20abd5['merge'](_0x4ade2b,_0x4a8b37['nodeType']?[_0x4a8b37]:_0x4a8b37);
else if(_0x56b1a0['test'](_0x4a8b37)){
_0x372d25=_0x372d25||_0xce5c20['appendChild'](_0x2899f9['createElement']('div'));
_0x1a7b66=(_0x39b0bc['exec'](_0x4a8b37)||['',''])[0x1]['toLowerCase']();
_0x1a7b66=_0x9ba886[_0x1a7b66]||_0x9ba886['_default'];
_0x372d25['innerHTML']=_0x1a7b66[0x1]+_0x20abd5['htmlPrefilter'](_0x4a8b37)+_0x1a7b66[0x2];
for(_0x1a7b66=_0x1a7b66[0x0];
_0x1a7b66--;
)_0x372d25=_0x372d25['lastChild'];
_0x20abd5['merge'](_0x4ade2b,_0x372d25['childNodes']);
_0x372d25=_0xce5c20['firstChild'];
_0x372d25['textContent']='';

}else _0x4ade2b['push'](_0x2899f9['createTextNode'](_0x4a8b37));
_0xce5c20['textContent']='';
for(_0xd1eceb=0x0;
_0x4a8b37=_0x4ade2b[_0xd1eceb++];
)if(_0xaa2bca&&-0x1<_0x20abd5['inArray'](_0x4a8b37,_0xaa2bca))_0x1350df&&_0x1350df['push'](_0x4a8b37);
else if(_0x5517d3=_0x20abd5['contains'](_0x4a8b37['ownerDocument'],_0x4a8b37),_0x372d25=_0x5c8fae(_0xce5c20['appendChild'](_0x4a8b37),'script'),_0x5517d3&&_0xc35f5c(_0x372d25),_0x352b76)for(_0x1a7b66=0x0;
_0x4a8b37=_0x372d25[_0x1a7b66++];
)_0x606ec2['test'](_0x4a8b37['type']||'')&&_0x352b76['push'](_0x4a8b37);
return _0xce5c20;

}function _0x4f6e7a(){
return!0x0;

}function _0x34b640(){
return!0x1;

}function _0x4e25aa(){
try{
return _0x53721e['activeElement'];

}catch(_0x1ddea5){

}
}function _0x2665a1(_0x22f8b6,_0x4d99ed,_0x4f2f81,_0x50f8ad,_0x25e917,_0x1cc1c1){
var _0x185412,_0x17efff;
if('object'==typeof _0x4d99ed){
'string'!=typeof _0x4f2f81&&(_0x50f8ad=_0x50f8ad||_0x4f2f81,_0x4f2f81=void 0x0);
for(_0x17efff in _0x4d99ed)_0x2665a1(_0x22f8b6,_0x17efff,_0x4f2f81,_0x50f8ad,_0x4d99ed[_0x17efff],_0x1cc1c1);
return _0x22f8b6;

}if(null==_0x50f8ad&&null==_0x25e917?(_0x25e917=_0x4f2f81,_0x50f8ad=_0x4f2f81=void 0x0):null==_0x25e917&&('string'==typeof _0x4f2f81?(_0x25e917=_0x50f8ad,_0x50f8ad=void 0x0):(_0x25e917=_0x50f8ad,_0x50f8ad=_0x4f2f81,_0x4f2f81=void 0x0)),!0x1===_0x25e917)_0x25e917=_0x34b640;
else if(!_0x25e917)return _0x22f8b6;
return 0x1===_0x1cc1c1&&(_0x185412=_0x25e917,_0x25e917=function(_0x4f8c73){
return _0x20abd5()['off'](_0x4f8c73),_0x185412['apply'](this,arguments);

},_0x25e917['guid']=_0x185412['guid']||(_0x185412['guid']=_0x20abd5['guid']++)),_0x22f8b6['each'](function(){
_0x20abd5['event']['add'](this,_0x4d99ed,_0x25e917,_0x50f8ad,_0x4f2f81);

});

}function _0x25f68a(_0x477289,_0x12003d){
return _0x310d5b(_0x477289,'table')&&_0x310d5b(0xb!==_0x12003d['nodeType']?_0x12003d:_0x12003d['firstChild'],'tr')?_0x20abd5('>tbody',_0x477289)[0x0]||_0x477289:_0x477289;

}function _0x5e2d96(_0x29e75d){
return _0x29e75d['type']=(null!==_0x29e75d['getAttribute']('type'))+'/'+_0x29e75d['type'],_0x29e75d;

}function _0x48ae6e(_0x40e432){
var _0x1ffc34=_0x398352['exec'](_0x40e432['type']);
return _0x1ffc34?_0x40e432['type']=_0x1ffc34[0x1]:_0x40e432['removeAttribute']('type'),_0x40e432;

}function _0x502484(_0x2cc82f,_0x524e38){
var _0x256e2f,_0x19a800,_0x36cd65,_0x264b6f,_0x1d40c9,_0x12fd2c;
if(0x1===_0x524e38['nodeType']){
if(_0x41141b['hasData'](_0x2cc82f)&&(_0x256e2f=_0x41141b['access'](_0x2cc82f),_0x19a800=_0x41141b['set'](_0x524e38,_0x256e2f),_0x12fd2c=_0x256e2f['events']))for(_0x36cd65 in(delete _0x19a800['handle'],_0x19a800['events']={

},_0x12fd2c)){
_0x256e2f=0x0;
for(_0x19a800=_0x12fd2c[_0x36cd65]['length'];
_0x256e2f<_0x19a800;
_0x256e2f++)_0x20abd5['event']['add'](_0x524e38,_0x36cd65,_0x12fd2c[_0x36cd65][_0x256e2f]);

}_0x22d6da['hasData'](_0x2cc82f)&&(_0x264b6f=_0x22d6da['access'](_0x2cc82f),_0x1d40c9=_0x20abd5['extend']({

},_0x264b6f),_0x22d6da['set'](_0x524e38,_0x1d40c9));

}
}function _0xc9dede(_0x24b3f2,_0x2bc2c5,_0xcfca0f,_0x4fd00d){
_0x2bc2c5=_0x5d52a2['apply']([],_0x2bc2c5);
var _0x23340b,_0x28734f,_0x5e5d71,_0x4eb219,_0x1f3bd3=0x0,_0x2fa744=_0x24b3f2['length'],_0x47c690=_0x2fa744-0x1,_0x3c5622=_0x2bc2c5[0x0],_0x56dea9=_0x20abd5['isFunction'](_0x3c5622);
if(_0x56dea9||0x1<_0x2fa744&&'string'==typeof _0x3c5622&&!_0x5216ed['checkClone']&&_0x475311['test'](_0x3c5622))return _0x24b3f2['each'](function(_0x481ee1){
var _0x7f6ba9=_0x24b3f2['eq'](_0x481ee1);
_0x56dea9&&(_0x2bc2c5[0x0]=_0x3c5622['call'](this,_0x481ee1,_0x7f6ba9['html']()));
_0xc9dede(_0x7f6ba9,_0x2bc2c5,_0xcfca0f,_0x4fd00d);

});
if(_0x2fa744&&(_0x23340b=_0x4d94c0(_0x2bc2c5,_0x24b3f2[0x0]['ownerDocument'],!0x1,_0x24b3f2,_0x4fd00d),_0x28734f=_0x23340b['firstChild'],0x1===_0x23340b['childNodes']['length']&&(_0x23340b=_0x28734f),_0x28734f||_0x4fd00d)){
_0x28734f=_0x20abd5['map'](_0x5c8fae(_0x23340b,'script'),_0x5e2d96);
for(_0x5e5d71=_0x28734f['length'];
_0x1f3bd3<_0x2fa744;
_0x1f3bd3++)_0x4eb219=_0x23340b,_0x1f3bd3!==_0x47c690&&(_0x4eb219=_0x20abd5['clone'](_0x4eb219,!0x0,!0x0),_0x5e5d71&&_0x20abd5['merge'](_0x28734f,_0x5c8fae(_0x4eb219,'script'))),_0xcfca0f['call'](_0x24b3f2[_0x1f3bd3],_0x4eb219,_0x1f3bd3);
if(_0x5e5d71){
_0x23340b=_0x28734f[_0x28734f['length']-0x1]['ownerDocument'];
_0x20abd5['map'](_0x28734f,_0x48ae6e);
for(_0x1f3bd3=0x0;
_0x1f3bd3<_0x5e5d71;
_0x1f3bd3++)_0x4eb219=_0x28734f[_0x1f3bd3],_0x606ec2['test'](_0x4eb219['type']||'')&&!_0x41141b['access'](_0x4eb219,'globalEval')&&_0x20abd5['contains'](_0x23340b,_0x4eb219)&&(_0x4eb219['src']?_0x20abd5['_evalUrl']&&_0x20abd5['_evalUrl'](_0x4eb219['src']):_0x204a6a(_0x4eb219['textContent']['replace'](_0x40b873,''),_0x23340b));

}
}return _0x24b3f2;

}function _0x33323c(_0x15aed2,_0x5e47bc,_0x51bedb){
for(var _0x498209=_0x5e47bc?_0x20abd5['filter'](_0x5e47bc,_0x15aed2):_0x15aed2,_0x2e2af3=0x0;
null!=(_0x5e47bc=_0x498209[_0x2e2af3]);
_0x2e2af3++)_0x51bedb||0x1!==_0x5e47bc['nodeType']||_0x20abd5['cleanData'](_0x5c8fae(_0x5e47bc)),_0x5e47bc['parentNode']&&(_0x51bedb&&_0x20abd5['contains'](_0x5e47bc['ownerDocument'],_0x5e47bc)&&_0xc35f5c(_0x5c8fae(_0x5e47bc,'script')),_0x5e47bc['parentNode']['removeChild'](_0x5e47bc));
return _0x15aed2;

}function _0x2df4ff(_0x451f07,_0x1ea123,_0x2b8474){
var _0x35e93f,_0x534e12,_0xf2f0a8,_0x49f045,_0x3019d5=_0x451f07['style'];
return _0x2b8474=_0x2b8474||_0x17a346(_0x451f07),_0x2b8474&&(_0x49f045=_0x2b8474['getPropertyValue'](_0x1ea123)||_0x2b8474[_0x1ea123],''!==_0x49f045||_0x20abd5['contains'](_0x451f07['ownerDocument'],_0x451f07)||(_0x49f045=_0x20abd5['style'](_0x451f07,_0x1ea123)),!_0x5216ed['pixelMarginRight']()&&_0x4705dc['test'](_0x49f045)&&_0x127d0c['test'](_0x1ea123)&&(_0x35e93f=_0x3019d5['width'],_0x534e12=_0x3019d5['minWidth'],_0xf2f0a8=_0x3019d5['maxWidth'],_0x3019d5['minWidth']=_0x3019d5['maxWidth']=_0x3019d5['width']=_0x49f045,_0x49f045=_0x2b8474['width'],_0x3019d5['width']=_0x35e93f,_0x3019d5['minWidth']=_0x534e12,_0x3019d5['maxWidth']=_0xf2f0a8)),void 0x0!==_0x49f045?_0x49f045+'':_0x49f045;

}function _0x261bb1(_0x343914,_0x47ea7b){
return{
'get':function(){
return _0x343914()?void delete this['get']:(this['get']=_0x47ea7b)['apply'](this,arguments);

}
};

}function _0x4b6f84(_0xca15d7){
var _0x5d86b4=_0x20abd5['cssProps'][_0xca15d7];
if(!_0x5d86b4){
var _0x5d86b4=_0x20abd5['cssProps'],_0x4d12e1;
_0x2a2231:if(_0x4d12e1=_0xca15d7,!(_0x4d12e1 in _0x252a2f)){
for(var _0x9956fb=_0x4d12e1[0x0]['toUpperCase']()+_0x4d12e1['slice'](0x1),_0x2bef53=_0x46366b['length'];
_0x2bef53--;
)if(_0x4d12e1=_0x46366b[_0x2bef53]+_0x9956fb,_0x4d12e1 in _0x252a2f)break _0x2a2231;
_0x4d12e1=void 0x0;

}_0x5d86b4=_0x5d86b4[_0xca15d7]=_0x4d12e1||_0xca15d7;

}return _0x5d86b4;

}function _0x4e7dcf(_0x5cb352,_0x1b5640,_0xbfaa6e){
return(_0x5cb352=_0x15d934['exec'](_0x1b5640))?Math['max'](0x0,_0x5cb352[0x2]-(_0xbfaa6e||0x0))+(_0x5cb352[0x3]||'px'):_0x1b5640;

}function _0x28d153(_0x30796c,_0x1b78ab,_0x586a63,_0x113c65,_0x16c1dc){
var _0x6c74fb=0x0;
for(_0x1b78ab=_0x586a63===(_0x113c65?'border':'content')?0x4:'width'===_0x1b78ab?0x1:0x0;
0x4>_0x1b78ab;
_0x1b78ab+=0x2)'margin'===_0x586a63&&(_0x6c74fb+=_0x20abd5['css'](_0x30796c,_0x586a63+_0x3a9e77[_0x1b78ab],!0x0,_0x16c1dc)),_0x113c65?('content'===_0x586a63&&(_0x6c74fb-=_0x20abd5['css'](_0x30796c,'padding'+_0x3a9e77[_0x1b78ab],!0x0,_0x16c1dc)),'margin'!==_0x586a63&&(_0x6c74fb-=_0x20abd5['css'](_0x30796c,'border'+_0x3a9e77[_0x1b78ab]+'Width',!0x0,_0x16c1dc))):(_0x6c74fb+=_0x20abd5['css'](_0x30796c,'padding'+_0x3a9e77[_0x1b78ab],!0x0,_0x16c1dc),'padding'!==_0x586a63&&(_0x6c74fb+=_0x20abd5['css'](_0x30796c,'border'+_0x3a9e77[_0x1b78ab]+'Width',!0x0,_0x16c1dc)));
return _0x6c74fb;

}function _0x14069f(_0x1507c4,_0x16cb4d,_0x18683b){
var _0x494e12,_0x195623=_0x17a346(_0x1507c4),_0x25c4ad=_0x2df4ff(_0x1507c4,_0x16cb4d,_0x195623),_0x57733a='border-box'===_0x20abd5['css'](_0x1507c4,'boxSizing',!0x1,_0x195623);
return _0x4705dc['test'](_0x25c4ad)?_0x25c4ad:(_0x494e12=_0x57733a&&(_0x5216ed['boxSizingReliable']()||_0x25c4ad===_0x1507c4['style'][_0x16cb4d]),'auto'===_0x25c4ad&&(_0x25c4ad=_0x1507c4['offset'+_0x16cb4d[0x0]['toUpperCase']()+_0x16cb4d['slice'](0x1)]),_0x25c4ad=parseFloat(_0x25c4ad)||0x0,_0x25c4ad+_0x28d153(_0x1507c4,_0x16cb4d,_0x18683b||(_0x57733a?'border':'content'),_0x494e12,_0x195623)+'px');

}function _0x58317a(_0x11adf1,_0x1ddd13,_0x4b03b3,_0x111869,_0x439ee0){
return new _0x58317a['prototype']['init'](_0x11adf1,_0x1ddd13,_0x4b03b3,_0x111869,_0x439ee0);

}function _0x3ac6d5(){
_0x11365d&&(!0x1===_0x53721e['hidden']&&_0x5f032e['requestAnimationFrame']?_0x5f032e['requestAnimationFrame'](_0x3ac6d5):_0x5f032e['setTimeout'](_0x3ac6d5,_0x20abd5['fx']['interval']),_0x20abd5['fx']['tick']());

}function _0x2a366c(){
return _0x5f032e['setTimeout'](function(){
_0x49e957=void 0x0;

}),_0x49e957=_0x20abd5['now']();

}function _0x20f405(_0xe41adc,_0x2eb995){
var _0x34c383,_0x29c817=0x0,_0x461bac={
'height':_0xe41adc
};
for(_0x2eb995=_0x2eb995?0x1:0x0;
0x4>_0x29c817;
_0x29c817+=0x2-_0x2eb995)_0x34c383=_0x3a9e77[_0x29c817],_0x461bac['margin'+_0x34c383]=_0x461bac['padding'+_0x34c383]=_0xe41adc;
return _0x2eb995&&(_0x461bac['opacity']=_0x461bac['width']=_0xe41adc),_0x461bac;

}function _0x3f5dc8(_0x50918f,_0x2b3809,_0x5126b3){
for(var _0x4b142a,_0x33ced0=(_0x2de0a8['tweeners'][_0x2b3809]||[])['concat'](_0x2de0a8['tweeners']['*']),_0x630429=0x0,_0x2ac83a=_0x33ced0['length'];
_0x630429<_0x2ac83a;
_0x630429++)if(_0x4b142a=_0x33ced0[_0x630429]['call'](_0x5126b3,_0x2b3809,_0x50918f))return _0x4b142a;

}function _0x2de0a8(_0x178c14,_0x576763,_0x5e7cc3){
var _0x468a02,_0x68bbea,_0xd0b754=0x0,_0xb34601=_0x2de0a8['prefilters']['length'],_0x518980=_0x20abd5['Deferred']()['always'](function(){
delete _0x2b6680['elem'];

}),_0x2b6680=function(){
if(_0x68bbea)return!0x1;
for(var _0xc101c=_0x49e957||_0x2a366c(),_0xc101c=Math['max'](0x0,_0xb7e29b['startTime']+_0xb7e29b['duration']-_0xc101c),_0x24488b=0x1-(_0xc101c/_0xb7e29b['duration']||0x0),_0xf3ca50=0x0,_0x398a69=_0xb7e29b['tweens']['length'];
_0xf3ca50<_0x398a69;
_0xf3ca50++)_0xb7e29b['tweens'][_0xf3ca50]['run'](_0x24488b);
return _0x518980['notifyWith'](_0x178c14,[_0xb7e29b,_0x24488b,_0xc101c]),0x1>_0x24488b&&_0x398a69?_0xc101c:(_0x398a69||_0x518980['notifyWith'](_0x178c14,[_0xb7e29b,0x1,0x0]),_0x518980['resolveWith'](_0x178c14,[_0xb7e29b]),!0x1);

},_0xb7e29b=_0x518980['promise']({
'elem':_0x178c14,'props':_0x20abd5['extend']({

},_0x576763),'opts':_0x20abd5['extend'](!0x0,{
'specialEasing':{

},'easing':_0x20abd5['easing']['_default']
},_0x5e7cc3),'originalProperties':_0x576763,'originalOptions':_0x5e7cc3,'startTime':_0x49e957||_0x2a366c(),'duration':_0x5e7cc3['duration'],'tweens':[],'createTween':function(_0x563a6a,_0x2de1c4){
var _0x501d7a=_0x20abd5['Tween'](_0x178c14,_0xb7e29b['opts'],_0x563a6a,_0x2de1c4,_0xb7e29b['opts']['specialEasing'][_0x563a6a]||_0xb7e29b['opts']['easing']);
return _0xb7e29b['tweens']['push'](_0x501d7a),_0x501d7a;

},'stop':function(_0x3f66f3){
var _0x1edd56=0x0,_0x591c6c=_0x3f66f3?_0xb7e29b['tweens']['length']:0x0;
if(_0x68bbea)return this;
for(_0x68bbea=!0x0;
_0x1edd56<_0x591c6c;
_0x1edd56++)_0xb7e29b['tweens'][_0x1edd56]['run'](0x1);
return _0x3f66f3?(_0x518980['notifyWith'](_0x178c14,[_0xb7e29b,0x1,0x0]),_0x518980['resolveWith'](_0x178c14,[_0xb7e29b,_0x3f66f3])):_0x518980['rejectWith'](_0x178c14,[_0xb7e29b,_0x3f66f3]),this;

}
});
_0x576763=_0xb7e29b['props'];
_0x5e7cc3=_0xb7e29b['opts']['specialEasing'];
var _0x4e6f3d,_0x10b0ed,_0x3f53c0,_0x38e937;
for(_0x468a02 in _0x576763)if(_0x4e6f3d=_0x20abd5['camelCase'](_0x468a02),_0x10b0ed=_0x5e7cc3[_0x4e6f3d],_0x3f53c0=_0x576763[_0x468a02],Array['isArray'](_0x3f53c0)&&(_0x10b0ed=_0x3f53c0[0x1],_0x3f53c0=_0x576763[_0x468a02]=_0x3f53c0[0x0]),_0x468a02!==_0x4e6f3d&&(_0x576763[_0x4e6f3d]=_0x3f53c0,delete _0x576763[_0x468a02]),_0x38e937=_0x20abd5['cssHooks'][_0x4e6f3d],_0x38e937&&'expand'in _0x38e937)for(_0x468a02 in(_0x3f53c0=_0x38e937['expand'](_0x3f53c0),delete _0x576763[_0x4e6f3d],_0x3f53c0))_0x468a02 in _0x576763||(_0x576763[_0x468a02]=_0x3f53c0[_0x468a02],_0x5e7cc3[_0x468a02]=_0x10b0ed);
else _0x5e7cc3[_0x4e6f3d]=_0x10b0ed;
for(;
_0xd0b754<_0xb34601;
_0xd0b754++)if(_0x468a02=_0x2de0a8['prefilters'][_0xd0b754]['call'](_0xb7e29b,_0x178c14,_0x576763,_0xb7e29b['opts']))return _0x20abd5['isFunction'](_0x468a02['stop'])&&(_0x20abd5['_queueHooks'](_0xb7e29b['elem'],_0xb7e29b['opts']['queue'])['stop']=_0x20abd5['proxy'](_0x468a02['stop'],_0x468a02)),_0x468a02;
return _0x20abd5['map'](_0x576763,_0x3f5dc8,_0xb7e29b),_0x20abd5['isFunction'](_0xb7e29b['opts']['start'])&&_0xb7e29b['opts']['start']['call'](_0x178c14,_0xb7e29b),_0xb7e29b['progress'](_0xb7e29b['opts']['progress'])['done'](_0xb7e29b['opts']['done'],_0xb7e29b['opts']['complete'])['fail'](_0xb7e29b['opts']['fail'])['always'](_0xb7e29b['opts']['always']),_0x20abd5['fx']['timer'](_0x20abd5['extend'](_0x2b6680,{
'elem':_0x178c14,'anim':_0xb7e29b,'queue':_0xb7e29b['opts']['queue']
})),_0xb7e29b;

}function _0x41fbf8(_0xa5ead5){
return(_0xa5ead5['match'](_0x4f38db)||[])['join']('\x20');

}function _0x101cee(_0x2b5a71){
return _0x2b5a71['getAttribute']&&_0x2b5a71['getAttribute']('class')||'';

}function _0x472e51(_0x3d9bec,_0xd969e5,_0x3aa26f,_0x3dab45){
var _0x2d834c;
if(Array['isArray'](_0xd969e5))_0x20abd5['each'](_0xd969e5,function(_0x1de29b,_0xf36e64){
_0x3aa26f||_0x1f7818['test'](_0x3d9bec)?_0x3dab45(_0x3d9bec,_0xf36e64):_0x472e51(_0x3d9bec+'['+('object'==typeof _0xf36e64&&null!=_0xf36e64?_0x1de29b:'')+']',_0xf36e64,_0x3aa26f,_0x3dab45);

});
else if(_0x3aa26f||'object'!==_0x20abd5['type'](_0xd969e5))_0x3dab45(_0x3d9bec,_0xd969e5);
else for(_0x2d834c in _0xd969e5)_0x472e51(_0x3d9bec+'['+_0x2d834c+']',_0xd969e5[_0x2d834c],_0x3aa26f,_0x3dab45);

}function _0x4cf2b7(_0x503b76){
return function(_0xa3449b,_0xb46d75){
'string'!=typeof _0xa3449b&&(_0xb46d75=_0xa3449b,_0xa3449b='*');
var _0x5201f2,_0x50dd64=0x0,_0x5958a2=_0xa3449b['toLowerCase']()['match'](_0x4f38db)||[];
if(_0x20abd5['isFunction'](_0xb46d75))for(;
_0x5201f2=_0x5958a2[_0x50dd64++];
)'+'===_0x5201f2[0x0]?(_0x5201f2=_0x5201f2['slice'](0x1)||'*',(_0x503b76[_0x5201f2]=_0x503b76[_0x5201f2]||[])['unshift'](_0xb46d75)):(_0x503b76[_0x5201f2]=_0x503b76[_0x5201f2]||[])['push'](_0xb46d75);

};

}function _0x1a23b5(_0x5cee34,_0x4ff6a1,_0x57f4e7,_0x35155b){
function _0x30c6f6(_0x17b89c){
var _0x444f7e;
return _0x11bfa2[_0x17b89c]=!0x0,_0x20abd5['each'](_0x5cee34[_0x17b89c]||[],function(_0x1f2e41,_0x2532fc){
var _0x4e2b31=_0x2532fc(_0x4ff6a1,_0x57f4e7,_0x35155b);
return'string'!=typeof _0x4e2b31||_0x4a58ef||_0x11bfa2[_0x4e2b31]?_0x4a58ef?!(_0x444f7e=_0x4e2b31):void 0x0:(_0x4ff6a1['dataTypes']['unshift'](_0x4e2b31),_0x30c6f6(_0x4e2b31),!0x1);

}),_0x444f7e;

}var _0x11bfa2={

},_0x4a58ef=_0x5cee34===_0x34046f;
return _0x30c6f6(_0x4ff6a1['dataTypes'][0x0])||!_0x11bfa2['*']&&_0x30c6f6('*');

}function _0x4b90b0(_0x5c9d7f,_0x4173b4){
var _0x4307fc,_0x1306bf,_0x1d946a=_0x20abd5['ajaxSettings']['flatOptions']||{

};
for(_0x4307fc in _0x4173b4)void 0x0!==_0x4173b4[_0x4307fc]&&((_0x1d946a[_0x4307fc]?_0x5c9d7f:_0x1306bf||(_0x1306bf={

}))[_0x4307fc]=_0x4173b4[_0x4307fc]);
return _0x1306bf&&_0x20abd5['extend'](!0x0,_0x5c9d7f,_0x1306bf),_0x5c9d7f;

}var _0x2ff155=[],_0x53721e=_0x5f032e['document'],_0x3feaf3=Object['getPrototypeOf'],_0x30d1a5=_0x2ff155['slice'],_0x5d52a2=_0x2ff155['concat'],_0x3c2f37=_0x2ff155['push'],_0x3c2976=_0x2ff155['indexOf'],_0xaa0700={

},_0x2b042e=_0xaa0700['toString'],_0x19d1f9=_0xaa0700['hasOwnProperty'],_0x23dad6=_0x19d1f9['toString'],_0x34d5f5=_0x23dad6['call'](Object),_0x5216ed={

},_0x20abd5=function(_0x1c7a57,_0x9e36fa){
return new _0x20abd5['fn']['init'](_0x1c7a57,_0x9e36fa);

},_0x4a4d5c=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x4f3544=/^-ms-/,_0x3776ba=/-([a-z])/g,_0x42c08f=function(_0xc109c8,_0x236b65){
return _0x236b65['toUpperCase']();

};
_0x20abd5['fn']=_0x20abd5['prototype']={
'jquery':'3.2.1','constructor':_0x20abd5,'length':0x0,'toArray':function(){
return _0x30d1a5['call'](this);

},'get':function(_0x3ca6ba){
return null==_0x3ca6ba?_0x30d1a5['call'](this):0x0>_0x3ca6ba?this[_0x3ca6ba+this['length']]:this[_0x3ca6ba];

},'pushStack':function(_0x586861){
_0x586861=_0x20abd5['merge'](this['constructor'](),_0x586861);
return _0x586861['prevObject']=this,_0x586861;

},'each':function(_0x154e9b){
return _0x20abd5['each'](this,_0x154e9b);

},'map':function(_0x3dfe6e){
return this['pushStack'](_0x20abd5['map'](this,function(_0x335f27,_0x1c6d1e){
return _0x3dfe6e['call'](_0x335f27,_0x1c6d1e,_0x335f27);

}));

},'slice':function(){
return this['pushStack'](_0x30d1a5['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x3dfe78){
var _0x4c50d8=this['length'];
_0x3dfe78=+_0x3dfe78+(0x0>_0x3dfe78?_0x4c50d8:0x0);
return this['pushStack'](0x0<=_0x3dfe78&&_0x3dfe78<_0x4c50d8?[this[_0x3dfe78]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x3c2f37,'sort':_0x2ff155['sort'],'splice':_0x2ff155['splice']
};
_0x20abd5['extend']=_0x20abd5['fn']['extend']=function(){
var _0x5adaf2,_0x381761,_0x41d430,_0x390f7e,_0x1894b9,_0x441d9e,_0x452198=arguments[0x0]||{

},_0x50df0b=0x1,_0x971224=arguments['length'],_0x5096f7=!0x1;
'boolean'==typeof _0x452198&&(_0x5096f7=_0x452198,_0x452198=arguments[_0x50df0b]||{

},_0x50df0b++);
'object'==typeof _0x452198||_0x20abd5['isFunction'](_0x452198)||(_0x452198={

});
for(_0x50df0b===_0x971224&&(_0x452198=this,_0x50df0b--);
_0x50df0b<_0x971224;
_0x50df0b++)if(null!=(_0x5adaf2=arguments[_0x50df0b]))for(_0x381761 in _0x5adaf2)_0x41d430=_0x452198[_0x381761],_0x390f7e=_0x5adaf2[_0x381761],_0x452198!==_0x390f7e&&(_0x5096f7&&_0x390f7e&&(_0x20abd5['isPlainObject'](_0x390f7e)||(_0x1894b9=Array['isArray'](_0x390f7e)))?(_0x1894b9?(_0x1894b9=!0x1,_0x441d9e=_0x41d430&&Array['isArray'](_0x41d430)?_0x41d430:[]):_0x441d9e=_0x41d430&&_0x20abd5['isPlainObject'](_0x41d430)?_0x41d430:{

},_0x452198[_0x381761]=_0x20abd5['extend'](_0x5096f7,_0x441d9e,_0x390f7e)):void 0x0!==_0x390f7e&&(_0x452198[_0x381761]=_0x390f7e));
return _0x452198;

};
_0x20abd5['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x3402c9){
throw Error(_0x3402c9);

},'noop':function(){

},'isFunction':function(_0x8ed2b){
return'function'===_0x20abd5['type'](_0x8ed2b);

},'isWindow':function(_0x1acbe0){
return null!=_0x1acbe0&&_0x1acbe0===_0x1acbe0['window'];

},'isNumeric':function(_0x3253f9){
var _0x57ed6b=_0x20abd5['type'](_0x3253f9);
return('number'===_0x57ed6b||'string'===_0x57ed6b)&&!isNaN(_0x3253f9-parseFloat(_0x3253f9));

},'isPlainObject':function(_0x5c27fe){
var _0x707360,_0x360ddb;
return!(!_0x5c27fe||'[object\x20Object]'!==_0x2b042e['call'](_0x5c27fe))&&(!(_0x707360=_0x3feaf3(_0x5c27fe))||(_0x360ddb=_0x19d1f9['call'](_0x707360,'constructor')&&_0x707360['constructor'],'function'==typeof _0x360ddb&&_0x23dad6['call'](_0x360ddb)===_0x34d5f5));

},'isEmptyObject':function(_0x2da95c){
for(var _0x2bee10 in _0x2da95c)return!0x1;
return!0x0;

},'type':function(_0x21c5eb){
return null==_0x21c5eb?_0x21c5eb+'':'object'==typeof _0x21c5eb||'function'==typeof _0x21c5eb?_0xaa0700[_0x2b042e['call'](_0x21c5eb)]||'object':typeof _0x21c5eb;

},'globalEval':function(_0x55353e){
_0x204a6a(_0x55353e);

},'camelCase':function(_0x4e1d45){
return _0x4e1d45['replace'](_0x4f3544,'ms-')['replace'](_0x3776ba,_0x42c08f);

},'each':function(_0x15b758,_0x3c8132){
var _0x4f9135,_0x4edb9b=0x0;
if(_0x1bea8b(_0x15b758))for(_0x4f9135=_0x15b758['length'];
_0x4edb9b<_0x4f9135&&!0x1!==_0x3c8132['call'](_0x15b758[_0x4edb9b],_0x4edb9b,_0x15b758[_0x4edb9b]);
_0x4edb9b++);
else for(_0x4edb9b in _0x15b758)if(!0x1===_0x3c8132['call'](_0x15b758[_0x4edb9b],_0x4edb9b,_0x15b758[_0x4edb9b]))break;
return _0x15b758;

},'trim':function(_0x9ccdd7){
return null==_0x9ccdd7?'':(_0x9ccdd7+'')['replace'](_0x4a4d5c,'');

},'makeArray':function(_0x57cbb3,_0x35a074){
var _0x313d63=_0x35a074||[];
return null!=_0x57cbb3&&(_0x1bea8b(Object(_0x57cbb3))?_0x20abd5['merge'](_0x313d63,'string'==typeof _0x57cbb3?[_0x57cbb3]:_0x57cbb3):_0x3c2f37['call'](_0x313d63,_0x57cbb3)),_0x313d63;

},'inArray':function(_0x2893fe,_0x940407,_0x49b8d3){
return null==_0x940407?-0x1:_0x3c2976['call'](_0x940407,_0x2893fe,_0x49b8d3);

},'merge':function(_0x216721,_0x3757ad){
for(var _0x49ae16=+_0x3757ad['length'],_0x550da2=0x0,_0x449e81=_0x216721['length'];
_0x550da2<_0x49ae16;
_0x550da2++)_0x216721[_0x449e81++]=_0x3757ad[_0x550da2];
return _0x216721['length']=_0x449e81,_0x216721;

},'grep':function(_0x5eb8f6,_0x328f89,_0x750355){
for(var _0x12ec6c=[],_0x34766e=0x0,_0xcc7308=_0x5eb8f6['length'],_0x98ae8c=!_0x750355;
_0x34766e<_0xcc7308;
_0x34766e++)_0x750355=!_0x328f89(_0x5eb8f6[_0x34766e],_0x34766e),_0x750355!==_0x98ae8c&&_0x12ec6c['push'](_0x5eb8f6[_0x34766e]);
return _0x12ec6c;

},'map':function(_0x2afed8,_0x235efa,_0x434232){
var _0x2e9def,_0x394ea5,_0x2866ef=0x0,_0x118ae7=[];
if(_0x1bea8b(_0x2afed8))for(_0x2e9def=_0x2afed8['length'];
_0x2866ef<_0x2e9def;
_0x2866ef++)_0x394ea5=_0x235efa(_0x2afed8[_0x2866ef],_0x2866ef,_0x434232),null!=_0x394ea5&&_0x118ae7['push'](_0x394ea5);
else for(_0x2866ef in _0x2afed8)_0x394ea5=_0x235efa(_0x2afed8[_0x2866ef],_0x2866ef,_0x434232),null!=_0x394ea5&&_0x118ae7['push'](_0x394ea5);
return _0x5d52a2['apply']([],_0x118ae7);

},'guid':0x1,'proxy':function(_0xc844f2,_0x4e5a15){
var _0x43b858,_0x56f5d5,_0x4a8921;
if('string'==typeof _0x4e5a15&&(_0x43b858=_0xc844f2[_0x4e5a15],_0x4e5a15=_0xc844f2,_0xc844f2=_0x43b858),_0x20abd5['isFunction'](_0xc844f2))return _0x56f5d5=_0x30d1a5['call'](arguments,0x2),_0x4a8921=function(){
return _0xc844f2['apply'](_0x4e5a15||this,_0x56f5d5['concat'](_0x30d1a5['call'](arguments)));

},_0x4a8921['guid']=_0xc844f2['guid']=_0xc844f2['guid']||_0x20abd5['guid']++,_0x4a8921;

},'now':Date['now'],'support':_0x5216ed
});
'function'==typeof Symbol&&(_0x20abd5['fn'][Symbol['iterator']]=_0x2ff155[Symbol['iterator']]);
_0x20abd5['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x4b8249,_0x1f4621){
_0xaa0700['[object\x20'+_0x1f4621+']']=_0x1f4621['toLowerCase']();

});
var _0x1ee8ee,_0x520a45=_0x5f032e,_0x31e86f=function(_0x10a01d,_0x178d09,_0x143bf8,_0x19143f){
var _0x317f32,_0x430852,_0x5ba221,_0x4d5678,_0x3edd92,_0x54104b=_0x178d09&&_0x178d09['ownerDocument'],_0x3f25b1=_0x178d09?_0x178d09['nodeType']:0x9;
if(_0x143bf8=_0x143bf8||[],'string'!=typeof _0x10a01d||!_0x10a01d||0x1!==_0x3f25b1&&0x9!==_0x3f25b1&&0xb!==_0x3f25b1)return _0x143bf8;
if(!_0x19143f&&((_0x178d09?_0x178d09['ownerDocument']||_0x178d09:_0x24fde3)!==_0x21afe8&&_0xe93f1b(_0x178d09),_0x178d09=_0x178d09||_0x21afe8,_0x301f1c)){
if(0xb!==_0x3f25b1&&(_0x4d5678=_0x203d3f['exec'](_0x10a01d)))if(_0x317f32=_0x4d5678[0x1])if(0x9===_0x3f25b1){
if(!(_0x430852=_0x178d09['getElementById'](_0x317f32)))return _0x143bf8;
if(_0x430852['id']===_0x317f32)return _0x143bf8['push'](_0x430852),_0x143bf8;

}else{
if(_0x54104b&&(_0x430852=_0x54104b['getElementById'](_0x317f32))&&_0xe1224a(_0x178d09,_0x430852)&&_0x430852['id']===_0x317f32)return _0x143bf8['push'](_0x430852),_0x143bf8;

}else{
if(_0x4d5678[0x2])return _0x60cd87['apply'](_0x143bf8,_0x178d09['getElementsByTagName'](_0x10a01d)),_0x143bf8;
if((_0x317f32=_0x4d5678[0x3])&&_0x2cf030['getElementsByClassName']&&_0x178d09['getElementsByClassName'])return _0x60cd87['apply'](_0x143bf8,_0x178d09['getElementsByClassName'](_0x317f32)),_0x143bf8;

}if(_0x2cf030['qsa']&&!_0xbd7a8f[_0x10a01d+'\x20']&&(!_0x2a907f||!_0x2a907f['test'](_0x10a01d))){
if(0x1!==_0x3f25b1)_0x54104b=_0x178d09,_0x3edd92=_0x10a01d;
else if('object'!==_0x178d09['nodeName']['toLowerCase']()){
(_0x5ba221=_0x178d09['getAttribute']('id'))?_0x5ba221=_0x5ba221['replace'](_0xf278a1,_0x582f90):_0x178d09['setAttribute']('id',_0x5ba221=_0x55bc26);
_0x430852=_0x18296e(_0x10a01d);
for(_0x317f32=_0x430852['length'];
_0x317f32--;
)_0x430852[_0x317f32]='#'+_0x5ba221+'\x20'+_0x46e8e3(_0x430852[_0x317f32]);
_0x3edd92=_0x430852['join'](',');
_0x54104b=_0x3283c7['test'](_0x10a01d)&&_0x318d14(_0x178d09['parentNode'])||_0x178d09;

}if(_0x3edd92)try{
return _0x60cd87['apply'](_0x143bf8,_0x54104b['querySelectorAll'](_0x3edd92)),_0x143bf8;

}catch(_0x3708cd){

}finally{
_0x5ba221===_0x55bc26&&_0x178d09['removeAttribute']('id');

}
}
}return _0x190403(_0x10a01d['replace'](_0x84ec84,'$1'),_0x178d09,_0x143bf8,_0x19143f);

},_0xd97a09=function(){
function _0x512a4d(_0x52316c,_0xa65acd){
return _0x57a8c1['push'](_0x52316c+'\x20')>_0x30d8d9['cacheLength']&&delete _0x512a4d[_0x57a8c1['shift']()],_0x512a4d[_0x52316c+'\x20']=_0xa65acd;

}var _0x57a8c1=[];
return _0x512a4d;

},_0x42b4dd=function(_0x40b262){
return _0x40b262[_0x55bc26]=!0x0,_0x40b262;

},_0x1d8770=function(_0x4dfcb0){
var _0x3f2617=_0x21afe8['createElement']('fieldset');
try{
return!!_0x4dfcb0(_0x3f2617);

}catch(_0x11a4cc){
return!0x1;

}finally{
_0x3f2617['parentNode']&&_0x3f2617['parentNode']['removeChild'](_0x3f2617);

}
},_0xdbe29=function(_0x1f378,_0x4fca26){
for(var _0x1a0dff=_0x1f378['split']('|'),_0x562890=_0x1a0dff['length'];
_0x562890--;
)_0x30d8d9['attrHandle'][_0x1a0dff[_0x562890]]=_0x4fca26;

},_0x35402f=function(_0xbdead1,_0x4d18b4){
var _0x5a692c=_0x4d18b4&&_0xbdead1,_0x3b5551=_0x5a692c&&0x1===_0xbdead1['nodeType']&&0x1===_0x4d18b4['nodeType']&&_0xbdead1['sourceIndex']-_0x4d18b4['sourceIndex'];
if(_0x3b5551)return _0x3b5551;
if(_0x5a692c)for(;
_0x5a692c=_0x5a692c['nextSibling'];
)if(_0x5a692c===_0x4d18b4)return-0x1;
return _0xbdead1?0x1:-0x1;

},_0x550b0c=function(_0x340ee8){
return function(_0x55b8a5){
return'input'===_0x55b8a5['nodeName']['toLowerCase']()&&_0x55b8a5['type']===_0x340ee8;

};

},_0x32302a=function(_0x2aa126){
return function(_0x4c98e4){
var _0x2f6b6e=_0x4c98e4['nodeName']['toLowerCase']();
return('input'===_0x2f6b6e||'button'===_0x2f6b6e)&&_0x4c98e4['type']===_0x2aa126;

};

},_0x2d31d3=function(_0x30c325){
return function(_0x59c506){
return'form'in _0x59c506?_0x59c506['parentNode']&&!0x1===_0x59c506['disabled']?'label'in _0x59c506?'label'in _0x59c506['parentNode']?_0x59c506['parentNode']['disabled']===_0x30c325:_0x59c506['disabled']===_0x30c325:_0x59c506['isDisabled']===_0x30c325||_0x59c506['isDisabled']!==!_0x30c325&&_0x4b2983(_0x59c506)===_0x30c325:_0x59c506['disabled']===_0x30c325:'label'in _0x59c506&&_0x59c506['disabled']===_0x30c325;

};

},_0x3bfe6c=function(_0x3b9ace){
return _0x42b4dd(function(_0x228dd2){
return _0x228dd2=+_0x228dd2,_0x42b4dd(function(_0x17cb32,_0x19d9b5){
for(var _0x481ca4,_0x105e38=_0x3b9ace([],_0x17cb32['length'],_0x228dd2),_0x482fac=_0x105e38['length'];
_0x482fac--;
)_0x17cb32[_0x481ca4=_0x105e38[_0x482fac]]&&(_0x17cb32[_0x481ca4]=!(_0x19d9b5[_0x481ca4]=_0x17cb32[_0x481ca4]));

});

});

},_0x318d14=function(_0x4fe7fa){
return _0x4fe7fa&&'undefined'!=typeof _0x4fe7fa['getElementsByTagName']&&_0x4fe7fa;

},_0x86cc5f=function(){

},_0x46e8e3=function(_0x5c0bc8){
for(var _0x44ee2b=0x0,_0x257e56=_0x5c0bc8['length'],_0x7b2f13='';
_0x44ee2b<_0x257e56;
_0x44ee2b++)_0x7b2f13+=_0x5c0bc8[_0x44ee2b]['value'];
return _0x7b2f13;

},_0x40e214=function(_0x3e4227,_0x114c05,_0x41a1b7){
var _0x57df78=_0x114c05['dir'],_0x4e1054=_0x114c05['next'],_0x452ef6=_0x4e1054||_0x57df78,_0x394658=_0x41a1b7&&'parentNode'===_0x452ef6,_0x544742=_0x2a9f79++;
return _0x114c05['first']?function(_0x44736c,_0x4272d5,_0x3aefa5){
for(;
_0x44736c=_0x44736c[_0x57df78];
)if(0x1===_0x44736c['nodeType']||_0x394658)return _0x3e4227(_0x44736c,_0x4272d5,_0x3aefa5);
return!0x1;

}:function(_0x1aa7ee,_0x3826cb,_0x243c0c){
var _0x2e96ac,_0x86ac6,_0x167c22,_0x51a6fd=[_0x5dd5d6,_0x544742];
if(_0x243c0c)for(;
_0x1aa7ee=_0x1aa7ee[_0x57df78];
){
if((0x1===_0x1aa7ee['nodeType']||_0x394658)&&_0x3e4227(_0x1aa7ee,_0x3826cb,_0x243c0c))return!0x0;

}else for(;
_0x1aa7ee=_0x1aa7ee[_0x57df78];
)if(0x1===_0x1aa7ee['nodeType']||_0x394658)if(_0x167c22=_0x1aa7ee[_0x55bc26]||(_0x1aa7ee[_0x55bc26]={

}),_0x86ac6=_0x167c22[_0x1aa7ee['uniqueID']]||(_0x167c22[_0x1aa7ee['uniqueID']]={

}),_0x4e1054&&_0x4e1054===_0x1aa7ee['nodeName']['toLowerCase']())_0x1aa7ee=_0x1aa7ee[_0x57df78]||_0x1aa7ee;
else{
if((_0x2e96ac=_0x86ac6[_0x452ef6])&&_0x2e96ac[0x0]===_0x5dd5d6&&_0x2e96ac[0x1]===_0x544742)return _0x51a6fd[0x2]=_0x2e96ac[0x2];
if(_0x86ac6[_0x452ef6]=_0x51a6fd,_0x51a6fd[0x2]=_0x3e4227(_0x1aa7ee,_0x3826cb,_0x243c0c))return!0x0;

}return!0x1;

};

},_0x1045f6=function(_0x1037c1){
return 0x1<_0x1037c1['length']?function(_0x18706d,_0x325bd2,_0x21a84d){
for(var _0x42079b=_0x1037c1['length'];
_0x42079b--;
)if(!_0x1037c1[_0x42079b](_0x18706d,_0x325bd2,_0x21a84d))return!0x1;
return!0x0;

}:_0x1037c1[0x0];

},_0x2da0a2=function(_0xe94d50,_0x5ba5b0,_0x46ed47,_0x58c7d6,_0x57ca9c){
for(var _0xebf99f,_0x12caf9=[],_0x3e89e7=0x0,_0x3152c6=_0xe94d50['length'],_0x279595=null!=_0x5ba5b0;
_0x3e89e7<_0x3152c6;
_0x3e89e7++)(_0xebf99f=_0xe94d50[_0x3e89e7])&&(_0x46ed47&&!_0x46ed47(_0xebf99f,_0x58c7d6,_0x57ca9c)||(_0x12caf9['push'](_0xebf99f),_0x279595&&_0x5ba5b0['push'](_0x3e89e7)));
return _0x12caf9;

},_0x1747c6=function(_0x270df7,_0x14b01c,_0x399b1c,_0x1a88f6,_0x235605,_0x220157){
return _0x1a88f6&&!_0x1a88f6[_0x55bc26]&&(_0x1a88f6=_0x1747c6(_0x1a88f6)),_0x235605&&!_0x235605[_0x55bc26]&&(_0x235605=_0x1747c6(_0x235605,_0x220157)),_0x42b4dd(function(_0x2b0f94,_0x3df72a,_0x45efb9,_0xe3cd48){
var _0x40892c,_0x415cb7,_0x1bc2df=[],_0x1b9110=[],_0x1e69ca=_0x3df72a['length'],_0x11e656;
if(!(_0x11e656=_0x2b0f94)){
_0x11e656=_0x14b01c||'*';
for(var _0x367fc4=_0x45efb9['nodeType']?[_0x45efb9]:_0x45efb9,_0x264d85=[],_0x197d2c=0x0,_0x45e423=_0x367fc4['length'];
_0x197d2c<_0x45e423;
_0x197d2c++)_0x31e86f(_0x11e656,_0x367fc4[_0x197d2c],_0x264d85);
_0x11e656=_0x264d85;

}_0x11e656=!_0x270df7||!_0x2b0f94&&_0x14b01c?_0x11e656:_0x2da0a2(_0x11e656,_0x1bc2df,_0x270df7,_0x45efb9,_0xe3cd48);
_0x367fc4=_0x399b1c?_0x235605||(_0x2b0f94?_0x270df7:_0x1e69ca||_0x1a88f6)?[]:_0x3df72a:_0x11e656;
if(_0x399b1c&&_0x399b1c(_0x11e656,_0x367fc4,_0x45efb9,_0xe3cd48),_0x1a88f6){
_0x40892c=_0x2da0a2(_0x367fc4,_0x1b9110);
_0x1a88f6(_0x40892c,[],_0x45efb9,_0xe3cd48);
for(_0x45efb9=_0x40892c['length'];
_0x45efb9--;
)(_0x415cb7=_0x40892c[_0x45efb9])&&(_0x367fc4[_0x1b9110[_0x45efb9]]=!(_0x11e656[_0x1b9110[_0x45efb9]]=_0x415cb7));

}if(_0x2b0f94){
if(_0x235605||_0x270df7){
if(_0x235605){
_0x40892c=[];
for(_0x45efb9=_0x367fc4['length'];
_0x45efb9--;
)(_0x415cb7=_0x367fc4[_0x45efb9])&&_0x40892c['push'](_0x11e656[_0x45efb9]=_0x415cb7);
_0x235605(null,_0x367fc4=[],_0x40892c,_0xe3cd48);

}for(_0x45efb9=_0x367fc4['length'];
_0x45efb9--;
)(_0x415cb7=_0x367fc4[_0x45efb9])&&-0x1<(_0x40892c=_0x235605?_0x7744c7(_0x2b0f94,_0x415cb7):_0x1bc2df[_0x45efb9])&&(_0x2b0f94[_0x40892c]=!(_0x3df72a[_0x40892c]=_0x415cb7));

}
}else _0x367fc4=_0x2da0a2(_0x367fc4===_0x3df72a?_0x367fc4['splice'](_0x1e69ca,_0x367fc4['length']):_0x367fc4),_0x235605?_0x235605(null,_0x3df72a,_0x367fc4,_0xe3cd48):_0x60cd87['apply'](_0x3df72a,_0x367fc4);

});

},_0x2f269d=function(_0x1734f1){
var _0x62d2c7,_0x41da2d,_0x3bcdb2,_0x415b72=_0x1734f1['length'],_0x5eaef4=_0x30d8d9['relative'][_0x1734f1[0x0]['type']];
_0x41da2d=_0x5eaef4||_0x30d8d9['relative']['\x20'];
for(var _0x168cd4=_0x5eaef4?0x1:0x0,_0x15b4b5=_0x40e214(function(_0x4d88d6){
return _0x4d88d6===_0x62d2c7;

},_0x41da2d,!0x0),_0x530be8=_0x40e214(function(_0x4ac5aa){
return-0x1<_0x7744c7(_0x62d2c7,_0x4ac5aa);

},_0x41da2d,!0x0),_0x173f00=[function(_0x2a5a22,_0x1f4966,_0x6b0685){
_0x2a5a22=!_0x5eaef4&&(_0x6b0685||_0x1f4966!==_0x3b5ffa)||((_0x62d2c7=_0x1f4966)['nodeType']?_0x15b4b5(_0x2a5a22,_0x1f4966,_0x6b0685):_0x530be8(_0x2a5a22,_0x1f4966,_0x6b0685));
return _0x62d2c7=null,_0x2a5a22;

}];
_0x168cd4<_0x415b72;
_0x168cd4++)if(_0x41da2d=_0x30d8d9['relative'][_0x1734f1[_0x168cd4]['type']])_0x173f00=[_0x40e214(_0x1045f6(_0x173f00),_0x41da2d)];
else{
if(_0x41da2d=_0x30d8d9['filter'][_0x1734f1[_0x168cd4]['type']]['apply'](null,_0x1734f1[_0x168cd4]['matches']),_0x41da2d[_0x55bc26]){
for(_0x3bcdb2=++_0x168cd4;
_0x3bcdb2<_0x415b72&&!_0x30d8d9['relative'][_0x1734f1[_0x3bcdb2]['type']];
_0x3bcdb2++);
return _0x1747c6(0x1<_0x168cd4&&_0x1045f6(_0x173f00),0x1<_0x168cd4&&_0x46e8e3(_0x1734f1['slice'](0x0,_0x168cd4-0x1)['concat']({
'value':'\x20'===_0x1734f1[_0x168cd4-0x2]['type']?'*':''
}))['replace'](_0x84ec84,'$1'),_0x41da2d,_0x168cd4<_0x3bcdb2&&_0x2f269d(_0x1734f1['slice'](_0x168cd4,_0x3bcdb2)),_0x3bcdb2<_0x415b72&&_0x2f269d(_0x1734f1=_0x1734f1['slice'](_0x3bcdb2)),_0x3bcdb2<_0x415b72&&_0x46e8e3(_0x1734f1));

}_0x173f00['push'](_0x41da2d);

}return _0x1045f6(_0x173f00);

},_0xb86ca4,_0x2cf030,_0x30d8d9,_0x59c758,_0x25c25d,_0x18296e,_0x5f4e9a,_0x190403,_0x3b5ffa,_0x5cd0e7,_0xf06860,_0xe93f1b,_0x21afe8,_0x19f503,_0x301f1c,_0x2a907f,_0x5842b3,_0x1cff8c,_0xe1224a,_0x55bc26='sizzle'+0x1*new Date(),_0x24fde3=_0x520a45['document'],_0x5dd5d6=0x0,_0x2a9f79=0x0,_0x167634=_0xd97a09(),_0xdad3b2=_0xd97a09(),_0xbd7a8f=_0xd97a09(),_0x324673=function(_0x430aef,_0x33d4ed){
return _0x430aef===_0x33d4ed&&(_0xf06860=!0x0),0x0;

},_0xfafaa7={

}['hasOwnProperty'],_0x4b5d8a=[],_0x45b971=_0x4b5d8a['pop'],_0x483c25=_0x4b5d8a['push'],_0x60cd87=_0x4b5d8a['push'],_0x474f61=_0x4b5d8a['slice'],_0x7744c7=function(_0x3bc53f,_0x514dc4){
for(var _0x2ed2f8=0x0,_0x50fe4f=_0x3bc53f['length'];
_0x2ed2f8<_0x50fe4f;
_0x2ed2f8++)if(_0x3bc53f[_0x2ed2f8]===_0x514dc4)return _0x2ed2f8;
return-0x1;

},_0x32093f=/[\x20\t\r\n\f]+/g,_0x84ec84=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x30b42f=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0xd2c96b=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x5d4c67=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x5e320d=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x5f5427=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x40c004={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x2f6333=/^(?:input|select|textarea|button)$/i,_0x529c38=/^h\d$/i,_0x34f9da=/^[^{
]+\{
\s*\[native \w/,_0x203d3f=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x3283c7=/[+~]/,_0x38ab87=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x91ad41=function(_0xa945a9,_0x59a88e,_0x122145){
_0xa945a9='0x'+_0x59a88e-0x10000;
return _0xa945a9!==_0xa945a9||_0x122145?_0x59a88e:0x0>_0xa945a9?String['fromCharCode'](_0xa945a9+0x10000):String['fromCharCode'](_0xa945a9>>0xa|0xd800,0x3ff&_0xa945a9|0xdc00);

},_0xf278a1=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x582f90=function(_0x1a4b73,_0x1336a6){
return _0x1336a6?' '===_0x1a4b73?'�':_0x1a4b73['slice'](0x0,-0x1)+'\x5c'+_0x1a4b73['charCodeAt'](_0x1a4b73['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x1a4b73;

},_0x27c83a=function(){
_0xe93f1b();

},_0x4b2983=_0x40e214(function(_0x2f44c5){
return!0x0===_0x2f44c5['disabled']&&('form'in _0x2f44c5||'label'in _0x2f44c5);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x60cd87['apply'](_0x4b5d8a=_0x474f61['call'](_0x24fde3['childNodes']),_0x24fde3['childNodes']),_0x4b5d8a[_0x24fde3['childNodes']['length']]['nodeType'];

}catch(_0x699df6){
_0x60cd87={
'apply':_0x4b5d8a['length']?function(_0x13ee76,_0x54367c){
_0x483c25['apply'](_0x13ee76,_0x474f61['call'](_0x54367c));

}:function(_0x2d1057,_0x2d584f){
for(var _0x38e4df=_0x2d1057['length'],_0x477730=0x0;
_0x2d1057[_0x38e4df++]=_0x2d584f[_0x477730++];
);
_0x2d1057['length']=_0x38e4df-0x1;

}
};

}_0x2cf030=_0x31e86f['support']={

};
_0x25c25d=_0x31e86f['isXML']=function(_0x1e764a){
_0x1e764a=_0x1e764a&&(_0x1e764a['ownerDocument']||_0x1e764a)['documentElement'];
return!!_0x1e764a&&'HTML'!==_0x1e764a['nodeName'];

};
_0xe93f1b=_0x31e86f['setDocument']=function(_0x17c7ee){
var _0xc66fd0,_0x4b7ab7;
_0x17c7ee=_0x17c7ee?_0x17c7ee['ownerDocument']||_0x17c7ee:_0x24fde3;
return _0x17c7ee!==_0x21afe8&&0x9===_0x17c7ee['nodeType']&&_0x17c7ee['documentElement']?(_0x21afe8=_0x17c7ee,_0x19f503=_0x21afe8['documentElement'],_0x301f1c=!_0x25c25d(_0x21afe8),_0x24fde3!==_0x21afe8&&(_0x4b7ab7=_0x21afe8['defaultView'])&&_0x4b7ab7['top']!==_0x4b7ab7&&(_0x4b7ab7['addEventListener']?_0x4b7ab7['addEventListener']('unload',_0x27c83a,!0x1):_0x4b7ab7['attachEvent']&&_0x4b7ab7['attachEvent']('onunload',_0x27c83a)),_0x2cf030['attributes']=_0x1d8770(function(_0x34240b){
return _0x34240b['className']='i',!_0x34240b['getAttribute']('className');

}),_0x2cf030['getElementsByTagName']=_0x1d8770(function(_0x5514a5){
return _0x5514a5['appendChild'](_0x21afe8['createComment']('')),!_0x5514a5['getElementsByTagName']('*')['length'];

}),_0x2cf030['getElementsByClassName']=_0x34f9da['test'](_0x21afe8['getElementsByClassName']),_0x2cf030['getById']=_0x1d8770(function(_0x36de5d){
return _0x19f503['appendChild'](_0x36de5d)['id']=_0x55bc26,!_0x21afe8['getElementsByName']||!_0x21afe8['getElementsByName'](_0x55bc26)['length'];

}),_0x2cf030['getById']?(_0x30d8d9['filter']['ID']=function(_0x4d7d5e){
var _0x42e714=_0x4d7d5e['replace'](_0x38ab87,_0x91ad41);
return function(_0x130b68){
return _0x130b68['getAttribute']('id')===_0x42e714;

};

},_0x30d8d9['find']['ID']=function(_0x1e2244,_0xeb17e9){
if('undefined'!=typeof _0xeb17e9['getElementById']&&_0x301f1c){
var _0x4191db=_0xeb17e9['getElementById'](_0x1e2244);
return _0x4191db?[_0x4191db]:[];

}
}):(_0x30d8d9['filter']['ID']=function(_0xc0c20e){
var _0x13c1da=_0xc0c20e['replace'](_0x38ab87,_0x91ad41);
return function(_0x1d9e79){
return(_0x1d9e79='undefined'!=typeof _0x1d9e79['getAttributeNode']&&_0x1d9e79['getAttributeNode']('id'))&&_0x1d9e79['value']===_0x13c1da;

};

},_0x30d8d9['find']['ID']=function(_0x4278a5,_0xcc8fbd){
if('undefined'!=typeof _0xcc8fbd['getElementById']&&_0x301f1c){
var _0x403578,_0x4a0b3d,_0xb3c723,_0x10244c=_0xcc8fbd['getElementById'](_0x4278a5);
if(_0x10244c){
if(_0x403578=_0x10244c['getAttributeNode']('id'),_0x403578&&_0x403578['value']===_0x4278a5)return[_0x10244c];
_0xb3c723=_0xcc8fbd['getElementsByName'](_0x4278a5);
for(_0x4a0b3d=0x0;
_0x10244c=_0xb3c723[_0x4a0b3d++];
)if(_0x403578=_0x10244c['getAttributeNode']('id'),_0x403578&&_0x403578['value']===_0x4278a5)return[_0x10244c];

}return[];

}
}),_0x30d8d9['find']['TAG']=_0x2cf030['getElementsByTagName']?function(_0x15d709,_0x334d59){
return'undefined'!=typeof _0x334d59['getElementsByTagName']?_0x334d59['getElementsByTagName'](_0x15d709):_0x2cf030['qsa']?_0x334d59['querySelectorAll'](_0x15d709):void 0x0;

}:function(_0x61259d,_0x40a677){
var _0x11bc47,_0x5abe68=[],_0x212125=0x0,_0x28b913=_0x40a677['getElementsByTagName'](_0x61259d);
if('*'===_0x61259d){
for(;
_0x11bc47=_0x28b913[_0x212125++];
)0x1===_0x11bc47['nodeType']&&_0x5abe68['push'](_0x11bc47);
return _0x5abe68;

}return _0x28b913;

},_0x30d8d9['find']['CLASS']=_0x2cf030['getElementsByClassName']&&function(_0x1417ff,_0x4eeb83){
if('undefined'!=typeof _0x4eeb83['getElementsByClassName']&&_0x301f1c)return _0x4eeb83['getElementsByClassName'](_0x1417ff);

},_0x5842b3=[],_0x2a907f=[],(_0x2cf030['qsa']=_0x34f9da['test'](_0x21afe8['querySelectorAll']))&&(_0x1d8770(function(_0x37a459){
_0x19f503['appendChild'](_0x37a459)['innerHTML']='<a\x20id=\x27'+_0x55bc26+'\x27></a><select\x20id=\x27'+_0x55bc26+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x37a459['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x2a907f['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x37a459['querySelectorAll']('[selected]')['length']||_0x2a907f['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x37a459['querySelectorAll']('[id~='+_0x55bc26+'-]')['length']||_0x2a907f['push']('~=');
_0x37a459['querySelectorAll'](':checked')['length']||_0x2a907f['push'](':checked');
_0x37a459['querySelectorAll']('a#'+_0x55bc26+'+*')['length']||_0x2a907f['push']('.#.+[+~]');

}),_0x1d8770(function(_0x29898c){
_0x29898c['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x530157=_0x21afe8['createElement']('input');
_0x530157['setAttribute']('type','hidden');
_0x29898c['appendChild'](_0x530157)['setAttribute']('name','D');
_0x29898c['querySelectorAll']('[name=d]')['length']&&_0x2a907f['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x29898c['querySelectorAll'](':enabled')['length']&&_0x2a907f['push'](':enabled',':disabled');
_0x19f503['appendChild'](_0x29898c)['disabled']=!0x0;
0x2!==_0x29898c['querySelectorAll'](':disabled')['length']&&_0x2a907f['push'](':enabled',':disabled');
_0x29898c['querySelectorAll']('*,:x');
_0x2a907f['push'](',.*:');

})),(_0x2cf030['matchesSelector']=_0x34f9da['test'](_0x1cff8c=_0x19f503['matches']||_0x19f503['webkitMatchesSelector']||_0x19f503['mozMatchesSelector']||_0x19f503['oMatchesSelector']||_0x19f503['msMatchesSelector']))&&_0x1d8770(function(_0x27840b){
_0x2cf030['disconnectedMatch']=_0x1cff8c['call'](_0x27840b,'*');
_0x1cff8c['call'](_0x27840b,'[s!=\x27\x27]:x');
_0x5842b3['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x2a907f=_0x2a907f['length']&&RegExp(_0x2a907f['join']('|')),_0x5842b3=_0x5842b3['length']&&RegExp(_0x5842b3['join']('|')),_0xc66fd0=_0x34f9da['test'](_0x19f503['compareDocumentPosition']),_0xe1224a=_0xc66fd0||_0x34f9da['test'](_0x19f503['contains'])?function(_0x26f22e,_0x48869b){
var _0x328d90=0x9===_0x26f22e['nodeType']?_0x26f22e['documentElement']:_0x26f22e,_0x4ae56f=_0x48869b&&_0x48869b['parentNode'];
return _0x26f22e===_0x4ae56f||!(!_0x4ae56f||0x1!==_0x4ae56f['nodeType']||!(_0x328d90['contains']?_0x328d90['contains'](_0x4ae56f):_0x26f22e['compareDocumentPosition']&&0x10&_0x26f22e['compareDocumentPosition'](_0x4ae56f)));

}:function(_0x4bfef5,_0x3a819a){
if(_0x3a819a)for(;
_0x3a819a=_0x3a819a['parentNode'];
)if(_0x3a819a===_0x4bfef5)return!0x0;
return!0x1;

},_0x324673=_0xc66fd0?function(_0x4336bb,_0x1909cd){
if(_0x4336bb===_0x1909cd)return _0xf06860=!0x0,0x0;
var _0x293123=!_0x4336bb['compareDocumentPosition']-!_0x1909cd['compareDocumentPosition'];
return _0x293123?_0x293123:(_0x293123=(_0x4336bb['ownerDocument']||_0x4336bb)===(_0x1909cd['ownerDocument']||_0x1909cd)?_0x4336bb['compareDocumentPosition'](_0x1909cd):0x1,0x1&_0x293123||!_0x2cf030['sortDetached']&&_0x1909cd['compareDocumentPosition'](_0x4336bb)===_0x293123?_0x4336bb===_0x21afe8||_0x4336bb['ownerDocument']===_0x24fde3&&_0xe1224a(_0x24fde3,_0x4336bb)?-0x1:_0x1909cd===_0x21afe8||_0x1909cd['ownerDocument']===_0x24fde3&&_0xe1224a(_0x24fde3,_0x1909cd)?0x1:_0x5cd0e7?_0x7744c7(_0x5cd0e7,_0x4336bb)-_0x7744c7(_0x5cd0e7,_0x1909cd):0x0:0x4&_0x293123?-0x1:0x1);

}:function(_0x15468f,_0x1cdf3c){
if(_0x15468f===_0x1cdf3c)return _0xf06860=!0x0,0x0;
var _0x216686,_0x40e76e=0x0;
_0x216686=_0x15468f['parentNode'];
var _0x37289a=_0x1cdf3c['parentNode'],_0x187a34=[_0x15468f],_0x5ca666=[_0x1cdf3c];
if(!_0x216686||!_0x37289a)return _0x15468f===_0x21afe8?-0x1:_0x1cdf3c===_0x21afe8?0x1:_0x216686?-0x1:_0x37289a?0x1:_0x5cd0e7?_0x7744c7(_0x5cd0e7,_0x15468f)-_0x7744c7(_0x5cd0e7,_0x1cdf3c):0x0;
if(_0x216686===_0x37289a)return _0x35402f(_0x15468f,_0x1cdf3c);
for(_0x216686=_0x15468f;
_0x216686=_0x216686['parentNode'];
)_0x187a34['unshift'](_0x216686);
for(_0x216686=_0x1cdf3c;
_0x216686=_0x216686['parentNode'];
)_0x5ca666['unshift'](_0x216686);
for(;
_0x187a34[_0x40e76e]===_0x5ca666[_0x40e76e];
)_0x40e76e++;
return _0x40e76e?_0x35402f(_0x187a34[_0x40e76e],_0x5ca666[_0x40e76e]):_0x187a34[_0x40e76e]===_0x24fde3?-0x1:_0x5ca666[_0x40e76e]===_0x24fde3?0x1:0x0;

},_0x21afe8):_0x21afe8;

};
_0x31e86f['matches']=function(_0x53104d,_0x17d79e){
return _0x31e86f(_0x53104d,null,null,_0x17d79e);

};
_0x31e86f['matchesSelector']=function(_0xa584f7,_0xf4e7b0){
if((_0xa584f7['ownerDocument']||_0xa584f7)!==_0x21afe8&&_0xe93f1b(_0xa584f7),_0xf4e7b0=_0xf4e7b0['replace'](_0x5d4c67,'=\x27$1\x27]'),_0x2cf030['matchesSelector']&&_0x301f1c&&!_0xbd7a8f[_0xf4e7b0+'\x20']&&(!_0x5842b3||!_0x5842b3['test'](_0xf4e7b0))&&(!_0x2a907f||!_0x2a907f['test'](_0xf4e7b0)))try{
var _0x32132d=_0x1cff8c['call'](_0xa584f7,_0xf4e7b0);
if(_0x32132d||_0x2cf030['disconnectedMatch']||_0xa584f7['document']&&0xb!==_0xa584f7['document']['nodeType'])return _0x32132d;

}catch(_0x386eaa){

}return 0x0<_0x31e86f(_0xf4e7b0,_0x21afe8,null,[_0xa584f7])['length'];

};
_0x31e86f['contains']=function(_0x571c62,_0x12a810){
return(_0x571c62['ownerDocument']||_0x571c62)!==_0x21afe8&&_0xe93f1b(_0x571c62),_0xe1224a(_0x571c62,_0x12a810);

};
_0x31e86f['attr']=function(_0x1f053c,_0x1bcc38){
(_0x1f053c['ownerDocument']||_0x1f053c)!==_0x21afe8&&_0xe93f1b(_0x1f053c);
var _0x265ca4=_0x30d8d9['attrHandle'][_0x1bcc38['toLowerCase']()],_0x265ca4=_0x265ca4&&_0xfafaa7['call'](_0x30d8d9['attrHandle'],_0x1bcc38['toLowerCase']())?_0x265ca4(_0x1f053c,_0x1bcc38,!_0x301f1c):void 0x0;
return void 0x0!==_0x265ca4?_0x265ca4:_0x2cf030['attributes']||!_0x301f1c?_0x1f053c['getAttribute'](_0x1bcc38):(_0x265ca4=_0x1f053c['getAttributeNode'](_0x1bcc38))&&_0x265ca4['specified']?_0x265ca4['value']:null;

};
_0x31e86f['escape']=function(_0x11c0da){
return(_0x11c0da+'')['replace'](_0xf278a1,_0x582f90);

};
_0x31e86f['error']=function(_0x33da95){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x33da95);

};
_0x31e86f['uniqueSort']=function(_0x3139f9){
var _0x57a248,_0x4268a5=[],_0x4379ee=0x0,_0x3b968b=0x0;
if(_0xf06860=!_0x2cf030['detectDuplicates'],_0x5cd0e7=!_0x2cf030['sortStable']&&_0x3139f9['slice'](0x0),_0x3139f9['sort'](_0x324673),_0xf06860){
for(;
_0x57a248=_0x3139f9[_0x3b968b++];
)_0x57a248===_0x3139f9[_0x3b968b]&&(_0x4379ee=_0x4268a5['push'](_0x3b968b));
for(;
_0x4379ee--;
)_0x3139f9['splice'](_0x4268a5[_0x4379ee],0x1);

}return _0x5cd0e7=null,_0x3139f9;

};
_0x59c758=_0x31e86f['getText']=function(_0x5b9211){
var _0x54c3f2,_0x1fd9b3='',_0x5f0560=0x0;
if(_0x54c3f2=_0x5b9211['nodeType'])if(0x1===_0x54c3f2||0x9===_0x54c3f2||0xb===_0x54c3f2){
if('string'==typeof _0x5b9211['textContent'])return _0x5b9211['textContent'];
for(_0x5b9211=_0x5b9211['firstChild'];
_0x5b9211;
_0x5b9211=_0x5b9211['nextSibling'])_0x1fd9b3+=_0x59c758(_0x5b9211);

}else{
if(0x3===_0x54c3f2||0x4===_0x54c3f2)return _0x5b9211['nodeValue'];

}else for(;
_0x54c3f2=_0x5b9211[_0x5f0560++];
)_0x1fd9b3+=_0x59c758(_0x54c3f2);
return _0x1fd9b3;

};
_0x30d8d9=_0x31e86f['selectors']={
'cacheLength':0x32,'createPseudo':_0x42b4dd,'match':_0x40c004,'attrHandle':{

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
'ATTR':function(_0x59c606){
return _0x59c606[0x1]=_0x59c606[0x1]['replace'](_0x38ab87,_0x91ad41),_0x59c606[0x3]=(_0x59c606[0x3]||_0x59c606[0x4]||_0x59c606[0x5]||'')['replace'](_0x38ab87,_0x91ad41),'~='===_0x59c606[0x2]&&(_0x59c606[0x3]='\x20'+_0x59c606[0x3]+'\x20'),_0x59c606['slice'](0x0,0x4);

},'CHILD':function(_0x375d8e){
return _0x375d8e[0x1]=_0x375d8e[0x1]['toLowerCase'](),'nth'===_0x375d8e[0x1]['slice'](0x0,0x3)?(_0x375d8e[0x3]||_0x31e86f['error'](_0x375d8e[0x0]),_0x375d8e[0x4]=+(_0x375d8e[0x4]?_0x375d8e[0x5]+(_0x375d8e[0x6]||0x1):0x2*('even'===_0x375d8e[0x3]||'odd'===_0x375d8e[0x3])),_0x375d8e[0x5]=+(_0x375d8e[0x7]+_0x375d8e[0x8]||'odd'===_0x375d8e[0x3])):_0x375d8e[0x3]&&_0x31e86f['error'](_0x375d8e[0x0]),_0x375d8e;

},'PSEUDO':function(_0x2c3763){
var _0x4f5499,_0x51ff33=!_0x2c3763[0x6]&&_0x2c3763[0x2];
return _0x40c004['CHILD']['test'](_0x2c3763[0x0])?null:(_0x2c3763[0x3]?_0x2c3763[0x2]=_0x2c3763[0x4]||_0x2c3763[0x5]||'':_0x51ff33&&_0x5e320d['test'](_0x51ff33)&&(_0x4f5499=_0x18296e(_0x51ff33,!0x0))&&(_0x4f5499=_0x51ff33['indexOf'](')',_0x51ff33['length']-_0x4f5499)-_0x51ff33['length'])&&(_0x2c3763[0x0]=_0x2c3763[0x0]['slice'](0x0,_0x4f5499),_0x2c3763[0x2]=_0x51ff33['slice'](0x0,_0x4f5499)),_0x2c3763['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x399f9f){
var _0x5edaeb=_0x399f9f['replace'](_0x38ab87,_0x91ad41)['toLowerCase']();
return'*'===_0x399f9f?function(){
return!0x0;

}:function(_0x3dd3a4){
return _0x3dd3a4['nodeName']&&_0x3dd3a4['nodeName']['toLowerCase']()===_0x5edaeb;

};

},'CLASS':function(_0x5d42e7){
var _0x2216e3=_0x167634[_0x5d42e7+'\x20'];
return _0x2216e3||(_0x2216e3=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x5d42e7+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x167634(_0x5d42e7,function(_0x51a8b8){
return _0x2216e3['test']('string'==typeof _0x51a8b8['className']&&_0x51a8b8['className']||'undefined'!=typeof _0x51a8b8['getAttribute']&&_0x51a8b8['getAttribute']('class')||'');

});

},'ATTR':function(_0x481602,_0xfd461e,_0x3ac32e){
return function(_0x3112c0){
_0x3112c0=_0x31e86f['attr'](_0x3112c0,_0x481602);
return null==_0x3112c0?'!='===_0xfd461e:!_0xfd461e||(_0x3112c0+='','='===_0xfd461e?_0x3112c0===_0x3ac32e:'!='===_0xfd461e?_0x3112c0!==_0x3ac32e:'^='===_0xfd461e?_0x3ac32e&&0x0===_0x3112c0['indexOf'](_0x3ac32e):'*='===_0xfd461e?_0x3ac32e&&-0x1<_0x3112c0['indexOf'](_0x3ac32e):'$='===_0xfd461e?_0x3ac32e&&_0x3112c0['slice'](-_0x3ac32e['length'])===_0x3ac32e:'~='===_0xfd461e?-0x1<('\x20'+_0x3112c0['replace'](_0x32093f,'\x20')+'\x20')['indexOf'](_0x3ac32e):'|='===_0xfd461e&&(_0x3112c0===_0x3ac32e||_0x3112c0['slice'](0x0,_0x3ac32e['length']+0x1)===_0x3ac32e+'-'));

};

},'CHILD':function(_0x128aeb,_0x3eceb7,_0x50ab5e,_0x48535e,_0x13b003){
var _0x40787e='nth'!==_0x128aeb['slice'](0x0,0x3),_0x413e8c='last'!==_0x128aeb['slice'](-0x4),_0x2a23f1='of-type'===_0x3eceb7;
return 0x1===_0x48535e&&0x0===_0x13b003?function(_0x45bf08){
return!!_0x45bf08['parentNode'];

}:function(_0x4118f4,_0x3a7251,_0xe6d5f){
var _0x1f0773,_0x83e37,_0x4f494b,_0x2528a7,_0x1ddcec,_0x3b27eb;
_0x3a7251=_0x40787e!==_0x413e8c?'nextSibling':'previousSibling';
var _0x337216=_0x4118f4['parentNode'],_0x20a8f9=_0x2a23f1&&_0x4118f4['nodeName']['toLowerCase']();
_0xe6d5f=!_0xe6d5f&&!_0x2a23f1;
var _0x354ec1=!0x1;
if(_0x337216){
if(_0x40787e){
for(;
_0x3a7251;
){
for(_0x2528a7=_0x4118f4;
_0x2528a7=_0x2528a7[_0x3a7251];
)if(_0x2a23f1?_0x2528a7['nodeName']['toLowerCase']()===_0x20a8f9:0x1===_0x2528a7['nodeType'])return!0x1;
_0x3b27eb=_0x3a7251='only'===_0x128aeb&&!_0x3b27eb&&'nextSibling';

}return!0x0;

}if(_0x3b27eb=[_0x413e8c?_0x337216['firstChild']:_0x337216['lastChild']],_0x413e8c&&_0xe6d5f){
_0x2528a7=_0x337216;
_0x4f494b=_0x2528a7[_0x55bc26]||(_0x2528a7[_0x55bc26]={

});
_0x83e37=_0x4f494b[_0x2528a7['uniqueID']]||(_0x4f494b[_0x2528a7['uniqueID']]={

});
_0x1f0773=_0x83e37[_0x128aeb]||[];
_0x354ec1=(_0x1ddcec=_0x1f0773[0x0]===_0x5dd5d6&&_0x1f0773[0x1])&&_0x1f0773[0x2];
for(_0x2528a7=_0x1ddcec&&_0x337216['childNodes'][_0x1ddcec];
_0x2528a7=++_0x1ddcec&&_0x2528a7&&_0x2528a7[_0x3a7251]||(_0x354ec1=_0x1ddcec=0x0)||_0x3b27eb['pop']();
)if(0x1===_0x2528a7['nodeType']&&++_0x354ec1&&_0x2528a7===_0x4118f4){
_0x83e37[_0x128aeb]=[_0x5dd5d6,_0x1ddcec,_0x354ec1];
break;

}
}else if(_0xe6d5f&&(_0x2528a7=_0x4118f4,_0x4f494b=_0x2528a7[_0x55bc26]||(_0x2528a7[_0x55bc26]={

}),_0x83e37=_0x4f494b[_0x2528a7['uniqueID']]||(_0x4f494b[_0x2528a7['uniqueID']]={

}),_0x1f0773=_0x83e37[_0x128aeb]||[],_0x1ddcec=_0x1f0773[0x0]===_0x5dd5d6&&_0x1f0773[0x1],_0x354ec1=_0x1ddcec),!0x1===_0x354ec1)for(;
(_0x2528a7=++_0x1ddcec&&_0x2528a7&&_0x2528a7[_0x3a7251]||(_0x354ec1=_0x1ddcec=0x0)||_0x3b27eb['pop']())&&(!(_0x2a23f1?_0x2528a7['nodeName']['toLowerCase']()===_0x20a8f9:0x1===_0x2528a7['nodeType'])||!++_0x354ec1||!(_0xe6d5f&&(_0x4f494b=_0x2528a7[_0x55bc26]||(_0x2528a7[_0x55bc26]={

}),_0x83e37=_0x4f494b[_0x2528a7['uniqueID']]||(_0x4f494b[_0x2528a7['uniqueID']]={

}),_0x83e37[_0x128aeb]=[_0x5dd5d6,_0x354ec1]),_0x2528a7===_0x4118f4));
);
return _0x354ec1-=_0x13b003,_0x354ec1===_0x48535e||0x0===_0x354ec1%_0x48535e&&0x0<=_0x354ec1/_0x48535e;

}
};

},'PSEUDO':function(_0x5d1ce2,_0x28f473){
var _0x2fa861,_0x4f2486=_0x30d8d9['pseudos'][_0x5d1ce2]||_0x30d8d9['setFilters'][_0x5d1ce2['toLowerCase']()]||_0x31e86f['error']('unsupported\x20pseudo:\x20'+_0x5d1ce2);
return _0x4f2486[_0x55bc26]?_0x4f2486(_0x28f473):0x1<_0x4f2486['length']?(_0x2fa861=[_0x5d1ce2,_0x5d1ce2,'',_0x28f473],_0x30d8d9['setFilters']['hasOwnProperty'](_0x5d1ce2['toLowerCase']())?_0x42b4dd(function(_0x1c20e8,_0x9a611e){
for(var _0x5c9417,_0x5b85ff=_0x4f2486(_0x1c20e8,_0x28f473),_0x316559=_0x5b85ff['length'];
_0x316559--;
)_0x5c9417=_0x7744c7(_0x1c20e8,_0x5b85ff[_0x316559]),_0x1c20e8[_0x5c9417]=!(_0x9a611e[_0x5c9417]=_0x5b85ff[_0x316559]);

}):function(_0x25d9f5){
return _0x4f2486(_0x25d9f5,0x0,_0x2fa861);

}):_0x4f2486;

}
},'pseudos':{
'not':_0x42b4dd(function(_0x4257a1){
var _0x4467e2=[],_0x577c78=[],_0x15820d=_0x5f4e9a(_0x4257a1['replace'](_0x84ec84,'$1'));
return _0x15820d[_0x55bc26]?_0x42b4dd(function(_0x9a80a5,_0x26b0f7,_0x15023d,_0x492955){
var _0x28f3a0;
_0x15023d=_0x15820d(_0x9a80a5,null,_0x492955,[]);
for(_0x492955=_0x9a80a5['length'];
_0x492955--;
)(_0x28f3a0=_0x15023d[_0x492955])&&(_0x9a80a5[_0x492955]=!(_0x26b0f7[_0x492955]=_0x28f3a0));

}):function(_0x5467ba,_0xfb1173,_0x467721){
return _0x4467e2[0x0]=_0x5467ba,_0x15820d(_0x4467e2,null,_0x467721,_0x577c78),_0x4467e2[0x0]=null,!_0x577c78['pop']();

};

}),'has':_0x42b4dd(function(_0x460c4d){
return function(_0x5e06ad){
return 0x0<_0x31e86f(_0x460c4d,_0x5e06ad)['length'];

};

}),'contains':_0x42b4dd(function(_0x241d51){
return _0x241d51=_0x241d51['replace'](_0x38ab87,_0x91ad41),function(_0x32eafe){
return-0x1<(_0x32eafe['textContent']||_0x32eafe['innerText']||_0x59c758(_0x32eafe))['indexOf'](_0x241d51);

};

}),'lang':_0x42b4dd(function(_0x6b0406){
return _0x5f5427['test'](_0x6b0406||'')||_0x31e86f['error']('unsupported\x20lang:\x20'+_0x6b0406),_0x6b0406=_0x6b0406['replace'](_0x38ab87,_0x91ad41)['toLowerCase'](),function(_0x1dc3b1){
var _0x14f229;
do if(_0x14f229=_0x301f1c?_0x1dc3b1['lang']:_0x1dc3b1['getAttribute']('xml:lang')||_0x1dc3b1['getAttribute']('lang'))return _0x14f229=_0x14f229['toLowerCase'](),_0x14f229===_0x6b0406||0x0===_0x14f229['indexOf'](_0x6b0406+'-');
while((_0x1dc3b1=_0x1dc3b1['parentNode'])&&0x1===_0x1dc3b1['nodeType']);
return!0x1;

};

}),'target':function(_0x2608a2){
var _0x4e2dd2=_0x520a45['location']&&_0x520a45['location']['hash'];
return _0x4e2dd2&&_0x4e2dd2['slice'](0x1)===_0x2608a2['id'];

},'root':function(_0x4eaab3){
return _0x4eaab3===_0x19f503;

},'focus':function(_0x30a3fa){
return _0x30a3fa===_0x21afe8['activeElement']&&(!_0x21afe8['hasFocus']||_0x21afe8['hasFocus']())&&!(!_0x30a3fa['type']&&!_0x30a3fa['href']&&!~_0x30a3fa['tabIndex']);

},'enabled':_0x2d31d3(!0x1),'disabled':_0x2d31d3(!0x0),'checked':function(_0x49d439){
var _0x2b40fe=_0x49d439['nodeName']['toLowerCase']();
return'input'===_0x2b40fe&&!!_0x49d439['checked']||'option'===_0x2b40fe&&!!_0x49d439['selected'];

},'selected':function(_0x37f6b4){
return _0x37f6b4['parentNode']&&_0x37f6b4['parentNode']['selectedIndex'],!0x0===_0x37f6b4['selected'];

},'empty':function(_0x10dc3f){
for(_0x10dc3f=_0x10dc3f['firstChild'];
_0x10dc3f;
_0x10dc3f=_0x10dc3f['nextSibling'])if(0x6>_0x10dc3f['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x4776ce){
return!_0x30d8d9['pseudos']['empty'](_0x4776ce);

},'header':function(_0x3fd6a6){
return _0x529c38['test'](_0x3fd6a6['nodeName']);

},'input':function(_0x46fd43){
return _0x2f6333['test'](_0x46fd43['nodeName']);

},'button':function(_0x21a98f){
var _0x3a6a9e=_0x21a98f['nodeName']['toLowerCase']();
return'input'===_0x3a6a9e&&'button'===_0x21a98f['type']||'button'===_0x3a6a9e;

},'text':function(_0x52771a){
var _0x27d6a7;
return'input'===_0x52771a['nodeName']['toLowerCase']()&&'text'===_0x52771a['type']&&(null==(_0x27d6a7=_0x52771a['getAttribute']('type'))||'text'===_0x27d6a7['toLowerCase']());

},'first':_0x3bfe6c(function(){
return[0x0];

}),'last':_0x3bfe6c(function(_0x1471c3,_0x89aa30){
return[_0x89aa30-0x1];

}),'eq':_0x3bfe6c(function(_0x580b5b,_0x1d9333,_0x52d22a){
return[0x0>_0x52d22a?_0x52d22a+_0x1d9333:_0x52d22a];

}),'even':_0x3bfe6c(function(_0x16bed1,_0x1e713b){
for(var _0xe30326=0x0;
_0xe30326<_0x1e713b;
_0xe30326+=0x2)_0x16bed1['push'](_0xe30326);
return _0x16bed1;

}),'odd':_0x3bfe6c(function(_0x249a8e,_0x326130){
for(var _0x458e36=0x1;
_0x458e36<_0x326130;
_0x458e36+=0x2)_0x249a8e['push'](_0x458e36);
return _0x249a8e;

}),'lt':_0x3bfe6c(function(_0x3ada34,_0x1373c8,_0x3a3cac){
for(_0x1373c8=0x0>_0x3a3cac?_0x3a3cac+_0x1373c8:_0x3a3cac;
0x0<=--_0x1373c8;
)_0x3ada34['push'](_0x1373c8);
return _0x3ada34;

}),'gt':_0x3bfe6c(function(_0x23ad74,_0xd62785,_0x16165e){
for(_0x16165e=0x0>_0x16165e?_0x16165e+_0xd62785:_0x16165e;
++_0x16165e<_0xd62785;
)_0x23ad74['push'](_0x16165e);
return _0x23ad74;

})
}
};
_0x30d8d9['pseudos']['nth']=_0x30d8d9['pseudos']['eq'];
for(_0xb86ca4 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x30d8d9['pseudos'][_0xb86ca4]=_0x550b0c(_0xb86ca4);
for(_0xb86ca4 in{
'submit':!0x0,'reset':!0x0
})_0x30d8d9['pseudos'][_0xb86ca4]=_0x32302a(_0xb86ca4);
_0x86cc5f['prototype']=_0x30d8d9['filters']=_0x30d8d9['pseudos'];
_0x30d8d9['setFilters']=new _0x86cc5f();
_0x18296e=_0x31e86f['tokenize']=function(_0x19a993,_0x25f516){
var _0x4ae814,_0x5e0878,_0x31653c,_0x46034f,_0x50a5d9,_0x265af3,_0x488dab;
if(_0x50a5d9=_0xdad3b2[_0x19a993+'\x20'])return _0x25f516?0x0:_0x50a5d9['slice'](0x0);
_0x50a5d9=_0x19a993;
_0x265af3=[];
for(_0x488dab=_0x30d8d9['preFilter'];
_0x50a5d9;
){
_0x4ae814&&!(_0x5e0878=_0x30b42f['exec'](_0x50a5d9))||(_0x5e0878&&(_0x50a5d9=_0x50a5d9['slice'](_0x5e0878[0x0]['length'])||_0x50a5d9),_0x265af3['push'](_0x31653c=[]));
_0x4ae814=!0x1;
(_0x5e0878=_0xd2c96b['exec'](_0x50a5d9))&&(_0x4ae814=_0x5e0878['shift'](),_0x31653c['push']({
'value':_0x4ae814,'type':_0x5e0878[0x0]['replace'](_0x84ec84,'\x20')
}),_0x50a5d9=_0x50a5d9['slice'](_0x4ae814['length']));
for(_0x46034f in _0x30d8d9['filter'])!(_0x5e0878=_0x40c004[_0x46034f]['exec'](_0x50a5d9))||_0x488dab[_0x46034f]&&!(_0x5e0878=_0x488dab[_0x46034f](_0x5e0878))||(_0x4ae814=_0x5e0878['shift'](),_0x31653c['push']({
'value':_0x4ae814,'type':_0x46034f,'matches':_0x5e0878
}),_0x50a5d9=_0x50a5d9['slice'](_0x4ae814['length']));
if(!_0x4ae814)break;

}return _0x25f516?_0x50a5d9['length']:_0x50a5d9?_0x31e86f['error'](_0x19a993):_0xdad3b2(_0x19a993,_0x265af3)['slice'](0x0);

};
_0x1ee8ee=(_0x5f4e9a=_0x31e86f['compile']=function(_0x3b85c5,_0x54f170){
var _0x183444,_0x22ab5e=[],_0x3396f6=[],_0x1e10a3=_0xbd7a8f[_0x3b85c5+'\x20'];
if(!_0x1e10a3){
_0x54f170||(_0x54f170=_0x18296e(_0x3b85c5));
for(_0x183444=_0x54f170['length'];
_0x183444--;
)_0x1e10a3=_0x2f269d(_0x54f170[_0x183444]),_0x1e10a3[_0x55bc26]?_0x22ab5e['push'](_0x1e10a3):_0x3396f6['push'](_0x1e10a3);
_0x183444=_0xbd7a8f;
var _0x5394ba=0x0<_0x22ab5e['length'],_0x15ec86=0x0<_0x3396f6['length'],_0x1e10a3=function(_0x5d1b82,_0xd7d648,_0x4e484c,_0x2a206f,_0x5c51d5){
var _0x33a670,_0x535160,_0x34e4f6,_0x2c835f=0x0,_0xb58008='0',_0xca5e13=_0x5d1b82&&[],_0x20dd00=[],_0x4deec8=_0x3b5ffa,_0x16a728=_0x5d1b82||_0x15ec86&&_0x30d8d9['find']['TAG']('*',_0x5c51d5),_0x549ce9=_0x5dd5d6+=null==_0x4deec8?0x1:Math['random']()||0.1,_0x381ff7=_0x16a728['length'];
for(_0x5c51d5&&(_0x3b5ffa=_0xd7d648===_0x21afe8||_0xd7d648||_0x5c51d5);
_0xb58008!==_0x381ff7&&null!=(_0x33a670=_0x16a728[_0xb58008]);
_0xb58008++){
if(_0x15ec86&&_0x33a670){
_0x535160=0x0;
for(_0xd7d648||_0x33a670['ownerDocument']===_0x21afe8||(_0xe93f1b(_0x33a670),_0x4e484c=!_0x301f1c);
_0x34e4f6=_0x3396f6[_0x535160++];
)if(_0x34e4f6(_0x33a670,_0xd7d648||_0x21afe8,_0x4e484c)){
_0x2a206f['push'](_0x33a670);
break;

}_0x5c51d5&&(_0x5dd5d6=_0x549ce9);

}_0x5394ba&&((_0x33a670=!_0x34e4f6&&_0x33a670)&&_0x2c835f--,_0x5d1b82&&_0xca5e13['push'](_0x33a670));

}if(_0x2c835f+=_0xb58008,_0x5394ba&&_0xb58008!==_0x2c835f){
for(_0x535160=0x0;
_0x34e4f6=_0x22ab5e[_0x535160++];
)_0x34e4f6(_0xca5e13,_0x20dd00,_0xd7d648,_0x4e484c);
if(_0x5d1b82){
if(0x0<_0x2c835f)for(;
_0xb58008--;
)_0xca5e13[_0xb58008]||_0x20dd00[_0xb58008]||(_0x20dd00[_0xb58008]=_0x45b971['call'](_0x2a206f));
_0x20dd00=_0x2da0a2(_0x20dd00);

}_0x60cd87['apply'](_0x2a206f,_0x20dd00);
_0x5c51d5&&!_0x5d1b82&&0x0<_0x20dd00['length']&&0x1<_0x2c835f+_0x22ab5e['length']&&_0x31e86f['uniqueSort'](_0x2a206f);

}return _0x5c51d5&&(_0x5dd5d6=_0x549ce9,_0x3b5ffa=_0x4deec8),_0xca5e13;

},_0x1e10a3=_0x5394ba?_0x42b4dd(_0x1e10a3):_0x1e10a3,_0x1e10a3=_0x183444(_0x3b85c5,_0x1e10a3);
_0x1e10a3['selector']=_0x3b85c5;

}return _0x1e10a3;

},_0x190403=_0x31e86f['select']=function(_0x19239b,_0x546caf,_0x27e033,_0x1ae8f5){
var _0x4407cb,_0x1a5ce0,_0x19c671,_0x299048,_0x317152,_0x1d9017='function'==typeof _0x19239b&&_0x19239b,_0x5e7229=!_0x1ae8f5&&_0x18296e(_0x19239b=_0x1d9017['selector']||_0x19239b);
if(_0x27e033=_0x27e033||[],0x1===_0x5e7229['length']){
if(_0x1a5ce0=_0x5e7229[0x0]=_0x5e7229[0x0]['slice'](0x0),0x2<_0x1a5ce0['length']&&'ID'===(_0x19c671=_0x1a5ce0[0x0])['type']&&0x9===_0x546caf['nodeType']&&_0x301f1c&&_0x30d8d9['relative'][_0x1a5ce0[0x1]['type']]){
if(_0x546caf=(_0x30d8d9['find']['ID'](_0x19c671['matches'][0x0]['replace'](_0x38ab87,_0x91ad41),_0x546caf)||[])[0x0],!_0x546caf)return _0x27e033;
_0x1d9017&&(_0x546caf=_0x546caf['parentNode']);
_0x19239b=_0x19239b['slice'](_0x1a5ce0['shift']()['value']['length']);

}for(_0x4407cb=_0x40c004['needsContext']['test'](_0x19239b)?0x0:_0x1a5ce0['length'];
_0x4407cb--&&!(_0x19c671=_0x1a5ce0[_0x4407cb],_0x30d8d9['relative'][_0x299048=_0x19c671['type']]);
)if((_0x317152=_0x30d8d9['find'][_0x299048])&&(_0x1ae8f5=_0x317152(_0x19c671['matches'][0x0]['replace'](_0x38ab87,_0x91ad41),_0x3283c7['test'](_0x1a5ce0[0x0]['type'])&&_0x318d14(_0x546caf['parentNode'])||_0x546caf))){
if(_0x1a5ce0['splice'](_0x4407cb,0x1),_0x19239b=_0x1ae8f5['length']&&_0x46e8e3(_0x1a5ce0),!_0x19239b)return _0x60cd87['apply'](_0x27e033,_0x1ae8f5),_0x27e033;
break;

}
}return(_0x1d9017||_0x5f4e9a(_0x19239b,_0x5e7229))(_0x1ae8f5,_0x546caf,!_0x301f1c,_0x27e033,!_0x546caf||_0x3283c7['test'](_0x19239b)&&_0x318d14(_0x546caf['parentNode'])||_0x546caf),_0x27e033;

},_0x2cf030['sortStable']=_0x55bc26['split']('')['sort'](_0x324673)['join']('')===_0x55bc26,_0x2cf030['detectDuplicates']=!!_0xf06860,_0xe93f1b(),_0x2cf030['sortDetached']=_0x1d8770(function(_0x1ccb56){
return 0x1&_0x1ccb56['compareDocumentPosition'](_0x21afe8['createElement']('fieldset'));

}),_0x1d8770(function(_0x25c8f2){
return _0x25c8f2['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x25c8f2['firstChild']['getAttribute']('href');

})||_0xdbe29('type|href|height|width',function(_0x21ce3e,_0x362f9c,_0x2e9b9d){
if(!_0x2e9b9d)return _0x21ce3e['getAttribute'](_0x362f9c,'type'===_0x362f9c['toLowerCase']()?0x1:0x2);

}),_0x2cf030['attributes']&&_0x1d8770(function(_0x4df091){
return _0x4df091['innerHTML']='<input/>',_0x4df091['firstChild']['setAttribute']('value',''),''===_0x4df091['firstChild']['getAttribute']('value');

})||_0xdbe29('value',function(_0x3e5350,_0x31fe8d,_0x31d8fa){
if(!_0x31d8fa&&'input'===_0x3e5350['nodeName']['toLowerCase']())return _0x3e5350['defaultValue'];

}),_0x1d8770(function(_0x52a995){
return null==_0x52a995['getAttribute']('disabled');

})||_0xdbe29('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x190dc8,_0x4985be,_0x225988){
var _0x4ac264;
if(!_0x225988)return!0x0===_0x190dc8[_0x4985be]?_0x4985be['toLowerCase']():(_0x4ac264=_0x190dc8['getAttributeNode'](_0x4985be))&&_0x4ac264['specified']?_0x4ac264['value']:null;

}),_0x31e86f);
_0x20abd5['find']=_0x1ee8ee;
_0x20abd5['expr']=_0x1ee8ee['selectors'];
_0x20abd5['expr'][':']=_0x20abd5['expr']['pseudos'];
_0x20abd5['uniqueSort']=_0x20abd5['unique']=_0x1ee8ee['uniqueSort'];
_0x20abd5['text']=_0x1ee8ee['getText'];
_0x20abd5['isXMLDoc']=_0x1ee8ee['isXML'];
_0x20abd5['contains']=_0x1ee8ee['contains'];
_0x20abd5['escapeSelector']=_0x1ee8ee['escape'];
var _0x1ea745=function(_0x10f286,_0x5c0cfa,_0x208b1b){
for(var _0x27368d=[],_0x16ed5a=void 0x0!==_0x208b1b;
(_0x10f286=_0x10f286[_0x5c0cfa])&&0x9!==_0x10f286['nodeType'];
)if(0x1===_0x10f286['nodeType']){
if(_0x16ed5a&&_0x20abd5(_0x10f286)['is'](_0x208b1b))break;
_0x27368d['push'](_0x10f286);

}return _0x27368d;

},_0x462f69=function(_0x308eed,_0x1c760e){
for(var _0xba2764=[];
_0x308eed;
_0x308eed=_0x308eed['nextSibling'])0x1===_0x308eed['nodeType']&&_0x308eed!==_0x1c760e&&_0xba2764['push'](_0x308eed);
return _0xba2764;

},_0x5309b7=_0x20abd5['expr']['match']['needsContext'],_0x45db8e=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x4ac7ff=/^.[^:#\[\.,]*$/;
_0x20abd5['filter']=function(_0x23e8ca,_0x43857f,_0x530313){
var _0x8fd65a=_0x43857f[0x0];
return _0x530313&&(_0x23e8ca=':not('+_0x23e8ca+')'),0x1===_0x43857f['length']&&0x1===_0x8fd65a['nodeType']?_0x20abd5['find']['matchesSelector'](_0x8fd65a,_0x23e8ca)?[_0x8fd65a]:[]:_0x20abd5['find']['matches'](_0x23e8ca,_0x20abd5['grep'](_0x43857f,function(_0x4d3eac){
return 0x1===_0x4d3eac['nodeType'];

}));

};
_0x20abd5['fn']['extend']({
'find':function(_0x5eabf7){
var _0x4b5197,_0x1748bb,_0x259433=this['length'],_0x418187=this;
if('string'!=typeof _0x5eabf7)return this['pushStack'](_0x20abd5(_0x5eabf7)['filter'](function(){
for(_0x4b5197=0x0;
_0x4b5197<_0x259433;
_0x4b5197++)if(_0x20abd5['contains'](_0x418187[_0x4b5197],this))return!0x0;

}));
_0x1748bb=this['pushStack']([]);
for(_0x4b5197=0x0;
_0x4b5197<_0x259433;
_0x4b5197++)_0x20abd5['find'](_0x5eabf7,_0x418187[_0x4b5197],_0x1748bb);
return 0x1<_0x259433?_0x20abd5['uniqueSort'](_0x1748bb):_0x1748bb;

},'filter':function(_0x47dfd9){
return this['pushStack'](_0x174ef7(this,_0x47dfd9||[],!0x1));

},'not':function(_0x2c2032){
return this['pushStack'](_0x174ef7(this,_0x2c2032||[],!0x0));

},'is':function(_0x3ad422){
return!!_0x174ef7(this,'string'==typeof _0x3ad422&&_0x5309b7['test'](_0x3ad422)?_0x20abd5(_0x3ad422):_0x3ad422||[],!0x1)['length'];

}
});
var _0x18e92e,_0x28b96b=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x20abd5['fn']['init']=function(_0x3760f5,_0x144728,_0x19c260){
var _0x179e83,_0x9b4160;
if(!_0x3760f5)return this;
if(_0x19c260=_0x19c260||_0x18e92e,'string'==typeof _0x3760f5){
if(_0x179e83='<'===_0x3760f5[0x0]&&'>'===_0x3760f5[_0x3760f5['length']-0x1]&&0x3<=_0x3760f5['length']?[null,_0x3760f5,null]:_0x28b96b['exec'](_0x3760f5),!_0x179e83||!_0x179e83[0x1]&&_0x144728)return!_0x144728||_0x144728['jquery']?(_0x144728||_0x19c260)['find'](_0x3760f5):this['constructor'](_0x144728)['find'](_0x3760f5);
if(_0x179e83[0x1]){
if(_0x144728=_0x144728 instanceof _0x20abd5?_0x144728[0x0]:_0x144728,_0x20abd5['merge'](this,_0x20abd5['parseHTML'](_0x179e83[0x1],_0x144728&&_0x144728['nodeType']?_0x144728['ownerDocument']||_0x144728:_0x53721e,!0x0)),_0x45db8e['test'](_0x179e83[0x1])&&_0x20abd5['isPlainObject'](_0x144728))for(_0x179e83 in _0x144728)_0x20abd5['isFunction'](this[_0x179e83])?this[_0x179e83](_0x144728[_0x179e83]):this['attr'](_0x179e83,_0x144728[_0x179e83]);
return this;

}return _0x9b4160=_0x53721e['getElementById'](_0x179e83[0x2]),_0x9b4160&&(this[0x0]=_0x9b4160,this['length']=0x1),this;

}return _0x3760f5['nodeType']?(this[0x0]=_0x3760f5,this['length']=0x1,this):_0x20abd5['isFunction'](_0x3760f5)?void 0x0!==_0x19c260['ready']?_0x19c260['ready'](_0x3760f5):_0x3760f5(_0x20abd5):_0x20abd5['makeArray'](_0x3760f5,this);

})['prototype']=_0x20abd5['fn'];
_0x18e92e=_0x20abd5(_0x53721e);
var _0x3685ef=/^(?:parents|prev(?:Until|All))/,_0x4c7119={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x20abd5['fn']['extend']({
'has':function(_0x3af432){
var _0x5b2f27=_0x20abd5(_0x3af432,this),_0x17bf16=_0x5b2f27['length'];
return this['filter'](function(){
for(var _0xcc8ab2=0x0;
_0xcc8ab2<_0x17bf16;
_0xcc8ab2++)if(_0x20abd5['contains'](this,_0x5b2f27[_0xcc8ab2]))return!0x0;

});

},'closest':function(_0x1b713a,_0x4ec39c){
var _0x28c2c3,_0x1d1f10=0x0,_0x4d39c4=this['length'],_0x1d653c=[],_0x506589='string'!=typeof _0x1b713a&&_0x20abd5(_0x1b713a);
if(!_0x5309b7['test'](_0x1b713a))for(;
_0x1d1f10<_0x4d39c4;
_0x1d1f10++)for(_0x28c2c3=this[_0x1d1f10];
_0x28c2c3&&_0x28c2c3!==_0x4ec39c;
_0x28c2c3=_0x28c2c3['parentNode'])if(0xb>_0x28c2c3['nodeType']&&(_0x506589?-0x1<_0x506589['index'](_0x28c2c3):0x1===_0x28c2c3['nodeType']&&_0x20abd5['find']['matchesSelector'](_0x28c2c3,_0x1b713a))){
_0x1d653c['push'](_0x28c2c3);
break;

}return this['pushStack'](0x1<_0x1d653c['length']?_0x20abd5['uniqueSort'](_0x1d653c):_0x1d653c);

},'index':function(_0x4e1717){
return _0x4e1717?'string'==typeof _0x4e1717?_0x3c2976['call'](_0x20abd5(_0x4e1717),this[0x0]):_0x3c2976['call'](this,_0x4e1717['jquery']?_0x4e1717[0x0]:_0x4e1717):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x2055b6,_0x1e0e82){
return this['pushStack'](_0x20abd5['uniqueSort'](_0x20abd5['merge'](this['get'](),_0x20abd5(_0x2055b6,_0x1e0e82))));

},'addBack':function(_0x5f15ea){
return this['add'](null==_0x5f15ea?this['prevObject']:this['prevObject']['filter'](_0x5f15ea));

}
});
_0x20abd5['each']({
'parent':function(_0x19ead0){
return(_0x19ead0=_0x19ead0['parentNode'])&&0xb!==_0x19ead0['nodeType']?_0x19ead0:null;

},'parents':function(_0x4a03fe){
return _0x1ea745(_0x4a03fe,'parentNode');

},'parentsUntil':function(_0xa661e5,_0x15529e,_0x2b2b49){
return _0x1ea745(_0xa661e5,'parentNode',_0x2b2b49);

},'next':function(_0x21d0d4){
return _0xd6542a(_0x21d0d4,'nextSibling');

},'prev':function(_0x29f4d2){
return _0xd6542a(_0x29f4d2,'previousSibling');

},'nextAll':function(_0x2ac622){
return _0x1ea745(_0x2ac622,'nextSibling');

},'prevAll':function(_0x177f92){
return _0x1ea745(_0x177f92,'previousSibling');

},'nextUntil':function(_0x4c656d,_0x1e9fc8,_0x1aee3f){
return _0x1ea745(_0x4c656d,'nextSibling',_0x1aee3f);

},'prevUntil':function(_0x4fe6da,_0x405c51,_0x13de77){
return _0x1ea745(_0x4fe6da,'previousSibling',_0x13de77);

},'siblings':function(_0x5c74fd){
return _0x462f69((_0x5c74fd['parentNode']||{

})['firstChild'],_0x5c74fd);

},'children':function(_0x526815){
return _0x462f69(_0x526815['firstChild']);

},'contents':function(_0x33063d){
return _0x310d5b(_0x33063d,'iframe')?_0x33063d['contentDocument']:(_0x310d5b(_0x33063d,'template')&&(_0x33063d=_0x33063d['content']||_0x33063d),_0x20abd5['merge']([],_0x33063d['childNodes']));

}
},function(_0x52e9f3,_0x2f2f46){
_0x20abd5['fn'][_0x52e9f3]=function(_0x15d7d8,_0x2f1736){
var _0x531e97=_0x20abd5['map'](this,_0x2f2f46,_0x15d7d8);
return'Until'!==_0x52e9f3['slice'](-0x5)&&(_0x2f1736=_0x15d7d8),_0x2f1736&&'string'==typeof _0x2f1736&&(_0x531e97=_0x20abd5['filter'](_0x2f1736,_0x531e97)),0x1<this['length']&&(_0x4c7119[_0x52e9f3]||_0x20abd5['uniqueSort'](_0x531e97),_0x3685ef['test'](_0x52e9f3)&&_0x531e97['reverse']()),this['pushStack'](_0x531e97);

};

});
var _0x4f38db=/[^\x20\t\r\n\f]+/g;
_0x20abd5['Callbacks']=function(_0x4764af){
var _0x2efe02;
if('string'==typeof _0x4764af){
var _0x1282c1={

};
_0x2efe02=(_0x20abd5['each'](_0x4764af['match'](_0x4f38db)||[],function(_0x46dab7,_0x3d2505){
_0x1282c1[_0x3d2505]=!0x0;

}),_0x1282c1);

}else _0x2efe02=_0x20abd5['extend']({

},_0x4764af);
_0x4764af=_0x2efe02;
var _0x292c44,_0x11f9f8,_0x233b5b,_0x425bf0,_0x56b85f=[],_0x83b35d=[],_0x12ab0c=-0x1,_0x176430=function(){
_0x425bf0=_0x425bf0||_0x4764af['once'];
for(_0x233b5b=_0x292c44=!0x0;
_0x83b35d['length'];
_0x12ab0c=-0x1)for(_0x11f9f8=_0x83b35d['shift']();
++_0x12ab0c<_0x56b85f['length'];
)!0x1===_0x56b85f[_0x12ab0c]['apply'](_0x11f9f8[0x0],_0x11f9f8[0x1])&&_0x4764af['stopOnFalse']&&(_0x12ab0c=_0x56b85f['length'],_0x11f9f8=!0x1);
_0x4764af['memory']||(_0x11f9f8=!0x1);
_0x292c44=!0x1;
_0x425bf0&&(_0x56b85f=_0x11f9f8?[]:'');

},_0x29af9d={
'add':function(){
return _0x56b85f&&(_0x11f9f8&&!_0x292c44&&(_0x12ab0c=_0x56b85f['length']-0x1,_0x83b35d['push'](_0x11f9f8)),function _0x167c63(_0x3746e8){
_0x20abd5['each'](_0x3746e8,function(_0x493562,_0x3266d0){
_0x20abd5['isFunction'](_0x3266d0)?_0x4764af['unique']&&_0x29af9d['has'](_0x3266d0)||_0x56b85f['push'](_0x3266d0):_0x3266d0&&_0x3266d0['length']&&'string'!==_0x20abd5['type'](_0x3266d0)&&_0x167c63(_0x3266d0);

});

}(arguments),_0x11f9f8&&!_0x292c44&&_0x176430()),this;

},'remove':function(){
return _0x20abd5['each'](arguments,function(_0x2fe324,_0x277fd6){
for(var _0xdb77b7;
-0x1<(_0xdb77b7=_0x20abd5['inArray'](_0x277fd6,_0x56b85f,_0xdb77b7));
)_0x56b85f['splice'](_0xdb77b7,0x1),_0xdb77b7<=_0x12ab0c&&_0x12ab0c--;

}),this;

},'has':function(_0x4257dc){
return _0x4257dc?-0x1<_0x20abd5['inArray'](_0x4257dc,_0x56b85f):0x0<_0x56b85f['length'];

},'empty':function(){
return _0x56b85f&&(_0x56b85f=[]),this;

},'disable':function(){
return _0x425bf0=_0x83b35d=[],_0x56b85f=_0x11f9f8='',this;

},'disabled':function(){
return!_0x56b85f;

},'lock':function(){
return _0x425bf0=_0x83b35d=[],_0x11f9f8||_0x292c44||(_0x56b85f=_0x11f9f8=''),this;

},'locked':function(){
return!!_0x425bf0;

},'fireWith':function(_0xb05980,_0x287880){
return _0x425bf0||(_0x287880=_0x287880||[],_0x287880=[_0xb05980,_0x287880['slice']?_0x287880['slice']():_0x287880],_0x83b35d['push'](_0x287880),_0x292c44||_0x176430()),this;

},'fire':function(){
return _0x29af9d['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x233b5b;

}
};
return _0x29af9d;

};
_0x20abd5['extend']({
'Deferred':function(_0x3fb060){
var _0x1c74c9=[['notify','progress',_0x20abd5['Callbacks']('memory'),_0x20abd5['Callbacks']('memory'),0x2],['resolve','done',_0x20abd5['Callbacks']('once\x20memory'),_0x20abd5['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x20abd5['Callbacks']('once\x20memory'),_0x20abd5['Callbacks']('once\x20memory'),0x1,'rejected']],_0x44b02f='pending',_0x32d38b={
'state':function(){
return _0x44b02f;

},'always':function(){
return _0x50b3bf['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x5da464){
return _0x32d38b['then'](null,_0x5da464);

},'pipe':function(){
var _0x637b79=arguments;
return _0x20abd5['Deferred'](function(_0x100999){
_0x20abd5['each'](_0x1c74c9,function(_0x228099,_0xf20a99){
var _0x28f1cb=_0x20abd5['isFunction'](_0x637b79[_0xf20a99[0x4]])&&_0x637b79[_0xf20a99[0x4]];
_0x50b3bf[_0xf20a99[0x1]](function(){
var _0x3d46d8=_0x28f1cb&&_0x28f1cb['apply'](this,arguments);
_0x3d46d8&&_0x20abd5['isFunction'](_0x3d46d8['promise'])?_0x3d46d8['promise']()['progress'](_0x100999['notify'])['done'](_0x100999['resolve'])['fail'](_0x100999['reject']):_0x100999[_0xf20a99[0x0]+'With'](this,_0x28f1cb?[_0x3d46d8]:arguments);

});

});
_0x637b79=null;

})['promise']();

},'then':function(_0x4bdb76,_0x790223,_0x574e5d){
function _0x3c6148(_0x51baa1,_0x1cce87,_0xbb88e0,_0xb72e71){
return function(){
var _0x1e967b=this,_0x67e1c7=arguments,_0x4fbff3=function(){
var _0xa37357,_0x4e19ec;
if(!(_0x51baa1<_0x4ea13f)){
if(_0xa37357=_0xbb88e0['apply'](_0x1e967b,_0x67e1c7),_0xa37357===_0x1cce87['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x4e19ec=_0xa37357&&('object'==typeof _0xa37357||'function'==typeof _0xa37357)&&_0xa37357['then'];
_0x20abd5['isFunction'](_0x4e19ec)?_0xb72e71?_0x4e19ec['call'](_0xa37357,_0x3c6148(_0x4ea13f,_0x1cce87,_0x4b990b,_0xb72e71),_0x3c6148(_0x4ea13f,_0x1cce87,_0x986aa5,_0xb72e71)):(_0x4ea13f++,_0x4e19ec['call'](_0xa37357,_0x3c6148(_0x4ea13f,_0x1cce87,_0x4b990b,_0xb72e71),_0x3c6148(_0x4ea13f,_0x1cce87,_0x986aa5,_0xb72e71),_0x3c6148(_0x4ea13f,_0x1cce87,_0x4b990b,_0x1cce87['notifyWith']))):(_0xbb88e0!==_0x4b990b&&(_0x1e967b=void 0x0,_0x67e1c7=[_0xa37357]),(_0xb72e71||_0x1cce87['resolveWith'])(_0x1e967b,_0x67e1c7));

}
},_0x4986c0=_0xb72e71?_0x4fbff3:function(){
try{
_0x4fbff3();

}catch(_0xbbf95e){
_0x20abd5['Deferred']['exceptionHook']&&_0x20abd5['Deferred']['exceptionHook'](_0xbbf95e,_0x4986c0['stackTrace']),_0x51baa1+0x1>=_0x4ea13f&&(_0xbb88e0!==_0x986aa5&&(_0x1e967b=void 0x0,_0x67e1c7=[_0xbbf95e]),_0x1cce87['rejectWith'](_0x1e967b,_0x67e1c7));

}
};
_0x51baa1?_0x4986c0():(_0x20abd5['Deferred']['getStackHook']&&(_0x4986c0['stackTrace']=_0x20abd5['Deferred']['getStackHook']()),_0x5f032e['setTimeout'](_0x4986c0));

};

}var _0x4ea13f=0x0;
return _0x20abd5['Deferred'](function(_0x103f24){
_0x1c74c9[0x0][0x3]['add'](_0x3c6148(0x0,_0x103f24,_0x20abd5['isFunction'](_0x574e5d)?_0x574e5d:_0x4b990b,_0x103f24['notifyWith']));
_0x1c74c9[0x1][0x3]['add'](_0x3c6148(0x0,_0x103f24,_0x20abd5['isFunction'](_0x4bdb76)?_0x4bdb76:_0x4b990b));
_0x1c74c9[0x2][0x3]['add'](_0x3c6148(0x0,_0x103f24,_0x20abd5['isFunction'](_0x790223)?_0x790223:_0x986aa5));

})['promise']();

},'promise':function(_0x5507ec){
return null!=_0x5507ec?_0x20abd5['extend'](_0x5507ec,_0x32d38b):_0x32d38b;

}
},_0x50b3bf={

};
return _0x20abd5['each'](_0x1c74c9,function(_0x23670e,_0x331540){
var _0x1dae95=_0x331540[0x2],_0x1aa7aa=_0x331540[0x5];
_0x32d38b[_0x331540[0x1]]=_0x1dae95['add'];
_0x1aa7aa&&_0x1dae95['add'](function(){
_0x44b02f=_0x1aa7aa;

},_0x1c74c9[0x3-_0x23670e][0x2]['disable'],_0x1c74c9[0x0][0x2]['lock']);
_0x1dae95['add'](_0x331540[0x3]['fire']);
_0x50b3bf[_0x331540[0x0]]=function(){
return _0x50b3bf[_0x331540[0x0]+'With'](this===_0x50b3bf?void 0x0:this,arguments),this;

};
_0x50b3bf[_0x331540[0x0]+'With']=_0x1dae95['fireWith'];

}),_0x32d38b['promise'](_0x50b3bf),_0x3fb060&&_0x3fb060['call'](_0x50b3bf,_0x50b3bf),_0x50b3bf;

},'when':function(_0x4d5ab5){
var _0x5937ae=arguments['length'],_0x3cbad5=_0x5937ae,_0x9c7883=Array(_0x3cbad5),_0x3ff5fe=_0x30d1a5['call'](arguments),_0x40a5ae=_0x20abd5['Deferred'](),_0x458327=function(_0x227617){
return function(_0x46be48){
_0x9c7883[_0x227617]=this;
_0x3ff5fe[_0x227617]=0x1<arguments['length']?_0x30d1a5['call'](arguments):_0x46be48;
--_0x5937ae||_0x40a5ae['resolveWith'](_0x9c7883,_0x3ff5fe);

};

};
if(0x1>=_0x5937ae&&(_0xd064a1(_0x4d5ab5,_0x40a5ae['done'](_0x458327(_0x3cbad5))['resolve'],_0x40a5ae['reject'],!_0x5937ae),'pending'===_0x40a5ae['state']()||_0x20abd5['isFunction'](_0x3ff5fe[_0x3cbad5]&&_0x3ff5fe[_0x3cbad5]['then'])))return _0x40a5ae['then']();
for(;
_0x3cbad5--;
)_0xd064a1(_0x3ff5fe[_0x3cbad5],_0x458327(_0x3cbad5),_0x40a5ae['reject']);
return _0x40a5ae['promise']();

}
});
var _0x290c27=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x20abd5['Deferred']['exceptionHook']=function(_0x2c3c3d,_0x3dfcb1){
_0x5f032e['console']&&_0x5f032e['console']['warn']&&_0x2c3c3d&&_0x290c27['test'](_0x2c3c3d['name'])&&_0x5f032e['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x2c3c3d['message'],_0x2c3c3d['stack'],_0x3dfcb1);

};
_0x20abd5['readyException']=function(_0x3e1dc1){
_0x5f032e['setTimeout'](function(){
throw _0x3e1dc1;

});

};
var _0x19a947=_0x20abd5['Deferred']();
_0x20abd5['fn']['ready']=function(_0x59faff){
return _0x19a947['then'](_0x59faff)['catch'](function(_0x3d442){
_0x20abd5['readyException'](_0x3d442);

}),this;

};
_0x20abd5['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x44e841){
(!0x0===_0x44e841?--_0x20abd5['readyWait']:_0x20abd5['isReady'])||(_0x20abd5['isReady']=!0x0,!0x0!==_0x44e841&&0x0<--_0x20abd5['readyWait']||_0x19a947['resolveWith'](_0x53721e,[_0x20abd5]));

}
});
_0x20abd5['ready']['then']=_0x19a947['then'];
'complete'===_0x53721e['readyState']||'loading'!==_0x53721e['readyState']&&!_0x53721e['documentElement']['doScroll']?_0x5f032e['setTimeout'](_0x20abd5['ready']):(_0x53721e['addEventListener']('DOMContentLoaded',_0x4d0684),_0x5f032e['addEventListener']('load',_0x4d0684));
var _0x1c1c72=function(_0x2d1a78,_0x15c655,_0x1f5fd5,_0x509da7,_0x1a3b9c,_0x17a29c,_0x53cc87){
var _0x5f1342=0x0,_0x22f1f3=_0x2d1a78['length'],_0x63561a=null==_0x1f5fd5;
if('object'===_0x20abd5['type'](_0x1f5fd5))for(_0x5f1342 in(_0x1a3b9c=!0x0,_0x1f5fd5))_0x1c1c72(_0x2d1a78,_0x15c655,_0x5f1342,_0x1f5fd5[_0x5f1342],!0x0,_0x17a29c,_0x53cc87);
else if(void 0x0!==_0x509da7&&(_0x1a3b9c=!0x0,_0x20abd5['isFunction'](_0x509da7)||(_0x53cc87=!0x0),_0x63561a&&(_0x53cc87?(_0x15c655['call'](_0x2d1a78,_0x509da7),_0x15c655=null):(_0x63561a=_0x15c655,_0x15c655=function(_0x2d19b6,_0x4c7c3c,_0x464bda){
return _0x63561a['call'](_0x20abd5(_0x2d19b6),_0x464bda);

})),_0x15c655))for(;
_0x5f1342<_0x22f1f3;
_0x5f1342++)_0x15c655(_0x2d1a78[_0x5f1342],_0x1f5fd5,_0x53cc87?_0x509da7:_0x509da7['call'](_0x2d1a78[_0x5f1342],_0x5f1342,_0x15c655(_0x2d1a78[_0x5f1342],_0x1f5fd5)));
return _0x1a3b9c?_0x2d1a78:_0x63561a?_0x15c655['call'](_0x2d1a78):_0x22f1f3?_0x15c655(_0x2d1a78[0x0],_0x1f5fd5):_0x17a29c;

},_0x1542ab=function(_0x160b5a){
return 0x1===_0x160b5a['nodeType']||0x9===_0x160b5a['nodeType']||!+_0x160b5a['nodeType'];

};
_0x49f745['uid']=0x1;
_0x49f745['prototype']={
'cache':function(_0x4fced0){
var _0x40b015=_0x4fced0[this['expando']];
return _0x40b015||(_0x40b015={

},_0x1542ab(_0x4fced0)&&(_0x4fced0['nodeType']?_0x4fced0[this['expando']]=_0x40b015:Object['defineProperty'](_0x4fced0,this['expando'],{
'value':_0x40b015,'configurable':!0x0
}))),_0x40b015;

},'set':function(_0x34e1bc,_0x1c5deb,_0x43e442){
var _0x5507c2;
_0x34e1bc=this['cache'](_0x34e1bc);
if('string'==typeof _0x1c5deb)_0x34e1bc[_0x20abd5['camelCase'](_0x1c5deb)]=_0x43e442;
else for(_0x5507c2 in _0x1c5deb)_0x34e1bc[_0x20abd5['camelCase'](_0x5507c2)]=_0x1c5deb[_0x5507c2];
return _0x34e1bc;

},'get':function(_0x1e4b6e,_0x45961a){
return void 0x0===_0x45961a?this['cache'](_0x1e4b6e):_0x1e4b6e[this['expando']]&&_0x1e4b6e[this['expando']][_0x20abd5['camelCase'](_0x45961a)];

},'access':function(_0x2d52ef,_0x41fc31,_0x2fccf7){
return void 0x0===_0x41fc31||_0x41fc31&&'string'==typeof _0x41fc31&&void 0x0===_0x2fccf7?this['get'](_0x2d52ef,_0x41fc31):(this['set'](_0x2d52ef,_0x41fc31,_0x2fccf7),void 0x0!==_0x2fccf7?_0x2fccf7:_0x41fc31);

},'remove':function(_0x127117,_0x23ca33){
var _0x59358d,_0xac46a7=_0x127117[this['expando']];
if(void 0x0!==_0xac46a7){
if(void 0x0!==_0x23ca33){
Array['isArray'](_0x23ca33)?_0x23ca33=_0x23ca33['map'](_0x20abd5['camelCase']):(_0x23ca33=_0x20abd5['camelCase'](_0x23ca33),_0x23ca33=_0x23ca33 in _0xac46a7?[_0x23ca33]:_0x23ca33['match'](_0x4f38db)||[]);
for(_0x59358d=_0x23ca33['length'];
_0x59358d--;
)delete _0xac46a7[_0x23ca33[_0x59358d]];

}(void 0x0===_0x23ca33||_0x20abd5['isEmptyObject'](_0xac46a7))&&(_0x127117['nodeType']?_0x127117[this['expando']]=void 0x0:delete _0x127117[this['expando']]);

}
},'hasData':function(_0x1498b2){
_0x1498b2=_0x1498b2[this['expando']];
return void 0x0!==_0x1498b2&&!_0x20abd5['isEmptyObject'](_0x1498b2);

}
};
var _0x41141b=new _0x49f745(),_0x22d6da=new _0x49f745(),_0x17df78=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x58339b=/[A-Z]/g;
_0x20abd5['extend']({
'hasData':function(_0x1b5439){
return _0x22d6da['hasData'](_0x1b5439)||_0x41141b['hasData'](_0x1b5439);

},'data':function(_0x3d0b6b,_0x19b8ea,_0x1f1ecc){
return _0x22d6da['access'](_0x3d0b6b,_0x19b8ea,_0x1f1ecc);

},'removeData':function(_0x3b761b,_0x3022bf){
_0x22d6da['remove'](_0x3b761b,_0x3022bf);

},'_data':function(_0x1a47a0,_0x401028,_0x112647){
return _0x41141b['access'](_0x1a47a0,_0x401028,_0x112647);

},'_removeData':function(_0x4f894e,_0x14d860){
_0x41141b['remove'](_0x4f894e,_0x14d860);

}
});
_0x20abd5['fn']['extend']({
'data':function(_0x24eadb,_0x170b92){
var _0x3406b8,_0x3a6b12,_0x1eabd0,_0x587d07=this[0x0],_0x20f964=_0x587d07&&_0x587d07['attributes'];
if(void 0x0===_0x24eadb){
if(this['length']&&(_0x1eabd0=_0x22d6da['get'](_0x587d07),0x1===_0x587d07['nodeType']&&!_0x41141b['get'](_0x587d07,'hasDataAttrs'))){
for(_0x3406b8=_0x20f964['length'];
_0x3406b8--;
)_0x20f964[_0x3406b8]&&(_0x3a6b12=_0x20f964[_0x3406b8]['name'],0x0===_0x3a6b12['indexOf']('data-')&&(_0x3a6b12=_0x20abd5['camelCase'](_0x3a6b12['slice'](0x5)),_0x4404ec(_0x587d07,_0x3a6b12,_0x1eabd0[_0x3a6b12])));
_0x41141b['set'](_0x587d07,'hasDataAttrs',!0x0);

}return _0x1eabd0;

}return'object'==typeof _0x24eadb?this['each'](function(){
_0x22d6da['set'](this,_0x24eadb);

}):_0x1c1c72(this,function(_0x1ba5ac){
var _0x1d3261;
if(_0x587d07&&void 0x0===_0x1ba5ac){
if((_0x1d3261=_0x22d6da['get'](_0x587d07,_0x24eadb),void 0x0!==_0x1d3261)||(_0x1d3261=_0x4404ec(_0x587d07,_0x24eadb),void 0x0!==_0x1d3261))return _0x1d3261;

}else this['each'](function(){
_0x22d6da['set'](this,_0x24eadb,_0x1ba5ac);

});

},null,_0x170b92,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x2cdf5b){
return this['each'](function(){
_0x22d6da['remove'](this,_0x2cdf5b);

});

}
});
_0x20abd5['extend']({
'queue':function(_0x3f2e94,_0x1c0e04,_0x1a58d9){
var _0x463bc9;
if(_0x3f2e94)return _0x1c0e04=(_0x1c0e04||'fx')+'queue',_0x463bc9=_0x41141b['get'](_0x3f2e94,_0x1c0e04),_0x1a58d9&&(!_0x463bc9||Array['isArray'](_0x1a58d9)?_0x463bc9=_0x41141b['access'](_0x3f2e94,_0x1c0e04,_0x20abd5['makeArray'](_0x1a58d9)):_0x463bc9['push'](_0x1a58d9)),_0x463bc9||[];

},'dequeue':function(_0x5ed12f,_0x21a69c){
_0x21a69c=_0x21a69c||'fx';
var _0x3368db=_0x20abd5['queue'](_0x5ed12f,_0x21a69c),_0x2bd8e9=_0x3368db['length'],_0x410261=_0x3368db['shift'](),_0x2e3faf=_0x20abd5['_queueHooks'](_0x5ed12f,_0x21a69c),_0x4d9fbb=function(){
_0x20abd5['dequeue'](_0x5ed12f,_0x21a69c);

};
'inprogress'===_0x410261&&(_0x410261=_0x3368db['shift'](),_0x2bd8e9--);
_0x410261&&('fx'===_0x21a69c&&_0x3368db['unshift']('inprogress'),delete _0x2e3faf['stop'],_0x410261['call'](_0x5ed12f,_0x4d9fbb,_0x2e3faf));
!_0x2bd8e9&&_0x2e3faf&&_0x2e3faf['empty']['fire']();

},'_queueHooks':function(_0x3f3cd4,_0x269c6b){
var _0x2ea3c6=_0x269c6b+'queueHooks';
return _0x41141b['get'](_0x3f3cd4,_0x2ea3c6)||_0x41141b['access'](_0x3f3cd4,_0x2ea3c6,{
'empty':_0x20abd5['Callbacks']('once\x20memory')['add'](function(){
_0x41141b['remove'](_0x3f3cd4,[_0x269c6b+'queue',_0x2ea3c6]);

})
});

}
});
_0x20abd5['fn']['extend']({
'queue':function(_0x2fe529,_0x15ac11){
var _0xdd481d=0x2;
return'string'!=typeof _0x2fe529&&(_0x15ac11=_0x2fe529,_0x2fe529='fx',_0xdd481d--),arguments['length']<_0xdd481d?_0x20abd5['queue'](this[0x0],_0x2fe529):void 0x0===_0x15ac11?this:this['each'](function(){
var _0x26f3a3=_0x20abd5['queue'](this,_0x2fe529,_0x15ac11);
_0x20abd5['_queueHooks'](this,_0x2fe529);
'fx'===_0x2fe529&&'inprogress'!==_0x26f3a3[0x0]&&_0x20abd5['dequeue'](this,_0x2fe529);

});

},'dequeue':function(_0x38d043){
return this['each'](function(){
_0x20abd5['dequeue'](this,_0x38d043);

});

},'clearQueue':function(_0x18160c){
return this['queue'](_0x18160c||'fx',[]);

},'promise':function(_0x113d0c,_0x2b1525){
var _0x467453,_0xc9e5ef=0x1,_0x39f0cd=_0x20abd5['Deferred'](),_0x23931b=this,_0x3b89be=this['length'],_0x5502cc=function(){
--_0xc9e5ef||_0x39f0cd['resolveWith'](_0x23931b,[_0x23931b]);

};
'string'!=typeof _0x113d0c&&(_0x2b1525=_0x113d0c,_0x113d0c=void 0x0);
for(_0x113d0c=_0x113d0c||'fx';
_0x3b89be--;
)(_0x467453=_0x41141b['get'](_0x23931b[_0x3b89be],_0x113d0c+'queueHooks'))&&_0x467453['empty']&&(_0xc9e5ef++,_0x467453['empty']['add'](_0x5502cc));
return _0x5502cc(),_0x39f0cd['promise'](_0x2b1525);

}
});
var _0x23b686=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x15d934=RegExp('^(?:([+-])=|)('+_0x23b686+')([a-z%]*)$','i'),_0x3a9e77=['Top','Right','Bottom','Left'],_0xf831b5=function(_0x28b4c2,_0x308096){
return _0x28b4c2=_0x308096||_0x28b4c2,'none'===_0x28b4c2['style']['display']||''===_0x28b4c2['style']['display']&&_0x20abd5['contains'](_0x28b4c2['ownerDocument'],_0x28b4c2)&&'none'===_0x20abd5['css'](_0x28b4c2,'display');

},_0x5ab815=function(_0x44fce6,_0x29cada,_0x1df7fe,_0x49deca){
var _0x12353e,_0x5aa5a6={

};
for(_0x12353e in _0x29cada)_0x5aa5a6[_0x12353e]=_0x44fce6['style'][_0x12353e],_0x44fce6['style'][_0x12353e]=_0x29cada[_0x12353e];
_0x1df7fe=_0x1df7fe['apply'](_0x44fce6,_0x49deca||[]);
for(_0x12353e in _0x29cada)_0x44fce6['style'][_0x12353e]=_0x5aa5a6[_0x12353e];
return _0x1df7fe;

},_0x2ec17c={

};
_0x20abd5['fn']['extend']({
'show':function(){
return _0x568316(this,!0x0);

},'hide':function(){
return _0x568316(this);

},'toggle':function(_0x294793){
return'boolean'==typeof _0x294793?_0x294793?this['show']():this['hide']():this['each'](function(){
_0xf831b5(this)?_0x20abd5(this)['show']():_0x20abd5(this)['hide']();

});

}
});
var _0x3aaa00=/^(?:checkbox|radio)$/i,_0x39b0bc=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x606ec2=/^$|\/(?:java|ecma)script/i,_0x9ba886={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x9ba886['optgroup']=_0x9ba886['option'];
_0x9ba886['tbody']=_0x9ba886['tfoot']=_0x9ba886['colgroup']=_0x9ba886['caption']=_0x9ba886['thead'];
_0x9ba886['th']=_0x9ba886['td'];
var _0x56b1a0=/<|&#?\w+;
/,_0x443514=_0x53721e['createDocumentFragment']()['appendChild'](_0x53721e['createElement']('div')),_0x318f16=_0x53721e['createElement']('input');
_0x318f16['setAttribute']('type','radio');
_0x318f16['setAttribute']('checked','checked');
_0x318f16['setAttribute']('name','t');
_0x443514['appendChild'](_0x318f16);
_0x5216ed['checkClone']=_0x443514['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x443514['innerHTML']='<textarea>x</textarea>';
_0x5216ed['noCloneChecked']=!!_0x443514['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0xdaec61=_0x53721e['documentElement'],_0x36df11=/^key/,_0x427767=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x5e27fe=/^([^.]*)(?:\.(.+)|)/;
_0x20abd5['event']={
'global':{

},'add':function(_0x398267,_0x408ea0,_0x3e1f7e,_0x1f8c10,_0x75d35e){
var _0x586a7d,_0x1c80d0,_0x6217dc,_0x2ff87c,_0x12c704,_0x4045c6,_0x5c2e8b,_0x5d2944,_0x1646d7,_0xcd67c;
if(_0x12c704=_0x41141b['get'](_0x398267)){
_0x3e1f7e['handler']&&(_0x586a7d=_0x3e1f7e,_0x3e1f7e=_0x586a7d['handler'],_0x75d35e=_0x586a7d['selector']);
_0x75d35e&&_0x20abd5['find']['matchesSelector'](_0xdaec61,_0x75d35e);
_0x3e1f7e['guid']||(_0x3e1f7e['guid']=_0x20abd5['guid']++);
(_0x2ff87c=_0x12c704['events'])||(_0x2ff87c=_0x12c704['events']={

});
(_0x1c80d0=_0x12c704['handle'])||(_0x1c80d0=_0x12c704['handle']=function(_0x8abcb6){
return'undefined'!=typeof _0x20abd5&&_0x20abd5['event']['triggered']!==_0x8abcb6['type']?_0x20abd5['event']['dispatch']['apply'](_0x398267,arguments):void 0x0;

});
_0x408ea0=(_0x408ea0||'')['match'](_0x4f38db)||[''];
for(_0x12c704=_0x408ea0['length'];
_0x12c704--;
)_0x6217dc=_0x5e27fe['exec'](_0x408ea0[_0x12c704])||[],_0x1646d7=_0xcd67c=_0x6217dc[0x1],_0x6217dc=(_0x6217dc[0x2]||'')['split']('.')['sort'](),_0x1646d7&&(_0x5c2e8b=_0x20abd5['event']['special'][_0x1646d7]||{

},_0x1646d7=(_0x75d35e?_0x5c2e8b['delegateType']:_0x5c2e8b['bindType'])||_0x1646d7,_0x5c2e8b=_0x20abd5['event']['special'][_0x1646d7]||{

},_0x4045c6=_0x20abd5['extend']({
'type':_0x1646d7,'origType':_0xcd67c,'data':_0x1f8c10,'handler':_0x3e1f7e,'guid':_0x3e1f7e['guid'],'selector':_0x75d35e,'needsContext':_0x75d35e&&_0x20abd5['expr']['match']['needsContext']['test'](_0x75d35e),'namespace':_0x6217dc['join']('.')
},_0x586a7d),(_0x5d2944=_0x2ff87c[_0x1646d7])||(_0x5d2944=_0x2ff87c[_0x1646d7]=[],_0x5d2944['delegateCount']=0x0,_0x5c2e8b['setup']&&!0x1!==_0x5c2e8b['setup']['call'](_0x398267,_0x1f8c10,_0x6217dc,_0x1c80d0)||_0x398267['addEventListener']&&_0x398267['addEventListener'](_0x1646d7,_0x1c80d0)),_0x5c2e8b['add']&&(_0x5c2e8b['add']['call'](_0x398267,_0x4045c6),_0x4045c6['handler']['guid']||(_0x4045c6['handler']['guid']=_0x3e1f7e['guid'])),_0x75d35e?_0x5d2944['splice'](_0x5d2944['delegateCount']++,0x0,_0x4045c6):_0x5d2944['push'](_0x4045c6),_0x20abd5['event']['global'][_0x1646d7]=!0x0);

}
},'remove':function(_0x3c7f06,_0x398854,_0x317f9e,_0x121cbf,_0x22a3b0){
var _0xbda088,_0x29bb6e,_0x9290aa,_0x21f533,_0x45dba3,_0x3d78a1,_0x7b4c79,_0x3556e0,_0x62d07a,_0x4618bb,_0x1721b7,_0x5584e0=_0x41141b['hasData'](_0x3c7f06)&&_0x41141b['get'](_0x3c7f06);
if(_0x5584e0&&(_0x21f533=_0x5584e0['events'])){
_0x398854=(_0x398854||'')['match'](_0x4f38db)||[''];
for(_0x45dba3=_0x398854['length'];
_0x45dba3--;
)if(_0x9290aa=_0x5e27fe['exec'](_0x398854[_0x45dba3])||[],_0x62d07a=_0x1721b7=_0x9290aa[0x1],_0x4618bb=(_0x9290aa[0x2]||'')['split']('.')['sort'](),_0x62d07a){
_0x7b4c79=_0x20abd5['event']['special'][_0x62d07a]||{

};
_0x62d07a=(_0x121cbf?_0x7b4c79['delegateType']:_0x7b4c79['bindType'])||_0x62d07a;
_0x3556e0=_0x21f533[_0x62d07a]||[];
_0x9290aa=_0x9290aa[0x2]&&RegExp('(^|\x5c.)'+_0x4618bb['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x29bb6e=_0xbda088=_0x3556e0['length'];
_0xbda088--;
)_0x3d78a1=_0x3556e0[_0xbda088],!_0x22a3b0&&_0x1721b7!==_0x3d78a1['origType']||_0x317f9e&&_0x317f9e['guid']!==_0x3d78a1['guid']||_0x9290aa&&!_0x9290aa['test'](_0x3d78a1['namespace'])||_0x121cbf&&_0x121cbf!==_0x3d78a1['selector']&&('**'!==_0x121cbf||!_0x3d78a1['selector'])||(_0x3556e0['splice'](_0xbda088,0x1),_0x3d78a1['selector']&&_0x3556e0['delegateCount']--,_0x7b4c79['remove']&&_0x7b4c79['remove']['call'](_0x3c7f06,_0x3d78a1));
_0x29bb6e&&!_0x3556e0['length']&&(_0x7b4c79['teardown']&&!0x1!==_0x7b4c79['teardown']['call'](_0x3c7f06,_0x4618bb,_0x5584e0['handle'])||_0x20abd5['removeEvent'](_0x3c7f06,_0x62d07a,_0x5584e0['handle']),delete _0x21f533[_0x62d07a]);

}else for(_0x62d07a in _0x21f533)_0x20abd5['event']['remove'](_0x3c7f06,_0x62d07a+_0x398854[_0x45dba3],_0x317f9e,_0x121cbf,!0x0);
_0x20abd5['isEmptyObject'](_0x21f533)&&_0x41141b['remove'](_0x3c7f06,'handle\x20events');

}
},'dispatch':function(_0x42bad0){
var _0x5e9a3b=_0x20abd5['event']['fix'](_0x42bad0),_0x527f06,_0x3abd42,_0x53152e,_0x12431f,_0x1be60e,_0x99fc73,_0x362efb=Array(arguments['length']);
_0x3abd42=(_0x41141b['get'](this,'events')||{

})[_0x5e9a3b['type']]||[];
var _0x870b2e=_0x20abd5['event']['special'][_0x5e9a3b['type']]||{

};
_0x362efb[0x0]=_0x5e9a3b;
for(_0x527f06=0x1;
_0x527f06<arguments['length'];
_0x527f06++)_0x362efb[_0x527f06]=arguments[_0x527f06];
if(_0x5e9a3b['delegateTarget']=this,!_0x870b2e['preDispatch']||!0x1!==_0x870b2e['preDispatch']['call'](this,_0x5e9a3b)){
_0x99fc73=_0x20abd5['event']['handlers']['call'](this,_0x5e9a3b,_0x3abd42);
for(_0x527f06=0x0;
(_0x12431f=_0x99fc73[_0x527f06++])&&!_0x5e9a3b['isPropagationStopped']();
){
_0x5e9a3b['currentTarget']=_0x12431f['elem'];
for(_0x3abd42=0x0;
(_0x1be60e=_0x12431f['handlers'][_0x3abd42++])&&!_0x5e9a3b['isImmediatePropagationStopped']();
)_0x5e9a3b['rnamespace']&&!_0x5e9a3b['rnamespace']['test'](_0x1be60e['namespace'])||(_0x5e9a3b['handleObj']=_0x1be60e,_0x5e9a3b['data']=_0x1be60e['data'],_0x53152e=((_0x20abd5['event']['special'][_0x1be60e['origType']]||{

})['handle']||_0x1be60e['handler'])['apply'](_0x12431f['elem'],_0x362efb),void 0x0!==_0x53152e&&!0x1===(_0x5e9a3b['result']=_0x53152e)&&(_0x5e9a3b['preventDefault'](),_0x5e9a3b['stopPropagation']()));

}return _0x870b2e['postDispatch']&&_0x870b2e['postDispatch']['call'](this,_0x5e9a3b),_0x5e9a3b['result'];

}
},'handlers':function(_0x584684,_0x221454){
var _0x4ca751,_0x140c3c,_0x36d2bc,_0x381622,_0x298872,_0x492810=[],_0x2c33e3=_0x221454['delegateCount'],_0x33fb1c=_0x584684['target'];
if(_0x2c33e3&&_0x33fb1c['nodeType']&&!('click'===_0x584684['type']&&0x1<=_0x584684['button']))for(;
_0x33fb1c!==this;
_0x33fb1c=_0x33fb1c['parentNode']||this)if(0x1===_0x33fb1c['nodeType']&&('click'!==_0x584684['type']||!0x0!==_0x33fb1c['disabled'])){
_0x381622=[];
_0x298872={

};
for(_0x4ca751=0x0;
_0x4ca751<_0x2c33e3;
_0x4ca751++)_0x140c3c=_0x221454[_0x4ca751],_0x36d2bc=_0x140c3c['selector']+'\x20',void 0x0===_0x298872[_0x36d2bc]&&(_0x298872[_0x36d2bc]=_0x140c3c['needsContext']?-0x1<_0x20abd5(_0x36d2bc,this)['index'](_0x33fb1c):_0x20abd5['find'](_0x36d2bc,this,null,[_0x33fb1c])['length']),_0x298872[_0x36d2bc]&&_0x381622['push'](_0x140c3c);
_0x381622['length']&&_0x492810['push']({
'elem':_0x33fb1c,'handlers':_0x381622
});

}return _0x33fb1c=this,_0x2c33e3<_0x221454['length']&&_0x492810['push']({
'elem':_0x33fb1c,'handlers':_0x221454['slice'](_0x2c33e3)
}),_0x492810;

},'addProp':function(_0x4de19c,_0x4e1121){
Object['defineProperty'](_0x20abd5['Event']['prototype'],_0x4de19c,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x20abd5['isFunction'](_0x4e1121)?function(){
if(this['originalEvent'])return _0x4e1121(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x4de19c];

},'set':function(_0x9140ff){
Object['defineProperty'](this,_0x4de19c,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x9140ff
});

}
});

},'fix':function(_0x717197){
return _0x717197[_0x20abd5['expando']]?_0x717197:new _0x20abd5['Event'](_0x717197);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x4e25aa()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x4e25aa()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x310d5b(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x236a14){
return _0x310d5b(_0x236a14['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x5dc019){
void 0x0!==_0x5dc019['result']&&_0x5dc019['originalEvent']&&(_0x5dc019['originalEvent']['returnValue']=_0x5dc019['result']);

}
}
}
};
_0x20abd5['removeEvent']=function(_0x3cae4a,_0x234567,_0x52bf3f){
_0x3cae4a['removeEventListener']&&_0x3cae4a['removeEventListener'](_0x234567,_0x52bf3f);

};
_0x20abd5['Event']=function(_0x45e9bb,_0x37f462){
return this instanceof _0x20abd5['Event']?(_0x45e9bb&&_0x45e9bb['type']?(this['originalEvent']=_0x45e9bb,this['type']=_0x45e9bb['type'],this['isDefaultPrevented']=_0x45e9bb['defaultPrevented']||void 0x0===_0x45e9bb['defaultPrevented']&&!0x1===_0x45e9bb['returnValue']?_0x4f6e7a:_0x34b640,this['target']=_0x45e9bb['target']&&0x3===_0x45e9bb['target']['nodeType']?_0x45e9bb['target']['parentNode']:_0x45e9bb['target'],this['currentTarget']=_0x45e9bb['currentTarget'],this['relatedTarget']=_0x45e9bb['relatedTarget']):this['type']=_0x45e9bb,_0x37f462&&_0x20abd5['extend'](this,_0x37f462),this['timeStamp']=_0x45e9bb&&_0x45e9bb['timeStamp']||_0x20abd5['now'](),void(this[_0x20abd5['expando']]=!0x0)):new _0x20abd5['Event'](_0x45e9bb,_0x37f462);

};
_0x20abd5['Event']['prototype']={
'constructor':_0x20abd5['Event'],'isDefaultPrevented':_0x34b640,'isPropagationStopped':_0x34b640,'isImmediatePropagationStopped':_0x34b640,'isSimulated':!0x1,'preventDefault':function(){
var _0x210909=this['originalEvent'];
this['isDefaultPrevented']=_0x4f6e7a;
_0x210909&&!this['isSimulated']&&_0x210909['preventDefault']();

},'stopPropagation':function(){
var _0x1482ff=this['originalEvent'];
this['isPropagationStopped']=_0x4f6e7a;
_0x1482ff&&!this['isSimulated']&&_0x1482ff['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x1a5d98=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x4f6e7a;
_0x1a5d98&&!this['isSimulated']&&_0x1a5d98['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x20abd5['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x40b290){
var _0x44a7f8=_0x40b290['button'];
return null==_0x40b290['which']&&_0x36df11['test'](_0x40b290['type'])?null!=_0x40b290['charCode']?_0x40b290['charCode']:_0x40b290['keyCode']:!_0x40b290['which']&&void 0x0!==_0x44a7f8&&_0x427767['test'](_0x40b290['type'])?0x1&_0x44a7f8?0x1:0x2&_0x44a7f8?0x3:0x4&_0x44a7f8?0x2:0x0:_0x40b290['which'];

}
},_0x20abd5['event']['addProp']);
_0x20abd5['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x1878f2,_0x4e278b){
_0x20abd5['event']['special'][_0x1878f2]={
'delegateType':_0x4e278b,'bindType':_0x4e278b,'handle':function(_0x1f7899){
var _0x158dfd,_0x4a7c4f=_0x1f7899['relatedTarget'],_0x460ed7=_0x1f7899['handleObj'];
return _0x4a7c4f&&(_0x4a7c4f===this||_0x20abd5['contains'](this,_0x4a7c4f))||(_0x1f7899['type']=_0x460ed7['origType'],_0x158dfd=_0x460ed7['handler']['apply'](this,arguments),_0x1f7899['type']=_0x4e278b),_0x158dfd;

}
};

});
_0x20abd5['fn']['extend']({
'on':function(_0x493115,_0x278227,_0x1fb5d1,_0xafd36e){
return _0x2665a1(this,_0x493115,_0x278227,_0x1fb5d1,_0xafd36e);

},'one':function(_0x224ec0,_0xf5c82a,_0x369de6,_0xa7d3ea){
return _0x2665a1(this,_0x224ec0,_0xf5c82a,_0x369de6,_0xa7d3ea,0x1);

},'off':function(_0x26c0c9,_0x4017cd,_0x2c98cc){
var _0x35b00b,_0x3f80b6;
if(_0x26c0c9&&_0x26c0c9['preventDefault']&&_0x26c0c9['handleObj'])return _0x35b00b=_0x26c0c9['handleObj'],_0x20abd5(_0x26c0c9['delegateTarget'])['off'](_0x35b00b['namespace']?_0x35b00b['origType']+'.'+_0x35b00b['namespace']:_0x35b00b['origType'],_0x35b00b['selector'],_0x35b00b['handler']),this;
if('object'==typeof _0x26c0c9){
for(_0x3f80b6 in _0x26c0c9)this['off'](_0x3f80b6,_0x4017cd,_0x26c0c9[_0x3f80b6]);
return this;

}return!0x1!==_0x4017cd&&'function'!=typeof _0x4017cd||(_0x2c98cc=_0x4017cd,_0x4017cd=void 0x0),!0x1===_0x2c98cc&&(_0x2c98cc=_0x34b640),this['each'](function(){
_0x20abd5['event']['remove'](this,_0x26c0c9,_0x2c98cc,_0x4017cd);

});

}
});
var _0x1bbc8a=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x5e606f=/<script|<style|<link/i,_0x475311=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x398352=/^true\/(.*)/,_0x40b873=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x20abd5['extend']({
'htmlPrefilter':function(_0x33aeb4){
return _0x33aeb4['replace'](_0x1bbc8a,'<$1></$2>');

},'clone':function(_0xb0f58a,_0x4b977d,_0x3e21ac){
var _0x44e923,_0x2665b6,_0x199aa6,_0x3cbd56,_0x317e4a=_0xb0f58a['cloneNode'](!0x0),_0x3b8841=_0x20abd5['contains'](_0xb0f58a['ownerDocument'],_0xb0f58a);
if(!_0x5216ed['noCloneChecked']&&!(0x1!==_0xb0f58a['nodeType']&&0xb!==_0xb0f58a['nodeType']||_0x20abd5['isXMLDoc'](_0xb0f58a))){
_0x3cbd56=_0x5c8fae(_0x317e4a);
_0x199aa6=_0x5c8fae(_0xb0f58a);
_0x44e923=0x0;
for(_0x2665b6=_0x199aa6['length'];
_0x44e923<_0x2665b6;
_0x44e923++){
var _0x4f3d6a=_0x199aa6[_0x44e923],_0x442b32=_0x3cbd56[_0x44e923],_0x28484f=_0x442b32['nodeName']['toLowerCase']();
'input'===_0x28484f&&_0x3aaa00['test'](_0x4f3d6a['type'])?_0x442b32['checked']=_0x4f3d6a['checked']:'input'!==_0x28484f&&'textarea'!==_0x28484f||(_0x442b32['defaultValue']=_0x4f3d6a['defaultValue']);

}
}if(_0x4b977d)if(_0x3e21ac){
_0x199aa6=_0x199aa6||_0x5c8fae(_0xb0f58a);
_0x3cbd56=_0x3cbd56||_0x5c8fae(_0x317e4a);
_0x44e923=0x0;
for(_0x2665b6=_0x199aa6['length'];
_0x44e923<_0x2665b6;
_0x44e923++)_0x502484(_0x199aa6[_0x44e923],_0x3cbd56[_0x44e923]);

}else _0x502484(_0xb0f58a,_0x317e4a);
return _0x3cbd56=_0x5c8fae(_0x317e4a,'script'),0x0<_0x3cbd56['length']&&_0xc35f5c(_0x3cbd56,!_0x3b8841&&_0x5c8fae(_0xb0f58a,'script')),_0x317e4a;

},'cleanData':function(_0x393719){
for(var _0x4e9b15,_0x18ab19,_0x3e3946,_0x37cc7e=_0x20abd5['event']['special'],_0x56bb7b=0x0;
void 0x0!==(_0x18ab19=_0x393719[_0x56bb7b]);
_0x56bb7b++)if(_0x1542ab(_0x18ab19)){
if(_0x4e9b15=_0x18ab19[_0x41141b['expando']]){
if(_0x4e9b15['events'])for(_0x3e3946 in _0x4e9b15['events'])_0x37cc7e[_0x3e3946]?_0x20abd5['event']['remove'](_0x18ab19,_0x3e3946):_0x20abd5['removeEvent'](_0x18ab19,_0x3e3946,_0x4e9b15['handle']);
_0x18ab19[_0x41141b['expando']]=void 0x0;

}_0x18ab19[_0x22d6da['expando']]&&(_0x18ab19[_0x22d6da['expando']]=void 0x0);

}
}
});
_0x20abd5['fn']['extend']({
'detach':function(_0x213604){
return _0x33323c(this,_0x213604,!0x0);

},'remove':function(_0x39ba84){
return _0x33323c(this,_0x39ba84);

},'text':function(_0x181088){
return _0x1c1c72(this,function(_0x61e381){
return void 0x0===_0x61e381?_0x20abd5['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x61e381);

});

},null,_0x181088,arguments['length']);

},'append':function(){
return _0xc9dede(this,arguments,function(_0xd2ee22){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x25f68a(this,_0xd2ee22)['appendChild'](_0xd2ee22);

});

},'prepend':function(){
return _0xc9dede(this,arguments,function(_0x250929){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x4dda2c=_0x25f68a(this,_0x250929);
_0x4dda2c['insertBefore'](_0x250929,_0x4dda2c['firstChild']);

}
});

},'before':function(){
return _0xc9dede(this,arguments,function(_0x45eea6){
this['parentNode']&&this['parentNode']['insertBefore'](_0x45eea6,this);

});

},'after':function(){
return _0xc9dede(this,arguments,function(_0x2337aa){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2337aa,this['nextSibling']);

});

},'empty':function(){
for(var _0x386173,_0x19a5bb=0x0;
null!=(_0x386173=this[_0x19a5bb]);
_0x19a5bb++)0x1===_0x386173['nodeType']&&(_0x20abd5['cleanData'](_0x5c8fae(_0x386173,!0x1)),_0x386173['textContent']='');
return this;

},'clone':function(_0x52c3d8,_0xf411a3){
return _0x52c3d8=null!=_0x52c3d8&&_0x52c3d8,_0xf411a3=null==_0xf411a3?_0x52c3d8:_0xf411a3,this['map'](function(){
return _0x20abd5['clone'](this,_0x52c3d8,_0xf411a3);

});

},'html':function(_0x1c1344){
return _0x1c1c72(this,function(_0xf2bb3d){
var _0x186c0f=this[0x0]||{

},_0x542b12=0x0,_0x101e00=this['length'];
if(void 0x0===_0xf2bb3d&&0x1===_0x186c0f['nodeType'])return _0x186c0f['innerHTML'];
if('string'==typeof _0xf2bb3d&&!_0x5e606f['test'](_0xf2bb3d)&&!_0x9ba886[(_0x39b0bc['exec'](_0xf2bb3d)||['',''])[0x1]['toLowerCase']()]){
_0xf2bb3d=_0x20abd5['htmlPrefilter'](_0xf2bb3d);
try{
for(;
_0x542b12<_0x101e00;
_0x542b12++)_0x186c0f=this[_0x542b12]||{

},0x1===_0x186c0f['nodeType']&&(_0x20abd5['cleanData'](_0x5c8fae(_0x186c0f,!0x1)),_0x186c0f['innerHTML']=_0xf2bb3d);
_0x186c0f=0x0;

}catch(_0xe7c303){

}
}_0x186c0f&&this['empty']()['append'](_0xf2bb3d);

},null,_0x1c1344,arguments['length']);

},'replaceWith':function(){
var _0x363181=[];
return _0xc9dede(this,arguments,function(_0x3ee20a){
var _0x3c72b1=this['parentNode'];
0x0>_0x20abd5['inArray'](this,_0x363181)&&(_0x20abd5['cleanData'](_0x5c8fae(this)),_0x3c72b1&&_0x3c72b1['replaceChild'](_0x3ee20a,this));

},_0x363181);

}
});
_0x20abd5['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x43f1e3,_0x20618c){
_0x20abd5['fn'][_0x43f1e3]=function(_0x241293){
for(var _0x899970=[],_0x522261=_0x20abd5(_0x241293),_0x45bfb6=_0x522261['length']-0x1,_0x44ab8d=0x0;
_0x44ab8d<=_0x45bfb6;
_0x44ab8d++)_0x241293=_0x44ab8d===_0x45bfb6?this:this['clone'](!0x0),_0x20abd5(_0x522261[_0x44ab8d])[_0x20618c](_0x241293),_0x3c2f37['apply'](_0x899970,_0x241293['get']());
return this['pushStack'](_0x899970);

};

});
var _0x127d0c=/^margin/,_0x4705dc=RegExp('^('+_0x23b686+')(?!px)[a-z%]+$','i'),_0x17a346=function(_0x12d5d0){
var _0x8ced54=_0x12d5d0['ownerDocument']['defaultView'];
return _0x8ced54&&_0x8ced54['opener']||(_0x8ced54=_0x5f032e),_0x8ced54['getComputedStyle'](_0x12d5d0);

},_0x31909c=function(){
if(_0x2ac821){
_0x2ac821['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x2ac821['innerHTML']='';
_0xdaec61['appendChild'](_0x2e0943);
var _0x491351=_0x5f032e['getComputedStyle'](_0x2ac821);
_0x216e3a='1%'!==_0x491351['top'];
_0x5f410a='2px'===_0x491351['marginLeft'];
_0x21fa09='4px'===_0x491351['width'];
_0x2ac821['style']['marginRight']='50%';
_0x3c53d1='4px'===_0x491351['marginRight'];
_0xdaec61['removeChild'](_0x2e0943);
_0x2ac821=null;

}
},_0x216e3a,_0x21fa09,_0x3c53d1,_0x5f410a,_0x2e0943=_0x53721e['createElement']('div'),_0x2ac821=_0x53721e['createElement']('div');
_0x2ac821['style']&&(_0x2ac821['style']['backgroundClip']='content-box',_0x2ac821['cloneNode'](!0x0)['style']['backgroundClip']='',_0x5216ed['clearCloneStyle']='content-box'===_0x2ac821['style']['backgroundClip'],_0x2e0943['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x2e0943['appendChild'](_0x2ac821),_0x20abd5['extend'](_0x5216ed,{
'pixelPosition':function(){
return _0x31909c(),_0x216e3a;

},'boxSizingReliable':function(){
return _0x31909c(),_0x21fa09;

},'pixelMarginRight':function(){
return _0x31909c(),_0x3c53d1;

},'reliableMarginLeft':function(){
return _0x31909c(),_0x5f410a;

}
}));
!0x0;
var _0x3527a4=/^(none|table(?!-c[ea]).+)/,_0x17a7d4=/^--/,_0x2c778={
'position':'absolute','visibility':'hidden','display':'block'
},_0x4d256d={
'letterSpacing':'0','fontWeight':'400'
},_0x46366b=['Webkit','Moz','ms'],_0x252a2f=_0x53721e['createElement']('div')['style'];
_0x20abd5['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x4465ac,_0x5527f7){
if(_0x5527f7){
var _0x50e001=_0x2df4ff(_0x4465ac,'opacity');
return''===_0x50e001?'1':_0x50e001;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x401048,_0x1b2748,_0x465aae,_0x2a8d32){
if(_0x401048&&0x3!==_0x401048['nodeType']&&0x8!==_0x401048['nodeType']&&_0x401048['style']){
var _0x234abc,_0x4b39bb,_0x25c4b1,_0x4659a7=_0x20abd5['camelCase'](_0x1b2748),_0x3918c3=_0x17a7d4['test'](_0x1b2748),_0x4c7d42=_0x401048['style'];
return _0x3918c3||(_0x1b2748=_0x4b6f84(_0x4659a7)),_0x25c4b1=_0x20abd5['cssHooks'][_0x1b2748]||_0x20abd5['cssHooks'][_0x4659a7],void 0x0===_0x465aae?_0x25c4b1&&'get'in _0x25c4b1&&void 0x0!==(_0x234abc=_0x25c4b1['get'](_0x401048,!0x1,_0x2a8d32))?_0x234abc:_0x4c7d42[_0x1b2748]:(_0x4b39bb=typeof _0x465aae,'string'===_0x4b39bb&&(_0x234abc=_0x15d934['exec'](_0x465aae))&&_0x234abc[0x1]&&(_0x465aae=_0xe56c32(_0x401048,_0x1b2748,_0x234abc),_0x4b39bb='number'),null!=_0x465aae&&_0x465aae===_0x465aae&&('number'===_0x4b39bb&&(_0x465aae+=_0x234abc&&_0x234abc[0x3]||(_0x20abd5['cssNumber'][_0x4659a7]?'':'px')),_0x5216ed['clearCloneStyle']||''!==_0x465aae||0x0!==_0x1b2748['indexOf']('background')||(_0x4c7d42[_0x1b2748]='inherit'),_0x25c4b1&&'set'in _0x25c4b1&&void 0x0===(_0x465aae=_0x25c4b1['set'](_0x401048,_0x465aae,_0x2a8d32))||(_0x3918c3?_0x4c7d42['setProperty'](_0x1b2748,_0x465aae):_0x4c7d42[_0x1b2748]=_0x465aae)),void 0x0);

}
},'css':function(_0x46b05d,_0x3b6c2f,_0x29cdc8,_0x211435){
var _0x2d3e4a,_0x284229,_0x140421,_0x34cfee=_0x20abd5['camelCase'](_0x3b6c2f);
return _0x17a7d4['test'](_0x3b6c2f)||(_0x3b6c2f=_0x4b6f84(_0x34cfee)),_0x140421=_0x20abd5['cssHooks'][_0x3b6c2f]||_0x20abd5['cssHooks'][_0x34cfee],_0x140421&&'get'in _0x140421&&(_0x2d3e4a=_0x140421['get'](_0x46b05d,!0x0,_0x29cdc8)),void 0x0===_0x2d3e4a&&(_0x2d3e4a=_0x2df4ff(_0x46b05d,_0x3b6c2f,_0x211435)),'normal'===_0x2d3e4a&&_0x3b6c2f in _0x4d256d&&(_0x2d3e4a=_0x4d256d[_0x3b6c2f]),''===_0x29cdc8||_0x29cdc8?(_0x284229=parseFloat(_0x2d3e4a),!0x0===_0x29cdc8||isFinite(_0x284229)?_0x284229||0x0:_0x2d3e4a):_0x2d3e4a;

}
});
_0x20abd5['each'](['height','width'],function(_0xf1c65f,_0x130e56){
_0x20abd5['cssHooks'][_0x130e56]={
'get':function(_0x14db2d,_0x145165,_0x56962c){
if(_0x145165)return!_0x3527a4['test'](_0x20abd5['css'](_0x14db2d,'display'))||_0x14db2d['getClientRects']()['length']&&_0x14db2d['getBoundingClientRect']()['width']?_0x14069f(_0x14db2d,_0x130e56,_0x56962c):_0x5ab815(_0x14db2d,_0x2c778,function(){
return _0x14069f(_0x14db2d,_0x130e56,_0x56962c);

});

},'set':function(_0x3982fe,_0x10c7bd,_0x42938a){
var _0x37a08e,_0x460c6d=_0x42938a&&_0x17a346(_0x3982fe);
_0x42938a=_0x42938a&&_0x28d153(_0x3982fe,_0x130e56,_0x42938a,'border-box'===_0x20abd5['css'](_0x3982fe,'boxSizing',!0x1,_0x460c6d),_0x460c6d);
return _0x42938a&&(_0x37a08e=_0x15d934['exec'](_0x10c7bd))&&'px'!==(_0x37a08e[0x3]||'px')&&(_0x3982fe['style'][_0x130e56]=_0x10c7bd,_0x10c7bd=_0x20abd5['css'](_0x3982fe,_0x130e56)),_0x4e7dcf(_0x3982fe,_0x10c7bd,_0x42938a);

}
};

});
_0x20abd5['cssHooks']['marginLeft']=_0x261bb1(_0x5216ed['reliableMarginLeft'],function(_0x497650,_0x41dd3c){
if(_0x41dd3c)return(parseFloat(_0x2df4ff(_0x497650,'marginLeft'))||_0x497650['getBoundingClientRect']()['left']-_0x5ab815(_0x497650,{
'marginLeft':0x0
},function(){
return _0x497650['getBoundingClientRect']()['left'];

}))+'px';

});
_0x20abd5['each']({
'margin':'','padding':'','border':'Width'
},function(_0x330509,_0x6c98ef){
_0x20abd5['cssHooks'][_0x330509+_0x6c98ef]={
'expand':function(_0x273e39){
var _0x21b63c=0x0,_0x4551a5={

};
for(_0x273e39='string'==typeof _0x273e39?_0x273e39['split']('\x20'):[_0x273e39];
0x4>_0x21b63c;
_0x21b63c++)_0x4551a5[_0x330509+_0x3a9e77[_0x21b63c]+_0x6c98ef]=_0x273e39[_0x21b63c]||_0x273e39[_0x21b63c-0x2]||_0x273e39[0x0];
return _0x4551a5;

}
};
_0x127d0c['test'](_0x330509)||(_0x20abd5['cssHooks'][_0x330509+_0x6c98ef]['set']=_0x4e7dcf);

});
_0x20abd5['fn']['extend']({
'css':function(_0x5f370c,_0x531509){
return _0x1c1c72(this,function(_0x1c7c27,_0x3e97df,_0x545a8b){
var _0x542019,_0x24cb41={

},_0x15e424=0x0;
if(Array['isArray'](_0x3e97df)){
_0x545a8b=_0x17a346(_0x1c7c27);
for(_0x542019=_0x3e97df['length'];
_0x15e424<_0x542019;
_0x15e424++)_0x24cb41[_0x3e97df[_0x15e424]]=_0x20abd5['css'](_0x1c7c27,_0x3e97df[_0x15e424],!0x1,_0x545a8b);
return _0x24cb41;

}return void 0x0!==_0x545a8b?_0x20abd5['style'](_0x1c7c27,_0x3e97df,_0x545a8b):_0x20abd5['css'](_0x1c7c27,_0x3e97df);

},_0x5f370c,_0x531509,0x1<arguments['length']);

}
});
_0x20abd5['Tween']=_0x58317a;
_0x58317a['prototype']={
'constructor':_0x58317a,'init':function(_0x313b68,_0x5b254f,_0x3d2390,_0x504557,_0x8cbf6f,_0x42780f){
this['elem']=_0x313b68;
this['prop']=_0x3d2390;
this['easing']=_0x8cbf6f||_0x20abd5['easing']['_default'];
this['options']=_0x5b254f;
this['start']=this['now']=this['cur']();
this['end']=_0x504557;
this['unit']=_0x42780f||(_0x20abd5['cssNumber'][_0x3d2390]?'':'px');

},'cur':function(){
var _0x71ec0=_0x58317a['propHooks'][this['prop']];
return _0x71ec0&&_0x71ec0['get']?_0x71ec0['get'](this):_0x58317a['propHooks']['_default']['get'](this);

},'run':function(_0x5f0859){
var _0x24a3bb,_0x7abdd5=_0x58317a['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x24a3bb=_0x20abd5['easing'][this['easing']](_0x5f0859,this['options']['duration']*_0x5f0859,0x0,0x1,this['options']['duration']):this['pos']=_0x24a3bb=_0x5f0859,this['now']=(this['end']-this['start'])*_0x24a3bb+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x7abdd5&&_0x7abdd5['set']?_0x7abdd5['set'](this):_0x58317a['propHooks']['_default']['set'](this),this;

}
};
_0x58317a['prototype']['init']['prototype']=_0x58317a['prototype'];
_0x58317a['propHooks']={
'_default':{
'get':function(_0x5e24ae){
var _0x444155;
return 0x1!==_0x5e24ae['elem']['nodeType']||null!=_0x5e24ae['elem'][_0x5e24ae['prop']]&&null==_0x5e24ae['elem']['style'][_0x5e24ae['prop']]?_0x5e24ae['elem'][_0x5e24ae['prop']]:(_0x444155=_0x20abd5['css'](_0x5e24ae['elem'],_0x5e24ae['prop'],''),_0x444155&&'auto'!==_0x444155?_0x444155:0x0);

},'set':function(_0x184392){
_0x20abd5['fx']['step'][_0x184392['prop']]?_0x20abd5['fx']['step'][_0x184392['prop']](_0x184392):0x1!==_0x184392['elem']['nodeType']||null==_0x184392['elem']['style'][_0x20abd5['cssProps'][_0x184392['prop']]]&&!_0x20abd5['cssHooks'][_0x184392['prop']]?_0x184392['elem'][_0x184392['prop']]=_0x184392['now']:_0x20abd5['style'](_0x184392['elem'],_0x184392['prop'],_0x184392['now']+_0x184392['unit']);

}
}
};
_0x58317a['propHooks']['scrollTop']=_0x58317a['propHooks']['scrollLeft']={
'set':function(_0x56f23a){
_0x56f23a['elem']['nodeType']&&_0x56f23a['elem']['parentNode']&&(_0x56f23a['elem'][_0x56f23a['prop']]=_0x56f23a['now']);

}
};
_0x20abd5['easing']={
'linear':function(_0x16c594){
return _0x16c594;

},'swing':function(_0x3d4703){
return 0.5-Math['cos'](_0x3d4703*Math['PI'])/0x2;

},'_default':'swing'
};
_0x20abd5['fx']=_0x58317a['prototype']['init'];
_0x20abd5['fx']['step']={

};
var _0x49e957,_0x11365d,_0x13f08f=/^(?:toggle|show|hide)$/,_0xa7f0c2=/queueHooks$/;
_0x20abd5['Animation']=_0x20abd5['extend'](_0x2de0a8,{
'tweeners':{
'*':[function(_0x363fdc,_0x2bde62){
var _0x319f05=this['createTween'](_0x363fdc,_0x2bde62);
return _0xe56c32(_0x319f05['elem'],_0x363fdc,_0x15d934['exec'](_0x2bde62),_0x319f05),_0x319f05;

}]
},'tweener':function(_0x55c61f,_0xec1c6b){
_0x20abd5['isFunction'](_0x55c61f)?(_0xec1c6b=_0x55c61f,_0x55c61f=['*']):_0x55c61f=_0x55c61f['match'](_0x4f38db);
for(var _0x4170c0,_0x5f4009=0x0,_0xade15a=_0x55c61f['length'];
_0x5f4009<_0xade15a;
_0x5f4009++)_0x4170c0=_0x55c61f[_0x5f4009],_0x2de0a8['tweeners'][_0x4170c0]=_0x2de0a8['tweeners'][_0x4170c0]||[],_0x2de0a8['tweeners'][_0x4170c0]['unshift'](_0xec1c6b);

},'prefilters':[function(_0x340044,_0x24d161,_0x1da484){
var _0x512fa4,_0x540834,_0x47ecd7,_0x115aca,_0x10e28d,_0x10c6b1,_0x1061bb,_0x304166,_0x38db4d='width'in _0x24d161||'height'in _0x24d161,_0xc2dfc7=this,_0x150834={

},_0x44f809=_0x340044['style'],_0x4ac053=_0x340044['nodeType']&&_0xf831b5(_0x340044),_0x26ac0a=_0x41141b['get'](_0x340044,'fxshow');
_0x1da484['queue']||(_0x115aca=_0x20abd5['_queueHooks'](_0x340044,'fx'),null==_0x115aca['unqueued']&&(_0x115aca['unqueued']=0x0,_0x10e28d=_0x115aca['empty']['fire'],_0x115aca['empty']['fire']=function(){
_0x115aca['unqueued']||_0x10e28d();

}),_0x115aca['unqueued']++,_0xc2dfc7['always'](function(){
_0xc2dfc7['always'](function(){
_0x115aca['unqueued']--;
_0x20abd5['queue'](_0x340044,'fx')['length']||_0x115aca['empty']['fire']();

});

}));
for(_0x512fa4 in _0x24d161)if(_0x540834=_0x24d161[_0x512fa4],_0x13f08f['test'](_0x540834)){
if(delete _0x24d161[_0x512fa4],_0x47ecd7=_0x47ecd7||'toggle'===_0x540834,_0x540834===(_0x4ac053?'hide':'show')){
if('show'!==_0x540834||!_0x26ac0a||void 0x0===_0x26ac0a[_0x512fa4])continue;
_0x4ac053=!0x0;

}_0x150834[_0x512fa4]=_0x26ac0a&&_0x26ac0a[_0x512fa4]||_0x20abd5['style'](_0x340044,_0x512fa4);

}if(_0x10c6b1=!_0x20abd5['isEmptyObject'](_0x24d161),_0x10c6b1||!_0x20abd5['isEmptyObject'](_0x150834))for(_0x512fa4 in(_0x38db4d&&0x1===_0x340044['nodeType']&&(_0x1da484['overflow']=[_0x44f809['overflow'],_0x44f809['overflowX'],_0x44f809['overflowY']],_0x1061bb=_0x26ac0a&&_0x26ac0a['display'],null==_0x1061bb&&(_0x1061bb=_0x41141b['get'](_0x340044,'display')),_0x304166=_0x20abd5['css'](_0x340044,'display'),'none'===_0x304166&&(_0x1061bb?_0x304166=_0x1061bb:(_0x568316([_0x340044],!0x0),_0x1061bb=_0x340044['style']['display']||_0x1061bb,_0x304166=_0x20abd5['css'](_0x340044,'display'),_0x568316([_0x340044]))),('inline'===_0x304166||'inline-block'===_0x304166&&null!=_0x1061bb)&&'none'===_0x20abd5['css'](_0x340044,'float')&&(_0x10c6b1||(_0xc2dfc7['done'](function(){
_0x44f809['display']=_0x1061bb;

}),null==_0x1061bb&&(_0x304166=_0x44f809['display'],_0x1061bb='none'===_0x304166?'':_0x304166)),_0x44f809['display']='inline-block')),_0x1da484['overflow']&&(_0x44f809['overflow']='hidden',_0xc2dfc7['always'](function(){
_0x44f809['overflow']=_0x1da484['overflow'][0x0];
_0x44f809['overflowX']=_0x1da484['overflow'][0x1];
_0x44f809['overflowY']=_0x1da484['overflow'][0x2];

})),_0x10c6b1=!0x1,_0x150834))_0x10c6b1||(_0x26ac0a?'hidden'in _0x26ac0a&&(_0x4ac053=_0x26ac0a['hidden']):_0x26ac0a=_0x41141b['access'](_0x340044,'fxshow',{
'display':_0x1061bb
}),_0x47ecd7&&(_0x26ac0a['hidden']=!_0x4ac053),_0x4ac053&&_0x568316([_0x340044],!0x0),_0xc2dfc7['done'](function(){
_0x4ac053||_0x568316([_0x340044]);
_0x41141b['remove'](_0x340044,'fxshow');
for(_0x512fa4 in _0x150834)_0x20abd5['style'](_0x340044,_0x512fa4,_0x150834[_0x512fa4]);

})),_0x10c6b1=_0x3f5dc8(_0x4ac053?_0x26ac0a[_0x512fa4]:0x0,_0x512fa4,_0xc2dfc7),_0x512fa4 in _0x26ac0a||(_0x26ac0a[_0x512fa4]=_0x10c6b1['start'],_0x4ac053&&(_0x10c6b1['end']=_0x10c6b1['start'],_0x10c6b1['start']=0x0));

}],'prefilter':function(_0x34d08a,_0x27daef){
_0x27daef?_0x2de0a8['prefilters']['unshift'](_0x34d08a):_0x2de0a8['prefilters']['push'](_0x34d08a);

}
});
_0x20abd5['speed']=function(_0x1ee181,_0x4d076a,_0x34fad3){
var _0x3e6da9=_0x1ee181&&'object'==typeof _0x1ee181?_0x20abd5['extend']({

},_0x1ee181):{
'complete':_0x34fad3||!_0x34fad3&&_0x4d076a||_0x20abd5['isFunction'](_0x1ee181)&&_0x1ee181,'duration':_0x1ee181,'easing':_0x34fad3&&_0x4d076a||_0x4d076a&&!_0x20abd5['isFunction'](_0x4d076a)&&_0x4d076a
};
return _0x20abd5['fx']['off']?_0x3e6da9['duration']=0x0:'number'!=typeof _0x3e6da9['duration']&&(_0x3e6da9['duration']in _0x20abd5['fx']['speeds']?_0x3e6da9['duration']=_0x20abd5['fx']['speeds'][_0x3e6da9['duration']]:_0x3e6da9['duration']=_0x20abd5['fx']['speeds']['_default']),null!=_0x3e6da9['queue']&&!0x0!==_0x3e6da9['queue']||(_0x3e6da9['queue']='fx'),_0x3e6da9['old']=_0x3e6da9['complete'],_0x3e6da9['complete']=function(){
_0x20abd5['isFunction'](_0x3e6da9['old'])&&_0x3e6da9['old']['call'](this);
_0x3e6da9['queue']&&_0x20abd5['dequeue'](this,_0x3e6da9['queue']);

},_0x3e6da9;

};
_0x20abd5['fn']['extend']({
'fadeTo':function(_0x5164fb,_0x3b5ce7,_0x5eceb0,_0x2fadfd){
return this['filter'](_0xf831b5)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x3b5ce7
},_0x5164fb,_0x5eceb0,_0x2fadfd);

},'animate':function(_0x21f01f,_0xd58548,_0x156b8d,_0x42baef){
var _0x5d5f2e=_0x20abd5['isEmptyObject'](_0x21f01f),_0x5a3135=_0x20abd5['speed'](_0xd58548,_0x156b8d,_0x42baef);
_0xd58548=function(){
var _0x27b713=_0x2de0a8(this,_0x20abd5['extend']({

},_0x21f01f),_0x5a3135);
(_0x5d5f2e||_0x41141b['get'](this,'finish'))&&_0x27b713['stop'](!0x0);

};
return _0xd58548['finish']=_0xd58548,_0x5d5f2e||!0x1===_0x5a3135['queue']?this['each'](_0xd58548):this['queue'](_0x5a3135['queue'],_0xd58548);

},'stop':function(_0x4f96db,_0xf8f768,_0x1afc08){
var _0x47c599=function(_0x2a8808){
var _0x42726d=_0x2a8808['stop'];
delete _0x2a8808['stop'];
_0x42726d(_0x1afc08);

};
return'string'!=typeof _0x4f96db&&(_0x1afc08=_0xf8f768,_0xf8f768=_0x4f96db,_0x4f96db=void 0x0),_0xf8f768&&!0x1!==_0x4f96db&&this['queue'](_0x4f96db||'fx',[]),this['each'](function(){
var _0x3ce45b=!0x0,_0x14992d=null!=_0x4f96db&&_0x4f96db+'queueHooks',_0x15667f=_0x20abd5['timers'],_0xd41611=_0x41141b['get'](this);
if(_0x14992d)_0xd41611[_0x14992d]&&_0xd41611[_0x14992d]['stop']&&_0x47c599(_0xd41611[_0x14992d]);
else for(_0x14992d in _0xd41611)_0xd41611[_0x14992d]&&_0xd41611[_0x14992d]['stop']&&_0xa7f0c2['test'](_0x14992d)&&_0x47c599(_0xd41611[_0x14992d]);
for(_0x14992d=_0x15667f['length'];
_0x14992d--;
)_0x15667f[_0x14992d]['elem']!==this||null!=_0x4f96db&&_0x15667f[_0x14992d]['queue']!==_0x4f96db||(_0x15667f[_0x14992d]['anim']['stop'](_0x1afc08),_0x3ce45b=!0x1,_0x15667f['splice'](_0x14992d,0x1));
!_0x3ce45b&&_0x1afc08||_0x20abd5['dequeue'](this,_0x4f96db);

});

},'finish':function(_0x5bed56){
return!0x1!==_0x5bed56&&(_0x5bed56=_0x5bed56||'fx'),this['each'](function(){
var _0x26c059,_0x507769=_0x41141b['get'](this),_0x2dcb97=_0x507769[_0x5bed56+'queue'];
_0x26c059=_0x507769[_0x5bed56+'queueHooks'];
var _0x2e14ee=_0x20abd5['timers'],_0x2a20ac=_0x2dcb97?_0x2dcb97['length']:0x0;
_0x507769['finish']=!0x0;
_0x20abd5['queue'](this,_0x5bed56,[]);
_0x26c059&&_0x26c059['stop']&&_0x26c059['stop']['call'](this,!0x0);
for(_0x26c059=_0x2e14ee['length'];
_0x26c059--;
)_0x2e14ee[_0x26c059]['elem']===this&&_0x2e14ee[_0x26c059]['queue']===_0x5bed56&&(_0x2e14ee[_0x26c059]['anim']['stop'](!0x0),_0x2e14ee['splice'](_0x26c059,0x1));
for(_0x26c059=0x0;
_0x26c059<_0x2a20ac;
_0x26c059++)_0x2dcb97[_0x26c059]&&_0x2dcb97[_0x26c059]['finish']&&_0x2dcb97[_0x26c059]['finish']['call'](this);
delete _0x507769['finish'];

});

}
});
_0x20abd5['each'](['toggle','show','hide'],function(_0x328b26,_0x1eecd8){
var _0x234a5d=_0x20abd5['fn'][_0x1eecd8];
_0x20abd5['fn'][_0x1eecd8]=function(_0x4ec658,_0x19e4ba,_0x468e23){
return null==_0x4ec658||'boolean'==typeof _0x4ec658?_0x234a5d['apply'](this,arguments):this['animate'](_0x20f405(_0x1eecd8,!0x0),_0x4ec658,_0x19e4ba,_0x468e23);

};

});
_0x20abd5['each']({
'slideDown':_0x20f405('show'),'slideUp':_0x20f405('hide'),'slideToggle':_0x20f405('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x5940ca,_0xdfa2c0){
_0x20abd5['fn'][_0x5940ca]=function(_0x1910c1,_0x5115e8,_0x15f0f8){
return this['animate'](_0xdfa2c0,_0x1910c1,_0x5115e8,_0x15f0f8);

};

});
_0x20abd5['timers']=[];
_0x20abd5['fx']['tick']=function(){
var _0x133932,_0x2bee6f=0x0,_0xfccc91=_0x20abd5['timers'];
for(_0x49e957=_0x20abd5['now']();
_0x2bee6f<_0xfccc91['length'];
_0x2bee6f++)_0x133932=_0xfccc91[_0x2bee6f],_0x133932()||_0xfccc91[_0x2bee6f]!==_0x133932||_0xfccc91['splice'](_0x2bee6f--,0x1);
_0xfccc91['length']||_0x20abd5['fx']['stop']();
_0x49e957=void 0x0;

};
_0x20abd5['fx']['timer']=function(_0x1a7248){
_0x20abd5['timers']['push'](_0x1a7248);
_0x20abd5['fx']['start']();

};
_0x20abd5['fx']['interval']=0xd;
_0x20abd5['fx']['start']=function(){
_0x11365d||(_0x11365d=!0x0,_0x3ac6d5());

};
_0x20abd5['fx']['stop']=function(){
_0x11365d=null;

};
_0x20abd5['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x20abd5['fn']['delay']=function(_0x4a0a18,_0x423a57){
return _0x4a0a18=_0x20abd5['fx']?_0x20abd5['fx']['speeds'][_0x4a0a18]||_0x4a0a18:_0x4a0a18,_0x423a57=_0x423a57||'fx',this['queue'](_0x423a57,function(_0x4b94d4,_0xe5118c){
var _0x4b9f1e=_0x5f032e['setTimeout'](_0x4b94d4,_0x4a0a18);
_0xe5118c['stop']=function(){
_0x5f032e['clearTimeout'](_0x4b9f1e);

};

});

};
var _0x52556b=_0x53721e['createElement']('input'),_0x47830e=_0x53721e['createElement']('select')['appendChild'](_0x53721e['createElement']('option'));
_0x52556b['type']='checkbox';
_0x5216ed['checkOn']=''!==_0x52556b['value'];
_0x5216ed['optSelected']=_0x47830e['selected'];
_0x52556b=_0x53721e['createElement']('input');
_0x52556b['value']='t';
_0x52556b['type']='radio';
_0x5216ed['radioValue']='t'===_0x52556b['value'];
var _0xce4a57,_0x2e3401=_0x20abd5['expr']['attrHandle'];
_0x20abd5['fn']['extend']({
'attr':function(_0x487f5e,_0x573b11){
return _0x1c1c72(this,_0x20abd5['attr'],_0x487f5e,_0x573b11,0x1<arguments['length']);

},'removeAttr':function(_0x382409){
return this['each'](function(){
_0x20abd5['removeAttr'](this,_0x382409);

});

}
});
_0x20abd5['extend']({
'attr':function(_0x32a1c3,_0x300d9b,_0x3b5883){
var _0x4da34d,_0x36e50e,_0x44c735=_0x32a1c3['nodeType'];
if(0x3!==_0x44c735&&0x8!==_0x44c735&&0x2!==_0x44c735)return'undefined'==typeof _0x32a1c3['getAttribute']?_0x20abd5['prop'](_0x32a1c3,_0x300d9b,_0x3b5883):(0x1===_0x44c735&&_0x20abd5['isXMLDoc'](_0x32a1c3)||(_0x36e50e=_0x20abd5['attrHooks'][_0x300d9b['toLowerCase']()]||(_0x20abd5['expr']['match']['bool']['test'](_0x300d9b)?_0xce4a57:void 0x0)),void 0x0!==_0x3b5883?null===_0x3b5883?void _0x20abd5['removeAttr'](_0x32a1c3,_0x300d9b):_0x36e50e&&'set'in _0x36e50e&&void 0x0!==(_0x4da34d=_0x36e50e['set'](_0x32a1c3,_0x3b5883,_0x300d9b))?_0x4da34d:(_0x32a1c3['setAttribute'](_0x300d9b,_0x3b5883+''),_0x3b5883):_0x36e50e&&'get'in _0x36e50e&&null!==(_0x4da34d=_0x36e50e['get'](_0x32a1c3,_0x300d9b))?_0x4da34d:(_0x4da34d=_0x20abd5['find']['attr'](_0x32a1c3,_0x300d9b),null==_0x4da34d?void 0x0:_0x4da34d));

},'attrHooks':{
'type':{
'set':function(_0x525d60,_0xb5db62){
if(!_0x5216ed['radioValue']&&'radio'===_0xb5db62&&_0x310d5b(_0x525d60,'input')){
var _0x3b735b=_0x525d60['value'];
return _0x525d60['setAttribute']('type',_0xb5db62),_0x3b735b&&(_0x525d60['value']=_0x3b735b),_0xb5db62;

}
}
}
},'removeAttr':function(_0x1fb882,_0x3b2d20){
var _0x415288,_0x33a9d6=0x0,_0x584b10=_0x3b2d20&&_0x3b2d20['match'](_0x4f38db);
if(_0x584b10&&0x1===_0x1fb882['nodeType'])for(;
_0x415288=_0x584b10[_0x33a9d6++];
)_0x1fb882['removeAttribute'](_0x415288);

}
});
_0xce4a57={
'set':function(_0x10208e,_0x5e1d2a,_0x5b93d2){
return!0x1===_0x5e1d2a?_0x20abd5['removeAttr'](_0x10208e,_0x5b93d2):_0x10208e['setAttribute'](_0x5b93d2,_0x5b93d2),_0x5b93d2;

}
};
_0x20abd5['each'](_0x20abd5['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x1fa7a0,_0xb89ff3){
var _0x2935e7=_0x2e3401[_0xb89ff3]||_0x20abd5['find']['attr'];
_0x2e3401[_0xb89ff3]=function(_0x5810d5,_0x2ea809,_0x56f32a){
var _0x48680e,_0x57f782,_0x248774=_0x2ea809['toLowerCase']();
return _0x56f32a||(_0x57f782=_0x2e3401[_0x248774],_0x2e3401[_0x248774]=_0x48680e,_0x48680e=null!=_0x2935e7(_0x5810d5,_0x2ea809,_0x56f32a)?_0x248774:null,_0x2e3401[_0x248774]=_0x57f782),_0x48680e;

};

});
var _0xf2d0ab=/^(?:input|select|textarea|button)$/i,_0x437b59=/^(?:a|area)$/i;
_0x20abd5['fn']['extend']({
'prop':function(_0x437f7a,_0x489f54){
return _0x1c1c72(this,_0x20abd5['prop'],_0x437f7a,_0x489f54,0x1<arguments['length']);

},'removeProp':function(_0x4f36bf){
return this['each'](function(){
delete this[_0x20abd5['propFix'][_0x4f36bf]||_0x4f36bf];

});

}
});
_0x20abd5['extend']({
'prop':function(_0x2465ca,_0x144520,_0x2d7fc8){
var _0x565314,_0x5b9079,_0x40fe9c=_0x2465ca['nodeType'];
if(0x3!==_0x40fe9c&&0x8!==_0x40fe9c&&0x2!==_0x40fe9c)return 0x1===_0x40fe9c&&_0x20abd5['isXMLDoc'](_0x2465ca)||(_0x144520=_0x20abd5['propFix'][_0x144520]||_0x144520,_0x5b9079=_0x20abd5['propHooks'][_0x144520]),void 0x0!==_0x2d7fc8?_0x5b9079&&'set'in _0x5b9079&&void 0x0!==(_0x565314=_0x5b9079['set'](_0x2465ca,_0x2d7fc8,_0x144520))?_0x565314:_0x2465ca[_0x144520]=_0x2d7fc8:_0x5b9079&&'get'in _0x5b9079&&null!==(_0x565314=_0x5b9079['get'](_0x2465ca,_0x144520))?_0x565314:_0x2465ca[_0x144520];

},'propHooks':{
'tabIndex':{
'get':function(_0x1e6199){
var _0x477a68=_0x20abd5['find']['attr'](_0x1e6199,'tabindex');
return _0x477a68?parseInt(_0x477a68,0xa):_0xf2d0ab['test'](_0x1e6199['nodeName'])||_0x437b59['test'](_0x1e6199['nodeName'])&&_0x1e6199['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x5216ed['optSelected']||(_0x20abd5['propHooks']['selected']={
'get':function(_0x723fe9){
_0x723fe9=_0x723fe9['parentNode'];
return _0x723fe9&&_0x723fe9['parentNode']&&_0x723fe9['parentNode']['selectedIndex'],null;

},'set':function(_0x542b1c){
_0x542b1c=_0x542b1c['parentNode'];
_0x542b1c&&(_0x542b1c['selectedIndex'],_0x542b1c['parentNode']&&_0x542b1c['parentNode']['selectedIndex']);

}
});
_0x20abd5['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x20abd5['propFix'][this['toLowerCase']()]=this;

});
_0x20abd5['fn']['extend']({
'addClass':function(_0x36c9b5){
var _0x49fafc,_0x3832c0,_0x525674,_0x1100d2,_0x306b2d,_0x1ae765,_0xa69cda=0x0;
if(_0x20abd5['isFunction'](_0x36c9b5))return this['each'](function(_0x451f27){
_0x20abd5(this)['addClass'](_0x36c9b5['call'](this,_0x451f27,_0x101cee(this)));

});
if('string'==typeof _0x36c9b5&&_0x36c9b5)for(_0x49fafc=_0x36c9b5['match'](_0x4f38db)||[];
_0x3832c0=this[_0xa69cda++];
)if(_0x1100d2=_0x101cee(_0x3832c0),_0x525674=0x1===_0x3832c0['nodeType']&&'\x20'+_0x41fbf8(_0x1100d2)+'\x20'){
for(_0x1ae765=0x0;
_0x306b2d=_0x49fafc[_0x1ae765++];
)0x0>_0x525674['indexOf']('\x20'+_0x306b2d+'\x20')&&(_0x525674+=_0x306b2d+'\x20');
_0x525674=_0x41fbf8(_0x525674);
_0x1100d2!==_0x525674&&_0x3832c0['setAttribute']('class',_0x525674);

}return this;

},'removeClass':function(_0x3ea404){
var _0x3dc50b,_0x463cbd,_0x476f0f,_0x1fcff5,_0xb68bc5,_0x1fd233,_0x527b70=0x0;
if(_0x20abd5['isFunction'](_0x3ea404))return this['each'](function(_0x348721){
_0x20abd5(this)['removeClass'](_0x3ea404['call'](this,_0x348721,_0x101cee(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x3ea404&&_0x3ea404)for(_0x3dc50b=_0x3ea404['match'](_0x4f38db)||[];
_0x463cbd=this[_0x527b70++];
)if(_0x1fcff5=_0x101cee(_0x463cbd),_0x476f0f=0x1===_0x463cbd['nodeType']&&'\x20'+_0x41fbf8(_0x1fcff5)+'\x20'){
for(_0x1fd233=0x0;
_0xb68bc5=_0x3dc50b[_0x1fd233++];
)for(;
-0x1<_0x476f0f['indexOf']('\x20'+_0xb68bc5+'\x20');
)_0x476f0f=_0x476f0f['replace']('\x20'+_0xb68bc5+'\x20','\x20');
_0x476f0f=_0x41fbf8(_0x476f0f);
_0x1fcff5!==_0x476f0f&&_0x463cbd['setAttribute']('class',_0x476f0f);

}return this;

},'toggleClass':function(_0x2e1f90,_0x5a8e65){
var _0x505aa4=typeof _0x2e1f90;
return'boolean'==typeof _0x5a8e65&&'string'===_0x505aa4?_0x5a8e65?this['addClass'](_0x2e1f90):this['removeClass'](_0x2e1f90):_0x20abd5['isFunction'](_0x2e1f90)?this['each'](function(_0x3be833){
_0x20abd5(this)['toggleClass'](_0x2e1f90['call'](this,_0x3be833,_0x101cee(this),_0x5a8e65),_0x5a8e65);

}):this['each'](function(){
var _0x56831b,_0x5c6a24,_0x420b94,_0x3a2608;
if('string'===_0x505aa4){
_0x5c6a24=0x0;
_0x420b94=_0x20abd5(this);
for(_0x3a2608=_0x2e1f90['match'](_0x4f38db)||[];
_0x56831b=_0x3a2608[_0x5c6a24++];
)_0x420b94['hasClass'](_0x56831b)?_0x420b94['removeClass'](_0x56831b):_0x420b94['addClass'](_0x56831b);

}else void 0x0!==_0x2e1f90&&'boolean'!==_0x505aa4||(_0x56831b=_0x101cee(this),_0x56831b&&_0x41141b['set'](this,'__className__',_0x56831b),this['setAttribute']&&this['setAttribute']('class',_0x56831b||!0x1===_0x2e1f90?'':_0x41141b['get'](this,'__className__')||''));

});

},'hasClass':function(_0x2bdf91){
var _0x47cea0,_0x117dcf=0x0;
for(_0x2bdf91='\x20'+_0x2bdf91+'\x20';
_0x47cea0=this[_0x117dcf++];
)if(0x1===_0x47cea0['nodeType']&&-0x1<('\x20'+_0x41fbf8(_0x101cee(_0x47cea0))+'\x20')['indexOf'](_0x2bdf91))return!0x0;
return!0x1;

}
});
var _0x3e3202=/\r/g;
_0x20abd5['fn']['extend']({
'val':function(_0x512450){
var _0x47b0f5,_0x714741,_0x44d9bf,_0x3ad7f6=this[0x0];
if(arguments['length'])return _0x44d9bf=_0x20abd5['isFunction'](_0x512450),this['each'](function(_0x48f364){
var _0x589d34;
0x1===this['nodeType']&&(_0x589d34=_0x44d9bf?_0x512450['call'](this,_0x48f364,_0x20abd5(this)['val']()):_0x512450,null==_0x589d34?_0x589d34='':'number'==typeof _0x589d34?_0x589d34+='':Array['isArray'](_0x589d34)&&(_0x589d34=_0x20abd5['map'](_0x589d34,function(_0x306957){
return null==_0x306957?'':_0x306957+'';

})),_0x47b0f5=_0x20abd5['valHooks'][this['type']]||_0x20abd5['valHooks'][this['nodeName']['toLowerCase']()],_0x47b0f5&&'set'in _0x47b0f5&&void 0x0!==_0x47b0f5['set'](this,_0x589d34,'value')||(this['value']=_0x589d34));

});
if(_0x3ad7f6)return _0x47b0f5=_0x20abd5['valHooks'][_0x3ad7f6['type']]||_0x20abd5['valHooks'][_0x3ad7f6['nodeName']['toLowerCase']()],_0x47b0f5&&'get'in _0x47b0f5&&void 0x0!==(_0x714741=_0x47b0f5['get'](_0x3ad7f6,'value'))?_0x714741:(_0x714741=_0x3ad7f6['value'],'string'==typeof _0x714741?_0x714741['replace'](_0x3e3202,''):null==_0x714741?'':_0x714741);

}
});
_0x20abd5['extend']({
'valHooks':{
'option':{
'get':function(_0x42d237){
var _0x25a924=_0x20abd5['find']['attr'](_0x42d237,'value');
return null!=_0x25a924?_0x25a924:_0x41fbf8(_0x20abd5['text'](_0x42d237));

}
},'select':{
'get':function(_0x37d7ac){
var _0x3e98cf,_0x339286,_0x2e57ee=_0x37d7ac['options'],_0x536732=_0x37d7ac['selectedIndex'],_0x4d5d45='select-one'===_0x37d7ac['type'],_0x430fa8=_0x4d5d45?null:[],_0x38e20c=_0x4d5d45?_0x536732+0x1:_0x2e57ee['length'];
for(_0x339286=0x0>_0x536732?_0x38e20c:_0x4d5d45?_0x536732:0x0;
_0x339286<_0x38e20c;
_0x339286++)if(_0x3e98cf=_0x2e57ee[_0x339286],(_0x3e98cf['selected']||_0x339286===_0x536732)&&!_0x3e98cf['disabled']&&(!_0x3e98cf['parentNode']['disabled']||!_0x310d5b(_0x3e98cf['parentNode'],'optgroup'))){
if(_0x37d7ac=_0x20abd5(_0x3e98cf)['val'](),_0x4d5d45)return _0x37d7ac;
_0x430fa8['push'](_0x37d7ac);

}return _0x430fa8;

},'set':function(_0x46973b,_0x501a92){
for(var _0x25a7fd,_0x354943,_0x374039=_0x46973b['options'],_0x53ccca=_0x20abd5['makeArray'](_0x501a92),_0x12fc26=_0x374039['length'];
_0x12fc26--;
)_0x354943=_0x374039[_0x12fc26],(_0x354943['selected']=-0x1<_0x20abd5['inArray'](_0x20abd5['valHooks']['option']['get'](_0x354943),_0x53ccca))&&(_0x25a7fd=!0x0);
return _0x25a7fd||(_0x46973b['selectedIndex']=-0x1),_0x53ccca;

}
}
}
});
_0x20abd5['each'](['radio','checkbox'],function(){
_0x20abd5['valHooks'][this]={
'set':function(_0x358ca0,_0xb7c97e){
if(Array['isArray'](_0xb7c97e))return _0x358ca0['checked']=-0x1<_0x20abd5['inArray'](_0x20abd5(_0x358ca0)['val'](),_0xb7c97e);

}
};
_0x5216ed['checkOn']||(_0x20abd5['valHooks'][this]['get']=function(_0x1b5fe1){
return null===_0x1b5fe1['getAttribute']('value')?'on':_0x1b5fe1['value'];

});

});
var _0x5e97a9=/^(?:focusinfocus|focusoutblur)$/;
_0x20abd5['extend'](_0x20abd5['event'],{
'trigger':function(_0x6dcc3d,_0x5c263d,_0x2cc051,_0x2e4c4a){
var _0x4e099f,_0x12d7ff,_0x4cf757,_0x20df38,_0x2f270f,_0x3a9bfc,_0x224c7f,_0x14eb57=[_0x2cc051||_0x53721e],_0x58c7d4=_0x19d1f9['call'](_0x6dcc3d,'type')?_0x6dcc3d['type']:_0x6dcc3d;
_0x4e099f=_0x19d1f9['call'](_0x6dcc3d,'namespace')?_0x6dcc3d['namespace']['split']('.'):[];
if(_0x12d7ff=_0x4cf757=_0x2cc051=_0x2cc051||_0x53721e,0x3!==_0x2cc051['nodeType']&&0x8!==_0x2cc051['nodeType']&&!_0x5e97a9['test'](_0x58c7d4+_0x20abd5['event']['triggered'])&&(-0x1<_0x58c7d4['indexOf']('.')&&(_0x4e099f=_0x58c7d4['split']('.'),_0x58c7d4=_0x4e099f['shift'](),_0x4e099f['sort']()),_0x2f270f=0x0>_0x58c7d4['indexOf'](':')&&'on'+_0x58c7d4,_0x6dcc3d=_0x6dcc3d[_0x20abd5['expando']]?_0x6dcc3d:new _0x20abd5['Event'](_0x58c7d4,'object'==typeof _0x6dcc3d&&_0x6dcc3d),_0x6dcc3d['isTrigger']=_0x2e4c4a?0x2:0x3,_0x6dcc3d['namespace']=_0x4e099f['join']('.'),_0x6dcc3d['rnamespace']=_0x6dcc3d['namespace']?RegExp('(^|\x5c.)'+_0x4e099f['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x6dcc3d['result']=void 0x0,_0x6dcc3d['target']||(_0x6dcc3d['target']=_0x2cc051),_0x5c263d=null==_0x5c263d?[_0x6dcc3d]:_0x20abd5['makeArray'](_0x5c263d,[_0x6dcc3d]),_0x224c7f=_0x20abd5['event']['special'][_0x58c7d4]||{

},_0x2e4c4a||!_0x224c7f['trigger']||!0x1!==_0x224c7f['trigger']['apply'](_0x2cc051,_0x5c263d))){
if(!_0x2e4c4a&&!_0x224c7f['noBubble']&&!_0x20abd5['isWindow'](_0x2cc051)){
_0x20df38=_0x224c7f['delegateType']||_0x58c7d4;
for(_0x5e97a9['test'](_0x20df38+_0x58c7d4)||(_0x12d7ff=_0x12d7ff['parentNode']);
_0x12d7ff;
_0x12d7ff=_0x12d7ff['parentNode'])_0x14eb57['push'](_0x12d7ff),_0x4cf757=_0x12d7ff;
_0x4cf757===(_0x2cc051['ownerDocument']||_0x53721e)&&_0x14eb57['push'](_0x4cf757['defaultView']||_0x4cf757['parentWindow']||_0x5f032e);

}for(_0x4e099f=0x0;
(_0x12d7ff=_0x14eb57[_0x4e099f++])&&!_0x6dcc3d['isPropagationStopped']();
)_0x6dcc3d['type']=0x1<_0x4e099f?_0x20df38:_0x224c7f['bindType']||_0x58c7d4,(_0x3a9bfc=(_0x41141b['get'](_0x12d7ff,'events')||{

})[_0x6dcc3d['type']]&&_0x41141b['get'](_0x12d7ff,'handle'))&&_0x3a9bfc['apply'](_0x12d7ff,_0x5c263d),(_0x3a9bfc=_0x2f270f&&_0x12d7ff[_0x2f270f])&&_0x3a9bfc['apply']&&_0x1542ab(_0x12d7ff)&&(_0x6dcc3d['result']=_0x3a9bfc['apply'](_0x12d7ff,_0x5c263d),!0x1===_0x6dcc3d['result']&&_0x6dcc3d['preventDefault']());
return _0x6dcc3d['type']=_0x58c7d4,_0x2e4c4a||_0x6dcc3d['isDefaultPrevented']()||_0x224c7f['_default']&&!0x1!==_0x224c7f['_default']['apply'](_0x14eb57['pop'](),_0x5c263d)||!_0x1542ab(_0x2cc051)||_0x2f270f&&_0x20abd5['isFunction'](_0x2cc051[_0x58c7d4])&&!_0x20abd5['isWindow'](_0x2cc051)&&(_0x4cf757=_0x2cc051[_0x2f270f],_0x4cf757&&(_0x2cc051[_0x2f270f]=null),_0x20abd5['event']['triggered']=_0x58c7d4,_0x2cc051[_0x58c7d4](),_0x20abd5['event']['triggered']=void 0x0,_0x4cf757&&(_0x2cc051[_0x2f270f]=_0x4cf757)),_0x6dcc3d['result'];

}
},'simulate':function(_0x1d0641,_0x15b8a5,_0x133854){
_0x1d0641=_0x20abd5['extend'](new _0x20abd5['Event'](),_0x133854,{
'type':_0x1d0641,'isSimulated':!0x0
});
_0x20abd5['event']['trigger'](_0x1d0641,null,_0x15b8a5);

}
});
_0x20abd5['fn']['extend']({
'trigger':function(_0x441f33,_0x412b5f){
return this['each'](function(){
_0x20abd5['event']['trigger'](_0x441f33,_0x412b5f,this);

});

},'triggerHandler':function(_0xa8c720,_0x1cefc0){
var _0x53f6d5=this[0x0];
if(_0x53f6d5)return _0x20abd5['event']['trigger'](_0xa8c720,_0x1cefc0,_0x53f6d5,!0x0);

}
});
_0x20abd5['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x524d6c,_0x3baf49){
_0x20abd5['fn'][_0x3baf49]=function(_0x2e1483,_0x627941){
return 0x0<arguments['length']?this['on'](_0x3baf49,null,_0x2e1483,_0x627941):this['trigger'](_0x3baf49);

};

});
_0x20abd5['fn']['extend']({
'hover':function(_0x32e148,_0x1fa9ab){
return this['mouseenter'](_0x32e148)['mouseleave'](_0x1fa9ab||_0x32e148);

}
});
_0x5216ed['focusin']='onfocusin'in _0x5f032e;
_0x5216ed['focusin']||_0x20abd5['each']({
'focus':'focusin','blur':'focusout'
},function(_0x192cef,_0x2c56ac){
var _0x575fa4=function(_0x1c4233){
_0x20abd5['event']['simulate'](_0x2c56ac,_0x1c4233['target'],_0x20abd5['event']['fix'](_0x1c4233));

};
_0x20abd5['event']['special'][_0x2c56ac]={
'setup':function(){
var _0x5c11b3=this['ownerDocument']||this,_0xb7e43c=_0x41141b['access'](_0x5c11b3,_0x2c56ac);
_0xb7e43c||_0x5c11b3['addEventListener'](_0x192cef,_0x575fa4,!0x0);
_0x41141b['access'](_0x5c11b3,_0x2c56ac,(_0xb7e43c||0x0)+0x1);

},'teardown':function(){
var _0x289d54=this['ownerDocument']||this,_0x192006=_0x41141b['access'](_0x289d54,_0x2c56ac)-0x1;
_0x192006?_0x41141b['access'](_0x289d54,_0x2c56ac,_0x192006):(_0x289d54['removeEventListener'](_0x192cef,_0x575fa4,!0x0),_0x41141b['remove'](_0x289d54,_0x2c56ac));

}
};

});
var _0x349dd9=_0x5f032e['location'],_0x3950fa=_0x20abd5['now'](),_0x57a0f8=/\?/;
_0x20abd5['parseXML']=function(_0x139f3d){
var _0xf7d668;
if(!_0x139f3d||'string'!=typeof _0x139f3d)return null;
try{
_0xf7d668=new _0x5f032e['DOMParser']()['parseFromString'](_0x139f3d,'text/xml');

}catch(_0x3b980b){
_0xf7d668=void 0x0;

}return _0xf7d668&&!_0xf7d668['getElementsByTagName']('parsererror')['length']||_0x20abd5['error']('Invalid\x20XML:\x20'+_0x139f3d),_0xf7d668;

};
var _0x1f7818=/\[\]$/,_0x166a55=/\r?\n/g,_0x947714=/^(?:submit|button|image|reset|file)$/i,_0x230df5=/^(?:input|select|textarea|keygen)/i;
_0x20abd5['param']=function(_0x31bd0b,_0x28152c){
var _0x2a4612,_0x4e59c6=[],_0x44b9f9=function(_0x14390e,_0x5cf989){
var _0x2b493f=_0x20abd5['isFunction'](_0x5cf989)?_0x5cf989():_0x5cf989;
_0x4e59c6[_0x4e59c6['length']]=encodeURIComponent(_0x14390e)+'='+encodeURIComponent(null==_0x2b493f?'':_0x2b493f);

};
if(Array['isArray'](_0x31bd0b)||_0x31bd0b['jquery']&&!_0x20abd5['isPlainObject'](_0x31bd0b))_0x20abd5['each'](_0x31bd0b,function(){
_0x44b9f9(this['name'],this['value']);

});
else for(_0x2a4612 in _0x31bd0b)_0x472e51(_0x2a4612,_0x31bd0b[_0x2a4612],_0x28152c,_0x44b9f9);
return _0x4e59c6['join']('&');

};
_0x20abd5['fn']['extend']({
'serialize':function(){
return _0x20abd5['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x4d8baa=_0x20abd5['prop'](this,'elements');
return _0x4d8baa?_0x20abd5['makeArray'](_0x4d8baa):this;

})['filter'](function(){
var _0x46f148=this['type'];
return this['name']&&!_0x20abd5(this)['is'](':disabled')&&_0x230df5['test'](this['nodeName'])&&!_0x947714['test'](_0x46f148)&&(this['checked']||!_0x3aaa00['test'](_0x46f148));

})['map'](function(_0x5975c7,_0x4fea80){
var _0x29b874=_0x20abd5(this)['val']();
return null==_0x29b874?null:Array['isArray'](_0x29b874)?_0x20abd5['map'](_0x29b874,function(_0x406e68){
return{
'name':_0x4fea80['name'],'value':_0x406e68['replace'](_0x166a55,'\x0d\x0a')
};

}):{
'name':_0x4fea80['name'],'value':_0x29b874['replace'](_0x166a55,'\x0d\x0a')
};

})['get']();

}
});
var _0x12e729=/%20/g,_0x2a2f5e=/#.*$/,_0x3604ca=/([?&])_=[^&]*/,_0x5ea984=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x506bb9=/^(?:GET|HEAD)$/,_0x5e3d92=/^\/\//,_0x5b3c2a={

},_0x34046f={

},_0x3b0b7a='*/'['concat']('*'),_0x107ba3=_0x53721e['createElement']('a');
_0x107ba3['href']=_0x349dd9['href'];
_0x20abd5['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x349dd9['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x349dd9['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x3b0b7a,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x20abd5['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x1ab121,_0xc80c06){
return _0xc80c06?_0x4b90b0(_0x4b90b0(_0x1ab121,_0x20abd5['ajaxSettings']),_0xc80c06):_0x4b90b0(_0x20abd5['ajaxSettings'],_0x1ab121);

},'ajaxPrefilter':_0x4cf2b7(_0x5b3c2a),'ajaxTransport':_0x4cf2b7(_0x34046f),'ajax':function(_0x4ea14c,_0x3592a1){
function _0x53f8ba(_0x2c5cac,_0x580449,_0x428dcd,_0x4cf190){
var _0x2fb7e3,_0x519c31,_0x3fc591,_0x22c344,_0x269b75=_0x580449;
if(!_0x3f7cc7){
_0x3f7cc7=!0x0;
_0x3ced65&&_0x5f032e['clearTimeout'](_0x3ced65);
_0x284a8f=void 0x0;
_0x180b27=_0x4cf190||'';
_0x398388['readyState']=0x0<_0x2c5cac?0x4:0x0;
_0x4cf190=0xc8<=_0x2c5cac&&0x12c>_0x2c5cac||0x130===_0x2c5cac;
if(_0x428dcd){
_0x3fc591=_0x3947d6;
for(var _0x3a93b8=_0x398388,_0x4677bc,_0x20313f,_0x34a5af,_0x4fac51,_0x231afa=_0x3fc591['contents'],_0x13630f=_0x3fc591['dataTypes'];
'*'===_0x13630f[0x0];
)_0x13630f['shift'](),void 0x0===_0x4677bc&&(_0x4677bc=_0x3fc591['mimeType']||_0x3a93b8['getResponseHeader']('Content-Type'));
if(_0x4677bc)for(_0x20313f in _0x231afa)if(_0x231afa[_0x20313f]&&_0x231afa[_0x20313f]['test'](_0x4677bc)){
_0x13630f['unshift'](_0x20313f);
break;

}if(_0x13630f[0x0]in _0x428dcd)_0x34a5af=_0x13630f[0x0];
else{
for(_0x20313f in _0x428dcd){
if(!_0x13630f[0x0]||_0x3fc591['converters'][_0x20313f+'\x20'+_0x13630f[0x0]]){
_0x34a5af=_0x20313f;
break;

}_0x4fac51||(_0x4fac51=_0x20313f);

}_0x34a5af=_0x34a5af||_0x4fac51;

}_0x3fc591=_0x428dcd=_0x34a5af?(_0x34a5af!==_0x13630f[0x0]&&_0x13630f['unshift'](_0x34a5af),_0x428dcd[_0x34a5af]):void 0x0;

}var _0x3adc2d;
_0x4689f6:{
_0x428dcd=_0x3947d6;
_0x4677bc=_0x3fc591;
_0x20313f=_0x398388;
_0x34a5af=_0x4cf190;
var _0x276bf8,_0x4ce039,_0x335304;
_0x3fc591={

};
_0x3a93b8=_0x428dcd['dataTypes']['slice']();
if(_0x3a93b8[0x1])for(_0x276bf8 in _0x428dcd['converters'])_0x3fc591[_0x276bf8['toLowerCase']()]=_0x428dcd['converters'][_0x276bf8];
for(_0x4fac51=_0x3a93b8['shift']();
_0x4fac51;
)if(_0x428dcd['responseFields'][_0x4fac51]&&(_0x20313f[_0x428dcd['responseFields'][_0x4fac51]]=_0x4677bc),!_0x335304&&_0x34a5af&&_0x428dcd['dataFilter']&&(_0x4677bc=_0x428dcd['dataFilter'](_0x4677bc,_0x428dcd['dataType'])),_0x335304=_0x4fac51,_0x4fac51=_0x3a93b8['shift']())if('*'===_0x4fac51)_0x4fac51=_0x335304;
else if('*'!==_0x335304&&_0x335304!==_0x4fac51){
if(_0x276bf8=_0x3fc591[_0x335304+'\x20'+_0x4fac51]||_0x3fc591['*\x20'+_0x4fac51],!_0x276bf8)for(_0x3adc2d in _0x3fc591)if(_0x4ce039=_0x3adc2d['split']('\x20'),_0x4ce039[0x1]===_0x4fac51&&(_0x276bf8=_0x3fc591[_0x335304+'\x20'+_0x4ce039[0x0]]||_0x3fc591['*\x20'+_0x4ce039[0x0]])){
!0x0===_0x276bf8?_0x276bf8=_0x3fc591[_0x3adc2d]:!0x0!==_0x3fc591[_0x3adc2d]&&(_0x4fac51=_0x4ce039[0x0],_0x3a93b8['unshift'](_0x4ce039[0x1]));
break;

}if(!0x0!==_0x276bf8)if(_0x276bf8&&_0x428dcd['throws'])_0x4677bc=_0x276bf8(_0x4677bc);
else try{
_0x4677bc=_0x276bf8(_0x4677bc);

}catch(_0x3bd4fa){
_0x3adc2d={
'state':'parsererror','error':_0x276bf8?_0x3bd4fa:'No\x20conversion\x20from\x20'+_0x335304+'\x20to\x20'+_0x4fac51
};
break _0x4689f6;

}
}_0x3adc2d={
'state':'success','data':_0x4677bc
};

}_0x3fc591=_0x3adc2d;
_0x4cf190?(_0x3947d6['ifModified']&&(_0x22c344=_0x398388['getResponseHeader']('Last-Modified'),_0x22c344&&(_0x20abd5['lastModified'][_0x4299bc]=_0x22c344),_0x22c344=_0x398388['getResponseHeader']('etag'),_0x22c344&&(_0x20abd5['etag'][_0x4299bc]=_0x22c344)),0xcc===_0x2c5cac||'HEAD'===_0x3947d6['type']?_0x269b75='nocontent':0x130===_0x2c5cac?_0x269b75='notmodified':(_0x269b75=_0x3fc591['state'],_0x2fb7e3=_0x3fc591['data'],_0x519c31=_0x3fc591['error'],_0x4cf190=!_0x519c31)):(_0x519c31=_0x269b75,!_0x2c5cac&&_0x269b75||(_0x269b75='error',0x0>_0x2c5cac&&(_0x2c5cac=0x0)));
_0x398388['status']=_0x2c5cac;
_0x398388['statusText']=(_0x580449||_0x269b75)+'';
_0x4cf190?_0x24a93d['resolveWith'](_0x14cb92,[_0x2fb7e3,_0x269b75,_0x398388]):_0x24a93d['rejectWith'](_0x14cb92,[_0x398388,_0x269b75,_0x519c31]);
_0x398388['statusCode'](_0x27fb5e);
_0x27fb5e=void 0x0;
_0x4ecc8b&&_0x159d4b['trigger'](_0x4cf190?'ajaxSuccess':'ajaxError',[_0x398388,_0x3947d6,_0x4cf190?_0x2fb7e3:_0x519c31]);
_0x3a71f0['fireWith'](_0x14cb92,[_0x398388,_0x269b75]);
_0x4ecc8b&&(_0x159d4b['trigger']('ajaxComplete',[_0x398388,_0x3947d6]),--_0x20abd5['active']||_0x20abd5['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x4ea14c&&(_0x3592a1=_0x4ea14c,_0x4ea14c=void 0x0);
_0x3592a1=_0x3592a1||{

};
var _0x284a8f,_0x4299bc,_0x180b27,_0x55c478,_0x3ced65,_0x2dff9c,_0x3f7cc7,_0x4ecc8b,_0x55edea,_0x1e54b4,_0x3947d6=_0x20abd5['ajaxSetup']({

},_0x3592a1),_0x14cb92=_0x3947d6['context']||_0x3947d6,_0x159d4b=_0x3947d6['context']&&(_0x14cb92['nodeType']||_0x14cb92['jquery'])?_0x20abd5(_0x14cb92):_0x20abd5['event'],_0x24a93d=_0x20abd5['Deferred'](),_0x3a71f0=_0x20abd5['Callbacks']('once\x20memory'),_0x27fb5e=_0x3947d6['statusCode']||{

},_0x1ac0e3={

},_0x3e5e7a={

},_0xb1bc0f='canceled',_0x398388={
'readyState':0x0,'getResponseHeader':function(_0x53bd75){
var _0x2bb68f;
if(_0x3f7cc7){
if(!_0x55c478)for(_0x55c478={

};
_0x2bb68f=_0x5ea984['exec'](_0x180b27);
)_0x55c478[_0x2bb68f[0x1]['toLowerCase']()]=_0x2bb68f[0x2];
_0x2bb68f=_0x55c478[_0x53bd75['toLowerCase']()];

}return null==_0x2bb68f?null:_0x2bb68f;

},'getAllResponseHeaders':function(){
return _0x3f7cc7?_0x180b27:null;

},'setRequestHeader':function(_0x1a56f2,_0x4fa064){
return null==_0x3f7cc7&&(_0x1a56f2=_0x3e5e7a[_0x1a56f2['toLowerCase']()]=_0x3e5e7a[_0x1a56f2['toLowerCase']()]||_0x1a56f2,_0x1ac0e3[_0x1a56f2]=_0x4fa064),this;

},'overrideMimeType':function(_0x5846c7){
return null==_0x3f7cc7&&(_0x3947d6['mimeType']=_0x5846c7),this;

},'statusCode':function(_0x1f9a0a){
var _0x8944e;
if(_0x1f9a0a)if(_0x3f7cc7)_0x398388['always'](_0x1f9a0a[_0x398388['status']]);
else for(_0x8944e in _0x1f9a0a)_0x27fb5e[_0x8944e]=[_0x27fb5e[_0x8944e],_0x1f9a0a[_0x8944e]];
return this;

},'abort':function(_0x24cbe4){
_0x24cbe4=_0x24cbe4||_0xb1bc0f;
return _0x284a8f&&_0x284a8f['abort'](_0x24cbe4),_0x53f8ba(0x0,_0x24cbe4),this;

}
};
if(_0x24a93d['promise'](_0x398388),_0x3947d6['url']=((_0x4ea14c||_0x3947d6['url']||_0x349dd9['href'])+'')['replace'](_0x5e3d92,_0x349dd9['protocol']+'//'),_0x3947d6['type']=_0x3592a1['method']||_0x3592a1['type']||_0x3947d6['method']||_0x3947d6['type'],_0x3947d6['dataTypes']=(_0x3947d6['dataType']||'*')['toLowerCase']()['match'](_0x4f38db)||[''],null==_0x3947d6['crossDomain']){
_0x2dff9c=_0x53721e['createElement']('a');
try{
_0x2dff9c['href']=_0x3947d6['url'],_0x2dff9c['href']=_0x2dff9c['href'],_0x3947d6['crossDomain']=_0x107ba3['protocol']+'//'+_0x107ba3['host']!=_0x2dff9c['protocol']+'//'+_0x2dff9c['host'];

}catch(_0x52cefc){
_0x3947d6['crossDomain']=!0x0;

}
}if(_0x3947d6['data']&&_0x3947d6['processData']&&'string'!=typeof _0x3947d6['data']&&(_0x3947d6['data']=_0x20abd5['param'](_0x3947d6['data'],_0x3947d6['traditional'])),_0x1a23b5(_0x5b3c2a,_0x3947d6,_0x3592a1,_0x398388),_0x3f7cc7)return _0x398388;
(_0x4ecc8b=_0x20abd5['event']&&_0x3947d6['global'])&&0x0===_0x20abd5['active']++&&_0x20abd5['event']['trigger']('ajaxStart');
_0x3947d6['type']=_0x3947d6['type']['toUpperCase']();
_0x3947d6['hasContent']=!_0x506bb9['test'](_0x3947d6['type']);
_0x4299bc=_0x3947d6['url']['replace'](_0x2a2f5e,'');
_0x3947d6['hasContent']?_0x3947d6['data']&&_0x3947d6['processData']&&0x0===(_0x3947d6['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x3947d6['data']=_0x3947d6['data']['replace'](_0x12e729,'+')):(_0x1e54b4=_0x3947d6['url']['slice'](_0x4299bc['length']),_0x3947d6['data']&&(_0x4299bc+=(_0x57a0f8['test'](_0x4299bc)?'&':'?')+_0x3947d6['data'],delete _0x3947d6['data']),!0x1===_0x3947d6['cache']&&(_0x4299bc=_0x4299bc['replace'](_0x3604ca,'$1'),_0x1e54b4=(_0x57a0f8['test'](_0x4299bc)?'&':'?')+'_='+_0x3950fa++ +_0x1e54b4),_0x3947d6['url']=_0x4299bc+_0x1e54b4);
_0x3947d6['ifModified']&&(_0x20abd5['lastModified'][_0x4299bc]&&_0x398388['setRequestHeader']('If-Modified-Since',_0x20abd5['lastModified'][_0x4299bc]),_0x20abd5['etag'][_0x4299bc]&&_0x398388['setRequestHeader']('If-None-Match',_0x20abd5['etag'][_0x4299bc]));
(_0x3947d6['data']&&_0x3947d6['hasContent']&&!0x1!==_0x3947d6['contentType']||_0x3592a1['contentType'])&&_0x398388['setRequestHeader']('Content-Type',_0x3947d6['contentType']);
_0x398388['setRequestHeader']('Accept',_0x3947d6['dataTypes'][0x0]&&_0x3947d6['accepts'][_0x3947d6['dataTypes'][0x0]]?_0x3947d6['accepts'][_0x3947d6['dataTypes'][0x0]]+('*'!==_0x3947d6['dataTypes'][0x0]?',\x20'+_0x3b0b7a+';
\x20q=0.01':''):_0x3947d6['accepts']['*']);
for(_0x55edea in _0x3947d6['headers'])_0x398388['setRequestHeader'](_0x55edea,_0x3947d6['headers'][_0x55edea]);
if(_0x3947d6['beforeSend']&&(!0x1===_0x3947d6['beforeSend']['call'](_0x14cb92,_0x398388,_0x3947d6)||_0x3f7cc7))return _0x398388['abort']();
if(_0xb1bc0f='abort',_0x3a71f0['add'](_0x3947d6['complete']),_0x398388['done'](_0x3947d6['success']),_0x398388['fail'](_0x3947d6['error']),_0x284a8f=_0x1a23b5(_0x34046f,_0x3947d6,_0x3592a1,_0x398388)){
if(_0x398388['readyState']=0x1,_0x4ecc8b&&_0x159d4b['trigger']('ajaxSend',[_0x398388,_0x3947d6]),_0x3f7cc7)return _0x398388;
_0x3947d6['async']&&0x0<_0x3947d6['timeout']&&(_0x3ced65=_0x5f032e['setTimeout'](function(){
_0x398388['abort']('timeout');

},_0x3947d6['timeout']));
try{
_0x3f7cc7=!0x1,_0x284a8f['send'](_0x1ac0e3,_0x53f8ba);

}catch(_0x13d1b2){
if(_0x3f7cc7)throw _0x13d1b2;
_0x53f8ba(-0x1,_0x13d1b2);

}
}else _0x53f8ba(-0x1,'No\x20Transport');
return _0x398388;

},'getJSON':function(_0x1e5697,_0x24f2ed,_0x42a645){
return _0x20abd5['get'](_0x1e5697,_0x24f2ed,_0x42a645,'json');

},'getScript':function(_0x14d581,_0x109a03){
return _0x20abd5['get'](_0x14d581,void 0x0,_0x109a03,'script');

}
});
_0x20abd5['each'](['get','post'],function(_0x5e5d9f,_0x18507a){
_0x20abd5[_0x18507a]=function(_0x1193d3,_0x16bb94,_0x2d9535,_0x15baa2){
return _0x20abd5['isFunction'](_0x16bb94)&&(_0x15baa2=_0x15baa2||_0x2d9535,_0x2d9535=_0x16bb94,_0x16bb94=void 0x0),_0x20abd5['ajax'](_0x20abd5['extend']({
'url':_0x1193d3,'type':_0x18507a,'dataType':_0x15baa2,'data':_0x16bb94,'success':_0x2d9535
},_0x20abd5['isPlainObject'](_0x1193d3)&&_0x1193d3));

};

});
_0x20abd5['_evalUrl']=function(_0x5279c2){
return _0x20abd5['ajax']({
'url':_0x5279c2,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x20abd5['fn']['extend']({
'wrapAll':function(_0xba5399){
var _0xdce690;
return this[0x0]&&(_0x20abd5['isFunction'](_0xba5399)&&(_0xba5399=_0xba5399['call'](this[0x0])),_0xdce690=_0x20abd5(_0xba5399,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0xdce690['insertBefore'](this[0x0]),_0xdce690['map'](function(){
for(var _0x5b30d2=this;
_0x5b30d2['firstElementChild'];
)_0x5b30d2=_0x5b30d2['firstElementChild'];
return _0x5b30d2;

})['append'](this)),this;

},'wrapInner':function(_0x387d4b){
return _0x20abd5['isFunction'](_0x387d4b)?this['each'](function(_0x1fefe2){
_0x20abd5(this)['wrapInner'](_0x387d4b['call'](this,_0x1fefe2));

}):this['each'](function(){
var _0x336604=_0x20abd5(this),_0x3cfa12=_0x336604['contents']();
_0x3cfa12['length']?_0x3cfa12['wrapAll'](_0x387d4b):_0x336604['append'](_0x387d4b);

});

},'wrap':function(_0x15fbb8){
var _0x5e9cb9=_0x20abd5['isFunction'](_0x15fbb8);
return this['each'](function(_0x5a905e){
_0x20abd5(this)['wrapAll'](_0x5e9cb9?_0x15fbb8['call'](this,_0x5a905e):_0x15fbb8);

});

},'unwrap':function(_0x4d62d0){
return this['parent'](_0x4d62d0)['not']('body')['each'](function(){
_0x20abd5(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x20abd5['expr']['pseudos']['hidden']=function(_0x304cd3){
return!_0x20abd5['expr']['pseudos']['visible'](_0x304cd3);

};
_0x20abd5['expr']['pseudos']['visible']=function(_0xf09f0f){
return!(!_0xf09f0f['offsetWidth']&&!_0xf09f0f['offsetHeight']&&!_0xf09f0f['getClientRects']()['length']);

};
_0x20abd5['ajaxSettings']['xhr']=function(){
try{
return new _0x5f032e['XMLHttpRequest']();

}catch(_0x47ddf5){

}
};
var _0xcdf707={
'0':0xc8,1223:0xcc
},_0x107255=_0x20abd5['ajaxSettings']['xhr']();
_0x5216ed['cors']=!!_0x107255&&'withCredentials'in _0x107255;
_0x5216ed['ajax']=_0x107255=!!_0x107255;
_0x20abd5['ajaxTransport'](function(_0x2728d8){
var _0xf9bcf9,_0xe3d1f6;
if(_0x5216ed['cors']||_0x107255&&!_0x2728d8['crossDomain'])return{
'send':function(_0x47c5e4,_0x14a661){
var _0x274a14,_0x224575=_0x2728d8['xhr']();
if(_0x224575['open'](_0x2728d8['type'],_0x2728d8['url'],_0x2728d8['async'],_0x2728d8['username'],_0x2728d8['password']),_0x2728d8['xhrFields'])for(_0x274a14 in _0x2728d8['xhrFields'])_0x224575[_0x274a14]=_0x2728d8['xhrFields'][_0x274a14];
_0x2728d8['mimeType']&&_0x224575['overrideMimeType']&&_0x224575['overrideMimeType'](_0x2728d8['mimeType']);
_0x2728d8['crossDomain']||_0x47c5e4['X-Requested-With']||(_0x47c5e4['X-Requested-With']='XMLHttpRequest');
for(_0x274a14 in _0x47c5e4)_0x224575['setRequestHeader'](_0x274a14,_0x47c5e4[_0x274a14]);
_0xf9bcf9=function(_0x4e509a){
return function(){
_0xf9bcf9&&(_0xf9bcf9=_0xe3d1f6=_0x224575['onload']=_0x224575['onerror']=_0x224575['onabort']=_0x224575['onreadystatechange']=null,'abort'===_0x4e509a?_0x224575['abort']():'error'===_0x4e509a?'number'!=typeof _0x224575['status']?_0x14a661(0x0,'error'):_0x14a661(_0x224575['status'],_0x224575['statusText']):_0x14a661(_0xcdf707[_0x224575['status']]||_0x224575['status'],_0x224575['statusText'],'text'!==(_0x224575['responseType']||'text')||'string'!=typeof _0x224575['responseText']?{
'binary':_0x224575['response']
}:{
'text':_0x224575['responseText']
},_0x224575['getAllResponseHeaders']()));

};

};
_0x224575['onload']=_0xf9bcf9();
_0xe3d1f6=_0x224575['onerror']=_0xf9bcf9('error');
void 0x0!==_0x224575['onabort']?_0x224575['onabort']=_0xe3d1f6:_0x224575['onreadystatechange']=function(){
0x4===_0x224575['readyState']&&_0x5f032e['setTimeout'](function(){
_0xf9bcf9&&_0xe3d1f6();

});

};
_0xf9bcf9=_0xf9bcf9('abort');
try{
_0x224575['send'](_0x2728d8['hasContent']&&_0x2728d8['data']||null);

}catch(_0xa3d9e8){
if(_0xf9bcf9)throw _0xa3d9e8;

}
},'abort':function(){
_0xf9bcf9&&_0xf9bcf9();

}
};

});
_0x20abd5['ajaxPrefilter'](function(_0x17b7d2){
_0x17b7d2['crossDomain']&&(_0x17b7d2['contents']['script']=!0x1);

});
_0x20abd5['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x62c2ec){
return _0x20abd5['globalEval'](_0x62c2ec),_0x62c2ec;

}
}
});
_0x20abd5['ajaxPrefilter']('script',function(_0x3a94a3){
void 0x0===_0x3a94a3['cache']&&(_0x3a94a3['cache']=!0x1);
_0x3a94a3['crossDomain']&&(_0x3a94a3['type']='GET');

});
_0x20abd5['ajaxTransport']('script',function(_0x16ee20){
if(_0x16ee20['crossDomain']){
var _0x50375f,_0x3fd83e;
return{
'send':function(_0x597a8e,_0x494bda){
_0x50375f=_0x20abd5('<script>')['prop']({
'charset':_0x16ee20['scriptCharset'],'src':_0x16ee20['url']
})['on']('load\x20error',_0x3fd83e=function(_0x4bcbbc){
_0x50375f['remove']();
_0x3fd83e=null;
_0x4bcbbc&&_0x494bda('error'===_0x4bcbbc['type']?0x194:0xc8,_0x4bcbbc['type']);

});
_0x53721e['head']['appendChild'](_0x50375f[0x0]);

},'abort':function(){
_0x3fd83e&&_0x3fd83e();

}
};

}
});
var _0x1bcd2b=[],_0x24ea61=/(=)\?(?=&|$)|\?\?/;
_0x20abd5['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x3d1c41=_0x1bcd2b['pop']()||_0x20abd5['expando']+'_'+_0x3950fa++;
return this[_0x3d1c41]=!0x0,_0x3d1c41;

}
});
_0x20abd5['ajaxPrefilter']('json\x20jsonp',function(_0x33b125,_0x481394,_0x1b7c86){
var _0xdddd3,_0x16285d,_0x2b5a46,_0x219a6b=!0x1!==_0x33b125['jsonp']&&(_0x24ea61['test'](_0x33b125['url'])?'url':'string'==typeof _0x33b125['data']&&0x0===(_0x33b125['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x24ea61['test'](_0x33b125['data'])&&'data');
if(_0x219a6b||'jsonp'===_0x33b125['dataTypes'][0x0])return _0xdddd3=_0x33b125['jsonpCallback']=_0x20abd5['isFunction'](_0x33b125['jsonpCallback'])?_0x33b125['jsonpCallback']():_0x33b125['jsonpCallback'],_0x219a6b?_0x33b125[_0x219a6b]=_0x33b125[_0x219a6b]['replace'](_0x24ea61,'$1'+_0xdddd3):!0x1!==_0x33b125['jsonp']&&(_0x33b125['url']+=(_0x57a0f8['test'](_0x33b125['url'])?'&':'?')+_0x33b125['jsonp']+'='+_0xdddd3),_0x33b125['converters']['script\x20json']=function(){
return _0x2b5a46||_0x20abd5['error'](_0xdddd3+'\x20was\x20not\x20called'),_0x2b5a46[0x0];

},_0x33b125['dataTypes'][0x0]='json',_0x16285d=_0x5f032e[_0xdddd3],_0x5f032e[_0xdddd3]=function(){
_0x2b5a46=arguments;

},_0x1b7c86['always'](function(){
void 0x0===_0x16285d?_0x20abd5(_0x5f032e)['removeProp'](_0xdddd3):_0x5f032e[_0xdddd3]=_0x16285d;
_0x33b125[_0xdddd3]&&(_0x33b125['jsonpCallback']=_0x481394['jsonpCallback'],_0x1bcd2b['push'](_0xdddd3));
_0x2b5a46&&_0x20abd5['isFunction'](_0x16285d)&&_0x16285d(_0x2b5a46[0x0]);
_0x2b5a46=_0x16285d=void 0x0;

}),'script';

});
var _0x576c9a=_0x5216ed,_0x39fdda,_0x253c3f=_0x53721e['implementation']['createHTMLDocument']('')['body'];
_0x39fdda=(_0x253c3f['innerHTML']='<form></form><form></form>',0x2===_0x253c3f['childNodes']['length']);
_0x576c9a['createHTMLDocument']=_0x39fdda;
_0x20abd5['parseHTML']=function(_0x30c851,_0x26b1df,_0x18d03d){
if('string'!=typeof _0x30c851)return[];
'boolean'==typeof _0x26b1df&&(_0x18d03d=_0x26b1df,_0x26b1df=!0x1);
var _0x11e09c,_0x37c67a,_0x41bf3b;
return _0x26b1df||(_0x5216ed['createHTMLDocument']?(_0x26b1df=_0x53721e['implementation']['createHTMLDocument'](''),_0x11e09c=_0x26b1df['createElement']('base'),_0x11e09c['href']=_0x53721e['location']['href'],_0x26b1df['head']['appendChild'](_0x11e09c)):_0x26b1df=_0x53721e),_0x37c67a=_0x45db8e['exec'](_0x30c851),_0x41bf3b=!_0x18d03d&&[],_0x37c67a?[_0x26b1df['createElement'](_0x37c67a[0x1])]:(_0x37c67a=_0x4d94c0([_0x30c851],_0x26b1df,_0x41bf3b),_0x41bf3b&&_0x41bf3b['length']&&_0x20abd5(_0x41bf3b)['remove'](),_0x20abd5['merge']([],_0x37c67a['childNodes']));

};
_0x20abd5['fn']['load']=function(_0x4c4ad2,_0x5bac56,_0x32a77c){
var _0x59b077,_0x37be82,_0x32f331,_0x51ae88=this,_0x909778=_0x4c4ad2['indexOf']('\x20');
return-0x1<_0x909778&&(_0x59b077=_0x41fbf8(_0x4c4ad2['slice'](_0x909778)),_0x4c4ad2=_0x4c4ad2['slice'](0x0,_0x909778)),_0x20abd5['isFunction'](_0x5bac56)?(_0x32a77c=_0x5bac56,_0x5bac56=void 0x0):_0x5bac56&&'object'==typeof _0x5bac56&&(_0x37be82='POST'),0x0<_0x51ae88['length']&&_0x20abd5['ajax']({
'url':_0x4c4ad2,'type':_0x37be82||'GET','dataType':'html','data':_0x5bac56
})['done'](function(_0x3ce419){
_0x32f331=arguments;
_0x51ae88['html'](_0x59b077?_0x20abd5('<div>')['append'](_0x20abd5['parseHTML'](_0x3ce419))['find'](_0x59b077):_0x3ce419);

})['always'](_0x32a77c&&function(_0x506d89,_0x81c7d5){
_0x51ae88['each'](function(){
_0x32a77c['apply'](this,_0x32f331||[_0x506d89['responseText'],_0x81c7d5,_0x506d89]);

});

}),this;

};
_0x20abd5['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x313912,_0x19d47d){
_0x20abd5['fn'][_0x19d47d]=function(_0x12a641){
return this['on'](_0x19d47d,_0x12a641);

};

});
_0x20abd5['expr']['pseudos']['animated']=function(_0x11e53b){
return _0x20abd5['grep'](_0x20abd5['timers'],function(_0x383d59){
return _0x11e53b===_0x383d59['elem'];

})['length'];

};
_0x20abd5['offset']={
'setOffset':function(_0x3526e7,_0x53da13,_0x31cea0){
var _0x5309af,_0x792e3c,_0xfb638,_0x3b5e54,_0x497066,_0x5c46d8,_0x37fb25=_0x20abd5['css'](_0x3526e7,'position'),_0x2c31f9=_0x20abd5(_0x3526e7),_0x2f3529={

};
'static'===_0x37fb25&&(_0x3526e7['style']['position']='relative');
_0x497066=_0x2c31f9['offset']();
_0xfb638=_0x20abd5['css'](_0x3526e7,'top');
_0x5c46d8=_0x20abd5['css'](_0x3526e7,'left');
('absolute'===_0x37fb25||'fixed'===_0x37fb25)&&-0x1<(_0xfb638+_0x5c46d8)['indexOf']('auto')?(_0x5309af=_0x2c31f9['position'](),_0x3b5e54=_0x5309af['top'],_0x792e3c=_0x5309af['left']):(_0x3b5e54=parseFloat(_0xfb638)||0x0,_0x792e3c=parseFloat(_0x5c46d8)||0x0);
_0x20abd5['isFunction'](_0x53da13)&&(_0x53da13=_0x53da13['call'](_0x3526e7,_0x31cea0,_0x20abd5['extend']({

},_0x497066)));
null!=_0x53da13['top']&&(_0x2f3529['top']=_0x53da13['top']-_0x497066['top']+_0x3b5e54);
null!=_0x53da13['left']&&(_0x2f3529['left']=_0x53da13['left']-_0x497066['left']+_0x792e3c);
'using'in _0x53da13?_0x53da13['using']['call'](_0x3526e7,_0x2f3529):_0x2c31f9['css'](_0x2f3529);

}
};
_0x20abd5['fn']['extend']({
'offset':function(_0x32c8e4){
if(arguments['length'])return void 0x0===_0x32c8e4?this:this['each'](function(_0x906106){
_0x20abd5['offset']['setOffset'](this,_0x32c8e4,_0x906106);

});
var _0x39e7b9,_0x5bba0a,_0x116b07,_0x4f7c60,_0x34680f=this[0x0];
if(_0x34680f)return _0x34680f['getClientRects']()['length']?(_0x116b07=_0x34680f['getBoundingClientRect'](),_0x39e7b9=_0x34680f['ownerDocument'],_0x5bba0a=_0x39e7b9['documentElement'],_0x4f7c60=_0x39e7b9['defaultView'],{
'top':_0x116b07['top']+_0x4f7c60['pageYOffset']-_0x5bba0a['clientTop'],'left':_0x116b07['left']+_0x4f7c60['pageXOffset']-_0x5bba0a['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x4c15bd,_0x1cfd8e,_0x126b0e=this[0x0],_0x28700e={
'top':0x0,'left':0x0
};
return'fixed'===_0x20abd5['css'](_0x126b0e,'position')?_0x1cfd8e=_0x126b0e['getBoundingClientRect']():(_0x4c15bd=this['offsetParent'](),_0x1cfd8e=this['offset'](),_0x310d5b(_0x4c15bd[0x0],'html')||(_0x28700e=_0x4c15bd['offset']()),_0x28700e={
'top':_0x28700e['top']+_0x20abd5['css'](_0x4c15bd[0x0],'borderTopWidth',!0x0),'left':_0x28700e['left']+_0x20abd5['css'](_0x4c15bd[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x1cfd8e['top']-_0x28700e['top']-_0x20abd5['css'](_0x126b0e,'marginTop',!0x0),'left':_0x1cfd8e['left']-_0x28700e['left']-_0x20abd5['css'](_0x126b0e,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x43163a=this['offsetParent'];
_0x43163a&&'static'===_0x20abd5['css'](_0x43163a,'position');
)_0x43163a=_0x43163a['offsetParent'];
return _0x43163a||_0xdaec61;

});

}
});
_0x20abd5['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x496070,_0x1f5ba8){
var _0x1cd060='pageYOffset'===_0x1f5ba8;
_0x20abd5['fn'][_0x496070]=function(_0xd6d57f){
return _0x1c1c72(this,function(_0x21bc6a,_0x3c3a04,_0x678cb6){
var _0xa87758;
return _0x20abd5['isWindow'](_0x21bc6a)?_0xa87758=_0x21bc6a:0x9===_0x21bc6a['nodeType']&&(_0xa87758=_0x21bc6a['defaultView']),void 0x0===_0x678cb6?_0xa87758?_0xa87758[_0x1f5ba8]:_0x21bc6a[_0x3c3a04]:void(_0xa87758?_0xa87758['scrollTo'](_0x1cd060?_0xa87758['pageXOffset']:_0x678cb6,_0x1cd060?_0x678cb6:_0xa87758['pageYOffset']):_0x21bc6a[_0x3c3a04]=_0x678cb6);

},_0x496070,_0xd6d57f,arguments['length']);

};

});
_0x20abd5['each'](['top','left'],function(_0x1dd0fa,_0x34d68e){
_0x20abd5['cssHooks'][_0x34d68e]=_0x261bb1(_0x5216ed['pixelPosition'],function(_0x3a3a8d,_0x13b6aa){
if(_0x13b6aa)return _0x13b6aa=_0x2df4ff(_0x3a3a8d,_0x34d68e),_0x4705dc['test'](_0x13b6aa)?_0x20abd5(_0x3a3a8d)['position']()[_0x34d68e]+'px':_0x13b6aa;

});

});
_0x20abd5['each']({
'Height':'height','Width':'width'
},function(_0x2edf24,_0x215fa9){
_0x20abd5['each']({
'padding':'inner'+_0x2edf24,'content':_0x215fa9,'':'outer'+_0x2edf24
},function(_0x5a4a26,_0x138ed3){
_0x20abd5['fn'][_0x138ed3]=function(_0x1ae2d9,_0x18cf9b){
var _0x33a618=arguments['length']&&(_0x5a4a26||'boolean'!=typeof _0x1ae2d9),_0x520f67=_0x5a4a26||(!0x0===_0x1ae2d9||!0x0===_0x18cf9b?'margin':'border');
return _0x1c1c72(this,function(_0x179989,_0x488e02,_0x48a684){
var _0x5cff8f;
return _0x20abd5['isWindow'](_0x179989)?0x0===_0x138ed3['indexOf']('outer')?_0x179989['inner'+_0x2edf24]:_0x179989['document']['documentElement']['client'+_0x2edf24]:0x9===_0x179989['nodeType']?(_0x5cff8f=_0x179989['documentElement'],Math['max'](_0x179989['body']['scroll'+_0x2edf24],_0x5cff8f['scroll'+_0x2edf24],_0x179989['body']['offset'+_0x2edf24],_0x5cff8f['offset'+_0x2edf24],_0x5cff8f['client'+_0x2edf24])):void 0x0===_0x48a684?_0x20abd5['css'](_0x179989,_0x488e02,_0x520f67):_0x20abd5['style'](_0x179989,_0x488e02,_0x48a684,_0x520f67);

},_0x215fa9,_0x33a618?_0x1ae2d9:void 0x0,_0x33a618);

};

});

});
_0x20abd5['fn']['extend']({
'bind':function(_0x3ff3f0,_0x32ff5f,_0x141b15){
return this['on'](_0x3ff3f0,null,_0x32ff5f,_0x141b15);

},'unbind':function(_0x50c089,_0x482472){
return this['off'](_0x50c089,null,_0x482472);

},'delegate':function(_0x376205,_0x5afca7,_0x58be7e,_0x376c33){
return this['on'](_0x5afca7,_0x376205,_0x58be7e,_0x376c33);

},'undelegate':function(_0x574476,_0x5f0e92,_0x1ee901){
return 0x1===arguments['length']?this['off'](_0x574476,'**'):this['off'](_0x5f0e92,_0x574476||'**',_0x1ee901);

}
});
_0x20abd5['holdReady']=function(_0x26a32e){
_0x26a32e?_0x20abd5['readyWait']++:_0x20abd5['ready'](!0x0);

};
_0x20abd5['isArray']=Array['isArray'];
_0x20abd5['parseJSON']=JSON['parse'];
_0x20abd5['nodeName']=_0x310d5b;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x20abd5;

});
var _0x4d6002=_0x5f032e['jQuery'],_0x172990=_0x5f032e['$'];
return _0x20abd5['noConflict']=function(_0x11d48c){
return _0x5f032e['$']===_0x20abd5&&(_0x5f032e['$']=_0x172990),_0x11d48c&&_0x5f032e['jQuery']===_0x20abd5&&(_0x5f032e['jQuery']=_0x4d6002),_0x20abd5;

},_0x344972||(_0x5f032e['jQuery']=_0x5f032e['$']=_0x20abd5),_0x20abd5;

});
function getInternetExplorerVersion(){
var _0x756582=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x756582=parseFloat(RegExp['$1']));
return _0x756582;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x5829e2){
for(var _0x44d858=window['location']['search']['substring'](0x1)['split']('&'),_0x277231=0x0;
_0x277231<_0x44d858['length'];
_0x277231++){
var _0x124926=_0x44d858[_0x277231]['match'](/([^=]+?)=(.+)/);
if(_0x124926&&decodeURIComponent(_0x124926[0x1])==_0x5829e2)return decodeURIComponent(_0x124926[0x2]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x99ceb0,_0x4f59d7){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x4f59d7||null;
this['settings']={

};
for(var _0x2e5ef7 in this['defaults'])this['settings'][_0x2e5ef7]=this['defaults'][_0x2e5ef7];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x99ceb0))for(var _0x1d929d in _0x99ceb0)this['settings'][_0x1d929d]=_0x99ceb0[_0x1d929d];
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
var _0x233d4b=this,_0x520312=this['settings'],_0x39b9ed={

},_0x548abd;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x39b9ed=jukebox['Manager']['features']);
if(!0x0===_0x39b9ed['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x103ce9=function(_0x1f7623){
_0x233d4b['__addToManager'](_0x1f7623);

};
this['context']['addEventListener']('canplaythrough',_0x103ce9,!0x0);
window['setTimeout'](function(){
_0x233d4b['context']['removeEventListener']('canplaythrough',_0x103ce9,!0x0);
_0x103ce9('timeout');

},_0x520312['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x548abd in this['HTML5API'])this[_0x548abd]=this['HTML5API'][_0x548abd];
0x1<_0x39b9ed['channels']?!0x0===_0x520312['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x520312['spritemap'][_0x520312['autoplay']]&&this['play'](_0x520312['autoplay']):0x1===_0x39b9ed['channels']&&void 0x0!==_0x520312['spritemap'][_0x520312['autoplay']]&&(this['backgroundMusic']=_0x520312['spritemap'][_0x520312['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x520312['autoplay']));
0x1==_0x39b9ed['channels']&&!0x0!==_0x520312['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x233d4b['isPlaying']&&(_0x233d4b['pause'](),_0x233d4b['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x233d4b['__wasAutoPaused']&&(_0x233d4b['resume'](),delete _0x233d4b['_wasAutoPaused']);

}));

}else if(!0x0===_0x39b9ed['flashaudio']){
for(_0x548abd in this['FLASHAPI'])this[_0x548abd]=this['FLASHAPI'][_0x548abd];
_0x39b9ed=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x520312['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x39b9ed);
!0x0===_0x520312['autoplay']?this['play'](0x0):_0x520312['spritemap'][_0x520312['autoplay']]&&this['play'](_0x520312['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x253fca){
var _0xeb9d69,_0x26b749=this['settings']['flashMediaElement'],_0x5b5c94,_0x2d98ea={
'flashvars':_0x253fca['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0xeb9d69=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0xeb9d69);
var _0x41ade6=document['createElement']('object');
_0x41ade6['id']='jukebox-flashstream-'+this['id'];
_0x41ade6['setAttribute']('type','application/x-shockwave-flash');
_0x41ade6['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x41ade6['setAttribute']('width','0');
_0x41ade6['setAttribute']('height','0');
_0x2d98ea['movie']=_0x26b749+'?x='+(Date['now']?Date['now']():+new Date());
_0x2d98ea['flashvars']=_0x253fca['join']('&amp;
');
for(_0x5b5c94 in _0x2d98ea)_0x253fca=document['createElement']('param'),_0x253fca['setAttribute']('name',_0x5b5c94),_0x253fca['setAttribute']('value',_0x2d98ea[_0x5b5c94]),_0x41ade6['appendChild'](_0x253fca);
_0xeb9d69['outerHTML']=_0x41ade6['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0xeb9d69=document['createElement']('embed');
_0xeb9d69['id']='jukebox-flashstream-'+this['id'];
_0xeb9d69['setAttribute']('type','application/x-shockwave-flash');
_0xeb9d69['setAttribute']('width','100');
_0xeb9d69['setAttribute']('height','100');
_0x2d98ea['play']=!0x1;
_0x2d98ea['loop']=!0x1;
_0x2d98ea['src']=_0x26b749+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x5b5c94 in _0x2d98ea)_0xeb9d69['setAttribute'](_0x5b5c94,_0x2d98ea[_0x5b5c94]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0xeb9d69);
this['context']=_0xeb9d69;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x45dfdb=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x45dfdb,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x45dfdb-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x13ec0b,_0x5c08d0){
if(null!==this['isPlaying']&&!0x0!==_0x5c08d0)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x13ec0b,this['id']);
else{
var _0x43ef7e=this['settings']['spritemap'],_0x260d5e;
if(void 0x0!==_0x43ef7e[_0x13ec0b])_0x260d5e=_0x43ef7e[_0x13ec0b]['start'];
else if('number'===typeof _0x13ec0b){
_0x260d5e=_0x13ec0b;
for(var _0x4bb863 in _0x43ef7e)if(_0x260d5e>=_0x43ef7e[_0x4bb863]['start']&&_0x260d5e<=_0x43ef7e[_0x4bb863]['end']){
_0x13ec0b=_0x4bb863;
break;

}
}void 0x0!==_0x260d5e&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x43ef7e[_0x13ec0b])&&(this['isPlaying']=this['settings']['spritemap'][_0x13ec0b],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x260d5e));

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

},'resume':function(_0x3902c4){
_0x3902c4='number'===typeof _0x3902c4?_0x3902c4:this['__lastPosition'];
if(null!==_0x3902c4)return this['play'](_0x3902c4),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x1244a8){
this['context']['volume']=_0x1244a8;
return 0.0001>Math['abs'](this['context']['volume']-_0x1244a8)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x5200e2){
try{
return this['context']['currentTime']=_0x5200e2,!0x0;

}catch(_0x3ac799){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x439d64){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x439d64),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x33d1e9){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x33d1e9):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x16ca51){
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
for(var _0x347fa1 in this['defaults'])this['settings'][_0x347fa1]=this['defaults'][_0x347fa1];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x16ca51))for(var _0x5ce67f in _0x16ca51)this['settings'][_0x5ce67f]=_0x16ca51[_0x5ce67f];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x5ada9a=window['Audio']&&new Audio();
if(_0x5ada9a&&_0x5ada9a['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x4c117a=[{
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
}],_0x342f3d,_0x31ea0d,_0x5e71cf=0x0,_0x40684e=_0x4c117a['length'];
_0x5e71cf<_0x40684e;
_0x5e71cf++)if(_0x31ea0d=_0x4c117a[_0x5e71cf]['e'],_0x4c117a[_0x5e71cf]['m']['length']&&'object'===typeof _0x4c117a[_0x5e71cf]['m'])for(var _0x31b654=0x0,_0x203ac9=_0x4c117a[_0x5e71cf]['m']['length'];
_0x31b654<_0x203ac9;
_0x31b654++)if(_0x342f3d=_0x4c117a[_0x5e71cf]['m'][_0x31b654],''!==_0x5ada9a['canPlayType'](_0x342f3d)){
this['codecs'][_0x31ea0d]=_0x342f3d;
break;

}else this['codecs'][_0x31ea0d]||(this['codecs'][_0x31ea0d]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x5ada9a['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x5ada9a['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x2b5dd5){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x1b7728){
return this['__players']&&void 0x0!==this['__players'][_0x1b7728]?this['__players'][_0x1b7728]:null;

},'__getClone':function(_0x297eb8,_0x4adda5){
for(var _0x5476a8 in this['__clones']){
var _0xe7e542=this['__clones'][_0x5476a8];
if(null===_0xe7e542['isPlaying']&&_0xe7e542['origin']===_0x297eb8)return _0xe7e542;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4adda5)){
_0x5476a8={

};
for(var _0xd41498 in _0x4adda5)_0x5476a8[_0xd41498]=_0x4adda5[_0xd41498];
_0x5476a8['autoplay']=!0x1;
_0xd41498=new jukebox['Player'](_0x5476a8,_0x297eb8);
_0xd41498['isClone']=!0x0;
_0xd41498['wasReady']=!0x1;
return this['__clones'][_0xd41498['id']]=_0xd41498;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x3700d8=this['__queue'][0x0],_0x35c863=this['__getPlayerById'](_0x3700d8['origin']);
if(null!==_0x35c863){
var _0xd33f3f=this['__getClone'](_0x3700d8['origin'],_0x35c863['settings']);
null!==_0xd33f3f&&(!0x0===this['features']['volume']&&(_0x35c863=this['__players'][_0x3700d8['origin']])&&_0xd33f3f['setVolume'](_0x35c863['getVolume']()),this['add'](_0xd33f3f),_0xd33f3f['play'](_0x3700d8['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0xd33f3f in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x3700d8=this['__queue'][0x0],_0x35c863=this['__getPlayerById'](_0x3700d8['origin']),null!==_0x35c863&&_0x35c863['play'](_0x3700d8['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x3700d8=this['__players'][_0xd33f3f],_0x35c863=_0x3700d8['getCurrentTime']()||0x0,_0x3700d8['isPlaying']&&!0x1===_0x3700d8['wasReady']?_0x3700d8['wasReady']=_0x3700d8['setCurrentTime'](_0x3700d8['isPlaying']['start']):_0x3700d8['isPlaying']&&!0x0===_0x3700d8['wasReady']?_0x35c863>_0x3700d8['isPlaying']['end']&&(!0x0===_0x3700d8['isPlaying']['loop']?_0x3700d8['play'](_0x3700d8['isPlaying']['start'],!0x0):_0x3700d8['stop']()):_0x3700d8['isClone']&&null===_0x3700d8['isPlaying']?this['remove'](_0x3700d8):void 0x0!==_0x3700d8['backgroundMusic']&&null===_0x3700d8['isPlaying']&&_0x35c863>_0x3700d8['backgroundMusic']['end']&&_0x3700d8['backgroundHackForiOS']();

},'getPlayableResource':function(_0x178825){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x178825)&&(_0x178825=[_0x178825]);
for(var _0x258ef8=0x0,_0x164961=_0x178825['length'];
_0x258ef8<_0x164961;
_0x258ef8++){
var _0xe205a7=_0x178825[_0x258ef8],_0x1f84c4=_0xe205a7['match'](/\.([^\.]*)$/)[0x1];
if(_0x1f84c4&&this['codecs'][_0x1f84c4])return _0xe205a7;

}return null;

},'add':function(_0x147ce1){
return _0x147ce1 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x147ce1['id']]?(this['__playersLength']++,this['__players'][_0x147ce1['id']]=_0x147ce1,!0x0):!0x1;

},'remove':function(_0x153001){
return _0x153001 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x153001['id']]?(this['__playersLength']--,delete this['__players'][_0x153001['id']],!0x0):!0x1;

},'addToQueue':function(_0x35bad1,_0x434d3d){
return('string'===typeof _0x35bad1||'number'===typeof _0x35bad1)&&void 0x0!==this['__players'][_0x434d3d]?(this['__queue']['push']({
'pointer':_0x35bad1,'origin':_0x434d3d
}),!0x0):!0x1;

}
};
(function(){
var _0x49a75d=function(){
this['init']();

};
_0x49a75d['prototype']={
'init':function(){
var _0x10f5f3=this||_0x248539;
_0x10f5f3['_counter']=0x3e8;
_0x10f5f3['_html5AudioPool']=[];
_0x10f5f3['html5PoolSize']=0xa;
_0x10f5f3['_codecs']={

};
_0x10f5f3['_howls']=[];
_0x10f5f3['_muted']=!0x1;
_0x10f5f3['_volume']=0x1;
_0x10f5f3['_canPlayEvent']='canplaythrough';
_0x10f5f3['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x10f5f3['masterGain']=null;
_0x10f5f3['noAudio']=!0x1;
_0x10f5f3['usingWebAudio']=!0x0;
_0x10f5f3['autoSuspend']=!0x1;
_0x10f5f3['ctx']=null;
_0x10f5f3['autoUnlock']=!0x0;
_0x10f5f3['_setup']();
return _0x10f5f3;

},'volume':function(_0x7096cd){
var _0x197b3e=this||_0x248539;
_0x7096cd=parseFloat(_0x7096cd);
_0x197b3e['ctx']||_0x563107();
if('undefined'!==typeof _0x7096cd&&0x0<=_0x7096cd&&0x1>=_0x7096cd){
_0x197b3e['_volume']=_0x7096cd;
if(_0x197b3e['_muted'])return _0x197b3e;
_0x197b3e['usingWebAudio']&&_0x197b3e['masterGain']['gain']['setValueAtTime'](_0x7096cd,_0x248539['ctx']['currentTime']);
for(var _0x1ddd17=0x0;
_0x1ddd17<_0x197b3e['_howls']['length'];
_0x1ddd17++)if(!_0x197b3e['_howls'][_0x1ddd17]['_webAudio'])for(var _0xcb9ed2=_0x197b3e['_howls'][_0x1ddd17]['_getSoundIds'](),_0x3253b7=0x0;
_0x3253b7<_0xcb9ed2['length'];
_0x3253b7++){
var _0x1aa22b=_0x197b3e['_howls'][_0x1ddd17]['_soundById'](_0xcb9ed2[_0x3253b7]);
_0x1aa22b&&_0x1aa22b['_node']&&(_0x1aa22b['_node']['volume']=_0x1aa22b['_volume']*_0x7096cd);

}return _0x197b3e;

}return _0x197b3e['_volume'];

},'mute':function(_0x4ab5ca){
var _0x259b9f=this||_0x248539;
_0x259b9f['ctx']||_0x563107();
_0x259b9f['_muted']=_0x4ab5ca;
_0x259b9f['usingWebAudio']&&_0x259b9f['masterGain']['gain']['setValueAtTime'](_0x4ab5ca?0x0:_0x259b9f['_volume'],_0x248539['ctx']['currentTime']);
for(var _0x3615ce=0x0;
_0x3615ce<_0x259b9f['_howls']['length'];
_0x3615ce++)if(!_0x259b9f['_howls'][_0x3615ce]['_webAudio'])for(var _0x343253=_0x259b9f['_howls'][_0x3615ce]['_getSoundIds'](),_0x5f57e3=0x0;
_0x5f57e3<_0x343253['length'];
_0x5f57e3++){
var _0xc7f087=_0x259b9f['_howls'][_0x3615ce]['_soundById'](_0x343253[_0x5f57e3]);
_0xc7f087&&_0xc7f087['_node']&&(_0xc7f087['_node']['muted']=_0x4ab5ca?!0x0:_0xc7f087['_muted']);

}return _0x259b9f;

},'stop':function(){
for(var _0x5321b2=this||_0x248539,_0x5b0e97=0x0;
_0x5b0e97<_0x5321b2['_howls']['length'];
_0x5b0e97++)_0x5321b2['_howls'][_0x5b0e97]['stop']();
return _0x5321b2;

},'unload':function(){
for(var _0x3bc341=this||_0x248539,_0x49bbfd=_0x3bc341['_howls']['length']-0x1;
0x0<=_0x49bbfd;
_0x49bbfd--)_0x3bc341['_howls'][_0x49bbfd]['unload']();
_0x3bc341['usingWebAudio']&&_0x3bc341['ctx']&&'undefined'!==typeof _0x3bc341['ctx']['close']&&(_0x3bc341['ctx']['close'](),_0x3bc341['ctx']=null,_0x563107());
return _0x3bc341;

},'codecs':function(_0x34b545){
return(this||_0x248539)['_codecs'][_0x34b545['replace'](/^x-/,'')];

},'_setup':function(){
var _0x56ba48=this||_0x248539;
_0x56ba48['state']=_0x56ba48['ctx']?_0x56ba48['ctx']['state']||'suspended':'suspended';
_0x56ba48['_autoSuspend']();
if(!_0x56ba48['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x420a31=new Audio();
'undefined'===typeof _0x420a31['oncanplaythrough']&&(_0x56ba48['_canPlayEvent']='canplay');

}catch(_0xcd0344){
_0x56ba48['noAudio']=!0x0;

}else _0x56ba48['noAudio']=!0x0;
try{
_0x420a31=new Audio(),_0x420a31['muted']&&(_0x56ba48['noAudio']=!0x0);

}catch(_0xb29c28){

}_0x56ba48['noAudio']||_0x56ba48['_setupCodecs']();
return _0x56ba48;

},'_setupCodecs':function(){
var _0x205b18=this||_0x248539,_0x4234eb=null;
try{
_0x4234eb='undefined'!==typeof Audio?new Audio():null;

}catch(_0x3e927c){
return _0x205b18;

}if(!_0x4234eb||'function'!==typeof _0x4234eb['canPlayType'])return _0x205b18;
var _0x2ab2e5=_0x4234eb['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x2018da=_0x205b18['_navigator']&&_0x205b18['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x2018da=_0x2018da&&0x21>parseInt(_0x2018da[0x0]['split']('/')[0x1],0xa);
_0x205b18['_codecs']={
'mp3':!(_0x2018da||!_0x2ab2e5&&!_0x4234eb['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2ab2e5,'opus':!!_0x4234eb['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4234eb['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x4234eb['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4234eb['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4234eb['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x4234eb['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x4234eb['canPlayType']('audio/x-m4a;
')||_0x4234eb['canPlayType']('audio/m4a;
')||_0x4234eb['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x4234eb['canPlayType']('audio/x-m4b;
')||_0x4234eb['canPlayType']('audio/m4b;
')||_0x4234eb['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4234eb['canPlayType']('audio/x-mp4;
')||_0x4234eb['canPlayType']('audio/mp4;
')||_0x4234eb['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4234eb['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x4234eb['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x4234eb['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x4234eb['canPlayType']('audio/x-flac;
')||_0x4234eb['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x205b18;

},'_unlockAudio':function(){
var _0xfbed2=this||_0x248539;
if(!_0xfbed2['_audioUnlocked']&&_0xfbed2['ctx']){
_0xfbed2['_audioUnlocked']=!0x1;
_0xfbed2['autoUnlock']=!0x1;
!_0xfbed2['_mobileUnloaded']&&0xac44!==_0xfbed2['ctx']['sampleRate']&&(_0xfbed2['_mobileUnloaded']=!0x0,_0xfbed2['unload']());
_0xfbed2['_scratchBuffer']=_0xfbed2['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x20766a=function(){
for(;
_0xfbed2['_html5AudioPool']['length']<_0xfbed2['html5PoolSize'];
)try{
var _0x2c916e=new Audio();
_0x2c916e['_unlocked']=!0x0;
_0xfbed2['_releaseHtml5Audio'](_0x2c916e);

}catch(_0x26f25e){
_0xfbed2['noAudio']=!0x0;
break;

}for(_0x2c916e=0x0;
_0x2c916e<_0xfbed2['_howls']['length'];
_0x2c916e++)if(!_0xfbed2['_howls'][_0x2c916e]['_webAudio'])for(var _0xe50679=_0xfbed2['_howls'][_0x2c916e]['_getSoundIds'](),_0x262ed3=0x0;
_0x262ed3<_0xe50679['length'];
_0x262ed3++){
var _0xd85ef5=_0xfbed2['_howls'][_0x2c916e]['_soundById'](_0xe50679[_0x262ed3]);
_0xd85ef5&&_0xd85ef5['_node']&&!_0xd85ef5['_node']['_unlocked']&&(_0xd85ef5['_node']['_unlocked']=!0x0,_0xd85ef5['_node']['load']());

}_0xfbed2['_autoResume']();
var _0x2f6e6c=_0xfbed2['ctx']['createBufferSource']();
_0x2f6e6c['buffer']=_0xfbed2['_scratchBuffer'];
_0x2f6e6c['connect'](_0xfbed2['ctx']['destination']);
'undefined'===typeof _0x2f6e6c['start']?_0x2f6e6c['noteOn'](0x0):_0x2f6e6c['start'](0x0);
'function'===typeof _0xfbed2['ctx']['resume']&&_0xfbed2['ctx']['resume']();
_0x2f6e6c['onended']=function(){
_0x2f6e6c['disconnect'](0x0);
_0xfbed2['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x20766a,!0x0);
document['removeEventListener']('touchend',_0x20766a,!0x0);
document['removeEventListener']('click',_0x20766a,!0x0);
for(var _0x3fbaac=0x0;
_0x3fbaac<_0xfbed2['_howls']['length'];
_0x3fbaac++)_0xfbed2['_howls'][_0x3fbaac]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x20766a,!0x0);
document['addEventListener']('touchend',_0x20766a,!0x0);
document['addEventListener']('click',_0x20766a,!0x0);
return _0xfbed2;

}
},'_obtainHtml5Audio':function(){
var _0x4ffe7e=this||_0x248539;
if(_0x4ffe7e['_html5AudioPool']['length'])return _0x4ffe7e['_html5AudioPool']['pop']();
(_0x4ffe7e=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x4ffe7e instanceof Promise||'function'===typeof _0x4ffe7e['then'])&&_0x4ffe7e['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x132ac3){
var _0x4b1e0e=this||_0x248539;
_0x132ac3['_unlocked']&&_0x4b1e0e['_html5AudioPool']['push'](_0x132ac3);
return _0x4b1e0e;

},'_autoSuspend':function(){
var _0x14e295=this;
if(_0x14e295['autoSuspend']&&_0x14e295['ctx']&&'undefined'!==typeof _0x14e295['ctx']['suspend']&&_0x248539['usingWebAudio']){
for(var _0x5f38f4=0x0;
_0x5f38f4<_0x14e295['_howls']['length'];
_0x5f38f4++)if(_0x14e295['_howls'][_0x5f38f4]['_webAudio'])for(var _0x207c4f=0x0;
_0x207c4f<_0x14e295['_howls'][_0x5f38f4]['_sounds']['length'];
_0x207c4f++)if(!_0x14e295['_howls'][_0x5f38f4]['_sounds'][_0x207c4f]['_paused'])return _0x14e295;
_0x14e295['_suspendTimer']&&clearTimeout(_0x14e295['_suspendTimer']);
_0x14e295['_suspendTimer']=setTimeout(function(){
if(_0x14e295['autoSuspend']){
_0x14e295['_suspendTimer']=null;
_0x14e295['state']='suspending';
var _0x24cf1d=function(){
_0x14e295['state']='suspended';
_0x14e295['_resumeAfterSuspend']&&(delete _0x14e295['_resumeAfterSuspend'],_0x14e295['_autoResume']());

};
_0x14e295['ctx']['suspend']()['then'](_0x24cf1d,_0x24cf1d);

}
},0x7530);
return _0x14e295;

}
},'_autoResume':function(){
var _0x580c29=this;
if(_0x580c29['ctx']&&'undefined'!==typeof _0x580c29['ctx']['resume']&&_0x248539['usingWebAudio'])return'running'===_0x580c29['state']&&'interrupted'!==_0x580c29['ctx']['state']&&_0x580c29['_suspendTimer']?(clearTimeout(_0x580c29['_suspendTimer']),_0x580c29['_suspendTimer']=null):'suspended'===_0x580c29['state']||'running'===_0x580c29['state']&&'interrupted'===_0x580c29['ctx']['state']?(_0x580c29['ctx']['resume']()['then'](function(){
_0x580c29['state']='running';
for(var _0x1268d3=0x0;
_0x1268d3<_0x580c29['_howls']['length'];
_0x1268d3++)_0x580c29['_howls'][_0x1268d3]['_emit']('resume');

}),_0x580c29['_suspendTimer']&&(clearTimeout(_0x580c29['_suspendTimer']),_0x580c29['_suspendTimer']=null)):'suspending'===_0x580c29['state']&&(_0x580c29['_resumeAfterSuspend']=!0x0),_0x580c29;

}
};
var _0x248539=new _0x49a75d(),_0x27d893=function(_0x57953e){
!_0x57953e['src']||0x0===_0x57953e['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x57953e);

};
_0x27d893['prototype']={
'init':function(_0x134383){
var _0x27c8b6=this;
_0x248539['ctx']||_0x563107();
_0x27c8b6['_autoplay']=_0x134383['autoplay']||!0x1;
_0x27c8b6['_format']='string'!==typeof _0x134383['format']?_0x134383['format']:[_0x134383['format']];
_0x27c8b6['_html5']=_0x134383['html5']||!0x1;
_0x27c8b6['_muted']=_0x134383['mute']||!0x1;
_0x27c8b6['_loop']=_0x134383['loop']||!0x1;
_0x27c8b6['_pool']=_0x134383['pool']||0x5;
_0x27c8b6['_preload']='boolean'===typeof _0x134383['preload']||'metadata'===_0x134383['preload']?_0x134383['preload']:!0x0;
_0x27c8b6['_rate']=_0x134383['rate']||0x1;
_0x27c8b6['_sprite']=_0x134383['sprite']||{

};
_0x27c8b6['_src']='string'!==typeof _0x134383['src']?_0x134383['src']:[_0x134383['src']];
_0x27c8b6['_volume']=void 0x0!==_0x134383['volume']?_0x134383['volume']:0x1;
_0x27c8b6['_xhr']={
'method':_0x134383['xhr']&&_0x134383['xhr']['method']?_0x134383['xhr']['method']:'GET','headers':_0x134383['xhr']&&_0x134383['xhr']['headers']?_0x134383['xhr']['headers']:null,'withCredentials':_0x134383['xhr']&&_0x134383['xhr']['withCredentials']?_0x134383['xhr']['withCredentials']:!0x1
};
_0x27c8b6['_duration']=0x0;
_0x27c8b6['_state']='unloaded';
_0x27c8b6['_sounds']=[];
_0x27c8b6['_endTimers']={

};
_0x27c8b6['_queue']=[];
_0x27c8b6['_playLock']=!0x1;
_0x27c8b6['_onend']=_0x134383['onend']?[{
'fn':_0x134383['onend']
}]:[];
_0x27c8b6['_onfade']=_0x134383['onfade']?[{
'fn':_0x134383['onfade']
}]:[];
_0x27c8b6['_onload']=_0x134383['onload']?[{
'fn':_0x134383['onload']
}]:[];
_0x27c8b6['_onloaderror']=_0x134383['onloaderror']?[{
'fn':_0x134383['onloaderror']
}]:[];
_0x27c8b6['_onplayerror']=_0x134383['onplayerror']?[{
'fn':_0x134383['onplayerror']
}]:[];
_0x27c8b6['_onpause']=_0x134383['onpause']?[{
'fn':_0x134383['onpause']
}]:[];
_0x27c8b6['_onplay']=_0x134383['onplay']?[{
'fn':_0x134383['onplay']
}]:[];
_0x27c8b6['_onstop']=_0x134383['onstop']?[{
'fn':_0x134383['onstop']
}]:[];
_0x27c8b6['_onmute']=_0x134383['onmute']?[{
'fn':_0x134383['onmute']
}]:[];
_0x27c8b6['_onvolume']=_0x134383['onvolume']?[{
'fn':_0x134383['onvolume']
}]:[];
_0x27c8b6['_onrate']=_0x134383['onrate']?[{
'fn':_0x134383['onrate']
}]:[];
_0x27c8b6['_onseek']=_0x134383['onseek']?[{
'fn':_0x134383['onseek']
}]:[];
_0x27c8b6['_onunlock']=_0x134383['onunlock']?[{
'fn':_0x134383['onunlock']
}]:[];
_0x27c8b6['_onresume']=[];
_0x27c8b6['_webAudio']=_0x248539['usingWebAudio']&&!_0x27c8b6['_html5'];
'undefined'!==typeof _0x248539['ctx']&&_0x248539['ctx']&&_0x248539['autoUnlock']&&_0x248539['_unlockAudio']();
_0x248539['_howls']['push'](_0x27c8b6);
_0x27c8b6['_autoplay']&&_0x27c8b6['_queue']['push']({
'event':'play','action':function(){
_0x27c8b6['play']();

}
});
_0x27c8b6['_preload']&&'none'!==_0x27c8b6['_preload']&&_0x27c8b6['load']();
return _0x27c8b6;

},'load':function(){
var _0x456014=null;
if(_0x248539['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x4a6d16=0x0;
_0x4a6d16<this['_src']['length'];
_0x4a6d16++){
var _0x2c8b7a,_0x278397;
if(this['_format']&&this['_format'][_0x4a6d16])_0x2c8b7a=this['_format'][_0x4a6d16];
else{
_0x278397=this['_src'][_0x4a6d16];
if('string'!==typeof _0x278397){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x2c8b7a=/^data:audio\/([^;
,]+);
/i['exec'](_0x278397))||(_0x2c8b7a=/\.([^.]+)$/['exec'](_0x278397['split']('?',0x1)[0x0]));
_0x2c8b7a&&(_0x2c8b7a=_0x2c8b7a[0x1]['toLowerCase']());

}_0x2c8b7a||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x2c8b7a&&_0x248539['codecs'](_0x2c8b7a)){
_0x456014=this['_src'][_0x4a6d16];
break;

}
}if(_0x456014){
this['_src']=_0x456014;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x456014['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x32f2d3(this);
if(this['_webAudio']){
var _0x5bd2b3=this,_0x21a3b0=_0x5bd2b3['_src'];
if(_0x3ff74a[_0x21a3b0])_0x5bd2b3['_duration']=_0x3ff74a[_0x21a3b0]['duration'],_0x570811(_0x5bd2b3);
else if(/^data:[^;
]+;
base64,/['test'](_0x21a3b0)){
_0x456014=atob(_0x21a3b0['split'](',')[0x1]);
_0x4a6d16=new Uint8Array(_0x456014['length']);
for(_0x2c8b7a=0x0;
_0x2c8b7a<_0x456014['length'];
++_0x2c8b7a)_0x4a6d16[_0x2c8b7a]=_0x456014['charCodeAt'](_0x2c8b7a);
_0x1ab69b(_0x4a6d16['buffer'],_0x5bd2b3);

}else{
var _0x41edfd=new XMLHttpRequest();
_0x41edfd['open'](_0x5bd2b3['_xhr']['method'],_0x21a3b0,!0x0);
_0x41edfd['withCredentials']=_0x5bd2b3['_xhr']['withCredentials'];
_0x41edfd['responseType']='arraybuffer';
_0x5bd2b3['_xhr']['headers']&&Object['keys'](_0x5bd2b3['_xhr']['headers'])['forEach'](function(_0x93721f){
_0x41edfd['setRequestHeader'](_0x93721f,_0x5bd2b3['_xhr']['headers'][_0x93721f]);

});
_0x41edfd['onload']=function(){
var _0xd7ce8a=(_0x41edfd['status']+'')[0x0];
'0'!==_0xd7ce8a&&'2'!==_0xd7ce8a&&'3'!==_0xd7ce8a?_0x5bd2b3['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x41edfd['status']+'.'):_0x1ab69b(_0x41edfd['response'],_0x5bd2b3);

};
_0x41edfd['onerror']=function(){
_0x5bd2b3['_webAudio']&&(_0x5bd2b3['_html5']=!0x0,_0x5bd2b3['_webAudio']=!0x1,_0x5bd2b3['_sounds']=[],delete _0x3ff74a[_0x21a3b0],_0x5bd2b3['load']());

};
try{
_0x41edfd['send']();

}catch(_0x4ff08a){
_0x41edfd['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x1d28b5,_0x3b7b54){
var _0x5b2635=this,_0x352104=null;
if('number'===typeof _0x1d28b5)_0x352104=_0x1d28b5,_0x1d28b5=null;
else{
if('string'===typeof _0x1d28b5&&'loaded'===_0x5b2635['_state']&&!_0x5b2635['_sprite'][_0x1d28b5])return null;
if('undefined'===typeof _0x1d28b5&&(_0x1d28b5='__default',!_0x5b2635['_playLock'])){
for(var _0x16a3bc=0x0,_0x3e3e21=0x0;
_0x3e3e21<_0x5b2635['_sounds']['length'];
_0x3e3e21++)_0x5b2635['_sounds'][_0x3e3e21]['_paused']&&!_0x5b2635['_sounds'][_0x3e3e21]['_ended']&&(_0x16a3bc++,_0x352104=_0x5b2635['_sounds'][_0x3e3e21]['_id']);
0x1===_0x16a3bc?_0x1d28b5=null:_0x352104=null;

}
}var _0x517722=_0x352104?_0x5b2635['_soundById'](_0x352104):_0x5b2635['_inactiveSound']();
if(!_0x517722)return null;
_0x352104&&!_0x1d28b5&&(_0x1d28b5=_0x517722['_sprite']||'__default');
if('loaded'!==_0x5b2635['_state']){
_0x517722['_sprite']=_0x1d28b5;
_0x517722['_ended']=!0x1;
var _0x406efd=_0x517722['_id'];
_0x5b2635['_queue']['push']({
'event':'play','action':function(){
_0x5b2635['play'](_0x406efd);

}
});
return _0x406efd;

}if(_0x352104&&!_0x517722['_paused'])return _0x3b7b54||_0x5b2635['_loadQueue']('play'),_0x517722['_id'];
_0x5b2635['_webAudio']&&_0x248539['_autoResume']();
var _0x5116c0=Math['max'](0x0,0x0<_0x517722['_seek']?_0x517722['_seek']:_0x5b2635['_sprite'][_0x1d28b5][0x0]/0x3e8),_0x472521=Math['max'](0x0,(_0x5b2635['_sprite'][_0x1d28b5][0x0]+_0x5b2635['_sprite'][_0x1d28b5][0x1])/0x3e8-_0x5116c0),_0x58c3de=0x3e8*_0x472521/Math['abs'](_0x517722['_rate']),_0x77c1da=_0x5b2635['_sprite'][_0x1d28b5][0x0]/0x3e8,_0x208547=(_0x5b2635['_sprite'][_0x1d28b5][0x0]+_0x5b2635['_sprite'][_0x1d28b5][0x1])/0x3e8;
_0x517722['_sprite']=_0x1d28b5;
_0x517722['_ended']=!0x1;
var _0x5a3a99=function(){
_0x517722['_paused']=!0x1;
_0x517722['_seek']=_0x5116c0;
_0x517722['_start']=_0x77c1da;
_0x517722['_stop']=_0x208547;
_0x517722['_loop']=!(!_0x517722['_loop']&&!_0x5b2635['_sprite'][_0x1d28b5][0x2]);

};
if(_0x5116c0>=_0x208547)_0x5b2635['_ended'](_0x517722);
else{
var _0x2d0fca=_0x517722['_node'];
if(_0x5b2635['_webAudio'])_0x352104=function(){
_0x5b2635['_playLock']=!0x1;
_0x5a3a99();
_0x5b2635['_refreshBuffer'](_0x517722);
_0x2d0fca['gain']['setValueAtTime'](_0x517722['_muted']||_0x5b2635['_muted']?0x0:_0x517722['_volume'],_0x248539['ctx']['currentTime']);
_0x517722['_playStart']=_0x248539['ctx']['currentTime'];
'undefined'===typeof _0x2d0fca['bufferSource']['start']?_0x517722['_loop']?_0x2d0fca['bufferSource']['noteGrainOn'](0x0,_0x5116c0,0x15180):_0x2d0fca['bufferSource']['noteGrainOn'](0x0,_0x5116c0,_0x472521):_0x517722['_loop']?_0x2d0fca['bufferSource']['start'](0x0,_0x5116c0,0x15180):_0x2d0fca['bufferSource']['start'](0x0,_0x5116c0,_0x472521);
Infinity!==_0x58c3de&&(_0x5b2635['_endTimers'][_0x517722['_id']]=setTimeout(_0x5b2635['_ended']['bind'](_0x5b2635,_0x517722),_0x58c3de));
_0x3b7b54||setTimeout(function(){
_0x5b2635['_emit']('play',_0x517722['_id']);
_0x5b2635['_loadQueue']();

},0x0);

},'running'===_0x248539['state']&&'interrupted'!==_0x248539['ctx']['state']?_0x352104():(_0x5b2635['_playLock']=!0x0,_0x5b2635['once']('resume',_0x352104),_0x5b2635['_clearTimer'](_0x517722['_id']));
else{
var _0x5b9216=function(){
_0x2d0fca['currentTime']=_0x5116c0;
_0x2d0fca['muted']=_0x517722['_muted']||_0x5b2635['_muted']||_0x248539['_muted']||_0x2d0fca['muted'];
_0x2d0fca['volume']=_0x517722['_volume']*_0x248539['volume']();
_0x2d0fca['playbackRate']=_0x517722['_rate'];
try{
var _0x4289a6=_0x2d0fca['play']();
_0x4289a6&&'undefined'!==typeof Promise&&(_0x4289a6 instanceof Promise||'function'===typeof _0x4289a6['then'])?(_0x5b2635['_playLock']=!0x0,_0x5a3a99(),_0x4289a6['then'](function(){
_0x5b2635['_playLock']=!0x1;
_0x2d0fca['_unlocked']=!0x0;
_0x3b7b54||(_0x5b2635['_emit']('play',_0x517722['_id']),_0x5b2635['_loadQueue']());

})['catch'](function(){
_0x5b2635['_playLock']=!0x1;
_0x5b2635['_emit']('playerror',_0x517722['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x517722['_ended']=!0x0;
_0x517722['_paused']=!0x0;

})):_0x3b7b54||(_0x5b2635['_playLock']=!0x1,_0x5a3a99(),_0x5b2635['_emit']('play',_0x517722['_id']),_0x5b2635['_loadQueue']());
_0x2d0fca['playbackRate']=_0x517722['_rate'];
_0x2d0fca['paused']?_0x5b2635['_emit']('playerror',_0x517722['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x1d28b5||_0x517722['_loop']?_0x5b2635['_endTimers'][_0x517722['_id']]=setTimeout(_0x5b2635['_ended']['bind'](_0x5b2635,_0x517722),_0x58c3de):(_0x5b2635['_endTimers'][_0x517722['_id']]=function(){
_0x5b2635['_ended'](_0x517722);
_0x2d0fca['removeEventListener']('ended',_0x5b2635['_endTimers'][_0x517722['_id']],!0x1);

},_0x2d0fca['addEventListener']('ended',_0x5b2635['_endTimers'][_0x517722['_id']],!0x1));

}catch(_0xc6062){
_0x5b2635['_emit']('playerror',_0x517722['_id'],_0xc6062);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x2d0fca['src']&&(_0x2d0fca['src']=_0x5b2635['_src'],_0x2d0fca['load']());
_0x352104=window&&window['ejecta']||!_0x2d0fca['readyState']&&_0x248539['_navigator']['isCocoonJS'];
if(0x3<=_0x2d0fca['readyState']||_0x352104)_0x5b9216();
else{
_0x5b2635['_playLock']=!0x0;
var _0x4ed706=function(){
_0x5b9216();
_0x2d0fca['removeEventListener'](_0x248539['_canPlayEvent'],_0x4ed706,!0x1);

};
_0x2d0fca['addEventListener'](_0x248539['_canPlayEvent'],_0x4ed706,!0x1);
_0x5b2635['_clearTimer'](_0x517722['_id']);

}
}return _0x517722['_id'];

}
},'pause':function(_0x1c696a,_0x4b04fd){
var _0x2ce327=this;
if('loaded'!==_0x2ce327['_state']||_0x2ce327['_playLock'])return _0x2ce327['_queue']['push']({
'event':'pause','action':function(){
_0x2ce327['pause'](_0x1c696a);

}
}),_0x2ce327;
for(var _0x55c389=_0x2ce327['_getSoundIds'](_0x1c696a),_0x35b451=0x0;
_0x35b451<_0x55c389['length'];
_0x35b451++){
_0x2ce327['_clearTimer'](_0x55c389[_0x35b451]);
var _0x46493e=_0x2ce327['_soundById'](_0x55c389[_0x35b451]);
if(_0x46493e&&!_0x46493e['_paused']&&(_0x46493e['_seek']=_0x2ce327['seek'](_0x55c389[_0x35b451]),_0x46493e['_rateSeek']=0x0,_0x46493e['_paused']=!0x0,_0x2ce327['_stopFade'](_0x55c389[_0x35b451]),_0x46493e['_node']))if(_0x2ce327['_webAudio']){
if(!_0x46493e['_node']['bufferSource'])continue;
'undefined'===typeof _0x46493e['_node']['bufferSource']['stop']?_0x46493e['_node']['bufferSource']['noteOff'](0x0):_0x46493e['_node']['bufferSource']['stop'](0x0);
_0x2ce327['_cleanBuffer'](_0x46493e['_node']);

}else(!isNaN(_0x46493e['_node']['duration'])||Infinity===_0x46493e['_node']['duration'])&&_0x46493e['_node']['pause']();
_0x4b04fd||_0x2ce327['_emit']('pause',_0x46493e?_0x46493e['_id']:null);

}return _0x2ce327;

},'stop':function(_0x331bd1,_0x784488){
var _0x5630d2=this;
if('loaded'!==_0x5630d2['_state']||_0x5630d2['_playLock'])return _0x5630d2['_queue']['push']({
'event':'stop','action':function(){
_0x5630d2['stop'](_0x331bd1);

}
}),_0x5630d2;
for(var _0x3b9a87=_0x5630d2['_getSoundIds'](_0x331bd1),_0x2b7952=0x0;
_0x2b7952<_0x3b9a87['length'];
_0x2b7952++){
_0x5630d2['_clearTimer'](_0x3b9a87[_0x2b7952]);
var _0x5df25b=_0x5630d2['_soundById'](_0x3b9a87[_0x2b7952]);
if(_0x5df25b){
_0x5df25b['_seek']=_0x5df25b['_start']||0x0;
_0x5df25b['_rateSeek']=0x0;
_0x5df25b['_paused']=!0x0;
_0x5df25b['_ended']=!0x0;
_0x5630d2['_stopFade'](_0x3b9a87[_0x2b7952]);
if(_0x5df25b['_node'])if(_0x5630d2['_webAudio'])_0x5df25b['_node']['bufferSource']&&('undefined'===typeof _0x5df25b['_node']['bufferSource']['stop']?_0x5df25b['_node']['bufferSource']['noteOff'](0x0):_0x5df25b['_node']['bufferSource']['stop'](0x0),_0x5630d2['_cleanBuffer'](_0x5df25b['_node']));
else if(!isNaN(_0x5df25b['_node']['duration'])||Infinity===_0x5df25b['_node']['duration'])_0x5df25b['_node']['currentTime']=_0x5df25b['_start']||0x0,_0x5df25b['_node']['pause'](),Infinity===_0x5df25b['_node']['duration']&&_0x5630d2['_clearSound'](_0x5df25b['_node']);
_0x784488||_0x5630d2['_emit']('stop',_0x5df25b['_id']);

}
}return _0x5630d2;

},'mute':function(_0x45d107,_0x18de35){
var _0x4b0ded=this;
if('loaded'!==_0x4b0ded['_state']||_0x4b0ded['_playLock'])return _0x4b0ded['_queue']['push']({
'event':'mute','action':function(){
_0x4b0ded['mute'](_0x45d107,_0x18de35);

}
}),_0x4b0ded;
if('undefined'===typeof _0x18de35)if('boolean'===typeof _0x45d107)_0x4b0ded['_muted']=_0x45d107;
else return _0x4b0ded['_muted'];
for(var _0x28380a=_0x4b0ded['_getSoundIds'](_0x18de35),_0x57f58f=0x0;
_0x57f58f<_0x28380a['length'];
_0x57f58f++){
var _0x3ff481=_0x4b0ded['_soundById'](_0x28380a[_0x57f58f]);
_0x3ff481&&(_0x3ff481['_muted']=_0x45d107,_0x3ff481['_interval']&&_0x4b0ded['_stopFade'](_0x3ff481['_id']),_0x4b0ded['_webAudio']&&_0x3ff481['_node']?_0x3ff481['_node']['gain']['setValueAtTime'](_0x45d107?0x0:_0x3ff481['_volume'],_0x248539['ctx']['currentTime']):_0x3ff481['_node']&&(_0x3ff481['_node']['muted']=_0x248539['_muted']?!0x0:_0x45d107),_0x4b0ded['_emit']('mute',_0x3ff481['_id']));

}return _0x4b0ded;

},'volume':function(){
var _0x573bbf=this,_0x1de9aa=arguments,_0x40156e,_0x15bc20;
if(0x0===_0x1de9aa['length'])return _0x573bbf['_volume'];
0x1===_0x1de9aa['length']||0x2===_0x1de9aa['length']&&'undefined'===typeof _0x1de9aa[0x1]?0x0<=_0x573bbf['_getSoundIds']()['indexOf'](_0x1de9aa[0x0])?_0x15bc20=parseInt(_0x1de9aa[0x0],0xa):_0x40156e=parseFloat(_0x1de9aa[0x0]):0x2<=_0x1de9aa['length']&&(_0x40156e=parseFloat(_0x1de9aa[0x0]),_0x15bc20=parseInt(_0x1de9aa[0x1],0xa));
var _0x470058;
if('undefined'!==typeof _0x40156e&&0x0<=_0x40156e&&0x1>=_0x40156e){
if('loaded'!==_0x573bbf['_state']||_0x573bbf['_playLock'])return _0x573bbf['_queue']['push']({
'event':'volume','action':function(){
_0x573bbf['volume']['apply'](_0x573bbf,_0x1de9aa);

}
}),_0x573bbf;
'undefined'===typeof _0x15bc20&&(_0x573bbf['_volume']=_0x40156e);
_0x15bc20=_0x573bbf['_getSoundIds'](_0x15bc20);
for(var _0x5ada1f=0x0;
_0x5ada1f<_0x15bc20['length'];
_0x5ada1f++)if(_0x470058=_0x573bbf['_soundById'](_0x15bc20[_0x5ada1f]))_0x470058['_volume']=_0x40156e,_0x1de9aa[0x2]||_0x573bbf['_stopFade'](_0x15bc20[_0x5ada1f]),_0x573bbf['_webAudio']&&_0x470058['_node']&&!_0x470058['_muted']?_0x470058['_node']['gain']['setValueAtTime'](_0x40156e,_0x248539['ctx']['currentTime']):_0x470058['_node']&&!_0x470058['_muted']&&(_0x470058['_node']['volume']=_0x40156e*_0x248539['volume']()),_0x573bbf['_emit']('volume',_0x470058['_id']);

}else return(_0x470058=_0x15bc20?_0x573bbf['_soundById'](_0x15bc20):_0x573bbf['_sounds'][0x0])?_0x470058['_volume']:0x0;
return _0x573bbf;

},'fade':function(_0x373e20,_0x2668cc,_0x407e71,_0x298430){
var _0x155fb4=this;
if('loaded'!==_0x155fb4['_state']||_0x155fb4['_playLock'])return _0x155fb4['_queue']['push']({
'event':'fade','action':function(){
_0x155fb4['fade'](_0x373e20,_0x2668cc,_0x407e71,_0x298430);

}
}),_0x155fb4;
_0x373e20=Math['min'](Math['max'](0x0,parseFloat(_0x373e20)),0x1);
_0x2668cc=Math['min'](Math['max'](0x0,parseFloat(_0x2668cc)),0x1);
_0x407e71=parseFloat(_0x407e71);
_0x155fb4['volume'](_0x373e20,_0x298430);
for(var _0x6d1bbd=_0x155fb4['_getSoundIds'](_0x298430),_0x2f484c=0x0;
_0x2f484c<_0x6d1bbd['length'];
_0x2f484c++){
var _0x12c283=_0x155fb4['_soundById'](_0x6d1bbd[_0x2f484c]);
if(_0x12c283){
_0x298430||_0x155fb4['_stopFade'](_0x6d1bbd[_0x2f484c]);
if(_0x155fb4['_webAudio']&&!_0x12c283['_muted']){
var _0xe56d11=_0x248539['ctx']['currentTime'],_0x55514f=_0xe56d11+_0x407e71/0x3e8;
_0x12c283['_volume']=_0x373e20;
_0x12c283['_node']['gain']['setValueAtTime'](_0x373e20,_0xe56d11);
_0x12c283['_node']['gain']['linearRampToValueAtTime'](_0x2668cc,_0x55514f);

}_0x155fb4['_startFadeInterval'](_0x12c283,_0x373e20,_0x2668cc,_0x407e71,_0x6d1bbd[_0x2f484c],'undefined'===typeof _0x298430);

}
}return _0x155fb4;

},'_startFadeInterval':function(_0x2b1811,_0x36eb97,_0x3674c6,_0x5650e5,_0x85698,_0x7e4d84){
var _0xa11d77=this,_0x227952=_0x36eb97,_0x3fe513=_0x3674c6-_0x36eb97;
_0x85698=Math['abs'](_0x3fe513/0.01);
_0x85698=Math['max'](0x4,0x0<_0x85698?_0x5650e5/_0x85698:_0x5650e5);
var _0x49dcb4=Date['now']();
_0x2b1811['_fadeTo']=_0x3674c6;
_0x2b1811['_interval']=setInterval(function(){
var _0x7bc02e=(Date['now']()-_0x49dcb4)/_0x5650e5;
_0x49dcb4=Date['now']();
_0x227952+=_0x3fe513*_0x7bc02e;
_0x227952=0x0>_0x3fe513?Math['max'](_0x3674c6,_0x227952):Math['min'](_0x3674c6,_0x227952);
_0x227952=Math['round'](0x64*_0x227952)/0x64;
_0xa11d77['_webAudio']?_0x2b1811['_volume']=_0x227952:_0xa11d77['volume'](_0x227952,_0x2b1811['_id'],!0x0);
_0x7e4d84&&(_0xa11d77['_volume']=_0x227952);
if(_0x3674c6<_0x36eb97&&_0x227952<=_0x3674c6||_0x3674c6>_0x36eb97&&_0x227952>=_0x3674c6)clearInterval(_0x2b1811['_interval']),_0x2b1811['_interval']=null,_0x2b1811['_fadeTo']=null,_0xa11d77['volume'](_0x3674c6,_0x2b1811['_id']),_0xa11d77['_emit']('fade',_0x2b1811['_id']);

},_0x85698);

},'_stopFade':function(_0x3f3406){
var _0x57512c=this['_soundById'](_0x3f3406);
_0x57512c&&_0x57512c['_interval']&&(this['_webAudio']&&_0x57512c['_node']['gain']['cancelScheduledValues'](_0x248539['ctx']['currentTime']),clearInterval(_0x57512c['_interval']),_0x57512c['_interval']=null,this['volume'](_0x57512c['_fadeTo'],_0x3f3406),_0x57512c['_fadeTo']=null,this['_emit']('fade',_0x3f3406));
return this;

},'loop':function(){
var _0x560f2d=arguments,_0x5a074d,_0x4ddcf3;
if(0x0===_0x560f2d['length'])return this['_loop'];
if(0x1===_0x560f2d['length'])if('boolean'===typeof _0x560f2d[0x0])this['_loop']=_0x5a074d=_0x560f2d[0x0];
else return(_0x560f2d=this['_soundById'](parseInt(_0x560f2d[0x0],0xa)))?_0x560f2d['_loop']:!0x1;
else 0x2===_0x560f2d['length']&&(_0x5a074d=_0x560f2d[0x0],_0x4ddcf3=parseInt(_0x560f2d[0x1],0xa));
_0x4ddcf3=this['_getSoundIds'](_0x4ddcf3);
for(var _0x259610=0x0;
_0x259610<_0x4ddcf3['length'];
_0x259610++)if(_0x560f2d=this['_soundById'](_0x4ddcf3[_0x259610]))if(_0x560f2d['_loop']=_0x5a074d,this['_webAudio']&&_0x560f2d['_node']&&_0x560f2d['_node']['bufferSource']&&(_0x560f2d['_node']['bufferSource']['loop']=_0x5a074d))_0x560f2d['_node']['bufferSource']['loopStart']=_0x560f2d['_start']||0x0,_0x560f2d['_node']['bufferSource']['loopEnd']=_0x560f2d['_stop'];
return this;

},'rate':function(){
var _0x3d1dca=this,_0x5bd3aa=arguments,_0x132646,_0x2f9253;
0x0===_0x5bd3aa['length']?_0x2f9253=_0x3d1dca['_sounds'][0x0]['_id']:0x1===_0x5bd3aa['length']?0x0<=_0x3d1dca['_getSoundIds']()['indexOf'](_0x5bd3aa[0x0])?_0x2f9253=parseInt(_0x5bd3aa[0x0],0xa):_0x132646=parseFloat(_0x5bd3aa[0x0]):0x2===_0x5bd3aa['length']&&(_0x132646=parseFloat(_0x5bd3aa[0x0]),_0x2f9253=parseInt(_0x5bd3aa[0x1],0xa));
var _0x58ef8d;
if('number'===typeof _0x132646){
if('loaded'!==_0x3d1dca['_state']||_0x3d1dca['_playLock'])return _0x3d1dca['_queue']['push']({
'event':'rate','action':function(){
_0x3d1dca['rate']['apply'](_0x3d1dca,_0x5bd3aa);

}
}),_0x3d1dca;
'undefined'===typeof _0x2f9253&&(_0x3d1dca['_rate']=_0x132646);
_0x2f9253=_0x3d1dca['_getSoundIds'](_0x2f9253);
for(var _0x17b28f=0x0;
_0x17b28f<_0x2f9253['length'];
_0x17b28f++)if(_0x58ef8d=_0x3d1dca['_soundById'](_0x2f9253[_0x17b28f])){
_0x3d1dca['playing'](_0x2f9253[_0x17b28f])&&(_0x58ef8d['_rateSeek']=_0x3d1dca['seek'](_0x2f9253[_0x17b28f]),_0x58ef8d['_playStart']=_0x3d1dca['_webAudio']?_0x248539['ctx']['currentTime']:_0x58ef8d['_playStart']);
_0x58ef8d['_rate']=_0x132646;
_0x3d1dca['_webAudio']&&_0x58ef8d['_node']&&_0x58ef8d['_node']['bufferSource']?_0x58ef8d['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x132646,_0x248539['ctx']['currentTime']):_0x58ef8d['_node']&&(_0x58ef8d['_node']['playbackRate']=_0x132646);
var _0x1cd2df=_0x3d1dca['seek'](_0x2f9253[_0x17b28f]),_0x1cd2df=0x3e8*((_0x3d1dca['_sprite'][_0x58ef8d['_sprite']][0x0]+_0x3d1dca['_sprite'][_0x58ef8d['_sprite']][0x1])/0x3e8-_0x1cd2df)/Math['abs'](_0x58ef8d['_rate']);
if(_0x3d1dca['_endTimers'][_0x2f9253[_0x17b28f]]||!_0x58ef8d['_paused'])_0x3d1dca['_clearTimer'](_0x2f9253[_0x17b28f]),_0x3d1dca['_endTimers'][_0x2f9253[_0x17b28f]]=setTimeout(_0x3d1dca['_ended']['bind'](_0x3d1dca,_0x58ef8d),_0x1cd2df);
_0x3d1dca['_emit']('rate',_0x58ef8d['_id']);

}
}else return(_0x58ef8d=_0x3d1dca['_soundById'](_0x2f9253))?_0x58ef8d['_rate']:_0x3d1dca['_rate'];
return _0x3d1dca;

},'seek':function(){
var _0x488ebc=this,_0x9b86df=arguments,_0x382890,_0x20586d;
0x0===_0x9b86df['length']?_0x20586d=_0x488ebc['_sounds'][0x0]['_id']:0x1===_0x9b86df['length']?0x0<=_0x488ebc['_getSoundIds']()['indexOf'](_0x9b86df[0x0])?_0x20586d=parseInt(_0x9b86df[0x0],0xa):_0x488ebc['_sounds']['length']&&(_0x20586d=_0x488ebc['_sounds'][0x0]['_id'],_0x382890=parseFloat(_0x9b86df[0x0])):0x2===_0x9b86df['length']&&(_0x382890=parseFloat(_0x9b86df[0x0]),_0x20586d=parseInt(_0x9b86df[0x1],0xa));
if('undefined'===typeof _0x20586d)return _0x488ebc;
if('loaded'!==_0x488ebc['_state']||_0x488ebc['_playLock'])return _0x488ebc['_queue']['push']({
'event':'seek','action':function(){
_0x488ebc['seek']['apply'](_0x488ebc,_0x9b86df);

}
}),_0x488ebc;
var _0x4ef421=_0x488ebc['_soundById'](_0x20586d);
if(_0x4ef421)if('number'===typeof _0x382890&&0x0<=_0x382890){
var _0x56603a=_0x488ebc['playing'](_0x20586d);
_0x56603a&&_0x488ebc['pause'](_0x20586d,!0x0);
_0x4ef421['_seek']=_0x382890;
_0x4ef421['_ended']=!0x1;
_0x488ebc['_clearTimer'](_0x20586d);
!_0x488ebc['_webAudio']&&_0x4ef421['_node']&&!isNaN(_0x4ef421['_node']['duration'])&&(_0x4ef421['_node']['currentTime']=_0x382890);
var _0x143294=function(){
_0x488ebc['_emit']('seek',_0x20586d);
_0x56603a&&_0x488ebc['play'](_0x20586d,!0x0);

};
if(_0x56603a&&!_0x488ebc['_webAudio']){
var _0x3a42d2=function(){
_0x488ebc['_playLock']?setTimeout(_0x3a42d2,0x0):_0x143294();

};
setTimeout(_0x3a42d2,0x0);

}else _0x143294();

}else return _0x488ebc['_webAudio']?(_0x382890=_0x488ebc['playing'](_0x20586d)?_0x248539['ctx']['currentTime']-_0x4ef421['_playStart']:0x0,_0x4ef421['_seek']+((_0x4ef421['_rateSeek']?_0x4ef421['_rateSeek']-_0x4ef421['_seek']:0x0)+_0x382890*Math['abs'](_0x4ef421['_rate']))):_0x4ef421['_node']['currentTime'];
return _0x488ebc;

},'playing':function(_0x305a1c){
if('number'===typeof _0x305a1c)return(_0x305a1c=this['_soundById'](_0x305a1c))?!_0x305a1c['_paused']:!0x1;
for(_0x305a1c=0x0;
_0x305a1c<this['_sounds']['length'];
_0x305a1c++)if(!this['_sounds'][_0x305a1c]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x417816){
var _0x382ee9=this['_duration'];
(_0x417816=this['_soundById'](_0x417816))&&(_0x382ee9=this['_sprite'][_0x417816['_sprite']][0x1]/0x3e8);
return _0x382ee9;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0xd85023=this['_sounds'],_0x1d0bbe=0x0;
_0x1d0bbe<_0xd85023['length'];
_0x1d0bbe++)_0xd85023[_0x1d0bbe]['_paused']||this['stop'](_0xd85023[_0x1d0bbe]['_id']),this['_webAudio']||(this['_clearSound'](_0xd85023[_0x1d0bbe]['_node']),_0xd85023[_0x1d0bbe]['_node']['removeEventListener']('error',_0xd85023[_0x1d0bbe]['_errorFn'],!0x1),_0xd85023[_0x1d0bbe]['_node']['removeEventListener'](_0x248539['_canPlayEvent'],_0xd85023[_0x1d0bbe]['_loadFn'],!0x1),_0x248539['_releaseHtml5Audio'](_0xd85023[_0x1d0bbe]['_node'])),delete _0xd85023[_0x1d0bbe]['_node'],this['_clearTimer'](_0xd85023[_0x1d0bbe]['_id']);
_0x1d0bbe=_0x248539['_howls']['indexOf'](this);
0x0<=_0x1d0bbe&&_0x248539['_howls']['splice'](_0x1d0bbe,0x1);
_0xd85023=!0x0;
for(_0x1d0bbe=0x0;
_0x1d0bbe<_0x248539['_howls']['length'];
_0x1d0bbe++)if(_0x248539['_howls'][_0x1d0bbe]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x248539['_howls'][_0x1d0bbe]['_src'])){
_0xd85023=!0x1;
break;

}_0x3ff74a&&_0xd85023&&delete _0x3ff74a[this['_src']];
_0x248539['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x4fcb2f,_0xa133d7,_0x567609,_0x13c1f6){
_0x4fcb2f=this['_on'+_0x4fcb2f];
'function'===typeof _0xa133d7&&_0x4fcb2f['push'](_0x13c1f6?{
'id':_0x567609,'fn':_0xa133d7,'once':_0x13c1f6
}:{
'id':_0x567609,'fn':_0xa133d7
});
return this;

},'off':function(_0x15bb47,_0x28a9ea,_0x285b0f){
var _0x14fa54=this['_on'+_0x15bb47],_0x146627=0x0;
'number'===typeof _0x28a9ea&&(_0x285b0f=_0x28a9ea,_0x28a9ea=null);
if(_0x28a9ea||_0x285b0f)for(_0x146627=0x0;
_0x146627<_0x14fa54['length'];
_0x146627++){
if(_0x15bb47=_0x285b0f===_0x14fa54[_0x146627]['id'],_0x28a9ea===_0x14fa54[_0x146627]['fn']&&_0x15bb47||!_0x28a9ea&&_0x15bb47){
_0x14fa54['splice'](_0x146627,0x1);
break;

}
}else if(_0x15bb47)this['_on'+_0x15bb47]=[];
else{
_0x28a9ea=Object['keys'](this);
for(_0x146627=0x0;
_0x146627<_0x28a9ea['length'];
_0x146627++)0x0===_0x28a9ea[_0x146627]['indexOf']('_on')&&Array['isArray'](this[_0x28a9ea[_0x146627]])&&(this[_0x28a9ea[_0x146627]]=[]);

}return this;

},'once':function(_0x5dcee2,_0x463762,_0x27c195){
this['on'](_0x5dcee2,_0x463762,_0x27c195,0x1);
return this;

},'_emit':function(_0x5ee8dc,_0x2a7bd4,_0x43b475){
for(var _0x2e27e1=this['_on'+_0x5ee8dc],_0x26803b=_0x2e27e1['length']-0x1;
0x0<=_0x26803b;
_0x26803b--)if(!_0x2e27e1[_0x26803b]['id']||_0x2e27e1[_0x26803b]['id']===_0x2a7bd4||'load'===_0x5ee8dc)setTimeout(function(_0x23129f){
_0x23129f['call'](this,_0x2a7bd4,_0x43b475);

}['bind'](this,_0x2e27e1[_0x26803b]['fn']),0x0),_0x2e27e1[_0x26803b]['once']&&this['off'](_0x5ee8dc,_0x2e27e1[_0x26803b]['fn'],_0x2e27e1[_0x26803b]['id']);
this['_loadQueue'](_0x5ee8dc);
return this;

},'_loadQueue':function(_0x5c5ad3){
if(0x0<this['_queue']['length']){
var _0x3e63a7=this['_queue'][0x0];
_0x3e63a7['event']===_0x5c5ad3&&(this['_queue']['shift'](),this['_loadQueue']());
_0x5c5ad3||_0x3e63a7['action']();

}return this;

},'_ended':function(_0x1649d4){
var _0x3a031e=_0x1649d4['_sprite'];
if(!this['_webAudio']&&_0x1649d4['_node']&&!_0x1649d4['_node']['paused']&&!_0x1649d4['_node']['ended']&&_0x1649d4['_node']['currentTime']<_0x1649d4['_stop'])return setTimeout(this['_ended']['bind'](this,_0x1649d4),0x64),this;
_0x3a031e=!(!_0x1649d4['_loop']&&!this['_sprite'][_0x3a031e][0x2]);
this['_emit']('end',_0x1649d4['_id']);
!this['_webAudio']&&_0x3a031e&&this['stop'](_0x1649d4['_id'],!0x0)['play'](_0x1649d4['_id']);
if(this['_webAudio']&&_0x3a031e){
this['_emit']('play',_0x1649d4['_id']);
_0x1649d4['_seek']=_0x1649d4['_start']||0x0;
_0x1649d4['_rateSeek']=0x0;
_0x1649d4['_playStart']=_0x248539['ctx']['currentTime'];
var _0x336b8b=0x3e8*(_0x1649d4['_stop']-_0x1649d4['_start'])/Math['abs'](_0x1649d4['_rate']);
this['_endTimers'][_0x1649d4['_id']]=setTimeout(this['_ended']['bind'](this,_0x1649d4),_0x336b8b);

}this['_webAudio']&&!_0x3a031e&&(_0x1649d4['_paused']=!0x0,_0x1649d4['_ended']=!0x0,_0x1649d4['_seek']=_0x1649d4['_start']||0x0,_0x1649d4['_rateSeek']=0x0,this['_clearTimer'](_0x1649d4['_id']),this['_cleanBuffer'](_0x1649d4['_node']),_0x248539['_autoSuspend']());
!this['_webAudio']&&!_0x3a031e&&this['stop'](_0x1649d4['_id'],!0x0);
return this;

},'_clearTimer':function(_0x5d7d42){
if(this['_endTimers'][_0x5d7d42]){
if('function'!==typeof this['_endTimers'][_0x5d7d42])clearTimeout(this['_endTimers'][_0x5d7d42]);
else{
var _0x271ab6=this['_soundById'](_0x5d7d42);
_0x271ab6&&_0x271ab6['_node']&&_0x271ab6['_node']['removeEventListener']('ended',this['_endTimers'][_0x5d7d42],!0x1);

}delete this['_endTimers'][_0x5d7d42];

}return this;

},'_soundById':function(_0xee9dba){
for(var _0x322909=0x0;
_0x322909<this['_sounds']['length'];
_0x322909++)if(_0xee9dba===this['_sounds'][_0x322909]['_id'])return this['_sounds'][_0x322909];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x37d9c5=0x0;
_0x37d9c5<this['_sounds']['length'];
_0x37d9c5++)if(this['_sounds'][_0x37d9c5]['_ended'])return this['_sounds'][_0x37d9c5]['reset']();
return new _0x32f2d3(this);

},'_drain':function(){
var _0xb072d3=this['_pool'],_0x206bcd=0x0,_0x5b8562=0x0;
if(!(this['_sounds']['length']<_0xb072d3)){
for(_0x5b8562=0x0;
_0x5b8562<this['_sounds']['length'];
_0x5b8562++)this['_sounds'][_0x5b8562]['_ended']&&_0x206bcd++;
for(_0x5b8562=this['_sounds']['length']-0x1;
0x0<=_0x5b8562&&!(_0x206bcd<=_0xb072d3);
_0x5b8562--)this['_sounds'][_0x5b8562]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x5b8562]['_node']&&this['_sounds'][_0x5b8562]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x5b8562,0x1),_0x206bcd--);

}
},'_getSoundIds':function(_0x4cada4){
if('undefined'===typeof _0x4cada4){
_0x4cada4=[];
for(var _0x9d2276=0x0;
_0x9d2276<this['_sounds']['length'];
_0x9d2276++)_0x4cada4['push'](this['_sounds'][_0x9d2276]['_id']);
return _0x4cada4;

}return[_0x4cada4];

},'_refreshBuffer':function(_0x49f0c0){
_0x49f0c0['_node']['bufferSource']=_0x248539['ctx']['createBufferSource']();
_0x49f0c0['_node']['bufferSource']['buffer']=_0x3ff74a[this['_src']];
_0x49f0c0['_panner']?_0x49f0c0['_node']['bufferSource']['connect'](_0x49f0c0['_panner']):_0x49f0c0['_node']['bufferSource']['connect'](_0x49f0c0['_node']);
if(_0x49f0c0['_node']['bufferSource']['loop']=_0x49f0c0['_loop'])_0x49f0c0['_node']['bufferSource']['loopStart']=_0x49f0c0['_start']||0x0,_0x49f0c0['_node']['bufferSource']['loopEnd']=_0x49f0c0['_stop']||0x0;
_0x49f0c0['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x49f0c0['_rate'],_0x248539['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x3d93ad){
var _0x1a5fb6=_0x248539['_navigator']&&0x0<=_0x248539['_navigator']['vendor']['indexOf']('Apple');
if(_0x248539['_scratchBuffer']&&_0x3d93ad['bufferSource']&&(_0x3d93ad['bufferSource']['onended']=null,_0x3d93ad['bufferSource']['disconnect'](0x0),_0x1a5fb6))try{
_0x3d93ad['bufferSource']['buffer']=_0x248539['_scratchBuffer'];

}catch(_0x24fd5b){

}_0x3d93ad['bufferSource']=null;
return this;

},'_clearSound':function(_0x3dbbd6){
/MSIE |Trident\//['test'](_0x248539['_navigator']&&_0x248539['_navigator']['userAgent'])||(_0x3dbbd6['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x32f2d3=function(_0x7ffb32){
this['_parent']=_0x7ffb32;
this['init']();

};
_0x32f2d3['prototype']={
'init':function(){
var _0x4effb1=this['_parent'];
this['_muted']=_0x4effb1['_muted'];
this['_loop']=_0x4effb1['_loop'];
this['_volume']=_0x4effb1['_volume'];
this['_rate']=_0x4effb1['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x248539['_counter'];
_0x4effb1['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x23fcaa=this['_parent'],_0x1668b1=_0x248539['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x23fcaa['_webAudio']?(this['_node']='undefined'===typeof _0x248539['ctx']['createGain']?_0x248539['ctx']['createGainNode']():_0x248539['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x1668b1,_0x248539['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x248539['masterGain'])):_0x248539['noAudio']||(this['_node']=_0x248539['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x248539['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x23fcaa['_src'],this['_node']['preload']=!0x0===_0x23fcaa['_preload']?'auto':_0x23fcaa['_preload'],this['_node']['volume']=_0x1668b1*_0x248539['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x25d619=this['_parent'];
this['_muted']=_0x25d619['_muted'];
this['_loop']=_0x25d619['_loop'];
this['_volume']=_0x25d619['_volume'];
this['_rate']=_0x25d619['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x248539['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x1b325c=this['_parent'];
_0x1b325c['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x1b325c['_sprite'])['length']&&(_0x1b325c['_sprite']={
'__default':[0x0,0x3e8*_0x1b325c['_duration']]
});
'loaded'!==_0x1b325c['_state']&&(_0x1b325c['_state']='loaded',_0x1b325c['_emit']('load'),_0x1b325c['_loadQueue']());
this['_node']['removeEventListener'](_0x248539['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x3ff74a={

},_0x1ab69b=function(_0x28d0ed,_0xb45910){
var _0x2b09a4=function(){
_0xb45910['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x1fe27d=function(_0x10c25f){
_0x10c25f&&0x0<_0xb45910['_sounds']['length']?(_0x3ff74a[_0xb45910['_src']]=_0x10c25f,_0x570811(_0xb45910,_0x10c25f)):_0x2b09a4();

};
'undefined'!==typeof Promise&&0x1===_0x248539['ctx']['decodeAudioData']['length']?_0x248539['ctx']['decodeAudioData'](_0x28d0ed)['then'](_0x1fe27d)['catch'](_0x2b09a4):_0x248539['ctx']['decodeAudioData'](_0x28d0ed,_0x1fe27d,_0x2b09a4);

},_0x570811=function(_0xcc05ac,_0x3175e9){
_0x3175e9&&!_0xcc05ac['_duration']&&(_0xcc05ac['_duration']=_0x3175e9['duration']);
0x0===Object['keys'](_0xcc05ac['_sprite'])['length']&&(_0xcc05ac['_sprite']={
'__default':[0x0,0x3e8*_0xcc05ac['_duration']]
});
'loaded'!==_0xcc05ac['_state']&&(_0xcc05ac['_state']='loaded',_0xcc05ac['_emit']('load'),_0xcc05ac['_loadQueue']());

},_0x563107=function(){
if(_0x248539['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x248539['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x248539['ctx']=new webkitAudioContext():_0x248539['usingWebAudio']=!0x1;

}catch(_0x56530f){
_0x248539['usingWebAudio']=!0x1;

}_0x248539['ctx']||(_0x248539['usingWebAudio']=!0x1);
var _0x87a25f=/iP(hone|od|ad)/['test'](_0x248539['_navigator']&&_0x248539['_navigator']['platform']),_0x17f680=_0x248539['_navigator']&&_0x248539['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x17f680=_0x17f680?parseInt(_0x17f680[0x1],0xa):null;
_0x87a25f&&_0x17f680&&0x9>_0x17f680&&(_0x87a25f=/safari/['test'](_0x248539['_navigator']&&_0x248539['_navigator']['userAgent']['toLowerCase']()),_0x248539['_navigator']&&!_0x87a25f&&(_0x248539['usingWebAudio']=!0x1));
_0x248539['usingWebAudio']&&(_0x248539['masterGain']='undefined'===typeof _0x248539['ctx']['createGain']?_0x248539['ctx']['createGainNode']():_0x248539['ctx']['createGain'](),_0x248539['masterGain']['gain']['setValueAtTime'](_0x248539['_muted']?0x0:_0x248539['_volume'],_0x248539['ctx']['currentTime']),_0x248539['masterGain']['connect'](_0x248539['ctx']['destination']));
_0x248539['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x248539,'Howl':_0x27d893
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x248539,exports['Howl']=_0x27d893);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x49a75d,global['Howler']=_0x248539,global['Howl']=_0x27d893,global['Sound']=_0x32f2d3):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x49a75d,window['Howler']=_0x248539,window['Howl']=_0x27d893,window['Sound']=_0x32f2d3);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x5c5e96){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0xb1e836=this['_howls']['length']-0x1;
0x0<=_0xb1e836;
_0xb1e836--)this['_howls'][_0xb1e836]['stereo'](_0x5c5e96);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x451bd2,_0xa4e4d6,_0x574e7c){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0xa4e4d6='number'!==typeof _0xa4e4d6?this['_pos'][0x1]:_0xa4e4d6;
_0x574e7c='number'!==typeof _0x574e7c?this['_pos'][0x2]:_0x574e7c;
if('number'===typeof _0x451bd2)this['_pos']=[_0x451bd2,_0xa4e4d6,_0x574e7c],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x47d44b,_0x22f5bf,_0x35b53d,_0x1a41a1,_0x2823ff,_0x22bbe5){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x54779c=this['_orientation'];
_0x22f5bf='number'!==typeof _0x22f5bf?_0x54779c[0x1]:_0x22f5bf;
_0x35b53d='number'!==typeof _0x35b53d?_0x54779c[0x2]:_0x35b53d;
_0x1a41a1='number'!==typeof _0x1a41a1?_0x54779c[0x3]:_0x1a41a1;
_0x2823ff='number'!==typeof _0x2823ff?_0x54779c[0x4]:_0x2823ff;
_0x22bbe5='number'!==typeof _0x22bbe5?_0x54779c[0x5]:_0x22bbe5;
if('number'===typeof _0x47d44b)this['_orientation']=[_0x47d44b,_0x22f5bf,_0x35b53d,_0x1a41a1,_0x2823ff,_0x22bbe5],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x47d44b,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x22f5bf,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x35b53d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1a41a1,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x2823ff,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x22bbe5,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x47d44b,_0x22f5bf,_0x35b53d,_0x1a41a1,_0x2823ff,_0x22bbe5);
else return _0x54779c;
return this;

};
var _0x3f9edd=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x3879ed){
this['_orientation']=_0x3879ed['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x3879ed['stereo']||null;
this['_pos']=_0x3879ed['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x3879ed['coneInnerAngle']?_0x3879ed['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x3879ed['coneOuterAngle']?_0x3879ed['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x3879ed['coneOuterGain']?_0x3879ed['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x3879ed['distanceModel']?_0x3879ed['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x3879ed['maxDistance']?_0x3879ed['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x3879ed['panningModel']?_0x3879ed['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x3879ed['refDistance']?_0x3879ed['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x3879ed['rolloffFactor']?_0x3879ed['rolloffFactor']:0x1
};
this['_onstereo']=_0x3879ed['onstereo']?[{
'fn':_0x3879ed['onstereo']
}]:[];
this['_onpos']=_0x3879ed['onpos']?[{
'fn':_0x3879ed['onpos']
}]:[];
this['_onorientation']=_0x3879ed['onorientation']?[{
'fn':_0x3879ed['onorientation']
}]:[];
return _0x3f9edd['call'](this,_0x3879ed);

};
Howl['prototype']['stereo']=function(_0x39d670,_0x38fef6){
var _0x497b5e=this;
if(!_0x497b5e['_webAudio'])return _0x497b5e;
if('loaded'!==_0x497b5e['_state'])return _0x497b5e['_queue']['push']({
'event':'stereo','action':function(){
_0x497b5e['stereo'](_0x39d670,_0x38fef6);

}
}),_0x497b5e;
var _0x32b362='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x38fef6)if('number'===typeof _0x39d670)_0x497b5e['_stereo']=_0x39d670,_0x497b5e['_pos']=[_0x39d670,0x0,0x0];
else return _0x497b5e['_stereo'];
for(var _0xd8254=_0x497b5e['_getSoundIds'](_0x38fef6),_0xa7b0d5=0x0;
_0xa7b0d5<_0xd8254['length'];
_0xa7b0d5++){
var _0x44e078=_0x497b5e['_soundById'](_0xd8254[_0xa7b0d5]);
if(_0x44e078)if('number'===typeof _0x39d670)_0x44e078['_stereo']=_0x39d670,_0x44e078['_pos']=[_0x39d670,0x0,0x0],_0x44e078['_node']&&(_0x44e078['_pannerAttr']['panningModel']='equalpower',(!_0x44e078['_panner']||!_0x44e078['_panner']['pan'])&&_0x583be9(_0x44e078,_0x32b362),'spatial'===_0x32b362?'undefined'!==typeof _0x44e078['_panner']['positionX']?(_0x44e078['_panner']['positionX']['setValueAtTime'](_0x39d670,Howler['ctx']['currentTime']),_0x44e078['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x44e078['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x44e078['_panner']['setPosition'](_0x39d670,0x0,0x0):_0x44e078['_panner']['pan']['setValueAtTime'](_0x39d670,Howler['ctx']['currentTime'])),_0x497b5e['_emit']('stereo',_0x44e078['_id']);
else return _0x44e078['_stereo'];

}return _0x497b5e;

};
Howl['prototype']['pos']=function(_0x3cb6d9,_0x44534c,_0x597485,_0x189d98){
var _0x2697e4=this;
if(!_0x2697e4['_webAudio'])return _0x2697e4;
if('loaded'!==_0x2697e4['_state'])return _0x2697e4['_queue']['push']({
'event':'pos','action':function(){
_0x2697e4['pos'](_0x3cb6d9,_0x44534c,_0x597485,_0x189d98);

}
}),_0x2697e4;
_0x44534c='number'!==typeof _0x44534c?0x0:_0x44534c;
_0x597485='number'!==typeof _0x597485?-0.5:_0x597485;
if('undefined'===typeof _0x189d98)if('number'===typeof _0x3cb6d9)_0x2697e4['_pos']=[_0x3cb6d9,_0x44534c,_0x597485];
else return _0x2697e4['_pos'];
for(var _0x38a667=_0x2697e4['_getSoundIds'](_0x189d98),_0x28910d=0x0;
_0x28910d<_0x38a667['length'];
_0x28910d++){
var _0x2b476=_0x2697e4['_soundById'](_0x38a667[_0x28910d]);
if(_0x2b476)if('number'===typeof _0x3cb6d9)_0x2b476['_pos']=[_0x3cb6d9,_0x44534c,_0x597485],_0x2b476['_node']&&((!_0x2b476['_panner']||_0x2b476['_panner']['pan'])&&_0x583be9(_0x2b476,'spatial'),'undefined'!==typeof _0x2b476['_panner']['positionX']?(_0x2b476['_panner']['positionX']['setValueAtTime'](_0x3cb6d9,Howler['ctx']['currentTime']),_0x2b476['_panner']['positionY']['setValueAtTime'](_0x44534c,Howler['ctx']['currentTime']),_0x2b476['_panner']['positionZ']['setValueAtTime'](_0x597485,Howler['ctx']['currentTime'])):_0x2b476['_panner']['setPosition'](_0x3cb6d9,_0x44534c,_0x597485)),_0x2697e4['_emit']('pos',_0x2b476['_id']);
else return _0x2b476['_pos'];

}return _0x2697e4;

};
Howl['prototype']['orientation']=function(_0x41613b,_0x337805,_0x188640,_0x4507cb){
var _0x4f8b8e=this;
if(!_0x4f8b8e['_webAudio'])return _0x4f8b8e;
if('loaded'!==_0x4f8b8e['_state'])return _0x4f8b8e['_queue']['push']({
'event':'orientation','action':function(){
_0x4f8b8e['orientation'](_0x41613b,_0x337805,_0x188640,_0x4507cb);

}
}),_0x4f8b8e;
_0x337805='number'!==typeof _0x337805?_0x4f8b8e['_orientation'][0x1]:_0x337805;
_0x188640='number'!==typeof _0x188640?_0x4f8b8e['_orientation'][0x2]:_0x188640;
if('undefined'===typeof _0x4507cb)if('number'===typeof _0x41613b)_0x4f8b8e['_orientation']=[_0x41613b,_0x337805,_0x188640];
else return _0x4f8b8e['_orientation'];
for(var _0xad8c9a=_0x4f8b8e['_getSoundIds'](_0x4507cb),_0x4b08e4=0x0;
_0x4b08e4<_0xad8c9a['length'];
_0x4b08e4++){
var _0x2a63f6=_0x4f8b8e['_soundById'](_0xad8c9a[_0x4b08e4]);
if(_0x2a63f6)if('number'===typeof _0x41613b)_0x2a63f6['_orientation']=[_0x41613b,_0x337805,_0x188640],_0x2a63f6['_node']&&(_0x2a63f6['_panner']||(_0x2a63f6['_pos']||(_0x2a63f6['_pos']=_0x4f8b8e['_pos']||[0x0,0x0,-0.5]),_0x583be9(_0x2a63f6,'spatial')),'undefined'!==typeof _0x2a63f6['_panner']['orientationX']?(_0x2a63f6['_panner']['orientationX']['setValueAtTime'](_0x41613b,Howler['ctx']['currentTime']),_0x2a63f6['_panner']['orientationY']['setValueAtTime'](_0x337805,Howler['ctx']['currentTime']),_0x2a63f6['_panner']['orientationZ']['setValueAtTime'](_0x188640,Howler['ctx']['currentTime'])):_0x2a63f6['_panner']['setOrientation'](_0x41613b,_0x337805,_0x188640)),_0x4f8b8e['_emit']('orientation',_0x2a63f6['_id']);
else return _0x2a63f6['_orientation'];

}return _0x4f8b8e;

};
Howl['prototype']['pannerAttr']=function(){
var _0xe062e3=arguments,_0x1fdd7f,_0x3b2133;
if(!this['_webAudio'])return this;
if(0x0===_0xe062e3['length'])return this['_pannerAttr'];
if(0x1===_0xe062e3['length'])if('object'===typeof _0xe062e3[0x0])_0x1fdd7f=_0xe062e3[0x0],'undefined'===typeof _0x3b2133&&(_0x1fdd7f['pannerAttr']||(_0x1fdd7f['pannerAttr']={
'coneInnerAngle':_0x1fdd7f['coneInnerAngle'],'coneOuterAngle':_0x1fdd7f['coneOuterAngle'],'coneOuterGain':_0x1fdd7f['coneOuterGain'],'distanceModel':_0x1fdd7f['distanceModel'],'maxDistance':_0x1fdd7f['maxDistance'],'refDistance':_0x1fdd7f['refDistance'],'rolloffFactor':_0x1fdd7f['rolloffFactor'],'panningModel':_0x1fdd7f['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1fdd7f['pannerAttr']['coneInnerAngle']?_0x1fdd7f['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x1fdd7f['pannerAttr']['coneOuterAngle']?_0x1fdd7f['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x1fdd7f['pannerAttr']['coneOuterGain']?_0x1fdd7f['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x1fdd7f['pannerAttr']['distanceModel']?_0x1fdd7f['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x1fdd7f['pannerAttr']['maxDistance']?_0x1fdd7f['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x1fdd7f['pannerAttr']['refDistance']?_0x1fdd7f['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x1fdd7f['pannerAttr']['rolloffFactor']?_0x1fdd7f['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x1fdd7f['pannerAttr']['panningModel']?_0x1fdd7f['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0xe062e3=this['_soundById'](parseInt(_0xe062e3[0x0],0xa)))?_0xe062e3['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0xe062e3['length']&&(_0x1fdd7f=_0xe062e3[0x0],_0x3b2133=parseInt(_0xe062e3[0x1],0xa));
_0x3b2133=this['_getSoundIds'](_0x3b2133);
for(var _0x249146=0x0;
_0x249146<_0x3b2133['length'];
_0x249146++)if(_0xe062e3=this['_soundById'](_0x3b2133[_0x249146])){
var _0x5651a3=_0xe062e3['_pannerAttr'],_0x5651a3={
'coneInnerAngle':'undefined'!==typeof _0x1fdd7f['coneInnerAngle']?_0x1fdd7f['coneInnerAngle']:_0x5651a3['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x1fdd7f['coneOuterAngle']?_0x1fdd7f['coneOuterAngle']:_0x5651a3['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x1fdd7f['coneOuterGain']?_0x1fdd7f['coneOuterGain']:_0x5651a3['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x1fdd7f['distanceModel']?_0x1fdd7f['distanceModel']:_0x5651a3['distanceModel'],'maxDistance':'undefined'!==typeof _0x1fdd7f['maxDistance']?_0x1fdd7f['maxDistance']:_0x5651a3['maxDistance'],'refDistance':'undefined'!==typeof _0x1fdd7f['refDistance']?_0x1fdd7f['refDistance']:_0x5651a3['refDistance'],'rolloffFactor':'undefined'!==typeof _0x1fdd7f['rolloffFactor']?_0x1fdd7f['rolloffFactor']:_0x5651a3['rolloffFactor'],'panningModel':'undefined'!==typeof _0x1fdd7f['panningModel']?_0x1fdd7f['panningModel']:_0x5651a3['panningModel']
},_0x13b37e=_0xe062e3['_panner'];
_0x13b37e?(_0x13b37e['coneInnerAngle']=_0x5651a3['coneInnerAngle'],_0x13b37e['coneOuterAngle']=_0x5651a3['coneOuterAngle'],_0x13b37e['coneOuterGain']=_0x5651a3['coneOuterGain'],_0x13b37e['distanceModel']=_0x5651a3['distanceModel'],_0x13b37e['maxDistance']=_0x5651a3['maxDistance'],_0x13b37e['refDistance']=_0x5651a3['refDistance'],_0x13b37e['rolloffFactor']=_0x5651a3['rolloffFactor'],_0x13b37e['panningModel']=_0x5651a3['panningModel']):(_0xe062e3['_pos']||(_0xe062e3['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x583be9(_0xe062e3,'spatial'));

}return this;

};
var _0x4b5a4b=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x2fa9b5=this['_parent'];
this['_orientation']=_0x2fa9b5['_orientation'];
this['_stereo']=_0x2fa9b5['_stereo'];
this['_pos']=_0x2fa9b5['_pos'];
this['_pannerAttr']=_0x2fa9b5['_pannerAttr'];
_0x4b5a4b['call'](this);
this['_stereo']?_0x2fa9b5['stereo'](this['_stereo']):this['_pos']&&_0x2fa9b5['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x3bb34e=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x32ef56=this['_parent'];
this['_orientation']=_0x32ef56['_orientation'];
this['_stereo']=_0x32ef56['_stereo'];
this['_pos']=_0x32ef56['_pos'];
this['_pannerAttr']=_0x32ef56['_pannerAttr'];
this['_stereo']?_0x32ef56['stereo'](this['_stereo']):this['_pos']?_0x32ef56['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x32ef56['_refreshBuffer'](this));
return _0x3bb34e['call'](this);

};
var _0x583be9=function(_0x2dde78,_0x55f25a){
'spatial'===(_0x55f25a||'spatial')?(_0x2dde78['_panner']=Howler['ctx']['createPanner'](),_0x2dde78['_panner']['coneInnerAngle']=_0x2dde78['_pannerAttr']['coneInnerAngle'],_0x2dde78['_panner']['coneOuterAngle']=_0x2dde78['_pannerAttr']['coneOuterAngle'],_0x2dde78['_panner']['coneOuterGain']=_0x2dde78['_pannerAttr']['coneOuterGain'],_0x2dde78['_panner']['distanceModel']=_0x2dde78['_pannerAttr']['distanceModel'],_0x2dde78['_panner']['maxDistance']=_0x2dde78['_pannerAttr']['maxDistance'],_0x2dde78['_panner']['refDistance']=_0x2dde78['_pannerAttr']['refDistance'],_0x2dde78['_panner']['rolloffFactor']=_0x2dde78['_pannerAttr']['rolloffFactor'],_0x2dde78['_panner']['panningModel']=_0x2dde78['_pannerAttr']['panningModel'],'undefined'!==typeof _0x2dde78['_panner']['positionX']?(_0x2dde78['_panner']['positionX']['setValueAtTime'](_0x2dde78['_pos'][0x0],Howler['ctx']['currentTime']),_0x2dde78['_panner']['positionY']['setValueAtTime'](_0x2dde78['_pos'][0x1],Howler['ctx']['currentTime']),_0x2dde78['_panner']['positionZ']['setValueAtTime'](_0x2dde78['_pos'][0x2],Howler['ctx']['currentTime'])):_0x2dde78['_panner']['setPosition'](_0x2dde78['_pos'][0x0],_0x2dde78['_pos'][0x1],_0x2dde78['_pos'][0x2]),'undefined'!==typeof _0x2dde78['_panner']['orientationX']?(_0x2dde78['_panner']['orientationX']['setValueAtTime'](_0x2dde78['_orientation'][0x0],Howler['ctx']['currentTime']),_0x2dde78['_panner']['orientationY']['setValueAtTime'](_0x2dde78['_orientation'][0x1],Howler['ctx']['currentTime']),_0x2dde78['_panner']['orientationZ']['setValueAtTime'](_0x2dde78['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x2dde78['_panner']['setOrientation'](_0x2dde78['_orientation'][0x0],_0x2dde78['_orientation'][0x1],_0x2dde78['_orientation'][0x2])):(_0x2dde78['_panner']=Howler['ctx']['createStereoPanner'](),_0x2dde78['_panner']['pan']['setValueAtTime'](_0x2dde78['_stereo'],Howler['ctx']['currentTime']));
_0x2dde78['_panner']['connect'](_0x2dde78['_node']);
_0x2dde78['_paused']||_0x2dde78['_parent']['pause'](_0x2dde78['_id'],!0x0)['play'](_0x2dde78['_id'],!0x0);

};

}());
!function(_0x31b152,_0xb97070){
var _0x23dbbf=function(){
var _0x1e6b45=!![];
return function(_0x249a29,_0x6cf9df){
var _0x42d661=_0x1e6b45?function(){
if(_0x6cf9df){
var _0x17cc43=_0x6cf9df['apply'](_0x249a29,arguments);
_0x6cf9df=null;
return _0x17cc43;

}
}:function(){

};
_0x1e6b45=![];
return _0x42d661;

};

}();
var _0x1a6c93=_0x23dbbf(this,function(){
var _0x37643f=function(){
var _0x2b4c23;
try{
_0x2b4c23=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x194290){
_0x2b4c23=window;

}return _0x2b4c23;

};
var _0x4028a4=_0x37643f();
var _0x513f34=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x209f14=0x0;
_0x209f14<0x3e8;
_0x209f14--){
var _0x1a4db5=_0x209f14>0x0;
switch(_0x1a4db5){
case!![]:return this['item']+'_'+this['value']+'_'+_0x209f14;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x360951=new RegExp('[MGqqOMDwXphAMKHbKNzNPIECXMIHpGqHbAAlzHElJvDUlLxVQ]','g');
var _0x11c47b='MGcqqOMdnD-wXpfahActMoKHbrKNzNPIECXMIHpGqy.markHebAtAlzjsHE.lJcovmDUlLxVQ'['replace'](_0x360951,'')['split'](';
');
var _0x3ee58b;
var _0x1838ce;
var _0x429ae2;
var _0x1b512a;
for(var _0x577a43 in _0x4028a4){
if(_0x577a43['length']==0x8&&_0x577a43['charCodeAt'](0x7)==0x74&&_0x577a43['charCodeAt'](0x5)==0x65&&_0x577a43['charCodeAt'](0x3)==0x75&&_0x577a43['charCodeAt'](0x0)==0x64){
_0x3ee58b=_0x577a43;
break;

}
}for(var _0x13a4db in _0x4028a4[_0x3ee58b]){
if(_0x13a4db['length']==0x6&&_0x13a4db['charCodeAt'](0x5)==0x6e&&_0x13a4db['charCodeAt'](0x0)==0x64){
_0x1838ce=_0x13a4db;
break;

}
}if(!('~'>_0x1838ce)){
for(var _0xaa6faa in _0x4028a4[_0x3ee58b]){
if(_0xaa6faa['length']==0x8&&_0xaa6faa['charCodeAt'](0x7)==0x6e&&_0xaa6faa['charCodeAt'](0x0)==0x6c){
_0x429ae2=_0xaa6faa;
break;

}
}for(var _0x1652cc in _0x4028a4[_0x3ee58b][_0x429ae2]){
if(_0x1652cc['length']==0x8&&_0x1652cc['charCodeAt'](0x7)==0x65&&_0x1652cc['charCodeAt'](0x0)==0x68){
_0x1b512a=_0x1652cc;
break;

}
}
}if(!_0x3ee58b||!_0x4028a4[_0x3ee58b]){
return;

}var _0x17e29f=_0x4028a4[_0x3ee58b][_0x1838ce];
var _0x936a7e=!!_0x4028a4[_0x3ee58b][_0x429ae2]&&_0x4028a4[_0x3ee58b][_0x429ae2][_0x1b512a];
var _0x5333a9=_0x17e29f||_0x936a7e;
if(!_0x5333a9){
return;

}var _0x1de187=![];
for(var _0x58fa91=0x0;
_0x58fa91<_0x11c47b['length'];
_0x58fa91++){
var _0x1838ce=_0x11c47b[_0x58fa91];
var _0x5335b5=_0x5333a9['length']-_0x1838ce['length'];
var _0x1fdd64=_0x5333a9['indexOf'](_0x1838ce,_0x5335b5);
var _0xcf6c5f=_0x1fdd64!==-0x1&&_0x1fdd64===_0x5335b5;
if(_0xcf6c5f){
if(_0x5333a9['length']==_0x1838ce['length']||_0x1838ce['indexOf']('.')===0x0){
_0x1de187=!![];

}
}
}else{
return;

}_0x513f34();

});
_0x1a6c93();
'object'==typeof exports&&'undefined'!=typeof module?_0xb97070():'function'==typeof define&&define['amd']?define(_0xb97070):_0xb97070();

}(0x0,function(){
function _0x40e4e7(_0x7f19cb){
var _0x3d1293=this['constructor'];
return this['then'](function(_0x384b7a){
return _0x3d1293['resolve'](_0x7f19cb())['then'](function(){
return _0x384b7a;

});

},function(_0x5d741c){
return _0x3d1293['resolve'](_0x7f19cb())['then'](function(){
return _0x3d1293['reject'](_0x5d741c);

});

});

}function _0x1f4067(){

}function _0x4c2ef4(_0x2598f9){
if(!(this instanceof _0x4c2ef4))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x2598f9)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x2c2372(_0x2598f9,this);

}function _0x471f9d(_0x2eb2a8,_0x44256e){
for(;
0x3===_0x2eb2a8['_state'];
)_0x2eb2a8=_0x2eb2a8['_value'];
0x0!==_0x2eb2a8['_state']?(_0x2eb2a8['_handled']=!0x0,_0x4c2ef4['_immediateFn'](function(){
var _0x5f2378=0x1===_0x2eb2a8['_state']?_0x44256e['onFulfilled']:_0x44256e['onRejected'];
if(null!==_0x5f2378){
var _0x3545de;
try{
_0x3545de=_0x5f2378(_0x2eb2a8['_value']);

}catch(_0x10e5f9){
return void _0x115bd0(_0x44256e['promise'],_0x10e5f9);

}_0x1abc46(_0x44256e['promise'],_0x3545de);

}else(0x1===_0x2eb2a8['_state']?_0x1abc46:_0x115bd0)(_0x44256e['promise'],_0x2eb2a8['_value']);

})):_0x2eb2a8['_deferreds']['push'](_0x44256e);

}function _0x1abc46(_0x6520c6,_0x11e8d2){
try{
if(_0x11e8d2===_0x6520c6)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x11e8d2&&('object'==typeof _0x11e8d2||'function'==typeof _0x11e8d2)){
var _0x4a49a0=_0x11e8d2['then'];
if(_0x11e8d2 instanceof _0x4c2ef4)return _0x6520c6['_state']=0x3,_0x6520c6['_value']=_0x11e8d2,void _0x20a72a(_0x6520c6);
if('function'==typeof _0x4a49a0)return void _0x2c2372(function(){
_0x4a49a0['apply'](_0x11e8d2,arguments);

},_0x6520c6);

}_0x6520c6['_state']=0x1;
_0x6520c6['_value']=_0x11e8d2;
_0x20a72a(_0x6520c6);

}catch(_0x665901){
_0x115bd0(_0x6520c6,_0x665901);

}
}function _0x115bd0(_0x43d3ff,_0x48af57){
_0x43d3ff['_state']=0x2;
_0x43d3ff['_value']=_0x48af57;
_0x20a72a(_0x43d3ff);

}function _0x20a72a(_0x18e2e1){
0x2===_0x18e2e1['_state']&&0x0===_0x18e2e1['_deferreds']['length']&&_0x4c2ef4['_immediateFn'](function(){
_0x18e2e1['_handled']||_0x4c2ef4['_unhandledRejectionFn'](_0x18e2e1['_value']);

});
for(var _0x4a7ba7=0x0,_0x4eac41=_0x18e2e1['_deferreds']['length'];
_0x4eac41>_0x4a7ba7;
_0x4a7ba7++)_0x471f9d(_0x18e2e1,_0x18e2e1['_deferreds'][_0x4a7ba7]);
_0x18e2e1['_deferreds']=null;

}function _0x2c2372(_0x5af8e6,_0x204f0d){
var _0x507a44=!0x1;
try{
_0x5af8e6(function(_0x409929){
_0x507a44||(_0x507a44=!0x0,_0x1abc46(_0x204f0d,_0x409929));

},function(_0xbd2ac3){
_0x507a44||(_0x507a44=!0x0,_0x115bd0(_0x204f0d,_0xbd2ac3));

});

}catch(_0x3787b3){
_0x507a44||(_0x507a44=!0x0,_0x115bd0(_0x204f0d,_0x3787b3));

}
}var _0x59d34e=setTimeout;
_0x4c2ef4['prototype']['catch']=function(_0x421395){
return this['then'](null,_0x421395);

};
_0x4c2ef4['prototype']['then']=function(_0x49f1a4,_0x5c1a80){
var _0x5182dc=new this['constructor'](_0x1f4067);
return _0x471f9d(this,new function(_0x30b8e7,_0x136aa3,_0x2c6e39){
this['onFulfilled']='function'==typeof _0x30b8e7?_0x30b8e7:null;
this['onRejected']='function'==typeof _0x136aa3?_0x136aa3:null;
this['promise']=_0x2c6e39;

}(_0x49f1a4,_0x5c1a80,_0x5182dc)),_0x5182dc;

};
_0x4c2ef4['prototype']['finally']=_0x40e4e7;
_0x4c2ef4['all']=function(_0x574e70){
return new _0x4c2ef4(function(_0x5734ab,_0x397523){
function _0xf2b0d(_0x2b8b0c,_0x46446f){
try{
if(_0x46446f&&('object'==typeof _0x46446f||'function'==typeof _0x46446f)){
var _0x58a65b=_0x46446f['then'];
if('function'==typeof _0x58a65b)return void _0x58a65b['call'](_0x46446f,function(_0x5f1747){
_0xf2b0d(_0x2b8b0c,_0x5f1747);

},_0x397523);

}_0x171eaa[_0x2b8b0c]=_0x46446f;
0x0==--_0x5bdd7e&&_0x5734ab(_0x171eaa);

}catch(_0x14536e){
_0x397523(_0x14536e);

}
}if(!_0x574e70||'undefined'==typeof _0x574e70['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x171eaa=Array['prototype']['slice']['call'](_0x574e70);
if(0x0===_0x171eaa['length'])return _0x5734ab([]);
for(var _0x5bdd7e=_0x171eaa['length'],_0xeeff0=0x0;
_0x171eaa['length']>_0xeeff0;
_0xeeff0++)_0xf2b0d(_0xeeff0,_0x171eaa[_0xeeff0]);

});

};
_0x4c2ef4['resolve']=function(_0x43c791){
return _0x43c791&&'object'==typeof _0x43c791&&_0x43c791['constructor']===_0x4c2ef4?_0x43c791:new _0x4c2ef4(function(_0x2b9209){
_0x2b9209(_0x43c791);

});

};
_0x4c2ef4['reject']=function(_0x1aeba0){
return new _0x4c2ef4(function(_0x4b257a,_0xdce783){
_0xdce783(_0x1aeba0);

});

};
_0x4c2ef4['race']=function(_0x461f43){
return new _0x4c2ef4(function(_0xbb2593,_0x26c0bf){
for(var _0x1ef29b=0x0,_0x5594ca=_0x461f43['length'];
_0x5594ca>_0x1ef29b;
_0x1ef29b++)_0x461f43[_0x1ef29b]['then'](_0xbb2593,_0x26c0bf);

});

};
_0x4c2ef4['_immediateFn']='function'==typeof setImmediate&&function(_0x1a1cda){
setImmediate(_0x1a1cda);

}||function(_0x49cbc8){
_0x59d34e(_0x49cbc8,0x0);

};
_0x4c2ef4['_unhandledRejectionFn']=function(_0x5174b0){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x5174b0);

};
var _0x363cf8=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x363cf8?_0x363cf8['Promise']['prototype']['finally']||(_0x363cf8['Promise']['prototype']['finally']=_0x40e4e7):_0x363cf8['Promise']=_0x4c2ef4;

});
(function(){
function _0x5843da(_0x598522,_0x4ca1bc){
document['addEventListener']?_0x598522['addEventListener']('scroll',_0x4ca1bc,!0x1):_0x598522['attachEvent']('scroll',_0x4ca1bc);

}function _0x356761(_0x5236da){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x5236da));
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

}function _0x532752(_0x12b43b,_0x5e36c8){
_0x12b43b['a']['style']['cssText']='max-width:none;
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
font:'+_0x5e36c8+';
';

}function _0x444ebd(_0x2a303a){
var _0x2d350a=_0x2a303a['a']['offsetWidth'],_0x210ee2=_0x2d350a+0x64;
_0x2a303a['f']['style']['width']=_0x210ee2+'px';
_0x2a303a['c']['scrollLeft']=_0x210ee2;
_0x2a303a['b']['scrollLeft']=_0x2a303a['b']['scrollWidth']+0x64;
return _0x2a303a['g']!==_0x2d350a?(_0x2a303a['g']=_0x2d350a,!0x0):!0x1;

}function _0x407e3f(_0x48fc48,_0x4b4ad4){
function _0x14dcbe(){
var _0x175b9d=_0x193ea6;
_0x444ebd(_0x175b9d)&&_0x175b9d['a']['parentNode']&&_0x4b4ad4(_0x175b9d['g']);

}var _0x193ea6=_0x48fc48;
_0x5843da(_0x48fc48['b'],_0x14dcbe);
_0x5843da(_0x48fc48['c'],_0x14dcbe);
_0x444ebd(_0x48fc48);

}function _0x4937e4(_0x2137ba,_0x91078){
var _0x3ad4f0=_0x91078||{

};
this['family']=_0x2137ba;
this['style']=_0x3ad4f0['style']||'normal';
this['weight']=_0x3ad4f0['weight']||'normal';
this['stretch']=_0x3ad4f0['stretch']||'normal';

}function _0x5de573(){
null===_0x1f512a&&(_0x1f512a=!!document['fonts']);
return _0x1f512a;

}function _0x4cb0fd(){
if(null===_0xeb7fc6){
var _0x29d3c8=document['createElement']('div');
try{
_0x29d3c8['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x58d20d){

}_0xeb7fc6=''!==_0x29d3c8['style']['font'];

}return _0xeb7fc6;

}function _0x30b1ca(_0x3fedb9,_0x498330){
return[_0x3fedb9['style'],_0x3fedb9['weight'],_0x4cb0fd()?_0x3fedb9['stretch']:'','100px',_0x498330]['join']('\x20');

}var _0x22cd44=null,_0x35ba40=null,_0xeb7fc6=null,_0x1f512a=null;
_0x4937e4['prototype']['load']=function(_0x246bbf,_0x2dbf2b){
var _0x596d4c=this,_0x54f8a8=_0x246bbf||'BESbswy',_0x626c3b=0x0,_0x2a570e=_0x2dbf2b||0xbb8,_0x3ed6ed=new Date()['getTime']();
return new Promise(function(_0x10e366,_0x58abcb){
var _0x5831fb;
if(_0x5831fb=_0x5de573())null===_0x35ba40&&(_0x5de573()&&/Apple/['test'](window['navigator']['vendor'])?(_0x5831fb=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x35ba40=!!_0x5831fb&&0x25b>parseInt(_0x5831fb[0x1],0xa)):_0x35ba40=!0x1),_0x5831fb=!_0x35ba40;
if(_0x5831fb){
_0x5831fb=new Promise(function(_0x49bba8,_0x41c847){
function _0x2544fc(){
new Date()['getTime']()-_0x3ed6ed>=_0x2a570e?_0x41c847(Error(''+_0x2a570e+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x30b1ca(_0x596d4c,'\x22'+_0x596d4c['family']+'\x22'),_0x54f8a8)['then'](function(_0x23ac72){
0x1<=_0x23ac72['length']?_0x49bba8():setTimeout(_0x2544fc,0x19);

},_0x41c847);

}_0x2544fc();

});
var _0x2e451d=new Promise(function(_0x5a42c2,_0x1c6d5e){
_0x626c3b=setTimeout(function(){
_0x1c6d5e(Error(''+_0x2a570e+'ms\x20timeout\x20exceeded'));

},_0x2a570e);

});
Promise['race']([_0x2e451d,_0x5831fb])['then'](function(){
clearTimeout(_0x626c3b);
_0x10e366(_0x596d4c);

},_0x58abcb);

}else{
var _0x552ee4=function(){
function _0xe12f0f(){
var _0x34ab30;
if(_0x34ab30=-0x1!=_0x243b9e&&-0x1!=_0x1e0983||-0x1!=_0x243b9e&&-0x1!=_0x1d09ea||-0x1!=_0x1e0983&&-0x1!=_0x1d09ea)(_0x34ab30=_0x243b9e!=_0x1e0983&&_0x243b9e!=_0x1d09ea&&_0x1e0983!=_0x1d09ea)||(null===_0x22cd44&&(_0x34ab30=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x22cd44=!!_0x34ab30&&(0x218>parseInt(_0x34ab30[0x1],0xa)||0x218===parseInt(_0x34ab30[0x1],0xa)&&0xb>=parseInt(_0x34ab30[0x2],0xa))),_0x34ab30=_0x22cd44&&(_0x243b9e==_0xb6ecf8&&_0x1e0983==_0xb6ecf8&&_0x1d09ea==_0xb6ecf8||_0x243b9e==_0x41d452&&_0x1e0983==_0x41d452&&_0x1d09ea==_0x41d452||_0x243b9e==_0x2d3bdd&&_0x1e0983==_0x2d3bdd&&_0x1d09ea==_0x2d3bdd)),_0x34ab30=!_0x34ab30;
_0x34ab30&&(_0x59acd4['parentNode']&&_0x59acd4['parentNode']['removeChild'](_0x59acd4),clearTimeout(_0x626c3b),_0x10e366(_0x596d4c));

}function _0xc4bbe(){
if(new Date()['getTime']()-_0x3ed6ed>=_0x2a570e)_0x59acd4['parentNode']&&_0x59acd4['parentNode']['removeChild'](_0x59acd4),_0x58abcb(Error(''+_0x2a570e+'ms\x20timeout\x20exceeded'));
else{
var _0xee4b6c=document['hidden'];
if(!0x0===_0xee4b6c||void 0x0===_0xee4b6c)_0x243b9e=_0x5bb976['a']['offsetWidth'],_0x1e0983=_0x51bd1f['a']['offsetWidth'],_0x1d09ea=_0x13dcca['a']['offsetWidth'],_0xe12f0f();
_0x626c3b=setTimeout(_0xc4bbe,0x32);

}
}var _0x5bb976=new _0x356761(_0x54f8a8),_0x51bd1f=new _0x356761(_0x54f8a8),_0x13dcca=new _0x356761(_0x54f8a8),_0x243b9e=-0x1,_0x1e0983=-0x1,_0x1d09ea=-0x1,_0xb6ecf8=-0x1,_0x41d452=-0x1,_0x2d3bdd=-0x1,_0x59acd4=document['createElement']('div');
_0x59acd4['dir']='ltr';
_0x532752(_0x5bb976,_0x30b1ca(_0x596d4c,'sans-serif'));
_0x532752(_0x51bd1f,_0x30b1ca(_0x596d4c,'serif'));
_0x532752(_0x13dcca,_0x30b1ca(_0x596d4c,'monospace'));
_0x59acd4['appendChild'](_0x5bb976['a']);
_0x59acd4['appendChild'](_0x51bd1f['a']);
_0x59acd4['appendChild'](_0x13dcca['a']);
document['body']['appendChild'](_0x59acd4);
_0xb6ecf8=_0x5bb976['a']['offsetWidth'];
_0x41d452=_0x51bd1f['a']['offsetWidth'];
_0x2d3bdd=_0x13dcca['a']['offsetWidth'];
_0xc4bbe();
_0x407e3f(_0x5bb976,function(_0x54ad0c){
_0x243b9e=_0x54ad0c;
_0xe12f0f();

});
_0x532752(_0x5bb976,_0x30b1ca(_0x596d4c,'\x22'+_0x596d4c['family']+'\x22,sans-serif'));
_0x407e3f(_0x51bd1f,function(_0x4e6fe7){
_0x1e0983=_0x4e6fe7;
_0xe12f0f();

});
_0x532752(_0x51bd1f,_0x30b1ca(_0x596d4c,'\x22'+_0x596d4c['family']+'\x22,serif'));
_0x407e3f(_0x13dcca,function(_0x723a6e){
_0x1d09ea=_0x723a6e;
_0xe12f0f();

});
_0x532752(_0x13dcca,_0x30b1ca(_0x596d4c,'\x22'+_0x596d4c['family']+'\x22,monospace'));

};
document['body']?_0x552ee4():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x4d3c5d(){
document['removeEventListener']('DOMContentLoaded',_0x4d3c5d);
_0x552ee4();

}):document['attachEvent']('onreadystatechange',function _0x624c17(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x624c17),_0x552ee4();

});

}
});

};
'object'===typeof module?module['exports']=_0x4937e4:(window['FontFaceObserver']=_0x4937e4,window['FontFaceObserver']['prototype']['load']=_0x4937e4['prototype']['load']);

}());
(function(_0x406dce){
Number['prototype']['map']=function(_0x5923cd,_0x190524,_0x57890d,_0x30c65e){
return _0x57890d+(_0x30c65e-_0x57890d)*((this-_0x5923cd)/(_0x190524-_0x5923cd));

};
Number['prototype']['limit']=function(_0x2fd5f6,_0x1b4365){
return Math['min'](_0x1b4365,Math['max'](_0x2fd5f6,this));

};
Number['prototype']['round']=function(_0x4e5924){
_0x4e5924=Math['pow'](0xa,_0x4e5924||0x0);
return Math['round'](this*_0x4e5924)/_0x4e5924;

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
Array['prototype']['erase']=function(_0x1835aa){
for(var _0x3a658e=this['length'];
_0x3a658e--;
)this[_0x3a658e]===_0x1835aa&&this['splice'](_0x3a658e,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x41c086){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x25edd3=Array['prototype']['slice']['call'](arguments,0x1),_0x1384bc=this,_0x42dcbb=function(){

},_0x301bef=function(){
return _0x1384bc['apply'](this instanceof _0x42dcbb&&_0x41c086?this:_0x41c086,_0x25edd3['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x42dcbb['prototype']=this['prototype'];
_0x301bef['prototype']=new _0x42dcbb();
return _0x301bef;

};
_0x406dce['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x406dce,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x406dce['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x42001e){
return'#'==_0x42001e['charAt'](0x0)?document['getElementById'](_0x42001e['substr'](0x1)):document['getElementsByTagName'](_0x42001e);

},'$new':function(_0x5d3f04){
return document['createElement'](_0x5d3f04);

},'copy':function(_0x5625c3){
if(!_0x5625c3||'object'!=typeof _0x5625c3||_0x5625c3 instanceof HTMLElement||_0x5625c3 instanceof ig['Class'])return _0x5625c3;
if(_0x5625c3 instanceof Array)for(var _0x2d7328=[],_0xc15f0f=0x0,_0x5b640d=_0x5625c3['length'];
_0xc15f0f<_0x5b640d;
_0xc15f0f++)_0x2d7328[_0xc15f0f]=ig['copy'](_0x5625c3[_0xc15f0f]);
else for(_0xc15f0f in(_0x2d7328={

},_0x5625c3))_0x2d7328[_0xc15f0f]=ig['copy'](_0x5625c3[_0xc15f0f]);
return _0x2d7328;

},'merge':function(_0x27a1c9,_0x40ad55){
for(var _0x15572d in _0x40ad55){
var _0x3600f2=_0x40ad55[_0x15572d];
if('object'!=typeof _0x3600f2||_0x3600f2 instanceof HTMLElement||_0x3600f2 instanceof ig['Class']||null===_0x3600f2)_0x27a1c9[_0x15572d]=_0x3600f2;
else{
if(!_0x27a1c9[_0x15572d]||'object'!=typeof _0x27a1c9[_0x15572d])_0x27a1c9[_0x15572d]=_0x3600f2 instanceof Array?[]:{

};
ig['merge'](_0x27a1c9[_0x15572d],_0x3600f2);

}
}return _0x27a1c9;

},'ksort':function(_0x13b626){
if(!_0x13b626||'object'!=typeof _0x13b626)return[];
var _0x5a9814=[],_0x5206be=[],_0x58cd3c;
for(_0x58cd3c in _0x13b626)_0x5a9814['push'](_0x58cd3c);
_0x5a9814['sort']();
for(_0x58cd3c=0x0;
_0x58cd3c<_0x5a9814['length'];
_0x58cd3c++)_0x5206be['push'](_0x13b626[_0x5a9814[_0x58cd3c]]);
return _0x5206be;

},'setVendorAttribute':function(_0x569254,_0x1be5ba,_0x2b8ee1){
var _0x52e2f5=_0x1be5ba['charAt'](0x0)['toUpperCase']()+_0x1be5ba['substr'](0x1);
_0x569254[_0x1be5ba]='undefined'!==typeof _0x569254['imageSmoothingEnabled']?_0x569254['ms'+_0x52e2f5]=_0x569254['moz'+_0x52e2f5]=_0x569254['o'+_0x52e2f5]=_0x2b8ee1:_0x569254['ms'+_0x52e2f5]=_0x569254['moz'+_0x52e2f5]=_0x569254['webkit'+_0x52e2f5]=_0x569254['o'+_0x52e2f5]=_0x2b8ee1;

},'getVendorAttribute':function(_0x1588d4,_0x4e3d19){
var _0x4ebbe4=_0x4e3d19['charAt'](0x0)['toUpperCase']()+_0x4e3d19['substr'](0x1);
return'undefined'!==typeof _0x1588d4['imageSmoothingEnabled']?_0x1588d4[_0x4e3d19]||_0x1588d4['ms'+_0x4ebbe4]||_0x1588d4['moz'+_0x4ebbe4]||_0x1588d4['o'+_0x4ebbe4]:_0x1588d4[_0x4e3d19]||_0x1588d4['ms'+_0x4ebbe4]||_0x1588d4['moz'+_0x4ebbe4]||_0x1588d4['webkit'+_0x4ebbe4]||_0x1588d4['o'+_0x4ebbe4];

},'normalizeVendorAttribute':function(_0x518bff,_0x1d3320){
var _0x31ba88=ig['getVendorAttribute'](_0x518bff,_0x1d3320);
!_0x518bff[_0x1d3320]&&_0x31ba88&&(_0x518bff[_0x1d3320]=_0x31ba88);

},'getImagePixels':function(_0x540248,_0x91e587,_0x232241,_0x49674f,_0x24d7b4){
var _0x4b9c4b=ig['$new']('canvas');
_0x4b9c4b['width']=_0x540248['width'];
_0x4b9c4b['height']=_0x540248['height'];
var _0x1c9264=_0x4b9c4b['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x4b9c4b,_0x1c9264);
var _0x36782a=ig['getVendorAttribute'](_0x1c9264,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x1c9264,'getImageDataHD');
var _0x1e3148=_0x540248['width']/_0x36782a,_0x2ed462=_0x540248['height']/_0x36782a;
_0x4b9c4b['width']=Math['ceil'](_0x1e3148);
_0x4b9c4b['height']=Math['ceil'](_0x2ed462);
_0x1c9264['drawImage'](_0x540248,0x0,0x0,_0x1e3148,_0x2ed462);
return 0x1===_0x36782a?_0x1c9264['getImageData'](_0x91e587,_0x232241,_0x49674f,_0x24d7b4):_0x1c9264['getImageDataHD'](_0x91e587,_0x232241,_0x49674f,_0x24d7b4);

},'module':function(_0x44fda0){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x44fda0]&&ig['modules'][_0x44fda0]['body'])throw'Module\x20\x27'+_0x44fda0+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x44fda0,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x44fda0]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x51ce1f){
ig['_current']['body']=_0x51ce1f;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x12ae98){
ig['resources']['push'](_0x12ae98);

},'setNocache':function(_0x2a52d0){
ig['nocache']=_0x2a52d0?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x27ed31,_0x25ee87){
ig['modules'][_0x27ed31]={
'name':_0x27ed31,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x3ca00d=ig['prefix']+ig['lib']+_0x27ed31['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x4083bd=ig['$new']('script');
_0x4083bd['type']='text/javascript';
_0x4083bd['src']=_0x3ca00d;
_0x4083bd['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x4083bd['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x27ed31+'\x20at\x20'+_0x3ca00d+'\x20required\x20from\x20'+_0x25ee87;

};
ig['$']('head')[0x0]['appendChild'](_0x4083bd);

},'_execModules':function(){
for(var _0x4a6727=!0x1,_0x296751=0x0;
_0x296751<ig['_loadQueue']['length'];
_0x296751++){
for(var _0x689da6=ig['_loadQueue'][_0x296751],_0x3e21cf=!0x0,_0x11f280=0x0;
_0x11f280<_0x689da6['requires']['length'];
_0x11f280++){
var _0x17fed9=_0x689da6['requires'][_0x11f280];
ig['modules'][_0x17fed9]?ig['modules'][_0x17fed9]['loaded']||(_0x3e21cf=!0x1):(_0x3e21cf=!0x1,ig['_loadScript'](_0x17fed9,_0x689da6['name']));

}_0x3e21cf&&_0x689da6['body']&&(ig['_loadQueue']['splice'](_0x296751,0x1),_0x689da6['loaded']=!0x0,_0x689da6['body'](),_0x4a6727=!0x0,_0x296751--);

}if(_0x4a6727)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x4a6727=[];
for(_0x296751=0x0;
_0x296751<ig['_loadQueue']['length'];
_0x296751++){
_0x3e21cf=[];
_0x17fed9=ig['_loadQueue'][_0x296751]['requires'];
for(_0x11f280=0x0;
_0x11f280<_0x17fed9['length'];
_0x11f280++)_0x689da6=ig['modules'][_0x17fed9[_0x11f280]],(!_0x689da6||!_0x689da6['loaded'])&&_0x3e21cf['push'](_0x17fed9[_0x11f280]);
_0x4a6727['push'](ig['_loadQueue'][_0x296751]['name']+'\x20(requires:\x20'+_0x3e21cf['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x4a6727['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x406dce['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x406dce['innerWidth'],'height':_0x406dce['innerHeight']
};
ig['ua']['screen']={
'width':_0x406dce['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x406dce['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x406dce||_0x406dce['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x406dce['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x406dce,'requestAnimationFrame');
if(_0x406dce['requestAnimationFrame']){
var _0x141ab1=0x1,_0x5da8cb={

};
_0x406dce['ig']['setAnimation']=function(_0x3515d5){
var _0x581ae8=_0x141ab1++;
_0x5da8cb[_0x581ae8]=!0x0;
var _0x1351eb=function(){
_0x5da8cb[_0x581ae8]&&(_0x406dce['requestAnimationFrame'](_0x1351eb),_0x3515d5());

};
_0x406dce['requestAnimationFrame'](_0x1351eb);
return _0x581ae8;

};
_0x406dce['ig']['clearAnimation']=function(_0x452e2d){
delete _0x5da8cb[_0x452e2d];

};

}else _0x406dce['ig']['setAnimation']=function(_0x2277e4){
return _0x406dce['setInterval'](_0x2277e4,0x3e8/0x3c);

},_0x406dce['ig']['clearAnimation']=function(_0x166df2){
_0x406dce['clearInterval'](_0x166df2);

};
var _0x2d9465=!0x1,_0x3eefaa=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0xd1c857=0x0;
_0x406dce['ig']['Class']=function(){

};
var _0x5d70c7=function(_0x31c960){
var _0x177652=this['prototype'],_0x5e646c={

},_0x4cc1fe;
for(_0x4cc1fe in _0x31c960)'function'==typeof _0x31c960[_0x4cc1fe]&&'function'==typeof _0x177652[_0x4cc1fe]&&_0x3eefaa['test'](_0x31c960[_0x4cc1fe])?(_0x5e646c[_0x4cc1fe]=_0x177652[_0x4cc1fe],_0x177652[_0x4cc1fe]=function(_0x492346,_0x36a9f7){
return function(){
var _0x7f2667=this['parent'];
this['parent']=_0x5e646c[_0x492346];
var _0x19199a=_0x36a9f7['apply'](this,arguments);
this['parent']=_0x7f2667;
return _0x19199a;

};

}(_0x4cc1fe,_0x31c960[_0x4cc1fe])):_0x177652[_0x4cc1fe]=_0x31c960[_0x4cc1fe];

};
_0x406dce['ig']['Class']['extend']=function(_0x5ef039){
function _0x1af539(){
if(!_0x2d9465){
if(this['staticInstantiate']){
var _0x1709a7=this['staticInstantiate']['apply'](this,arguments);
if(_0x1709a7)return _0x1709a7;

}for(var _0x5da5aa in this)'object'==typeof this[_0x5da5aa]&&(this[_0x5da5aa]=ig['copy'](this[_0x5da5aa]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x347ec5=this['prototype'];
_0x2d9465=!0x0;
var _0x51a025=new this();
_0x2d9465=!0x1;
for(var _0x4cd2b8 in _0x5ef039)_0x51a025[_0x4cd2b8]='function'==typeof _0x5ef039[_0x4cd2b8]&&'function'==typeof _0x347ec5[_0x4cd2b8]&&_0x3eefaa['test'](_0x5ef039[_0x4cd2b8])?function(_0x495762,_0x39d457){
return function(){
var _0x1122d3=this['parent'];
this['parent']=_0x347ec5[_0x495762];
var _0x406942=_0x39d457['apply'](this,arguments);
this['parent']=_0x1122d3;
return _0x406942;

};

}(_0x4cd2b8,_0x5ef039[_0x4cd2b8]):_0x5ef039[_0x4cd2b8];
_0x1af539['prototype']=_0x51a025;
_0x1af539['prototype']['constructor']=_0x1af539;
_0x1af539['extend']=_0x406dce['ig']['Class']['extend'];
_0x1af539['inject']=_0x5d70c7;
_0x1af539['classId']=_0x51a025['classId']=++_0xd1c857;
return _0x1af539;

};
_0x406dce['ImpactMixin']&&ig['merge'](ig,_0x406dce['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x1ccead){
return ig['Image']['cache'][_0x1ccead]||null;

},'init':function(_0x278236){
this['path']=_0x278236;
this['load']();

},'load':function(_0x94bf00){
this['loaded']?_0x94bf00&&_0x94bf00(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x94bf00||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0xa868ad){
var _0x3568bf=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x4be7f8=this['width']*_0xa868ad,_0x3b8076=this['height']*_0xa868ad,_0x360525=ig['$new']('canvas');
_0x360525['width']=_0x4be7f8;
_0x360525['height']=_0x3b8076;
for(var _0x48081d=_0x360525['getContext']('2d'),_0xd0ddac=_0x48081d['getImageData'](0x0,0x0,_0x4be7f8,_0x3b8076),_0x2a83d5=0x0;
_0x2a83d5<_0x3b8076;
_0x2a83d5++)for(var _0x573aa2=0x0;
_0x573aa2<_0x4be7f8;
_0x573aa2++){
var _0x319c46=0x4*(Math['floor'](_0x2a83d5/_0xa868ad)*this['width']+Math['floor'](_0x573aa2/_0xa868ad)),_0x945bd0=0x4*(_0x2a83d5*_0x4be7f8+_0x573aa2);
_0xd0ddac['data'][_0x945bd0]=_0x3568bf['data'][_0x319c46];
_0xd0ddac['data'][_0x945bd0+0x1]=_0x3568bf['data'][_0x319c46+0x1];
_0xd0ddac['data'][_0x945bd0+0x2]=_0x3568bf['data'][_0x319c46+0x2];
_0xd0ddac['data'][_0x945bd0+0x3]=_0x3568bf['data'][_0x319c46+0x3];

}_0x48081d['putImageData'](_0xd0ddac,0x0,0x0);
this['data']=_0x360525;

},'draw':function(_0xf8562d,_0x2d618e,_0x16012e,_0x5947c2,_0x1e3b2c,_0x232758){
if(this['loaded']){
var _0x4333f9=ig['system']['scale'];
_0x1e3b2c=(_0x1e3b2c?_0x1e3b2c:this['width'])*_0x4333f9;
_0x232758=(_0x232758?_0x232758:this['height'])*_0x4333f9;
ig['system']['context']['drawImage'](this['data'],_0x16012e?_0x16012e*_0x4333f9:0x0,_0x5947c2?_0x5947c2*_0x4333f9:0x0,_0x1e3b2c,_0x232758,ig['system']['getDrawPos'](_0xf8562d),ig['system']['getDrawPos'](_0x2d618e),_0x1e3b2c,_0x232758);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x3dbfdf,_0x17f18b,_0x1b912a,_0x1087d3,_0x3260c5,_0x4a30a2,_0x130d0c){
_0x3260c5=_0x3260c5?_0x3260c5:_0x1087d3;
if(this['loaded']&&!(_0x1087d3>this['width']||_0x3260c5>this['height'])){
var _0x580bf9=ig['system']['scale'],_0xf34a5f=Math['floor'](_0x1087d3*_0x580bf9),_0x5abfd2=Math['floor'](_0x3260c5*_0x580bf9),_0x40a76e=_0x4a30a2?-0x1:0x1,_0x220114=_0x130d0c?-0x1:0x1;
if(_0x4a30a2||_0x130d0c)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x40a76e,_0x220114);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x1b912a*_0x1087d3)%this['width']*_0x580bf9,Math['floor'](_0x1b912a*_0x1087d3/this['width'])*_0x3260c5*_0x580bf9,_0xf34a5f,_0x5abfd2,ig['system']['getDrawPos'](_0x3dbfdf)*_0x40a76e-(_0x4a30a2?_0xf34a5f:0x0),ig['system']['getDrawPos'](_0x17f18b)*_0x220114-(_0x130d0c?_0x5abfd2:0x0),_0xf34a5f,_0x5abfd2);
(_0x4a30a2||_0x130d0c)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x3cf852 in ig['Image']['cache'])ig['Image']['cache'][_0x3cf852]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x2e2542){
this['_loadMetrics'](this['data']);
this['parent'](_0x2e2542);

},'widthForString':function(_0xd89226){
if(-0x1!==_0xd89226['indexOf']('\x0a')){
_0xd89226=_0xd89226['split']('\x0a');
for(var _0x4bab5a=0x0,_0x137874=0x0;
_0x137874<_0xd89226['length'];
_0x137874++)_0x4bab5a=Math['max'](_0x4bab5a,this['_widthForLine'](_0xd89226[_0x137874]));
return _0x4bab5a;

}return this['_widthForLine'](_0xd89226);

},'_widthForLine':function(_0x4325a9){
for(var _0x2849d6=0x0,_0x4f72cb=0x0;
_0x4f72cb<_0x4325a9['length'];
_0x4f72cb++)_0x2849d6+=this['widthMap'][_0x4325a9['charCodeAt'](_0x4f72cb)-this['firstChar']]+this['letterSpacing'];
return _0x2849d6;

},'heightForString':function(_0x4af4ff){
return _0x4af4ff['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x534ce0,_0x4db125,_0x216891,_0x1e2edd){
'string'!=typeof _0x534ce0&&(_0x534ce0=_0x534ce0['toString']());
if(-0x1!==_0x534ce0['indexOf']('\x0a')){
_0x534ce0=_0x534ce0['split']('\x0a');
for(var _0x2c8632=this['height']+this['lineSpacing'],_0x3e27b1=0x0;
_0x3e27b1<_0x534ce0['length'];
_0x3e27b1++)this['draw'](_0x534ce0[_0x3e27b1],_0x4db125,_0x216891+_0x3e27b1*_0x2c8632,_0x1e2edd);

}else{
if(_0x1e2edd==ig['Font']['ALIGN']['RIGHT']||_0x1e2edd==ig['Font']['ALIGN']['CENTER'])_0x3e27b1=this['_widthForLine'](_0x534ce0),_0x4db125-=_0x1e2edd==ig['Font']['ALIGN']['CENTER']?_0x3e27b1/0x2:_0x3e27b1;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x3e27b1=0x0;
_0x3e27b1<_0x534ce0['length'];
_0x3e27b1++)_0x1e2edd=_0x534ce0['charCodeAt'](_0x3e27b1),_0x4db125+=this['_drawChar'](_0x1e2edd-this['firstChar'],_0x4db125,_0x216891);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x534ce0['length'];

}
},'_drawChar':function(_0x4cf147,_0x3cf244,_0x20b38a){
if(!this['loaded']||0x0>_0x4cf147||_0x4cf147>=this['indices']['length'])return 0x0;
var _0x518ad1=ig['system']['scale'],_0x10e2db=this['widthMap'][_0x4cf147]*_0x518ad1,_0xf24cb=(this['height']-0x2)*_0x518ad1;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x4cf147]*_0x518ad1,0x0,_0x10e2db,_0xf24cb,ig['system']['getDrawPos'](_0x3cf244),ig['system']['getDrawPos'](_0x20b38a),_0x10e2db,_0xf24cb);
return this['widthMap'][_0x4cf147]+this['letterSpacing'];

},'_loadMetrics':function(_0xabc912){
this['height']=_0xabc912['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x1c33dd=ig['getImagePixels'](_0xabc912,0x0,_0xabc912['height']-0x1,_0xabc912['width'],0x1),_0x2edb35=0x0,_0x3544c4=0x0,_0x530361=0x0;
_0x530361<_0xabc912['width'];
_0x530361++){
var _0x3ff3ba=0x4*_0x530361+0x3;
0x7f<_0x1c33dd['data'][_0x3ff3ba]?_0x3544c4++:0x80>_0x1c33dd['data'][_0x3ff3ba]&&_0x3544c4&&(this['widthMap']['push'](_0x3544c4),this['indices']['push'](_0x530361-_0x3544c4),_0x2edb35++,_0x3544c4=0x0);

}this['widthMap']['push'](_0x3544c4);
this['indices']['push'](_0x530361-_0x3544c4);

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
for(var _0x4fe6de=new Audio(),_0xd5b1f0=0x0;
_0xd5b1f0<ig['Sound']['use']['length'];
_0xd5b1f0++){
var _0x44343c=ig['Sound']['use'][_0xd5b1f0];
if(_0x4fe6de['canPlayType'](_0x44343c['mime'])){
this['format']=_0x44343c;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x340246,_0x32b61b,_0x25cae9){
var _0x587d00=ig['prefix']+_0x340246['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x340246]){
if(_0x32b61b&&this['clips'][_0x340246]['length']<ig['Sound']['channels'])for(_0x32b61b=this['clips'][_0x340246]['length'];
_0x32b61b<ig['Sound']['channels'];
_0x32b61b++){
var _0x1990b2=new Audio(_0x587d00);
_0x1990b2['load']();
this['clips'][_0x340246]['push'](_0x1990b2);

}return this['clips'][_0x340246][0x0];

}var _0x280112=new Audio(_0x587d00);
_0x25cae9&&(_0x280112['addEventListener']('canplaythrough',function _0x5caa6a(_0x14ef73){
_0x280112['removeEventListener']('canplaythrough',_0x5caa6a,!0x1);
_0x25cae9(_0x340246,!0x0,_0x14ef73);

},!0x1),_0x280112['addEventListener']('error',function(_0x2fc19a){
_0x25cae9(_0x340246,!0x1,_0x2fc19a);

},!0x1));
_0x280112['preload']='auto';
_0x280112['load']();
this['clips'][_0x340246]=[_0x280112];
if(_0x32b61b)for(_0x32b61b=0x1;
_0x32b61b<ig['Sound']['channels'];
_0x32b61b++)_0x1990b2=new Audio(_0x587d00),_0x1990b2['load'](),this['clips'][_0x340246]['push'](_0x1990b2);
return _0x280112;

},'get':function(_0x2b724){
_0x2b724=this['clips'][_0x2b724];
for(var _0xc2257=0x0,_0xde0c9f;
_0xde0c9f=_0x2b724[_0xc2257++];
)if(_0xde0c9f['paused']||_0xde0c9f['ended'])return _0xde0c9f['ended']&&(_0xde0c9f['currentTime']=0x0),_0xde0c9f;
_0x2b724[0x0]['pause']();
_0x2b724[0x0]['currentTime']=0x0;
return _0x2b724[0x0];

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

},'add':function(_0x4f99d4,_0x7fdcd1){
if(ig['Sound']['enabled']){
var _0x2cdbce=ig['soundManager']['load'](_0x4f99d4 instanceof ig['Sound']?_0x4f99d4['path']:_0x4f99d4,!0x1);
_0x2cdbce['loop']=this['_loop'];
_0x2cdbce['volume']=this['_volume'];
_0x2cdbce['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x2cdbce);
_0x7fdcd1&&(this['namedTracks'][_0x7fdcd1]=_0x2cdbce);
this['currentTrack']||(this['currentTrack']=_0x2cdbce);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x130bf7){
if(_0x130bf7&&this['namedTracks'][_0x130bf7])_0x130bf7=this['namedTracks'][_0x130bf7],_0x130bf7!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x130bf7);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x52eb90){
this['_loop']=_0x52eb90;
for(var _0xcbd314 in this['tracks'])this['tracks'][_0xcbd314]['loop']=_0x52eb90;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x19ea73){
this['_volume']=_0x19ea73['limit'](0x0,0x1);
for(var _0x3bd193 in this['tracks'])this['tracks'][_0x3bd193]['volume']=this['_volume'];

},'fadeOut':function(_0x531d6d){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x531d6d),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x37410a=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x37410a?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x37410a;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0xebdbac,_0x3f662d){
this['path']=_0xebdbac;
this['multiChannel']=!0x1!==_0x3f662d;
this['load']();

},'load':function(_0x2fc500){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x2fc500):ig['addResource'](this):_0x2fc500&&_0x2fc500(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x2e8dab,_0x53a2c8){
this['gameClass']=_0x2e8dab;
this['resources']=_0x53a2c8;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x257c46=0x0;
_0x257c46<this['resources']['length'];
_0x257c46++)this['_unloaded']['push'](this['resources'][_0x257c46]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x39eb98=0x0;
_0x39eb98<this['resources']['length'];
_0x39eb98++)this['loadResource'](this['resources'][_0x39eb98]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x348cb6){
_0x348cb6['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x4805a2,_0x4ad617){
if(_0x4ad617)this['_unloaded']['erase'](_0x4805a2);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x4805a2;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x5af826){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x5af826||0x0;

},'set':function(_0x41b64a){
this['target']=_0x41b64a||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x436938=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x436938;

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
var _0x4947a9=Date['now']();
ig['Timer']['time']+=Math['min']((_0x4947a9-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x4947a9;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x2cc225,_0x2f0111,_0xa9e8ea,_0x15dc5a,_0x3b087a){
this['fps']=_0x2f0111;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x2cc225);
this['resize'](_0xa9e8ea,_0x15dc5a,_0x3b087a);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x379bdb,_0x569e92,_0x585354){
this['width']=_0x379bdb;
this['height']=_0x569e92;
this['scale']=_0x585354||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x75a1d9){
this['running']?this['newGameClass']=_0x75a1d9:this['setGameNow'](_0x75a1d9);

},'setGameNow':function(_0x3dbb0b){
ig['game']=new _0x3dbb0b();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x5bf82f){
if('function'==typeof _0x5bf82f['run'])this['delegate']=_0x5bf82f,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this));
this['running']=!0x0;

},'clear':function(_0x10dc46){
this['context']['fillStyle']=_0x10dc46;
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
'AUTHENTIC':function(_0x219fd4){
return Math['round'](_0x219fd4)*this['scale'];

},'SMOOTH':function(_0x190e93){
return Math['round'](_0x190e93*this['scale']);

},'SUBPIXEL':function(_0x20a839){
return _0x20a839*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x8fb461,_0x5b5fbc){
ig['setVendorAttribute'](_0x5b5fbc,'imageSmoothingEnabled',!0x1);
_0x8fb461['style']['imageRendering']='-moz-crisp-edges';
_0x8fb461['style']['imageRendering']='-o-crisp-edges';
_0x8fb461['style']['imageRendering']='-webkit-optimize-contrast';
_0x8fb461['style']['imageRendering']='crisp-edges';
_0x8fb461['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x5e4feb,_0xb15170){
ig['setVendorAttribute'](_0xb15170,'imageSmoothingEnabled',!0x0);
_0x5e4feb['style']['imageRendering']='';
_0x5e4feb['style']['msInterpolationMode']='';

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
var _0x30d987=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x30d987,!0x1);
ig['system']['canvas']['addEventListener']('mousewheel',_0x30d987,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x30d987,!0x1);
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

},'mousewheel':function(_0x4a5441){
var _0x4e73a4=this['bindings'][0x0<(_0x4a5441['wheelDelta']?_0x4a5441['wheelDelta']:-0x1*_0x4a5441['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x4e73a4&&(this['actions'][_0x4e73a4]=!0x0,this['presses'][_0x4e73a4]=!0x0,this['delayedKeyup'][_0x4e73a4]=!0x0,_0x4a5441['stopPropagation'](),_0x4a5441['preventDefault']());

},'mousemove':function(_0x40d6c9){
var _0x22c466=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x22c466=ig['system']['scale']*(_0x22c466/ ig['system']['realWidth']),_0x4aec45={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4aec45=ig['system']['canvas']['getBoundingClientRect']());
_0x40d6c9=_0x40d6c9['touches']?_0x40d6c9['touches'][0x0]:_0x40d6c9;
this['mouse']['x']=(_0x40d6c9['clientX']-_0x4aec45['left'])/_0x22c466;
this['mouse']['y']=(_0x40d6c9['clientY']-_0x4aec45['top'])/_0x22c466;

},'contextmenu':function(_0x55b32d){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x55b32d['stopPropagation'](),_0x55b32d['preventDefault']());

},'keydown':function(_0xedaca){
var _0x351b89=_0xedaca['target']['tagName'];
if(!('INPUT'==_0x351b89||'TEXTAREA'==_0x351b89))if(_0x351b89='keydown'==_0xedaca['type']?_0xedaca['keyCode']:0x2==_0xedaca['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0xedaca['type']||'mousedown'==_0xedaca['type'])&&this['mousemove'](_0xedaca),_0x351b89=this['bindings'][_0x351b89])this['actions'][_0x351b89]=!0x0,this['locks'][_0x351b89]||(this['presses'][_0x351b89]=!0x0,this['locks'][_0x351b89]=!0x0),_0xedaca['stopPropagation'](),_0xedaca['preventDefault']();

},'keyup':function(_0x1c5558){
var _0x59e67d=_0x1c5558['target']['tagName'];
if(!('INPUT'==_0x59e67d||'TEXTAREA'==_0x59e67d))if(_0x59e67d=this['bindings']['keyup'==_0x1c5558['type']?_0x1c5558['keyCode']:0x2==_0x1c5558['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x59e67d]=!0x0,_0x1c5558['stopPropagation'](),_0x1c5558['preventDefault']();

},'devicemotion':function(_0x2d56c5){
this['accel']=_0x2d56c5['accelerationIncludingGravity'];

},'bind':function(_0x32a006,_0x781750){
0x0>_0x32a006?this['initMouse']():0x0<_0x32a006&&this['initKeyboard']();
this['bindings'][_0x32a006]=_0x781750;

},'bindTouch':function(_0x3cc5a6,_0x37b6c7){
var _0x5eb991=ig['$'](_0x3cc5a6),_0x3c0457=this;
_0x5eb991['addEventListener']('touchstart',function(_0x264bd1){
_0x3c0457['touchStart'](_0x264bd1,_0x37b6c7);

},!0x1);
_0x5eb991['addEventListener']('touchend',function(_0xc2b780){
_0x3c0457['touchEnd'](_0xc2b780,_0x37b6c7);

},!0x1);
_0x5eb991['addEventListener']('MSPointerDown',function(_0x4171af){
_0x3c0457['touchStart'](_0x4171af,_0x37b6c7);

},!0x1);
_0x5eb991['addEventListener']('MSPointerUp',function(_0x16edba){
_0x3c0457['touchEnd'](_0x16edba,_0x37b6c7);

},!0x1);

},'unbind':function(_0x57b923){
this['delayedKeyup'][this['bindings'][_0x57b923]]=!0x0;
this['bindings'][_0x57b923]=null;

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

},'state':function(_0x2a3818){
return this['actions'][_0x2a3818];

},'pressed':function(_0x400d2b){
return this['presses'][_0x400d2b];

},'released':function(_0x1c4a14){
return!!this['delayedKeyup'][_0x1c4a14];

},'clearPressed':function(){
for(var _0x10b80c in this['delayedKeyup'])this['actions'][_0x10b80c]=!0x1,this['locks'][_0x10b80c]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x43d5c7,_0x14eab0){
this['actions'][_0x14eab0]=!0x0;
this['presses'][_0x14eab0]=!0x0;
_0x43d5c7['stopPropagation']();
_0x43d5c7['preventDefault']();
return!0x1;

},'touchEnd':function(_0x4d9c83,_0x3d8e3d){
this['delayedKeyup'][_0x3d8e3d]=!0x0;
_0x4d9c83['stopPropagation']();
_0x4d9c83['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x50267c,_0x2f75e1,_0x26a1f2,_0xa90678,_0x102940,_0x285a4f,_0x2df41f){
ig['system']=new ig['System'](_0x50267c,_0x26a1f2,_0xa90678,_0x102940,_0x285a4f||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['loader']=new(_0x2df41f||ig['Loader'])(_0x2f75e1,ig['resources']);
ig['loader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x2bb2bd,_0x2df7c4,_0x1acfcc){
this['width']=_0x2df7c4;
this['height']=_0x1acfcc;
this['image']=new ig['Image'](_0x2bb2bd);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x4514b7,_0x628921,_0x4f4910,_0x33fc20){
this['sheet']=_0x4514b7;
this['pivot']={
'x':_0x4514b7['width']/0x2,'y':_0x4514b7['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x628921;
this['sequence']=_0x4f4910;
this['stop']=!!_0x33fc20;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x29d45f){
this['timer']['set'](this['frameTime']*-_0x29d45f-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x42112c=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x42112c/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x42112c%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x3c3348,_0x3cc9a4){
var _0x4ef069=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x3c3348>ig['system']['width']||_0x3cc9a4>ig['system']['height']||(0x0>_0x3c3348+_0x4ef069||0x0>_0x3cc9a4+_0x4ef069)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x3c3348,_0x3cc9a4,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x3c3348+this['pivot']['x']),ig['system']['getDrawPos'](_0x3cc9a4+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0xb000bc,_0x28120a,_0x4126d0){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0xb000bc;
this['pos']['y']=this['last']['y']=_0x28120a;
ig['merge'](this,_0x4126d0);

},'reset':function(_0x3bdf56,_0x3f00a5,_0x56e755){
var _0x9befb4=this['constructor']['prototype'];
this['pos']['x']=_0x3bdf56;
this['pos']['y']=_0x3f00a5;
this['last']['x']=_0x3bdf56;
this['last']['y']=_0x3f00a5;
this['vel']['x']=_0x9befb4['vel']['x'];
this['vel']['y']=_0x9befb4['vel']['y'];
this['accel']['x']=_0x9befb4['accel']['x'];
this['accel']['y']=_0x9befb4['accel']['y'];
this['health']=_0x9befb4['health'];
this['_killed']=_0x9befb4['_killed'];
this['standing']=_0x9befb4['standing'];
this['type']=_0x9befb4['type'];
this['checkAgainst']=_0x9befb4['checkAgainst'];
this['collides']=_0x9befb4['collides'];
ig['merge'](this,_0x56e755);

},'addAnim':function(_0x5e2c69,_0xeb2c2,_0x542070,_0x48693b){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x5e2c69+'\x20to.';
_0xeb2c2=new ig['Animation'](this['animSheet'],_0xeb2c2,_0x542070,_0x48693b);
this['anims'][_0x5e2c69]=_0xeb2c2;
this['currentAnim']||(this['currentAnim']=_0xeb2c2);
return _0xeb2c2;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x51a770=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x51a770);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x11e8bc,_0x17d07e,_0x35b5bf,_0x2a5bb6){
return _0x17d07e?(_0x11e8bc+_0x17d07e*ig['system']['tick'])['limit'](-_0x2a5bb6,_0x2a5bb6):_0x35b5bf?(_0x17d07e=_0x35b5bf*ig['system']['tick'],0x0<_0x11e8bc-_0x17d07e?_0x11e8bc-_0x17d07e:0x0>_0x11e8bc+_0x17d07e?_0x11e8bc+_0x17d07e:0x0):_0x11e8bc['limit'](-_0x2a5bb6,_0x2a5bb6);

},'handleMovementTrace':function(_0x4e2fd7){
this['standing']=!0x1;
_0x4e2fd7['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x4e2fd7['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x4e2fd7['collision']['slope']){
var _0x18f8d5=_0x4e2fd7['collision']['slope'];
if(0x0<this['bounciness']){
var _0xd10f1=this['vel']['x']*_0x18f8d5['nx']+this['vel']['y']*_0x18f8d5['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x18f8d5['nx']*_0xd10f1)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x18f8d5['ny']*_0xd10f1)*this['bounciness'];

}else _0xd10f1=(this['vel']['x']*_0x18f8d5['x']+this['vel']['y']*_0x18f8d5['y'])/(_0x18f8d5['x']*_0x18f8d5['x']+_0x18f8d5['y']*_0x18f8d5['y']),this['vel']['x']=_0x18f8d5['x']*_0xd10f1,this['vel']['y']=_0x18f8d5['y']*_0xd10f1,_0x18f8d5=Math['atan2'](_0x18f8d5['x'],_0x18f8d5['y']),_0x18f8d5>this['slopeStanding']['min']&&_0x18f8d5<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x4e2fd7['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x555e87){
this['health']-=_0x555e87;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x58fae0){
return!(this['pos']['x']>=_0x58fae0['pos']['x']+_0x58fae0['size']['x']||this['pos']['x']+this['size']['x']<=_0x58fae0['pos']['x']||this['pos']['y']>=_0x58fae0['pos']['y']+_0x58fae0['size']['y']||this['pos']['y']+this['size']['y']<=_0x58fae0['pos']['y']);

},'distanceTo':function(_0x226d82){
var _0x5b37cf=this['pos']['x']+this['size']['x']/0x2-(_0x226d82['pos']['x']+_0x226d82['size']['x']/0x2);
_0x226d82=this['pos']['y']+this['size']['y']/0x2-(_0x226d82['pos']['y']+_0x226d82['size']['y']/0x2);
return Math['sqrt'](_0x5b37cf*_0x5b37cf+_0x226d82*_0x226d82);

},'angleTo':function(_0x39cd91){
return Math['atan2'](_0x39cd91['pos']['y']+_0x39cd91['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x39cd91['pos']['x']+_0x39cd91['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x3d8537,_0x377ee7){
_0x3d8537['checkAgainst']&_0x377ee7['type']&&_0x3d8537['check'](_0x377ee7);
_0x377ee7['checkAgainst']&_0x3d8537['type']&&_0x377ee7['check'](_0x3d8537);
_0x3d8537['collides']&&_0x377ee7['collides']&&_0x3d8537['collides']+_0x377ee7['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x3d8537,_0x377ee7);

};
ig['Entity']['solveCollision']=function(_0xa77969,_0x1d0b80){
var _0x276829=null;
if(_0xa77969['collides']==ig['Entity']['COLLIDES']['LITE']||_0x1d0b80['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x276829=_0xa77969;
else if(_0x1d0b80['collides']==ig['Entity']['COLLIDES']['LITE']||_0xa77969['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x276829=_0x1d0b80;
_0xa77969['last']['x']+_0xa77969['size']['x']>_0x1d0b80['last']['x']&&_0xa77969['last']['x']<_0x1d0b80['last']['x']+_0x1d0b80['size']['x']?(_0xa77969['last']['y']<_0x1d0b80['last']['y']?ig['Entity']['seperateOnYAxis'](_0xa77969,_0x1d0b80,_0x276829):ig['Entity']['seperateOnYAxis'](_0x1d0b80,_0xa77969,_0x276829),_0xa77969['collideWith'](_0x1d0b80,'y'),_0x1d0b80['collideWith'](_0xa77969,'y')):_0xa77969['last']['y']+_0xa77969['size']['y']>_0x1d0b80['last']['y']&&_0xa77969['last']['y']<_0x1d0b80['last']['y']+_0x1d0b80['size']['y']&&(_0xa77969['last']['x']<_0x1d0b80['last']['x']?ig['Entity']['seperateOnXAxis'](_0xa77969,_0x1d0b80,_0x276829):ig['Entity']['seperateOnXAxis'](_0x1d0b80,_0xa77969,_0x276829),_0xa77969['collideWith'](_0x1d0b80,'x'),_0x1d0b80['collideWith'](_0xa77969,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x1745d7,_0x1d766a,_0x2d1a5a){
var _0x189309=_0x1745d7['pos']['x']+_0x1745d7['size']['x']-_0x1d766a['pos']['x'];
_0x2d1a5a?(_0x2d1a5a['vel']['x']=-_0x2d1a5a['vel']['x']*_0x2d1a5a['bounciness']+(_0x1745d7===_0x2d1a5a?_0x1d766a:_0x1745d7)['vel']['x'],_0x1d766a=ig['game']['collisionMap']['trace'](_0x2d1a5a['pos']['x'],_0x2d1a5a['pos']['y'],_0x2d1a5a==_0x1745d7?-_0x189309:_0x189309,0x0,_0x2d1a5a['size']['x'],_0x2d1a5a['size']['y']),_0x2d1a5a['pos']['x']=_0x1d766a['pos']['x']):(_0x2d1a5a=(_0x1745d7['vel']['x']-_0x1d766a['vel']['x'])/0x2,_0x1745d7['vel']['x']=-_0x2d1a5a,_0x1d766a['vel']['x']=_0x2d1a5a,_0x2d1a5a=ig['game']['collisionMap']['trace'](_0x1745d7['pos']['x'],_0x1745d7['pos']['y'],-_0x189309/0x2,0x0,_0x1745d7['size']['x'],_0x1745d7['size']['y']),_0x1745d7['pos']['x']=Math['floor'](_0x2d1a5a['pos']['x']),_0x1745d7=ig['game']['collisionMap']['trace'](_0x1d766a['pos']['x'],_0x1d766a['pos']['y'],_0x189309/0x2,0x0,_0x1d766a['size']['x'],_0x1d766a['size']['y']),_0x1d766a['pos']['x']=Math['ceil'](_0x1745d7['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x34ce8f,_0x42c990,_0x3cf1e8){
var _0x1adee6=_0x34ce8f['pos']['y']+_0x34ce8f['size']['y']-_0x42c990['pos']['y'];
if(_0x3cf1e8){
_0x42c990=_0x34ce8f===_0x3cf1e8?_0x42c990:_0x34ce8f;
_0x3cf1e8['vel']['y']=-_0x3cf1e8['vel']['y']*_0x3cf1e8['bounciness']+_0x42c990['vel']['y'];
var _0x4507d3=0x0;
_0x3cf1e8==_0x34ce8f&&Math['abs'](_0x3cf1e8['vel']['y']-_0x42c990['vel']['y'])<_0x3cf1e8['minBounceVelocity']&&(_0x3cf1e8['standing']=!0x0,_0x4507d3=_0x42c990['vel']['x']*ig['system']['tick']);
_0x34ce8f=ig['game']['collisionMap']['trace'](_0x3cf1e8['pos']['x'],_0x3cf1e8['pos']['y'],_0x4507d3,_0x3cf1e8==_0x34ce8f?-_0x1adee6:_0x1adee6,_0x3cf1e8['size']['x'],_0x3cf1e8['size']['y']);
_0x3cf1e8['pos']['y']=_0x34ce8f['pos']['y'];
_0x3cf1e8['pos']['x']=_0x34ce8f['pos']['x'];

}else ig['game']['gravity']&&(_0x42c990['standing']||0x0<_0x34ce8f['vel']['y'])?(_0x3cf1e8=ig['game']['collisionMap']['trace'](_0x34ce8f['pos']['x'],_0x34ce8f['pos']['y'],0x0,-(_0x34ce8f['pos']['y']+_0x34ce8f['size']['y']-_0x42c990['pos']['y']),_0x34ce8f['size']['x'],_0x34ce8f['size']['y']),_0x34ce8f['pos']['y']=_0x3cf1e8['pos']['y'],0x0<_0x34ce8f['bounciness']&&_0x34ce8f['vel']['y']>_0x34ce8f['minBounceVelocity']?_0x34ce8f['vel']['y']*=-_0x34ce8f['bounciness']:(_0x34ce8f['standing']=!0x0,_0x34ce8f['vel']['y']=0x0)):(_0x3cf1e8=(_0x34ce8f['vel']['y']-_0x42c990['vel']['y'])/0x2,_0x34ce8f['vel']['y']=-_0x3cf1e8,_0x42c990['vel']['y']=_0x3cf1e8,_0x4507d3=_0x42c990['vel']['x']*ig['system']['tick'],_0x3cf1e8=ig['game']['collisionMap']['trace'](_0x34ce8f['pos']['x'],_0x34ce8f['pos']['y'],_0x4507d3,-_0x1adee6/0x2,_0x34ce8f['size']['x'],_0x34ce8f['size']['y']),_0x34ce8f['pos']['y']=_0x3cf1e8['pos']['y'],_0x34ce8f=ig['game']['collisionMap']['trace'](_0x42c990['pos']['x'],_0x42c990['pos']['y'],0x0,_0x1adee6/0x2,_0x42c990['size']['x'],_0x42c990['size']['y']),_0x42c990['pos']['y']=_0x34ce8f['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x51d342,_0x17fcdb){
this['tilesize']=_0x51d342;
this['data']=_0x17fcdb;
this['height']=_0x17fcdb['length'];
this['width']=_0x17fcdb[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x1aa02a,_0x51d953){
var _0x4145a9=Math['floor'](_0x1aa02a/this['tilesize']),_0x26e8d1=Math['floor'](_0x51d953/this['tilesize']);
return 0x0<=_0x4145a9&&_0x4145a9<this['width']&&0x0<=_0x26e8d1&&_0x26e8d1<this['height']?this['data'][_0x26e8d1][_0x4145a9]:0x0;

},'setTile':function(_0x2737ab,_0x4e043c,_0x204504){
_0x2737ab=Math['floor'](_0x2737ab/this['tilesize']);
_0x4e043c=Math['floor'](_0x4e043c/this['tilesize']);
0x0<=_0x2737ab&&_0x2737ab<this['width']&&0x0<=_0x4e043c&&_0x4e043c<this['height']&&(this['data'][_0x4e043c][_0x2737ab]=_0x204504);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x2f213f,_0x59024f,_0x53297a){
this['parent'](_0x2f213f,_0x59024f);
this['tiledef']=_0x53297a||ig['CollisionMap']['defaultTileDef'];
for(var _0x8b5ea8 in this['tiledef'])_0x8b5ea8|0x0>this['lastSlope']&&(this['lastSlope']=_0x8b5ea8|0x0);

},'trace':function(_0x56e3a1,_0x18e9e1,_0x24c653,_0x4d2d48,_0x865599,_0x9a3f02){
var _0x1f7b1f={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x56e3a1,'y':_0x18e9e1
},'tile':{
'x':0x0,'y':0x0
}
},_0x3b3c57=Math['ceil'](Math['max'](Math['abs'](_0x24c653),Math['abs'](_0x4d2d48))/this['tilesize']);
if(0x1<_0x3b3c57)for(var _0x24ee7a=_0x24c653/_0x3b3c57,_0x50e883=_0x4d2d48/_0x3b3c57,_0x31b105=0x0;
_0x31b105<_0x3b3c57&&(_0x24ee7a||_0x50e883)&&!(this['_traceStep'](_0x1f7b1f,_0x56e3a1,_0x18e9e1,_0x24ee7a,_0x50e883,_0x865599,_0x9a3f02,_0x24c653,_0x4d2d48,_0x31b105),_0x56e3a1=_0x1f7b1f['pos']['x'],_0x18e9e1=_0x1f7b1f['pos']['y'],_0x1f7b1f['collision']['x']&&(_0x24c653=_0x24ee7a=0x0),_0x1f7b1f['collision']['y']&&(_0x4d2d48=_0x50e883=0x0),_0x1f7b1f['collision']['slope']);
_0x31b105++);
else this['_traceStep'](_0x1f7b1f,_0x56e3a1,_0x18e9e1,_0x24c653,_0x4d2d48,_0x865599,_0x9a3f02,_0x24c653,_0x4d2d48,0x0);
return _0x1f7b1f;

},'_traceStep':function(_0x5171a9,_0x2f03bf,_0x108fbd,_0x1f53ca,_0x48d336,_0xc2227b,_0x49e15c,_0xa9df7d,_0x1395bf,_0x576f34){
_0x5171a9['pos']['x']+=_0x1f53ca;
_0x5171a9['pos']['y']+=_0x48d336;
var _0xa520cb=0x0;
if(_0x1f53ca){
var _0x4fd47d=0x0<_0x1f53ca?_0xc2227b:0x0,_0x36d596=0x0>_0x1f53ca?this['tilesize']:0x0,_0xa520cb=Math['max'](Math['floor'](_0x108fbd/this['tilesize']),0x0),_0x2cf81a=Math['min'](Math['ceil']((_0x108fbd+_0x49e15c)/this['tilesize']),this['height']);
_0x1f53ca=Math['floor']((_0x5171a9['pos']['x']+_0x4fd47d)/this['tilesize']);
var _0x4b948e=Math['floor']((_0x2f03bf+_0x4fd47d)/this['tilesize']);
if(0x0<_0x576f34||_0x1f53ca==_0x4b948e||0x0>_0x4b948e||_0x4b948e>=this['width'])_0x4b948e=-0x1;
if(0x0<=_0x1f53ca&&_0x1f53ca<this['width'])for(var _0x5423f5=_0xa520cb;
_0x5423f5<_0x2cf81a&&!(-0x1!=_0x4b948e&&(_0xa520cb=this['data'][_0x5423f5][_0x4b948e],0x1<_0xa520cb&&_0xa520cb<=this['lastSlope']&&this['_checkTileDef'](_0x5171a9,_0xa520cb,_0x2f03bf,_0x108fbd,_0xa9df7d,_0x1395bf,_0xc2227b,_0x49e15c,_0x4b948e,_0x5423f5)));
_0x5423f5++)if(_0xa520cb=this['data'][_0x5423f5][_0x1f53ca],0x1==_0xa520cb||_0xa520cb>this['lastSlope']||0x1<_0xa520cb&&this['_checkTileDef'](_0x5171a9,_0xa520cb,_0x2f03bf,_0x108fbd,_0xa9df7d,_0x1395bf,_0xc2227b,_0x49e15c,_0x1f53ca,_0x5423f5)){
if(0x1<_0xa520cb&&_0xa520cb<=this['lastSlope']&&_0x5171a9['collision']['slope'])break;
_0x5171a9['collision']['x']=!0x0;
_0x5171a9['tile']['x']=_0xa520cb;
_0x2f03bf=_0x5171a9['pos']['x']=_0x1f53ca*this['tilesize']-_0x4fd47d+_0x36d596;
_0xa9df7d=0x0;
break;

}
}if(_0x48d336){
_0x4fd47d=0x0<_0x48d336?_0x49e15c:0x0;
_0x48d336=0x0>_0x48d336?this['tilesize']:0x0;
_0xa520cb=Math['max'](Math['floor'](_0x5171a9['pos']['x']/this['tilesize']),0x0);
_0x36d596=Math['min'](Math['ceil']((_0x5171a9['pos']['x']+_0xc2227b)/this['tilesize']),this['width']);
_0x5423f5=Math['floor']((_0x5171a9['pos']['y']+_0x4fd47d)/this['tilesize']);
_0x2cf81a=Math['floor']((_0x108fbd+_0x4fd47d)/this['tilesize']);
if(0x0<_0x576f34||_0x5423f5==_0x2cf81a||0x0>_0x2cf81a||_0x2cf81a>=this['height'])_0x2cf81a=-0x1;
if(0x0<=_0x5423f5&&_0x5423f5<this['height'])for(_0x1f53ca=_0xa520cb;
_0x1f53ca<_0x36d596&&!(-0x1!=_0x2cf81a&&(_0xa520cb=this['data'][_0x2cf81a][_0x1f53ca],0x1<_0xa520cb&&_0xa520cb<=this['lastSlope']&&this['_checkTileDef'](_0x5171a9,_0xa520cb,_0x2f03bf,_0x108fbd,_0xa9df7d,_0x1395bf,_0xc2227b,_0x49e15c,_0x1f53ca,_0x2cf81a)));
_0x1f53ca++)if(_0xa520cb=this['data'][_0x5423f5][_0x1f53ca],0x1==_0xa520cb||_0xa520cb>this['lastSlope']||0x1<_0xa520cb&&this['_checkTileDef'](_0x5171a9,_0xa520cb,_0x2f03bf,_0x108fbd,_0xa9df7d,_0x1395bf,_0xc2227b,_0x49e15c,_0x1f53ca,_0x5423f5)){
if(0x1<_0xa520cb&&_0xa520cb<=this['lastSlope']&&_0x5171a9['collision']['slope'])break;
_0x5171a9['collision']['y']=!0x0;
_0x5171a9['tile']['y']=_0xa520cb;
_0x5171a9['pos']['y']=_0x5423f5*this['tilesize']-_0x4fd47d+_0x48d336;
break;

}
}
},'_checkTileDef':function(_0x165c2f,_0x30850c,_0x5c04b7,_0x34cf75,_0xc443c7,_0x16f192,_0x23a0eb,_0x178bc0,_0x10ef7f,_0x5c327b){
var _0x1c42a6=this['tiledef'][_0x30850c];
if(!_0x1c42a6)return!0x1;
_0x30850c=(_0x1c42a6[0x2]-_0x1c42a6[0x0])*this['tilesize'];
var _0xe3642d=(_0x1c42a6[0x3]-_0x1c42a6[0x1])*this['tilesize'],_0x2ca3c8=_0x1c42a6[0x4];
_0x23a0eb=_0x5c04b7+_0xc443c7+(0x0>_0xe3642d?_0x23a0eb:0x0)-(_0x10ef7f+_0x1c42a6[0x0])*this['tilesize'];
_0x178bc0=_0x34cf75+_0x16f192+(0x0<_0x30850c?_0x178bc0:0x0)-(_0x5c327b+_0x1c42a6[0x1])*this['tilesize'];
if(0x0<_0x30850c*_0x178bc0-_0xe3642d*_0x23a0eb){
if(0x0>_0xc443c7*-_0xe3642d+_0x16f192*_0x30850c)return _0x2ca3c8;
_0x10ef7f=Math['sqrt'](_0x30850c*_0x30850c+_0xe3642d*_0xe3642d);
_0x5c327b=_0xe3642d/_0x10ef7f;
_0x10ef7f=-_0x30850c/_0x10ef7f;
var _0x132a44=_0x23a0eb*_0x5c327b+_0x178bc0*_0x10ef7f,_0x1c42a6=_0x5c327b*_0x132a44,_0x132a44=_0x10ef7f*_0x132a44;
if(_0x1c42a6*_0x1c42a6+_0x132a44*_0x132a44>=_0xc443c7*_0xc443c7+_0x16f192*_0x16f192)return _0x2ca3c8||0.5>_0x30850c*(_0x178bc0-_0x16f192)-_0xe3642d*(_0x23a0eb-_0xc443c7);
_0x165c2f['pos']['x']=_0x5c04b7+_0xc443c7-_0x1c42a6;
_0x165c2f['pos']['y']=_0x34cf75+_0x16f192-_0x132a44;
_0x165c2f['collision']['slope']={
'x':_0x30850c,'y':_0xe3642d,'nx':_0x5c327b,'ny':_0x10ef7f
};
return!0x0;

}return!0x1;

}
});
var _0x5987eb=0x1/0x3,_0x4afcd5=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x4afcd5,!0x0],6:[0x0,_0x4afcd5,0x1,_0x5987eb,!0x0],7:[0x0,_0x5987eb,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x4afcd5,0x1,0x1,0x0,!0x0],43:[_0x5987eb,0x1,_0x4afcd5,0x0,!0x0],54:[0x0,0x1,_0x5987eb,0x0,!0x0],27:[0x0,0x0,0x1,_0x5987eb,!0x0],28:[0x0,_0x5987eb,0x1,_0x4afcd5,!0x0],29:[0x0,_0x4afcd5,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x5987eb,0x1,!0x0],44:[_0x5987eb,0x0,_0x4afcd5,0x1,!0x0],55:[_0x4afcd5,0x0,0x1,0x1,!0x0],16:[0x1,_0x5987eb,0x0,0x0,!0x0],17:[0x1,_0x4afcd5,0x0,_0x5987eb,!0x0],18:[0x1,0x1,0x0,_0x4afcd5,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x5987eb,0x1,0x0,0x0,!0x0],41:[_0x4afcd5,0x1,_0x5987eb,0x0,!0x0],52:[0x1,0x1,_0x4afcd5,0x0,!0x0],38:[0x1,_0x4afcd5,0x0,0x1,!0x0],39:[0x1,_0x5987eb,0x0,_0x4afcd5,!0x0],40:[0x1,0x0,0x0,_0x5987eb,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x4afcd5,0x1,!0x0],42:[_0x4afcd5,0x0,_0x5987eb,0x1,!0x0],53:[_0x5987eb,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x1847fc,_0x47474e,_0x547c17,_0x48fa43){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1847fc+_0x547c17,'y':_0x47474e+_0x48fa43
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

},'init':function(_0x28a38f,_0x39b5be,_0x343141){
this['parent'](_0x28a38f,_0x39b5be);
this['setTileset'](_0x343141);

},'setTileset':function(_0x5caf87){
this['tilesetName']=_0x5caf87 instanceof ig['Image']?_0x5caf87['path']:_0x5caf87;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x5500a3,_0x1e7a37){
this['scroll']['x']=_0x5500a3/this['distance'];
this['scroll']['y']=_0x1e7a37/this['distance'];

},'preRenderMapToChunks':function(){
var _0xecf044=this['width']*this['tilesize']*ig['system']['scale'],_0x1f61ca=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0xecf044,_0x1f61ca),this['chunkSize']);
var _0x28067d=Math['ceil'](_0xecf044/this['chunkSize']),_0x2a5756=Math['ceil'](_0x1f61ca/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x3b26f8=0x0;
_0x3b26f8<_0x2a5756;
_0x3b26f8++){
this['preRenderedChunks'][_0x3b26f8]=[];
for(var _0x356e52=0x0;
_0x356e52<_0x28067d;
_0x356e52++)this['preRenderedChunks'][_0x3b26f8][_0x356e52]=this['preRenderChunk'](_0x356e52,_0x3b26f8,_0x356e52==_0x28067d-0x1?_0xecf044-_0x356e52*this['chunkSize']:this['chunkSize'],_0x3b26f8==_0x2a5756-0x1?_0x1f61ca-_0x3b26f8*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x20895d,_0x66615b,_0x448024,_0x59b3c0){
var _0x24273a=_0x448024/this['tilesize']/ ig['system']['scale']+0x1,_0x1c9db5=_0x59b3c0/this['tilesize']/ ig['system']['scale']+0x1,_0x1cff17=_0x20895d*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x949d00=_0x66615b*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x20895d=Math['floor'](_0x20895d*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x66615b=Math['floor'](_0x66615b*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x59342f=ig['$new']('canvas');
_0x59342f['width']=_0x448024;
_0x59342f['height']=_0x59b3c0;
_0x59342f['retinaResolutionEnabled']=!0x1;
_0x59b3c0=_0x59342f['getContext']('2d');
ig['System']['scaleMode'](_0x59342f,_0x59b3c0);
_0x448024=ig['system']['context'];
ig['system']['context']=_0x59b3c0;
for(_0x59b3c0=0x0;
_0x59b3c0<_0x24273a;
_0x59b3c0++)for(var _0x5704c9=0x0;
_0x5704c9<_0x1c9db5;
_0x5704c9++)if(_0x59b3c0+_0x20895d<this['width']&&_0x5704c9+_0x66615b<this['height']){
var _0x4d3460=this['data'][_0x5704c9+_0x66615b][_0x59b3c0+_0x20895d];
_0x4d3460&&this['tiles']['drawTile'](_0x59b3c0*this['tilesize']-_0x1cff17,_0x5704c9*this['tilesize']-_0x949d00,_0x4d3460-0x1,this['tilesize']);

}ig['system']['context']=_0x448024;
return _0x59342f;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x2c9c97=ig['system']['getDrawPos'](this['scroll']['x']),_0x1be4c9=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x297d85=this['width']*this['tilesize']*ig['system']['scale'],_0x2c9c97=(_0x2c9c97%_0x297d85+_0x297d85)%_0x297d85,_0x297d85=this['height']*this['tilesize']*ig['system']['scale'],_0x1be4c9=(_0x1be4c9%_0x297d85+_0x297d85)%_0x297d85;
var _0x297d85=Math['max'](Math['floor'](_0x2c9c97/this['chunkSize']),0x0),_0x2a2f03=Math['max'](Math['floor'](_0x1be4c9/this['chunkSize']),0x0),_0x200ba0=Math['ceil']((_0x2c9c97+ig['system']['realWidth'])/this['chunkSize']),_0x51236d=Math['ceil']((_0x1be4c9+ig['system']['realHeight'])/this['chunkSize']),_0x292a19=this['preRenderedChunks'][0x0]['length'],_0x28c941=this['preRenderedChunks']['length'];
this['repeat']||(_0x200ba0=Math['min'](_0x200ba0,_0x292a19),_0x51236d=Math['min'](_0x51236d,_0x28c941));
for(var _0x40969f=0x0;
_0x2a2f03<_0x51236d;
_0x2a2f03++){
for(var _0xaec846=0x0,_0xfb5cf9=_0x297d85;
_0xfb5cf9<_0x200ba0;
_0xfb5cf9++){
var _0x31e299=this['preRenderedChunks'][_0x2a2f03%_0x28c941][_0xfb5cf9%_0x292a19],_0x23dcd0=-_0x2c9c97+_0xfb5cf9*this['chunkSize']-_0xaec846,_0x863d3f=-_0x1be4c9+_0x2a2f03*this['chunkSize']-_0x40969f;
ig['system']['context']['drawImage'](_0x31e299,_0x23dcd0,_0x863d3f);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x23dcd0,_0x863d3f,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x31e299['width']<this['chunkSize']&&_0x23dcd0+_0x31e299['width']<ig['system']['realWidth']&&(_0xaec846+=this['chunkSize']-_0x31e299['width'],_0x200ba0++);

}this['repeat']&&_0x31e299['height']<this['chunkSize']&&_0x863d3f+_0x31e299['height']<ig['system']['realHeight']&&(_0x40969f+=this['chunkSize']-_0x31e299['height'],_0x51236d++);

}
},'drawTiled':function(){
for(var _0x6aef13=0x0,_0x358bf0=null,_0x593d2d=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x5bb740=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x3ccae3=this['scroll']['x']%this['tilesize'],_0x22b018=this['scroll']['y']%this['tilesize'],_0x28e1a2=-_0x3ccae3-this['tilesize'],_0x3ccae3=ig['system']['width']+this['tilesize']-_0x3ccae3,_0x4bfcd3=ig['system']['height']+this['tilesize']-_0x22b018,_0x512e3c=-0x1,_0x22b018=-_0x22b018-this['tilesize'];
_0x22b018<_0x4bfcd3;
_0x512e3c++,_0x22b018+=this['tilesize']){
var _0x20a9be=_0x512e3c+_0x5bb740;
if(_0x20a9be>=this['height']||0x0>_0x20a9be){
if(!this['repeat'])continue;
_0x20a9be=(_0x20a9be%this['height']+this['height'])%this['height'];

}for(var _0x1e52ce=-0x1,_0x42da43=_0x28e1a2;
_0x42da43<_0x3ccae3;
_0x1e52ce++,_0x42da43+=this['tilesize']){
_0x6aef13=_0x1e52ce+_0x593d2d;
if(_0x6aef13>=this['width']||0x0>_0x6aef13){
if(!this['repeat'])continue;
_0x6aef13=(_0x6aef13%this['width']+this['width'])%this['width'];

}if(_0x6aef13=this['data'][_0x20a9be][_0x6aef13])(_0x358bf0=this['anims'][_0x6aef13-0x1])?_0x358bf0['draw'](_0x42da43,_0x22b018):this['tiles']['drawTile'](_0x42da43,_0x22b018,_0x6aef13-0x1,this['tilesize']);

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

},'loadLevel':function(_0xa8b25f){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x2ae8d8=0x0;
_0x2ae8d8<_0xa8b25f['entities']['length'];
_0x2ae8d8++){
var _0x397073=_0xa8b25f['entities'][_0x2ae8d8];
this['spawnEntity'](_0x397073['type'],_0x397073['x'],_0x397073['y'],_0x397073['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x2ae8d8=0x0;
_0x2ae8d8<_0xa8b25f['layer']['length'];
_0x2ae8d8++)if(_0x397073=_0xa8b25f['layer'][_0x2ae8d8],'collision'==_0x397073['name'])this['collisionMap']=new ig['CollisionMap'](_0x397073['tilesize'],_0x397073['data']);
else{
var _0x2db013=new ig['BackgroundMap'](_0x397073['tilesize'],_0x397073['data'],_0x397073['tilesetName']);
_0x2db013['anims']=this['backgroundAnims'][_0x397073['tilesetName']]||{

};
_0x2db013['repeat']=_0x397073['repeat'];
_0x2db013['distance']=_0x397073['distance'];
_0x2db013['foreground']=!!_0x397073['foreground'];
_0x2db013['preRender']=!!_0x397073['preRender'];
_0x2db013['name']=_0x397073['name'];
this['backgroundMaps']['push'](_0x2db013);

}for(_0x2ae8d8=0x0;
_0x2ae8d8<this['entities']['length'];
_0x2ae8d8++)this['entities'][_0x2ae8d8]['ready']();

},'loadLevelDeferred':function(_0xcee52e){
this['_levelToLoad']=_0xcee52e;

},'getMapByName':function(_0x4e8eff){
if('collision'==_0x4e8eff)return this['collisionMap'];
for(var _0x495163=0x0;
_0x495163<this['backgroundMaps']['length'];
_0x495163++)if(this['backgroundMaps'][_0x495163]['name']==_0x4e8eff)return this['backgroundMaps'][_0x495163];
return null;

},'getEntityByName':function(_0x3086a9){
return this['namedEntities'][_0x3086a9];

},'getEntitiesByType':function(_0x106743){
_0x106743='string'===typeof _0x106743?ig['global'][_0x106743]:_0x106743;
for(var _0x5f0de4=[],_0x941146=0x0;
_0x941146<this['entities']['length'];
_0x941146++){
var _0x31badb=this['entities'][_0x941146];
_0x31badb instanceof _0x106743&&!_0x31badb['_killed']&&_0x5f0de4['push'](_0x31badb);

}return _0x5f0de4;

},'spawnEntity':function(_0x5e14d1,_0x45ec40,_0x46df12,_0x595743){
var _0x38772b='string'===typeof _0x5e14d1?ig['global'][_0x5e14d1]:_0x5e14d1;
if(!_0x38772b)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x5e14d1;
_0x5e14d1=new _0x38772b(_0x45ec40,_0x46df12,_0x595743||{

});
this['entities']['push'](_0x5e14d1);
_0x5e14d1['name']&&(this['namedEntities'][_0x5e14d1['name']]=_0x5e14d1);
return _0x5e14d1;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x2a5336){
_0x2a5336['name']&&delete this['namedEntities'][_0x2a5336['name']];
_0x2a5336['_killed']=!0x0;
_0x2a5336['type']=ig['Entity']['TYPE']['NONE'];
_0x2a5336['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x2a5336['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x2a5336);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x26e8b0=0x0;
_0x26e8b0<this['_deferredKill']['length'];
_0x26e8b0++)this['_deferredKill'][_0x26e8b0]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x26e8b0]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x441422 in this['backgroundAnims']){
var _0x26e8b0=this['backgroundAnims'][_0x441422],_0xb14883;
for(_0xb14883 in _0x26e8b0)_0x26e8b0[_0xb14883]['update']();

}
},'updateEntities':function(){
for(var _0x51d497=0x0;
_0x51d497<this['entities']['length'];
_0x51d497++){
var _0x5065f5=this['entities'][_0x51d497];
_0x5065f5['_killed']||_0x5065f5['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x4e7512;
for(_0x4e7512=0x0;
_0x4e7512<this['backgroundMaps']['length'];
_0x4e7512++){
var _0x3e7ce7=this['backgroundMaps'][_0x4e7512];
if(_0x3e7ce7['foreground'])break;
_0x3e7ce7['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x3e7ce7['draw']();

}this['drawEntities']();
for(_0x4e7512;
_0x4e7512<this['backgroundMaps']['length'];
_0x4e7512++)_0x3e7ce7=this['backgroundMaps'][_0x4e7512],_0x3e7ce7['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x3e7ce7['draw']();

},'drawEntities':function(){
for(var _0x26ea9a=0x0;
_0x26ea9a<this['entities']['length'];
_0x26ea9a++)this['entities'][_0x26ea9a]['draw']();

},'checkEntities':function(){
for(var _0x4b849d={

},_0x401672=0x0;
_0x401672<this['entities']['length'];
_0x401672++){
var _0x46951a=this['entities'][_0x401672];
if(!(_0x46951a['type']==ig['Entity']['TYPE']['NONE']&&_0x46951a['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x46951a['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x5ecdf0={

},_0x44d097=Math['floor'](_0x46951a['pos']['y']/this['cellSize']),_0x5f3d51=Math['floor']((_0x46951a['pos']['x']+_0x46951a['size']['x'])/this['cellSize'])+0x1,_0x461519=Math['floor']((_0x46951a['pos']['y']+_0x46951a['size']['y'])/this['cellSize'])+0x1,_0x564aa5=Math['floor'](_0x46951a['pos']['x']/this['cellSize']);
_0x564aa5<_0x5f3d51;
_0x564aa5++)for(var _0x1b5793=_0x44d097;
_0x1b5793<_0x461519;
_0x1b5793++)if(_0x4b849d[_0x564aa5])if(_0x4b849d[_0x564aa5][_0x1b5793]){
for(var _0x66f6ea=_0x4b849d[_0x564aa5][_0x1b5793],_0x511bb5=0x0;
_0x511bb5<_0x66f6ea['length'];
_0x511bb5++)_0x46951a['touches'](_0x66f6ea[_0x511bb5])&&!_0x5ecdf0[_0x66f6ea[_0x511bb5]['id']]&&(_0x5ecdf0[_0x66f6ea[_0x511bb5]['id']]=!0x0,ig['Entity']['checkPair'](_0x46951a,_0x66f6ea[_0x511bb5]));
_0x66f6ea['push'](_0x46951a);

}else _0x4b849d[_0x564aa5][_0x1b5793]=[_0x46951a];
else _0x4b849d[_0x564aa5]={

},_0x4b849d[_0x564aa5][_0x1b5793]=[_0x46951a];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x3e50bb,_0x2e7498){
return _0x3e50bb['zIndex']-_0x2e7498['zIndex'];

},'POS_X':function(_0x1a2f6d,_0x47eae5){
return _0x1a2f6d['pos']['x']+_0x1a2f6d['size']['x']-(_0x47eae5['pos']['x']+_0x47eae5['size']['x']);

},'POS_Y':function(_0x4441c6,_0x25a6d2){
return _0x4441c6['pos']['y']+_0x4441c6['size']['y']-(_0x25a6d2['pos']['y']+_0x25a6d2['size']['y']);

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
'CRISP':function(_0x549d2c,_0x11f67a){
_0x11f67a['imageSmoothingEnabled']=_0x11f67a['msImageSmoothingEnabled']=_0x11f67a['mozImageSmoothingEnabled']=_0x11f67a['oImageSmoothingEnabled']=!0x1;
_0x549d2c['style']['imageRendering']='-moz-crisp-edges';
_0x549d2c['style']['imageRendering']='-o-crisp-edges';
_0x549d2c['style']['imageRendering']='-webkit-optimize-contrast';
_0x549d2c['style']['imageRendering']='crisp-edges';
_0x549d2c['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2c66dc,_0x3d3b4c){
_0x3d3b4c['imageSmoothingEnabled']=_0x3d3b4c['msImageSmoothingEnabled']=_0x3d3b4c['mozImageSmoothingEnabled']=_0x3d3b4c['oImageSmoothingEnabled']=!0x0;
_0x2c66dc['style']['imageRendering']='';
_0x2c66dc['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x55e9dd=!0x1;
try{
_0x55e9dd=window['self']!==window['top'],!0x1===_0x55e9dd&&(_0x55e9dd=0x0<window['frames']['length']);

}catch(_0x382c7f){
_0x55e9dd=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x5e6745){
var _0x4de684=_0x5e6745['target']['tagName'];
if(!('INPUT'==_0x4de684||'TEXTAREA'==_0x4de684))if(_0x4de684='keydown'==_0x5e6745['type']?_0x5e6745['keyCode']:0x2==_0x5e6745['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x55e9dd&&0x0>_0x4de684&&window['focus'](),('touchstart'==_0x5e6745['type']||'mousedown'==_0x5e6745['type'])&&this['mousemove'](_0x5e6745),_0x4de684=this['bindings'][_0x4de684])this['actions'][_0x4de684]=!0x0,this['locks'][_0x4de684]||(this['presses'][_0x4de684]=!0x0,this['locks'][_0x4de684]=!0x0),_0x5e6745['stopPropagation'](),_0x5e6745['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x3c890c){
var _0x470cb1=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x1edc5d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1edc5d=ig['system']['canvas']['getBoundingClientRect']());
_0x3c890c=_0x3c890c['touches']?_0x3c890c['touches'][0x0]:_0x3c890c;
this['mouse']['x']=(_0x3c890c['clientX']-_0x1edc5d['left'])/_0x470cb1;
this['mouse']['y']=(_0x3c890c['clientY']-_0x1edc5d['top'])/_0x470cb1;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x400b02){

}
},'keyup':function(_0x4ff908){
var _0x277d72=_0x4ff908['target']['tagName'];
if(!('INPUT'==_0x277d72||'TEXTAREA'==_0x277d72))if(_0x277d72=this['bindings']['keyup'==_0x4ff908['type']?_0x4ff908['keyCode']:0x2==_0x4ff908['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x277d72]=!0x0;
_0x4ff908['stopPropagation']();
_0x4ff908['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x361873){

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
var _0x39f4d7=[{
'ext':'ttf','format':'truetype'
}];
this['fonts']=[];
for(var _0x304a1b in fonts){
var _0x54162c={

};
_0x54162c['name']=fonts[_0x304a1b];
_0x54162c['source']='media/fonts/'+fonts[_0x304a1b];
this['fonts']['push'](_0x54162c);

}if(0x0<this['fonts']['length']){
_0x304a1b=document['createElement']('style');
_0x304a1b['type']='text/css';
for(var _0x54162c='',_0x2d87dd=0x0;
_0x2d87dd<this['fonts']['length'];
_0x2d87dd++){
for(var _0x1df4e4=this['fonts'][_0x2d87dd],_0x54162c=_0x54162c+('@font-face\x20{
font-family:\x20\x27'+_0x1df4e4['name']+'\x27;
src:'),_0x3b9b2e=0x0;
_0x3b9b2e<_0x39f4d7['length'];
_0x3b9b2e++){
var _0x192676=_0x39f4d7[_0x3b9b2e],_0x192676='url(\x27'+_0x1df4e4['source']+'.'+_0x192676['ext']+'\x27)\x20format(\x27'+_0x192676['format']+'\x27)';
_0x3b9b2e<_0x39f4d7['length']-0x1&&(_0x192676+=',');
_0x54162c+=_0x192676;

}_0x54162c+='
}';

}_0x304a1b['appendChild'](document['createTextNode'](_0x54162c));
document['head']['appendChild'](_0x304a1b);

}
},'isValid':function(){
for(var _0x457069=0x0;
_0x457069<this['fonts']['length'];
_0x457069++)if(!this['_isValidName'](this['fonts'][_0x457069]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x399ea4){
return-0x1==_0x399ea4['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x571567,_0x25f5a8){
this['onload']=_0x571567;
this['onerror']=_0x25f5a8;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x37cfcc=[],_0x117a2f=0x0;
_0x117a2f<this['fontInfo']['fonts']['length'];
_0x117a2f++){
var _0x75b53e=new FontFaceObserver(this['fontInfo']['fonts'][_0x117a2f]['name']);
_0x37cfcc['push'](_0x75b53e['load']());

}Promise['all'](_0x37cfcc)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x1613ac,_0x503f95,_0xeafd78,_0x17fc3e){
if(this['JQUERYAVAILABLE'])_0x1613ac['on'](_0x503f95,_0xeafd78);
else _0x1613ac['addEventListener'](_0x503f95,_0xeafd78,_0x17fc3e);

},'create':function(_0x55b287){
return this['JQUERYAVAILABLE']?$('<'+_0x55b287+'>'):ig['$new'](_0x55b287);

},'getElementByClass':function(_0x3ef830){
return this['JQUERYAVAILABLE']?$('.'+_0x3ef830):document['getElementsByClassName'](_0x3ef830);

},'getElementById':function(_0x496385){
return this['JQUERYAVAILABLE']?0x0<$(_0x496385)['length']?$(_0x496385):null:ig['$'](_0x496385);

},'appendChild':function(_0x5a6b3b,_0x3d7a11){
this['JQUERYAVAILABLE']?_0x5a6b3b['append'](_0x3d7a11):_0x5a6b3b['appendChild'](_0x3d7a11);

},'appendToBody':function(_0x138a30){
this['JQUERYAVAILABLE']?$('body')['append'](_0x138a30):document['body']['appendChild'](_0x138a30);

},'resize':function(_0x444ae9,_0x4a9195,_0x197c03){
if(this['JQUERYAVAILABLE'])_0x444ae9['width'](_0x4a9195['toFixed'](0x2)),_0x444ae9['height'](_0x197c03['toFixed'](0x2));
else{
var _0x4ffa39=_0x444ae9['style']['visibility'];
_0x4a9195='width:'+_0x4a9195['toFixed'](0x2)+'px;
\x20height:'+_0x197c03['toFixed'](0x2)+'px;
';
this['attr'](_0x444ae9,'style',_0x4a9195);
_0x444ae9['style']['visibility']=_0x4ffa39;

}
},'resizeOffsetLeft':function(_0x535b91,_0xab6d11,_0x476ea7,_0x2047d3){
if(this['JQUERYAVAILABLE'])_0x535b91['width'](_0xab6d11['toFixed'](0x2)),_0x535b91['height'](_0x476ea7['toFixed'](0x2)),_0x535b91['css']('left',_0x2047d3);
else{
var _0x243ca2=_0x535b91['style']['visibility'];
_0xab6d11='width:'+_0xab6d11['toFixed'](0x2)+'px;
\x20height:'+_0x476ea7['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2047d3['toFixed'](0x2)+'px;
';
this['attr'](_0x535b91,'style',_0xab6d11);
_0x535b91['style']['visibility']=_0x243ca2;

}
},'resizeOffset':function(_0x7bc4ac,_0x278006,_0x1495a,_0x37bc79,_0xc1a903){
if(this['JQUERYAVAILABLE'])_0x7bc4ac['width'](_0x278006['toFixed'](0x2)),_0x7bc4ac['height'](_0x1495a['toFixed'](0x2)),_0x7bc4ac['css']('left',_0x37bc79),_0x7bc4ac['css']('top',_0xc1a903);
else{
var _0x123518=_0x7bc4ac['style']['visibility'];
_0x278006='width:'+_0x278006['toFixed'](0x2)+'px;
\x20height:'+_0x1495a['toFixed'](0x2)+'px;
\x20left:\x20'+_0x37bc79['toFixed'](0x2)+'px;
\x20top:\x20'+_0xc1a903['toFixed'](0x2)+'px;
';
this['attr'](_0x7bc4ac,'style',_0x278006);
_0x7bc4ac['style']['visibility']=_0x123518;

}
},'css':function(_0x4c486c,_0x55a7f4){
if(this['JQUERYAVAILABLE'])_0x4c486c['css'](_0x55a7f4);
else{
var _0x396a2b='',_0x485a2f;
for(_0x485a2f in _0x55a7f4)_0x396a2b+=_0x485a2f+':'+_0x55a7f4[_0x485a2f]+';
';
this['attr'](_0x4c486c,'style',_0x396a2b);

}
},'getOffsets':function(_0x359a63){
return this['JQUERYAVAILABLE']?(_0x359a63=_0x359a63['offset'](),{
'left':_0x359a63['left'],'top':_0x359a63['top']
}):{
'left':_0x359a63['offsetLeft'],'top':_0x359a63['offsetTop']
};

},'attr':function(_0x121b63,_0x19f8cc,_0x1fe02f){
if('undefined'===typeof _0x1fe02f)return this['JQUERYAVAILABLE']?_0x121b63['attr'](_0x19f8cc):_0x121b63['getAttribute'](_0x19f8cc);
this['JQUERYAVAILABLE']?_0x121b63['attr'](_0x19f8cc,_0x1fe02f):_0x121b63['setAttribute'](_0x19f8cc,_0x1fe02f);

},'show':function(_0x13c605){
_0x13c605&&'undefined'!==typeof _0x13c605&&(this['JQUERYAVAILABLE']?(_0x13c605['show'](),_0x13c605['css']('visibility','visible')):_0x13c605&&(_0x13c605['style']?_0x13c605['style']['visibility']='visible':_0x13c605[0x0]&&(_0x13c605[0x0]['style']['visibility']='visible')));

},'hide':function(_0x4a0a71){
_0x4a0a71&&'undefined'!==typeof _0x4a0a71&&(this['JQUERYAVAILABLE']?(_0x4a0a71['hide'](),_0x4a0a71['css']('visibility','hidden')):_0x4a0a71&&(_0x4a0a71['style']?_0x4a0a71['style']['visibility']='hidden':_0x4a0a71[0x0]&&(_0x4a0a71[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x5f5d0a){
for(var _0xbf51f5=window['location']['search']['substring'](0x1)['split']('&'),_0xb908a1=0x0;
_0xb908a1<_0xbf51f5['length'];
_0xb908a1++){
var _0x20daef=_0xbf51f5[_0xb908a1]['match'](/([^=]+?)=(.+)/);
if(_0x20daef&&decodeURIComponent(_0x20daef[0x1])==_0x5f5d0a)return decodeURIComponent(_0x20daef[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x246b8a=this['getQueryVariable']('device');
if(_0x246b8a)switch(_0x246b8a){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x4aaec6=this['getQueryVariable']('force-rotate');
if(_0x4aaec6)switch(_0x4aaec6){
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
Vector2=function(_0x228583,_0x2abff6){
this['x']=_0x228583||0x0;
this['y']=_0x2abff6||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x511df6){
typeof _0x511df6===this['valType']&&(this['y']=_0x511df6);
return this['y'];

},'col':function(_0x3c5ea6){
typeof _0x3c5ea6===this['valType']&&(this['x']=_0x3c5ea6);
return this['x'];

},'add':function(_0x4a92a){
_0x4a92a instanceof Vector2?(this['x']+=_0x4a92a['x'],this['y']+=_0x4a92a['y']):(this['x']+=_0x4a92a,this['y']+=_0x4a92a);
return this;

},'sub':function(_0x4897ff){
_0x4897ff instanceof Vector2?(this['x']-=_0x4897ff['x'],this['y']-=_0x4897ff['y']):(this['x']-=_0x4897ff,this['y']-=_0x4897ff);
return this;

},'mul':function(_0x16e449){
_0x16e449 instanceof Vector2?(this['x']*=_0x16e449['x'],this['y']*=_0x16e449['y']):(this['x']*=_0x16e449,this['y']*=_0x16e449);
return this;

},'div':function(_0x101cad){
_0x101cad instanceof Vector2?(0x0!=_0x101cad['x']&&(this['x']/=_0x101cad['x']),0x0!=_0x101cad['y']&&(this['y']/=_0x101cad['y'])):0x0!=_0x101cad&&(this['x']/=_0x101cad,this['y']/=_0x101cad);
return this;

},'equals':function(_0x5955f3){
return this['x']==_0x5955f3['x']&&this['y']==_0x5955f3['y'];

},'dot':function(_0x32e66a){
return this['x']*_0x32e66a['x']+this['y']*_0x32e66a['y'];

},'cross':function(_0x3abdd5){
return this['x']*_0x3abdd5['y']-this['y']*_0x3abdd5['x'];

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

},'angleTo':function(_0x52b954){
return Math['acos'](this['dot'](_0x52b954)/(this['length']()*_0x52b954['length']()));

},'toArray':function(_0x49d972){
return[this['x'],this['y']]['slice'](0x0,_0x49d972||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x58b260,_0xcf33eb){
this['x']=_0x58b260;
this['y']=_0xcf33eb;
return this;

},'unit':function(){
var _0x53f67b=this['length']();
if(0x0<_0x53f67b)return new Vector2(this['x']/_0x53f67b,this['y']/_0x53f67b);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x13322f=this['x'];
this['x']=-this['y'];
this['y']=_0x13322f;
return this;

},'turnLeft':function(){
var _0x95bbda=this['x'];
this['x']=this['y'];
this['y']=-_0x95bbda;
return this;

},'rotate':function(_0x360a57){
var _0x275f63=this['clone']();
this['x']=_0x275f63['x']*Math['cos'](_0x360a57)-_0x275f63['y']*Math['sin'](_0x360a57);
this['y']=_0x275f63['x']*Math['sin'](_0x360a57)+_0x275f63['y']*Math['cos'](_0x360a57);
return this;

}
};
Vector2['negative']=function(_0x1d417){
return new Vector2(-_0x1d417['x'],-_0x1d417['y']);

};
Vector2['add']=function(_0x281886,_0x416096){
return _0x416096 instanceof Vector2?new Vector2(_0x281886['x']+_0x416096['x'],_0x281886['y']+_0x416096['y']):new Vector2(_0x281886['x']+v,_0x281886['y']+v);

};
Vector2['subtract']=function(_0x964847,_0x50b52e){
return _0x50b52e instanceof Vector2?new Vector2(_0x964847['x']-_0x50b52e['x'],_0x964847['y']-_0x50b52e['y']):new Vector2(_0x964847['x']-v,_0x964847['y']-v);

};
Vector2['multiply']=function(_0x4ecb1c,_0x192010){
return _0x192010 instanceof Vector2?new Vector2(_0x4ecb1c['x']*_0x192010['x'],_0x4ecb1c['y']*_0x192010['y']):new Vector2(_0x4ecb1c['x']*v,_0x4ecb1c['y']*v);

};
Vector2['divide']=function(_0x10c846,_0x3dc2e3){
return _0x3dc2e3 instanceof Vector2?new Vector2(_0x10c846['x']/_0x3dc2e3['x'],_0x10c846['y']/_0x3dc2e3['y']):new Vector2(_0x10c846['x']/v,_0x10c846['y']/v);

};
Vector2['equals']=function(_0x143486,_0x9fadf1){
return _0x143486['x']==_0x9fadf1['x']&&_0x143486['y']==_0x9fadf1['y'];

};
Vector2['dot']=function(_0x49096e,_0x9ec8d4){
return _0x49096e['x']*_0x9ec8d4['x']+_0x49096e['y']*_0x9ec8d4['y'];

};
Vector2['cross']=function(_0x3bd8cd,_0x182f87){
return _0x3bd8cd['x']*_0x182f87['y']-_0x3bd8cd['y']*_0x182f87['x'];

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
},'init':function(_0x16da45){
this['domHandler']=_0x16da45;
if('undefined'===typeof _0x16da45)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x3366b5=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x3366b5['x'],this['mobile']['actualSize']['y']/_0x3366b5['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x5e0226=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x5e0226=_0x5e0226['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x3366b5['x']*_0x5e0226;
this['mobile']['actualSize']['y']=_0x3366b5['y']*_0x5e0226;
this['scaleRatioMultiplier']['x']=_0x5e0226;
this['scaleRatioMultiplier']['y']=_0x5e0226;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x3366b5=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x3366b5['x'],this['desktop']['actualSize']['y']/_0x3366b5['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x5e0226=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x5e0226=_0x5e0226['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x3366b5['x']*_0x5e0226,this['desktop']['actualSize']['y']=_0x3366b5['y']*_0x5e0226,this['scaleRatioMultiplier']['x']=_0x5e0226,this['scaleRatioMultiplier']['y']=_0x5e0226);

},'resizeLayers':function(){
for(var _0x425d7e=0x0;
_0x425d7e<this['coreDivsToResize']['length'];
_0x425d7e++){
var _0x468eab=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x425d7e]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x38f96a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x3825de=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x38f96a&&(_0x38f96a=0x0);
0x0>_0x3825de&&(_0x3825de=0x0);
ig['domHandler']['resizeOffset'](_0x468eab,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x38f96a,_0x3825de);
var _0x462d0b=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x468eab,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x462d0b=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x38f96a=Math['min'](_0x462d0b['x'],_0x462d0b['y']),_0x462d0b=this['mobile']['actualResolution']['y']*_0x38f96a,_0x611ebb=this['mobile']['actualResolution']['x']*_0x38f96a,_0x38f96a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x462d0b/0x2),_0x3825de=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x611ebb/0x2);
0x0>_0x38f96a&&(_0x38f96a=0x0);
0x0>_0x3825de&&(_0x3825de=0x0);
ig['domHandler']['resizeOffset'](_0x468eab,Math['floor'](_0x462d0b),Math['floor'](_0x611ebb),_0x38f96a,_0x3825de);

}
}else ig['domHandler']['resize'](_0x468eab,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x468eab,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x38f96a=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3825de=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x38f96a&&(_0x38f96a=0x0),0x0>_0x3825de&&(_0x3825de=0x0),ig['domHandler']['resizeOffset'](_0x468eab,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x38f96a,_0x3825de));

}for(var _0x3a810e in this['adsToResize'])_0x425d7e=ig['domHandler']['getElementById']('#'+_0x3a810e),_0x468eab=ig['domHandler']['getElementById']('#'+_0x3a810e+'-Box'),_0x462d0b=(window['innerWidth']-this['adsToResize'][_0x3a810e]['box-width'])/0x2+'px',_0x38f96a=(window['innerHeight']-this['adsToResize'][_0x3a810e]['box-height'])/0x2+'px',_0x425d7e&&ig['domHandler']['css'](_0x425d7e,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x468eab&&ig['domHandler']['css'](_0x468eab,{
'left':_0x462d0b,'top':_0x38f96a
});
_0x425d7e=ig['domHandler']['getElementById']('#canvas');
_0x468eab=ig['domHandler']['getOffsets'](_0x425d7e);
_0x425d7e=_0x468eab['left'];
_0x468eab=_0x468eab['top'];
_0x462d0b=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x3a810e in this['dynamicClickableEntityDivs']){
_0x38f96a=ig['domHandler']['getElementById']('#'+_0x3a810e);
if(ig['ua']['mobile']){
var _0x611ebb=this['dynamicClickableEntityDivs'][_0x3a810e]['entity_pos_x'],_0x41f0e7=this['dynamicClickableEntityDivs'][_0x3a810e]['entity_pos_y'],_0x4076af=this['dynamicClickableEntityDivs'][_0x3a810e]['width'],_0x3825de=this['dynamicClickableEntityDivs'][_0x3a810e]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x611ebb=Math['floor'](_0x425d7e+_0x611ebb*this['scaleRatioMultiplier']['x'])+'px',_0x41f0e7=Math['floor'](_0x468eab+_0x41f0e7*this['scaleRatioMultiplier']['y'])+'px',_0x4076af=Math['floor'](_0x4076af*this['scaleRatioMultiplier']['x'])+'px',_0x3825de=Math['floor'](_0x3825de*this['scaleRatioMultiplier']['y'])+'px'):(_0x611ebb=Math['floor'](_0x611ebb*this['sizeRatio']['x'])+'px',_0x41f0e7=Math['floor'](_0x41f0e7*this['sizeRatio']['y'])+'px',_0x4076af=Math['floor'](_0x4076af*this['sizeRatio']['x'])+'px',_0x3825de=Math['floor'](_0x3825de*this['sizeRatio']['y'])+'px');

}else _0x611ebb=this['dynamicClickableEntityDivs'][_0x3a810e]['entity_pos_x'],_0x41f0e7=this['dynamicClickableEntityDivs'][_0x3a810e]['entity_pos_y'],_0x4076af=this['dynamicClickableEntityDivs'][_0x3a810e]['width'],_0x3825de=this['dynamicClickableEntityDivs'][_0x3a810e]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x611ebb=Math['floor'](_0x611ebb*this['sizeRatio']['x'])+'px',_0x41f0e7=Math['floor'](_0x41f0e7*this['sizeRatio']['y'])+'px',_0x4076af=Math['floor'](_0x4076af*this['sizeRatio']['x'])+'px',_0x3825de=Math['floor'](_0x3825de*this['sizeRatio']['y'])+'px'):(_0x611ebb=Math['floor'](_0x425d7e+_0x611ebb*this['scaleRatioMultiplier']['x'])+'px',_0x41f0e7=Math['floor'](_0x468eab+_0x41f0e7*this['scaleRatioMultiplier']['y'])+'px',_0x4076af=Math['floor'](_0x4076af*this['scaleRatioMultiplier']['x'])+'px',_0x3825de=Math['floor'](_0x3825de*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x38f96a,{
'float':'left','position':'absolute','left':_0x611ebb,'top':_0x41f0e7,'width':_0x4076af,'height':_0x3825de,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x3a810e]['font-size']&&ig['domHandler']['css'](_0x38f96a,{
'font-size':this['dynamicClickableEntityDivs'][_0x3a810e]['font-size']*_0x462d0b+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x1d6dfc=!0x1,_0x1d6dfc=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x495b35=this['domHandler']['getElementById']('#orientate'),_0x226f73=this['domHandler']['getElementById']('#game');
_0x1d6dfc?(this['domHandler']['show'](_0x495b35),this['domHandler']['hide'](_0x226f73),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x226f73),this['domHandler']['hide'](_0x495b35),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x4e4170 in this['adsToResize']){
var _0x1b4c7a=ig['domHandler']['getElementById']('#'+_0x4e4170),_0x17c8e0=ig['domHandler']['getElementById']('#'+_0x4e4170+'-Box'),_0x5d03f2=(window['innerWidth']-this['adsToResize'][_0x4e4170]['box-width'])/0x2+'px',_0x399bee=(window['innerHeight']-this['adsToResize'][_0x4e4170]['box-height'])/0x2+'px';
_0x1b4c7a&&ig['domHandler']['css'](_0x1b4c7a,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x17c8e0&&ig['domHandler']['css'](_0x17c8e0,{
'left':_0x5d03f2,'top':_0x399bee
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x4cd30c){
_0x4cd30c['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x2d296a){
_0x2d296a['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x1ea2bd){
_0x1ea2bd['preventDefault']();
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
document['ontouchmove']=function(_0x31fa7a){
window['scrollTo'](0x0,0x1);
_0x31fa7a['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x59e1d3=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x27b093='ontouchstart'in document['documentElement'];
if(_0x59e1d3&&_0x27b093){
var _0x454c3d=_0x59e1d3=!0x1,_0x3419c3=0x0,_0x437226=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x59e1d3=!0x0);

}catch(_0x30c42b){

}try{
if(_0x59e1d3)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x134215){

}_0x59e1d3=document['head']||document['body'];
_0x27b093=document['createElement']('style');
_0x27b093['type']='text/css';
_0x27b093['styleSheet']?_0x27b093['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x27b093['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x59e1d3['appendChild'](_0x27b093);
try{
addEventListener('test',null,{
get 'passive'(){
_0x454c3d=!0x0;

}
});

}catch(_0x24309f){

}document['addEventListener']('touchstart',function(_0x132713){
0x1===_0x132713['touches']['length']&&(_0x3419c3=_0x132713['touches'][0x0]['clientY'],_0x437226=0x0===window['pageYOffset']);

},!!_0x454c3d&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x27c18d){
var _0x37086a;
if(_0x37086a=_0x437226){
_0x437226=!0x1;
_0x37086a=_0x27c18d['touches'][0x0]['clientY'];
var _0x567ee5=_0x37086a-_0x3419c3;
_0x37086a=(_0x3419c3=_0x37086a,0x0<_0x567ee5);

}if(_0x37086a)return _0x27c18d['preventDefault']();

},!!_0x454c3d&&{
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
},'run':function(_0x5b7d2d,_0x3a1a9d){
if(this['apiAvailable'][_0x5b7d2d])this['apiAvailable'][_0x5b7d2d](_0x3a1a9d);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x3a1ccf){
this['debug']&&console['log']('play\x20sound\x20',_0x3a1ccf);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x186e29){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x186e29?this['stayMuteFlag']=!0x0:_0x186e29&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x41dff4){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x41dff4?this['stayMuteFlag']=!0x1:_0x41dff4&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x49c7f0,_0x5a8d1c){
this['parent'](_0x49c7f0,_0x5a8d1c);
for(var _0x19c6af in _0x49c7f0)this['soundList'][_0x19c6af]=_0x19c6af,ig['music']['add'](_0x49c7f0[_0x19c6af]['path']+'.*',_0x19c6af);
_0x5a8d1c&&_0x5a8d1c['loop']&&(ig['music']['loop']=_0x5a8d1c['loop']);

},'play':function(_0x161dff){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x161dff?ig['music']['play'](_0x161dff):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x28c81f){
console['log']('impactmusic:',_0x28c81f);
ig['music']['volume']=0x0>_0x28c81f?0x0:isNaN(_0x28c81f)?0x1:0x1<_0x28c81f?0x1:_0x28c81f;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x352c9f){
this['parent'](_0x352c9f);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x34b95c){
this['parent'](_0x34b95c);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x21baaa,_0x4ee0d0){
this['parent'](_0x21baaa,_0x4ee0d0);
for(var _0x3fe094 in _0x21baaa){
var _0x2029e4=new ig['Sound'](_0x21baaa[_0x3fe094]['path']+'.*');
this['soundList'][_0x3fe094]=_0x2029e4;

}
},'play':function(_0x11fb1f){
this['stayMuteFlag']||('object'===typeof _0x11fb1f?(console['log'](_0x11fb1f+'\x20exists'),_0x11fb1f['play']()):'string'===typeof _0x11fb1f&&this['soundList'][_0x11fb1f]['play']());

},'stop':function(_0xcf4f85){
this['parent'](_0xcf4f85);
_0xcf4f85['stop']();

},'volume':function(_0x13b4d9){
ig['soundManager']['volume']=0x0>_0x13b4d9?0x0:isNaN(_0x13b4d9)?0x1:0x1<_0x13b4d9?0x1:_0x13b4d9;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x3537cb){
this['parent'](_0x3537cb);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x443513){
this['parent'](_0x443513);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x5b086b,_0xa004df){
this['parent'](_0x5b086b,_0xa004df);
for(var _0x4d61fa in _0x5b086b){
var _0x5fbd72=_0x5b086b[_0x4d61fa]['path'],_0x5fbd72=new Howl({
'src':[_0x5fbd72+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5fbd72+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x4d61fa]=_0x5fbd72;

}
},'play':function(_0x169474){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x169474?_0x169474['play']():'string'===typeof _0x169474&&this['soundList'][_0x169474]['play']());

},'stop':function(_0x1d8808){
this['parent'](_0x1d8808);
'object'===typeof _0x1d8808?_0x1d8808['stop']():'string'===typeof _0x1d8808&&this['soundList'][_0x1d8808]['stop']();

},'volume':function(_0x4daaf0){
for(var _0x78add0 in this['soundList']){
if(0x0>_0x4daaf0){
this['soundList'][_0x78add0]['volume'](0x0);
break;

}isNaN(_0x4daaf0)?this['soundList'][_0x78add0]['volume'](0x1):0x1<_0x4daaf0?this['soundList'][_0x78add0]['volume'](0x1):this['soundList'][_0x78add0]['volume'](_0x4daaf0);

}
},'getVolume':function(){
for(var _0x5e4eea in this['soundList'])return this['soundList'][_0x5e4eea]['volume']();

},'mute':function(_0x427346){
this['parent'](_0x427346);
Howler['mute'](!0x0);

},'unmute':function(_0xeb4bf2){
this['parent'](_0xeb4bf2);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x222acf,_0x5362f6){
this['parent'](_0x222acf,_0x5362f6);
for(var _0x2079e9 in _0x222acf){
var _0xba6132=_0x222acf[_0x2079e9]['path'],_0xba6132=new Howl({
'src':[_0xba6132+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xba6132+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x2079e9]=_0xba6132;

}
},'play':function(_0x4c1c88){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x4c1c88)this['bgmPlaying']=!0x0,_0x4c1c88['play']();
else if('string'===typeof _0x4c1c88)this['bgmPlaying']=!0x0,this['soundList'][_0x4c1c88]['play']();
else for(var _0x10ce75 in this['soundList']){
this['soundList'][_0x10ce75]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x26f734){
this['parent'](_0x26f734);
if(this['bgmPlaying']){
for(var _0x395524 in this['soundList'])this['soundList'][_0x395524]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x43ac7d){
console['log']('howler',_0x43ac7d);
for(var _0x16ad67 in this['soundList']){
if(0x0>_0x43ac7d){
this['soundList'][_0x16ad67]['volume'](0x0);
break;

}isNaN(_0x43ac7d)?this['soundList'][_0x16ad67]['volume'](0x1):0x1<_0x43ac7d?this['soundList'][_0x16ad67]['volume'](0x1):this['soundList'][_0x16ad67]['volume'](_0x43ac7d);

}
},'getVolume':function(){
for(var _0x131e3e in this['soundList'])return this['soundList'][_0x131e3e]['volume']();

},'mute':function(_0x3e2b61){
this['parent'](_0x3e2b61);
Howler['mute'](!0x0);

},'unmute':function(_0x245b54){
this['parent'](_0x245b54);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x5454c7,_0x5711e4){
this['parent'](_0x5454c7,_0x5711e4);
for(var _0x4e9f23 in _0x5454c7){
this['soundList'][_0x4e9f23]=_0x4e9f23;
var _0x86af03=_0x5454c7[_0x4e9f23]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x86af03+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x86af03+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x5454c7[_0x4e9f23]['startMp3'],'end':_0x5454c7[_0x4e9f23]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x279f14){
console['log']('jukebox:',_0x279f14);
0x0>=_0x279f14?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x279f14)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x279f14?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x279f14);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x49c38a){
this['parent'](_0x49c38a);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x254a5f){
this['parent'](_0x254a5f);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0xa45f3f){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x33055a){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x522c4b){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0xa45f3f));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0xa45f3f,this['initWebAudio'](_0xa45f3f));

},'initWebAudio':function(_0xe602f5){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x1bd5c9='start',_0x3b0107='stop',_0x2e89b6=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x2e89b6['start']&&(_0x1bd5c9='noteOn');
this['webaudio']['compatibility']['start']=_0x1bd5c9;
'function'!==typeof _0x2e89b6['stop']&&(_0x3b0107='noteOff');
this['webaudio']['compatibility']['stop']=_0x3b0107;
for(var _0x3fbb20 in _0xe602f5){
this['soundList'][_0x3fbb20]=_0x3fbb20;
var _0x3b0107=_0xe602f5[_0x3fbb20]['path'],_0x1bd5c9=_0x3b0107+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x4e2db9=_0x3b0107+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x4e2db9=_0x1bd5c9):(_0x3b0107=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3b0107['indexOf']('safari')&&-0x1>=_0x3b0107['indexOf']('chrome')&&(_0x4e2db9=_0x1bd5c9),_0x3b0107['indexOf']('win64')&&(_0x4e2db9=_0x1bd5c9));
var _0x1e8237=new XMLHttpRequest();
_0x1e8237['open']('GET',_0x4e2db9,!0x0);
_0x1e8237['responseType']='arraybuffer';
_0x1e8237['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x1e8237['response'],function(_0x42364b){
this['webaudio']['buffer']=_0x42364b;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x4e2db9+'\x22.');

});

}['bind'](this);
_0x1e8237['send']();
if(0x4==_0x1e8237['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0xe2ca07){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0xe602f5));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x4dcd8d=function(){
var _0xf2f763=webaudio['context'],_0x504cba=_0xf2f763['createBuffer'](0x1,0x1,0x5622),_0x4dad84=_0xf2f763['createBufferSource']();
_0x4dad84['buffer']=_0x504cba;
_0x4dad84['connect'](_0xf2f763['destination']);
'undefined'===typeof _0x4dad84['start']?_0x4dad84['noteOn'](0x0):_0x4dad84['start'](0x0);
setTimeout(function(){
(_0x4dad84['playbackState']===_0x4dad84['PLAYING_STATE']||_0x4dad84['playbackState']===_0x4dad84['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x4dcd8d,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x4dcd8d,!0x1);

}
},'initHTML5Audio':function(_0x171754){
if(this['useHTML5Audio']&&this['audio']){
var _0xda053b=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0xda053b['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0xda053b['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xda053b['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xda053b['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xda053b['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0xda053b['canPlayType']('audio/x-m4a;
')||_0xda053b['canPlayType']('audio/m4a;
')||_0xda053b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xda053b['canPlayType']('audio/x-mp4;
')||_0xda053b['canPlayType']('audio/mp4;
')||_0xda053b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xda053b['canPlayType']('audio/webm;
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
for(var _0x293f6a in _0x171754){
this['soundList'][_0x293f6a]=_0x293f6a;
var _0x27139f=_0x171754[_0x293f6a]['path'],_0xda053b=_0x27139f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x27139f=_0x27139f+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x6765d1=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x6765d1=_0xda053b:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x6765d1=_0x27139f);
if(_0x6765d1){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x6765d1=_0x27139f):(_0x171754=navigator['userAgent']['toLowerCase'](),-0x1!=_0x171754['indexOf']('safari')&&-0x1>=_0x171754['indexOf']('chrome')&&(_0x6765d1=_0x27139f));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x6765d1;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x6765d1;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x5a4ad7=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x5a4ad7,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x5a4ad7,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x425418,_0x2798ba){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x2798ba&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x313a13='start',_0x251a1c='stop',_0x59d2cd=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x59d2cd['start']&&(_0x313a13='noteOn');
this['webaudio']['compatibility']['start']=_0x313a13;
'function'!==typeof _0x59d2cd['stop']&&(_0x251a1c='noteOff');
this['webaudio']['compatibility']['stop']=_0x251a1c;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x2b7ab1){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x425418||isNaN(_0x425418))_0x425418=0x0,this['pausedTime']&&(_0x425418=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x425418,this['webaudio']['buffer']['duration']-_0x425418),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x425418));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x425418);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x4fd644=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x425418)&&(_0x425418=0x0,this['pausedTime']&&(_0x425418=this['pausedTime'])),_0x313a13=this['_duration']-_0x425418,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x12d70f=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x12d70f;

}this['play']();

}['bind'](this),0x3e8*_0x313a13+this['playDelay']),0x4===_0x4fd644['readyState']||!_0x4fd644['readyState']&&navigator['isCocoonJS'])_0x4fd644['readyState']=0x4,_0x4fd644['currentTime']=_0x425418,_0x4fd644['muted']=this['muteFlag']||_0x4fd644['muted'],_0x4fd644['volume']=this['_volume'],setTimeout(function(){
_0x4fd644['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x140c42=function(){
typeof('function'==this['play'])&&(this['play'](),_0x4fd644['removeEventListener']('canplaythrough',_0x140c42,!0x1));

}['bind'](this);
_0x4fd644['addEventListener']('canplaythrough',_0x140c42,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x5502c1=this['audio'];
0x4==_0x5502c1['readyState']&&(this['pausedTime']=_0x5502c1['currentTime'],_0x5502c1['currentTime']=0x0,_0x5502c1['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x52b8ec){
if(isNaN(_0x52b8ec)||null==_0x52b8ec)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x52b8ec,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x571a5d){
this['parent'](_0x571a5d);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x2e966d){
this['parent'](_0x2e966d);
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

},'muteSFX':function(_0x110365){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x110365);

},'muteBGM':function(_0x42d502){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x42d502);

},'unmuteSFX':function(_0x5c9c93){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x5c9c93);

},'unmuteBGM':function(_0x3b7899){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x3b7899);

},'muteAll':function(_0x8414fa){
this['muteSFX'](_0x8414fa);
this['muteBGM'](_0x8414fa);

},'unmuteAll':function(_0x202541){
this['unlockWebAudio']();
this['unmuteSFX'](_0x202541);
this['unmuteBGM'](_0x202541);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x192e70;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x3e8c90=this['bgmPlayer']['jukeboxPlayer'];
if(_0x3e8c90){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x192e70=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x1b4297=0.1;
ig['ua']['mobile']&&(_0x1b4297=0.115,ig['ua']['android']&&(_0x1b4297=0.45,_0x192e70&&(_0x1b4297=0.3)));
_0x3e8c90['settings']['spritemap']['music']&&(_0x192e70=_0x3e8c90['settings']['spritemap']['music']['end']-_0x1b4297,_0x3e8c90['getCurrentTime']()>=_0x192e70&&(_0x192e70=_0x3e8c90['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x3e8c90['play'](_0x192e70,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1b4297)):_0x3e8c90['setCurrentTime'](_0x192e70)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x192e70=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x1b4297=0.1,ig['ua']['mobile']&&(_0x1b4297=0.115,ig['ua']['android']&&(_0x1b4297=0.45,_0x192e70&&(_0x1b4297=0.3))),_0x3e8c90=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x3e8c90=0.05),ig['music']['currentTrack']&&(_0x192e70=ig['music']['currentTrack']['duration']-_0x1b4297,ig['music']['currentTrack']['currentTime']>=_0x192e70&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x3e8c90,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1b4297)):ig['music']['currentTrack']['currentTime']=_0x3e8c90)));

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
var _0xaae627=null;
this['browserPrefixes']['forEach'](function(_0x445be9){
if(this['getHiddenPropertyName'](_0x445be9)in document)return _0xaae627=_0x445be9;

}['bind'](this));
return _0xaae627;

},'getHiddenPropertyName':function(_0x52c5ec){
return _0x52c5ec?_0x52c5ec+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x2f9fcb){
return(_0x2f9fcb?_0x2f9fcb:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x78030c){
return _0x78030c?_0x78030c+'VisibilityState':'visibilityState';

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

},'focus':function(_0x1c0e8d){
window['focus']&&_0x1c0e8d&&window['focus']();

},'handleDelayedEvent':function(_0x4bc4f5){
if(!this['hasView']()||'pause'===_0x4bc4f5['type']||'pageHide'===_0x4bc4f5['type']||'blur'===_0x4bc4f5['type']||'focusout'===_0x4bc4f5['type']){
if('blur'===_0x4bc4f5['type']||'focusout'===_0x4bc4f5['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x4bc4f5);

}if('focus'===_0x4bc4f5['type']||'focusin'===_0x4bc4f5['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x4bc4f5);

},'startDelayedEventHandler':function(_0x112a39){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x164f72){
this['handleDelayedEvent'](_0x164f72);

}['bind'](this,_0x112a39),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x112a39):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0xf76ecd){
this['handleDelayedEvent'](_0xf76ecd);

}['bind'](this,_0x112a39),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x112a39):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x7e84b5){
this['handleDelayedEvent'](_0x7e84b5);

}['bind'](this,_0x112a39),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x112a39);

},'onChange':function(_0x582068){
this['startDelayedEventHandler'](_0x582068);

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

},'isSet':function(_0x59948b){
return null!==this['get'](_0x59948b);

},'initUnset':function(_0x175bbf,_0x273531){
null===this['get'](_0x175bbf)&&this['set'](_0x175bbf,_0x273531);

},'get':function(_0x4b5a0e){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4b5a0e));

}catch(_0x4336aa){
return window['localStorage']['getItem'](_0x4b5a0e);

}
},'getInt':function(_0x2b5a1b){
return~~this['get'](_0x2b5a1b);

},'getFloat':function(_0x4a9c6b){
return parseFloat(this['get'](_0x4a9c6b));

},'getBool':function(_0x3a57ef){
return!!this['get'](_0x3a57ef);

},'key':function(_0x184d11){
return this['isCapable']()?window['localStorage']['key'](_0x184d11):null;

},'set':function(_0x35508d,_0x1f87bf){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x35508d,JSON['stringify'](_0x1f87bf));

}catch(_0x49c67a){
console['log'](_0x49c67a);

}
},'setHighest':function(_0x4223ec,_0xe069a5){
_0xe069a5>this['getFloat'](_0x4223ec)&&this['set'](_0x4223ec,_0xe069a5);

},'remove':function(_0x30b009){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x30b009);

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
for(var _0x38078b in this['bindings']){
this[_0x38078b]=_0x38078b;
for(var _0x54fd07=0x0;
_0x54fd07<this['bindings'][_0x38078b]['length'];
_0x54fd07++)ig['input']['bind'](this['bindings'][_0x38078b][_0x54fd07],_0x38078b);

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
for(var _0x2f6124 in this['bindings']){
this[_0x2f6124]=_0x2f6124;
for(var _0x1ee5c1=0x0;
_0x1ee5c1<this['bindings'][_0x2f6124]['length'];
_0x1ee5c1++)ig['input']['bind'](this['bindings'][_0x2f6124][_0x1ee5c1],_0x2f6124);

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
var _0x4efa9d=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x4efa9d&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x4efa9d;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x21d085){
return'object'==typeof _0x21d085?_0x21d085['pressed']:0x1==_0x21d085;

},'buttonDown':function(_0x5e5d33){
if(_0x5e5d33=this['bindings'][_0x5e5d33])this['states'][_0x5e5d33]=!0x0,this['downLocks'][_0x5e5d33]||(this['presses'][_0x5e5d33]=!0x0,this['downLocks'][_0x5e5d33]=!0x0);

},'buttonUp':function(_0x298b89){
if((_0x298b89=this['bindings'][_0x298b89])&&this['downLocks'][_0x298b89]&&!this['upLocks'][_0x298b89])this['states'][_0x298b89]=!0x1,this['releases'][_0x298b89]=!0x0,this['upLocks'][_0x298b89]=!0x0;

},'clearPressed':function(){
for(var _0x2618aa in this['releases'])this['states'][_0x2618aa]=!0x1,this['downLocks'][_0x2618aa]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x232468,_0x4b62ea){
this['bindings'][_0x232468]=_0x4b62ea;

},'unbind':function(_0x46e24e){
this['releases'][this['bindings'][_0x46e24e]]=!0x0;
this['bindings'][_0x46e24e]=null;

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

},'state':function(_0x1566cb){
return this['states'][_0x1566cb];

},'pressed':function(_0x98bad5){
return this['presses'][_0x98bad5];

},'released':function(_0x33ff4d){
return this['releases'][_0x33ff4d];

},'clamp':function(_0x132c4f,_0x59cca6,_0x170afc){
return _0x132c4f<_0x59cca6?_0x59cca6:_0x132c4f>_0x170afc?_0x170afc:_0x132c4f;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x196e38 in this['bindings']){
for(var _0x36c71a=!0x1,_0x5612a9=0x0;
_0x5612a9<this['list']['length'];
_0x5612a9++){
var _0x5a0e68=this['list'][_0x5612a9];
if(_0x5a0e68&&_0x5a0e68['buttons']&&this['buttonPressed'](_0x5a0e68['buttons'][_0x196e38])){
_0x36c71a=!0x0;
break;

}
}_0x36c71a?this['buttonDown'](_0x196e38):this['buttonUp'](_0x196e38);

}for(_0x5612a9=0x0;
_0x5612a9<this['list']['length'];
_0x5612a9++)if((_0x5a0e68=this['list'][_0x5612a9])&&_0x5a0e68['axes']){
_0x196e38=_0x5a0e68['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x36c71a=_0x5a0e68['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x60450e=_0x5a0e68['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x5a0e68=_0x5a0e68['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x196e38)?0x0:_0x196e38;
this['leftStick']['y']+=isNaN(_0x36c71a)?0x0:_0x36c71a;
this['rightStick']['x']+=isNaN(_0x60450e)?0x0:_0x60450e;
this['rightStick']['y']+=isNaN(_0x5a0e68)?0x0:_0x5a0e68;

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
for(var _0x50538d in this['bindings'])for(var _0x412083=0x0;
_0x412083<this['bindings'][_0x50538d]['length'];
_0x412083++)ig['gamepadInput']['bind'](this['bindings'][_0x50538d][_0x412083],_0x50538d);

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
for(var _0x26dabe=[],_0x4882ba=0x0;
_0x4882ba<ig['multitouchInput']['touches']['length'];
_0x4882ba++){
var _0x2ade8d=ig['multitouchInput']['touches'][_0x4882ba];
_0x26dabe['push']({
'x':_0x2ade8d['x'],'y':_0x2ade8d['y']
});

}return _0x26dabe;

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

},'touchmove':function(_0x73a675){
if(ig['ua']['touchDevice']){
var _0x564c2f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1cdd47=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x564c2f=ig['system']['scale']*(_0x564c2f/ ig['system']['realWidth']),_0x1cdd47=ig['system']['scale']*(_0x1cdd47/ ig['system']['realHeight']);
if(_0x73a675['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x73a675['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x205f40={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x205f40=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x23eeb6=0x0;
_0x23eeb6<_0x73a675['touches']['length'];
_0x23eeb6++){
var _0x100465=_0x73a675['touches'][_0x23eeb6];
_0x100465&&this['touches']['push']({
'x':(_0x100465['clientX']-_0x205f40['left'])/_0x564c2f,'y':(_0x100465['clientY']-_0x205f40['top'])/_0x1cdd47
});

}
}else this['windowMove'](_0x73a675);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x53d025){

}
},'touchdown':function(_0x3f23e0){
var _0x367e0d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x32e17c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x367e0d=ig['system']['scale']*(_0x367e0d/ ig['system']['realWidth']),_0x32e17c=ig['system']['scale']*(_0x32e17c/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x3f23e0);
else if(ig['ua']['touchDevice']&&_0x3f23e0['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3f23e0['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x130352={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x130352=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x59a75a=0x0;
_0x59a75a<_0x3f23e0['touches']['length'];
_0x59a75a++){
var _0x1ae74a=_0x3f23e0['touches'][_0x59a75a];
_0x1ae74a&&this['touches']['push']({
'x':(_0x1ae74a['clientX']-_0x130352['left'])/_0x367e0d,'y':(_0x1ae74a['clientY']-_0x130352['top'])/_0x32e17c
});

}
}
},'touchup':function(_0x35f1ab){
var _0x914a5b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x914a5b=ig['system']['scale']*(_0x914a5b/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x35f1ab);
else{
this['lastEventUp']=_0x35f1ab;
var _0x36e8e9={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x36e8e9=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x35f1ab=(_0x35f1ab['changedTouches'][0x0]['clientX']-_0x36e8e9['left'])/_0x914a5b;
for(_0x914a5b=0x0;
_0x914a5b<this['touches']['length'];
_0x914a5b++)this['touches'][_0x914a5b]['x']>=_0x35f1ab-0x28&&this['touches'][_0x914a5b]['x']<=_0x35f1ab+0x28&&this['touches']['splice'](_0x914a5b,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x27d233){

}
},'windowKeyDown':function(_0x79a491){
var _0x4ccf88=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2af505=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4ccf88=ig['system']['scale']*(_0x4ccf88/ ig['system']['realWidth']),_0x2af505=ig['system']['scale']*(_0x2af505/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x2e0d3b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2e0d3b=ig['system']['canvas']['getBoundingClientRect']());
_0x79a491=_0x79a491['changedTouches']?_0x79a491['changedTouches']:[_0x79a491];
for(var _0x2a9ea0=0x0;
_0x2a9ea0<_0x79a491['length'];
++_0x2a9ea0){
for(var _0x22e38d=_0x79a491[_0x2a9ea0],_0x34b0df='undefined'!=typeof _0x22e38d['identifier']?_0x22e38d['identifier']:'undefined'!=typeof _0x22e38d['pointerId']?_0x22e38d['pointerId']:0x1,_0x4bf0cc=(_0x22e38d['clientX']-_0x2e0d3b['left'])/_0x4ccf88,_0x22e38d=(_0x22e38d['clientY']-_0x2e0d3b['top'])/_0x2af505,_0x23deb1=0x0;
_0x23deb1<this['touches']['length'];
++_0x23deb1)this['touches'][_0x23deb1]['identifier']==_0x34b0df&&this['touches']['splice'](_0x23deb1,0x1);
this['touches']['push']({
'x':_0x4bf0cc,'y':_0x22e38d,'identifier':_0x34b0df
});

}for(_0x4ccf88=0x0;
_0x4ccf88<this['touches']['length'];
_0x4ccf88++);

}
},'windowKeyUp':function(_0x510633){
_0x510633='undefined'!=typeof _0x510633['identifier']?_0x510633['identifier']:'undefined'!=typeof _0x510633['pointerId']?_0x510633['pointerId']:0x1;
for(var _0x19f760=0x0;
_0x19f760<this['touches']['length'];
++_0x19f760)this['touches'][_0x19f760]['identifier']==_0x510633&&this['touches']['splice'](_0x19f760,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x30b9c6){

}
},'windowMove':function(_0xe57820){
var _0x586541=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x24d9fd=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x586541=ig['system']['scale']*(_0x586541/ ig['system']['realWidth']),_0x24d9fd=ig['system']['scale']*(_0x24d9fd/ ig['system']['realHeight']),_0x1ef08b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1ef08b=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x2cef77='undefined'!=typeof _0xe57820['identifier']?_0xe57820['identifier']:'undefined'!=typeof _0xe57820['pointerId']?_0xe57820['pointerId']:0x1,_0x2451fd=0x0;
_0x2451fd<this['touches']['length'];
++_0x2451fd)if(this['touches'][_0x2451fd]['identifier']==_0x2cef77){
var _0x12d3cf=(_0xe57820['clientY']-_0x1ef08b['top'])/_0x24d9fd;
this['touches'][_0x2451fd]['x']=(_0xe57820['clientX']-_0x1ef08b['left'])/_0x586541;
this['touches'][_0x2451fd]['y']=_0x12d3cf;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x252601){

}
},'clear':function(){
for(var _0x40e7e4=0x0;
_0x40e7e4<this['released']['length'];
++_0x40e7e4)this['released'][_0x40e7e4]&&(this['released']['splice'](_0x40e7e4,0x1),_0x40e7e4--);

},'pollMultitouch':function(_0x37202c){
!this['multitouchCapable']&&0x1<_0x37202c&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x4036c6,_0x252b73){
for(var _0x184fd6=0x0;
_0x184fd6<_0x252b73['length'];
_0x184fd6++)for(var _0x4fcf49=0x0;
_0x4fcf49<_0x4036c6['length'];
_0x4fcf49++)_0x4036c6[_0x4fcf49]['identifier']===_0x252b73[_0x184fd6]['identifier']&&(_0x4036c6['splice'](_0x4fcf49,0x1),_0x4fcf49--);

},'updateSizeProperties':function(){
var _0x29e8ca=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xd12041=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x29e8ca/ ig['system']['realWidth']);
this['scaleY']=ig['system']['scale']*(_0xd12041/ ig['system']['realHeight']);

},'upgrade':function(_0x3fcd76,_0x5b4eb8,_0x588030){
var _0x5e29b6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5e29b6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4d2cf6=(_0x588030['clientX']-_0x5e29b6['left'])/this['scaleX'],_0x5e29b6=(_0x588030['clientY']-_0x5e29b6['top'])/this['scaleY'],_0x36ccca=0x0;
_0x36ccca<_0x3fcd76['length'];
_0x36ccca++)if(void 0x0!==typeof _0x3fcd76[_0x36ccca]['identifier']&&void 0x0!==typeof _0x588030['identifier']&&_0x588030['identifier']===_0x3fcd76[_0x36ccca]['identifier']){
_0x3fcd76['splice'](_0x36ccca,0x1);
_0x5b4eb8['push']({
'identifier':_0x588030['identifier'],'x':_0x4d2cf6,'y':_0x5e29b6
});
break;

}
},'updateArray':function(_0x5652eb,_0x198025){
var _0x57f02a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x57f02a=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5c90b9=(_0x198025['clientX']-_0x57f02a['left'])/this['scaleX'],_0x57f02a=(_0x198025['clientY']-_0x57f02a['top'])/this['scaleY'],_0x27a676=0x0;
_0x27a676<_0x5652eb['length'];
_0x27a676++)if(void 0x0!==typeof _0x5652eb[_0x27a676]['identifier']&&void 0x0!==typeof _0x198025['identifier']&&_0x198025['identifier']===_0x5652eb[_0x27a676]['identifier']){
_0x5652eb[_0x27a676]['x']=_0x5c90b9;
_0x5652eb[_0x27a676]['y']=_0x57f02a;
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

},'initUnset':function(_0x5073e8,_0x2aee3a){
null===this['get'](_0x5073e8)&&this['set'](_0x5073e8,_0x2aee3a);

},'set':function(_0xd514cc,_0x232f65){
this['tempData'][_0xd514cc]=JSON['stringify'](_0x232f65);

},'setHighest':function(_0x3bc45b,_0xe158f6){
_0xe158f6>this['getFloat'](_0x3bc45b)&&this['set'](_0x3bc45b,_0xe158f6);

},'get':function(_0x2b06b2){
return'undefined'==typeof this['tempData'][_0x2b06b2]?null:JSON['parse'](this['tempData'][_0x2b06b2]);

},'getInt':function(_0x5e5b0e){
return~~this['get'](_0x5e5b0e);

},'getFloat':function(_0x46c35b){
return parseFloat(this['get'](_0x46c35b));

},'getBool':function(_0x31749e){
return!!this['get'](_0x31749e);

},'isSet':function(_0x188fe3){
return null!==this['get'](_0x188fe3);

},'remove':function(_0x4841c3){
delete this['tempData'][_0x4841c3];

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

}catch(_0x29a783){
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

},'press':function(_0x128adf){
return ig['input']['pressed'](_0x128adf)||this['gamepad']&&this['gamepad']['press'](_0x128adf)?!0x0:!0x1;

},'held':function(_0x5497a9){
return ig['input']['state'](_0x5497a9)||this['gamepad']&&this['gamepad']['state'](_0x5497a9)?!0x0:!0x1;

},'release':function(_0x5aa4ff){
return ig['input']['released'](_0x5aa4ff)||this['gamepad']&&this['gamepad']['released'](_0x5aa4ff)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x1fd6af,_0x45d620,_0x42459e,_0x4f5705,_0x51defe){
return _0x1fd6af['x']>_0x45d620+_0x4f5705||_0x1fd6af['x']<_0x45d620||_0x1fd6af['y']>_0x42459e+_0x51defe||_0x1fd6af['y']<_0x42459e?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x4899e7){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x5311d1){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x5311d1):null;

},'storageGet':function(_0x13a7c4){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x13a7c4):null;

},'storageSet':function(_0x457303,_0x484d68){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x457303,_0x484d68):null;

},'assert':function(_0x212f1c,_0x466e4f,_0x5b134d){
if(_0x466e4f!==_0x5b134d)throw'actualValue:'+_0x466e4f+'\x20not\x20equal\x20to\x20testValue:'+_0x5b134d+'\x20at\x20'+_0x212f1c;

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
var _0x15807a=this['storage']['get'](this['storageName']);
if(null===_0x15807a||'undefined'===typeof _0x15807a)_0x15807a=this['initData']();
for(var _0x4a3d71 in _0x15807a)this['sessionData'][_0x4a3d71]=_0x15807a[_0x4a3d71];
this['storage']['set'](this['storageName'],_0x15807a);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x118841=this['storage']['get'](this['storageName']),_0x276507;
for(_0x276507 in _0x118841)_0x118841[_0x276507]=this['sessionData'][_0x276507];
this['storage']['set'](this['storageName'],_0x118841);

};
ig['Game']['prototype']['load']=function(_0x1b27e6){
return this['storage']['get'](this['storageName'])[_0x1b27e6];

};
ig['Game']['prototype']['save']=function(_0x528aaa,_0x371ff7){
var _0x5ca9f4=this['storage']['get'](this['storageName']);
_0x5ca9f4[_0x528aaa]=_0x371ff7;
this['storage']['set'](this['storageName'],_0x5ca9f4);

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
}],'_unloadedAtlas':[],'bg':new ig['Image']('media/graphics/sprites/bg.png'),'logo':new ig['Image']('media/graphics/sprites/title.png'),'loadBg':new ig['Image']('media/graphics/loading/loading-bg.png'),'loadBar':new ig['Image']('media/graphics/loading/loading-bar.png'),'init':function(_0x5e8704,_0x780563){
for(var _0x285d4c=0x0;
_0x285d4c<this['loadAssets']['length'];
_0x285d4c++){
var _0x3fa8c5=this['loadAssets'][_0x285d4c];
_0x3fa8c5['loaded']=!0x1;
this['_unloadedAtlas']['push'](_0x3fa8c5);

}this['parent'](_0x5e8704,_0x780563);
ig['apiHandler']['run']('MJSPreroll');

},'load':function(){
ig['system']['clear']('#000');
if(!this['resources']['length']){
if(!this['loadAssets']['length']){
this['end']();
return;

}this['loadingAssets']();

}for(var _0x1036b6=0x0;
_0x1036b6<this['resources']['length'];
_0x1036b6++)this['loadResource'](this['resources'][_0x1036b6]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);
this['draw']();

},'tapToStartDiv':function(_0x2f6348){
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

}catch(_0x2eadca){
console['log'](_0x2eadca);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x2f6348&&_0x2f6348();

});

}
},'_loadCallback':function(_0x2a0061,_0x2ae507){
if(_0x2ae507){
for(var _0x3a3df4=_0x2a0061['split']('.'),_0x4e47c0='',_0x327f72=0x0;
_0x327f72<_0x3a3df4['length']-0x1;
_0x327f72++)_0x4e47c0+=_0x3a3df4[_0x327f72];
_0x4e47c0=_0x4e47c0['split']('/');
_0x4e47c0=_0x4e47c0[_0x4e47c0['length']-0x1];
imgCache[_0x4e47c0]?imgCache[_0x4e47c0]['path']['img']=_0x2a0061:(imgCache[_0x4e47c0]={
'path':{
'img':'','json':''
}
},_0x327f72=_0x3a3df4[_0x3a3df4['length']-0x1],'png'==_0x327f72||'PNG'==_0x327f72||'jpg'==_0x327f72||'JPG'==_0x327f72?imgCache[_0x4e47c0]['path']['img']=_0x2a0061:imgCache[_0x4e47c0]['path'][_0x3a3df4[_0x3a3df4['length']-0x1]]=_0x2a0061);
this['_unloaded']['erase'](_0x2a0061);

}else throw'Failed\x20to\x20load\x20resource:\x20'+_0x2a0061;
this['status']=0x1-(this['_unloaded']['length']+this['_unloadedAtlas']['length'])/(this['resources']['length']+this['loadAssets']['length']);
0x0==this['_unloaded']['length']&&this['loadingAssets']();

},'loadingAssets':function(){
for(var _0x20b10a=0x0;
_0x20b10a<this['loadAssets']['length'];
_0x20b10a++){
var _0x4805b9=this['loadAssets'][_0x20b10a],_0x142ffc=null;
'image'==_0x4805b9['type']?_0x142ffc=this['imgLoaded']['bind'](this):'json'==_0x4805b9['type']&&(_0x4805b9['path']='',_0x142ffc=this['jsonLoaded']['bind'](this));
ig['Asset'][_0x4805b9['type']](_0x4805b9['name'],_0x4805b9['path'],_0x142ffc);

}this['loadAssets']['length']||this['end']();

},'jsonLoaded':function(_0x214255,_0x519e81){
if(_0x214255){
for(var _0x37f269=0x0;
_0x37f269<this['_unloadedAtlas']['length'];
_0x37f269++)_0x214255=this['_unloadedAtlas'][_0x37f269],_0x214255['name']==_0x519e81&&(this['_unloadedAtlas'][_0x37f269]['loaded']=!0x0);
console['log']('Json\x20Loaded');

}else throw'Failed\x20to\x20load\x20atlas:\x20'+_0x519e81;
this['checkUnloadedAtlas']();

},'imgLoaded':function(_0x281037,_0x40315d){
if(_0x40315d)for(var _0x3d5e71=0x0;
_0x3d5e71<this['_unloadedAtlas']['length'];
_0x3d5e71++)this['_unloadedAtlas'][_0x3d5e71]['path']==_0x281037&&(this['_unloadedAtlas'][_0x3d5e71]['loaded']=!0x0);
else throw'Failed\x20to\x20load\x20image:\x20'+_0x281037;
imageCache[_0x281037]||(imageCache[_0x281037]=ig['Image']['cache'][_0x281037]);
this['checkUnloadedAtlas']();

},'checkUnloadedAtlas':function(){
for(var _0xff454f=0x0,_0x19b523=0x0;
_0x19b523<this['_unloadedAtlas']['length'];
_0x19b523++)this['_unloadedAtlas'][_0x19b523]['loaded']&&_0xff454f++;
this['status']=0x1-(this['_unloaded']['length']+(this['_unloadedAtlas']['length']-_0xff454f))/(this['resources']['length']+this['loadAssets']['length']);
_0xff454f==this['loadAssets']['length']&&setTimeout(this['end']['bind'](this),0xfa);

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
var _0x231575=ig['system']['context'],_0x252265=ig['system']['width'],_0x5c6c81=ig['system']['height'],_0x537a86=_0x252265/0x2;
_0x231575['save']();
_0x231575['fillStyle']='red';
_0x231575['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x2b1918=0x1;
_0x5c6c81>_0x252265&&(_0x2b1918=1.5);
_0x231575['save']();
_0x231575['translate'](ig['system']['getDrawPos'](_0x537a86),ig['system']['getDrawPos'](0x0));
_0x231575['scale'](_0x2b1918,_0x2b1918);
this['bg']['draw'](-this['bg']['width']/0x2,0x0);
_0x231575['restore']();
var _0x2b1918=0.1*_0x5c6c81,_0x1aef28=0x1,_0x509803=0x1;
_0x5c6c81>_0x252265&&(_0x1aef28=0.7,_0x2b1918=0.3*_0x5c6c81,_0x509803=0.7);
_0x252265=_0x2b1918+this['logo']['height']*_0x1aef28+0x3c;
_0x231575['save']();
_0x231575['translate'](ig['system']['getDrawPos'](_0x537a86),ig['system']['getDrawPos'](_0x2b1918));
_0x231575['scale'](_0x1aef28,_0x1aef28);
this['logo']['draw'](-this['logo']['width']/0x2,0x0);
_0x231575['restore']();
_0x231575['font']='30px\x20'+fonts['font1'];
_0x231575['textAlign']='center';
_0x231575['fillStyle']='black';
_0x231575['fillText']('',_0x537a86,_0x252265+0x18);
_0x231575['save']();
_0x231575['translate'](ig['system']['getDrawPos'](_0x537a86),ig['system']['getDrawPos'](_0x252265+0x1e+0xa));
_0x231575['scale'](_0x509803,_0x509803);
_0x537a86=-(this['loadBg']['width']/0x2);
this['loadBg']['draw'](_0x537a86,0x0);
this['loadBar']['draw'](_0x537a86,0x2,0x0,0x0,this['_drawStatus']*this['loadBar']['width'],this['loadBar']['height']);
_0x231575['restore']();
_0x231575['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x2f5acd){
for(var _0x324474=0x0;
_0x324474<this['length'];
++_0x324474)if(this[_0x324474]===_0x2f5acd)return _0x324474;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x2bd0ea=[],_0x2b2d13=0x0;
_0x2b2d13<this['tweens']['length'];
_0x2b2d13++)this['tweens'][_0x2b2d13]['update'](),this['tweens'][_0x2b2d13]['complete']||_0x2bd0ea['push'](this['tweens'][_0x2b2d13]);
this['tweens']=_0x2bd0ea;

}
};
ig['Entity']['prototype']['tween']=function(_0x35beb4,_0x6f1d55,_0x505b3c){
_0x35beb4=new ig['Tween'](this,_0x35beb4,_0x6f1d55,_0x505b3c);
this['tweens']['push'](_0x35beb4);
return _0x35beb4;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x5e9d73=0x0;
_0x5e9d73<this['tweens']['length'];
_0x5e9d73++)this['tweens'][_0x5e9d73]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x34a986=0x0;
_0x34a986<this['tweens']['length'];
_0x34a986++)this['tweens'][_0x34a986]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x3ad9d7){
for(var _0x2ff49b=0x0;
_0x2ff49b<this['tweens']['length'];
_0x2ff49b++)this['tweens'][_0x2ff49b]['stop'](_0x3ad9d7);

};
ig['Tween']=function(_0x1b5fe2,_0x5f99a9,_0xb61410,_0x3aad6c){
var _0xf291bf={

},_0xffd31f={

},_0x5c3d66={

},_0x26017b=0x0,_0x4d4a36=!0x1,_0x345866=!0x1,_0x43b558=!0x1;
this['duration']=_0xb61410;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x3aad6c);
this['loopNum']=this['loopCount'];
this['chain']=function(_0xfbaec4){
_0x43b558=_0xfbaec4;

};
this['initEnd']=function(_0x911ab7,_0x121a07,_0x56554){
if('object'!==typeof _0x121a07[_0x911ab7])_0x56554[_0x911ab7]=_0x121a07[_0x911ab7];
else for(subprop in _0x121a07[_0x911ab7])_0x56554[_0x911ab7]||(_0x56554[_0x911ab7]={

}),this['initEnd'](subprop,_0x121a07[_0x911ab7],_0x56554[_0x911ab7]);

};
this['initStart']=function(_0x37ef38,_0x511a47,_0x20c978,_0x2e223c){
if('object'!==typeof _0x20c978[_0x37ef38])'undefined'!==typeof _0x511a47[_0x37ef38]&&(_0x2e223c[_0x37ef38]=_0x20c978[_0x37ef38]);
else for(subprop in _0x20c978[_0x37ef38])_0x2e223c[_0x37ef38]||(_0x2e223c[_0x37ef38]={

}),'undefined'!==typeof _0x511a47[_0x37ef38]&&this['initStart'](subprop,_0x511a47[_0x37ef38],_0x20c978[_0x37ef38],_0x2e223c[_0x37ef38]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x26017b=0x0;
-0x1==_0x1b5fe2['tweens']['indexOf'](this)&&_0x1b5fe2['tweens']['push'](this);
_0x345866=!0x0;
_0x4d4a36=new ig['Timer']();
for(var _0x3201be in _0x5f99a9)this['initEnd'](_0x3201be,_0x5f99a9,_0xffd31f);
for(_0x3201be in _0xffd31f)this['initStart'](_0x3201be,_0xffd31f,_0x1b5fe2,_0xf291bf),this['initDelta'](_0x3201be,_0x5c3d66,_0x1b5fe2,_0xffd31f);

};
this['initDelta']=function(_0x5a4a2b,_0x24e29f,_0x15dec6,_0x39a68b){
if('object'!==typeof _0x39a68b[_0x5a4a2b])_0x24e29f[_0x5a4a2b]=_0x39a68b[_0x5a4a2b]-_0x15dec6[_0x5a4a2b];
else for(subprop in _0x39a68b[_0x5a4a2b])_0x24e29f[_0x5a4a2b]||(_0x24e29f[_0x5a4a2b]={

}),this['initDelta'](subprop,_0x24e29f[_0x5a4a2b],_0x15dec6[_0x5a4a2b],_0x39a68b[_0x5a4a2b]);

};
this['propUpdate']=function(_0x3cb587,_0x282a95,_0x8c004a,_0x364897,_0x48b465){
if('object'!==typeof _0x8c004a[_0x3cb587])_0x282a95[_0x3cb587]='undefined'!=typeof _0x8c004a[_0x3cb587]?_0x8c004a[_0x3cb587]+_0x364897[_0x3cb587]*_0x48b465:_0x282a95[_0x3cb587];
else for(subprop in _0x8c004a[_0x3cb587])this['propUpdate'](subprop,_0x282a95[_0x3cb587],_0x8c004a[_0x3cb587],_0x364897[_0x3cb587],_0x48b465);

};
this['propSet']=function(_0x38a4df,_0x513c28,_0x2b8cb0){
if('object'!==typeof _0x513c28[_0x38a4df])_0x2b8cb0[_0x38a4df]=_0x513c28[_0x38a4df];
else for(subprop in _0x513c28[_0x38a4df])_0x2b8cb0[_0x38a4df]||(_0x2b8cb0[_0x38a4df]={

}),this['propSet'](subprop,_0x513c28[_0x38a4df],_0x2b8cb0[_0x38a4df]);

};
this['update']=function(){
if(!_0x345866)return!0x1;
if(this['delay']){
if(_0x4d4a36['delta']()<this['delay'])return;
this['delay']=0x0;
_0x4d4a36['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x57ade4=(_0x4d4a36['delta']()+_0x26017b)/this['duration'],_0x57ade4=0x1<_0x57ade4?0x1:_0x57ade4,_0x22873a=this['easing'](_0x57ade4);
for(property in _0x5c3d66)this['propUpdate'](property,_0x1b5fe2,_0xf291bf,_0x5c3d66,_0x22873a);
if(0x1<=_0x57ade4){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x43b558&&_0x43b558['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0xf291bf)this['propSet'](property,_0xf291bf,_0x1b5fe2);
_0x26017b=0x0;
_0x4d4a36['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x57ade4={

};
_0x22873a={

};
ig['merge'](_0x57ade4,_0xffd31f);
ig['merge'](_0x22873a,_0xf291bf);
ig['merge'](_0xf291bf,_0x57ade4);
ig['merge'](_0xffd31f,_0x22873a);
for(property in _0xffd31f)this['initDelta'](property,_0x5c3d66,_0x1b5fe2,_0xffd31f);
_0x26017b=0x0;
_0x4d4a36['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x4d4a36&&_0x4d4a36['delta']&&(_0x26017b+=_0x4d4a36['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x4d4a36&&_0x4d4a36['reset']&&_0x4d4a36['reset']();

};
this['stop']=function(_0x35727e){
_0x35727e&&(this['loop']=this['complete']=this['paused']=!0x1,_0x26017b+=_0xb61410,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x2a0c22){
return _0x2a0c22;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x53e6a5){
return _0x53e6a5*_0x53e6a5;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x1d09f6){
return-_0x1d09f6*(_0x1d09f6-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x1e9f05){
return 0x1>(_0x1e9f05*=0x2)?0.5*_0x1e9f05*_0x1e9f05:-0.5*(--_0x1e9f05*(_0x1e9f05-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x282bda){
return _0x282bda*_0x282bda*_0x282bda;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x2bc4e6){
return--_0x2bc4e6*_0x2bc4e6*_0x2bc4e6+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x386974){
return 0x1>(_0x386974*=0x2)?0.5*_0x386974*_0x386974*_0x386974:0.5*((_0x386974-=0x2)*_0x386974*_0x386974+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x5146d7){
return _0x5146d7*_0x5146d7*_0x5146d7*_0x5146d7;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x22c3bc){
return-(--_0x22c3bc*_0x22c3bc*_0x22c3bc*_0x22c3bc-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x59bfd3){
return 0x1>(_0x59bfd3*=0x2)?0.5*_0x59bfd3*_0x59bfd3*_0x59bfd3*_0x59bfd3:-0.5*((_0x59bfd3-=0x2)*_0x59bfd3*_0x59bfd3*_0x59bfd3-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x309713){
return _0x309713*_0x309713*_0x309713*_0x309713*_0x309713;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x4b9f93){
return(_0x4b9f93-=0x1)*_0x4b9f93*_0x4b9f93*_0x4b9f93*_0x4b9f93+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x32f68d){
return 0x1>(_0x32f68d*=0x2)?0.5*_0x32f68d*_0x32f68d*_0x32f68d*_0x32f68d*_0x32f68d:0.5*((_0x32f68d-=0x2)*_0x32f68d*_0x32f68d*_0x32f68d*_0x32f68d+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x563821){
return-Math['cos'](_0x563821*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x87ed20){
return Math['sin'](_0x87ed20*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x12a4bc){
return-0.5*(Math['cos'](Math['PI']*_0x12a4bc)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x5a0146){
return 0x0==_0x5a0146?0x0:Math['pow'](0x2,0xa*(_0x5a0146-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x223b4e){
return 0x1==_0x223b4e?0x1:-Math['pow'](0x2,-0xa*_0x223b4e)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x2b9600){
return 0x0==_0x2b9600?0x0:0x1==_0x2b9600?0x1:0x1>(_0x2b9600*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x2b9600-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x2b9600-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x276b85){
return-(Math['sqrt'](0x1-_0x276b85*_0x276b85)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x5a89f3){
return Math['sqrt'](0x1- --_0x5a89f3*_0x5a89f3);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x33b9f5){
return 0x1>(_0x33b9f5/=0.5)?-0.5*(Math['sqrt'](0x1-_0x33b9f5*_0x33b9f5)-0x1):0.5*(Math['sqrt'](0x1-(_0x33b9f5-=0x2)*_0x33b9f5)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x3f606c){
var _0x4b5ef7,_0x5b7cab=0.1,_0x11dac2=0.4;
if(0x0==_0x3f606c)return 0x0;
if(0x1==_0x3f606c)return 0x1;
_0x11dac2||(_0x11dac2=0.3);
!_0x5b7cab||0x1>_0x5b7cab?(_0x5b7cab=0x1,_0x4b5ef7=_0x11dac2/0x4):_0x4b5ef7=_0x11dac2/(0x2*Math['PI'])*Math['asin'](0x1/_0x5b7cab);
return-(_0x5b7cab*Math['pow'](0x2,0xa*(_0x3f606c-=0x1))*Math['sin'](0x2*(_0x3f606c-_0x4b5ef7)*Math['PI']/_0x11dac2));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x586d9a){
var _0x218a6f,_0x562063=0.1,_0x2c434c=0.4;
if(0x0==_0x586d9a)return 0x0;
if(0x1==_0x586d9a)return 0x1;
_0x2c434c||(_0x2c434c=0.3);
!_0x562063||0x1>_0x562063?(_0x562063=0x1,_0x218a6f=_0x2c434c/0x4):_0x218a6f=_0x2c434c/(0x2*Math['PI'])*Math['asin'](0x1/_0x562063);
return _0x562063*Math['pow'](0x2,-0xa*_0x586d9a)*Math['sin'](0x2*(_0x586d9a-_0x218a6f)*Math['PI']/_0x2c434c)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x16c206){
var _0x5b3ba3,_0xd587fa=0.1,_0x46fd88=0.4;
if(0x0==_0x16c206)return 0x0;
if(0x1==_0x16c206)return 0x1;
_0x46fd88||(_0x46fd88=0.3);
!_0xd587fa||0x1>_0xd587fa?(_0xd587fa=0x1,_0x5b3ba3=_0x46fd88/0x4):_0x5b3ba3=_0x46fd88/(0x2*Math['PI'])*Math['asin'](0x1/_0xd587fa);
return 0x1>(_0x16c206*=0x2)?-0.5*_0xd587fa*Math['pow'](0x2,0xa*(_0x16c206-=0x1))*Math['sin'](0x2*(_0x16c206-_0x5b3ba3)*Math['PI']/_0x46fd88):0.5*_0xd587fa*Math['pow'](0x2,-0xa*(_0x16c206-=0x1))*Math['sin'](0x2*(_0x16c206-_0x5b3ba3)*Math['PI']/_0x46fd88)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x5bf4ea){
return _0x5bf4ea*_0x5bf4ea*(2.70158*_0x5bf4ea-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x2de30a){
return(_0x2de30a-=0x1)*_0x2de30a*(2.70158*_0x2de30a+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x34291f){
return 0x1>(_0x34291f*=0x2)?0.5*_0x34291f*_0x34291f*(3.5949095*_0x34291f-2.5949095):0.5*((_0x34291f-=0x2)*_0x34291f*(3.5949095*_0x34291f+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x47ccb4){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x47ccb4);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x4ed286){
return(_0x4ed286/=0x1)<0x1/2.75?7.5625*_0x4ed286*_0x4ed286:_0x4ed286<0x2/2.75?7.5625*(_0x4ed286-=1.5/2.75)*_0x4ed286+0.75:_0x4ed286<2.5/2.75?7.5625*(_0x4ed286-=2.25/2.75)*_0x4ed286+0.9375:7.5625*(_0x4ed286-=2.625/2.75)*_0x4ed286+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x3f9dca){
return 0.5>_0x3f9dca?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x3f9dca):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x3f9dca-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x1ba004,_0x5097d1){
var _0x5cc939=_0x1ba004['length']-0x1,_0x244bdc=_0x5cc939*_0x5097d1,_0x50da2f=Math['floor'](_0x244bdc),_0x12b71d=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x5097d1?_0x12b71d(_0x1ba004[0x0],_0x1ba004[0x1],_0x244bdc):0x1<_0x5097d1?_0x12b71d(_0x1ba004[_0x5cc939],_0x1ba004[_0x5cc939-0x1],_0x5cc939-_0x244bdc):_0x12b71d(_0x1ba004[_0x50da2f],_0x1ba004[_0x50da2f+0x1>_0x5cc939?_0x5cc939:_0x50da2f+0x1],_0x244bdc-_0x50da2f);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x495f61){
this['standing']=!0x1;
_0x495f61['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x495f61['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x495f61['collision']['slope']){
var _0x11950c=_0x495f61['collision']['slope'];
if(0x0<this['bounciness']){
var _0x12342=this['vel']['x']*_0x11950c['nx']+this['vel']['y']*_0x11950c['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x11950c['nx']*_0x12342)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x11950c['ny']*_0x12342)*this['bounciness'];

}else _0x12342=(this['vel']['x']*_0x11950c['x']+this['vel']['y']*_0x11950c['y'])/(_0x11950c['x']*_0x11950c['x']+_0x11950c['y']*_0x11950c['y']),this['vel']['x']=_0x11950c['x']*_0x12342,this['vel']['y']=_0x11950c['y']*_0x12342,_0x11950c=Math['atan2'](_0x11950c['x'],_0x11950c['y']),_0x11950c>this['slopeStanding']['min']&&_0x11950c<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x495f61['pos']['x'];
this['pos']['y']=_0x495f61['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x79e6fd){
for(var _0xa2bdb7=0x0;
_0xa2bdb7<this['length'];
++_0xa2bdb7)if(this[_0xa2bdb7]===_0x79e6fd)return _0xa2bdb7;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x5d6ea9){
this['_tweens']['push'](_0x5d6ea9);

},'remove':function(_0x32ab9d){
_0x32ab9d=this['_tweens']['indexOf'](_0x32ab9d);
-0x1!==_0x32ab9d&&this['_tweens']['splice'](_0x32ab9d,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x5d02e2=0x0,_0x4f5bb0=null;
_0x5d02e2<this['_tweens']['length'];
)_0x4f5bb0=this['_tweens'][_0x5d02e2],_0x4f5bb0['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x4f5bb0),_0x4f5bb0['pause']()),_0x5d02e2++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x580dd4=0x0;
_0x580dd4<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x580dd4]['resume'](),_0x580dd4++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x25b34c,_0x1a0462){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x55f557=0x0;
for(_0x25b34c=void 0x0!==_0x25b34c?_0x25b34c:ig['game']['tweens']['now']();
_0x55f557<this['_tweens']['length'];
)this['_tweens'][_0x55f557]['update'](_0x25b34c)||_0x1a0462?_0x55f557++:this['_tweens']['splice'](_0x55f557,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x15ed9b){
this['_object']=_0x15ed9b;

},'to':function(_0x23ab13,_0x273b01){
this['_valuesEnd']=_0x23ab13;
void 0x0!==_0x273b01&&(this['_duration']=_0x273b01);
return this;

},'start':function(_0x3a051c){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x3a051c?_0x3a051c:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x2a93b1 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x2a93b1]instanceof Array){
if(0x0===this['_valuesEnd'][_0x2a93b1]['length'])continue;
this['_valuesEnd'][_0x2a93b1]=[this['_object'][_0x2a93b1]]['concat'](this['_valuesEnd'][_0x2a93b1]);

}void 0x0!==this['_object'][_0x2a93b1]&&(this['_valuesStart'][_0x2a93b1]=this['_object'][_0x2a93b1],!0x1===this['_valuesStart'][_0x2a93b1]instanceof Array&&(this['_valuesStart'][_0x2a93b1]*=0x1),this['_valuesStartRepeat'][_0x2a93b1]=this['_valuesStart'][_0x2a93b1]||0x0);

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
var _0x512f84=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x512f84;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0xe489cd=0x0,_0x4a059c=this['_chainedTweens']['length'];
_0xe489cd<_0x4a059c;
_0xe489cd++)this['_chainedTweens'][_0xe489cd]['stop']();

},'delay':function(_0x3b5e9e){
this['_delayTime']=_0x3b5e9e;
return this;

},'repeat':function(_0x26f0c8){
this['_repeat']=_0x26f0c8;
return this;

},'repeatDelay':function(_0x24dd9d){
this['_repeatDelayTime']=_0x24dd9d;
return this;

},'yoyo':function(_0x4c59f8){
this['_yoyo']=_0x4c59f8;
return this;

},'easing':function(_0x107308){
this['_easingFunction']=_0x107308;
return this;

},'interpolation':function(_0x37406a){
this['_interpolationFunction']=_0x37406a;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x5f78b2){
this['_onStartCallback']=_0x5f78b2;
return this;

},'onUpdate':function(_0x42a2cb){
this['_onUpdateCallback']=_0x42a2cb;
return this;

},'onComplete':function(_0x440884){
this['_onCompleteCallback']=_0x440884;
return this;

},'onStop':function(_0x51f1ef){
this['_onStopCallback']=_0x51f1ef;
return this;

},'onPause':function(_0x262f17){
this['_onPauseCallback']=_0x262f17;
return this;

},'onResume':function(_0x18179d){
this['_onResumeCallback']=_0x18179d;
return this;

},'update':function(_0x5070dd){
var _0x47116e,_0x5059be,_0x15ae74;
if(_0x5070dd<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x5059be=(_0x5070dd-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x5059be=0x1<_0x5059be?0x1:_0x5059be;
_0x15ae74=this['_easingFunction'](_0x5059be);
for(_0x47116e in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x47116e]){
var _0x3cbdb1=this['_valuesStart'][_0x47116e]||0x0,_0x46143d=this['_valuesEnd'][_0x47116e];
_0x46143d instanceof Array?this['_object'][_0x47116e]=this['_interpolationFunction'](_0x46143d,_0x15ae74):('string'===typeof _0x46143d&&(_0x46143d='+'===_0x46143d['charAt'](0x0)||'-'===_0x46143d['charAt'](0x0)?_0x3cbdb1+parseFloat(_0x46143d):parseFloat(_0x46143d)),'number'===typeof _0x46143d&&(this['_object'][_0x47116e]=_0x3cbdb1+(_0x46143d-_0x3cbdb1)*_0x15ae74));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x15ae74);
if(0x1===_0x5059be)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x47116e in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x47116e]&&(this['_valuesStartRepeat'][_0x47116e]=_valuesStartRepeat[_0x47116e]+parseFloat(_valuesEnd[_0x47116e])),this['_yoyo']&&(_0x5059be=this['_valuesStartRepeat'][_0x47116e],this['_valuesStartRepeat'][_0x47116e]=this['_valuesEnd'][_0x47116e],this['_valuesEnd'][_0x47116e]=_0x5059be),this['_valuesStart'][_0x47116e]=this['_valuesStartRepeat'][_0x47116e];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x5070dd+this['_repeatDelayTime']:_0x5070dd+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x5070dd=0x0;
for(_0x47116e=this['_chainedTweens']['length'];
_0x5070dd<_0x47116e;
_0x5070dd++)this['_chainedTweens'][_0x5070dd]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x593f3d=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x383b3c,_0x262b63){
var _0x439183=_0x383b3c['length']-0x1,_0x2678df=_0x439183*_0x262b63,_0x2c6a13=Math['floor'](_0x2678df),_0x2192d1=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x262b63?_0x2192d1(_0x383b3c[0x0],_0x383b3c[0x1],_0x2678df):0x1<_0x262b63?_0x2192d1(_0x383b3c[_0x439183],_0x383b3c[_0x439183-0x1],_0x439183-_0x2678df):_0x2192d1(_0x383b3c[_0x2c6a13],_0x383b3c[_0x2c6a13+0x1>_0x439183?_0x439183:_0x2c6a13+0x1],_0x2678df-_0x2c6a13);

},'Bezier':function(_0xc2021f,_0x5e3451){
for(var _0xa5d825=0x0,_0x525683=_0xc2021f['length']-0x1,_0x580d6=Math['pow'],_0x136f6c=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x316fb2=0x0;
_0x316fb2<=_0x525683;
_0x316fb2++)_0xa5d825+=_0x580d6(0x1-_0x5e3451,_0x525683-_0x316fb2)*_0x580d6(_0x5e3451,_0x316fb2)*_0xc2021f[_0x316fb2]*_0x136f6c(_0x525683,_0x316fb2);
return _0xa5d825;

},'CatmullRom':function(_0x180872,_0x40a45a){
var _0x386789=_0x180872['length']-0x1,_0xb29f0a=_0x386789*_0x40a45a,_0x4ace53=Math['floor'](_0xb29f0a),_0x299194=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x180872[0x0]===_0x180872[_0x386789]?(0x0>_0x40a45a&&(_0x4ace53=Math['floor'](_0xb29f0a=_0x386789*(0x1+_0x40a45a))),_0x299194(_0x180872[(_0x4ace53-0x1+_0x386789)%_0x386789],_0x180872[_0x4ace53],_0x180872[(_0x4ace53+0x1)%_0x386789],_0x180872[(_0x4ace53+0x2)%_0x386789],_0xb29f0a-_0x4ace53)):0x0>_0x40a45a?_0x180872[0x0]-(_0x299194(_0x180872[0x0],_0x180872[0x0],_0x180872[0x1],_0x180872[0x1],-_0xb29f0a)-_0x180872[0x0]):0x1<_0x40a45a?_0x180872[_0x386789]-(_0x299194(_0x180872[_0x386789],_0x180872[_0x386789],_0x180872[_0x386789-0x1],_0x180872[_0x386789-0x1],_0xb29f0a-_0x386789)-_0x180872[_0x386789]):_0x299194(_0x180872[_0x4ace53?_0x4ace53-0x1:0x0],_0x180872[_0x4ace53],_0x180872[_0x386789<_0x4ace53+0x1?_0x386789:_0x4ace53+0x1],_0x180872[_0x386789<_0x4ace53+0x2?_0x386789:_0x4ace53+0x2],_0xb29f0a-_0x4ace53);

},'Utils':{
'Linear':function(_0x25eb92,_0x36ff4b,_0x91d893){
return(_0x36ff4b-_0x25eb92)*_0x91d893+_0x25eb92;

},'Bernstein':function(_0x48cebd,_0x39acc0){
var _0x4ac83a=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x4ac83a(_0x48cebd)/_0x4ac83a(_0x39acc0)/_0x4ac83a(_0x48cebd-_0x39acc0);

},'Factorial':function(_0x3d6869){
var _0x127ee7=0x1;
if(_0x593f3d[_0x3d6869])return _0x593f3d[_0x3d6869];
for(var _0x29ca1d=_0x3d6869;
0x1<_0x29ca1d;
_0x29ca1d--)_0x127ee7*=_0x29ca1d;
return _0x593f3d[_0x3d6869]=_0x127ee7;

},'CatmullRom':function(_0x47b344,_0x4a62e2,_0x2b27fe,_0x13fb9e,_0x583b89){
_0x47b344=0.5*(_0x2b27fe-_0x47b344);
_0x13fb9e=0.5*(_0x13fb9e-_0x4a62e2);
var _0x60951a=_0x583b89*_0x583b89;
return(0x2*_0x4a62e2-0x2*_0x2b27fe+_0x47b344+_0x13fb9e)*_0x583b89*_0x60951a+(-0x3*_0x4a62e2+0x3*_0x2b27fe-0x2*_0x47b344-_0x13fb9e)*_0x60951a+_0x47b344*_0x583b89+_0x4a62e2;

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

}var _0x294339=getQueryVariable('webview');
if(_0x294339)switch(_0x294339){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x294339=getQueryVariable('debug'))switch(_0x294339){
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
'init':function(_0x29b6ee,_0x2ff601){
this['game']=_0x29b6ee;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x2ff601);

},'loadLevel':function(_0x2cf240){
for(var _0x208a14 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x12beab=ig['domHandler']['getElementById']('#'+_0x208a14);
ig['domHandler']['hide'](_0x12beab);

}this['currentLevel']=_0x2cf240;
this['game']['loadLevel'](this['levels'][_0x2cf240]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x1d068e){
this['currentLevel']=_0x1d068e;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x1d068e]);
return!0x0;

},'append':function(_0x203456){
newLevels=[];
return'object'===typeof _0x203456?(_0x203456['constructor']===[]['constructor']?newLevels=_0x203456:newLevels[0x0]=_0x203456,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x2726d5){
var _0x4d035d=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x2726d5&&(_0x4d035d=i);
return 0x0<=_0x4d035d?this['loadLevel'](_0x4d035d):!0x1;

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

},'isSet':function(_0xf82d85){
return null!==this['get'](_0xf82d85);

},'initUnset':function(_0x2d3281,_0x211206){
null===this['get'](_0x2d3281)&&this['set'](_0x2d3281,_0x211206);

},'get':function(_0x49d983){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x49d983));

}catch(_0x3f0401){
return window['localStorage']['getItem'](_0x49d983);

}
},'getInt':function(_0x55409c){
return~~this['get'](_0x55409c);

},'getFloat':function(_0x1a6140){
return parseFloat(this['get'](_0x1a6140));

},'getBool':function(_0x5b1b37){
return!!this['get'](_0x5b1b37);

},'key':function(_0x534be9){
return this['isCapable']()?window['localStorage']['key'](_0x534be9):null;

},'set':function(_0xf3a46a,_0x267933){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xf3a46a,JSON['stringify'](_0x267933));

}catch(_0x253cbd){
console['log'](_0x253cbd);

}
},'setHighest':function(_0x4f65d3,_0x25160d){
_0x25160d>this['getFloat'](_0x4f65d3)&&this['set'](_0x4f65d3,_0x25160d);

},'remove':function(_0x39003c){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x39003c);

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

}catch(_0x460ab8){

}
},'requestFullscreen':function(){
var _0x3dc17f=document['documentElement'];
_0x3dc17f['requestFullscreen']?_0x3dc17f['requestFullscreen']():_0x3dc17f['webkitRequestFullscreen']?_0x3dc17f['webkitRequestFullscreen']():_0x3dc17f['mozRequestFullScreen']?_0x3dc17f['mozRequestFullScreen']():_0x3dc17f['msRequestFullscreen']?_0x3dc17f['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x446a50){
var _0x1f77d2=ig['Fullscreen']['divs'],_0x41d30a;
for(_0x41d30a in _0x1f77d2)_0x1f77d2=ig['domHandler']['getElementById']('#'+_0x41d30a),ig['domHandler']['hide'](_0x1f77d2);
return this['parent'](_0x446a50);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x5c71a5=ig['Fullscreen']['divs'],_0x122891;
for(_0x122891 in _0x5c71a5){
var _0x3d338f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x34d436=ig['domHandler']['getElementById']('#'+_0x122891),_0x4284cf=_0x5c71a5[_0x122891]['entity_pos_x'],_0x5c2415=_0x5c71a5[_0x122891]['entity_pos_y'],_0x345c9b=_0x5c71a5[_0x122891]['width'],_0x2be76a=_0x5c71a5[_0x122891]['height'],_0x58482d=ig['domHandler']['getElementById']('#canvas'),_0x58482d=ig['domHandler']['getOffsets'](_0x58482d);
ig['domHandler']['css'](_0x34d436,{
'float':'left','position':'absolute','left':Math['floor'](_0x58482d['left']+_0x4284cf*_0x3d338f)+'px','top':Math['floor'](_0x58482d['top']+_0x5c2415*_0x3d338f)+'px','width':Math['floor'](_0x345c9b*_0x3d338f)+'px','height':Math['floor'](_0x2be76a*_0x3d338f)+'px','z-index':0x3
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x53d588,_0x545670,_0x2cdc81){
this['parent'](_0x53d588,_0x545670,_0x2cdc81);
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
var _0x36d8b2=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x36d8b2?(ig['domHandler']['show'](_0x36d8b2),ig['domHandler']['attr'](_0x36d8b2,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x2230ac,_0x2080d1){
_0x2230ac=this['pos']['x'];
_0x2080d1=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x2230ac&&this['prevPos']['y']===_0x2080d1)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x2230ac,this['prevPos']['y']=_0x2080d1);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x3bb91d=this['identifier'],_0x3e6fbc=this['invisImagePath'],_0x5be378=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5be378,'id',_0x3bb91d);
ig['domHandler']['attr'](_0x5be378,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x58ab52=ig['domHandler']['create']('a'),_0x2d7613=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x2d7613,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x2d7613,'src',_0x3e6fbc);
_0x3e6fbc=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x3815b0=ig['domHandler']['getElementById']('#canvas'),_0x3815b0=ig['domHandler']['getOffsets'](_0x3815b0),_0x592517=_0x3815b0['left'],_0x2516f8=_0x3815b0['top'];
console['log'](_0x3815b0['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3815b0=Math['floor'](_0x592517+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2516f8=Math['floor'](_0x2516f8+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x592517=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3e6fbc=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3815b0=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2516f8=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x592517=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3e6fbc=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x3815b0=ig['domHandler']['getElementById']('#canvas'),_0x3815b0=ig['domHandler']['getOffsets'](_0x3815b0),_0x592517=_0x3815b0['left'],_0x2516f8=_0x3815b0['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3815b0=Math['floor'](_0x592517+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2516f8=Math['floor'](_0x2516f8+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x592517=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3e6fbc=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3815b0=Math['floor'](_0x592517+this['pos']['x']*_0x3e6fbc)+'px',_0x2516f8=Math['floor'](_0x2516f8+this['pos']['y']*_0x3e6fbc)+'px',_0x592517=Math['floor'](this['size']['x']*_0x3e6fbc)+'px',_0x3e6fbc=Math['floor'](this['size']['y']*_0x3e6fbc)+'px');
ig['domHandler']['css'](_0x5be378,{
'float':'left','position':'absolute','left':_0x3815b0,'top':_0x2516f8,'width':_0x592517,'height':_0x3e6fbc,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x5be378,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x58ab52,_0x2d7613);
ig['domHandler']['appendChild'](_0x5be378,_0x58ab52);
ig['domHandler']['appendToBody'](_0x5be378);
ig['Fullscreen']['divs'][_0x3bb91d]={

};
ig['Fullscreen']['divs'][_0x3bb91d]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x3bb91d]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x3bb91d]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x3bb91d]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-storage')['requires']('impact.game','plugins.io.storage-manager')['defines'](function(){
ig['Game']['inject']({
'loadAll':function(){
var _0x12fae4=this['storage']['get'](this['storageName']);
if(null===_0x12fae4||'undefined'===typeof _0x12fae4)_0x12fae4=this['initData']();
else{
try{
var _0x5aebde=LZString['decompressFromUTF16'](_0x12fae4),_0x5aebde=JSON['parse'](atob(_0x5aebde));

}catch(_0x4c0ca6){
_0x5aebde=this['initData']();

}_0x12fae4=_0x5aebde;

}for(var _0x57eb1c in _0x12fae4)this['sessionData'][_0x57eb1c]=_0x12fae4[_0x57eb1c];
this['saveAll']();

},'saveAll':function(){
var _0x1beebd=btoa(JSON['stringify'](this['sessionData'])),_0x1beebd=LZString['compressToUTF16'](_0x1beebd);
this['storage']['set'](this['storageName'],_0x1beebd);

},'load':function(_0x29dada){
var _0x390c9c=this['storage']['get'](this['storageName']);
try{
var _0x1cb3b4=LZString['decompressFromUTF16'](_0x390c9c),_0x1cb3b4=JSON['parse'](atob(_0x1cb3b4));

}catch(_0x3e88e3){
_0x1cb3b4=this['initData']();

}this['sessionData'][_0x29dada]=_0x1cb3b4[_0x29dada];

},'save':function(_0x1658d9,_0x1c0970){
var _0xc097a=this['storage']['get'](this['storageName']);
try{
var _0x11b5e3=LZString['decompressFromUTF16'](_0xc097a),_0x11b5e3=JSON['parse'](atob(_0x11b5e3));

}catch(_0x13867f){
_0x11b5e3=this['initData']();

}_0xc097a=_0x11b5e3;
_0xc097a[_0x1658d9]=_0x1c0970;
_0xc097a=btoa(JSON['stringify'](_0xc097a));
_0xc097a=LZString['compressToUTF16'](_0xc097a);
this['storage']['set'](this['storageName'],_0xc097a);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.random-generator')['defines'](function(){
ig['RandomGenerator']=ig['Class']['extend']({
'init':function(_0x311f81){
'undefined'===typeof _0x311f81&&(_0x311f81=[]);
this['c']=0x1;
this['s2']=this['s1']=this['s0']=0x0;
this['sow'](_0x311f81);

},'sow':function(_0x47d6af){
this['s0']=this['hash']('\x20');
this['s1']=this['hash'](this['s0']);
this['s2']=this['hash'](this['s1']);
this['c']=0x1;
if(_0x47d6af)for(var _0x201117=0x0;
_0x201117<_0x47d6af['length']&&null!=_0x47d6af[_0x201117];
_0x201117++){
var _0xc7f2a3=_0x47d6af[_0x201117];
this['s0']-=this['hash'](_0xc7f2a3);
this['s0']+=~~(0x0>this['s0']);
this['s1']-=this['hash'](_0xc7f2a3);
this['s1']+=~~(0x0>this['s1']);
this['s2']-=this['hash'](_0xc7f2a3);
this['s2']+=~~(0x0>this['s2']);

}
},'rnd':function(){
var _0x302a4a=0x1fea77*this['s0']+2.3283064365386963e-10*this['c'];
this['c']=_0x302a4a|0x0;
this['s0']=this['s1'];
this['s1']=this['s2'];
return this['s2']=_0x302a4a-this['c'];

},'hash':function(_0x534936){
var _0x32635b,_0x340cce,_0x40ea58;
_0x40ea58=0xefc8249d;
_0x534936=_0x534936['toString']();
for(_0x340cce=0x0;
_0x340cce<_0x534936['length'];
_0x340cce++)_0x40ea58+=_0x534936['charCodeAt'](_0x340cce),_0x32635b=0.02519603282416938*_0x40ea58,_0x40ea58=_0x32635b>>>0x0,_0x32635b-=_0x40ea58,_0x32635b*=_0x40ea58,_0x40ea58=_0x32635b>>>0x0,_0x32635b-=_0x40ea58,_0x40ea58+=0x100000000*_0x32635b;
return 2.3283064365386963e-10*(_0x40ea58>>>0x0);

},'frac':function(){
return this['rnd']['apply'](this)+1.1102230246251565e-16*(0x200000*this['rnd']['apply'](this)|0x0);

},'realInRange':function(_0x426d4a,_0x33028a){
return this['frac']()*(_0x33028a-_0x426d4a)+_0x426d4a;

},'integerInRange':function(_0x2d3c2c,_0x483c2a){
return Math['floor'](this['realInRange'](0x0,_0x483c2a-_0x2d3c2c+0x1)+_0x2d3c2c);

},'pick':function(_0xbda7fc){
var _0x5b30f7=this['integerInRange'](0x0,_0xbda7fc['length']-0x1);
return _0xbda7fc[_0x5b30f7];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.math-collection')['defines'](function(){
ig['MathCollection']=ig['Class']['extend']({
'DEG_TO_RAD':Math['PI']/0xb4,'RAD_TO_DEG':0xb4/Math['PI'],'degToRad':function(_0x28b9e2){
return _0x28b9e2*this['DEG_TO_RAD'];

},'radToDeg':function(_0x1b4c95){
return _0x1b4c95*this['RAD_TO_DEG'];

},'angleBetween':function(_0x3302ae,_0x18334d,_0x1e131a,_0x4f505b){
return Math['atan2'](_0x4f505b-_0x18334d,_0x1e131a-_0x3302ae);

},'angleBetweenPoints':function(_0x3af081,_0x27bf61){
return this['angleBetween'](_0x3af081['x'],_0x3af081['y'],_0x27bf61['x'],_0x27bf61['y']);

},'distance':function(_0x41972a,_0x540fac,_0x5cfea4,_0x4fbd5c){
_0x41972a-=_0x5cfea4;
_0x540fac-=_0x4fbd5c;
return Math['sqrt'](_0x41972a*_0x41972a+_0x540fac*_0x540fac);

},'rectContains':function(_0x3c5185,_0xe0b1a7,_0x4da555){
return 0x0>=_0x3c5185['width']||0x0>=_0x3c5185['height']?!0x1:_0xe0b1a7>=_0x3c5185['x']&&_0xe0b1a7<_0x3c5185['right']&&_0x4da555>=_0x3c5185['y']&&_0x4da555<_0x3c5185['bottom'];

},'rectIntersects':function(_0x4dffae,_0x2a7c38){
return 0x0>=_0x4dffae['width']||0x0>=_0x4dffae['height']||0x0>=_0x2a7c38['width']||0x0>=_0x2a7c38['height']?!0x1:!(_0x4dffae['right']<_0x2a7c38['x']||_0x4dffae['bottom']<_0x2a7c38['y']||_0x4dffae['x']>_0x2a7c38['right']||_0x4dffae['y']>_0x2a7c38['bottom']);

},'polygonContains':function(_0x2d8b43,_0x2473d4,_0x811436){
for(var _0x45b4d9=!0x1,_0x2980ac=-0x1,_0x2b6573=_0x2d8b43['points']['length']-0x1;
++_0x2980ac<_0x2d8b43['points']['length'];
_0x2b6573=_0x2980ac){
var _0x231bef=_0x2d8b43['points'][_0x2980ac]['x'],_0x309dde=_0x2d8b43['points'][_0x2980ac]['y'],_0xa0848f=_0x2d8b43['points'][_0x2b6573]['x'],_0x2b6573=_0x2d8b43['points'][_0x2b6573]['y'];
if((_0x309dde<=_0x811436&&_0x811436<_0x2b6573||_0x2b6573<=_0x811436&&_0x811436<_0x309dde)&&_0x2473d4<(_0xa0848f-_0x231bef)*(_0x811436-_0x309dde)/(_0x2b6573-_0x309dde)+_0x231bef)_0x45b4d9=!_0x45b4d9;

}return _0x45b4d9;

},'circleContains':function(_0x1f10e6,_0x58c2c9,_0x449676){
return 0x0<_0x1f10e6['radius']&&_0x58c2c9>=_0x1f10e6['left']&&_0x58c2c9<=_0x1f10e6['right']&&_0x449676>=_0x1f10e6['top']&&_0x449676<=_0x1f10e6['bottom']?(_0x1f10e6['x']-_0x58c2c9)*(_0x1f10e6['x']-_0x58c2c9)+(_0x1f10e6['y']-_0x449676)*(_0x1f10e6['y']-_0x449676)<=_0x1f10e6['radius']*_0x1f10e6['radius']:!0x1;

},'catmullRom':function(_0x167f38,_0x45eb33,_0x481f6c,_0x254c2e,_0x16e9b8){
_0x167f38=0.5*(_0x481f6c-_0x167f38);
_0x254c2e=0.5*(_0x254c2e-_0x45eb33);
var _0x4693c6=_0x16e9b8*_0x16e9b8;
return(0x2*_0x45eb33-0x2*_0x481f6c+_0x167f38+_0x254c2e)*_0x16e9b8*_0x4693c6+(-0x3*_0x45eb33+0x3*_0x481f6c-0x2*_0x167f38-_0x254c2e)*_0x4693c6+_0x167f38*_0x16e9b8+_0x45eb33;

},'catmullRomInterpolation':function(_0x3200e3,_0x211e0d){
var _0x436aa9=_0x3200e3['length']-0x1,_0xf336da=_0x436aa9*_0x211e0d,_0x288ed2=Math['floor'](_0xf336da);
return _0x3200e3[0x0]===_0x3200e3[_0x436aa9]?(0x0>_0x211e0d&&(_0x288ed2=Math['floor'](_0xf336da=_0x436aa9*(0x1+_0x211e0d))),this['catmullRom'](_0x3200e3[(_0x288ed2-0x1+_0x436aa9)%_0x436aa9],_0x3200e3[_0x288ed2],_0x3200e3[(_0x288ed2+0x1)%_0x436aa9],_0x3200e3[(_0x288ed2+0x2)%_0x436aa9],_0xf336da-_0x288ed2)):0x0>_0x211e0d?_0x3200e3[0x0]-(this['catmullRom'](_0x3200e3[0x0],_0x3200e3[0x0],_0x3200e3[0x1],_0x3200e3[0x1],-_0xf336da)-_0x3200e3[0x0]):0x1<_0x211e0d?_0x3200e3[_0x436aa9]-(this['catmullRom'](_0x3200e3[_0x436aa9],_0x3200e3[_0x436aa9],_0x3200e3[_0x436aa9-0x1],_0x3200e3[_0x436aa9-0x1],_0xf336da-_0x436aa9)-_0x3200e3[_0x436aa9]):this['catmullRom'](_0x3200e3[_0x288ed2?_0x288ed2-0x1:0x0],_0x3200e3[_0x288ed2],_0x3200e3[_0x436aa9<_0x288ed2+0x1?_0x436aa9:_0x288ed2+0x1],_0x3200e3[_0x436aa9<_0x288ed2+0x2?_0x436aa9:_0x288ed2+0x2],_0xf336da-_0x288ed2);

},'factorial':function(_0x437e24){
if(0x0===_0x437e24)return 0x1;
for(var _0x2dab75=_0x437e24;
--_0x437e24;
)_0x2dab75*=_0x437e24;
return _0x2dab75;

},'bernstein':function(_0xc6a36f,_0x5d3f6a){
return this['factorial'](_0xc6a36f)/this['factorial'](_0x5d3f6a)/this['factorial'](_0xc6a36f-_0x5d3f6a);

},'bezierInterpolation':function(_0x57abe8,_0x1d7644){
for(var _0x2f6ae5=0x0,_0x144704=_0x57abe8['length']-0x1,_0x13543f=0x0;
_0x13543f<=_0x144704;
_0x13543f++)_0x2f6ae5+=Math['pow'](0x1-_0x1d7644,_0x144704-_0x13543f)*Math['pow'](_0x1d7644,_0x13543f)*_0x57abe8[_0x13543f]*this['bernstein'](_0x144704,_0x13543f);
return _0x2f6ae5;

},'linear':function(_0x39c098,_0x4756b0,_0x6bfe2a){
return(_0x4756b0-_0x39c098)*_0x6bfe2a+_0x39c098;

},'linearInterpolation':function(_0x59cdf7,_0x40e65b){
var _0x4f5cb4=_0x59cdf7['length']-0x1,_0x9a30e1=_0x4f5cb4*_0x40e65b,_0x84ecae=Math['floor'](_0x9a30e1);
return 0x0>_0x40e65b?this['linear'](_0x59cdf7[0x0],_0x59cdf7[0x1],_0x9a30e1):0x1<_0x40e65b?this['linear'](_0x59cdf7[_0x4f5cb4],_0x59cdf7[_0x4f5cb4-0x1],_0x4f5cb4-_0x9a30e1):this['linear'](_0x59cdf7[_0x84ecae],_0x59cdf7[_0x84ecae+0x1>_0x4f5cb4?_0x4f5cb4:_0x84ecae+0x1],_0x9a30e1-_0x84ecae);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-debug')['defines'](function(){
ig['CustomDebug']=ig['Class']['extend']({
'init':function(){

},'rect':function(_0x1120e7,_0x13198c,_0xbe5688,_0xde4bc5){
var _0x242bd7=ig['system']['context'];
_0x242bd7['save']();
_0x242bd7['globalAlpha']=_0xbe5688;
_0xde4bc5&&(_0x242bd7['strokeStyle']=_0xde4bc5['fill'],_0x242bd7['lineWidth']=_0xde4bc5['lineWidth'],_0x242bd7['strokeRect'](_0x1120e7['x'],_0x1120e7['y'],_0x1120e7['width'],_0x1120e7['height']));
_0x242bd7['fillStyle']=_0x13198c;
_0x242bd7['fillRect'](_0x1120e7['x'],_0x1120e7['y'],_0x1120e7['width'],_0x1120e7['height']);
_0x242bd7['restore']();

},'circle':function(_0x797c8,_0x44cbd5,_0x599ff0,_0xfacef9){
var _0x5f1419=ig['system']['context'];
_0x5f1419['save']();
_0x5f1419['globalAlpha']=_0x599ff0;
_0x5f1419['beginPath']();
_0x5f1419['arc'](_0x797c8['x'],_0x797c8['y'],_0x797c8['radius'],0x0,0x2*Math['PI'],!0x1);
_0xfacef9&&(ctx['strokeStyle']=_0xfacef9['fill'],ctx['lineWidth']=_0xfacef9['lineWidth'],ctx['stroke']());
_0x5f1419['fillStyle']=_0x44cbd5;
_0x5f1419['fill']();
_0x5f1419['restore']();

},'polygon':function(_0x119c12,_0x282c23,_0x11fac9,_0xea1de9){
if(_0x119c12['points']&&0x0!=_0x119c12['points']['length']){
var _0x12c2b0=ig['system']['context'];
_0x12c2b0['save']();
_0x12c2b0['globalAlpha']=_0x11fac9;
_0x12c2b0['beginPath']();
_0x11fac9=_0x119c12['points'][0x0];
_0x12c2b0['moveTo'](_0x11fac9['x'],_0x11fac9['y']);
_0x119c12=_0x119c12['points'];
for(var _0x5aed6e=0x1;
_0x5aed6e<_0x119c12['length'];
_0x5aed6e++)_0x11fac9=_0x119c12[_0x5aed6e],_0x12c2b0['lineTo'](_0x11fac9['x'],_0x11fac9['y']);
_0x12c2b0['closePath']();
_0xea1de9&&(_0x12c2b0['strokeStyle']=_0xea1de9['fill'],_0x12c2b0['lineWidth']=_0xea1de9['lineWidth'],_0x12c2b0['stroke']());
_0x12c2b0['fillStyle']=_0x282c23;
_0x12c2b0['fill']();
_0x12c2b0['restore']();

}
},'satPolygon':function(_0x426694,_0xa7c0ec,_0x81a7d0,_0x285718){
var _0x26ed29=ig['system']['context'];
_0x26ed29['save']();
_0x26ed29['globalAlpha']=_0x81a7d0;
_0x26ed29['beginPath']();
_0x81a7d0=_0x426694['pointList'][0x0];
_0x26ed29['moveTo'](_0x81a7d0['x'],_0x81a7d0['y']);
_0x426694=_0x426694['pointList'];
for(var _0x19e415=0x1;
_0x19e415<_0x426694['length'];
_0x19e415++)_0x81a7d0=_0x426694[_0x19e415],_0x26ed29['lineTo'](_0x81a7d0['x'],_0x81a7d0['y']);
_0x26ed29['closePath']();
_0x285718&&(_0x26ed29['strokeStyle']=_0x285718['fill'],_0x26ed29['lineWidth']=_0x285718['lineWidth'],_0x26ed29['stroke']());
_0x26ed29['fillStyle']=_0xa7c0ec;
_0x26ed29['fill']();
_0x26ed29['restore']();

},'satCircle':function(_0x333996,_0x31811f,_0x4da5f2,_0xdb6257){
var _0x465243=ig['system']['context'];
_0x465243['save']();
_0x465243['globalAlpha']=_0x4da5f2;
_0x465243['beginPath']();
_0x465243['arc'](_0x333996['center']['x'],_0x333996['center']['y'],_0x333996['radius'],0x0,0x2*Math['PI'],!0x1);
_0xdb6257&&(ctx['strokeStyle']=_0xdb6257['fill'],ctx['lineWidth']=_0xdb6257['lineWidth'],ctx['stroke']());
_0x465243['fillStyle']=_0x31811f;
_0x465243['fill']();
_0x465243['restore']();

},'roundRect':function(_0x4115f9,_0xfd018f,_0x2aa182,_0x317a47){
var _0x156e40=ig['system']['context'];
_0x156e40['save']();
_0x156e40['beginPath']();
_0x156e40['moveTo'](_0x4115f9['x']+_0x4115f9['radius'],_0x4115f9['y']);
_0x156e40['lineTo'](_0x4115f9['x']+_0x4115f9['width']-_0x4115f9['radius'],_0x4115f9['y']);
_0x156e40['quadraticCurveTo'](_0x4115f9['x']+_0x4115f9['width'],_0x4115f9['y'],_0x4115f9['x']+_0x4115f9['width'],_0x4115f9['y']+_0x4115f9['radius']);
_0x156e40['lineTo'](_0x4115f9['x']+_0x4115f9['width'],_0x4115f9['y']+_0x4115f9['height']-_0x4115f9['radius']);
_0x156e40['quadraticCurveTo'](_0x4115f9['x']+_0x4115f9['width'],_0x4115f9['y']+_0x4115f9['height'],_0x4115f9['x']+_0x4115f9['width']-_0x4115f9['radius'],_0x4115f9['y']+_0x4115f9['height']);
_0x156e40['lineTo'](_0x4115f9['x']+_0x4115f9['radius'],_0x4115f9['y']+_0x4115f9['height']);
_0x156e40['quadraticCurveTo'](_0x4115f9['x'],_0x4115f9['y']+_0x4115f9['height'],_0x4115f9['x'],_0x4115f9['y']+_0x4115f9['height']-_0x4115f9['radius']);
_0x156e40['lineTo'](_0x4115f9['x'],_0x4115f9['y']+_0x4115f9['radius']);
_0x156e40['quadraticCurveTo'](_0x4115f9['x'],_0x4115f9['y'],_0x4115f9['x']+_0x4115f9['radius'],_0x4115f9['y']);
_0x156e40['closePath']();
_0x156e40['globalAlpha']=_0x2aa182;
_0x317a47&&(_0x156e40['strokeStyle']=_0x317a47['fill'],_0x156e40['lineWidth']=_0x317a47['lineWidth'],_0x156e40['stroke']());
_0x156e40['fillStyle']=_0xfd018f;
_0x156e40['fill']();
_0x156e40['restore']();

},'halfCircleRect':function(_0x208767,_0x46261a,_0x5d8a8,_0x44aa1e){
var _0x4a1f45=ig['system']['context'];
_0x4a1f45['save']();
_0x4a1f45['beginPath']();
var _0x4e69c7=_0x208767['x']+_0x208767['radius']+_0x208767['tipRad'],_0x26301c=_0x208767['width']-0x2*_0x208767['radius']-0x2*_0x208767['tipRad'];
_0x4a1f45['moveTo'](_0x4e69c7,_0x208767['y']);
_0x4a1f45['lineTo'](_0x4e69c7+_0x26301c,_0x208767['y']);
var _0x482873=_0x208767['x']+_0x208767['width'],_0x20e96b=_0x208767['y']+_0x208767['height']/0x2,_0x5e036f=_0x4e69c7+_0x26301c+_0x208767['tipRad'],_0x3d2e83=_0x208767['y'],_0x241867=ig['game']['math']['angleBetween'](_0x5e036f,_0x3d2e83,_0x482873,_0x20e96b),_0x416284=_0x5e036f+Math['cos'](_0x241867)*_0x208767['tipRad'],_0x241867=_0x3d2e83+Math['sin'](_0x241867)*_0x208767['tipRad'];
_0x4a1f45['quadraticCurveTo'](_0x5e036f,_0x3d2e83,_0x416284,_0x241867);
_0x3d2e83=_0x208767['y']+_0x208767['height'];
_0x241867=ig['game']['math']['angleBetween'](_0x5e036f,_0x3d2e83,_0x482873,_0x20e96b);
_0x416284=_0x5e036f+Math['cos'](_0x241867)*_0x208767['tipRad'];
_0x241867=_0x3d2e83+Math['sin'](_0x241867)*_0x208767['tipRad'];
_0x4a1f45['quadraticCurveTo'](_0x482873,_0x20e96b,_0x416284,_0x241867);
_0x4a1f45['quadraticCurveTo'](_0x5e036f,_0x3d2e83,_0x4e69c7+_0x26301c,_0x208767['y']+_0x208767['height']);
_0x482873=_0x208767['y']+_0x208767['height'];
_0x4a1f45['lineTo'](_0x4e69c7,_0x482873);
_0x26301c=_0x4e69c7-_0x208767['tipRad'];
_0x3d2e83=ig['game']['math']['angleBetween'](_0x26301c,_0x482873,_0x208767['x'],_0x20e96b);
_0x5e036f=_0x26301c+Math['cos'](_0x3d2e83)*_0x208767['tipRad'];
_0x3d2e83=_0x482873+Math['sin'](_0x3d2e83)*_0x208767['tipRad'];
_0x4a1f45['quadraticCurveTo'](_0x26301c,_0x482873,_0x5e036f,_0x3d2e83);
_0x482873=_0x208767['y'];
_0x3d2e83=ig['game']['math']['angleBetween'](_0x26301c,_0x482873,_0x208767['x'],_0x20e96b);
_0x5e036f=_0x26301c+Math['cos'](_0x3d2e83)*_0x208767['tipRad'];
_0x3d2e83=_0x482873+Math['sin'](_0x3d2e83)*_0x208767['tipRad'];
_0x4a1f45['quadraticCurveTo'](_0x208767['x'],_0x20e96b,_0x5e036f,_0x3d2e83);
_0x4a1f45['quadraticCurveTo'](_0x26301c,_0x482873,_0x4e69c7,_0x208767['y']);
_0x4a1f45['globalAlpha']=_0x5d8a8;
_0x44aa1e&&(_0x4a1f45['strokeStyle']=_0x44aa1e['fill'],_0x4a1f45['lineWidth']=_0x44aa1e['lineWidth'],_0x4a1f45['stroke']());
_0x4a1f45['fillStyle']=_0x46261a;
_0x4a1f45['fill']();
_0x4a1f45['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-signal')['defines'](function(){
ig['AddSignal']=ig['Class']['extend']({
'init':function(_0x37b036){
this['events']=[];
this['bindObject']=_0x37b036;

},'add':function(_0x4fdc35,_0x200b95){
if('function'!==typeof _0x4fdc35)throw'Argument\x20not\x20a\x20function';
this['events']['push'](_0x4fdc35['bind'](_0x200b95));

},'dispatch':function(){
for(var _0x43174a=0x0;
_0x43174a<this['events']['length'];
_0x43174a++)(0x0,this['events'][_0x43174a])(this['bindObject']);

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

},'setTime':function(_0x5a45ca){
this['_desiredFps']=_0x5a45ca;
this['physicsElapsed']=0x1/_0x5a45ca;
this['physicsElapsedMS']=0x3e8*this['physicsElapsed'];

},'update':function(){
var _0x166e70=0x1/ ig['system']['tick'];
_0x166e70!=this['_desiredFps']&&this['setTime'](_0x166e70);

}
});
ig['TimeEvent']=ig['Class']['extend']({
'events':[],'add':function(_0x52ca1a,_0x559e50,_0x3a70cd,_0x1310a9){
_0x52ca1a={
'curTime':0x0,'duration':_0x52ca1a,'callFunction':_0x559e50,'bindObject':null,'isLooping':_0x1310a9?_0x1310a9:!0x1,'timer':new ig['Timer'](),'loopCount':0x0,'isPaused':!0x1
};
_0x52ca1a['callFunction']=new ig['AddSignal'](_0x52ca1a);
_0x52ca1a['callFunction']['add'](_0x559e50,_0x3a70cd);
_0x52ca1a['bindObject']=_0x3a70cd;
this['events']['push'](_0x52ca1a);
return _0x52ca1a;

},'pauseAll':function(){
for(var _0x57f995=0x0;
_0x57f995<this['events']['length'];
_0x57f995++)this['events'][_0x57f995]['isPaused']=!0x0;

},'resumeAll':function(){
for(var _0x32dafd=0x0;
_0x32dafd<this['events']['length'];
_0x32dafd++){
var _0x2d62a5=this['events'][_0x32dafd];
_0x2d62a5['timer']=new ig['Timer']();
_0x2d62a5['isPaused']=!0x1;

}
},'pause':function(_0x223d65){
_0x223d65['isPaused']=!0x0;

},'resume':function(_0x935faa){
_0x935faa['timer']=new ig['Timer']();
_0x935faa['isPaused']=!0x1;

},'remove':function(_0x114537){
_0x114537=this['events']['indexOf'](_0x114537);
0x0>_0x114537||this['events']['splice'](_0x114537,0x1);

},'removeAll':function(){
this['events']=[];

},'updateEvent':function(_0x546a5f){
!_0x546a5f['isPaused']&&_0x546a5f['curTime']<_0x546a5f['duration']&&(_0x546a5f['curTime']+=0.001*ig['game']['customTime']['physicsElapsedMS'],_0x546a5f['curTime']>=_0x546a5f['duration']&&(_0x546a5f['callFunction']['dispatch'](),_0x546a5f['isLooping']?(_0x546a5f['curTime']=0x0,_0x546a5f['loopCount']++):this['remove'](_0x546a5f)));

},'update':function(){
for(var _0x296d6f=0x0;
_0x296d6f<this['events']['length'];
_0x296d6f++)this['updateEvent'](this['events'][_0x296d6f]);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.geometry')['defines'](function(){
ig['Geometry']=ig['Class']['extend']({
'rectangle':function(_0x56b3d6,_0x38e004,_0x103ddb,_0x3106ab){
var _0x5add53={
'x':0x0,'y':0x0,'width':0x0,'height':0x0,'right':0x0,'bottom':0x0,'halfWidth':0x0,'halfHeight':0x0
};
_0x5add53['x']=_0x56b3d6;
_0x5add53['y']=_0x38e004;
_0x5add53['width']=_0x103ddb;
_0x5add53['height']=_0x3106ab;
_0x5add53['right']=_0x56b3d6+_0x103ddb;
_0x5add53['bottom']=_0x38e004+_0x3106ab;
_0x5add53['halfWidth']=0.5*_0x103ddb;
_0x5add53['halfHeight']=0.5*_0x3106ab;
_0x5add53['centerX']=_0x5add53['x']+_0x5add53['halfWidth'];
_0x5add53['centerY']=_0x5add53['y']+_0x5add53['halfHeight'];
return _0x5add53;

},'roundRect':function(_0x9a4ad8,_0x1b64fa,_0x58d1ea,_0x170fac,_0x1fea15){
_0x9a4ad8=this['rectangle'](_0x9a4ad8,_0x1b64fa,_0x58d1ea,_0x170fac);
_0x9a4ad8['radius']=_0x1fea15;
return _0x9a4ad8;

},'halfCircleRect':function(_0x529898,_0x1e8365,_0x18d591,_0x1b6326,_0x31c5b8,_0x2216ce){
_0x529898=this['rectangle'](_0x529898,_0x1e8365,_0x18d591,_0x1b6326);
_0x529898['radius']=_0x31c5b8;
_0x529898['tipRad']=_0x2216ce;
return _0x529898;

},'circle':function(_0x14b4d1,_0x501b0e,_0x5cbbad){
var _0x18b5c5={
'x':0x0,'y':0x0,'diameter':0x0,'radius':0x0,'right':0x0,'left':0x0,'top':0x0,'bottom':0x0
};
_0x18b5c5['x']=_0x14b4d1;
_0x18b5c5['y']=_0x501b0e;
_0x18b5c5['diameter']=_0x5cbbad;
_0x18b5c5['radius']=0.5*_0x5cbbad;
_0x18b5c5['left']=_0x14b4d1-_0x18b5c5['radius'];
_0x18b5c5['right']=_0x14b4d1+_0x18b5c5['radius'];
_0x18b5c5['top']=_0x501b0e-_0x18b5c5['radius'];
_0x18b5c5['bottom']=_0x501b0e+_0x18b5c5['radius'];
return _0x18b5c5;

},'polygon':function(_0x2bda36){
var _0x10a582={
'points':[],'closed':!0x0
};
_0x10a582['points']=_0x2bda36;
return _0x10a582;

}
});
ig['Polygon']=ig['Class']['extend']({
'points':[],'closed':!0x0,'init':function(_0x27b8e0){
this['points']=_0x27b8e0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.world')['defines'](function(){
ig['World']={

};
ig['World']['globalPos']=function(_0xac3a45){
var _0x3f5939=_0xac3a45['x'],_0x39e437=_0xac3a45['y'];
return _0xac3a45['groupParent']?ig['World']['parentPos'](_0xac3a45['groupParent'],_0x3f5939,_0x39e437):{
'x':_0x3f5939,'y':_0x39e437
};

};
ig['World']['parentPos']=function(_0x210852,_0x189a59,_0x20cdd4){
_0x189a59={
'x':_0x189a59?_0x189a59:0x0,'y':_0x20cdd4?_0x20cdd4:0x0
};
for(_0x20cdd4=!0x1;
!_0x20cdd4;
)_0x189a59=ig['World']['countPos'](_0x210852,_0x189a59),_0x210852['groupParent']?_0x210852=_0x210852['groupParent']:_0x20cdd4=!0x0;
return _0x189a59;

};
ig['World']['countPos']=function(_0x21e4a9,_0x4c5572){
_0x4c5572['x']=_0x4c5572['x']*_0x21e4a9['scale']['x']+_0x21e4a9['x'];
_0x4c5572['y']=_0x4c5572['y']*_0x21e4a9['scale']['y']+_0x21e4a9['y'];
return ig['World']['checkPointRotate'](_0x21e4a9,_0x21e4a9['_rotation'],_0x4c5572);

};
ig['World']['checkPointRotate']=function(_0x20c51f,_0x5eaf8e,_0x423d79){
var _0x493a26=_0x20c51f['x'];
_0x20c51f=_0x20c51f['y'];
var _0x2dd772=_0x423d79['x'],_0x29de21=_0x423d79['y'];
_0x423d79=ig['game']['math']['distance'](_0x493a26,_0x20c51f,_0x2dd772,_0x29de21);
_0x2dd772=ig['game']['math']['angleBetween'](_0x493a26,_0x20c51f,_0x2dd772,_0x29de21);
_0x29de21={
'x':0x0,'y':0x0
};
_0x29de21['x']=_0x493a26+_0x423d79*Math['cos'](_0x5eaf8e+_0x2dd772);
_0x29de21['y']=_0x20c51f+_0x423d79*Math['sin'](_0x5eaf8e+_0x2dd772);
return _0x29de21;

};
ig['World']['getBounds']=function(_0x5e32d8){
for(var _0x6621b8=_0x5e32d8[0x0],_0x320fa5=_0x6621b8['x'],_0x38b2fb=_0x6621b8['x'],_0x4e47af=_0x6621b8['y'],_0x6621b8=_0x6621b8['y'],_0x584818=0x0;
_0x584818<_0x5e32d8['length'];
_0x584818++){
var _0x1679bb=_0x5e32d8[_0x584818];
_0x1679bb['x']<_0x320fa5&&(_0x320fa5=_0x1679bb['x']);
_0x1679bb['x']>_0x38b2fb&&(_0x38b2fb=_0x1679bb['x']);
_0x1679bb['y']<_0x4e47af&&(_0x4e47af=_0x1679bb['y']);
_0x1679bb['y']>_0x6621b8&&(_0x6621b8=_0x1679bb['y']);

}return ig['game']['geom']['rectangle'](_0x320fa5,_0x4e47af,_0x38b2fb-_0x320fa5,_0x6621b8-_0x4e47af);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.asset-reader')['requires']('impact.image')['defines'](function(){
ig['Asset']={

};
ig['Asset']['image']=function(_0x4f8ec5,_0x5e0412,_0x41bc68){
imgCache[_0x4f8ec5]?imgCache[_0x4f8ec5]['path']['img']=_0x5e0412:imgCache[_0x4f8ec5]={
'path':{
'img':_0x5e0412,'json':''
}
};
new ig['Image'](_0x5e0412)['load'](_0x41bc68);

};
ig['Asset']['json']=function(_0x39269b,_0x44b9e8,_0x150d65){
_0x44b9e8=_SPRITESHEET[_0x39269b];
imgCache[_0x39269b]||(imgCache[_0x39269b]={
'path':{
'img':'','json':''
}
});
ig['Asset']['getJsonDataByKey'](_0x39269b)?console['log']('json\x20data\x20exists'):jsonCache[_0x39269b]=_0x44b9e8;
_0x150d65&&_0x150d65(_0x44b9e8,_0x39269b);

};
ig['Asset']['getJsonDataByKey']=function(_0x2bafab){
var _0x5776b6=null;
(_0x2bafab=jsonCache[_0x2bafab])&&(_0x5776b6=_0x2bafab);
return _0x5776b6;

};
ig['Asset']['getJsonDataByImageName']=function(_0x33bbbc){
var _0xaae32d=null,_0x50a603;
for(_0x50a603 in jsonCache){
var _0x5c2285=jsonCache[_0x50a603];
_0x5c2285['meta']['image']==_0x33bbbc&&(_0xaae32d=_0x5c2285);

}return _0xaae32d;

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.call-asset')['defines'](function(){
ig['CallAsset']={

};
ig['CallAsset']['checkJson']=function(_0x138e85){
var _0x103626=[],_0x4c9175;
for(_0x4c9175 in jsonCache)for(var _0x52ec1f=jsonCache[_0x4c9175],_0x2269b1=0x0;
_0x2269b1<_0x52ec1f['frames']['length'];
_0x2269b1++)if(_0x52ec1f['frames'][_0x2269b1]['filename']==_0x138e85){
_0x103626['push'](_0x4c9175);
_0x103626['push'](_0x138e85);
break;

}return _0x103626;

};
ig['CallAsset']['addImage']=function(_0x5accca,_0x3a1505,_0x13319c,_0x28109d,_0x477b91){
var _0x45d93a='';
if(0x1<_0x13319c['split']('.')['length'])_0x45d93a=_0x13319c;
else if(_0x45d93a=imgCache[_0x13319c])_0x45d93a=_0x45d93a['path']['img'];
else throw'Image\x20is\x20not\x20found\x20'+_0x13319c;
_0x28109d=_0x28109d?_0x28109d:{

};
_0x477b91=_0x477b91?_0x477b91:'ig.AddImage';
'string'==typeof _0x477b91&&(_0x477b91=stringToFunction(_0x477b91));
return new _0x477b91(_0x5accca,_0x3a1505,_0x45d93a,_0x28109d);

};
ig['CallAsset']['addFrameImage']=function(_0x290463,_0x2a9651,_0xd744c5,_0x3bbfb3,_0x1270a5){
var _0x3ad39a=ig['CallAsset']['checkJson'](_0xd744c5);
if(0x2>_0x3ad39a['length'])throw'not\x20a\x20frame\x20in\x20image',_0xd744c5;
if(_0x290463=ig['CallAsset']['addImage'](_0x290463,_0x2a9651,_0x3ad39a[0x0],_0x3bbfb3,_0x1270a5))_0x290463['frameName']=_0xd744c5,_0x290463['setFrame'](),_0x290463['setProperty']();
return _0x290463;

};
ig['CallAsset']['addSprite']=function(_0x114bb6,_0x5dc7a2,_0x4137ca,_0x1ee20e,_0x599d24){
var _0x580575='';
if(0x1<_0x4137ca['split']('.')['length'])_0x580575=_0x4137ca;
else if(_0x580575=imgCache[_0x4137ca])_0x580575=_0x580575['path']['img'];
else throw'Image\x20is\x20not\x20found',_0x4137ca;
_0x1ee20e=_0x1ee20e?_0x1ee20e:{

};
_0x599d24=_0x599d24?_0x599d24:EntitySprite;
_0x114bb6=ig['game']['spawnEntity'](_0x599d24,_0x114bb6,_0x5dc7a2,_0x1ee20e);
_0x114bb6['setProperties'](_0x580575);
return _0x114bb6;

};
ig['CallAsset']['addFrame']=function(_0x4f2e8b,_0x163dc0,_0x9a8fcc,_0x6314b1,_0x4075bb){
var _0x3efa7e=ig['CallAsset']['checkJson'](_0x9a8fcc);
if(0x2>_0x3efa7e['length'])throw'not\x20a\x20frame\x20in\x20image',_0x9a8fcc;
if(_0x4f2e8b=ig['CallAsset']['addSprite'](_0x4f2e8b,_0x163dc0,_0x3efa7e[0x0],_0x6314b1,_0x4075bb))_0x4f2e8b['frameName']=_0x9a8fcc,_0x4f2e8b['setFrame'](),_0x4f2e8b['setProperty']();
return _0x4f2e8b;

};
ig['CallAsset']['addSpriter']=function(_0x36bccf,_0x220591,_0x53ae8e,_0x45f860,_0x44026e){
if(_0x53ae8e=SpriterScml['cache'][imgCache[_0x53ae8e]['path']['scml']])return _0x45f860=_0x45f860?_0x45f860:{

},_0x44026e=_0x44026e?_0x44026e:EntitySpriterGroup,_0x45f860['scml']=_0x53ae8e,ig['game']['addGroup'](_0x36bccf,_0x220591,_0x45f860,_0x44026e);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-image')['defines'](function(){
ig['CustomImage']=ig['Class']['extend']({
'x':0x0,'y':0x0,'children':[],'groupParent':null,'visible':!0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x532e8d,_0x54006c){
this['x']=_0x532e8d;
this['y']=_0x54006c;

},'pos':{
'x':0x0,'y':0x0,'setTo':function(_0x20644e,_0x339e89){
this['x']=_0x20644e;
this['y']=_0x339e89;

}
},'size':{
'x':0x0,'y':0x0
},'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x3f38cf,_0x4cc0b0){
this['x']=_0x3f38cf;
this['y']=0x0==_0x4cc0b0?_0x4cc0b0:_0x4cc0b0?_0x4cc0b0:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x43c22d,_0x2f0683){
this['x']=_0x43c22d;
this['y']=0x0==_0x2f0683?_0x2f0683:_0x2f0683?_0x2f0683:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x3865a2,_0x56391c){
this['x']=_0x3865a2*ig['system']['scale'];
this['y']=0x0==_0x56391c?_0x56391c:_0x56391c?_0x56391c*ig['system']['scale']:this['x'];

}
},'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x3c5826,_0x284c4d){
this['x']=_0x3c5826;
this['y']=0x0==_0x284c4d?0x0:_0x284c4d?_0x284c4d:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'exists':!0x0,'alive':!0x0,'_alive':!0x0,'data':null,'image':null,'loaded':!0x1,'width':0x0,'height':0x0,'init':function(_0x85e53b){
this['path']=_0x85e53b;
if(_0x85e53b=ig['Image']['cache'][_0x85e53b])this['image']=_0x85e53b,this['data']=this['image']['data'],this['loaded']=!0x0;

},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x224b7d=0x0;
_0x224b7d<this['children']['length'];
_0x224b7d++)this['children'][_0x224b7d]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x1ddd3a=0x0;
_0x1ddd3a<this['children']['length'];
_0x1ddd3a++){
var _0x238f71=this['children'][_0x1ddd3a];
_0x238f71['_alive']&&_0x238f71['revive']();

}
},'sorting':function(){
for(var _0x313954=[],_0x2c4289=0x0;
_0x2c4289<this['children']['length'];
_0x2c4289++){
var _0x5c2ce8=this['children'][_0x2c4289];
_0x5c2ce8&&_0x5c2ce8['exists']&&_0x313954['push'](_0x5c2ce8);

}this['children']=[];
for(_0x2c4289=0x0;
_0x2c4289<_0x313954['length'];
_0x2c4289++)this['children']['push'](_0x313954[_0x2c4289]);

},'update':function(){
this['sorting']();

},'draw':function(_0x341e9a,_0x4da5db,_0x247d17,_0x30710e,_0x3a0130,_0x2403c5){
if(this['loaded']&&this['visible']){
_0x247d17=_0x247d17?_0x247d17:0x0;
_0x30710e=_0x30710e?_0x30710e:0x0;
_0x3a0130=_0x3a0130?_0x3a0130:this['width'];
_0x2403c5=_0x2403c5?_0x2403c5:this['height'];
var _0x2a946f=0x0,_0x14fa2b=0x0,_0x3aa08b=_0x3a0130,_0x124b79=_0x2403c5,_0x5ea7e1=_0x3a0130,_0x315f0c=_0x2403c5;
if(this['curFrameData']){
this['curFrameData']['trimmed']&&(_0x2a946f=this['curFrameData']['spriteSourceSize']['x'],_0x14fa2b=this['curFrameData']['spriteSourceSize']['y']);
var _0x5ea7e1=this['curFrameData']['frame']['w'],_0x315f0c=this['curFrameData']['frame']['h'],_0x3aa08b=_0x2a946f+_0x5ea7e1,_0x3916af=_0x14fa2b+_0x315f0c,_0x14593f=0x0,_0x124b79=0x0;
_0x3a0130<_0x3aa08b&&(_0x14593f=_0x3aa08b-_0x3a0130);
_0x2403c5<_0x3916af&&(_0x124b79=_0x3916af-_0x2403c5);
_0x3aa08b=_0x5ea7e1-_0x14593f;
_0x124b79=_0x315f0c-_0x124b79;
if(0x0>=_0x3aa08b||0x0>=_0x124b79)return;

}_0x341e9a+=_0x2a946f;
_0x4da5db+=_0x14fa2b;
ig['system']['context']['save']();
ig['system']['context']['drawImage'](this['data'],_0x247d17,_0x30710e,_0x3aa08b,_0x124b79,ig['system']['getDrawPos'](_0x341e9a),ig['system']['getDrawPos'](_0x4da5db),_0x3aa08b,_0x124b79);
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
},'init':function(_0x2ae07f,_0x1b899a){
ig['merge'](this,_0x1b899a);
this['imgName']='';
for(var _0x4ca46e in imgCache)imgCache[_0x4ca46e]['path']['img']==_0x2ae07f&&(this['imgName']=_0x4ca46e);
this['parent'](_0x2ae07f);
this['checkProperties']();

},'checkProperties':function(){
var _0x2bdb50=ig['Image']['cache'][this['path']],_0x33b12c=this['imgName']['split']('.'),_0x33b12c=jsonCache[_0x33b12c[0x0]];
if(_0x2bdb50)this['width']=_0x2bdb50['width'],this['height']=_0x2bdb50['height'];
else throw'image\x20hasn\x27t\x20been\x20loaded',this['imgName'];
_0x33b12c&&(this['spriteData']=_0x33b12c);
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
for(var _0x1c84c4=null,_0x4be0c3=0x0;
_0x4be0c3<this['spriteData']['frames']['length'];
_0x4be0c3++){
var _0x2fbc9e=this['spriteData']['frames'][_0x4be0c3];
if(_0x2fbc9e['filename']==this['frameName']){
_0x1c84c4=_0x2fbc9e;
break;

}
}if(_0x1c84c4)this['sourceX']=_0x1c84c4['frame']['x'],this['sourceY']=_0x1c84c4['frame']['y'],this['width']=_0x1c84c4['sourceSize']['w'],this['height']=_0x1c84c4['sourceSize']['h'],this['size']['x']=_0x1c84c4['sourceSize']['w'],this['size']['y']=_0x1c84c4['sourceSize']['h'],this['fullSize']['x']=this['size']['x'],this['fullSize']['y']=this['size']['y'],this['drawSize']['x']=this['size']['x'],this['drawSize']['y']=this['size']['y'],this['curFrameData']=_0x1c84c4;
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
'init':function(_0x3a950f,_0x2507f6,_0xf10e,_0x4a1241){
this['parent'](_0xf10e,_0x4a1241);
this['x']=_0x3a950f;
this['y']=_0x2507f6;

},'draw':function(){
0x1>this['size']['x']||0x1>this['size']['y']?(this['checkProperties'](),this['setFrame'](),this['spriteParent']['width']=this['width'],this['spriteParent']['height']=this['height'],this['spriteParent']['size']['x']=this['width'],this['spriteParent']['size']['y']=this['height']):0x1>this['drawSize']['x']||0x1>this['drawSize']['y']||this['parent'](this['x'],this['y'],this['sourceX'],this['sourceY'],this['drawSize']['x'],this['drawSize']['y']);

}
});
ig['SpriteAnimation']=ig['Class']['extend']({
'timer':null,'sequence':[],'frame':0x0,'tile':0x0,'loopCount':0x0,'isPlaying':!0x1,'init':function(_0x45ab2d,_0x5dfddd,_0x4a90d3,_0x56ff86,_0x193449){
this['spriteParent']=_0x193449;
this['sheet']=_0x45ab2d;
this['pivot']={
'x':_0x45ab2d['width']/0x2,'y':_0x45ab2d['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x5dfddd;
this['sequence']=_0x4a90d3;
this['stop']=!!_0x56ff86;
this['tile']=this['sequence'][0x0];
this['setFrame']();
this['onComplete']=new ig['AddSignal'](_0x193449);
this['onLoop']=new ig['AddSignal'](_0x193449);
this['onEnterFrame']=new ig['AddSignal'](_0x193449);
this['onStart']=new ig['AddSignal'](_0x193449);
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

},'gotoFrame':function(_0x2a4e07){
this['timer']['set'](this['frameTime']*-_0x2a4e07-0.0001);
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
var _0x514f8d=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x514f8d/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x514f8d%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];
0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1;
0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1);
this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['setFrame'](),this['onEnterFrame']['dispatch']());
this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['onComplete']['dispatch']()):this['isComplete']=!0x1;

}
}
});
ig['GenerateFrameNames']=function(_0x578e62,_0x3cbf21,_0x3f11d0,_0x362bbb,_0x2a324c){
void 0x0===_0x362bbb&&(_0x362bbb='');
var _0x4c8538=[],_0x46f67b='';
if(_0x3cbf21<_0x3f11d0)for(;
_0x3cbf21<=_0x3f11d0;
_0x3cbf21++){
_0x46f67b='';
if('number'===typeof _0x2a324c){
var _0x21138e=_0x3cbf21['toString']();
if(_0x21138e['length']<_0x2a324c)for(var _0x3e2b72=_0x2a324c-_0x21138e['length'],_0x5d7b24=0x0;
_0x5d7b24<_0x3e2b72;
_0x5d7b24++)_0x46f67b+='0';
_0x46f67b+=_0x21138e;

}else _0x46f67b=_0x3cbf21['toString']();
_0x46f67b=_0x578e62+_0x46f67b+_0x362bbb;
_0x4c8538['push'](_0x46f67b);

}else for(;
_0x3cbf21>=_0x3f11d0;
_0x3cbf21--){
if('number'===typeof _0x2a324c){
_0x21138e=_0x3cbf21['toString']();
if(_0x21138e['length']<_0x2a324c){
_0x3e2b72=_0x2a324c-_0x21138e['length'];
for(_0x5d7b24=0x0;
_0x5d7b24<_0x3e2b72;
_0x5d7b24++)_0x46f67b+='0';

}_0x46f67b+=_0x21138e;

}else _0x46f67b=_0x3cbf21['toString']();
_0x46f67b=_0x578e62+_0x46f67b+_0x362bbb;
_0x4c8538['push'](_0x46f67b);

}return _0x4c8538;

};

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.custom-entity')['requires']('impact.entity')['defines'](function(){
EntityPos=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0xca23d5){
this['parentObj']=_0xca23d5;
this['x']=_0xca23d5['x'];
this['y']=_0xca23d5['y'];

},'setTo':function(_0x1f9ab3,_0x4e1cf9){
this['x']=_0x1f9ab3?_0x1f9ab3:this['x'];
this['y']=_0x4e1cf9?_0x4e1cf9:this['y'];
this['parentObj']['x']=this['x'];
this['parentObj']['y']=this['y'];

}
});
EntityCustomEntity=ig['Entity']['extend']({
'name':'Entity','exists':!0x0,'alive':!0x0,'_alive':!0x0,'visible':!0x0,'_visible':!0x0,'zIndex':-0x1,'isResponsive':!0x0,'x':0x0,'y':0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x17d3c7,_0x2c4c1f){
this['x']=_0x17d3c7?_0x17d3c7:this['x'];
this['y']=_0x2c4c1f?_0x2c4c1f:this['x'];

},'children':[],'groupParent':null,'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x30dcd2,_0x4c43e6){
this['x']=_0x30dcd2;
this['y']=0x0==_0x4c43e6?0x0:_0x4c43e6?_0x4c43e6:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x557ad5,_0x59ad16){
this['x']=_0x557ad5;
this['y']=0x0==_0x59ad16?0x0:_0x59ad16?_0x59ad16:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0xe756bd,_0x54ff51){
this['x']=Math['abs'](_0xe756bd)*ig['system']['scale'];
this['y']=0x0==_0x54ff51?0x0:_0x54ff51?Math['abs'](_0x54ff51)*ig['system']['scale']:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','width':0x0,'height':0x0,'angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'isClicked':!0x1,'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x2e2d47,_0x4ae66d){
this['x']=_0x2e2d47;
this['y']=0x0==_0x4ae66d?0x0:_0x4ae66d?_0x4ae66d:this['x'];

}
},'gravityFactor':0x0,'forseenVisible':!0x1,'init':function(_0x48e4ff,_0x24d8e1,_0x3c55ce){
this['parent'](_0x48e4ff,_0x24d8e1,_0x3c55ce);
this['position']=new EntityPos(this);

},'setProperty':function(){

},'setRotation':function(_0x13c037){
this['_rotation']=_0x13c037;
this['angle']=this['rotation']['toDeg']();

},'setAngle':function(_0x34907f){
this['_angle']=_0x34907f;
this['rotation']=this['angle']['toRad']();

},'getBounds':function(_0x2c34fb,_0x141cc7,_0x22ce6c,_0x3b39f5){
for(var _0x10c9ec=0x0;
_0x10c9ec<this['children']['length'];
_0x10c9ec++){
var _0x1565e8=this['children'][_0x10c9ec];
_0x1565e8&&_0x1565e8['exists']&&_0x1565e8['getBounds']&&(_0x1565e8=_0x1565e8['getBounds'](),null==_0x2c34fb?_0x2c34fb=_0x1565e8['x']:_0x1565e8['x']<_0x2c34fb&&(_0x2c34fb=_0x1565e8['x']),null==_0x141cc7?_0x141cc7=_0x1565e8['right']:_0x1565e8['right']>_0x141cc7&&(_0x141cc7=_0x1565e8['right']),null==_0x22ce6c?_0x22ce6c=_0x1565e8['y']:_0x1565e8['y']<_0x22ce6c&&(_0x22ce6c=_0x1565e8['y']),null==_0x3b39f5?_0x3b39f5=_0x1565e8['bottom']:_0x1565e8['bottom']>_0x3b39f5&&(_0x3b39f5=_0x1565e8['bottom']));

}return ig['game']['geom']['rectangle'](_0x2c34fb,_0x22ce6c,_0x141cc7-_0x2c34fb,_0x3b39f5-_0x22ce6c);

},'toLocal':function(_0x4dcbb6,_0xbd6f89){
return new Vector2(_0x4dcbb6-this['pos']['x'],_0xbd6f89-this['pos']['y']);

},'toGlobal':function(_0x4b8e79,_0x5ed942){
return ig['World']['parentPos'](this,_0x4b8e79,_0x5ed942);

},'updateChildren':function(){
for(var _0x29b7ea=0x0;
_0x29b7ea<this['children']['length'];
_0x29b7ea++){
var _0xa4495b=this['children'][_0x29b7ea];
_0xa4495b&&_0xa4495b['exists']&&_0xa4495b['alive']&&_0xa4495b['update']&&_0xa4495b['update']();

}this['visible']!=this['_visible']&&(this['_visible']=this['visible']);

},'drawChildren':function(){
for(var _0x57ed3c=0x0;
_0x57ed3c<this['children']['length'];
_0x57ed3c++){
var _0x459f38=this['children'][_0x57ed3c];
_0x459f38&&_0x459f38['exists']&&_0x459f38['alive']&&_0x459f38['draw']&&_0x459f38['draw']();

}
},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x3f6842=0x0;
_0x3f6842<this['children']['length'];
_0x3f6842++)this['children'][_0x3f6842]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x89b59f=0x0;
_0x89b59f<this['children']['length'];
_0x89b59f++){
var _0x4db68d=this['children'][_0x89b59f];
_0x4db68d['_alive']&&_0x4db68d['revive']();

}
},'sorting':function(){
for(var _0x81febb=[],_0x2a33a4=0x0;
_0x2a33a4<this['children']['length'];
_0x2a33a4++){
var _0x2c1c68=this['children'][_0x2a33a4];
_0x2c1c68&&_0x2c1c68['exists']&&_0x81febb['push'](_0x2c1c68);

}this['children']=[];
for(_0x2a33a4=0x0;
_0x2a33a4<_0x81febb['length'];
_0x2a33a4++)this['children']['push'](_0x81febb[_0x2a33a4]);

},'kill':function(){
this['exists']=!0x1;
for(var _0xcf786c=0x0;
_0xcf786c<this['children']['length'];
_0xcf786c++)this['children'][_0xcf786c]['kill']();
ig['game']['checkZIndexGroups']();
this['clearContext']();
this['parent']();

},'clearContext':function(){
var _0x31bcd6=ig['system']['context'];
_0x31bcd6['save']();
_0x31bcd6['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x31bcd6['restore']();

},'update':function(){
0x0>this['zIndex']||(this['sorting'](),this['parent']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-animation')['requires']('impact.animation','plugins.addon.raw-image','plugins.addon.add-signal')['defines'](function(){
ig['CustomAnimSheet']=ig['AnimationSheet']['extend']({
'init':function(_0x163c75,_0x20259f,_0x5996cf){
this['image']=new ig['RawImage'](_0x163c75);
this['width']=_0x20259f?_0x20259f:this['image']['size']['x'];
this['height']=_0x5996cf?_0x5996cf:this['image']['size']['y'];

}
});
ig['CustomAnimation']=ig['Animation']['extend']({
'init':function(_0x1cf2d0,_0x4de523,_0x13bf3f,_0x2f5253,_0x51b02f){
this['parent'](_0x1cf2d0,_0x4de523,_0x13bf3f,_0x2f5253);
this['onComplete']=new ig['AddSignal'](_0x51b02f);
this['onLoop']=new ig['AddSignal'](_0x51b02f);
this['onEnterFrame']=new ig['AddSignal'](_0x51b02f);
this['onStart']=new ig['AddSignal'](_0x51b02f);
this['isStarting']=this['isLooping']=this['isComplete']=!0x1;
this['prevFrame']=this['frame'];
this['isPaused']=!0x1;

},'update':function(){
this['isPaused']||(this['parent'](),this['sheet']['image']['update'](),0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1,0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1),this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['onEnterFrame']['dispatch']()),this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['onComplete']['dispatch']()):this['isComplete']=!0x1);

},'draw':function(_0x5f352b,_0x499f71){
var _0x131212=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x5f352b>ig['system']['width']||_0x499f71>ig['system']['height']||0x0>_0x5f352b+_0x131212||0x0>_0x499f71+_0x131212||0x1>this['sheet']['width']||0x1>this['sheet']['height']||this['sheet']['image']['drawTile'](_0x5f352b,_0x499f71,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.sprite')['requires']('game.entities.addon.custom-entity','plugins.addon.raw-image','plugins.addon.custom-animation','plugins.addon.sprite-animation','plugins.addon.add-signal')['defines'](function(){
EntitySprite=EntityCustomEntity['extend']({
'name':'Sprite','type':ig['Entity']['TYPE']['A'],'setAnimSheet':{

},'setAnims':{

},'typeSprite':0x0,'init':function(_0x3e7644,_0x4c0482,_0x4a7c95){
this['x']=_0x3e7644;
this['y']=_0x4c0482;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x3e7644,_0x4c0482,_0x4a7c95);

},'setProperties':function(_0x442e9b){
this['_frameName']=this['frameName']='';
this['anims']={

};
this['currentAnim']=null;
this['imgName']='';
for(var _0x51a774 in imgCache)imgCache[_0x51a774]['path']['img']==_0x442e9b&&(this['imgName']=_0x51a774);
this['path']=_0x442e9b;
this['animSheet']=ig['CallAsset']['addImage'](0x0,0x0,this['imgName'],{
'spriteParent':this
},'ig.SpriteAnimationSheet');
this['width']=this['animSheet']['width'];
this['height']=this['animSheet']['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'addAnim':function(_0xa5eeb9,_0x11472e,_0x59dd3f,_0x48bed7){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0xa5eeb9+'\x20to.';
_0x11472e=new ig['SpriteAnimation'](this['animSheet'],_0x11472e,_0x59dd3f,_0x48bed7,this);
return this['anims'][_0xa5eeb9]=_0x11472e;

},'playAnim':function(_0x366602){
var _0x16eb99=this['anims'][_0x366602];
_0x16eb99&&!_0x16eb99['isPlaying']&&(this['currentPlay']=_0x366602,this['currentAnim']=_0x16eb99,this['currentAnim']['isPlaying']=!0x0,this['currentAnim']['rewind']());

},'stopAnim':function(_0x45a4d8){
if((_0x45a4d8=this['anims'][_0x45a4d8])&&_0x45a4d8['isPlaying'])this['currentAnim']['isPlaying']=!0x1,this['currentPlay']='',this['currentAnim']=null,_0x45a4d8['rewind']();

},'addChild':function(_0x3b0bb0){
_0x3b0bb0['groupParent']=this;
this['children']['push'](_0x3b0bb0);
ig['game']['checkZIndexGroups']();
try{
_0x3b0bb0['setProperty']();

}catch(_0x4d8d0b){

}
},'removeChild':function(_0x3f76c7){
var _0x332257=this['children']['indexOf'](_0x3f76c7);
this['children']['splice'](_0x332257,0x1);
_0x3f76c7['zIndex']=-0x1;
_0x3f76c7['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0xbbb720,_0x801afc){
this['scale']['setTo'](_0xbbb720,_0x801afc);
this['lastScale']['setTo'](_0xbbb720,_0x801afc);
this['_scale']['setTo'](Math['abs'](_0xbbb720),Math['abs'](_0x801afc));

},'getBounds':function(){
var _0x1529e2=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x1529e2['x'],_0x1529e2['right'],_0x1529e2['y'],_0x1529e2['bottom']);

},'setProperty':function(){
var _0x9d4b4f=this['width'],_0x5b6e13=this['height'],_0x5b6e13=ig['game']['geom']['rectangle'](-(_0x9d4b4f*this['anchor']['x']),-(_0x5b6e13*this['anchor']['y']),_0x9d4b4f,_0x5b6e13),_0x9d4b4f=[];
_0x9d4b4f[0x0]={
'x':_0x5b6e13['x'],'y':_0x5b6e13['y']
};
_0x9d4b4f[0x1]={
'x':_0x5b6e13['right'],'y':_0x5b6e13['y']
};
_0x9d4b4f[0x2]={
'x':_0x5b6e13['right'],'y':_0x5b6e13['bottom']
};
_0x9d4b4f[0x3]={
'x':_0x5b6e13['x'],'y':_0x5b6e13['bottom']
};
for(_0x5b6e13=0x0;
_0x5b6e13<_0x9d4b4f['length'];
_0x5b6e13++){
var _0x2b051d=ig['World']['parentPos'](this,_0x9d4b4f[_0x5b6e13]['x'],_0x9d4b4f[_0x5b6e13]['y']);
_0x9d4b4f[_0x5b6e13]={
'x':_0x2b051d['x'],'y':_0x2b051d['y']
};

}_0x9d4b4f=ig['World']['getBounds'](_0x9d4b4f);
this['pos']['x']=_0x9d4b4f['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x9d4b4f['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5b6e13=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x5b6e13['x'],this['pos']['y']=_0x5b6e13['y']);
this['size']['x']=_0x9d4b4f['width'];
this['size']['y']=_0x9d4b4f['height'];
_0x9d4b4f=this['lastScale']['y'];
_0x5b6e13=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x5b6e13!=_0x9d4b4f)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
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
var _0x5b3a13=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x44b304=_0x5b3a13['x']+this['x']-ig['game']['screen']['x'],_0x5b3a13=_0x5b3a13['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5b3a13=ig['responsive']['toAnchor'](_0x44b304,_0x5b3a13,ig['game']['anchorType']),_0x44b304=_0x5b3a13['x'],_0x5b3a13=_0x5b3a13['y']);
var _0x4e94e4=0x1,_0xbb3058=0x1;
0x0>this['scale']['x']&&(_0x4e94e4=-0x1);
0x0>this['scale']['y']&&(_0xbb3058=-0x1);
var _0x4a2041=ig['system']['context'];
_0x4a2041['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x4a2041['translate'](ig['system']['getDrawPos'](_0x44b304),ig['system']['getDrawPos'](_0x5b3a13));
_0x4a2041['rotate'](this['rotation']);
_0x4a2041['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x4e94e4||0x0>_0xbb3058)_0x4a2041['save'](),_0x4a2041['scale'](_0x4e94e4,_0xbb3058);
_0x4a2041['translate'](ig['system']['getDrawPos'](-_0x44b304),ig['system']['getDrawPos'](-_0x5b3a13));
this['drawImage']();
this['drawChildren']();
(0x0>_0x4e94e4||0x0>_0xbb3058)&&_0x4a2041['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x4a2041['restore']();

}
},'drawImage':function(){
var _0x187f27=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0xc930af=_0x187f27['y'],_0xce82e9=this['height'];
targetX=this['x']+_0x187f27['x']-this['width']*this['anchor']['x']-ig['game']['screen']['x'];
targetY=this['y']+_0xc930af-_0xce82e9*this['anchor']['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x187f27=ig['responsive']['toAnchor'](targetX,targetY,ig['game']['anchorType']),targetX=_0x187f27['x'],targetY=_0x187f27['y']);
this['drawPos']=new Vector2(targetX,targetY);
_0x187f27=ig['system']['context'];
_0x187f27['save']();
_0x187f27['translate'](ig['system']['getDrawPos'](targetX),ig['system']['getDrawPos'](targetY));
this['animSheet']['draw']();
_0x187f27['translate'](ig['system']['getDrawPos'](-targetX),ig['system']['getDrawPos'](-targetY));
_0x187f27['restore']();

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
'name':'Group','init':function(_0xfd74cd,_0x3d171d,_0x4547f8){
this['x']=_0xfd74cd?_0xfd74cd:0x0;
this['y']=_0x3d171d?_0x3d171d:0x0;
this['parent'](_0xfd74cd,_0x3d171d,_0x4547f8);

},'add':function(_0x28b727){
_0x28b727['groupParent']=this;
this['children']['push'](_0x28b727);
ig['game']['checkZIndexGroups']();
try{
_0x28b727['setProperty']();

}catch(_0x33783c){

}this['setLength']();

},'remove':function(_0x55b558){
var _0x461605=this['children']['indexOf'](_0x55b558);
this['children']['splice'](_0x461605,0x1);
_0x55b558['zIndex']=-0x1;
_0x55b558['groupParent']=null;
ig['game']['checkZIndexGroups']();
_0x55b558['setProperty']&&_0x55b558['setProperty']();
this['setLength']();

},'removeAll':function(){
for(var _0x4dc9ee=0x0;
_0x4dc9ee<this['children']['length'];
_0x4dc9ee++){
var _0x7bc21e=this['children'][_0x4dc9ee];
_0x7bc21e['zIndex']=-0x1;
_0x7bc21e['groupParent']=null;

}this['children']=[];
ig['game']['checkZIndexGroups']();
this['setProperty']();
this['setLength']();

},'bringToTop':function(_0xd7043e){
var _0x52ff54=this['children']['indexOf'](_0xd7043e);
this['children']['splice'](_0x52ff54,0x1);
this['children']['push'](_0xd7043e);
ig['game']['checkZIndexGroups']();

},'sendToBack':function(_0x58f49c){
var _0x4322d9=this['children']['indexOf'](_0x58f49c);
this['children']['splice'](_0x4322d9,0x1);
this['children']['splice'](0x0,0x0,_0x58f49c);
ig['game']['checkZIndexGroups']();

},'getBounds':function(){
return this['parent'](this['pos']['x'],this['pos']['x'],this['pos']['y'],this['pos']['y']);

},'setProperty':function(){
var _0x2360dc=this['groupParent']?ig['World']['parentPos'](this['groupParent'],this['x'],this['y']):{
'x':this['x'],'y':this['y']
},_0x34e56a=_0x2360dc['y'];
this['pos']['x']=_0x2360dc['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x34e56a-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x2360dc=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x2360dc['x'],this['pos']['y']=_0x2360dc['y']);
_0x2360dc=this['lastScale']['y'];
_0x34e56a=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x34e56a!=_0x2360dc)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);
this['anchor']['setTo'](0x0);

},'setScale':function(_0x2c0f7d,_0x4cb9a0){
this['scale']['setTo'](_0x2c0f7d,_0x4cb9a0);
this['lastScale']['setTo'](_0x2c0f7d,_0x4cb9a0);
this['_scale']['setTo'](_0x2c0f7d,_0x4cb9a0);

},'setLength':function(){
var _0x5b6043=this['getBounds']();
this['width']=_0x5b6043['width'];
this['height']=_0x5b6043['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'sortByYAscending':function(){
for(var _0xcc4cca=[];
_0xcc4cca['length']<this['children']['length'];
){
for(var _0x13c793=null,_0x1e4c09=0x0;
_0x1e4c09<this['children']['length'];
_0x1e4c09++){
var _0x3bfdc7=this['children'][_0x1e4c09];
if(!(0x0<=_0xcc4cca['indexOf'](_0x3bfdc7)))if(_0x13c793){
var _0x23a597=_0x3bfdc7['getBounds'](),_0x23a597=_0x23a597['y']+_0x23a597['height'],_0x48b8c6=_0x13c793['getBounds']();
_0x23a597<_0x48b8c6['y']+_0x48b8c6['height']&&(_0x13c793=_0x3bfdc7);

}else _0x13c793=_0x3bfdc7;

}_0xcc4cca['push'](_0x13c793);

}this['children']=[];
for(_0x1e4c09=0x0;
_0x1e4c09<_0xcc4cca['length'];
_0x1e4c09++)_0x3bfdc7=_0xcc4cca[_0x1e4c09],this['children']['push'](_0x3bfdc7);
ig['game']['checkZIndexGroups']();
this['setLength']();

},'update':function(){
this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&(this['sorting'](),this['updateChildren'](),this['setLength'](),this['setProperty']());

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']){
var _0x5e22df=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x465f2a=_0x5e22df['x']+this['x']-ig['game']['screen']['x'],_0x5e22df=_0x5e22df['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5e22df=ig['responsive']['toAnchor'](_0x465f2a,_0x5e22df,ig['game']['anchorType']),_0x465f2a=_0x5e22df['x'],_0x5e22df=_0x5e22df['y']);
var _0x86e627=0x1,_0x1f5c7e=0x1;
0x0>this['scale']['x']&&(_0x86e627=-0x1);
0x0>this['scale']['y']&&(_0x1f5c7e=-0x1);
var _0x5ea57f=ig['system']['context'];
_0x5ea57f['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x5ea57f['translate'](ig['system']['getDrawPos'](_0x465f2a),ig['system']['getDrawPos'](_0x5e22df));
_0x5ea57f['rotate'](this['rotation']);
_0x5ea57f['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x86e627||0x0>_0x1f5c7e)_0x5ea57f['save'](),_0x5ea57f['scale'](_0x86e627,_0x1f5c7e);
_0x5ea57f['translate'](ig['system']['getDrawPos'](-_0x465f2a),ig['system']['getDrawPos'](-_0x5e22df));
this['drawChildren']();
(0x0>_0x86e627||0x0>_0x1f5c7e)&&_0x5ea57f['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
_0x5ea57f['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-image')['requires']('plugins.addon.raw-image')['defines'](function(){
ig['AddImage']=ig['RawImage']['extend']({
'name':'Image','sourceX':0x0,'sourceY':0x0,'spriteData':null,'isReady':!0x1,'isResponsive':!0x0,'init':function(_0x2395c3,_0x19809f,_0x26956f,_0x3f14f0){
this['parent'](_0x26956f,_0x3f14f0);
this['x']=_0x2395c3;
this['y']=_0x19809f;
this['oriData']=this['data'];

},'addChild':function(_0x1312b9){
_0x1312b9['groupParent']=this;
this['children']['push'](_0x1312b9);
ig['game']['checkZIndexGroups']();
try{
_0x1312b9['setProperty']();

}catch(_0x38580e){

}
},'removeChild':function(_0x107f55){
var _0x5c9c85=this['children']['indexOf'](_0x107f55);
this['children']['splice'](_0x5c9c85,0x1);
_0x107f55['zIndex']=-0x1;
_0x107f55['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setProperty':function(){
var _0x564153=this['setLength'](),_0x7998c6=_0x564153['x'],_0x564153=_0x564153['y'],_0x107540=-(_0x7998c6*this['anchor']['x']),_0x220234=-(_0x564153*this['anchor']['y']);
this['groupParent']&&ig['World']['parentPos'](this['groupParent'],this['x'],this['y']);
_0x564153=ig['game']['geom']['rectangle'](_0x107540,_0x220234,_0x7998c6,_0x564153);
_0x7998c6=[];
_0x7998c6[0x0]={
'x':_0x564153['x'],'y':_0x564153['y']
};
_0x7998c6[0x1]={
'x':_0x564153['right'],'y':_0x564153['y']
};
_0x7998c6[0x2]={
'x':_0x564153['right'],'y':_0x564153['bottom']
};
_0x7998c6[0x3]={
'x':_0x564153['x'],'y':_0x564153['bottom']
};
for(_0x564153=0x0;
_0x564153<_0x7998c6['length'];
_0x564153++)_0x107540=ig['World']['parentPos'](this,_0x7998c6[_0x564153]['x'],_0x7998c6[_0x564153]['y']),_0x7998c6[_0x564153]={
'x':_0x107540['x'],'y':_0x107540['y']
};
_0x7998c6=ig['World']['getBounds'](_0x7998c6);
this['pos']['x']=_0x7998c6['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x7998c6['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x564153=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x564153['x'],this['pos']['y']=_0x564153['y']);
this['size']['x']=_0x7998c6['width'];
this['size']['y']=_0x7998c6['height'];
_0x7998c6=this['lastScale']['y'];
_0x564153=this['scale']['y'];
(this['scale']['x']!=this['lastScale']['x']||_0x564153!=_0x7998c6)&&this['setScale'](this['scale']['x'],this['scale']['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'setLength':function(){
var _0x21a882={
'x':this['size']['x'],'y':this['size']['y']
};
this['curFrameData']?(_0x21a882['x']=this['curFrameData']['frame']['w'],_0x21a882['y']=this['curFrameData']['frame']['h']):0x0>=this['frameName']['length']&&(_0x21a882['x']=this['width'],_0x21a882['y']=this['height']);
return _0x21a882;

},'setAngle':function(_0xc5a342){
this['_angle']=_0xc5a342;
this['rotation']=this['angle']['toRad']();

},'setRotation':function(_0x2d5809){
this['_rotation']=_0x2d5809;
this['angle']=this['rotation']['toDeg']();

},'getBounds':function(){
return ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

},'updateChildren':function(){
for(var _0xe1c552=0x0;
_0xe1c552<this['children']['length'];
_0xe1c552++){
var _0x174f7b=this['children'][_0xe1c552];
_0x174f7b&&_0x174f7b['exists']&&_0x174f7b['alive']&&_0x174f7b['update']&&_0x174f7b['update']();

}
},'drawChildren':function(){
for(var _0x3a0d41=0x0;
_0x3a0d41<this['children']['length'];
_0x3a0d41++){
var _0x4768f4=this['children'][_0x3a0d41];
_0x4768f4&&_0x4768f4['exists']&&_0x4768f4['alive']&&_0x4768f4['draw']&&_0x4768f4['draw']();

}
},'kill':function(){
this['exists']=!0x1;
for(var _0x226bce=0x0;
_0x226bce<this['children']['length'];
_0x226bce++)this['children'][_0x226bce]['kill']();
ig['game']['checkZIndexGroups']();
_0x226bce=ig['system']['context'];
_0x226bce['save']();
_0x226bce['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x226bce['restore']();

},'setScale':function(_0x44bfb3,_0x5e6f35){
this['scale']['setTo'](_0x44bfb3,_0x5e6f35);
this['lastScale']['setTo'](_0x44bfb3,_0x5e6f35);
this['_scale']['setTo'](Math['abs'](_0x44bfb3),Math['abs'](_0x5e6f35));

},'update':function(){
this['parent']();
this['setProperty']();
this['updateChildren']();

},'draw':function(){
if(this['exists']&&this['visible'])if(0x1>this['size']['x']||0x1>this['size']['y'])this['checkProperties'](),this['setFrame']();
else if(!(0x1>this['drawSize']['x']||0x1>this['drawSize']['y'])){
var _0x55bec8=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x388a60=_0x55bec8['x']+this['x']-ig['game']['screen']['x'],_0x55bec8=_0x55bec8['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x55bec8=ig['responsive']['toAnchor'](_0x388a60,_0x55bec8,ig['game']['anchorType']),_0x388a60=_0x55bec8['x'],_0x55bec8=_0x55bec8['y']);
var _0x46a7aa=this['sourceX'],_0x14a014=this['sourceY'],_0x3e2e31=this['drawSize']['x'],_0x371f17=this['drawSize']['y'],_0x571822=0x1,_0x45d0e3=0x1;
0x0>this['scale']['x']&&(_0x571822=-0x1);
0x0>this['scale']['y']&&(_0x45d0e3=-0x1);
this['rotation']['toDeg']();
var _0x3c6b89=this['size']['x'],_0x163ab7=this['size']['y'];
this['curFrameData']?(_0x3c6b89=this['curFrameData']['frame']['w'],_0x163ab7=this['curFrameData']['frame']['h']):0x0>=this['frameName']['length']&&(_0x3c6b89=this['width'],_0x163ab7=this['height']);
var _0x3c6b89=_0x3c6b89*this['anchor']['x'],_0x163ab7=_0x163ab7*this['anchor']['y'],_0x4d0a64=ig['system']['context'];
_0x4d0a64['save']();
0x1!=this['alpha']&&(_0x4d0a64['globalAlpha']=this['alpha']);
_0x4d0a64['translate'](ig['system']['getDrawPos'](_0x388a60),ig['system']['getDrawPos'](_0x55bec8));
_0x4d0a64['rotate'](this['rotation']);
_0x4d0a64['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x571822||0x0>_0x45d0e3)_0x4d0a64['save'](),_0x4d0a64['scale'](_0x571822,_0x45d0e3);
_0x4d0a64['translate'](ig['system']['getDrawPos'](-_0x388a60),ig['system']['getDrawPos'](-_0x55bec8));
_0x4d0a64['translate'](ig['system']['getDrawPos'](_0x388a60-_0x3c6b89),ig['system']['getDrawPos'](_0x55bec8-_0x163ab7));
this['parent'](0x0,0x0,_0x46a7aa,_0x14a014,_0x3e2e31,_0x371f17,!0x1,!0x1);
_0x4d0a64['translate'](ig['system']['getDrawPos'](-_0x388a60+_0x3c6b89),ig['system']['getDrawPos'](-_0x55bec8+_0x163ab7));
this['drawChildren']();
(0x0>_0x571822||0x0>_0x45d0e3)&&_0x4d0a64['restore']();
0x1!=this['alpha']&&(_0x4d0a64['globalAlpha']=0x1);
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
},'init':function(_0x258bee,_0x265ba3,_0x2afeb0){
this['x']=_0x258bee;
this['y']=_0x265ba3;
this['parent'](_0x258bee,_0x265ba3,_0x2afeb0);
this['showText']='';
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);

},'inputProperty':function(_0x2b8dff,_0x5e4705,_0x291a22){
this['showText']=_0x2b8dff;
this['fontSize']=_0x5e4705;
this['fontType']=_0x291a22;
this['updateText']();

},'setShadow':function(_0x1dd3a6,_0x2b3d51,_0x5ed89a,_0x24d095,_0x2f4b9d,_0x5731a1){
void 0x0===_0x1dd3a6&&(_0x1dd3a6=0x0);
void 0x0===_0x2b3d51&&(_0x2b3d51=0x0);
void 0x0===_0x5ed89a&&(_0x5ed89a='rgba(0,\x200,\x200,\x201)');
void 0x0===_0x24d095&&(_0x24d095=0x0);
void 0x0===_0x2f4b9d&&(_0x2f4b9d=!0x0);
void 0x0===_0x5731a1&&(_0x5731a1=!0x0);
this['style']['shadowOffsetX']=_0x1dd3a6;
this['style']['shadowOffsetY']=_0x2b3d51;
this['style']['shadowColor']=_0x5ed89a;
this['style']['shadowBlur']=_0x24d095;
this['style']['shadowStroke']=_0x2f4b9d;
this['style']['shadowFill']=_0x5731a1;
this['style']['enableShadow']=!0x0;
return this;

},'checkLines':function(){
var _0x526218='';
try{
var _0x5ab0e0=this['showText'],_0x204446=_0x5ab0e0['split']('\x0a');

}catch(_0x19c775){
throw'text\x20not\x20detected';

}_0x5ab0e0=this['showText'];
_0x204446=_0x5ab0e0['split']('\x0a');
if(this['wordWrap']){
var _0x5ab0e0=ig['system']['context'],_0x4ea1a5=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x5ab0e0['save']();
_0x5ab0e0['font']=_0x4ea1a5;
0x0<this['strokeThickness']&&(_0x5ab0e0['strokeStyle']=this['stroke'],_0x5ab0e0['lineWidth']=this['strokeThickness']);
for(_0x4ea1a5=0x0;
_0x4ea1a5<_0x204446['length'];
_0x4ea1a5++){
for(var _0x4ebae6=_0x204446[_0x4ea1a5]['split']('\x20'),_0x1ff99e=0x0,_0x263c28=0x0;
_0x263c28<_0x4ebae6['length'];
_0x263c28++){
var _0xaa8945=_0x4ebae6[_0x263c28],_0x2150c1='\x20';
_0x263c28==_0x4ebae6['length']-0x1&&(_0x2150c1='');
_0xaa8945+=_0x2150c1;
_0x2150c1=_0x5ab0e0['measureText'](_0xaa8945)['width'];
_0x1ff99e+=_0x2150c1;
_0x1ff99e>=this['wordWrapWidth']&&(_0xaa8945='\x0a'+_0xaa8945,_0x1ff99e=_0x2150c1);
_0x526218+=_0xaa8945;

}_0x4ea1a5<_0x204446['length']-0x1&&(_0x526218+='\x0a');

}_0x5ab0e0['restore']();
return _0x526218;

}return _0x5ab0e0;

},'updateText':function(){
this['lines']=[];
for(var _0x5ed039=this['checkLines']()['split']('\x0a'),_0x13c7fa=0x0;
_0x13c7fa<_0x5ed039['length'];
_0x13c7fa++)this['lines']['push'](_0x5ed039[_0x13c7fa]);
this['textAnchor']['x']=0x0;
switch(this['align']){
case'right':this['textAnchor']['x']=0x1;
break;
case'center':this['textAnchor']['x']=0.5;
break;
case'left':this['textAnchor']['x']=0x0;

}this['getDimension']();

},'getDimension':function(){
var _0x3d0783=ig['system']['context'],_0x5b4216=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x3d0783['save']();
_0x3d0783['font']=_0x5b4216;
for(var _0x5b4216=null,_0xff8336=0x0,_0x2e82bd=0x0;
_0x2e82bd<this['lines']['length'];
_0x2e82bd++){
for(var _0x2c937c=this['lines'][_0x2e82bd],_0xba5433=0x0,_0x306ca0=0x0;
_0x306ca0<_0x2c937c['length'];
_0x306ca0++)var _0x39baf7=_0x3d0783['measureText'](_0x2c937c[_0x306ca0])['width'],_0xba5433=_0xba5433+_0x39baf7;
_0x5b4216?_0xba5433>_0x5b4216&&(_0x5b4216=_0xba5433):_0x5b4216=_0xba5433;
_0xff8336+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x5b4216;
this['height']=_0xff8336;
_0x3d0783['restore']();

},'setLength':function(){
var _0x2b0f99=this['_scale']['x']*this['width'],_0x10a284=this['_scale']['y']*this['height'],_0x2b0f99=this['groupParent']?ig['World']['getGlobalDimension'](this['groupParent'],_0x2b0f99,_0x10a284):{
'width':_0x2b0f99,'height':_0x10a284
};
return{
'x':_0x2b0f99['width'],'y':_0x2b0f99['height']
};

},'setScale':function(_0x1ee53b,_0x5cc6e3){
this['scale']['setTo'](_0x1ee53b,_0x5cc6e3);
this['lastScale']['setTo'](_0x1ee53b,_0x5cc6e3);
this['_scale']['setTo'](Math['abs'](_0x1ee53b),Math['abs'](_0x5cc6e3));

},'setText':function(_0xb0f846){
this['showText']=_0xb0f846+'';

},'getBounds':function(){
var _0x26dc04=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x26dc04['x'],_0x26dc04['right'],_0x26dc04['y'],_0x26dc04['bottom']);

},'setProperty':function(){
var _0x2aa732=this['width'],_0x493fb0=this['height'],_0x28de95=-(_0x2aa732*this['anchor']['x']),_0x21cf56=-(_0x493fb0*this['anchor']['y']);
0x0>this['scale']['x']&&(_0x28de95=-((0x1-this['anchor']['x'])*_0x2aa732));
0x0>this['scale']['y']&&(_0x21cf56=-((0x1-this['anchor']['y'])*_0x493fb0));
_0x493fb0=ig['game']['geom']['rectangle'](_0x28de95,_0x21cf56,_0x2aa732,_0x493fb0);
_0x2aa732=[];
_0x2aa732[0x0]={
'x':_0x493fb0['x'],'y':_0x493fb0['y']
};
_0x2aa732[0x1]={
'x':_0x493fb0['right'],'y':_0x493fb0['y']
};
_0x2aa732[0x2]={
'x':_0x493fb0['right'],'y':_0x493fb0['bottom']
};
_0x2aa732[0x3]={
'x':_0x493fb0['x'],'y':_0x493fb0['bottom']
};
for(_0x493fb0=0x0;
_0x493fb0<_0x2aa732['length'];
_0x493fb0++)_0x28de95=ig['World']['parentPos'](this,_0x2aa732[_0x493fb0]['x'],_0x2aa732[_0x493fb0]['y']),_0x2aa732[_0x493fb0]={
'x':_0x28de95['x'],'y':_0x28de95['y']
};
_0x2aa732=ig['World']['getBounds'](_0x2aa732);
this['pos']['x']=_0x2aa732['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x2aa732['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x493fb0=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x493fb0['x'],this['pos']['y']=_0x493fb0['y']);
this['size']['x']=_0x2aa732['width'];
this['size']['y']=_0x2aa732['height'];
_0x2aa732=this['lastScale']['y'];
_0x493fb0=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x493fb0!=_0x2aa732)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'addChild':function(_0x558061){
_0x558061['groupParent']=this;
this['children']['push'](_0x558061);
ig['game']['checkZIndexGroups']();
try{
_0x558061['setProperty']();

}catch(_0x439583){

}
},'removeChild':function(_0xd32cdb){
var _0x307df9=this['children']['indexOf'](_0xd32cdb);
this['children']['splice'](_0x307df9,0x1);
_0xd32cdb['zIndex']=-0x1;
_0xd32cdb['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'checkPointer':function(){
if(this['inputEnabled']){
var _0x26ac9a=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x1296af=ig['game']['pointer']['pos'];
_0x1296af['x']>=_0x26ac9a['x']&&_0x1296af['x']<=_0x26ac9a['right']&&_0x1296af['y']>=_0x26ac9a['y']&&_0x1296af['y']<=_0x26ac9a['bottom']&&ig['game']['pointer']['check'](this);

}
},'update':function(){
this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&(this['sorting'](),this['updateText'](),this['setProperty'](),this['updateChildren'](),this['checkPointer'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'setGradient':function(_0x173c5b,_0x24312e,_0xdee8cf){
0x2>_0x173c5b['length']||(this['gradientData']['enabled']=!0x0,this['gradientData']['colors']=_0x173c5b,this['gradientData']['typeGradient']=_0xdee8cf?_0xdee8cf:'none',this['gradientData']['gradientPos']=_0x24312e);

},'draw':function(){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x3f7704=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x467088=_0x3f7704['x']+this['x']-ig['game']['screen']['x'],_0x465c23=_0x3f7704['y']+this['y']-ig['game']['screen']['y'],_0x3f7704=_0x467088-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x22f2c8=_0x465c23-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0x23551f=ig['responsive']['toAnchor'](_0x3f7704,_0x22f2c8,ig['game']['anchorType']),_0x3f7704=_0x23551f['x'],_0x22f2c8=_0x23551f['y'],_0x23551f=ig['responsive']['toAnchor'](_0x467088,_0x465c23,ig['game']['anchorType']),_0x467088=_0x23551f['x'],_0x465c23=_0x23551f['y'];
var _0x14c954=_0x23551f=0x1;
0x0>this['scale']['x']&&(_0x23551f=-0x1);
0x0>this['scale']['y']&&(_0x14c954=-0x1);
var _0x25cfb9=ig['system']['context'],_0x1593ac=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x25cfb9['save']();
0x1!=this['alpha']&&(_0x25cfb9['globalAlpha']=this['alpha']);
_0x25cfb9['translate'](ig['system']['getDrawPos'](_0x467088),ig['system']['getDrawPos'](_0x465c23));
_0x25cfb9['rotate'](this['rotation']);
_0x25cfb9['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x23551f||0x0>_0x14c954)_0x25cfb9['save'](),_0x25cfb9['scale'](_0x23551f,_0x14c954);
_0x25cfb9['translate'](ig['system']['getDrawPos'](-_0x467088),ig['system']['getDrawPos'](-_0x465c23));
if(this['gradientData']['enabled']){
for(var _0x467088=this['gradientData']['gradientPos'],_0x465c23=_0x25cfb9['createLinearGradient'](this['pos']['x'],this['pos']['y'],this['pos']['x']+_0x467088['x'],this['pos']['y']+_0x467088['y']),_0xf9a2a3=0x1/(this['gradientData']['colors']['length']-0x1),_0x48d34a=0x0,_0x467088=0x0;
_0x467088<this['gradientData']['colors']['length'];
_0x467088++){
var _0x5687da=this['gradientData']['colors'][_0x467088],_0x48d34a=_0x48d34a+_0xf9a2a3*_0x467088;
0x1<_0x48d34a&&(_0x48d34a=0x1);
_0x465c23['addColorStop'](_0x48d34a+'',_0x5687da);

}_0x467088=_0x465c23;

}else _0x467088=this['fill'];
_0x25cfb9['fillStyle']=_0x467088;
_0x25cfb9['textBaseline']='alphabetic';
_0x25cfb9['font']=_0x1593ac;
_0x25cfb9['textAlign']=this['align'];
_0x25cfb9['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x25cfb9['save'](),_0x25cfb9['shadowOffsetX']=this['style']['shadowOffsetX'],_0x25cfb9['shadowOffsetY']=this['style']['shadowOffsetY'],_0x25cfb9['shadowColor']=this['style']['shadowColor'],_0x25cfb9['shadowBlur']=this['style']['shadowBlur']);
for(_0x467088=0x0;
_0x467088<this['lines']['length'];
_0x467088++)_0x1593ac=this['lines'][_0x467088],_0x465c23=this['fontSize']+this['lineSpacing'],_0x465c23=_0x22f2c8+0.8*_0x465c23+_0x467088*_0x465c23,0x0<this['strokeThickness']&&(_0x25cfb9['strokeStyle']=this['stroke'],_0x25cfb9['lineWidth']=this['strokeThickness'],_0x25cfb9['strokeText'](_0x1593ac,_0x3f7704,_0x465c23));
this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x25cfb9['restore']();
for(_0x467088=0x0;
_0x467088<this['lines']['length'];
_0x467088++)_0x1593ac=this['lines'][_0x467088],_0x465c23=this['fontSize']+this['lineSpacing'],_0x465c23=_0x22f2c8+0.8*_0x465c23+_0x467088*_0x465c23,_0x25cfb9['fillText'](_0x1593ac,_0x3f7704,_0x465c23);
this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x25cfb9['restore']();
this['drawChildren']();
(0x0>_0x23551f||0x0>_0x14c954)&&_0x25cfb9['restore']();
0x1!=this['alpha']&&(_0x25cfb9['globalAlpha']=0x1);
_0x25cfb9['restore']();

}
},'rotateChar':function(_0x2a9618,_0x5515fd,_0x4d118a){
var _0xd6d834=ig['system']['context'];
_0xd6d834['save']();
_0xd6d834['translate'](ig['system']['getDrawPos'](_0x2a9618['x']),ig['system']['getDrawPos'](_0x2a9618['y']));
_0xd6d834['rotate'](_0x4d118a);
_0xd6d834['translate'](ig['system']['getDrawPos'](-_0x2a9618['x']),ig['system']['getDrawPos'](-_0x2a9618['y']));
_0xd6d834['fillText'](_0x5515fd,_0x2a9618['x'],_0x2a9618['y']);
_0xd6d834['restore']();

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

},'measureText':function(_0x5e1dd4){
var _0x129c02=ig['system']['context'];
_0x129c02['save']();
_0x129c02['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x5e1dd4=_0x129c02['measureText'](_0x5e1dd4)['width'];
_0x129c02['restore']();
return _0x5e1dd4;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.manual-draw-entity')['requires']('game.entities.addon.custom-entity','plugins.addon.add-signal')['defines'](function(){
EntityManualDrawEntity=EntityCustomEntity['extend']({
'type':ig['Entity']['TYPE']['A'],'init':function(_0x185e8e,_0x15c282,_0x123d06){
this['x']=_0x185e8e;
this['y']=_0x15c282;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x185e8e,_0x15c282,_0x123d06);

},'setShape':function(){

},'addChild':function(_0x884e0b){
_0x884e0b['groupParent']=this;
this['children']['push'](_0x884e0b);
ig['game']['checkZIndexGroups']();
try{
_0x884e0b['setProperty']();

}catch(_0x5b12ad){

}
},'removeChild':function(_0x167707){
var _0x39b6e3=this['children']['indexOf'](_0x167707);
this['children']['splice'](_0x39b6e3,0x1);
_0x167707['zIndex']=-0x1;
_0x167707['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0xa2aad0,_0x38a386){
this['scale']['setTo'](_0xa2aad0,_0x38a386);
this['lastScale']['setTo'](_0xa2aad0,_0x38a386);
this['_scale']['setTo'](Math['abs'](_0xa2aad0),Math['abs'](_0x38a386));

},'getBounds':function(){
var _0x1df93a=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x1df93a['x'],_0x1df93a['right'],_0x1df93a['y'],_0x1df93a['bottom']);

},'setProperty':function(){
var _0x3d08db=this['width'],_0x1185b5=this['height'],_0x1185b5=ig['game']['geom']['rectangle'](-(_0x3d08db*this['anchor']['x']),-(_0x1185b5*this['anchor']['y']),_0x3d08db,_0x1185b5),_0x3d08db=[];
_0x3d08db[0x0]={
'x':_0x1185b5['x'],'y':_0x1185b5['y']
};
_0x3d08db[0x1]={
'x':_0x1185b5['right'],'y':_0x1185b5['y']
};
_0x3d08db[0x2]={
'x':_0x1185b5['right'],'y':_0x1185b5['bottom']
};
_0x3d08db[0x3]={
'x':_0x1185b5['x'],'y':_0x1185b5['bottom']
};
for(_0x1185b5=0x0;
_0x1185b5<_0x3d08db['length'];
_0x1185b5++){
var _0xfb8fc7=ig['World']['parentPos'](this,_0x3d08db[_0x1185b5]['x'],_0x3d08db[_0x1185b5]['y']);
_0x3d08db[_0x1185b5]={
'x':_0xfb8fc7['x'],'y':_0xfb8fc7['y']
};

}_0x3d08db=ig['World']['getBounds'](_0x3d08db);
this['pos']['x']=_0x3d08db['x'];
this['pos']['y']=_0x3d08db['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x1185b5=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x1185b5['x'],this['pos']['y']=_0x1185b5['y']);
this['size']['x']=_0x3d08db['width'];
this['size']['y']=_0x3d08db['height'];
_0x3d08db=this['lastScale']['y'];
_0x1185b5=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x1185b5!=_0x3d08db)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'update':function(){
this['exists']&&!(0x0>this['zIndex'])&&(this['setProperty'](),this['parent'](),this['updateChildren'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']&&Math['floor'](this['size']['x'])&&Math['floor'](this['size']['y'])){
var _0x3ec734=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x3b7d92=_0x3ec734['x']+this['x'],_0x3ec734=_0x3ec734['y']+this['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x3ec734=ig['responsive']['toAnchor'](_0x3b7d92,_0x3ec734,ig['game']['anchorType']),_0x3b7d92=_0x3ec734['x'],_0x3ec734=_0x3ec734['y']);
var _0x55a965=0x1,_0xacd8ad=0x1;
0x0>this['scale']['x']&&(_0x55a965=-0x1);
0x0>this['scale']['y']&&(_0xacd8ad=-0x1);
var _0x12e4c5=ig['system']['context'];
_0x12e4c5['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x12e4c5['translate'](ig['system']['getDrawPos'](_0x3b7d92),ig['system']['getDrawPos'](_0x3ec734));
_0x12e4c5['rotate'](this['rotation']);
_0x12e4c5['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x55a965||0x0>_0xacd8ad)_0x12e4c5['save'](),_0x12e4c5['scale'](_0x55a965,_0xacd8ad);
_0x12e4c5['translate'](ig['system']['getDrawPos'](-_0x3b7d92),ig['system']['getDrawPos'](-_0x3ec734));
this['drawImage']();
this['drawChildren']();
(0x0>_0x55a965||0x0>_0xacd8ad)&&_0x12e4c5['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x12e4c5['restore']();

}
},'drawImage':function(){
var _0x53f33d=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x30a746=_0x53f33d['y'],_0x503fcb=this['height'];
targetX=this['x']+_0x53f33d['x']-this['width']*this['anchor']['x'];
targetY=this['y']+_0x30a746-_0x503fcb*this['anchor']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x53f33d=ig['responsive']['toAnchor'](targetX,targetY,ig['game']['anchorType']),targetX=_0x53f33d['x'],targetY=_0x53f33d['y']);
_0x53f33d=ig['system']['context'];
_0x53f33d['save']();
_0x53f33d['translate'](ig['system']['getDrawPos'](targetX),ig['system']['getDrawPos'](targetY));
this['drawShape']();
_0x53f33d['translate'](ig['system']['getDrawPos'](-targetX),ig['system']['getDrawPos'](-targetY));
_0x53f33d['restore']();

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
'textDatas':[],'inputProperty':function(_0xe08377,_0x1cd39d,_0x40635f){
if(Array['isArray'](_0xe08377)){
this['textDatas']=[];
for(var _0x1ba4fd='',_0x2d801d=0x0;
_0x2d801d<_0xe08377['length'];
_0x2d801d++){
var _0x4ba250=_0xe08377[_0x2d801d],_0x1ba4fd=_0x1ba4fd+_0x4ba250['text'];
this['textDatas']['push'](_0x4ba250);

}_0xe08377=_0x1ba4fd;

}this['parent'](_0xe08377,_0x1cd39d,_0x40635f);

},'checkLines':function(){
if(this['textDatas']){
try{
var _0x39afa2=this['showText'],_0x189aab=_0x39afa2['split']('\x0a');

}catch(_0x4d0f11){
throw'text\x20not\x20detected';

}var _0x39afa2=[],_0x2349cb=ig['system']['context'],_0x189aab=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x2349cb['save']();
_0x2349cb['font']=_0x189aab;
0x0<this['strokeThickness']&&(_0x2349cb['strokeStyle']=this['stroke'],_0x2349cb['lineWidth']=this['strokeThickness']);
_0x39afa2['push']([]);
for(var _0x3ae6fd=0x0,_0x261c69=0x0;
_0x261c69<this['textDatas']['length'];
_0x261c69++)for(var _0x524003=this['textDatas'][_0x261c69],_0x189aab=_0x524003['text']['split']('\x0a'),_0x47be59=0x0;
_0x47be59<_0x189aab['length'];
_0x47be59++){
var _0x5df3ac=_0x189aab[_0x47be59]['split']('\x20');
0x0<_0x47be59&&(_0x3ae6fd=0x0,_0x39afa2['push']([]));
for(var _0x396b75=_0x39afa2[_0x39afa2['length']-0x1],_0x140fca=0x0;
_0x140fca<_0x5df3ac['length'];
_0x140fca++){
var _0x37cb51=_0x5df3ac[_0x140fca];
if(0x0!=_0x37cb51['length']){
var _0x59f8c8='\x20';
_0x261c69<this['textDatas']['length']-0x1?0x1<_0x189aab['length']&&_0x47be59<_0x189aab['length']-0x1&&_0x140fca==_0x5df3ac['length']-0x1&&(_0x59f8c8=''):_0x140fca==_0x5df3ac['length']-0x1&&(_0x59f8c8='');
_0x37cb51+=_0x59f8c8;
this['wordWrap']&&(_0x59f8c8=_0x2349cb['measureText'](_0x37cb51)['width'],_0x3ae6fd+=_0x59f8c8,_0x3ae6fd>=this['wordWrapWidth']&&(_0x39afa2['push']([]),_0x396b75=_0x39afa2[_0x39afa2['length']-0x1],_0x3ae6fd=_0x59f8c8));
_0x396b75['push']({
'text':_0x37cb51,'fill':_0x524003['fill']
});

}
}
}return _0x39afa2;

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
var _0x53f7bc=ig['system']['context'],_0x338519=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x53f7bc['save']();
_0x53f7bc['font']=_0x338519;
for(var _0x338519=null,_0x472db1=0x0,_0x265a1=0x0;
_0x265a1<this['lines']['length'];
_0x265a1++){
for(var _0x449646=this['lines'][_0x265a1],_0x44fe44=0x0,_0x566a4c=0x0;
_0x566a4c<_0x449646['length'];
_0x566a4c++)var _0x2f8dd0=_0x53f7bc['measureText'](_0x449646[_0x566a4c]['text'])['width'],_0x44fe44=_0x44fe44+_0x2f8dd0;
_0x338519?_0x44fe44>_0x338519&&(_0x338519=_0x44fe44):_0x338519=_0x44fe44;
_0x472db1+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x338519+this['strokeThickness'];
this['height']=_0x472db1+this['strokeThickness'];
_0x53f7bc['restore']();

}else this['parent']();

},'draw':function(){
if(this['textDatas']){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x1ca5ba=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x3e083f=_0x1ca5ba['x']+this['x'],_0xfbcd=_0x1ca5ba['y']+this['y'],_0x1ca5ba=_0x3e083f-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x1cbb0d=_0xfbcd-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0x38f570=ig['responsive']['toAnchor'](_0x1ca5ba,_0x1cbb0d,ig['game']['anchorType']),_0x1ca5ba=_0x38f570['x'],_0x1cbb0d=_0x38f570['y'],_0x38f570=ig['responsive']['toAnchor'](_0x3e083f,_0xfbcd,ig['game']['anchorType']),_0x3e083f=_0x38f570['x'],_0xfbcd=_0x38f570['y'];
var _0x455afb=_0x38f570=0x1;
0x0>this['scale']['x']&&(_0x38f570=-0x1);
0x0>this['scale']['y']&&(_0x455afb=-0x1);
var _0x519758=ig['system']['context'],_0x49618a=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x519758['save']();
0x1!=this['alpha']&&(_0x519758['globalAlpha']=this['alpha']);
_0x519758['translate'](ig['system']['getDrawPos'](_0x3e083f),ig['system']['getDrawPos'](_0xfbcd));
_0x519758['rotate'](this['rotation']);
_0x519758['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x38f570||0x0>_0x455afb)_0x519758['save'](),_0x519758['scale'](_0x38f570,_0x455afb);
_0x519758['translate'](ig['system']['getDrawPos'](-_0x3e083f),ig['system']['getDrawPos'](-_0xfbcd));
_0x519758['textBaseline']='alphabetic';
_0x519758['font']=_0x49618a;
_0x519758['textAlign']='left';
_0x519758['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x519758['save'](),_0x519758['shadowOffsetX']=this['style']['shadowOffsetX'],_0x519758['shadowOffsetY']=this['style']['shadowOffsetY'],_0x519758['shadowColor']=this['style']['shadowColor'],_0x519758['shadowBlur']=this['style']['shadowBlur']);
for(_0x3e083f=0x0;
_0x3e083f<this['lines']['length'];
_0x3e083f++){
for(var _0xfbcd=this['lines'][_0x3e083f],_0x49618a=this['fontSize']+this['lineSpacing'],_0x49618a=_0x1cbb0d-this['lineSpacing']+0.8*_0x49618a+_0x3e083f*_0x49618a,_0x3ba9d9=0x0,_0xbefccd=0x0;
_0xbefccd<_0xfbcd['length'];
_0xbefccd++)var _0x5be8a7=_0xfbcd[_0xbefccd],_0x4ddf7e=_0x5be8a7['text'],_0xcdc05e=_0x519758['measureText'](_0x4ddf7e)['width'],_0x3ba9d9=_0x3ba9d9+_0xcdc05e;
for(var _0x3e8f34=_0x1ca5ba-_0x3ba9d9*this['textAnchor']['x'],_0xbefccd=_0x3ba9d9=0x0;
_0xbefccd<_0xfbcd['length'];
_0xbefccd++){
var _0x5be8a7=_0xfbcd[_0xbefccd],_0x4ddf7e=_0x5be8a7['text'],_0x3df073=_0x3e8f34+_0x3ba9d9,_0xcdc05e=_0x519758['measureText'](_0x4ddf7e)['width'];
0x0<this['strokeThickness']&&(_0x519758['strokeStyle']=this['stroke'],_0x519758['lineWidth']=this['strokeThickness'],_0x519758['strokeText'](_0x4ddf7e,_0x3df073,_0x49618a));
_0x3ba9d9+=_0xcdc05e;

}
}this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x519758['restore']();
for(_0x3e083f=0x0;
_0x3e083f<this['lines']['length'];
_0x3e083f++){
_0xfbcd=this['lines'][_0x3e083f];
_0x49618a=this['fontSize']+this['lineSpacing'];
_0x49618a=_0x1cbb0d-this['lineSpacing']+0.8*_0x49618a+_0x3e083f*_0x49618a;
for(_0xbefccd=_0x3ba9d9=0x0;
_0xbefccd<_0xfbcd['length'];
_0xbefccd++)_0x5be8a7=_0xfbcd[_0xbefccd],_0x4ddf7e=_0x5be8a7['text'],_0xcdc05e=_0x519758['measureText'](_0x4ddf7e)['width'],_0x3ba9d9+=_0xcdc05e;
_0x3e8f34=_0x1ca5ba-_0x3ba9d9*this['textAnchor']['x'];
for(_0xbefccd=_0x3ba9d9=0x0;
_0xbefccd<_0xfbcd['length'];
_0xbefccd++)_0x5be8a7=_0xfbcd[_0xbefccd],_0x4ddf7e=_0x5be8a7['text'],_0x3df073=_0x3e8f34+_0x3ba9d9,_0xcdc05e=_0x519758['measureText'](_0x4ddf7e)['width'],_0x519758['fillStyle']=_0x5be8a7['fill'],_0x519758['fillText'](_0x4ddf7e,_0x3df073,_0x49618a),_0x3ba9d9+=_0xcdc05e;

}this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x519758['restore']();
this['drawChildren']();
(0x0>_0x38f570||0x0>_0x455afb)&&_0x519758['restore']();
0x1!=this['alpha']&&(_0x519758['globalAlpha']=0x1);
_0x519758['restore']();

}
}else this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.click-btn')['requires']('game.entities.addon.sprite','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityClickBtn=EntitySprite['extend']({
'name':'click-btn','btnType':0x1,'clickableLayer':null,'setProperties':function(_0x2aea40){
this['parent'](_0x2aea40);
this['onStartClick']=new ig['AddSignal'](this);
this['onGoing']=!0x1;
this['inputEnabled']=!0x0;
this['anchor']['setTo'](0.5);

},'createEffect':function(_0x2a44e1){
var _0x2722e8=1.5*this['width'],_0x2722e8=ig['game']['spawnEntity'](EntityClickEffect,0x0,0x0,{
'width':_0x2722e8,'height':_0x2722e8
});
_0x2722e8['isResponsive']=this['isResponsive'];
_0x2722e8['setShape']();
this['addChild'](_0x2722e8);
_0x2722e8['activate'](_0x2a44e1);

},'setFrame':function(){
this['parent']();

},'changePage':function(_0x46e3e3){
ig['game']['changePage'](_0x46e3e3);

},'moreGames':function(){
this['setProperty']();
this['div_layer_name']=this['name']='more-games';
_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']();

},'show':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x299ca1=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x299ca1);

}
},'hide':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x30c444=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x30c444);

}
},'tweenClick':function(){
csound['sfxPlay']('click');
var _0x5d513=0.9*this['scale']['x'],_0x1352e5=0.9*this['scale']['y'];
this['createEffect'](97.5);
new Tweener(this['scale'])['to']({
'x':_0x5d513,'y':_0x1352e5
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
'fill':'white','init':function(_0x1790d2,_0x574f70,_0x378a68){
this['parent'](_0x1790d2,_0x574f70,_0x378a68);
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

},'activate':function(_0x247f9d){
var _0x33025a=this['width'];
this['outerCircle']['diameter']=0x0;
this['innerCircle']['diameter']=0x0;
var _0x19ac9a=new ig['TweenDef'](this['innerCircle'])['to']({
'diameter':_0x33025a
},_0x247f9d)['onComplete'](function(){
this['kill']();

}['bind'](this));
new ig['TweenDef'](this['outerCircle'])['to']({
'diameter':_0x33025a
},_0x247f9d)['chain'](_0x19ac9a)['start']();

},'drawShape':function(){
var _0x274ac3=ig['system']['context'];
_0x274ac3['save']();
var _0x21fd92=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']),_0x21fd92=ig['game']['geom']['circle'](_0x21fd92['centerX'],_0x21fd92['centerY'],this['outerCircle']['diameter']),_0x53ff3b=ig['game']['geom']['circle'](_0x21fd92['x'],_0x21fd92['y'],this['innerCircle']['diameter']);
_0x274ac3['beginPath']();
_0x274ac3['arc'](_0x21fd92['x'],_0x21fd92['y'],_0x21fd92['radius'],0x0,0x2*Math['PI']);
_0x274ac3['arc'](_0x53ff3b['x'],_0x53ff3b['y'],_0x53ff3b['radius'],0x0,0x2*Math['PI'],!0x0);
_0x274ac3['fillStyle']=this['fill'];
_0x274ac3['fill']();
_0x274ac3['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.sound-btn')['requires']('game.entities.addon.sprite')['defines'](function(){
EntitySoundBtn=EntitySprite['extend']({
'mode':'music','init':function(_0x525c95,_0x38c201,_0x22ee08){
this['parent'](_0x525c95,_0x38c201,_0x22ee08);

},'setProperties':function(_0x2c0cbc){
this['parent'](_0x2c0cbc);
this['anchor']['setTo'](0.5);
this['text']=ig['game']['addText'](0x0,0x0,'',0x14,fonts['font1']);
this['text']['anchor']['setTo'](0.5);
this['text']['isResponsive']=this['isResponsive'];
this['addChild'](this['text']);
this['inputEnabled']=!0x0;
this['onClick']['add'](function(){
var _0x469672='musicOn';
'sound'==this['mode']&&(_0x469672='soundOn');
ig['game']['sessionData'][_0x469672]=!ig['game']['sessionData'][_0x469672];
ig['game']['save'](_0x469672,ig['game']['sessionData'][_0x469672]);
'music'==this['mode']?ig['game']['sessionData'][_0x469672]?ig['soundHandler']['bgmPlayer']['unmute']():ig['soundHandler']['bgmPlayer']['mute']():ig['game']['sessionData'][_0x469672]?ig['soundHandler']['sfxPlayer']['unmute']():ig['soundHandler']['sfxPlayer']['mute']();

},this);

},'update':function(){
this['parent']();
var _0x10d58b='musicOn';
'sound'==this['mode']&&(_0x10d58b='soundOn');
var _0xd8cd9b='white',_0x411729='ingame/ui/base-btn';
ig['game']['sessionData'][_0x10d58b]&&(_0xd8cd9b='#2a553a',_0x411729='ingame/ui/base-btn2');
this['frameName']=_0x411729;
this['text']['fill']=_0xd8cd9b;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.options')['requires']('game.entities.addon.group','plugins.addon.add-signal')['defines'](function(){
EntityOptions=EntityGroup['extend']({
'name':'setting-group','init':function(_0x51e4b4,_0x5dd0aa,_0x903f08){
this['parent'](_0x51e4b4,_0x5dd0aa,_0x903f08);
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
var _0x5e7539=ig['game']['addText'](-0x1,0x0,_STRINGS['Buttons']['ok'],0x23,fonts['font1']);
_0x5e7539['anchor']['setTo'](0.5);
_0x5e7539['fill']='white';
this['okBtn']['addChild'](_0x5e7539);
this['setStartVolume']();

},'pauseFunction':function(){
this['mode']='pause';
this['showTitle']['setText'](_STRINGS['Game']['paused']);
this['okBtn']['x']+=0.6*this['okBtn']['size']['x'];
this['homeBtn']=ig['CallAsset']['addFrame'](this['okBtn']['x']-1.2*this['okBtn']['size']['x'],this['okBtn']['y'],'ingame/buttons/home-btn',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](ig['game']['disableBtns'],ig['game']);
this['homeBtn']['onClick']['add'](function(_0xcd0f38){
curState()['bgmStop']();
_0xcd0f38['changePage'](LevelMainmenu);

},this);
this['add'](this['homeBtn']);

},'setStartVolume':function(){
this['y']=1.1*-this['bg']['size']['y'];
this['alpha']=0x0;
this['visible']=!0x1;
curState()['greyBg']['alpha']=0x0;

},'moreBtnSetting':function(){
if(_SETTINGS['MoreGames']['Enabled']){
var _0x327247=ig['game']['director']['levels']['indexOf'](LevelMainmenu);
ig['game']['director']['currentLevel']==_0x327247&&(this['isActive']?curState()['moreBtn']['hide']():curState()['moreBtn']['show']());

}
},'buttonEnabled':function(){
this['okBtn']['inputEnabled']=this['isActive']?!0x0:!0x1;

},'appear':function(){
if(!this['onGoing']){
this['onStartPause']['dispatch']();
this['visible']=this['isActive']=this['onGoing']=!0x0;
this['buttonEnabled']();
this['moreBtnSetting']();
var _0x338cd7=curState()['centerY']-0.5*this['bg']['size']['y'];
curState()['greyBg']['visible']=!0x0;
new Tweener(curState()['greyBg'])['to']({
'alpha':0x1
},0.3)['start']();
new Tweener(this)['to']({
'alpha':0x1,'y':_0x338cd7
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
var _0x102728=1.1*-this['bg']['size']['y'];
new Tweener(this)['to']({
'alpha':0x0,'y':_0x102728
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
var _0x1478a6=this['bgmBarBg']['size']['x'],_0x1e7912=ig['game']['pointer']['pos']['x']-this['gBgmBar']['pos']['x'];
0x0>_0x1e7912&&(_0x1e7912=0x0);
_0x1e7912>this['bgmBarBg']['size']['x']&&(_0x1e7912=this['bgmBarBg']['size']['x']);
_0x1478a6=_0x1e7912/_0x1478a6;
ig['soundHandler']['bgmPlayer']['volume'](_0x1478a6);
ig['game']['sessionData']['bgmVol']=_0x1478a6;
'vn-ctrl'==curState()['name']&&curState()['bgmVolume'](ig['game']['sessionData']['bgmVol']);

}
},'updateSfx':function(){
if(this['isActive']&&this['isSfxClicked']){
var _0x4a38bd=this['sfxBarBg']['size']['x'],_0x3a5ec8=ig['game']['pointer']['pos']['x']-this['gSfxBar']['pos']['x'];
0x0>_0x3a5ec8&&(_0x3a5ec8=0x0);
_0x3a5ec8>this['sfxBarBg']['size']['x']&&(_0x3a5ec8=this['sfxBarBg']['size']['x']);
_0x4a38bd=_0x3a5ec8/_0x4a38bd;
ig['soundHandler']['sfxPlayer']['volume'](_0x4a38bd);
ig['game']['sessionData']['sfxVol']=_0x4a38bd;
'vn-ctrl'==curState()['name']&&curState()['bgmVolume'](ig['game']['sessionData']['bgmVol']);

}
},'update':function(){
this['parent']();
this['updateBgm']();
this['updateSfx']();
var _0x44266f=0.5*this['bgmSlider']['size']['x'],_0x498726=this['bgmBarBg']['size']['x']-0.5*this['bgmSlider']['size']['x'],_0x61034e=ig['game']['sessionData']['bgmVol']*this['bgmBarBg']['size']['x'];
_0x61034e<_0x44266f?_0x61034e=_0x44266f:_0x61034e>_0x498726&&(_0x61034e=_0x498726);
var _0x25f5b5=ig['game']['sessionData']['sfxVol']*this['sfxBarBg']['size']['x'];
_0x25f5b5<_0x44266f?_0x25f5b5=_0x44266f:_0x25f5b5>_0x498726&&(_0x25f5b5=_0x498726);
this['bgmSlider']['x']=_0x61034e;
this['sfxSlider']['x']=_0x25f5b5;
this['bgmBar']['size']['x']=_0x61034e;
this['sfxBar']['size']['x']=_0x25f5b5;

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

},'addSprite':function(_0x1d6dab,_0x38cbfa,_0x3a5e9a,_0x207cdd,_0x22b34a){
_0x1d6dab=new EntitySprite(_0x1d6dab,_0x38cbfa,_0x22b34a);
_0x1d6dab['setProperties'](_0x3a5e9a,_0x207cdd);
return _0x1d6dab;

},'addZIndex':function(){
for(var _0x12b9db=0x0;
_0x12b9db<this['group']['length'];
_0x12b9db++){
var _0x453a0f=this['group'][_0x12b9db],_0x1d16cd=ig['game']['entities'][ig['game']['entities']['length']-0x1]['zIndex'];
ig['game']['entities']['push'](_0x453a0f);
_0x453a0f['zIndex']=_0x1d16cd+_0x12b9db+0x1;
ig['game']['sortEntitiesDeferred']();

}
},'update':function(){
for(var _0x4b86fb=0x0;
_0x4b86fb<this['group']['length'];
_0x4b86fb++)this['group'][_0x4b86fb]['update']();

},'draw':function(){
if(this['visible']){
for(var _0x5265cf=0x0;
_0x5265cf<this['group']['length'];
_0x5265cf++)this['group'][_0x5265cf]['draw']();
_0x5265cf=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['game']['geomDebug']['rect'](_0x5265cf,'white',this['alpha']);

}
},'close':function(_0x40e5f7){
!this['isRunning']&&!this['isClosed']&&(curState()['curtainBg']&&(curState()['curtainBg']['visible']=!0x0),this['isRunning']=this['visible']=!0x0,this['stateIdx']=_0x40e5f7,new Tweener(this)['to']({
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

},'loadLevel':function(_0x191e4f){
ig['game']['addOnReady']=!0x1;
this['parent'](_0x191e4f);

},'disableBtns':function(){
for(var _0x416088=0x0;
_0x416088<ig['game']['entities']['length'];
_0x416088++)ig['game']['entities'][_0x416088]['inputEnabled']=!0x1;
_SETTINGS['MoreGames']['Enabled']&&curState()['moreBtn']&&curState()['moreBtn']['exists']&&curState()['moreBtn']['hide']();

},'updateGroups':function(){
for(var _0x9017bc=0x0;
_0x9017bc<this['groups']['length'];
_0x9017bc++)this['groups'][_0x9017bc]['update']();

},'drawGroups':function(){
for(var _0x4f43ae=0x0;
_0x4f43ae<this['groups']['length'];
_0x4f43ae++)this['groups'][_0x4f43ae]['draw']();

},'update':function(){
if(ig['game']['addOnReady']){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['customTime']&&this['customTime']['update']();
this['updateGroups']();
this['transition']&&this['transition']['update']();
this['checkEntities']();
for(var _0x468a5e=0x0;
_0x468a5e<this['_deferredKill']['length'];
_0x468a5e++)this['_deferredKill'][_0x468a5e]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x468a5e]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x4a7cab in this['backgroundAnims']){
var _0x468a5e=this['backgroundAnims'][_0x4a7cab],_0x170f3a;
for(_0x170f3a in _0x468a5e)_0x468a5e[_0x170f3a]['update']();

}
}else this['parent']();

},'draw':function(){
if(ig['game']['addOnReady']){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x559d05;
for(_0x559d05=0x0;
_0x559d05<this['backgroundMaps']['length'];
_0x559d05++){
var _0xd7ab1d=this['backgroundMaps'][_0x559d05];
if(_0xd7ab1d['foreground'])break;
_0xd7ab1d['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0xd7ab1d['draw']();

}this['drawGroups']();
this['transition']&&this['transition']['draw']();
for(_0x559d05;
_0x559d05<this['backgroundMaps']['length'];
_0x559d05++)_0xd7ab1d=this['backgroundMaps'][_0x559d05],_0xd7ab1d['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xd7ab1d['draw']();

}else this['parent']();

},'parentPos':function(_0x409d80){
for(var _0x5c982f={
'x':0x0,'y':0x0
},_0x444002=!0x1;
!_0x444002;
)_0x5c982f=this['countPos'](_0x409d80,_0x5c982f),_0x409d80['groupParent']?_0x409d80=_0x409d80['groupParent']:_0x444002=!0x0;
return _0x5c982f;

},'countPos':function(_0x1cb1fc,_0x17a7dc){
_0x17a7dc['x']+=_0x1cb1fc['x'];
_0x17a7dc['y']+=_0x1cb1fc['y'];
return _0x17a7dc;

},'checkVisibility':function(_0x498bfe){
var _0x4a43b0=!0x0;
if(_0x498bfe['visible'])for(var _0x3300d9=!0x1;
!_0x3300d9;
)_0x498bfe['groupParent']?(_0x498bfe=_0x498bfe['groupParent'],_0x498bfe['visible']||_0x498bfe['forseenVisible']||(_0x4a43b0=!0x1)):_0x3300d9=!0x0;
else _0x498bfe['forseenVisible']||(_0x4a43b0=!0x1);
return _0x4a43b0;

},'checkZIndexGroups':function(){
for(var _0x246a74=this['tempZIndex']=0x0;
_0x246a74<this['groups']['length'];
_0x246a74++){
var _0x4a2ace=this['groups'][_0x246a74];
_0x4a2ace['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x4a2ace['children']&&0x0<_0x4a2ace['children']['length']&&this['checkZIndexChildren'](_0x4a2ace);

}this['sortEntitiesDeferred']();

},'checkZIndexChildren':function(_0x5c0a25){
_0x5c0a25=_0x5c0a25['children'];
for(var _0x5e3b4c=0x0;
_0x5e3b4c<_0x5c0a25['length'];
_0x5e3b4c++){
var _0x153851=_0x5c0a25[_0x5e3b4c];
_0x153851['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x153851['children']&&0x0<_0x153851['children']['length']&&this['checkZIndexChildren'](_0x153851);

}
},'generateFrameNames':function(_0x4d62f3,_0x5266f0,_0x1e6b24){
_0x1e6b24=_0x1e6b24?_0x1e6b24:[];
for(var _0x24806d=[];
_0x4d62f3<=_0x5266f0;
_0x4d62f3++)0x0<=_0x1e6b24['indexOf'](_0x4d62f3)||_0x24806d['push'](_0x4d62f3);
return _0x24806d;

},'addGroup':function(_0x20f5f8,_0x118e4e,_0x5ddf5d,_0x325167){
_0x325167=_0x325167?_0x325167:EntityGroup;
return ig['game']['spawnEntity'](_0x325167,_0x20f5f8,_0x118e4e,_0x5ddf5d);

},'addText':function(_0x575c75,_0x3a74de,_0x1051de,_0x4b932a,_0x3e9c53,_0x1e6e19,_0x5dc040){
_0x5dc040=_0x5dc040?_0x5dc040:EntityCustomText;
_0x575c75=ig['game']['spawnEntity'](_0x5dc040,_0x575c75,_0x3a74de,_0x1e6e19);
_0x575c75['inputProperty'](_0x1051de,_0x4b932a,_0x3e9c53);
return _0x575c75;

},'changePage':function(_0x3fffd9){
ig['game']['disableBtns']();
var _0x448f6b=isNaN(_0x3fffd9)?ig['game']['director']['levels']['indexOf'](_0x3fffd9):_0x3fffd9;
this['transition']?ig['game']['transition']['close'](_0x448f6b):ig['game']['director']['jumpTo'](_0x3fffd9);

},'decideHHMMSS':function(_0x3262c9){
_0x3262c9=this['countSec'](_0x3262c9);
var _0x1db1c2=parseInt(_0x3262c9/0xe10),_0x448aec=_0x3262c9-0xe10*_0x1db1c2;
_0x3262c9=parseInt(_0x448aec/0x3c);
var _0x448aec=parseInt(_0x448aec-0x3c*_0x3262c9),_0x7d22=_0x1db1c2+'';
0xa>_0x1db1c2&&(_0x7d22='0'+_0x1db1c2);
_0x1db1c2=_0x3262c9+'';
0xa>_0x3262c9&&(_0x1db1c2='0'+_0x3262c9);
_0x3262c9=_0x448aec+'';
0xa>_0x448aec&&(_0x3262c9='0'+_0x448aec);
return{
'h':_0x7d22,'m':_0x1db1c2,'s':_0x3262c9
};

},'countMin':function(_0x564625){
_0x564625=this['countSec'](_0x564625);
var _0x2da441=parseInt(_0x564625/0x3c);
_0x564625=parseInt(_0x564625-0x3c*_0x2da441);
var _0x4ba214=_0x2da441+'';
0xa>_0x2da441&&(_0x4ba214='0'+_0x2da441);
_0x2da441=_0x564625+'';
0xa>_0x564625&&(_0x2da441='0'+_0x564625);
return _0x4ba214+':'+_0x2da441;

},'countSec':function(_0x5b3240){
var _0xd31d2b=Math['floor'](_0x5b3240),_0x2c6659=_0xd31d2b;
0x0<_0xd31d2b?0x0<_0x5b3240%_0xd31d2b&&(_0x2c6659=_0xd31d2b+0x1):_0x2c6659=_0x5b3240>_0xd31d2b?_0x2c6659+0x1:0x0;
return _0x2c6659;

},'writeThousands':function(_0x1c6b2f){
var _0x56c36b=_0x1c6b2f+'';
if(0x3e8<=_0x1c6b2f){
_0x1c6b2f=0x0;
for(var _0x178d89=_0x56c36b,_0x56c36b='',_0x539182=_0x178d89['length']-0x1;
0x0<=_0x539182;
_0x539182--){
var _0x5bf541=_0x178d89[_0x539182];
0x0==_0x1c6b2f%0x3&&_0x539182<_0x178d89['length']-0x1&&(_0x5bf541+=',',_0x1c6b2f=0x0);
_0x56c36b=_0x5bf541+_0x56c36b;
_0x1c6b2f++;

}
}return _0x56c36b;

},'upperCase':function(_0x57e33f){
return _0x57e33f[0x0]['toUpperCase']()+_0x57e33f['slice'](0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweener')['requires']('impact.game','plugins.addon.state-addon')['defines'](function(){
ig['Game']['inject']({
'update':function(){
this['parent']();
for(var _0x432a05=0x0;
_0x432a05<ig['Tweener']['tweens']['length'];
_0x432a05++){
var _0x89aa62=ig['Tweener']['tweens'][_0x432a05];
_0x89aa62['_running']&&_0x89aa62['update']();

}
}
});
ig['Tweener']={
'tweens':[],'addTween':function(_0x5b13c0){
this['tweens']['push'](_0x5b13c0);

},'clearTweens':function(){
this['tweens']=[];

},'removeTween':function(_0x5019b2){
_0x5019b2=this['tweens']['indexOf'](_0x5019b2);
this['tweens']['splice'](_0x5019b2,0x1);

},'pause':function(){
for(var _0x102df4=0x0;
_0x102df4<this['tweens']['length'];
_0x102df4++)this['tweens'][_0x102df4]['pause']();

},'resume':function(){
for(var _0x5678a9=0x0;
_0x5678a9<this['tweens']['length'];
_0x5678a9++)this['tweens'][_0x5678a9]['resume']();

},'Easing':{
'Linear':{
'EaseNone':function(_0x808f06){
return _0x808f06;

}
},'Quadratic':{
'EaseIn':function(_0x406f84){
return _0x406f84*_0x406f84;

},'EaseOut':function(_0x1bf862){
return-_0x1bf862*(_0x1bf862-0x2);

},'EaseInOut':function(_0x3a8a9a){
return 0x1>(_0x3a8a9a*=0x2)?0.5*_0x3a8a9a*_0x3a8a9a:-0.5*(--_0x3a8a9a*(_0x3a8a9a-0x2)-0x1);

}
},'Cubic':{
'EaseIn':function(_0x2cf946){
return _0x2cf946*_0x2cf946*_0x2cf946;

},'EaseOut':function(_0x474e86){
return--_0x474e86*_0x474e86*_0x474e86+0x1;

},'EaseInOut':function(_0x53497e){
return 0x1>(_0x53497e*=0x2)?0.5*_0x53497e*_0x53497e*_0x53497e:0.5*((_0x53497e-=0x2)*_0x53497e*_0x53497e+0x2);

}
},'Quartic':{
'EaseIn':function(_0x300047){
return _0x300047*_0x300047*_0x300047*_0x300047;

},'EaseOut':function(_0x1865d8){
return-(--_0x1865d8*_0x1865d8*_0x1865d8*_0x1865d8-0x1);

},'EaseInOut':function(_0xcbe57b){
return 0x1>(_0xcbe57b*=0x2)?0.5*_0xcbe57b*_0xcbe57b*_0xcbe57b*_0xcbe57b:-0.5*((_0xcbe57b-=0x2)*_0xcbe57b*_0xcbe57b*_0xcbe57b-0x2);

}
},'Quintic':{
'EaseIn':function(_0x20c730){
return _0x20c730*_0x20c730*_0x20c730*_0x20c730*_0x20c730;

},'EaseOut':function(_0x264cf4){
return(_0x264cf4-=0x1)*_0x264cf4*_0x264cf4*_0x264cf4*_0x264cf4+0x1;

},'EaseInOut':function(_0x176a3a){
return 0x1>(_0x176a3a*=0x2)?0.5*_0x176a3a*_0x176a3a*_0x176a3a*_0x176a3a*_0x176a3a:0.5*((_0x176a3a-=0x2)*_0x176a3a*_0x176a3a*_0x176a3a*_0x176a3a+0x2);

}
},'Sinusoidal':{
'EaseIn':function(_0x47c711){
return-Math['cos'](_0x47c711*Math['PI']/0x2)+0x1;

},'EaseOut':function(_0x14648b){
return Math['sin'](_0x14648b*Math['PI']/0x2);

},'EaseInOut':function(_0x408f14){
return-0.5*(Math['cos'](Math['PI']*_0x408f14)-0x1);

}
},'Exponential':{
'EaseIn':function(_0x1c9d60){
return 0x0==_0x1c9d60?0x0:Math['pow'](0x2,0xa*(_0x1c9d60-0x1));

},'EaseOut':function(_0x547a18){
return 0x1==_0x547a18?0x1:-Math['pow'](0x2,-0xa*_0x547a18)+0x1;

},'EaseInOut':function(_0x41a8ca){
return 0x0==_0x41a8ca?0x0:0x1==_0x41a8ca?0x1:0x1>(_0x41a8ca*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x41a8ca-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x41a8ca-0x1))+0x2);

}
},'Circular':{
'EaseIn':function(_0x317147){
return-(Math['sqrt'](0x1-_0x317147*_0x317147)-0x1);

},'EaseOut':function(_0x53f98e){
return Math['sqrt'](0x1- --_0x53f98e*_0x53f98e);

},'EaseInOut':function(_0x94a1f5){
return 0x1>(_0x94a1f5/=0.5)?-0.5*(Math['sqrt'](0x1-_0x94a1f5*_0x94a1f5)-0x1):0.5*(Math['sqrt'](0x1-(_0x94a1f5-=0x2)*_0x94a1f5)+0x1);

}
},'Elastic':{
'EaseIn':function(_0x4f1570){
var _0x2f9c3b,_0x5c0483=0.1,_0x238c79=0.4;
if(0x0==_0x4f1570)return 0x0;
if(0x1==_0x4f1570)return 0x1;
_0x238c79||(_0x238c79=0.3);
!_0x5c0483||0x1>_0x5c0483?(_0x5c0483=0x1,_0x2f9c3b=_0x238c79/0x4):_0x2f9c3b=_0x238c79/(0x2*Math['PI'])*Math['asin'](0x1/_0x5c0483);
return-(_0x5c0483*Math['pow'](0x2,0xa*(_0x4f1570-=0x1))*Math['sin'](0x2*(_0x4f1570-_0x2f9c3b)*Math['PI']/_0x238c79));

},'EaseOut':function(_0x49de72){
var _0x41e2f2,_0xec62b7=0.1,_0x2f30d7=0.4;
if(0x0==_0x49de72)return 0x0;
if(0x1==_0x49de72)return 0x1;
_0x2f30d7||(_0x2f30d7=0.3);
!_0xec62b7||0x1>_0xec62b7?(_0xec62b7=0x1,_0x41e2f2=_0x2f30d7/0x4):_0x41e2f2=_0x2f30d7/(0x2*Math['PI'])*Math['asin'](0x1/_0xec62b7);
return _0xec62b7*Math['pow'](0x2,-0xa*_0x49de72)*Math['sin'](0x2*(_0x49de72-_0x41e2f2)*Math['PI']/_0x2f30d7)+0x1;

},'EaseInOut':function(_0xdbd250){
var _0x3cf9de,_0x3ee1de=0.1,_0x199402=0.4;
if(0x0==_0xdbd250)return 0x0;
if(0x1==_0xdbd250)return 0x1;
_0x199402||(_0x199402=0.3);
!_0x3ee1de||0x1>_0x3ee1de?(_0x3ee1de=0x1,_0x3cf9de=_0x199402/0x4):_0x3cf9de=_0x199402/(0x2*Math['PI'])*Math['asin'](0x1/_0x3ee1de);
return 0x1>(_0xdbd250*=0x2)?-0.5*_0x3ee1de*Math['pow'](0x2,0xa*(_0xdbd250-=0x1))*Math['sin'](0x2*(_0xdbd250-_0x3cf9de)*Math['PI']/_0x199402):0.5*_0x3ee1de*Math['pow'](0x2,-0xa*(_0xdbd250-=0x1))*Math['sin'](0x2*(_0xdbd250-_0x3cf9de)*Math['PI']/_0x199402)+0x1;

}
},'Back':{
'EaseIn':function(_0x50e6a2){
return _0x50e6a2*_0x50e6a2*(2.70158*_0x50e6a2-1.70158);

},'EaseOut':function(_0x16da8a){
return(_0x16da8a-=0x1)*_0x16da8a*(2.70158*_0x16da8a+1.70158)+0x1;

},'EaseInOut':function(_0x5bfd31){
return 0x1>(_0x5bfd31*=0x2)?0.5*_0x5bfd31*_0x5bfd31*(3.5949095*_0x5bfd31-2.5949095):0.5*((_0x5bfd31-=0x2)*_0x5bfd31*(3.5949095*_0x5bfd31+2.5949095)+0x2);

}
},'Bounce':{
'EaseIn':function(_0x193f20){
return 0x1-ig['Tweener']['Easing']['Bounce']['EaseOut'](0x1-_0x193f20);

},'EaseOut':function(_0x82ab3){
return(_0x82ab3/=0x1)<0x1/2.75?7.5625*_0x82ab3*_0x82ab3:_0x82ab3<0x2/2.75?7.5625*(_0x82ab3-=1.5/2.75)*_0x82ab3+0.75:_0x82ab3<2.5/2.75?7.5625*(_0x82ab3-=2.25/2.75)*_0x82ab3+0.9375:7.5625*(_0x82ab3-=2.625/2.75)*_0x82ab3+0.984375;

},'EaseInOut':function(_0x3a0d7e){
return 0.5>_0x3a0d7e?0.5*ig['Tweener']['Easing']['Bounce']['EaseIn'](0x2*_0x3a0d7e):0.5*ig['Tweener']['Easing']['Bounce']['EaseOut'](0x2*_0x3a0d7e-0x1)+0.5;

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
},'init':function(_0xf63a43,_0x308239,_0x1d72d7){
this['_obj']=_0xf63a43;
_0x308239&&ig['merge'](this['_props'],_0x308239);
_0x1d72d7&&ig['merge'](this['_settings'],_0x1d72d7);

},'start':function(){
ig['Tweener']['addTween'](this);
this['_loopIndex']=this['_settings']['loopCount'];
this['_started']=this['_running']=!0x0;
this['_elapsed']=0x0;
this['_timer']=new ig['Timer']();
this['_value']=0x0;
for(var _0x40f946 in this['_props'])this['_initEnd'](_0x40f946,this['_props'],this['_objEnd']);
for(var _0x21b7f1 in this['_objEnd'])this['_initStart'](_0x21b7f1,this['_objEnd'],this['_obj'],this['_objStart']),this['_initDelta'](_0x21b7f1,this['_objDelta'],this['_obj'],this['_objEnd']);
this['_settings']['onStart']&&(this['_startCallbackCalled']=!0x0);
return this;

},'_isEmptyArray':function(_0x6d3ed6){
return!(void 0x0!==typeof _0x6d3ed6&&0x0<_0x6d3ed6['length']);

},'_initEnd':function(_0x3e928d,_0xb6cc72,_0x72ba03){
if('object'!==typeof _0xb6cc72[_0x3e928d])_0x72ba03[_0x3e928d]=_0xb6cc72[_0x3e928d];
else for(subprop in _0xb6cc72[_0x3e928d])_0x72ba03[_0x3e928d]||(_0x72ba03[_0x3e928d]={

}),this['_initEnd'](subprop,_0xb6cc72[_0x3e928d],_0x72ba03[_0x3e928d]);

},'_initStart':function(_0x2bafd3,_0x2cede3,_0x20cbf1,_0x1dc9e8){
if('object'!==typeof _0x20cbf1[_0x2bafd3])'undefined'!==typeof _0x2cede3[_0x2bafd3]&&(_0x1dc9e8[_0x2bafd3]=_0x20cbf1[_0x2bafd3]);
else for(var _0x476d25 in _0x20cbf1[_0x2bafd3])_0x1dc9e8[_0x2bafd3]||(_0x1dc9e8[_0x2bafd3]={

}),'undefined'!==typeof _0x2cede3[_0x2bafd3]&&this['_initStart'](_0x476d25,_0x2cede3[_0x2bafd3],_0x20cbf1[_0x2bafd3],_0x1dc9e8[_0x2bafd3]);

},'_initDelta':function(_0x397a86,_0x1aec3d,_0x4f1fb2,_0x7685c2){
if('object'!==typeof _0x7685c2[_0x397a86])_0x1aec3d[_0x397a86]=_0x7685c2[_0x397a86]-_0x4f1fb2[_0x397a86];
else for(var _0x50525c in _0x7685c2[_0x397a86])_0x1aec3d[_0x397a86]||(_0x1aec3d[_0x397a86]={

}),this['_initDelta'](_0x50525c,_0x1aec3d[_0x397a86],_0x4f1fb2[_0x397a86],_0x7685c2[_0x397a86]);

},'_propSet':function(_0x119f4c,_0x58125a,_0x4f2dd0){
if('object'!==typeof _0x58125a[_0x119f4c])_0x4f2dd0[_0x119f4c]=_0x58125a[_0x119f4c];
else for(var _0x37aa6c in _0x58125a[_0x119f4c])_0x4f2dd0[_0x119f4c]||(_0x4f2dd0[_0x119f4c]={

}),this['_propSet'](_0x37aa6c,_0x58125a[_0x119f4c],_0x4f2dd0[_0x119f4c]);

},'_propUpdate':function(_0x102c24,_0x26d5ad,_0x178be2,_0x328b75,_0x32c900){
if('object'!==typeof _0x178be2[_0x102c24])_0x26d5ad[_0x102c24]='undefined'!=typeof _0x178be2[_0x102c24]?_0x178be2[_0x102c24]+_0x328b75[_0x102c24]*_0x32c900:_0x26d5ad[_0x102c24];
else for(var _0x30e978 in _0x178be2[_0x102c24])this['_propUpdate'](_0x30e978,_0x26d5ad[_0x102c24],_0x178be2[_0x102c24],_0x328b75[_0x102c24],_0x32c900);

},'update':function(){
if(this['_obj']['hasOwnProperty']('exists')&&!this['_obj']['exists'])ig['Tweener']['removeTween'](this);
else{
if(!this['_running'])return!0x1;
if(this['_settings']['delay']){
if(this['_timer']&&this['_timer']['delta']()<this['_settings']['delay'])return;
this['_settings']['delay']=0x0;
this['_timer']['reset']();

}this['_startCallbackCalled']&&(this['_settings']['onStart'](this['_obj'],this['_value']),this['_startCallbackCalled']=!0x1);
var _0x550534=(this['_timer']['delta']()+this['_elapsed'])/this['_settings']['duration'],_0x550534=0x1<_0x550534?0x1:_0x550534,_0x1c875c=this['_settings']['easing'](_0x550534);
this['_value']=_0x1c875c;
for(var _0x4ca983 in this['_objDelta'])this['_propUpdate'](_0x4ca983,this['_obj'],this['_objStart'],this['_objDelta'],_0x1c875c);
if(this['_settings']['onUpdate'])this['_settings']['onUpdate'](this['_obj'],this['_value']);
if(0x1<=_0x550534)if(0x0===this['_loopIndex']||!this['_settings']['loop']){
this['_running']=this['_started']=!0x1;
this['value']=0x0;
if(this['_settings']['onComplete'])this['_settings']['onComplete'](this['_obj'],this['_value']);
if(!this['_isEmptyArray'](this['_settings']['chains']))for(var _0x578c5e=0x0;
_0x578c5e<this['_settings']['chains']['length'];
_0x578c5e++)this['_settings']['chains'][_0x578c5e]['start']();
ig['Tweener']['removeTween'](this);

}else if(this['_settings']['loop']===ig['Tweener']['Loop']['Revert']){
for(var _0x401b6d in this['_objStart'])this['_propSet'](_0x401b6d,this['_objStart'],this['_obj']);
this['_elapsed']=0x0;
this['_timer']['reset']();
-0x1!=this['_loopIndex']&&this['_loopIndex']--;

}else if(this['_settings']['loop']===ig['Tweener']['Loop']['Reverse']){
_0x550534={

};
_0x1c875c={

};
ig['merge'](_0x550534,this['_objEnd']);
ig['merge'](_0x1c875c,this['_objStart']);
ig['merge'](this['_objStart'],_0x550534);
ig['merge'](this['_objEnd'],_0x1c875c);
for(_0x578c5e in this['_objEnd'])this['_initDelta'](_0x578c5e,this['_objDelta'],this['_obj'],this['_objEnd']);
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

},'stop':function(_0x4be5a6){
_0x4be5a6?(this['_loopIndex']=0x0,this['_elapsed']+=this['_settings']['duration'],this['_running']=!0x0,this['update']()):(this['_running']=this['_started']=!0x1,this['value']=0x0,ig['Tweener']['removeTween'](this));
return this;

},'to':function(_0x314891,_0x562467){
ig['merge'](this['_props'],_0x314891);
if(null!==_0x562467||void 0x0!==_0x562467)this['_settings']['duration']=_0x562467;
return this;

},'delay':function(_0x2399a8){
this['_settings']['delay']=_0x2399a8;
return this;

},'speed':function(_0x8b6bc3){
this['_settings']['duration']=_0x8b6bc3;
return this;

},'easing':function(_0x362dd1){
this['_settings']['easing']=_0x362dd1;
return this;

},'yoyo':function(_0x17141b){
this['_settings']['loop']=_0x17141b?ig['Tweener']['Loop']['Reverse']:ig['Tweener']['Loop']['Revert'];
return this;

},'repeat':function(_0x3a69d){
this['_settings']['loopCount']=_0x3a69d?_0x3a69d:0x0;
this['_loopIndex']=this['_settings']['loopCount'];
return this;

},'onStart':function(_0x2d315b){
this['_settings']['onStart']=_0x2d315b;
return this;

},'onUpdate':function(_0x1e8b17){
this['_settings']['onUpdate']=_0x1e8b17;
return this;

},'onPause':function(_0x1c9d6c){
this['_settings']['onPause']=_0x1c9d6c;
return this;

},'onResume':function(_0x297be6){
this['_settings']['onResume']=_0x297be6;
return this;

},'onComplete':function(_0x2fe5c2){
this['_settings']['onComplete']=_0x2fe5c2;
return this;

},'addChain':function(_0x2d46a9){
0x1>this['_settings']['chains']['filter'](function(_0x1cd72a){
return _0x2d46a9===_0x1cd72a;

})['length']&&this['_settings']['chains']['push'](_0x2d46a9);
return this;

},'removeChain':function(_0x4d44f1){
_0x4d44f1=this['_settings']['chains']['indexOf'](_0x4d44f1);
0x0<=_0x4d44f1&&this['_settings']['chains']['splice'](_0x4d44f1,0x1);
return this;

},'setChain':function(_0xf35e69){
for(var _0x149f4c=0x0;
_0x149f4c<_0xf35e69['length'];
_0x149f4c++)this['addChain'](_0xf35e69[_0x149f4c]);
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
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x3c420f,_0x3b926f,_0x364eff){
switch(_0x364eff){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x3c420f,_0x3b926f);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x3c420f,_0x3b926f);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x3c420f,_0x3b926f);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x3c420f,_0x3b926f);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x3c420f,_0x3b926f);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x3c420f,_0x3b926f);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x3c420f,_0x3b926f);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x3c420f,_0x3b926f);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x3c420f,_0x3b926f);
default:return this['toAnchorDefault'](_0x3c420f,_0x3b926f);

}
},'toAnchorDefault':function(_0x22e64b,_0x44db0d){
return{
'x':_0x22e64b+(this['width']-this['originalWidth'])/0x2,'y':_0x44db0d+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x20acfd,_0x1b771a){
return{
'x':_0x20acfd+this['halfWidth'],'y':_0x1b771a+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x4873e2,_0x3cb2d5){
return{
'x':_0x4873e2,'y':_0x3cb2d5+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x2f3b1e,_0xbb5d34){
return{
'x':_0x2f3b1e+this['halfWidth'],'y':_0xbb5d34
};

},'toAnchorRightMiddle':function(_0x2ef48b,_0x1adc17){
return{
'x':_0x2ef48b+this['width'],'y':_0x1adc17+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x302689,_0x363654){
return{
'x':_0x302689+this['halfWidth'],'y':_0x363654+this['height']
};

},'toAnchorTopLeft':function(_0x432490,_0x14ba4a){
return{
'x':_0x432490,'y':_0x14ba4a
};

},'toAnchorBottomLeft':function(_0x3cfe1a,_0x5124e3){
return{
'x':_0x3cfe1a,'y':_0x5124e3+this['height']
};

},'toAnchorTopRight':function(_0x1bdd01,_0x2d3e06){
return{
'x':_0x1bdd01+this['width'],'y':_0x2d3e06
};

},'toAnchorBottomRight':function(_0x354dfe,_0x45395a){
return{
'x':_0x354dfe+this['width'],'y':_0x45395a+this['height']
};

},'drawScaledImage':function(_0x71abb1,_0xa8f602,_0x3681d7,_0x26b55f,_0x49b231,_0x3d9800,_0x133fc7){
_0x3d9800||(_0x3d9800=0x0);
_0x133fc7||(_0x133fc7=0x0);
var _0x1ff0ca=ig['system']['context'];
_0x1ff0ca['save']();
_0x1ff0ca['translate'](_0xa8f602,_0x3681d7);
(0x1!=_0x26b55f||0x1!=_0x49b231)&&_0x1ff0ca['scale'](_0x26b55f,_0x49b231);
_0x71abb1['draw'](-_0x71abb1['width']*_0x3d9800,-_0x71abb1['height']*_0x133fc7);
_0x1ff0ca['restore']();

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
var _0x3f1e3b=window['innerWidth'],_0x3b0ec9=window['innerHeight'],_0x48bbd4=_0x3f1e3b/_0x3b0ec9,_0x2d8417=this['originalResolution']['x']/this['originalResolution']['y'],_0x1b1b31=0x0,_0x2091d6=0x0;
this['windowSize']=new Vector2(_0x3f1e3b,_0x3b0ec9);
_0x48bbd4<_0x2d8417?(_0x1b1b31=this['originalResolution']['x'],_0x2091d6=_0x1b1b31/_0x48bbd4,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x2091d6/this['originalResolution']['y']):(_0x2091d6=this['originalResolution']['y'],_0x1b1b31=_0x2091d6*_0x48bbd4,ig['responsive']['scaleX']=_0x1b1b31/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x3f1e3b/_0x1b1b31,_0x3b0ec9/_0x2091d6);
this['desktop']['actualResolution']=new Vector2(_0x1b1b31,_0x2091d6);
this['mobile']['actualResolution']=new Vector2(_0x1b1b31,_0x2091d6);
this['desktop']['actualSize']=new Vector2(_0x3f1e3b,_0x3b0ec9);
this['mobile']['actualSize']=new Vector2(_0x3f1e3b,_0x3b0ec9);
ig['responsive']['width']=_0x1b1b31;
ig['responsive']['height']=_0x2091d6;
ig['responsive']['halfWidth']=_0x1b1b31/0x2;
ig['responsive']['halfHeight']=_0x2091d6/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x1e816e=0x0;
_0x1e816e<this['coreDivsToResize']['length'];
_0x1e816e++){
var _0x3a5971=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1e816e]),_0x5c9690=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x4ba8ef=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x5c9690&&(_0x5c9690=0x0);
0x0>_0x4ba8ef&&(_0x4ba8ef=0x0);
ig['domHandler']['resizeOffset'](_0x3a5971,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x5c9690,_0x4ba8ef);

}for(var _0x8ffdb in this['adsToResize'])_0x1e816e=ig['domHandler']['getElementById']('#'+_0x8ffdb),_0x3a5971=ig['domHandler']['getElementById']('#'+_0x8ffdb+'-Box'),_0x5c9690=(window['innerWidth']-this['adsToResize'][_0x8ffdb]['box-width'])/0x2+'px',_0x4ba8ef=(window['innerHeight']-this['adsToResize'][_0x8ffdb]['box-height'])/0x2+'px',_0x1e816e&&ig['domHandler']['css'](_0x1e816e,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3a5971&&ig['domHandler']['css'](_0x3a5971,{
'left':_0x5c9690,'top':_0x4ba8ef
});
_0x1e816e=ig['domHandler']['getElementById']('#canvas');
_0x3a5971=ig['domHandler']['getOffsets'](_0x1e816e);
_0x1e816e=_0x3a5971['left'];
_0x3a5971=_0x3a5971['top'];
_0x5c9690=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x8ffdb in this['dynamicClickableEntityDivs'])_0x4ba8ef=ig['domHandler']['getElementById']('#'+_0x8ffdb),ig['domHandler']['css'](_0x4ba8ef,{
'float':'left','position':'absolute','left':Math['floor'](_0x1e816e+this['dynamicClickableEntityDivs'][_0x8ffdb]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x3a5971+this['dynamicClickableEntityDivs'][_0x8ffdb]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x8ffdb]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x8ffdb]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x8ffdb]['font-size']&&ig['domHandler']['css'](_0x4ba8ef,{
'font-size':this['dynamicClickableEntityDivs'][_0x8ffdb]['font-size']*_0x5c9690+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());
0x1==ig['loader']['_drawStatus']&&(console['log']('redraw\x20loader'),ig['loader']['draw']());

},'resizeBabylon':function(){
var _0x4859cc=window['innerWidth'],_0x4d67c8=window['innerHeight'],_0x5e2fe7=_0x4859cc/_0x4d67c8,_0x25a3cd=ig['responsive']['originalWidth'],_0x3b3988=ig['responsive']['originalHeight'],_0x2bc1de=_0x25a3cd/_0x3b3988,_0x47fd2d=Math['max'](_0x25a3cd,_0x3b3988);
ig['ua']['mobile']&&(_0x47fd2d=0x280);
minSize=Math['min'](_0x25a3cd,_0x3b3988);
_0x5e2fe7>_0x2bc1de?(_0x4d67c8>_0x3b3988&&(_0x4d67c8=_0x3b3988),_0x4859cc=Math['floor'](window['innerWidth']/window['innerHeight']*_0x4d67c8),_0x4859cc>_0x47fd2d&&(_0x4859cc=_0x47fd2d),_0x4d67c8=Math['floor'](window['innerHeight']/window['innerWidth']*_0x4859cc)):(_0x4859cc>_0x25a3cd&&(_0x4859cc=_0x25a3cd),_0x4d67c8=Math['floor'](window['innerHeight']/window['innerWidth']*_0x4859cc),_0x4d67c8>_0x47fd2d&&(_0x4d67c8=_0x47fd2d),_0x4859cc=Math['floor'](window['innerWidth']/window['innerHeight']*_0x4d67c8));
_0x25a3cd=_0x5e2fe7=0x1;
window['innerWidth']>_0x47fd2d&&(_0x5e2fe7=window['innerWidth']/_0x47fd2d);
window['innerHeight']>_0x47fd2d&&(_0x25a3cd=window['innerHeight']/_0x47fd2d);
wgl['system']['engine']['setSize'](_0x4859cc,_0x4d67c8);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x5e2fe7,_0x25a3cd));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x47fd2d&&(ig['gameScene']['zoomFactor']=_0x47fd2d/minSize);
ig['wglW']=_0x4859cc;
ig['wglH']=_0x4d67c8;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x284437,_0x4c895e,_0x188950,_0x422dcf){
this['r']=_0x284437||0x0;
this['g']=_0x4c895e||0x0;
this['b']=_0x188950||0x0;
this['a']=_0x422dcf||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x51527c=this['r']['toString'](0x10),_0x244844=this['g']['toString'](0x10),_0x3678ff=this['b']['toString'](0x10);
0x2>_0x51527c['length'];
)_0x51527c='0'+_0x51527c;
for(;
0x2>_0x244844['length'];
)_0x244844='0'+_0x244844;
for(;
0x2>_0x3678ff['length'];
)_0x3678ff='0'+_0x3678ff;
return'#'+_0x51527c+_0x244844+_0x3678ff;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0xae935c,_0x20ed7a,_0x1b8ebe){
this['parent'](_0xae935c,_0x20ed7a,_0x1b8ebe);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0xae935c=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x20ed7a=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0xae935c['chain'](_0x20ed7a);
_0xae935c['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x27d474){
for(k in dynamicClickableEntityDivs)if(k==_0x27d474)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x257785,_0x229299,_0x5e9dc7){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x257785)?(ig['game']['showOverlay']([_0x257785]),$('#'+_0x257785)['find']('[href]')['attr']('href',_0x229299)):this['createClickableOutboundLayer'](_0x257785,_0x229299,'media/graphics/misc/invisible.png',_0x5e9dc7));

},'createClickableOutboundLayer':function(_0x4e26ac,_0x54800b,_0x536a95,_0x42bd98){
var _0x4d0d53=ig['$new']('div');
_0x4d0d53['id']=_0x4e26ac;
document['body']['appendChild'](_0x4d0d53);
_0x4d0d53=$('#'+_0x4d0d53['id']);
_0x4d0d53['css']('float','left');
_0x4d0d53['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x1a74f1=window['innerHeight']/mobileHeight,_0x4916d1=window['innerWidth']/mobileWidth;
_0x4d0d53['css']('left',this['pos']['x']*_0x4916d1);
_0x4d0d53['css']('top',this['pos']['y']*_0x1a74f1);
_0x4d0d53['css']('width',this['size']['x']*_0x4916d1);
_0x4d0d53['css']('height',this['size']['y']*_0x1a74f1);

}else _0x1a74f1=w/0x2-destW/0x2,_0x4916d1=h/0x2-destH/0x2,console['log'](_0x1a74f1,_0x4916d1),_0x4d0d53['css']('left',_0x1a74f1+this['pos']['x']*multiplier),_0x4d0d53['css']('top',_0x4916d1+this['pos']['y']*multiplier),_0x4d0d53['css']('width',this['size']['x']*multiplier),_0x4d0d53['css']('height',this['size']['y']*multiplier);
_0x42bd98?_0x4d0d53['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x54800b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x536a95+'\x27></a>'):_0x4d0d53['html']('<a\x20href=\x27'+_0x54800b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x536a95+'\x27></a>');
dynamicClickableEntityDivs[_0x4e26ac]={

};
dynamicClickableEntityDivs[_0x4e26ac]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x4e26ac]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x4e26ac]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x4e26ac]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x1a07c2,_0x141676,_0x5d01d6){
this['parent'](_0x1a07c2,_0x141676,_0x5d01d6);
!ig['global']['wm']&&!isNaN(_0x5d01d6['zIndex'])&&(this['zIndex']=_0x5d01d6['zIndex']);
_0x1a07c2=Math['floor'](0x100*Math['random']());
_0x141676=Math['floor'](0x100*Math['random']());
_0x5d01d6=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x1a07c2+','+_0x5d01d6+','+_0x141676+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x1b4df7){
this['pos']=new Vector2(_0x1b4df7['pos']['x'],_0x1b4df7['pos']['y']);
this['size']=new Vector2(_0x1b4df7['size']['x'],_0x1b4df7['size']['y']);
var _0x2e4386='more-games',_0x39a1c2='www.google.com',_0x43e698=!0x1;
_0x1b4df7['div_layer_name']&&(_0x2e4386=_0x1b4df7['div_layer_name']);
_0x1b4df7['link']&&(_0x39a1c2=_0x1b4df7['link']);
_0x1b4df7['newWindow']&&(_0x43e698=_0x1b4df7['newWindow']);
this['createClickableLayer'](_0x2e4386,_0x39a1c2,_0x43e698);

},'createClickableLayer':function(_0x1b2ddd,_0x36c2b4,_0x56a321){
this['identifier']=_0x1b2ddd;
var _0x157194=ig['domHandler']['getElementById']('#'+_0x1b2ddd);
_0x157194?(ig['domHandler']['show'](_0x157194),ig['domHandler']['attr'](_0x157194,'href',_0x36c2b4)):this['createClickableOutboundLayer'](_0x1b2ddd,_0x36c2b4,this['invisImagePath'],_0x56a321);

},'update':function(_0x2e0e2b,_0x5dd6bd,_0x46a4a7,_0x5cdd48){
this['pos']['x']===_0x2e0e2b&&this['pos']['y']===_0x5dd6bd&&this['size']['x']===_0x46a4a7&&this['size']['y']===_0x5cdd48||(this['pos']['x']=_0x2e0e2b,this['pos']['y']=_0x5dd6bd,this['size']['x']=_0x46a4a7,this['size']['y']=_0x5cdd48,this['updateAttr'](),ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x10d707,_0x414a0a,_0x3540b0,_0x3730fb){
var _0x45d775=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x45d775,'id',_0x10d707);
var _0x376303=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x45d775,'mousedown',function(_0x57d094){
_0x57d094['preventDefault']();

});
_0x3730fb?(ig['domHandler']['attr'](_0x376303,'href',_0x414a0a),ig['domHandler']['attr'](_0x376303,'target','_blank')):ig['domHandler']['attr'](_0x376303,'href',_0x414a0a);
_0x414a0a=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x414a0a,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x414a0a,'src',_0x3540b0);
ig['domHandler']['addEvent'](_0x45d775,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x376303,_0x414a0a);
ig['domHandler']['appendChild'](_0x45d775,_0x376303);
ig['domHandler']['appendToBody'](_0x45d775);
this['updateAttr']();
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x10d707]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x10d707]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x10d707]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x10d707]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x10d707]['entity_pos_y']=this['pos']['y'];

},'updateAttr':function(){
var _0x5726ab=ig['domHandler']['getElementById']('#'+this['identifier']),_0xa29022=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x488291=ig['domHandler']['getElementById']('#canvas'),_0x4187d3=ig['domHandler']['getOffsets'](_0x488291),_0x488291=_0x4187d3['left'],_0x4187d3=_0x4187d3['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x488291=Math['floor'](_0x488291+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4187d3=Math['floor'](_0x4187d3+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x383ab5=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xa29022=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x488291=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4187d3=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x383ab5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xa29022=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x488291=ig['domHandler']['getElementById']('#canvas'),_0x4187d3=ig['domHandler']['getOffsets'](_0x488291),_0x488291=_0x4187d3['left'],_0x4187d3=_0x4187d3['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x488291=Math['floor'](_0x488291+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4187d3=Math['floor'](_0x4187d3+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x383ab5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xa29022=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x488291=Math['floor'](_0x488291+this['pos']['x']*_0xa29022)+'px',_0x4187d3=Math['floor'](_0x4187d3+this['pos']['y']*_0xa29022)+'px',_0x383ab5=Math['floor'](this['size']['x']*_0xa29022)+'px',_0xa29022=Math['floor'](this['size']['y']*_0xa29022)+'px');
ig['domHandler']['css'](_0x5726ab,{
'float':'left','position':'absolute','left':_0x488291,'top':_0x4187d3,'width':_0x383ab5,'height':_0xa29022,'z-index':0x3
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x43ea64,_0x2c44c7,_0x50ed54){
this['parent'](_0x43ea64,_0x2c44c7,_0x50ed54);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x50ed54&&_0x50ed54['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x50ed54['div_layer_name']?_0x50ed54['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0xefbaf6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0xefbaf6);

},'hide':function(){
var _0x244109=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x244109);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x3e6332,_0x1c58ee,_0x495906){
this['parent'](_0x3e6332,_0x1c58ee,_0x495906);
if(_0x495906)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x3e6332=_0x495906['div_layer_name'],console['log']('settings.centralize:',_0x495906['centralize']),_0x495906['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x3e6332='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x3e6332,'centralize':centralize
});

}catch(_0x5280f4){
console['log'](_0x5280f4);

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
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x5299e3,_0x714541,_0x46c69f){
this['parent'](_0x5299e3,_0x714541,_0x46c69f);
ig['global']['wm']||(this['div_layer_name']=_0x46c69f['div_layer_name']?_0x46c69f['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x12d64a=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x12d64a&&ig['domHandler']['show'](_0x12d64a);

},'hide':function(){
var _0xa9174e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xa9174e&&ig['domHandler']['hide'](_0xa9174e);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x1a939e,_0x2a5a72,_0x4c429c){
this['parent'](_0x1a939e,_0x2a5a72,_0x4c429c);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x155e35){
console['log'](_0x155e35);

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
var _0x478f1b=ig['system']['context'];
_0x478f1b['save']();
var _0xd41524=ig['system']['width']/0x2,_0x2feaa4=ig['system']['height']/0x2;
_0x478f1b['translate'](_0xd41524,_0x2feaa4);
_0x478f1b['rotate'](this['move']*Math['PI']/0xb4);
_0x478f1b['beginPath']();
_0x478f1b['moveTo'](0x0,0x0);
for(var _0x154c0c=0x0,_0x3cb5fb=0x1;
0x30>=_0x3cb5fb;
_0x3cb5fb+=0x1)_0x478f1b['lineTo'](0x0+0x320*Math['cos'](0x2*_0x3cb5fb*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x3cb5fb*Math['PI']/0x30)),_0x154c0c++,0x2==_0x154c0c&&(_0x154c0c=0x0,_0x478f1b['lineTo'](0x0,0x0));
_0x478f1b['translate'](-_0xd41524,-_0x2feaa4);
_0xd41524=_0x478f1b['createRadialGradient'](_0xd41524,_0x2feaa4,0x64,_0xd41524,_0x2feaa4,0xfa);
_0xd41524['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0xd41524['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x478f1b['fillStyle']=_0xd41524;
_0x478f1b['fill']();
_0x478f1b['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x4ee43,_0x28128d,_0x2401b3){
this['parent'](_0x4ee43,_0x28128d,_0x2401b3);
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

}catch(_0xd3dc84){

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

}catch(_0x5898d9){
console['log'](_0x5898d9);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x54c810=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x54c810['addColorStop'](0x0,'#ffed94');
_0x54c810['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x54c810;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x2b0f5a){
this['objectArray']['push'](_0x2b0f5a);

},'clickObject':function(_0x16caee){
this['isFirstPressed']&&'function'==typeof _0x16caee['clicked']&&(_0x16caee['clicked'](),this['addToClickedObjectList'](_0x16caee));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x16caee['clicking']&&_0x16caee['clicking']();
this['isReleased']&&'function'==typeof _0x16caee['released']&&(_0x16caee['released'](),this['removeFromClickedObjectList'](_0x16caee));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x30cbbf=null,_0x4ada81=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x4ada81&&(_0x4ada81=this['objectArray'][a]['zIndex'],_0x30cbbf=this['objectArray'][a]);
if(null!=_0x30cbbf)null!=this['hoveringItem']?this['hoveringItem']!=_0x30cbbf&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x30cbbf['over']&&_0x30cbbf['over']()):'function'==typeof _0x30cbbf['over']&&_0x30cbbf['over'](),this['hoveringItem']=_0x30cbbf,this['clickObject'](_0x30cbbf),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x30cbbf=0x0;
_0x30cbbf<this['clickedObjectList']['length'];
_0x30cbbf++)_0x4ada81=this['clickedObjectList'][_0x30cbbf],'function'==typeof _0x4ada81['releasedOutside']&&_0x4ada81['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x4ee61d){
this['clickedObjectList']['push'](_0x4ee61d);

},'removeFromClickedObjectList':function(_0x1483c3){
for(var _0x2a1776=[],_0x3625be=0x0;
_0x3625be<this['clickedObjectList']['length'];
_0x3625be++){
var _0x5179c5=this['clickedObjectList'][_0x3625be];
_0x5179c5!=_0x1483c3&&_0x2a1776['push'](_0x5179c5);

}this['clickedObjectList']=_0x2a1776;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x577695,_0x135072,_0x4d2b29){
this['parent'](_0x577695,_0x135072,_0x4d2b29);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x437b42,_0x15b1a2,_0x54d973){
this['parent'](_0x437b42,_0x15b1a2,_0x54d973);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x224f7e){
for(k in dynamicClickableEntityDivs)if(k==_0x224f7e)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x50b35a,_0xa4c158,_0x5eb539){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x50b35a)?(ig['game']['showOverlay']([_0x50b35a]),$('#'+_0x50b35a)['find']('[href]')['attr']('href',_0xa4c158)):this['createClickableOutboundLayer'](_0x50b35a,_0xa4c158,'media/graphics/misc/invisible.png',_0x5eb539));

},'createClickableOutboundLayer':function(_0x752727,_0x1de03d,_0x15b678,_0x21dac1){
var _0x3ddccc=ig['$new']('div');
_0x3ddccc['id']=_0x752727;
document['body']['appendChild'](_0x3ddccc);
$('#'+_0x3ddccc['id'])['css']('float','left');
$('#'+_0x3ddccc['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x3ddccc['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x3ddccc['id'])['css']('position','absolute');
var _0xfe3b30=w/0x2-destW/0x2,_0x215941=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x3ddccc['id'])['css']('left',this['pos']['x']),$('#'+_0x3ddccc['id'])['css']('top',this['pos']['y'])):($('#'+_0x3ddccc['id'])['css']('left',_0xfe3b30+this['pos']['x']*multiplier),$('#'+_0x3ddccc['id'])['css']('top',_0x215941+this['pos']['y']*multiplier));
_0x21dac1?$('#'+_0x3ddccc['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1de03d+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x15b678+'\x27></a>'):$('#'+_0x3ddccc['id'])['html']('<a\x20href=\x27'+_0x1de03d+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x15b678+'\x27></a>');
dynamicClickableEntityDivs[_0x752727]={

};
dynamicClickableEntityDivs[_0x752727]['width']=$('#'+_0x3ddccc['id'])['width']();
dynamicClickableEntityDivs[_0x752727]['height']=$('#'+_0x3ddccc['id'])['height']();
dynamicClickableEntityDivs[_0x752727]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x752727]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x357809=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x357809['length'];
i++)_0x357809[i]!=this&&(_0x357809[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x2d8ace=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2d8ace['length'];
i++)_0x2d8ace[i]!=this&&(_0x2d8ace[i]['isSelected']=!0x1);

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
},'check':function(_0x4f7e2e){
_0x4f7e2e['exists']&&_0x4f7e2e['inputEnabled']&&ig['game']['checkVisibility'](_0x4f7e2e)&&!(0x1>_0x4f7e2e['size']['x']||0x1>_0x4f7e2e['size']['y'])&&_0x4f7e2e['alive']&&this['objectArray']['push'](_0x4f7e2e);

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

},'isReady':!0x1,'init':function(_0x176bc1,_0x5a9fb7,_0xcabf51){
this['parent'](_0x176bc1,_0x5a9fb7,_0xcabf51);
ig['global']['wm']||(ig['Tweener']['clearTweens'](),ig['game']['tweens']['removeAll'](),this['gw']=ig['game']['gw'],this['gh']=ig['game']['gh'],this['centerX']=ig['game']['centerX'],this['centerY']=ig['game']['centerY'],this['timeEvent']=new ig['TimeEvent'](),ig['game']['addOnReady']=!0x0,ig['game']['groups']=[],this['gBG']=ig['game']['addGroup'](0x0,0x0),this['gCont']=ig['game']['addGroup'](0x0,0x0),this['gFront']=ig['game']['addGroup'](0x0,0x0),this['gPointer']=ig['game']['addGroup'](0x0,0x0),ig['game']['groups']['push'](this['gBG']),ig['game']['groups']['push'](this['gCont']),ig['game']['groups']['push'](this['gFront']),ig['game']['groups']['push'](this['gPointer']),ig['game']['checkZIndexGroups'](),this['gPointer']['add'](this),this['curtainBg']=ig['CallAsset']['addSprite'](this['centerX'],this['centerY'],'grey-bg'),this['curtainBg']['anchor']['setTo'](0.5),this['curtainBg']['inputEnabled']=!0x0,this['curtainBg']['alpha']=0x0,this['gPointer']['add'](this['curtainBg']),ig['game']['controller']=this,ig['game']['pointer']=ig['game']['spawnEntity'](EntityCustomPointer,ig['system']['width']/0x2,ig['system']['height']/0x2),this['gPointer']['add'](ig['game']['pointer']),ig['game']['fps']&&(this['showFps']=ig['game']['addText'](this['gw']-0xa,0xa,'',0x1e,fonts['font1']),this['showFps']['anchor']['setTo'](0x1,0x0),this['showFps']['align']='right',this['showFps']['fill']='white',this['gPointer']['add'](this['showFps'])));

},'createFSBtn':function(){
this['fsBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});

},'createSenteceTxt':function(_0x1d67fb){
_0x1d67fb=_0x1d67fb['split']('\x20');
for(var _0x3652e9=[],_0x40fecf=0x0;
_0x40fecf<_0x1d67fb['length'];
_0x40fecf++){
var _0xd1c92c=_0x1d67fb[_0x40fecf],_0xd1c92c=[_0xd1c92c[0x0],_0xd1c92c['slice'](0x1)];
_0x3652e9['push'](_0xd1c92c);

}return _0x3652e9;

},'groupTxts':function(_0x333cfc,_0x39e320,_0xb905c9){
for(var _0x5368e0=ig['game']['addGroup'](0x0,0x0),_0x39061d=[],_0x127aed=0x0;
_0x127aed<_0x333cfc['length'];
_0x127aed++){
for(var _0x5529e8=0x0;
_0x5529e8<_0x333cfc[_0x127aed]['length'];
_0x5529e8++){
var _0x5d7022=_0x39e320[_0x5529e8],_0x280b8b=ig['game']['addText'](0x0,0x0,_0x333cfc[_0x127aed][_0x5529e8],_0x5d7022,fonts['font1']);
_0x280b8b['anchor']['setTo'](0x0,0x1);
_0x280b8b['fill']=_0xb905c9;
_0x5368e0['add'](_0x280b8b);
if(0x0<_0x39061d['length']){
var _0x4f8d67=_0x39061d[_0x39061d['length']-0x1];
_0x280b8b['x']=_0x4f8d67['x']+_0x4f8d67['size']['x'];

}_0x39061d['push'](_0x280b8b);

}0x1<_0x333cfc['length']&&(_0x280b8b=ig['game']['addText'](0x0,0x0,'\x20',_0x5d7022,fonts['font1']),_0x280b8b['anchor']['setTo'](0x0,0x1),_0x280b8b['fill']=_0xb905c9,_0x5368e0['add'](_0x280b8b),_0x4f8d67=_0x39061d[_0x39061d['length']-0x1],_0x280b8b['x']=_0x4f8d67['x']+_0x4f8d67['size']['x'],_0x39061d['push'](_0x280b8b));

}return _0x5368e0;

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
'isShowing':!0x1,'pauseMode':!0x1,'init':function(_0x3ea9eb,_0x3f4a1c,_0x2bcb91){
this['parent'](_0x3ea9eb,_0x3f4a1c,_0x2bcb91);
this['create']();

},'add':function(_0x454747){
this['parent'](_0x454747);
_0x454747['isResponsive']=this['isResponsive'];

},'create':function(){
this['bgImage']=ig['CallAsset']['addImage'](0x0,0.5*this['size']['y'],'bg-en');
this['bgImage']['anchor']['setTo'](0.5,0.4);
ig['ua']['mobile']&&this['bgImage']['scale']['setTo'](1.5);
this['add'](this['bgImage']);
this['frame']=ig['CallAsset']['addImage'](0x0,0x0,'popup-en');
this['frame']['anchor']['setTo'](0.5,0.5);
this['frame']['scale']['setTo'](0.75,0.85);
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

},'tweenPause':function(_0x5ecbf6){
var _0x4da647=curState()['gCont'];
curState()['curtainBg']['visible']=!0x0;
var _0x3513ff=0x0,_0xcbc488=0x1,_0x58cdd3=function(){
this['gCont']['ghostMode']();

}['bind'](curState()),_0x360d53=function(){
curState()['curtainBg']['visible']=!0x1;

}['bind'](this);
_0x5ecbf6?this['revive']():(_0x3513ff=0x1,_0xcbc488=0x0,_0x4da647['revive'](),_0x58cdd3=function(){
this['curtainBg']['visible']=!0x1;

}['bind'](curState()),_0x360d53=function(){
this['ghostMode']();
this['isShowing']=!0x1;
this['pauseMode']?curState()['gamePaused']=!0x1:curState()['moreBtn']['show']();

}['bind'](this));
new ig['TweenDef'](_0x4da647)['to']({
'alpha':_0x3513ff
},0x96)['onComplete'](_0x58cdd3)['start']();
new ig['TweenDef'](this)['to']({
'alpha':_0xcbc488
},0x96)['onComplete'](_0x360d53)['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.mainmenu-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.pause-screen')['defines'](function(){
EntityMainmenuCtrl=EntityPageController['extend']({
'isPageReady':!0x1,'init':function(_0x400cbf,_0x4c11df,_0x1e2a85){
this['parent'](_0x400cbf,_0x4c11df,_0x1e2a85);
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
var _0x468c8e=new ig['TweenDef'](this['titleImg'])['to']({
'y':this['oriTitlePos']['y']
},0x1f4);
new ig['TweenDef'](this['titleImg'])['to']({
'y':this['oriTitlePos']['y']+0x32,'alpha':0x1
},0x1f4)['chain'](_0x468c8e)['start']();
_0x468c8e=[this['playBtn'],this['settingBtn']];
_SETTINGS['MoreGames']['Enabled']&&_0x468c8e['push'](this['moreBtn']);
for(var _0x39abf1=0x0;
_0x39abf1<_0x468c8e['length'];
_0x39abf1++){
var _0x2d2e3e=_0x468c8e[_0x39abf1],_0x297107=new ig['TweenDef'](_0x2d2e3e['scale'])['to']({
'x':0x1,'y':0x1
},0xfa),_0x24f00f=0x1f4*(0x1+_0x39abf1);
new ig['TweenDef'](_0x2d2e3e['scale'])['to']({
'x':1.2,'y':1.2
},0xfa)['delay'](_0x24f00f)['chain'](_0x297107)['start']();

}this['timeEvent']['add'](_0x24f00f/0x3e8,function(){
this['playBtn']['inputEnabled']=!0x0;
this['settingBtn']['inputEnabled']=!0x0;
this['moreBtn']['show']();

},this);

},'update':function(){
this['parent']();
var _0x18a574=this['fsBtn']['pos']['x'];
_SETTINGS['MoreGames']['Enabled']||(this['settingBtn']['x']=ig['system']['width']-0.5*this['settingBtn']['width']-_0x18a574,this['settingBtn']['y']=0.5*this['settingBtn']['height']+_0x18a574);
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
'lineWidth':0xa,'init':function(_0x359782,_0x419aa2,_0x15e1d6){
this['parent'](_0x359782,_0x419aa2,_0x15e1d6);
this['defaultStroke']='#2d2d2d';
this['defaultFill']='white';
this['strokeFill']=this['defaultStroke'];
this['fillColor']=this['defaultFill'];

},'setShape':function(){
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'drawShape':function(){
var _0x56eb55=ig['system']['context'],_0x28f9ed=ig['game']['math']['angleBetween'](this['halfCircleR'],0x0,0x0,this['height']/0x2),_0x44102a=ig['game']['math']['angleBetween'](this['width']-this['halfCircleR'],0x0,this['width'],this['height']/0x2),_0x4a8e81=ig['game']['math']['angleBetween'](this['width']-this['halfCircleR'],this['height'],this['width'],this['height']/0x2),_0x51a6b8=ig['game']['math']['angleBetween'](this['halfCircleR'],this['height'],0x0,this['height']/0x2),_0xb4d7b7=this['halfCircleR']+Math['cos'](_0x28f9ed)*this['radius'],_0x28f9ed=Math['sin'](_0x28f9ed)*this['radius'],_0x5da3c0=this['width']-this['halfCircleR']+Math['cos'](_0x44102a)*this['radius'],_0x44102a=Math['sin'](_0x44102a)*this['radius'],_0x45dd49=this['width']-this['halfCircleR']+Math['cos'](_0x4a8e81)*this['radius'],_0x4a8e81=this['height']+Math['sin'](_0x4a8e81)*this['radius'],_0x133b08=this['halfCircleR']+Math['cos'](_0x51a6b8)*this['radius'],_0x51a6b8=this['height']+Math['sin'](_0x51a6b8)*this['radius'];
_0x56eb55['beginPath']();
_0x56eb55['moveTo'](this['radius']+this['halfCircleR'],0x0);
_0x56eb55['lineTo'](this['width']-this['halfCircleR']-this['radius'],0x0);
_0x56eb55['quadraticCurveTo'](this['width']-this['halfCircleR'],0x0,_0x5da3c0,_0x44102a);
_0x56eb55['quadraticCurveTo'](this['width'],this['height']/0x2,_0x45dd49,_0x4a8e81);
_0x56eb55['quadraticCurveTo'](this['width']-this['halfCircleR'],this['height'],this['width']-this['halfCircleR']-this['radius'],this['height']);
_0x56eb55['lineTo'](this['radius']+this['halfCircleR'],this['height']);
_0x56eb55['quadraticCurveTo'](this['halfCircleR'],this['height'],_0x133b08,_0x51a6b8);
_0x56eb55['quadraticCurveTo'](0x0,this['height']/0x2,_0xb4d7b7,_0x28f9ed);
_0x56eb55['quadraticCurveTo'](this['halfCircleR'],0x0,this['halfCircleR']+this['radius'],0x0);
_0x56eb55['closePath']();
_0x56eb55['strokeStyle']=this['strokeFill'];
_0x56eb55['lineWidth']=this['lineWidth'];
_0x56eb55['stroke']();
_0x56eb55['fillStyle']=this['fillColor'];
_0x56eb55['fill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.basket')['requires']('game.entities.addon.sprite','game.entities.objects.rounded-box')['defines'](function(){
EntityBasket=EntitySprite['extend']({
'speed':0x7,'floatingWords':[],'init':function(_0x48191e,_0x2d283a,_0x163d4d){
this['parent'](_0x48191e,_0x2d283a,_0x163d4d);
ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left');
ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right');
this['isResponsive']=!0x1;
this['setScale'](0.95,0.95);

},'clicked':function(){
this['parent']();
this['offsetX']=ig['game']['pointer']['pos']['x']-this['x'];
curState()['gTutor']['isActive']&&0x0==curState()['gTutor']['tutorId']&&curState()['gTutor']['endTutor']();

},'scanArea':function(){
var _0x3e5306=curState()['basket']['getBounds'](),_0x325fda=0.75*_0x3e5306['width'];
return ig['game']['geom']['rectangle'](_0x3e5306['centerX']-0.5*_0x325fda+0xf,_0x3e5306['y']+0x14,_0x325fda,0x1e);

},'checkBorder':function(){
var _0x3dfa94=this['x']-0.27*this['size']['x'];
this['x']+0.27*this['size']['x']>ig['system']['width']&&(this['x']=ig['system']['width']-0.27*this['size']['x']);
0x0>_0x3dfa94&&(this['x']=0.27*this['size']['x']);

},'checkGift':function(_0x5239c8){
var _0x23696d=0x0,_0xb2396f=_0x5239c8['isPositive'];
_0xb2396f?(csound['sfxPlay']('bubblein'),_0x23696d=ig['GameData']['correctScore'],curState()['correctGift']++,_0x5239c8=curState()['targets']['indexOf'](_0x5239c8['idx']),_0x5239c8=curState()['targetBox']['targets'][_0x5239c8],_0x5239c8['catched']++,_0x5239c8['showGot']['setText'](_0x5239c8['catched'])):(csound['sfxPlay']('fail'),_0x23696d=ig['GameData']['wrongScore'],curState()['wrongGift']++);
curState()['score']+=_0x23696d;
_0x5239c8=ig['game']['writeThousands'](curState()['score']);
curState()['showScore']['setText'](_0x5239c8);
this['createFloatingWord'](_0x23696d,_0xb2396f);

},'createFloatingWord':function(_0x2dbe33,_0x4b70e0){
var _0x5bf8df='+\x20'+_0x2dbe33,_0x523443='#ffc200';
_0x4b70e0||(_0x5bf8df='-\x20'+Math['abs'](_0x2dbe33),_0x523443='#FF0000');
_0x5bf8df=ig['game']['addText'](this['x']+this['width']*(0x1-this['anchor']['x']),this['y']-this['size']['y']-0xa,_0x5bf8df,0x28,fonts['font1']);
_0x5bf8df['anchor']['setTo'](this['anchor']['x'],this['anchor']['y']);
_0x5bf8df['fill']=_0x523443;
_0x5bf8df['setScale'](0x0,0x0);
_0x5bf8df['visible']=!0x1;
_0x5bf8df['isResponsive']=!0x1;
this['groupParent']['add'](_0x5bf8df);
_0x5bf8df['updateText']();
_0x5bf8df['x']=ig['game']['rnd']['realInRange'](this['x']-0.3*this['size']['x'],this['x']+0.3*this['size']['x']-_0x5bf8df['width']);
_0x523443=0x0;
_0x523443=0xc8*this['floatingWords']['length'];
this['floatingWords']['push'](_0x5bf8df);
var _0x14295b=new ig['TweenDef'](_0x5bf8df)['to']({
'y':_0x5bf8df['y']-0x14,'alpha':0x0
},0x12c)['onComplete'](function(){
this['kill']();

}['bind'](_0x5bf8df)),_0x14295b=new ig['TweenDef'](_0x5bf8df['scale'])['to']({
'x':0x1,'y':0x1
},0xc8)['onComplete'](function(){
var _0x231c06=curState()['basket']['floatingWords'],_0x25faa1=_0x231c06['indexOf'](this);
_0x231c06['splice'](_0x25faa1,0x1);

}['bind'](_0x5bf8df))['chain'](_0x14295b);
new ig['TweenDef'](_0x5bf8df['scale'])['to']({
'x':1.2,'y':1.2
},0xc8)['delay'](_0x523443)['chain'](_0x14295b)['onStart'](function(){
this['visible']=!0x0;

}['bind'](_0x5bf8df))['start']();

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
'idx':0x1,'wordIdx':0x0,'isPositive':!0x0,'isCatched':!0x1,'isInBasket':!0x1,'toBasketSpeed':0x8,'isActive':!0x1,'timerSpeed':0x1/0x3c,'init':function(_0x49270e,_0x5a9981,_0xb2a477){
this['parent'](_0x49270e,_0x5a9981,_0xb2a477);
this['addTime']=0x0;
this['minSpeed']=0x3;
this['maxSpeed']=0x5;
0xf<curState()['countBubble']&&(this['minSpeed']=0x4,this['maxSpeed']=0x6);
this['speed']=ig['game']['rnd']['realInRange'](this['minSpeed'],this['maxSpeed'])['toFixed'](0x2);
this['speed']=parseFloat(this['speed']);
this['isResponsive']=!0x1;

},'checkBasket':function(){
if(!this['isCatched']&&this['isActive']){
var _0x53ef9b=curState()['basket']['scanArea']();
ig['game']['math']['rectContains'](_0x53ef9b,this['x'],this['y']+0.3*this['size']['y'])&&(this['isCatched']=!0x0,curState()['basket']['checkGift'](this),new ig['TweenDef'](this['scale'])['to']({
'x':0x0,'y':0x0
},0xc8)['onComplete'](function(){
this['kill']();

}['bind'](this))['start']());

}
},'kill':function(){
this['parent']();
var _0x523abc=curState()['bubbles']['indexOf'](this);
curState()['bubbles']['splice'](_0x523abc,0x1);

},'checkBorder':function(){
var _0x1ac94c=this['x']-0.5*this['size']['x'];
this['x']+0.5*this['size']['x']>ig['system']['width']&&(this['x']=ig['system']['width']-0.5*this['size']['x']);
0x0>_0x1ac94c&&(this['x']=0.5*this['size']['x']);

},'update':function(){
this['parent']();
if(curState()['gameStart']&&!curState()['gamePaused']&&!curState()['gameOver']){
this['checkBasket']();
this['addTime']+=ig['system']['tick'];
if(this['isCatched']){
if(!this['isInBasket']){
var _0x1c0979=curState()['basket'],_0x3d52e8=_0x1c0979['x'],_0x1c0979=_0x1c0979['y']-0.5*_0x1c0979['size']['y'];
ig['game']['math']['distance'](this['x'],this['y'],_0x3d52e8,_0x1c0979)>this['toBasketSpeed']?this['addTime']>=this['timerSpeed']&&(_0x3d52e8=ig['game']['math']['angleBetween'](this['x'],this['y'],_0x3d52e8,_0x1c0979),this['x']+=Math['cos'](_0x3d52e8)*this['toBasketSpeed'],this['y']+=Math['sin'](_0x3d52e8)*this['toBasketSpeed']):this['isInBasket']=!0x0;

}
}else this['addTime']>=this['timerSpeed']&&(this['y']+=this['speed']),0x0==this['y']&&(this['y']=0.1),_0x3d52e8=this['y']-this['size']['y']*this['anchor']['y'],!this['isActive']&&0x0<_0x3d52e8&&(this['isActive']=!0x0),this['y']>ig['system']['height']+this['size']['y']*this['anchor']['y']&&this['kill']();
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
'init':function(_0x569001,_0xd0d3fd,_0x5d29aa){
this['parent'](_0x569001,_0xd0d3fd,_0x5d29aa);
this['create']();

},'add':function(_0x44dc1c){
this['parent'](_0x44dc1c);
_0x44dc1c['isResponsive']=this['isResponsive'];

},'create':function(){
this['bgImage']=ig['CallAsset']['addImage'](0x0,0x0,'bg-en');
this['bgImage']['anchor']['setTo'](0.5);
ig['ua']['mobile']&&this['bgImage']['scale']['setTo'](1.5);
this['add'](this['bgImage']);
this['frame']=ig['CallAsset']['addImage'](0x0,0x0,'popup-en1');
this['frame']['anchor']['setTo'](0.5,0.5);
this['frame']['scale']['setTo'](0.68,0x1);
this['add'](this['frame']);
this['resultbox']=ig['CallAsset']['addImage'](0x0,0x0,'result-en');
this['resultbox']['x']=-0x9e;
this['resultbox']['y']=0x78;
this['add'](this['resultbox']);
this['titleTxt']=ig['game']['addText'](0x0,0x0,_STRINGS['Game']['gameover'],0x46,fonts['font2'],{
'fill':'#fff801'
});
this['titleTxt']['anchor']['setTo'](0.5,0x0);
this['add'](this['titleTxt']);
this['titleTxt']['updateText']();
this['targetBox']=ig['game']['spawnEntity'](EntityTargetBox,0x0,this['titleTxt']['height']+0x64);
this['targetBox']['scale']['setTo'](1.5);
this['add'](this['targetBox']);
this['targetBox']['bg']['fillColor']='black';
this['targetBox']['x']-=this['targetBox']['bg']['width']*this['targetBox']['scale']['x']/0x2;
this['scoreTxt']=ig['game']['addText'](0x1*-this['targetBox']['bg']['width']*this['targetBox']['scale']['x'],this['targetBox']['y']+(this['targetBox']['bg']['height']*this['targetBox']['scale']['y']+0x64),_STRINGS['Game']['score'],0x1e,fonts['font4'],{
'fill':'white'
});
this['add'](this['scoreTxt']);
this['showScore']=ig['game']['addText'](0x1*this['targetBox']['bg']['width']*this['targetBox']['scale']['x'],this['scoreTxt']['y'],curState()['score']+'',this['scoreTxt']['fontSize'],fonts['font4'],{
'fill':'white'
});
this['showScore']['anchor']['setTo'](0x1,0x0);
this['add'](this['showScore']);
this['highscoreTxt']=ig['game']['addText'](this['scoreTxt']['x'],this['scoreTxt']['y']+this['scoreTxt']['fontSize']+0xa,_STRINGS['Game']['highscore'],this['scoreTxt']['fontSize'],fonts['font4'],{
'fill':'white'
});
this['add'](this['highscoreTxt']);
this['showHighscore']=ig['game']['addText'](this['showScore']['x'],this['highscoreTxt']['y'],ig['game']['sessionData']['bestScore']+'',this['showScore']['fontSize'],fonts['font4'],{
'fill':'white'
});
this['showHighscore']['anchor']['setTo'](0x1,0x0);
this['add'](this['showHighscore']);
this['homeBtn']=ig['CallAsset']['addFrame'](0x0,this['showHighscore']['y']+this['showHighscore']['fontSize']+0x64,'ingame/ui/btn-home',{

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
for(var _0x45027b=0x0;
_0x45027b<this['targetBox']['targets']['length'];
_0x45027b++){
var _0x384255=this['targetBox']['targets'][_0x45027b],_0xeddeb9=curState()['targetBox']['targets'][_0x45027b];
_0x384255['showGot']['setText'](_0xeddeb9['catched']);

}curState()['score']>ig['game']['sessionData']['bestScore']&&(ig['game']['sessionData']['bestScore']=curState()['score'],ig['game']['save']('bestScore',ig['game']['sessionData']['bestScore']));
_0x45027b=ig['game']['writeThousands'](curState()['score']);
this['showScore']['setText'](_0x45027b);
_0x45027b=ig['game']['writeThousands'](ig['game']['sessionData']['bestScore']);
this['showHighscore']['setText'](_0x45027b);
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
'tutorId':0x0,'isActive':!0x1,'init':function(_0x48b9e3,_0x2bcb42,_0x1790f9){
this['parent'](_0x48b9e3,_0x2bcb42,_0x1790f9);

},'startTutor':function(){
this['isActive']=curState()['basket']['inputEnabled']=!0x0;
this['createBase']();
this['setTutor']();

},'add':function(_0x1146d6){
this['parent'](_0x1146d6);
_0x1146d6['isResponsive']=this['isResponsive'];

},'createBase':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0);
this['bg']['setShape']=function(_0xbc2f34,_0x246332){
this['width']=_0xbc2f34;
this['height']=_0x246332;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;
this['fillColor']='#2c935b';

}['bind'](this['bg']);
this['bg']['drawShape']=function(){
var _0x180047=ig['system']['context'],_0x633f16=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x633f16,this['fillColor'],0.8*_0x180047['globalAlpha']);

};
this['bg']['anchor']['setTo'](0.5,0x0);
this['add'](this['bg']);
this['showText']=ig['game']['addText'](0x0,0xa,'',0x14,fonts['font1']);
this['showText']['anchor']['setTo'](0.5,0x0);
this['showText']['isResponsive']=this['bg']['isResponsive'];
this['bg']['addChild'](this['showText']);
this['hand']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/game/hand-0');
this['add'](this['hand']);
var _0x171393=ig['GenerateFrameNames']('ingame/game/hand-',0x0,0x1);
this['hand']['addAnim']('click',0.5,_0x171393,!0x1);

},'setTutor':function(){
if(this['isActive'])if(0x0==this['tutorId']){
var _0x36737f=curState()['basket'];
this['showText']['setText'](_STRINGS['Game']['tutor1']);
this['bg']['setShape'](this['showText']['width']+0x14,this['showText']['height']+0x14);
this['bg']['x']=ig['system']['width']/0x2;
this['bg']['y']=_0x36737f['y']-_0x36737f['size']['y']-this['bg']['height']-0x14;
this['hand']['x']=_0x36737f['x'];
this['hand']['y']=_0x36737f['y']-0.6*_0x36737f['size']['y'];
this['hand']['playAnim']('click');

}else if(0x1==this['tutorId']){
var _0x36737f=curState()['targetBox'],_0x397780=curState()['headerBg'];
this['bg']['x']=_0x36737f['pos']['x']+0.5*_0x36737f['size']['x'];
this['bg']['y']=_0x397780['height']+0xa;
this['hand']['x']=_0x36737f['pos']['x']+0.9*_0x36737f['size']['x'];
this['hand']['y']=_0x36737f['pos']['y']+0.7*_0x36737f['size']['y'];
ig['system']['width']<ig['system']['height']?(this['hand']['x']=_0x36737f['pos']['x']+0x14,this['hand']['y']-=0x14,this['hand']['angle']=-0xe6):this['hand']['angle']=-0x32;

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
'init':function(_0x1779ca,_0x1cbd30,_0x38fe8e){
this['parent'](_0x1779ca,_0x1cbd30,_0x38fe8e);
this['create']();

},'add':function(_0x4add32){
this['parent'](_0x4add32);
_0x4add32['isResponsive']=this['isResponsive'];

},'create':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':curState()['scoreBg']['fillColor']
});
this['bg']['setShape']=function(){
var _0x3efd5d=curState()['scoreBg'];
this['width']=0xc8;
this['height']=_0x3efd5d['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=_0x3efd5d['radius'];
this['tipRad']=_0x3efd5d['tipRad'];
this['strokeSettings']=null;

}['bind'](this['bg']);
this['bg']['setShape']();
this['bg']['drawShape']=function(){
var _0x5ca633=ig['system']['context'],_0x1afc1a=ig['game']['geom']['halfCircleRect'](0x0,0x0,this['width'],this['height'],this['radius'],this['tipRad']);
ig['game']['geomDebug']['halfCircleRect'](_0x1afc1a,this['fillColor'],_0x5ca633['globalAlpha'],this['strokeSettings']);

}['bind'](this['bg']);
this['targets']=[];
for(var _0x19170f=0x0;
_0x19170f<curState()['targets']['length'];
_0x19170f++){
var _0x580989=curState()['targets'][_0x19170f],_0x580989=ig['CallAsset']['addFrame'](0x19,this['bg']['height']/0x2,'ingame/game/gifts/'+_0x580989,{
'idx':_0x580989
});
_0x580989['anchor']['setTo'](0x0,0.5);
this['add'](_0x580989);
_0x580989['scale']['setTo'](1.5*this['bg']['height']/_0x580989['height']);
if(0x0<_0x19170f){
var _0x5df235=this['targets'][_0x19170f-0x1];
_0x580989['x']=_0x5df235['x']+_0x5df235['width']*_0x5df235['scale']['x']+0x19;

}this['targets']['push'](_0x580989);
_0x5df235=ig['game']['spawnEntity'](EntityManualDrawEntity,_0x580989['x']+_0x580989['width']/0x2*_0x580989['scale']['x'],_0x580989['y']+0.5*_0x580989['height']*_0x580989['scale']['y']+0x2d,{
'fillColor':'#fff801'
});
_0x5df235['anchor']['setTo'](0.5);
_0x5df235['setShape']=function(_0x530f4c,_0xdbe6b){
this['width']=_0x530f4c;
this['height']=_0xdbe6b;
this['size']['x']=this['width'];
this['size']['y']=this['height'];

}['bind'](_0x5df235);
_0x5df235['setShape'](0x1e,0x1e);
_0x5df235['drawShape']=function(){
var _0x72e17e=ig['game']['geom']['circle'](this['width']/0x2,this['height']/0x2,this['width']);
ig['game']['geomDebug']['circle'](_0x72e17e,this['fillColor'],ig['system']['context']['globalAlpha']);

}['bind'](_0x5df235);
_0x5df235['y']-=_0x5df235['height']/0x2;
this['add'](_0x5df235);
var _0x5a0d89=ig['game']['addText'](0.1,0x1,'0',0x19,fonts['font4']);
_0x5a0d89['anchor']['setTo'](0.5);
_0x5a0d89['fill']='red';
_0x5a0d89['isResponsive']=_0x5df235['isResponsive'];
_0x5df235['addChild'](_0x5a0d89);
_0x580989['showGot']=_0x5a0d89;
_0x580989['catched']=0x0;

}_0x19170f=this['targets'][0x0];
this['bg']['width']=_0x580989['x']+_0x580989['width']*_0x580989['scale']['x']-_0x19170f['x']+0x2*_0x19170f['x'];

},'update':function(){
this['parent']();
for(var _0x48530f=0x0;
_0x48530f<this['targets']['length'];
_0x48530f++){
var _0x2e25bf=this['targets'][_0x48530f],_0x268a66=0.6*_0x2e25bf['showGot']['groupParent']['width'];
_0x2e25bf['showGot']['width']>_0x268a66&&_0x2e25bf['showGot']['scale']['setTo'](_0x268a66/_0x2e25bf['showGot']['width']);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.ask-tutor')['requires']('game.entities.addon.group','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityAskTutor=EntityGroup['extend']({
'init':function(_0x9d188a,_0x392dbf,_0x23495c){
this['parent'](_0x9d188a,_0x392dbf,_0x23495c);
this['create']();

},'add':function(_0x272eee){
this['parent'](_0x272eee);
_0x272eee['isResponsive']=this['isResponsive'];

},'create':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':'white'
});
this['bg']['anchor']['setTo'](0.5,0x0);
this['bg']['setShape']=function(_0x101c27,_0x181002){
this['width']=_0x101c27;
this['height']=_0x181002;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;
this['strokeSettings']={
'lineWidth':0x5,'fill':'#2c935b'
};

}['bind'](this['bg']);
this['bg']['drawShape']=function(){
var _0x86cfe2=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x86cfe2,this['fillColor'],0.8*ig['system']['context']['globalAlpha'],this['strokeSettings']);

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
'isClicked':!0x1,'onGoing':!0x1,'showText':'','fillColor':'black','init':function(_0x29561e,_0x117c28,_0x1307b6){
this['parent'](_0x29561e,_0x117c28,_0x1307b6);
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
var _0xf4e388=0.9*this['scale']['x'],_0xd7c8ab=0.9*this['scale']['y'];
new ig['TweenDef'](this['scale'])['to']({
'x':_0xf4e388,'y':_0xd7c8ab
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

},'setShape':function(_0x425a4b,_0x41c854){
this['width']=_0x425a4b;
this['height']=_0x41c854;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;

},'drawShape':function(){
var _0x2b8ede=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x2b8ede,this['fillColor'],ig['system']['context']['globalAlpha']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.pop-effect')['requires']('game.entities.addon.group','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityPopEffect=EntityGroup['extend']({
'gift':null,'init':function(_0x5ebff7,_0x34cc6e,_0x24d1ef){
this['parent'](_0x5ebff7,_0x34cc6e,_0x24d1ef);
this['colors']=['#45ba9d','#e0240d','#b0cf02','#76912a','#e0240d'];

},'add':function(_0x4371eb){
this['parent'](_0x4371eb);
_0x4371eb['isResponsive']=this['isResponsive'];

},'create':function(_0x2daa8c){
var _0x18d7f5=1.5*this['gift']['width'];
this['baseCircle']=ig['game']['spawnEntity'](EntityClickEffect,0x0,0x0,{
'width':_0x18d7f5,'height':_0x18d7f5
});
this['baseCircle']['setShape']();
this['add'](this['baseCircle']);
this['baseCircle']['activate'](_0x2daa8c);
this['effects']=[];
for(var _0x2ff2b9=0x0,_0x18d7f5=0x2d,_0x4eaebf=0x0;
0x8>_0x4eaebf;
_0x4eaebf++){
var _0x471cd6=1.6*(_0x2daa8c/0x3e8),_0x471cd6=ig['game']['rnd']['realInRange'](_0x471cd6,_0x471cd6+0.2),_0x2ff2b9=ig['game']['rnd']['realInRange'](_0x2ff2b9,_0x18d7f5),_0x3da063=ig['game']['rnd']['pick'](this['colors']),_0x471cd6=ig['game']['spawnEntity'](EntityConfettiCircle,0x0,0x0,{
'toAngle':_0x2ff2b9,'curTimer':_0x471cd6,'isMoving':!0x0,'fillColor':_0x3da063
});
_0x471cd6['anchor']['setTo'](0.5);
this['add'](_0x471cd6);
_0x2ff2b9=_0x18d7f5;
_0x18d7f5+=0x2d;
this['effects']['push'](_0x471cd6);

}
}
});
EntityConfettiCircle=EntityManualDrawEntity['extend']({
'isMoving':!0x1,'curTimer':0x0,'toAngle':0x0,'speed':0x5,'fillColor':'black','init':function(_0xa8642c,_0x845e0f,_0x3532ef){
this['parent'](_0xa8642c,_0x845e0f,_0x3532ef);
this['setShape'](0xa);

},'setShape':function(_0x27308d){
this['height']=this['width']=_0x27308d;
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'update':function(){
this['parent']();
if(this['isMoving']&&0x0<this['curTimer']){
this['curTimer']-=ig['system']['tick'];
var _0x2b365d=ig['game']['math']['degToRad'](this['toAngle']),_0x221b6a=this['x']+Math['cos'](_0x2b365d)*this['speed'],_0x2b365d=this['y']+Math['sin'](_0x2b365d)*this['speed'];
this['x']=_0x221b6a;
this['y']=_0x2b365d;
0x0>=this['curTimer']&&(this['isMoving']=!0x1,this['kill']());

}
},'drawShape':function(){
var _0x4a2599=ig['game']['geom']['circle'](this['width']/0x2,this['height']/0x2,this['width']);
ig['game']['geomDebug']['circle'](_0x4a2599,this['fillColor'],ig['system']['context']['globalAlpha']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.gameplay-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.basket','game.entities.objects.bubble','game.entities.objects.pause-screen','game.entities.objects.end-screen','game.entities.objects.tutorial-board','game.entities.objects.target-box','game.entities.objects.ask-tutor','game.entities.objects.pop-effect')['defines'](function(){
EntityGameplayCtrl=EntityPageController['extend']({
'targets':[],'init':function(_0x4eb35b,_0x5851a3,_0x3b7e8c){
this['parent'](_0x4eb35b,_0x5851a3,_0x3b7e8c);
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
var _0x34d784=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['game']['geomDebug']['rect'](_0x34d784,this['fillColor'],this['alpha']);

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
var _0x82b384=ig['system']['context'],_0x1e0403=ig['game']['geom']['halfCircleRect'](0x0,0x0,this['width'],this['height'],this['radius'],this['tipRad']);
ig['game']['geomDebug']['halfCircleRect'](_0x1e0403,this['fillColor'],_0x82b384['globalAlpha']);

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
var _0x222191=ig['system']['context'],_0x2759a5=ig['game']['geom']['halfCircleRect'](0x0,0x0,this['width'],this['height'],this['radius'],this['tipRad']);
ig['game']['geomDebug']['halfCircleRect'](_0x2759a5,this['fillColor'],_0x222191['globalAlpha']);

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
var _0x17cac5=ig['system']['tick'];
this['curBubbleCD']<this['createBubbleTime']&&(this['curBubbleCD']+=_0x17cac5,this['curBubbleCD']>=this['createBubbleTime']&&(0x3<=this['bubbles']['length']?this['curBubbleCD']-=0x2*_0x17cac5:(this['createBubble'](),this['curBubbleCD']=0x0,_0x17cac5=0x1,0xa<=this['countBubble']&&(_0x17cac5=0.5),this['createBubbleTime']=ig['game']['rnd']['realInRange'](_0x17cac5,1.5))));

},'createBubble':function(){
this['countBubble']++;
var _0x547dc0=ig['game']['rnd']['integerInRange'](0x0,0x2);
if(0x1<this['countBubble'])for(;
_0x547dc0==this['lastArea'];
)_0x547dc0=ig['game']['rnd']['integerInRange'](0x0,0x2);
for(var _0x196173=ig['game']['rnd']['realInRange'](0x0,0x64),_0x4124f3=0x32,_0x9250e4=0x0,_0x298a3b=0x0;
_0x298a3b<this['bubbles']['length'];
_0x298a3b++)this['bubbles'][_0x298a3b]['isPositive']||_0x9250e4++;
_0x9250e4*=Math['abs'](ig['GameData']['wrongScore']);
if(0x5>=this['countBubble']||this['score']<=_0x9250e4)_0x4124f3=0x64;
if(_0x196173<=_0x4124f3)_0x196173=ig['game']['rnd']['pick'](this['targets']);
else for(_0x196173=null;
null==_0x196173;
)_0x4124f3=ig['game']['rnd']['integerInRange'](this['minBubbleType'],this['maxBubbleType']),0x0>this['targets']['indexOf'](_0x4124f3)&&(_0x196173=_0x4124f3);
_0x196173=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/game/gifts/'+_0x196173,{
'idx':_0x196173,'isPositive':0xa===_0x196173?!0x0:!0x1
},EntityBubble);
_0x196173['anchor']['setTo'](0.5);
this['gBubbles']['add'](_0x196173);
this['lastArea']=_0x547dc0;
var _0x547dc0=ig['system']['width'],_0x4124f3=0x0,_0x9250e4=ig['system']['width'],_0x43fa70,_0x475d03;
ig['system']['width']>ig['system']['height']&&(_0x547dc0=0.7*ig['system']['width'],_0x4124f3=0.15*ig['system']['width'],_0x9250e4=0.85*ig['system']['width']);
switch(this['lastArea']){
case 0x0:_0x43fa70=_0x4124f3+0.6*_0x196173['size']['x'];
_0x475d03=_0x4124f3+_0x547dc0/0x3-0.5*_0x196173['size']['x'];
break;
case 0x1:_0x43fa70=_0x4124f3+_0x547dc0/0x3+0.5*_0x196173['size']['x'];
_0x475d03=_0x4124f3+0x2*_0x547dc0/0x3-0.5*_0x196173['size']['x'];
break;
case 0x2:_0x43fa70=_0x4124f3+_0x547dc0*(0x2/0x3)+0.5*_0x196173['size']['x'],_0x475d03=_0x9250e4-0.6*_0x196173['size']['x'];

}_0x196173['x']=ig['game']['rnd']['realInRange'](_0x43fa70,_0x475d03);
_0x196173['y']=-_0x196173['size']['y']*_0x196173['anchor']['y'];
_0x196173['setScale'](0.25,0.25);
this['bubbles']['push'](_0x196173);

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
for(var _0x433167=0x0;
_0x433167<this['bubbles']['length'];
_0x433167++){
var _0x1fa3d6=this['bubbles'][_0x433167],_0x5423ed=ig['game']['addGroup'](_0x1fa3d6['x'],_0x1fa3d6['y'],{
'isResponsive':!0x1,'gift':_0x1fa3d6
},EntityPopEffect);
_0x5423ed['create'](0x64);
_0x1fa3d6['groupParent']['add'](_0x5423ed);
new ig['TweenDef'](_0x1fa3d6['scale'])['to']({
'x':0x0,'y':0x0
},0x64)['onComplete'](function(){
this['ghostMode']();

}['bind'](_0x1fa3d6))['start']();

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
var _0x5a9122=0x1;
ig['system']['width']>this['headerBg']['width']&&(_0x5a9122=ig['system']['width']/this['headerBg']['width']);
this['headerBg']['scale']['x']=_0x5a9122;
this['pauseBtn']['x']=ig['system']['width']-0.5*this['pauseBtn']['size']['x']-0xa;
var _0x5a9122=this['targetBox']['x']+this['targetBox']['bg']['width'],_0x4b24a6=ig['system']['width']-(this['headerBg']['height']-this['timerBg']['height']),_0x4b24a6=_0x5a9122>_0x4b24a6?_0x4b24a6/_0x5a9122:0x1;
this['gHeader']['x']=ig['system']['width']/0x2-0.5*_0x5a9122*_0x4b24a6;
this['gHeader']['y']=this['headerBg']['height']/0x2;
this['gHeader']['scale']['setTo'](_0x4b24a6);
this['groundImg']['x']=ig['system']['width']/0x2;
this['groundImg']['y']=ig['system']['height'];
_0x5a9122=0x1;
this['groundImg']['width']<ig['system']['width']&&(_0x5a9122=ig['system']['width']/this['groundImg']['width']);
this['groundImg']['scale']['x']=_0x5a9122;
_0x5a9122=0.4*this['scoreBg']['width'];
this['showScore']['width']>_0x5a9122?(this['showScore']['isScaled']=!0x0,this['showScore']['scale']['setTo'](_0x5a9122/this['showScore']['width'])):this['showScore']['width']<=_0x5a9122&&0x1!=this['showScore']['scale']['x']&&this['showScore']['scale']['setTo'](0x1);
0x3e8<Date['now']()-this['timeNow']&&!this['rmText']&&(this['rmText']=!0x0,_0x5a9122=new ig['TweenDef'](this['textBegin'])['to']({
'y':this['textBegin']['y']-0x14,'alpha':0x0
},0x12c)['onComplete'](function(){
this['kill']();

}['bind'](this['textBegin'])),_0x5a9122=new ig['TweenDef'](this['textBegin']['scale'])['to']({
'x':0x1,'y':0x1
},0xc8)['onComplete'](function(){

}['bind'](this['textBegin']))['chain'](_0x5a9122),new ig['TweenDef'](this['textBegin']['scale'])['to']({
'x':1.2,'y':1.2
},0xc8)['delay'](0x0)['chain'](_0x5a9122)['onStart'](function(){
this['visible']=!0x0;

}['bind'](this['textBegin']))['start'](),curState()['startGame']());
this['gameStart']&&!this['gamePaused']&&!this['gameOver']&&(this['generateBubble'](),this['curTime']<this['timeLimit']&&(this['curTime']+=ig['system']['tick'],_0x5a9122=Math['floor'](this['timeLimit']-this['curTime'])+0x1,this['curTime']>=this['timeLimit']&&(this['curTime']=this['timeLimit'],_0x5a9122=0x0,this['gameEnd']()),this['showTimer']['setText'](_0x5a9122)));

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
'name':'MJS-CatchTheOx','version':'1.0.2','frameworkVersion':'1.0.14','sessionData':{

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
var _0x3246f5=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x3246f5,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x3246f5);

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

}catch(_0x3b7277){
console['log'](_0x3b7277);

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

}catch(_0x11a2ef){
console['log'](_0x11a2ef);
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

},'showOverlay':function(_0x147913){
for(i=0x0;
i<_0x147913['length'];
i++){
if($('#'+_0x147913[i]))$('#'+_0x147913[i])['show']();
if(document['getElementById'](_0x147913[i]))document['getElementById'](_0x147913[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x280367){
for(i=0x0;
i<_0x280367['length'];
i++){
if($('#'+_0x280367[i]))$('#'+_0x280367[i])['hide']();
if(document['getElementById'](_0x280367[i]))document['getElementById'](_0x280367[i])['style']['visibility']='hidden';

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
for(var _0x134f43=0x0;
_0x134f43<this['entities']['length'];
_0x134f43++){
if(this['entities'][_0x134f43]['ignorePause']){
this['entities'][_0x134f43]['update']();

}
}
},'checkWhilePaused':function(){
var _0xbf3ecd={

};
for(var _0x164469=0x0;
_0x164469<this['entities']['length'];
_0x164469++){
var _0x14969d=this['entities'][_0x164469];
if(_0x14969d['ignorePause']){
if(_0x14969d['type']==ig['Entity']['TYPE']['NONE']&&_0x14969d['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x14969d['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x106b42={

},_0x48930c=Math['floor'](_0x14969d['pos']['x']/this['cellSize']),_0x50e074=Math['floor'](_0x14969d['pos']['y']/this['cellSize']),_0x4e65bf=Math['floor']((_0x14969d['pos']['x']+_0x14969d['size']['x'])/this['cellSize'])+0x1,_0x41fcc5=Math['floor']((_0x14969d['pos']['y']+_0x14969d['size']['y'])/this['cellSize'])+0x1;
for(var _0x4f5448=_0x48930c;
_0x4f5448<_0x4e65bf;
_0x4f5448++){
for(var _0xb50bfe=_0x50e074;
_0xb50bfe<_0x41fcc5;
_0xb50bfe++){
if(!_0xbf3ecd[_0x4f5448]){
_0xbf3ecd[_0x4f5448]={

};
_0xbf3ecd[_0x4f5448][_0xb50bfe]=[_0x14969d];

}else if(!_0xbf3ecd[_0x4f5448][_0xb50bfe]){
_0xbf3ecd[_0x4f5448][_0xb50bfe]=[_0x14969d];

}else{
var _0x668224=_0xbf3ecd[_0x4f5448][_0xb50bfe];
for(var _0xfc7980=0x0;
_0xfc7980<_0x668224['length'];
_0xfc7980++){
if(_0x14969d['touches'](_0x668224[_0xfc7980])&&!_0x106b42[_0x668224[_0xfc7980]['id']]){
_0x106b42[_0x668224[_0xfc7980]['id']]=!![];
ig['Entity']['checkPair'](_0x14969d,_0x668224[_0xfc7980]);

}
}_0x668224['push'](_0x14969d);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['___']+_['___']+_['___']+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['__$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x59d68c,_0x3e3cac,_0x4aa1a5){
var _0x17ccd4=_0x59d68c['canvas'];
_0x59d68c['clearRect'](0x0,0x0,_0x3e3cac,_0x4aa1a5);
_0x17ccd4['style']['display']='none';
_0x17ccd4['offsetHeight'];
_0x17ccd4['style']['display']='inherit';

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
},'debugCL':function(_0x48b3df){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x48b3df);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x48b3df);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x48b3df);

}this['debugLine']++;

}console['log'](_0x48b3df);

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
var _0x2cbbc7=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x2cbbc7,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x2cbbc7,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

