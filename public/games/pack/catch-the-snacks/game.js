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
'title':'Catch\x20The\x20Snacks','pause':'','setting':'','starttutor':'Learn\x20how\x20to\x20play?','yes':'YES','no':'NO','on':'','off':'','gameover':'','score':'Score','highscore':'High\x20Score','tutorTitle':'HOW\x20TO\x20PLAY','tutor1':'Tap\x20and\x20drag\x20the\x20shopping\x20cart\x20sideways','instruction':[{
'text':'Catch\x20as\x20many','fill':'white'
},{
'text':'Snacks\x20from\x20the\x20wish\x20list','fill':'#00FF00'
},{
'text':'as\x20you\x20can.\x20Don\x27t\x20catch','fill':'white'
},{
'text':'the\x20wrong\x20Snacks','fill':'#FF0000'
},{
'text':',\x20or\x20your\x20score\x20will\x20be\x20deducted','fill':'white'
}],'endtutor':'BEGIN'
}
},fontReady=!0x1,fonts={
'font1':'asap','font2':'holiday','font3':'lobster'
},_t=function(_0x50f4c5){
for(var _0x1dfa8b=_0x50f4c5,_0x52c64a=0x1;
_0x52c64a<arguments['length'];
_0x52c64a++)for(var _0x5ccd8e=!0x1;
!_0x5ccd8e;
){
var _0x31c9e8=_0x1dfa8b['replace']('%'+_0x52c64a,arguments[_0x52c64a]);
_0x31c9e8!=_0x1dfa8b?_0x1dfa8b=_0x31c9e8:_0x5ccd8e=!0x0;

}return _0x1dfa8b;

},curState=function(){
return ig['game']['controller'];

},csound={
'sfxPlay':function(_0x232ad3){
try{
return ig['soundHandler']['sfxPlayer']['play'](_0x232ad3);

}catch(_0x32605a){

}
},'sfxStop':function(_0x251cc7){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x251cc7]['stop']();

},'sfxIsPlaying':function(_0x440c39){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x440c39]['playing']();

},'sfxVol':function(_0xd2ed,_0x3366e9){
ig['soundHandler']['sfxPlayer']['soundList'][_0xd2ed]['volume'](_0x3366e9);

}
},stringToFunction=function(_0x21dde0){
_0x21dde0=_0x21dde0['split']('.');
for(var _0x1ed13c=window||this,_0x2f7299=0x0,_0x2ff078=_0x21dde0['length'];
_0x2f7299<_0x2ff078;
_0x2f7299++)_0x1ed13c=_0x1ed13c[_0x21dde0[_0x2f7299]];
if('function'!==typeof _0x1ed13c)throw Error('function\x20not\x20found');
return _0x1ed13c;

},jsonCache={

},imgCache={

},imageCache={

},passSplash=!0x1,LZString=function(){
function _0xd20e65(_0x1c0514,_0x1b6e2d){
if(!_0xd445a6[_0x1c0514]){
_0xd445a6[_0x1c0514]={

};
for(var _0x47582e=0x0;
_0x47582e<_0x1c0514['length'];
_0x47582e++)_0xd445a6[_0x1c0514][_0x1c0514['charAt'](_0x47582e)]=_0x47582e;

}return _0xd445a6[_0x1c0514][_0x1b6e2d];

}var _0x2343ef=String['fromCharCode'],_0xd445a6={

},_0x4d4dd3={
'compressToBase64':function(_0x36598f){
if(null==_0x36598f)return'';
_0x36598f=_0x4d4dd3['_compress'](_0x36598f,0x6,function(_0xb7cc99){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='['charAt'](_0xb7cc99);

});
switch(_0x36598f['length']%0x4){
default:case 0x0:return _0x36598f;
case 0x1:return _0x36598f+'===';
case 0x2:return _0x36598f+'==';
case 0x3:return _0x36598f+'=';

}
},'decompressFromBase64':function(_0x1bce88){
return null==_0x1bce88?'':''==_0x1bce88?null:_0x4d4dd3['_decompress'](_0x1bce88['length'],0x20,function(_0x38b2e9){
return _0xd20e65('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=',_0x1bce88['charAt'](_0x38b2e9));

});

},'compressToUTF16':function(_0x265067){
return null==_0x265067?'':_0x4d4dd3['_compress'](_0x265067,0xf,function(_0x3979ad){
return _0x2343ef(_0x3979ad+0x20);

})+'\x20';

},'decompressFromUTF16':function(_0x1ce622){
return null==_0x1ce622?'':''==_0x1ce622?null:_0x4d4dd3['_decompress'](_0x1ce622['length'],0x4000,function(_0x3578a4){
return _0x1ce622['charCodeAt'](_0x3578a4)-0x20;

});

},'compressToUint8Array':function(_0x1f6a84){
_0x1f6a84=_0x4d4dd3['compress'](_0x1f6a84);
for(var _0x3b142d=new Uint8Array(0x2*_0x1f6a84['length']),_0x186a4c=0x0,_0x44275e=_0x1f6a84['length'];
_0x44275e>_0x186a4c;
_0x186a4c++){
var _0x3e918f=_0x1f6a84['charCodeAt'](_0x186a4c);
_0x3b142d[0x2*_0x186a4c]=_0x3e918f>>>0x8;
_0x3b142d[0x2*_0x186a4c+0x1]=_0x3e918f%0x100;

}return _0x3b142d;

},'decompressFromUint8Array':function(_0x2c3a31){
if(null===_0x2c3a31||void 0x0===_0x2c3a31)return _0x4d4dd3['decompress'](_0x2c3a31);
for(var _0x1500cc=Array(_0x2c3a31['length']/0x2),_0x110727=0x0,_0x748248=_0x1500cc['length'];
_0x748248>_0x110727;
_0x110727++)_0x1500cc[_0x110727]=0x100*_0x2c3a31[0x2*_0x110727]+_0x2c3a31[0x2*_0x110727+0x1];
var _0x46fe59=[];
return _0x1500cc['forEach'](function(_0xc01c7){
_0x46fe59['push'](_0x2343ef(_0xc01c7));

}),_0x4d4dd3['decompress'](_0x46fe59['join'](''));

},'compressToEncodedURIComponent':function(_0x22b883){
return null==_0x22b883?'':_0x4d4dd3['_compress'](_0x22b883,0x6,function(_0x2b823f){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$'['charAt'](_0x2b823f);

});

},'decompressFromEncodedURIComponent':function(_0x2910e6){
return null==_0x2910e6?'':''==_0x2910e6?null:(_0x2910e6=_0x2910e6['replace'](/ /g,'+'),_0x4d4dd3['_decompress'](_0x2910e6['length'],0x20,function(_0x402b38){
return _0xd20e65('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$',_0x2910e6['charAt'](_0x402b38));

}));

},'compress':function(_0x4ede86){
return _0x4d4dd3['_compress'](_0x4ede86,0x10,function(_0x2496d8){
return _0x2343ef(_0x2496d8);

});

},'_compress':function(_0x2d941c,_0x152e1c,_0x491c44){
if(null==_0x2d941c)return'';
var _0x4a3364,_0x1154e2,_0x311b75,_0x2c7cc4={

},_0x4e4c61={

},_0x407d7f='',_0x5c11b7='',_0x3b69b5='',_0x446dfd=0x2,_0x47d240=0x3,_0x574e57=0x2,_0x1a81d2=[],_0xcdce91=0x0,_0x3f5a9d=0x0;
for(_0x311b75=0x0;
_0x311b75<_0x2d941c['length'];
_0x311b75+=0x1)if(_0x407d7f=_0x2d941c['charAt'](_0x311b75),Object['prototype']['hasOwnProperty']['call'](_0x2c7cc4,_0x407d7f)||(_0x2c7cc4[_0x407d7f]=_0x47d240++,_0x4e4c61[_0x407d7f]=!0x0),_0x5c11b7=_0x3b69b5+_0x407d7f,Object['prototype']['hasOwnProperty']['call'](_0x2c7cc4,_0x5c11b7))_0x3b69b5=_0x5c11b7;
else{
if(Object['prototype']['hasOwnProperty']['call'](_0x4e4c61,_0x3b69b5)){
if(0x100>_0x3b69b5['charCodeAt'](0x0)){
for(_0x4a3364=0x0;
_0x574e57>_0x4a3364;
_0x4a3364++)_0xcdce91<<=0x1,_0x3f5a9d==_0x152e1c-0x1?(_0x3f5a9d=0x0,_0x1a81d2['push'](_0x491c44(_0xcdce91)),_0xcdce91=0x0):_0x3f5a9d++;
_0x1154e2=_0x3b69b5['charCodeAt'](0x0);
for(_0x4a3364=0x0;
0x8>_0x4a3364;
_0x4a3364++)_0xcdce91=_0xcdce91<<0x1|0x1&_0x1154e2,_0x3f5a9d==_0x152e1c-0x1?(_0x3f5a9d=0x0,_0x1a81d2['push'](_0x491c44(_0xcdce91)),_0xcdce91=0x0):_0x3f5a9d++,_0x1154e2>>=0x1;

}else{
_0x1154e2=0x1;
for(_0x4a3364=0x0;
_0x574e57>_0x4a3364;
_0x4a3364++)_0xcdce91=_0xcdce91<<0x1|_0x1154e2,_0x3f5a9d==_0x152e1c-0x1?(_0x3f5a9d=0x0,_0x1a81d2['push'](_0x491c44(_0xcdce91)),_0xcdce91=0x0):_0x3f5a9d++,_0x1154e2=0x0;
_0x1154e2=_0x3b69b5['charCodeAt'](0x0);
for(_0x4a3364=0x0;
0x10>_0x4a3364;
_0x4a3364++)_0xcdce91=_0xcdce91<<0x1|0x1&_0x1154e2,_0x3f5a9d==_0x152e1c-0x1?(_0x3f5a9d=0x0,_0x1a81d2['push'](_0x491c44(_0xcdce91)),_0xcdce91=0x0):_0x3f5a9d++,_0x1154e2>>=0x1;

}_0x446dfd--;
0x0==_0x446dfd&&(_0x446dfd=Math['pow'](0x2,_0x574e57),_0x574e57++);
delete _0x4e4c61[_0x3b69b5];

}else{
_0x1154e2=_0x2c7cc4[_0x3b69b5];
for(_0x4a3364=0x0;
_0x574e57>_0x4a3364;
_0x4a3364++)_0xcdce91=_0xcdce91<<0x1|0x1&_0x1154e2,_0x3f5a9d==_0x152e1c-0x1?(_0x3f5a9d=0x0,_0x1a81d2['push'](_0x491c44(_0xcdce91)),_0xcdce91=0x0):_0x3f5a9d++,_0x1154e2>>=0x1;

}_0x446dfd--;
0x0==_0x446dfd&&(_0x446dfd=Math['pow'](0x2,_0x574e57),_0x574e57++);
_0x2c7cc4[_0x5c11b7]=_0x47d240++;
_0x3b69b5=String(_0x407d7f);

}if(''!==_0x3b69b5){
if(Object['prototype']['hasOwnProperty']['call'](_0x4e4c61,_0x3b69b5)){
if(0x100>_0x3b69b5['charCodeAt'](0x0)){
for(_0x4a3364=0x0;
_0x574e57>_0x4a3364;
_0x4a3364++)_0xcdce91<<=0x1,_0x3f5a9d==_0x152e1c-0x1?(_0x3f5a9d=0x0,_0x1a81d2['push'](_0x491c44(_0xcdce91)),_0xcdce91=0x0):_0x3f5a9d++;
_0x1154e2=_0x3b69b5['charCodeAt'](0x0);
for(_0x4a3364=0x0;
0x8>_0x4a3364;
_0x4a3364++)_0xcdce91=_0xcdce91<<0x1|0x1&_0x1154e2,_0x3f5a9d==_0x152e1c-0x1?(_0x3f5a9d=0x0,_0x1a81d2['push'](_0x491c44(_0xcdce91)),_0xcdce91=0x0):_0x3f5a9d++,_0x1154e2>>=0x1;

}else{
_0x1154e2=0x1;
for(_0x4a3364=0x0;
_0x574e57>_0x4a3364;
_0x4a3364++)_0xcdce91=_0xcdce91<<0x1|_0x1154e2,_0x3f5a9d==_0x152e1c-0x1?(_0x3f5a9d=0x0,_0x1a81d2['push'](_0x491c44(_0xcdce91)),_0xcdce91=0x0):_0x3f5a9d++,_0x1154e2=0x0;
_0x1154e2=_0x3b69b5['charCodeAt'](0x0);
for(_0x4a3364=0x0;
0x10>_0x4a3364;
_0x4a3364++)_0xcdce91=_0xcdce91<<0x1|0x1&_0x1154e2,_0x3f5a9d==_0x152e1c-0x1?(_0x3f5a9d=0x0,_0x1a81d2['push'](_0x491c44(_0xcdce91)),_0xcdce91=0x0):_0x3f5a9d++,_0x1154e2>>=0x1;

}_0x446dfd--;
0x0==_0x446dfd&&(_0x446dfd=Math['pow'](0x2,_0x574e57),_0x574e57++);
delete _0x4e4c61[_0x3b69b5];

}else{
_0x1154e2=_0x2c7cc4[_0x3b69b5];
for(_0x4a3364=0x0;
_0x574e57>_0x4a3364;
_0x4a3364++)_0xcdce91=_0xcdce91<<0x1|0x1&_0x1154e2,_0x3f5a9d==_0x152e1c-0x1?(_0x3f5a9d=0x0,_0x1a81d2['push'](_0x491c44(_0xcdce91)),_0xcdce91=0x0):_0x3f5a9d++,_0x1154e2>>=0x1;

}_0x446dfd--;
0x0==_0x446dfd&&(Math['pow'](0x2,_0x574e57),_0x574e57++);

}_0x1154e2=0x2;
for(_0x4a3364=0x0;
_0x574e57>_0x4a3364;
_0x4a3364++)_0xcdce91=_0xcdce91<<0x1|0x1&_0x1154e2,_0x3f5a9d==_0x152e1c-0x1?(_0x3f5a9d=0x0,_0x1a81d2['push'](_0x491c44(_0xcdce91)),_0xcdce91=0x0):_0x3f5a9d++,_0x1154e2>>=0x1;
for(;
){
if(_0xcdce91<<=0x1,_0x3f5a9d==_0x152e1c-0x1){
_0x1a81d2['push'](_0x491c44(_0xcdce91));
break;

}_0x3f5a9d++;

}return _0x1a81d2['join']('');

},'decompress':function(_0x3b7e82){
return null==_0x3b7e82?'':''==_0x3b7e82?null:_0x4d4dd3['_decompress'](_0x3b7e82['length'],0x8000,function(_0x9b90a1){
return _0x3b7e82['charCodeAt'](_0x9b90a1);

});

},'_decompress':function(_0x1b0aff,_0x56b709,_0x4595e5){
var _0x531735,_0x3a4547,_0x21c5f3,_0x1fd5f5,_0x1a706e,_0x3ea42a,_0x27bd12=[],_0x445b49=0x4,_0x514ef8=0x4,_0xa41109=0x3;
_0x3a4547='';
var _0x4b6adc=[],_0x1ef28d=_0x4595e5(0x0),_0x175ca4=_0x56b709,_0x2cd32d=0x1;
for(_0x531735=0x0;
0x3>_0x531735;
_0x531735+=0x1)_0x27bd12[_0x531735]=_0x531735;
_0x3a4547=0x0;
_0x1fd5f5=Math['pow'](0x2,0x2);
for(_0x1a706e=0x1;
_0x1a706e!=_0x1fd5f5;
)_0x21c5f3=_0x1ef28d&_0x175ca4,_0x175ca4>>=0x1,0x0==_0x175ca4&&(_0x175ca4=_0x56b709,_0x1ef28d=_0x4595e5(_0x2cd32d++)),_0x3a4547|=(0x0<_0x21c5f3?0x1:0x0)*_0x1a706e,_0x1a706e<<=0x1;
switch(_0x3a4547){
case 0x0:_0x3a4547=0x0;
_0x1fd5f5=Math['pow'](0x2,0x8);
for(_0x1a706e=0x1;
_0x1a706e!=_0x1fd5f5;
)_0x21c5f3=_0x1ef28d&_0x175ca4,_0x175ca4>>=0x1,0x0==_0x175ca4&&(_0x175ca4=_0x56b709,_0x1ef28d=_0x4595e5(_0x2cd32d++)),_0x3a4547|=(0x0<_0x21c5f3?0x1:0x0)*_0x1a706e,_0x1a706e<<=0x1;
_0x3ea42a=_0x2343ef(_0x3a4547);
break;
case 0x1:_0x3a4547=0x0;
_0x1fd5f5=Math['pow'](0x2,0x10);
for(_0x1a706e=0x1;
_0x1a706e!=_0x1fd5f5;
)_0x21c5f3=_0x1ef28d&_0x175ca4,_0x175ca4>>=0x1,0x0==_0x175ca4&&(_0x175ca4=_0x56b709,_0x1ef28d=_0x4595e5(_0x2cd32d++)),_0x3a4547|=(0x0<_0x21c5f3?0x1:0x0)*_0x1a706e,_0x1a706e<<=0x1;
_0x3ea42a=_0x2343ef(_0x3a4547);
break;
case 0x2:return'';

}_0x531735=_0x27bd12[0x3]=_0x3ea42a;
for(_0x4b6adc['push'](_0x3ea42a);
){
if(_0x2cd32d>_0x1b0aff)return'';
_0x3a4547=0x0;
_0x1fd5f5=Math['pow'](0x2,_0xa41109);
for(_0x1a706e=0x1;
_0x1a706e!=_0x1fd5f5;
)_0x21c5f3=_0x1ef28d&_0x175ca4,_0x175ca4>>=0x1,0x0==_0x175ca4&&(_0x175ca4=_0x56b709,_0x1ef28d=_0x4595e5(_0x2cd32d++)),_0x3a4547|=(0x0<_0x21c5f3?0x1:0x0)*_0x1a706e,_0x1a706e<<=0x1;
switch(_0x3ea42a=_0x3a4547){
case 0x0:_0x3a4547=0x0;
_0x1fd5f5=Math['pow'](0x2,0x8);
for(_0x1a706e=0x1;
_0x1a706e!=_0x1fd5f5;
)_0x21c5f3=_0x1ef28d&_0x175ca4,_0x175ca4>>=0x1,0x0==_0x175ca4&&(_0x175ca4=_0x56b709,_0x1ef28d=_0x4595e5(_0x2cd32d++)),_0x3a4547|=(0x0<_0x21c5f3?0x1:0x0)*_0x1a706e,_0x1a706e<<=0x1;
_0x27bd12[_0x514ef8++]=_0x2343ef(_0x3a4547);
_0x3ea42a=_0x514ef8-0x1;
_0x445b49--;
break;
case 0x1:_0x3a4547=0x0;
_0x1fd5f5=Math['pow'](0x2,0x10);
for(_0x1a706e=0x1;
_0x1a706e!=_0x1fd5f5;
)_0x21c5f3=_0x1ef28d&_0x175ca4,_0x175ca4>>=0x1,0x0==_0x175ca4&&(_0x175ca4=_0x56b709,_0x1ef28d=_0x4595e5(_0x2cd32d++)),_0x3a4547|=(0x0<_0x21c5f3?0x1:0x0)*_0x1a706e,_0x1a706e<<=0x1;
_0x27bd12[_0x514ef8++]=_0x2343ef(_0x3a4547);
_0x3ea42a=_0x514ef8-0x1;
_0x445b49--;
break;
case 0x2:return _0x4b6adc['join']('');

}if(0x0==_0x445b49&&(_0x445b49=Math['pow'](0x2,_0xa41109),_0xa41109++),_0x27bd12[_0x3ea42a])_0x3a4547=_0x27bd12[_0x3ea42a];
else{
if(_0x3ea42a!==_0x514ef8)return null;
_0x3a4547=_0x531735+_0x531735['charAt'](0x0);

}_0x4b6adc['push'](_0x3a4547);
_0x27bd12[_0x514ef8++]=_0x531735+_0x3a4547['charAt'](0x0);
_0x445b49--;
_0x531735=_0x3a4547;
0x0==_0x445b49&&(_0x445b49=Math['pow'](0x2,_0xa41109),_0xa41109++);

}
}
};
return _0x4d4dd3;

}();
'function'==typeof define&&define['amd']?define(function(){
return LZString;

}):'undefined'!=typeof module&&null!=module&&(module['exports']=LZString);
var FontDetect=function(){
function _0x36ec83(){
if(!_0xe66a3b){
_0xe66a3b=!0x0;
var _0x231ab6=document['body'],_0xfc6a14=document['body']['firstChild'],_0x5cc7c9=document['createElement']('div');
_0x5cc7c9['id']='fontdetectHelper';
_0x26ebfd=document['createElement']('span');
_0x26ebfd['innerText']='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
_0x5cc7c9['appendChild'](_0x26ebfd);
_0x231ab6['insertBefore'](_0x5cc7c9,_0xfc6a14);
_0x5cc7c9['style']['position']='absolute';
_0x5cc7c9['style']['visibility']='hidden';
_0x5cc7c9['style']['top']='-200px';
_0x5cc7c9['style']['left']='-100000px';
_0x5cc7c9['style']['width']='100000px';
_0x5cc7c9['style']['height']='200px';
_0x5cc7c9['style']['fontSize']='100px';

}
}var _0xe66a3b=!0x1,_0x59773e=['serif','sans-serif','monospace','cursive','fantasy'],_0x26ebfd=null;
return{
'onFontLoaded':function(_0xc91f95,_0x2ed022,_0x524a2c,_0x4e1a0b){
if(_0xc91f95){
var _0x6b57d0=_0x4e1a0b&&_0x4e1a0b['msInterval']?_0x4e1a0b['msInterval']:0x64,_0x1ea3aa=_0x4e1a0b&&_0x4e1a0b['msTimeout']?_0x4e1a0b['msTimeout']:0x7d0;
if(_0x2ed022||_0x524a2c){
if(_0xe66a3b||_0x36ec83(),this['isFontLoaded'](_0xc91f95))return void(_0x2ed022&&_0x2ed022(_0xc91f95));
var _0x31cc38=this,_0x40f2ba=new Date()['getTime'](),_0x2491f8=setInterval(function(){
if(_0x31cc38['isFontLoaded'](_0xc91f95))return clearInterval(_0x2491f8),void _0x2ed022(_0xc91f95);
new Date()['getTime']()-_0x40f2ba>_0x1ea3aa&&(clearInterval(_0x2491f8),_0x524a2c&&_0x524a2c(_0xc91f95));

},_0x6b57d0);

}
}
},'isFontLoaded':function(_0x4ce2f5){
var _0x13e125=0x0,_0x48699f=0x0;
_0xe66a3b||_0x36ec83();
for(var _0x7d2088=0x0;
_0x7d2088<_0x59773e['length'];
++_0x7d2088){
if(_0x26ebfd['style']['fontFamily']='\x22'+_0x4ce2f5+'\x22,'+_0x59773e[_0x7d2088],_0x13e125=_0x26ebfd['offsetWidth'],0x0<_0x7d2088&&_0x13e125!=_0x48699f)return!0x1;
_0x48699f=_0x13e125;

}return!0x0;

},'whichFont':function(_0x42a97d){
_0x42a97d=(_0x42a97d instanceof Element?window['getComputedStyle'](_0x42a97d)['getPropertyValue']('font-family'):window['jQuery']?$(_0x42a97d)['css']('font-family'):'')['split'](',');
for(var _0x109897=_0x42a97d['shift']();
_0x109897;
){
for(var _0x109897=_0x109897['replace'](/^\s*['"]?\s*([^'"]*)\s*['"]?\s*$/,'$1'),_0x54b872=0x0;
_0x54b872<_0x59773e['length'];
_0x54b872++)if(_0x109897==_0x59773e[_0x54b872])return _0x109897;
if(this['isFontLoaded'](_0x109897))return _0x109897;
_0x109897=_0x42a97d['shift']();

}return null;

}
};

}();
var _SPRITESHEET={
'ingame':{
'frames':[{
'frame':{
'y':0xb0,'x':0x320,'w':0xa0,'h':0xa0
},'rotated':!0x1,'filename':'ingame/game/basket','trimmed':!0x1,'sourceSize':{
'h':0xa0,'w':0xa0
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0xa0,'h':0xa0
}
},{
'frame':{
'y':0x150,'x':0x0,'w':0x500,'h':0x44
},'rotated':!0x1,'filename':'ingame/game/bg-ground','trimmed':!0x1,'sourceSize':{
'h':0x44,'w':0x500
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x500,'h':0x44
}
},{
'frame':{
'y':0x0,'x':0x160,'w':0x7c,'h':0xb0
},'rotated':!0x1,'filename':'ingame/game/gifts/1','trimmed':!0x1,'sourceSize':{
'h':0xb0,'w':0x7c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7c,'h':0xb0
}
},{
'frame':{
'y':0x0,'x':0x258,'w':0x7c,'h':0xb0
},'rotated':!0x1,'filename':'ingame/game/gifts/2','trimmed':!0x1,'sourceSize':{
'h':0xb0,'w':0x7c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7c,'h':0xb0
}
},{
'frame':{
'y':0x0,'x':0x2d4,'w':0x7c,'h':0xb0
},'rotated':!0x1,'filename':'ingame/game/gifts/3','trimmed':!0x1,'sourceSize':{
'h':0xb0,'w':0x7c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7c,'h':0xb0
}
},{
'frame':{
'y':0x0,'x':0x350,'w':0x7c,'h':0xb0
},'rotated':!0x1,'filename':'ingame/game/gifts/4','trimmed':!0x1,'sourceSize':{
'h':0xb0,'w':0x7c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7c,'h':0xb0
}
},{
'frame':{
'y':0x0,'x':0x3cc,'w':0x7c,'h':0xb0
},'rotated':!0x1,'filename':'ingame/game/gifts/5','trimmed':!0x1,'sourceSize':{
'h':0xb0,'w':0x7c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7c,'h':0xb0
}
},{
'frame':{
'y':0x0,'x':0x448,'w':0x7c,'h':0xb0
},'rotated':!0x1,'filename':'ingame/game/gifts/6','trimmed':!0x1,'sourceSize':{
'h':0xb0,'w':0x7c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7c,'h':0xb0
}
},{
'frame':{
'y':0x0,'x':0x4c4,'w':0x7c,'h':0xb0
},'rotated':!0x1,'filename':'ingame/game/gifts/7','trimmed':!0x1,'sourceSize':{
'h':0xb0,'w':0x7c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7c,'h':0xb0
}
},{
'frame':{
'y':0x0,'x':0x540,'w':0x7c,'h':0xb0
},'rotated':!0x1,'filename':'ingame/game/gifts/8','trimmed':!0x1,'sourceSize':{
'h':0xb0,'w':0x7c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7c,'h':0xb0
}
},{
'frame':{
'y':0x0,'x':0x5bc,'w':0x7c,'h':0xb0
},'rotated':!0x1,'filename':'ingame/game/gifts/9','trimmed':!0x1,'sourceSize':{
'h':0xb0,'w':0x7c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7c,'h':0xb0
}
},{
'frame':{
'y':0x0,'x':0x1dc,'w':0x7c,'h':0xb0
},'rotated':!0x1,'filename':'ingame/game/gifts/10','trimmed':!0x1,'sourceSize':{
'h':0xb0,'w':0x7c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7c,'h':0xb0
}
},{
'frame':{
'y':0x0,'x':0x6b6,'w':0x82,'h':0x79
},'rotated':!0x1,'filename':'ingame/game/hand-0','trimmed':!0x1,'sourceSize':{
'h':0x79,'w':0x82
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x82,'h':0x79
}
},{
'frame':{
'y':0xb0,'x':0x0,'w':0x82,'h':0x79
},'rotated':!0x1,'filename':'ingame/game/hand-1','trimmed':!0x1,'sourceSize':{
'h':0x79,'w':0x82
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x82,'h':0x79
}
},{
'frame':{
'y':0x0,'x':0xb6,'w':0x46,'h':0x44
},'rotated':!0x1,'filename':'ingame/game/star','trimmed':!0x1,'sourceSize':{
'h':0x44,'w':0x46
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x46,'h':0x44
}
},{
'frame':{
'y':0x0,'x':0x3a,'w':0x3c,'h':0x45
},'rotated':!0x1,'filename':'ingame/game/timer','trimmed':!0x1,'sourceSize':{
'h':0x45,'w':0x3c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3c,'h':0x45
}
},{
'frame':{
'y':0x194,'x':0x0,'w':0x780,'h':0x78
},'rotated':!0x1,'filename':'ingame/game/top-bar','trimmed':!0x1,'sourceSize':{
'h':0x78,'w':0x780
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x780,'h':0x78
}
},{
'frame':{
'y':0xb0,'x':0x3c0,'w':0x17a,'h':0x48
},'rotated':!0x1,'filename':'ingame/ui/base-btn','trimmed':!0x1,'sourceSize':{
'h':0x48,'w':0x17a
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x17a,'h':0x48
}
},{
'frame':{
'y':0xb0,'x':0x53a,'w':0x182,'h':0x4e
},'rotated':!0x1,'filename':'ingame/ui/base-btn2','trimmed':!0x1,'sourceSize':{
'h':0x4e,'w':0x182
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x182,'h':0x4e
}
},{
'frame':{
'y':0x0,'x':0x638,'w':0x7e,'h':0x7e
},'rotated':!0x1,'filename':'ingame/ui/btn-back','trimmed':!0x1,'sourceSize':{
'h':0x7e,'w':0x7e
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7e,'h':0x7e
}
},{
'frame':{
'y':0xb0,'x':0x82,'w':0x82,'h':0x82
},'rotated':!0x1,'filename':'ingame/ui/btn-home','trimmed':!0x1,'sourceSize':{
'h':0x82,'w':0x82
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x82,'h':0x82
}
},{
'frame':{
'y':0xb0,'x':0x186,'w':0x86,'h':0x86
},'rotated':!0x1,'filename':'ingame/ui/btn-moregames','trimmed':!0x1,'sourceSize':{
'h':0x86,'w':0x86
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x86,'h':0x86
}
},{
'frame':{
'y':0x0,'x':0xfc,'w':0x64,'h':0x64
},'rotated':!0x1,'filename':'ingame/ui/btn-paused','trimmed':!0x1,'sourceSize':{
'h':0x64,'w':0x64
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x64,'h':0x64
}
},{
'frame':{
'y':0xb0,'x':0x20c,'w':0x8a,'h':0x8a
},'rotated':!0x1,'filename':'ingame/ui/btn-play','trimmed':!0x1,'sourceSize':{
'h':0x8a,'w':0x8a
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x8a,'h':0x8a
}
},{
'frame':{
'y':0xb0,'x':0x296,'w':0x8a,'h':0x8a
},'rotated':!0x1,'filename':'ingame/ui/btn-resume','trimmed':!0x1,'sourceSize':{
'h':0x8a,'w':0x8a
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x8a,'h':0x8a
}
},{
'frame':{
'y':0x0,'x':0x0,'w':0x3a,'h':0x3a
},'rotated':!0x1,'filename':'ingame/ui/music-icon','trimmed':!0x1,'sourceSize':{
'h':0x3a,'w':0x3a
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3a,'h':0x3a
}
},{
'frame':{
'y':0xb0,'x':0x104,'w':0x82,'h':0x82
},'rotated':!0x1,'filename':'ingame/ui/settings','trimmed':!0x1,'sourceSize':{
'h':0x82,'w':0x82
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x82,'h':0x82
}
},{
'frame':{
'y':0x0,'x':0x76,'w':0x40,'h':0x3e
},'rotated':!0x1,'filename':'ingame/ui/sound-icon','trimmed':!0x1,'sourceSize':{
'h':0x3e,'w':0x40
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x40,'h':0x3e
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
var _0x59d3f7=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x2f1647=_0x59d3f7['MobileAdInGamePreroll'],_0x3336a3=_0x2f1647+_0x59d3f7['MobileAdInGamePreroll2'],_0x59d3f7=_0x3336a3+_0x59d3f7['MobileAdInGamePreroll3'],_0x35b8d5=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x35b8d5);
_0x35b8d5<=_0x2f1647?this['selectedOverlayName']='MobileAdInGamePreroll':_0x35b8d5<=_0x3336a3?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x35b8d5<=_0x59d3f7&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x10fa90){
var _0x7b6321=_0x10fa90,_0x26e69c=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x7b6321+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x7b6321--;
0x0>_0x7b6321&&(clearInterval(_0x26e69c),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x531f2a=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x14de39=_0x531f2a['MobileAdInGameHeader'],_0x4eda15=_0x14de39+_0x531f2a['MobileAdInGameHeader2'],_0x531f2a=_0x4eda15+_0x531f2a['MobileAdInGameHeader3'],_0x14750b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x14750b);
_0x14750b<=_0x14de39?this['selectedOverlayName']='MobileAdInGameHeader':_0x14750b<=_0x4eda15?this['selectedOverlayName']='MobileAdInGameHeader2':_0x14750b<=_0x531f2a&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4e01e4){
var _0x4a18f2=setInterval(function(){
_0x4e01e4--;
0x0>_0x4e01e4&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x4a18f2));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x2e0369=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x27007f=_0x2e0369['MobileAdInGameFooter'],_0x4ce75a=_0x27007f+_0x2e0369['MobileAdInGameFooter2'],_0x2e0369=_0x4ce75a+_0x2e0369['MobileAdInGameFooter3'],_0x3f8f1d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3f8f1d);
_0x3f8f1d<=_0x27007f?this['selectedOverlayName']='MobileAdInGameFooter':_0x3f8f1d<=_0x4ce75a?this['selectedOverlayName']='MobileAdInGameFooter2':_0x3f8f1d<=_0x2e0369&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x1b6498){
var _0x2c0f62=setInterval(function(){
_0x1b6498--;
0x0>_0x1b6498&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x2c0f62));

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
var _0xdf9f39=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x1421dd=_0xdf9f39['MobileAdInGameEnd'],_0x220871=_0x1421dd+_0xdf9f39['MobileAdInGameEnd2'],_0xdf9f39=_0x220871+_0xdf9f39['MobileAdInGameEnd3'],_0x5852a7=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5852a7);
_0x5852a7<=_0x1421dd?this['selectedOverlayName']='MobileAdInGameEnd':_0x5852a7<=_0x220871?this['selectedOverlayName']='MobileAdInGameEnd2':_0x5852a7<=_0xdf9f39&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x34ddf7){
var _0xbca224=_0x34ddf7,_0x483e91=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0xbca224+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0xbca224--;
0x0>_0xbca224&&(clearInterval(_0x483e91),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x47efc6,_0x5bd418){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x47efc6['document']?_0x5bd418(_0x47efc6,!0x0):function(_0x812472){
if(!_0x812472['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x5bd418(_0x812472);

}:_0x5bd418(_0x47efc6);

}('undefined'!=typeof window?window:this,function(_0x3f5d3a,_0x26d87a){
function _0x832e97(_0x2f87ac,_0x3cb2eb){
_0x3cb2eb=_0x3cb2eb||_0x57d639;
var _0x2c7b85=_0x3cb2eb['createElement']('script');
_0x2c7b85['text']=_0x2f87ac;
_0x3cb2eb['head']['appendChild'](_0x2c7b85)['parentNode']['removeChild'](_0x2c7b85);

}function _0x4c1407(_0x3e971b){
var _0x15052=!!_0x3e971b&&'length'in _0x3e971b&&_0x3e971b['length'],_0x40846b=_0x18a05e['type'](_0x3e971b);
return'function'!==_0x40846b&&!_0x18a05e['isWindow'](_0x3e971b)&&('array'===_0x40846b||0x0===_0x15052||'number'==typeof _0x15052&&0x0<_0x15052&&_0x15052-0x1 in _0x3e971b);

}function _0x23b427(_0x5a07c1,_0x107270){
return _0x5a07c1['nodeName']&&_0x5a07c1['nodeName']['toLowerCase']()===_0x107270['toLowerCase']();

}function _0xf8359a(_0x467526,_0x376955,_0xdbc875){
return _0x18a05e['isFunction'](_0x376955)?_0x18a05e['grep'](_0x467526,function(_0x4a37d1,_0x8132e0){
return!!_0x376955['call'](_0x4a37d1,_0x8132e0,_0x4a37d1)!==_0xdbc875;

}):_0x376955['nodeType']?_0x18a05e['grep'](_0x467526,function(_0x476c69){
return _0x476c69===_0x376955!==_0xdbc875;

}):'string'!=typeof _0x376955?_0x18a05e['grep'](_0x467526,function(_0x3c5ad8){
return-0x1<_0xa6a27e['call'](_0x376955,_0x3c5ad8)!==_0xdbc875;

}):_0x5e6a96['test'](_0x376955)?_0x18a05e['filter'](_0x376955,_0x467526,_0xdbc875):(_0x376955=_0x18a05e['filter'](_0x376955,_0x467526),_0x18a05e['grep'](_0x467526,function(_0x4bd492){
return-0x1<_0xa6a27e['call'](_0x376955,_0x4bd492)!==_0xdbc875&&0x1===_0x4bd492['nodeType'];

}));

}function _0x6c812b(_0x4ce3fa,_0x4ede51){
for(;
(_0x4ce3fa=_0x4ce3fa[_0x4ede51])&&0x1!==_0x4ce3fa['nodeType'];
);
return _0x4ce3fa;

}function _0x11ee89(_0x3baa48){
return _0x3baa48;

}function _0x3b79f4(_0x331df1){
throw _0x331df1;

}function _0x2b8917(_0x35b373,_0x3a7b4a,_0x31e0e0,_0x2c26a3){
var _0x40014f;
try{
_0x35b373&&_0x18a05e['isFunction'](_0x40014f=_0x35b373['promise'])?_0x40014f['call'](_0x35b373)['done'](_0x3a7b4a)['fail'](_0x31e0e0):_0x35b373&&_0x18a05e['isFunction'](_0x40014f=_0x35b373['then'])?_0x40014f['call'](_0x35b373,_0x3a7b4a,_0x31e0e0):_0x3a7b4a['apply'](void 0x0,[_0x35b373]['slice'](_0x2c26a3));

}catch(_0x48978d){
_0x31e0e0['apply'](void 0x0,[_0x48978d]);

}
}function _0x4459c6(){
_0x57d639['removeEventListener']('DOMContentLoaded',_0x4459c6);
_0x3f5d3a['removeEventListener']('load',_0x4459c6);
_0x18a05e['ready']();

}function _0xbf759f(){
this['expando']=_0x18a05e['expando']+_0xbf759f['uid']++;

}function _0x3190f7(_0x412567,_0x2f7887,_0x44ea73){
var _0x5a921c;
if(void 0x0===_0x44ea73&&0x1===_0x412567['nodeType'])if(_0x5a921c='data-'+_0x2f7887['replace'](_0x4c541e,'-$&')['toLowerCase'](),_0x44ea73=_0x412567['getAttribute'](_0x5a921c),'string'==typeof _0x44ea73){
try{
_0x44ea73='true'===_0x44ea73||'false'!==_0x44ea73&&('null'===_0x44ea73?null:_0x44ea73===+_0x44ea73+''?+_0x44ea73:_0x44939d['test'](_0x44ea73)?JSON['parse'](_0x44ea73):_0x44ea73);

}catch(_0x517162){

}_0x2b9717['set'](_0x412567,_0x2f7887,_0x44ea73);

}else _0x44ea73=void 0x0;
return _0x44ea73;

}function _0x32cf1c(_0x2bd0a7,_0x36b839,_0x5cbe1f,_0x4107a6){
var _0x1cfcf1,_0x1d8a89=0x1,_0x136cf3=0x14,_0x356918=_0x4107a6?function(){
return _0x4107a6['cur']();

}:function(){
return _0x18a05e['css'](_0x2bd0a7,_0x36b839,'');

},_0x5a37e0=_0x356918(),_0x2fb30a=_0x5cbe1f&&_0x5cbe1f[0x3]||(_0x18a05e['cssNumber'][_0x36b839]?'':'px'),_0x55aca2=(_0x18a05e['cssNumber'][_0x36b839]||'px'!==_0x2fb30a&&+_0x5a37e0)&&_0x2a22fa['exec'](_0x18a05e['css'](_0x2bd0a7,_0x36b839));
if(_0x55aca2&&_0x55aca2[0x3]!==_0x2fb30a){
_0x2fb30a=_0x2fb30a||_0x55aca2[0x3];
_0x5cbe1f=_0x5cbe1f||[];
_0x55aca2=+_0x5a37e0||0x1;
do _0x1d8a89=_0x1d8a89||'.5',_0x55aca2/=_0x1d8a89,_0x18a05e['style'](_0x2bd0a7,_0x36b839,_0x55aca2+_0x2fb30a);
while(_0x1d8a89!==(_0x1d8a89=_0x356918()/_0x5a37e0)&&0x1!==_0x1d8a89&&--_0x136cf3);

}return _0x5cbe1f&&(_0x55aca2=+_0x55aca2||+_0x5a37e0||0x0,_0x1cfcf1=_0x5cbe1f[0x1]?_0x55aca2+(_0x5cbe1f[0x1]+0x1)*_0x5cbe1f[0x2]:+_0x5cbe1f[0x2],_0x4107a6&&(_0x4107a6['unit']=_0x2fb30a,_0x4107a6['start']=_0x55aca2,_0x4107a6['end']=_0x1cfcf1)),_0x1cfcf1;

}function _0x240f9b(_0x23b9cc,_0x19f1bc){
for(var _0xd528dd,_0x2b7d67,_0x18e570=[],_0x716df5=0x0,_0x5c39cf=_0x23b9cc['length'];
_0x716df5<_0x5c39cf;
_0x716df5++)if(_0x2b7d67=_0x23b9cc[_0x716df5],_0x2b7d67['style'])if(_0xd528dd=_0x2b7d67['style']['display'],_0x19f1bc){
if('none'===_0xd528dd&&(_0x18e570[_0x716df5]=_0x271873['get'](_0x2b7d67,'display')||null,_0x18e570[_0x716df5]||(_0x2b7d67['style']['display']='')),''===_0x2b7d67['style']['display']&&_0x451856(_0x2b7d67)){
_0xd528dd=_0x18e570;
var _0x301756=_0x716df5,_0x4ba248,_0x555abf=void 0x0;
_0x4ba248=_0x2b7d67['ownerDocument'];
var _0x45986a=_0x2b7d67['nodeName'];
_0x4ba248=(_0x2b7d67=_0x5f473d[_0x45986a])?_0x2b7d67:(_0x555abf=_0x4ba248['body']['appendChild'](_0x4ba248['createElement'](_0x45986a)),_0x2b7d67=_0x18a05e['css'](_0x555abf,'display'),_0x555abf['parentNode']['removeChild'](_0x555abf),'none'===_0x2b7d67&&(_0x2b7d67='block'),_0x5f473d[_0x45986a]=_0x2b7d67,_0x2b7d67);
_0xd528dd[_0x301756]=_0x4ba248;

}
}else'none'!==_0xd528dd&&(_0x18e570[_0x716df5]='none',_0x271873['set'](_0x2b7d67,'display',_0xd528dd));
for(_0x716df5=0x0;
_0x716df5<_0x5c39cf;
_0x716df5++)null!=_0x18e570[_0x716df5]&&(_0x23b9cc[_0x716df5]['style']['display']=_0x18e570[_0x716df5]);
return _0x23b9cc;

}function _0x164f2d(_0x3905c0,_0x3e4eb7){
var _0x26a03e;
return _0x26a03e='undefined'!=typeof _0x3905c0['getElementsByTagName']?_0x3905c0['getElementsByTagName'](_0x3e4eb7||'*'):'undefined'!=typeof _0x3905c0['querySelectorAll']?_0x3905c0['querySelectorAll'](_0x3e4eb7||'*'):[],void 0x0===_0x3e4eb7||_0x3e4eb7&&_0x23b427(_0x3905c0,_0x3e4eb7)?_0x18a05e['merge']([_0x3905c0],_0x26a03e):_0x26a03e;

}function _0x19292d(_0x4d3e67,_0x17d6b1){
for(var _0x4cd915=0x0,_0x1a37cc=_0x4d3e67['length'];
_0x4cd915<_0x1a37cc;
_0x4cd915++)_0x271873['set'](_0x4d3e67[_0x4cd915],'globalEval',!_0x17d6b1||_0x271873['get'](_0x17d6b1[_0x4cd915],'globalEval'));

}function _0x10deb1(_0x1c27f5,_0x5ca6f2,_0x23efed,_0x248008,_0x2f9004){
for(var _0x3e56e7,_0x288e69,_0x2638aa,_0x3a64f0,_0x4f502d=_0x5ca6f2['createDocumentFragment'](),_0x1e2c01=[],_0x4f5ae2=0x0,_0x4fe113=_0x1c27f5['length'];
_0x4f5ae2<_0x4fe113;
_0x4f5ae2++)if(_0x3e56e7=_0x1c27f5[_0x4f5ae2],_0x3e56e7||0x0===_0x3e56e7)if('object'===_0x18a05e['type'](_0x3e56e7))_0x18a05e['merge'](_0x1e2c01,_0x3e56e7['nodeType']?[_0x3e56e7]:_0x3e56e7);
else if(_0x1d0e78['test'](_0x3e56e7)){
_0x288e69=_0x288e69||_0x4f502d['appendChild'](_0x5ca6f2['createElement']('div'));
_0x2638aa=(_0x11ba24['exec'](_0x3e56e7)||['',''])[0x1]['toLowerCase']();
_0x2638aa=_0x58c729[_0x2638aa]||_0x58c729['_default'];
_0x288e69['innerHTML']=_0x2638aa[0x1]+_0x18a05e['htmlPrefilter'](_0x3e56e7)+_0x2638aa[0x2];
for(_0x2638aa=_0x2638aa[0x0];
_0x2638aa--;
)_0x288e69=_0x288e69['lastChild'];
_0x18a05e['merge'](_0x1e2c01,_0x288e69['childNodes']);
_0x288e69=_0x4f502d['firstChild'];
_0x288e69['textContent']='';

}else _0x1e2c01['push'](_0x5ca6f2['createTextNode'](_0x3e56e7));
_0x4f502d['textContent']='';
for(_0x4f5ae2=0x0;
_0x3e56e7=_0x1e2c01[_0x4f5ae2++];
)if(_0x248008&&-0x1<_0x18a05e['inArray'](_0x3e56e7,_0x248008))_0x2f9004&&_0x2f9004['push'](_0x3e56e7);
else if(_0x3a64f0=_0x18a05e['contains'](_0x3e56e7['ownerDocument'],_0x3e56e7),_0x288e69=_0x164f2d(_0x4f502d['appendChild'](_0x3e56e7),'script'),_0x3a64f0&&_0x19292d(_0x288e69),_0x23efed)for(_0x2638aa=0x0;
_0x3e56e7=_0x288e69[_0x2638aa++];
)_0x12e4c7['test'](_0x3e56e7['type']||'')&&_0x23efed['push'](_0x3e56e7);
return _0x4f502d;

}function _0x2b72b8(){
return!0x0;

}function _0x52b2d0(){
return!0x1;

}function _0x1046a0(){
try{
return _0x57d639['activeElement'];

}catch(_0x259537){

}
}function _0x2997a0(_0x2b6c98,_0x5b8647,_0x5539f9,_0x232232,_0x253230,_0x1c1116){
var _0x520ee6,_0x2fbeea;
if('object'==typeof _0x5b8647){
'string'!=typeof _0x5539f9&&(_0x232232=_0x232232||_0x5539f9,_0x5539f9=void 0x0);
for(_0x2fbeea in _0x5b8647)_0x2997a0(_0x2b6c98,_0x2fbeea,_0x5539f9,_0x232232,_0x5b8647[_0x2fbeea],_0x1c1116);
return _0x2b6c98;

}if(null==_0x232232&&null==_0x253230?(_0x253230=_0x5539f9,_0x232232=_0x5539f9=void 0x0):null==_0x253230&&('string'==typeof _0x5539f9?(_0x253230=_0x232232,_0x232232=void 0x0):(_0x253230=_0x232232,_0x232232=_0x5539f9,_0x5539f9=void 0x0)),!0x1===_0x253230)_0x253230=_0x52b2d0;
else if(!_0x253230)return _0x2b6c98;
return 0x1===_0x1c1116&&(_0x520ee6=_0x253230,_0x253230=function(_0x1446a3){
return _0x18a05e()['off'](_0x1446a3),_0x520ee6['apply'](this,arguments);

},_0x253230['guid']=_0x520ee6['guid']||(_0x520ee6['guid']=_0x18a05e['guid']++)),_0x2b6c98['each'](function(){
_0x18a05e['event']['add'](this,_0x5b8647,_0x253230,_0x232232,_0x5539f9);

});

}function _0x21a771(_0xfe9b96,_0x5c32a1){
return _0x23b427(_0xfe9b96,'table')&&_0x23b427(0xb!==_0x5c32a1['nodeType']?_0x5c32a1:_0x5c32a1['firstChild'],'tr')?_0x18a05e('>tbody',_0xfe9b96)[0x0]||_0xfe9b96:_0xfe9b96;

}function _0x4d241a(_0x553a75){
return _0x553a75['type']=(null!==_0x553a75['getAttribute']('type'))+'/'+_0x553a75['type'],_0x553a75;

}function _0x1b4d5e(_0x12da12){
var _0x532fa6=_0x4024b9['exec'](_0x12da12['type']);
return _0x532fa6?_0x12da12['type']=_0x532fa6[0x1]:_0x12da12['removeAttribute']('type'),_0x12da12;

}function _0x27806f(_0x1b8fc2,_0x2861be){
var _0x24c31e,_0x288a64,_0x328a2c,_0x33a5c2,_0x10ff47,_0xf69bda;
if(0x1===_0x2861be['nodeType']){
if(_0x271873['hasData'](_0x1b8fc2)&&(_0x24c31e=_0x271873['access'](_0x1b8fc2),_0x288a64=_0x271873['set'](_0x2861be,_0x24c31e),_0xf69bda=_0x24c31e['events']))for(_0x328a2c in(delete _0x288a64['handle'],_0x288a64['events']={

},_0xf69bda)){
_0x24c31e=0x0;
for(_0x288a64=_0xf69bda[_0x328a2c]['length'];
_0x24c31e<_0x288a64;
_0x24c31e++)_0x18a05e['event']['add'](_0x2861be,_0x328a2c,_0xf69bda[_0x328a2c][_0x24c31e]);

}_0x2b9717['hasData'](_0x1b8fc2)&&(_0x33a5c2=_0x2b9717['access'](_0x1b8fc2),_0x10ff47=_0x18a05e['extend']({

},_0x33a5c2),_0x2b9717['set'](_0x2861be,_0x10ff47));

}
}function _0x27b38b(_0x3fd159,_0x3a7c9f,_0x203647,_0x202893){
_0x3a7c9f=_0x5566b4['apply']([],_0x3a7c9f);
var _0x17f0c0,_0x54d0b2,_0x2e4c23,_0xe8b83,_0x3540e2=0x0,_0x8d58eb=_0x3fd159['length'],_0x54b918=_0x8d58eb-0x1,_0x31f186=_0x3a7c9f[0x0],_0x326212=_0x18a05e['isFunction'](_0x31f186);
if(_0x326212||0x1<_0x8d58eb&&'string'==typeof _0x31f186&&!_0x77fbf6['checkClone']&&_0x360b85['test'](_0x31f186))return _0x3fd159['each'](function(_0x9c3357){
var _0x3048cd=_0x3fd159['eq'](_0x9c3357);
_0x326212&&(_0x3a7c9f[0x0]=_0x31f186['call'](this,_0x9c3357,_0x3048cd['html']()));
_0x27b38b(_0x3048cd,_0x3a7c9f,_0x203647,_0x202893);

});
if(_0x8d58eb&&(_0x17f0c0=_0x10deb1(_0x3a7c9f,_0x3fd159[0x0]['ownerDocument'],!0x1,_0x3fd159,_0x202893),_0x54d0b2=_0x17f0c0['firstChild'],0x1===_0x17f0c0['childNodes']['length']&&(_0x17f0c0=_0x54d0b2),_0x54d0b2||_0x202893)){
_0x54d0b2=_0x18a05e['map'](_0x164f2d(_0x17f0c0,'script'),_0x4d241a);
for(_0x2e4c23=_0x54d0b2['length'];
_0x3540e2<_0x8d58eb;
_0x3540e2++)_0xe8b83=_0x17f0c0,_0x3540e2!==_0x54b918&&(_0xe8b83=_0x18a05e['clone'](_0xe8b83,!0x0,!0x0),_0x2e4c23&&_0x18a05e['merge'](_0x54d0b2,_0x164f2d(_0xe8b83,'script'))),_0x203647['call'](_0x3fd159[_0x3540e2],_0xe8b83,_0x3540e2);
if(_0x2e4c23){
_0x17f0c0=_0x54d0b2[_0x54d0b2['length']-0x1]['ownerDocument'];
_0x18a05e['map'](_0x54d0b2,_0x1b4d5e);
for(_0x3540e2=0x0;
_0x3540e2<_0x2e4c23;
_0x3540e2++)_0xe8b83=_0x54d0b2[_0x3540e2],_0x12e4c7['test'](_0xe8b83['type']||'')&&!_0x271873['access'](_0xe8b83,'globalEval')&&_0x18a05e['contains'](_0x17f0c0,_0xe8b83)&&(_0xe8b83['src']?_0x18a05e['_evalUrl']&&_0x18a05e['_evalUrl'](_0xe8b83['src']):_0x832e97(_0xe8b83['textContent']['replace'](_0x436f6b,''),_0x17f0c0));

}
}return _0x3fd159;

}function _0x4046e8(_0x1adc8f,_0x6c7392,_0x2cc43d){
for(var _0x35e173=_0x6c7392?_0x18a05e['filter'](_0x6c7392,_0x1adc8f):_0x1adc8f,_0x18bc27=0x0;
null!=(_0x6c7392=_0x35e173[_0x18bc27]);
_0x18bc27++)_0x2cc43d||0x1!==_0x6c7392['nodeType']||_0x18a05e['cleanData'](_0x164f2d(_0x6c7392)),_0x6c7392['parentNode']&&(_0x2cc43d&&_0x18a05e['contains'](_0x6c7392['ownerDocument'],_0x6c7392)&&_0x19292d(_0x164f2d(_0x6c7392,'script')),_0x6c7392['parentNode']['removeChild'](_0x6c7392));
return _0x1adc8f;

}function _0x693ee(_0x4def43,_0x196018,_0x1ce350){
var _0x2a2f31,_0x1162b9,_0x25e105,_0x3f4477,_0x29e0b4=_0x4def43['style'];
return _0x1ce350=_0x1ce350||_0x454e7b(_0x4def43),_0x1ce350&&(_0x3f4477=_0x1ce350['getPropertyValue'](_0x196018)||_0x1ce350[_0x196018],''!==_0x3f4477||_0x18a05e['contains'](_0x4def43['ownerDocument'],_0x4def43)||(_0x3f4477=_0x18a05e['style'](_0x4def43,_0x196018)),!_0x77fbf6['pixelMarginRight']()&&_0x7f1e9b['test'](_0x3f4477)&&_0x3f6ce8['test'](_0x196018)&&(_0x2a2f31=_0x29e0b4['width'],_0x1162b9=_0x29e0b4['minWidth'],_0x25e105=_0x29e0b4['maxWidth'],_0x29e0b4['minWidth']=_0x29e0b4['maxWidth']=_0x29e0b4['width']=_0x3f4477,_0x3f4477=_0x1ce350['width'],_0x29e0b4['width']=_0x2a2f31,_0x29e0b4['minWidth']=_0x1162b9,_0x29e0b4['maxWidth']=_0x25e105)),void 0x0!==_0x3f4477?_0x3f4477+'':_0x3f4477;

}function _0x7f6f4a(_0x1c7925,_0x10e0db){
return{
'get':function(){
return _0x1c7925()?void delete this['get']:(this['get']=_0x10e0db)['apply'](this,arguments);

}
};

}function _0x2a3ee1(_0x49a6cd){
var _0x2e6626=_0x18a05e['cssProps'][_0x49a6cd];
if(!_0x2e6626){
var _0x2e6626=_0x18a05e['cssProps'],_0x225dfb;
_0x4e5d3f:if(_0x225dfb=_0x49a6cd,!(_0x225dfb in _0x40ecd3)){
for(var _0x4d4489=_0x225dfb[0x0]['toUpperCase']()+_0x225dfb['slice'](0x1),_0x3d9da8=_0x17c0a8['length'];
_0x3d9da8--;
)if(_0x225dfb=_0x17c0a8[_0x3d9da8]+_0x4d4489,_0x225dfb in _0x40ecd3)break _0x4e5d3f;
_0x225dfb=void 0x0;

}_0x2e6626=_0x2e6626[_0x49a6cd]=_0x225dfb||_0x49a6cd;

}return _0x2e6626;

}function _0x290366(_0x4cb8a1,_0x39ce14,_0x2ccf72){
return(_0x4cb8a1=_0x2a22fa['exec'](_0x39ce14))?Math['max'](0x0,_0x4cb8a1[0x2]-(_0x2ccf72||0x0))+(_0x4cb8a1[0x3]||'px'):_0x39ce14;

}function _0xb74151(_0x196773,_0x4d6830,_0xa6ca25,_0x50f304,_0x1411fb){
var _0x239819=0x0;
for(_0x4d6830=_0xa6ca25===(_0x50f304?'border':'content')?0x4:'width'===_0x4d6830?0x1:0x0;
0x4>_0x4d6830;
_0x4d6830+=0x2)'margin'===_0xa6ca25&&(_0x239819+=_0x18a05e['css'](_0x196773,_0xa6ca25+_0x3fa95f[_0x4d6830],!0x0,_0x1411fb)),_0x50f304?('content'===_0xa6ca25&&(_0x239819-=_0x18a05e['css'](_0x196773,'padding'+_0x3fa95f[_0x4d6830],!0x0,_0x1411fb)),'margin'!==_0xa6ca25&&(_0x239819-=_0x18a05e['css'](_0x196773,'border'+_0x3fa95f[_0x4d6830]+'Width',!0x0,_0x1411fb))):(_0x239819+=_0x18a05e['css'](_0x196773,'padding'+_0x3fa95f[_0x4d6830],!0x0,_0x1411fb),'padding'!==_0xa6ca25&&(_0x239819+=_0x18a05e['css'](_0x196773,'border'+_0x3fa95f[_0x4d6830]+'Width',!0x0,_0x1411fb)));
return _0x239819;

}function _0x4b138c(_0x4f0300,_0x3750b0,_0x44e5a2){
var _0x2275f9,_0x76488a=_0x454e7b(_0x4f0300),_0xa97b58=_0x693ee(_0x4f0300,_0x3750b0,_0x76488a),_0x29ae3c='border-box'===_0x18a05e['css'](_0x4f0300,'boxSizing',!0x1,_0x76488a);
return _0x7f1e9b['test'](_0xa97b58)?_0xa97b58:(_0x2275f9=_0x29ae3c&&(_0x77fbf6['boxSizingReliable']()||_0xa97b58===_0x4f0300['style'][_0x3750b0]),'auto'===_0xa97b58&&(_0xa97b58=_0x4f0300['offset'+_0x3750b0[0x0]['toUpperCase']()+_0x3750b0['slice'](0x1)]),_0xa97b58=parseFloat(_0xa97b58)||0x0,_0xa97b58+_0xb74151(_0x4f0300,_0x3750b0,_0x44e5a2||(_0x29ae3c?'border':'content'),_0x2275f9,_0x76488a)+'px');

}function _0x21dff1(_0x30efc5,_0x478601,_0x26fe19,_0x168d1b,_0x2d8599){
return new _0x21dff1['prototype']['init'](_0x30efc5,_0x478601,_0x26fe19,_0x168d1b,_0x2d8599);

}function _0x143769(){
_0x1043e8&&(!0x1===_0x57d639['hidden']&&_0x3f5d3a['requestAnimationFrame']?_0x3f5d3a['requestAnimationFrame'](_0x143769):_0x3f5d3a['setTimeout'](_0x143769,_0x18a05e['fx']['interval']),_0x18a05e['fx']['tick']());

}function _0x3e7b47(){
return _0x3f5d3a['setTimeout'](function(){
_0x13023d=void 0x0;

}),_0x13023d=_0x18a05e['now']();

}function _0x6eb958(_0x1d96e8,_0x3f3351){
var _0x1f8cac,_0x1ebd0c=0x0,_0x204488={
'height':_0x1d96e8
};
for(_0x3f3351=_0x3f3351?0x1:0x0;
0x4>_0x1ebd0c;
_0x1ebd0c+=0x2-_0x3f3351)_0x1f8cac=_0x3fa95f[_0x1ebd0c],_0x204488['margin'+_0x1f8cac]=_0x204488['padding'+_0x1f8cac]=_0x1d96e8;
return _0x3f3351&&(_0x204488['opacity']=_0x204488['width']=_0x1d96e8),_0x204488;

}function _0x82044c(_0x21e207,_0x483967,_0x443b8a){
for(var _0x273869,_0x1e61a2=(_0x2f98d3['tweeners'][_0x483967]||[])['concat'](_0x2f98d3['tweeners']['*']),_0x20a525=0x0,_0x5a7fea=_0x1e61a2['length'];
_0x20a525<_0x5a7fea;
_0x20a525++)if(_0x273869=_0x1e61a2[_0x20a525]['call'](_0x443b8a,_0x483967,_0x21e207))return _0x273869;

}function _0x2f98d3(_0x42cabe,_0x274334,_0x30d70d){
var _0x1ba099,_0x2e5c2f,_0x2b10df=0x0,_0x3e9b89=_0x2f98d3['prefilters']['length'],_0x295d96=_0x18a05e['Deferred']()['always'](function(){
delete _0x1b3470['elem'];

}),_0x1b3470=function(){
if(_0x2e5c2f)return!0x1;
for(var _0x1b47cb=_0x13023d||_0x3e7b47(),_0x1b47cb=Math['max'](0x0,_0x3e8208['startTime']+_0x3e8208['duration']-_0x1b47cb),_0x4fe1b5=0x1-(_0x1b47cb/_0x3e8208['duration']||0x0),_0x1cab89=0x0,_0x57c96d=_0x3e8208['tweens']['length'];
_0x1cab89<_0x57c96d;
_0x1cab89++)_0x3e8208['tweens'][_0x1cab89]['run'](_0x4fe1b5);
return _0x295d96['notifyWith'](_0x42cabe,[_0x3e8208,_0x4fe1b5,_0x1b47cb]),0x1>_0x4fe1b5&&_0x57c96d?_0x1b47cb:(_0x57c96d||_0x295d96['notifyWith'](_0x42cabe,[_0x3e8208,0x1,0x0]),_0x295d96['resolveWith'](_0x42cabe,[_0x3e8208]),!0x1);

},_0x3e8208=_0x295d96['promise']({
'elem':_0x42cabe,'props':_0x18a05e['extend']({

},_0x274334),'opts':_0x18a05e['extend'](!0x0,{
'specialEasing':{

},'easing':_0x18a05e['easing']['_default']
},_0x30d70d),'originalProperties':_0x274334,'originalOptions':_0x30d70d,'startTime':_0x13023d||_0x3e7b47(),'duration':_0x30d70d['duration'],'tweens':[],'createTween':function(_0x317486,_0x4fb272){
var _0x41c830=_0x18a05e['Tween'](_0x42cabe,_0x3e8208['opts'],_0x317486,_0x4fb272,_0x3e8208['opts']['specialEasing'][_0x317486]||_0x3e8208['opts']['easing']);
return _0x3e8208['tweens']['push'](_0x41c830),_0x41c830;

},'stop':function(_0x39ba19){
var _0xcd1de6=0x0,_0x319b4b=_0x39ba19?_0x3e8208['tweens']['length']:0x0;
if(_0x2e5c2f)return this;
for(_0x2e5c2f=!0x0;
_0xcd1de6<_0x319b4b;
_0xcd1de6++)_0x3e8208['tweens'][_0xcd1de6]['run'](0x1);
return _0x39ba19?(_0x295d96['notifyWith'](_0x42cabe,[_0x3e8208,0x1,0x0]),_0x295d96['resolveWith'](_0x42cabe,[_0x3e8208,_0x39ba19])):_0x295d96['rejectWith'](_0x42cabe,[_0x3e8208,_0x39ba19]),this;

}
});
_0x274334=_0x3e8208['props'];
_0x30d70d=_0x3e8208['opts']['specialEasing'];
var _0x4cef43,_0x11b12a,_0xf86f63,_0x248c2f;
for(_0x1ba099 in _0x274334)if(_0x4cef43=_0x18a05e['camelCase'](_0x1ba099),_0x11b12a=_0x30d70d[_0x4cef43],_0xf86f63=_0x274334[_0x1ba099],Array['isArray'](_0xf86f63)&&(_0x11b12a=_0xf86f63[0x1],_0xf86f63=_0x274334[_0x1ba099]=_0xf86f63[0x0]),_0x1ba099!==_0x4cef43&&(_0x274334[_0x4cef43]=_0xf86f63,delete _0x274334[_0x1ba099]),_0x248c2f=_0x18a05e['cssHooks'][_0x4cef43],_0x248c2f&&'expand'in _0x248c2f)for(_0x1ba099 in(_0xf86f63=_0x248c2f['expand'](_0xf86f63),delete _0x274334[_0x4cef43],_0xf86f63))_0x1ba099 in _0x274334||(_0x274334[_0x1ba099]=_0xf86f63[_0x1ba099],_0x30d70d[_0x1ba099]=_0x11b12a);
else _0x30d70d[_0x4cef43]=_0x11b12a;
for(;
_0x2b10df<_0x3e9b89;
_0x2b10df++)if(_0x1ba099=_0x2f98d3['prefilters'][_0x2b10df]['call'](_0x3e8208,_0x42cabe,_0x274334,_0x3e8208['opts']))return _0x18a05e['isFunction'](_0x1ba099['stop'])&&(_0x18a05e['_queueHooks'](_0x3e8208['elem'],_0x3e8208['opts']['queue'])['stop']=_0x18a05e['proxy'](_0x1ba099['stop'],_0x1ba099)),_0x1ba099;
return _0x18a05e['map'](_0x274334,_0x82044c,_0x3e8208),_0x18a05e['isFunction'](_0x3e8208['opts']['start'])&&_0x3e8208['opts']['start']['call'](_0x42cabe,_0x3e8208),_0x3e8208['progress'](_0x3e8208['opts']['progress'])['done'](_0x3e8208['opts']['done'],_0x3e8208['opts']['complete'])['fail'](_0x3e8208['opts']['fail'])['always'](_0x3e8208['opts']['always']),_0x18a05e['fx']['timer'](_0x18a05e['extend'](_0x1b3470,{
'elem':_0x42cabe,'anim':_0x3e8208,'queue':_0x3e8208['opts']['queue']
})),_0x3e8208;

}function _0x21980c(_0x3ee69d){
return(_0x3ee69d['match'](_0x2f68d1)||[])['join']('\x20');

}function _0x10fd2d(_0x40ca5f){
return _0x40ca5f['getAttribute']&&_0x40ca5f['getAttribute']('class')||'';

}function _0x52aea3(_0x309c2a,_0x3bd0bb,_0xfcc2ba,_0x5d9e75){
var _0x1c4458;
if(Array['isArray'](_0x3bd0bb))_0x18a05e['each'](_0x3bd0bb,function(_0x277d23,_0x1cbd59){
_0xfcc2ba||_0x25e209['test'](_0x309c2a)?_0x5d9e75(_0x309c2a,_0x1cbd59):_0x52aea3(_0x309c2a+'['+('object'==typeof _0x1cbd59&&null!=_0x1cbd59?_0x277d23:'')+']',_0x1cbd59,_0xfcc2ba,_0x5d9e75);

});
else if(_0xfcc2ba||'object'!==_0x18a05e['type'](_0x3bd0bb))_0x5d9e75(_0x309c2a,_0x3bd0bb);
else for(_0x1c4458 in _0x3bd0bb)_0x52aea3(_0x309c2a+'['+_0x1c4458+']',_0x3bd0bb[_0x1c4458],_0xfcc2ba,_0x5d9e75);

}function _0x256ed1(_0x56dcee){
return function(_0x266a0c,_0x557425){
'string'!=typeof _0x266a0c&&(_0x557425=_0x266a0c,_0x266a0c='*');
var _0x3cb2bf,_0x3eb394=0x0,_0x2bc298=_0x266a0c['toLowerCase']()['match'](_0x2f68d1)||[];
if(_0x18a05e['isFunction'](_0x557425))for(;
_0x3cb2bf=_0x2bc298[_0x3eb394++];
)'+'===_0x3cb2bf[0x0]?(_0x3cb2bf=_0x3cb2bf['slice'](0x1)||'*',(_0x56dcee[_0x3cb2bf]=_0x56dcee[_0x3cb2bf]||[])['unshift'](_0x557425)):(_0x56dcee[_0x3cb2bf]=_0x56dcee[_0x3cb2bf]||[])['push'](_0x557425);

};

}function _0x19285e(_0x4d2a2b,_0x1430c5,_0x138429,_0x42db6e){
function _0xaa78c2(_0x2f641d){
var _0x3bd2ed;
return _0x2e5852[_0x2f641d]=!0x0,_0x18a05e['each'](_0x4d2a2b[_0x2f641d]||[],function(_0x285a23,_0x336a0d){
var _0x347117=_0x336a0d(_0x1430c5,_0x138429,_0x42db6e);
return'string'!=typeof _0x347117||_0x178c10||_0x2e5852[_0x347117]?_0x178c10?!(_0x3bd2ed=_0x347117):void 0x0:(_0x1430c5['dataTypes']['unshift'](_0x347117),_0xaa78c2(_0x347117),!0x1);

}),_0x3bd2ed;

}var _0x2e5852={

},_0x178c10=_0x4d2a2b===_0x2ce7bd;
return _0xaa78c2(_0x1430c5['dataTypes'][0x0])||!_0x2e5852['*']&&_0xaa78c2('*');

}function _0x3d0a00(_0x21a468,_0x58d29){
var _0x9e791b,_0x3845ce,_0x4f920d=_0x18a05e['ajaxSettings']['flatOptions']||{

};
for(_0x9e791b in _0x58d29)void 0x0!==_0x58d29[_0x9e791b]&&((_0x4f920d[_0x9e791b]?_0x21a468:_0x3845ce||(_0x3845ce={

}))[_0x9e791b]=_0x58d29[_0x9e791b]);
return _0x3845ce&&_0x18a05e['extend'](!0x0,_0x21a468,_0x3845ce),_0x21a468;

}var _0x4b2c30=[],_0x57d639=_0x3f5d3a['document'],_0x39b7de=Object['getPrototypeOf'],_0x176357=_0x4b2c30['slice'],_0x5566b4=_0x4b2c30['concat'],_0x466974=_0x4b2c30['push'],_0xa6a27e=_0x4b2c30['indexOf'],_0x1d87e7={

},_0x316690=_0x1d87e7['toString'],_0x38664a=_0x1d87e7['hasOwnProperty'],_0xb41bd0=_0x38664a['toString'],_0x16a5f4=_0xb41bd0['call'](Object),_0x77fbf6={

},_0x18a05e=function(_0x1a743d,_0x31c6fd){
return new _0x18a05e['fn']['init'](_0x1a743d,_0x31c6fd);

},_0x1b0608=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x303eaf=/^-ms-/,_0x1c8292=/-([a-z])/g,_0x3dc0fb=function(_0x372d60,_0x47a3fe){
return _0x47a3fe['toUpperCase']();

};
_0x18a05e['fn']=_0x18a05e['prototype']={
'jquery':'3.2.1','constructor':_0x18a05e,'length':0x0,'toArray':function(){
return _0x176357['call'](this);

},'get':function(_0x31abd0){
return null==_0x31abd0?_0x176357['call'](this):0x0>_0x31abd0?this[_0x31abd0+this['length']]:this[_0x31abd0];

},'pushStack':function(_0x31790e){
_0x31790e=_0x18a05e['merge'](this['constructor'](),_0x31790e);
return _0x31790e['prevObject']=this,_0x31790e;

},'each':function(_0x4996e3){
return _0x18a05e['each'](this,_0x4996e3);

},'map':function(_0xedfa90){
return this['pushStack'](_0x18a05e['map'](this,function(_0x58e15c,_0xd26b97){
return _0xedfa90['call'](_0x58e15c,_0xd26b97,_0x58e15c);

}));

},'slice':function(){
return this['pushStack'](_0x176357['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x3d0acc){
var _0x295b62=this['length'];
_0x3d0acc=+_0x3d0acc+(0x0>_0x3d0acc?_0x295b62:0x0);
return this['pushStack'](0x0<=_0x3d0acc&&_0x3d0acc<_0x295b62?[this[_0x3d0acc]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x466974,'sort':_0x4b2c30['sort'],'splice':_0x4b2c30['splice']
};
_0x18a05e['extend']=_0x18a05e['fn']['extend']=function(){
var _0x14ef4e,_0x3b801f,_0x15fcf9,_0x411c11,_0x5ecd55,_0x58afb1,_0x15d993=arguments[0x0]||{

},_0x3a7142=0x1,_0x2828ef=arguments['length'],_0xc32d4f=!0x1;
'boolean'==typeof _0x15d993&&(_0xc32d4f=_0x15d993,_0x15d993=arguments[_0x3a7142]||{

},_0x3a7142++);
'object'==typeof _0x15d993||_0x18a05e['isFunction'](_0x15d993)||(_0x15d993={

});
for(_0x3a7142===_0x2828ef&&(_0x15d993=this,_0x3a7142--);
_0x3a7142<_0x2828ef;
_0x3a7142++)if(null!=(_0x14ef4e=arguments[_0x3a7142]))for(_0x3b801f in _0x14ef4e)_0x15fcf9=_0x15d993[_0x3b801f],_0x411c11=_0x14ef4e[_0x3b801f],_0x15d993!==_0x411c11&&(_0xc32d4f&&_0x411c11&&(_0x18a05e['isPlainObject'](_0x411c11)||(_0x5ecd55=Array['isArray'](_0x411c11)))?(_0x5ecd55?(_0x5ecd55=!0x1,_0x58afb1=_0x15fcf9&&Array['isArray'](_0x15fcf9)?_0x15fcf9:[]):_0x58afb1=_0x15fcf9&&_0x18a05e['isPlainObject'](_0x15fcf9)?_0x15fcf9:{

},_0x15d993[_0x3b801f]=_0x18a05e['extend'](_0xc32d4f,_0x58afb1,_0x411c11)):void 0x0!==_0x411c11&&(_0x15d993[_0x3b801f]=_0x411c11));
return _0x15d993;

};
_0x18a05e['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x5777f6){
throw Error(_0x5777f6);

},'noop':function(){

},'isFunction':function(_0x4b0ead){
return'function'===_0x18a05e['type'](_0x4b0ead);

},'isWindow':function(_0x4712ac){
return null!=_0x4712ac&&_0x4712ac===_0x4712ac['window'];

},'isNumeric':function(_0x131e71){
var _0xb6b7ce=_0x18a05e['type'](_0x131e71);
return('number'===_0xb6b7ce||'string'===_0xb6b7ce)&&!isNaN(_0x131e71-parseFloat(_0x131e71));

},'isPlainObject':function(_0x3f1bee){
var _0x256390,_0x56044b;
return!(!_0x3f1bee||'[object\x20Object]'!==_0x316690['call'](_0x3f1bee))&&(!(_0x256390=_0x39b7de(_0x3f1bee))||(_0x56044b=_0x38664a['call'](_0x256390,'constructor')&&_0x256390['constructor'],'function'==typeof _0x56044b&&_0xb41bd0['call'](_0x56044b)===_0x16a5f4));

},'isEmptyObject':function(_0x441a9a){
for(var _0x9e5b4 in _0x441a9a)return!0x1;
return!0x0;

},'type':function(_0x570477){
return null==_0x570477?_0x570477+'':'object'==typeof _0x570477||'function'==typeof _0x570477?_0x1d87e7[_0x316690['call'](_0x570477)]||'object':typeof _0x570477;

},'globalEval':function(_0x482817){
_0x832e97(_0x482817);

},'camelCase':function(_0x58319e){
return _0x58319e['replace'](_0x303eaf,'ms-')['replace'](_0x1c8292,_0x3dc0fb);

},'each':function(_0x41613d,_0x31e97d){
var _0x16767c,_0x1f4adf=0x0;
if(_0x4c1407(_0x41613d))for(_0x16767c=_0x41613d['length'];
_0x1f4adf<_0x16767c&&!0x1!==_0x31e97d['call'](_0x41613d[_0x1f4adf],_0x1f4adf,_0x41613d[_0x1f4adf]);
_0x1f4adf++);
else for(_0x1f4adf in _0x41613d)if(!0x1===_0x31e97d['call'](_0x41613d[_0x1f4adf],_0x1f4adf,_0x41613d[_0x1f4adf]))break;
return _0x41613d;

},'trim':function(_0x3806c6){
return null==_0x3806c6?'':(_0x3806c6+'')['replace'](_0x1b0608,'');

},'makeArray':function(_0x5864ba,_0x33b713){
var _0x40bb40=_0x33b713||[];
return null!=_0x5864ba&&(_0x4c1407(Object(_0x5864ba))?_0x18a05e['merge'](_0x40bb40,'string'==typeof _0x5864ba?[_0x5864ba]:_0x5864ba):_0x466974['call'](_0x40bb40,_0x5864ba)),_0x40bb40;

},'inArray':function(_0x3f82b6,_0x4aad5e,_0x440a6f){
return null==_0x4aad5e?-0x1:_0xa6a27e['call'](_0x4aad5e,_0x3f82b6,_0x440a6f);

},'merge':function(_0x7ad537,_0x423448){
for(var _0x3acdcd=+_0x423448['length'],_0xb11a37=0x0,_0x208861=_0x7ad537['length'];
_0xb11a37<_0x3acdcd;
_0xb11a37++)_0x7ad537[_0x208861++]=_0x423448[_0xb11a37];
return _0x7ad537['length']=_0x208861,_0x7ad537;

},'grep':function(_0x43cd60,_0x4b0ca3,_0x1826e5){
for(var _0x5da474=[],_0x8521cc=0x0,_0x3c90eb=_0x43cd60['length'],_0x28d9a2=!_0x1826e5;
_0x8521cc<_0x3c90eb;
_0x8521cc++)_0x1826e5=!_0x4b0ca3(_0x43cd60[_0x8521cc],_0x8521cc),_0x1826e5!==_0x28d9a2&&_0x5da474['push'](_0x43cd60[_0x8521cc]);
return _0x5da474;

},'map':function(_0x4717a6,_0x211985,_0x244297){
var _0x31bd5b,_0x57c3b6,_0x2bc3ff=0x0,_0x346493=[];
if(_0x4c1407(_0x4717a6))for(_0x31bd5b=_0x4717a6['length'];
_0x2bc3ff<_0x31bd5b;
_0x2bc3ff++)_0x57c3b6=_0x211985(_0x4717a6[_0x2bc3ff],_0x2bc3ff,_0x244297),null!=_0x57c3b6&&_0x346493['push'](_0x57c3b6);
else for(_0x2bc3ff in _0x4717a6)_0x57c3b6=_0x211985(_0x4717a6[_0x2bc3ff],_0x2bc3ff,_0x244297),null!=_0x57c3b6&&_0x346493['push'](_0x57c3b6);
return _0x5566b4['apply']([],_0x346493);

},'guid':0x1,'proxy':function(_0x388242,_0x1e2e52){
var _0x2998c6,_0x1b2ce9,_0x37f809;
if('string'==typeof _0x1e2e52&&(_0x2998c6=_0x388242[_0x1e2e52],_0x1e2e52=_0x388242,_0x388242=_0x2998c6),_0x18a05e['isFunction'](_0x388242))return _0x1b2ce9=_0x176357['call'](arguments,0x2),_0x37f809=function(){
return _0x388242['apply'](_0x1e2e52||this,_0x1b2ce9['concat'](_0x176357['call'](arguments)));

},_0x37f809['guid']=_0x388242['guid']=_0x388242['guid']||_0x18a05e['guid']++,_0x37f809;

},'now':Date['now'],'support':_0x77fbf6
});
'function'==typeof Symbol&&(_0x18a05e['fn'][Symbol['iterator']]=_0x4b2c30[Symbol['iterator']]);
_0x18a05e['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x75e09,_0x194399){
_0x1d87e7['[object\x20'+_0x194399+']']=_0x194399['toLowerCase']();

});
var _0x10541e,_0x55f7ff=_0x3f5d3a,_0x38e177=function(_0x3c96e9,_0x4a8833,_0x2a9ce8,_0x1831e9){
var _0x26f0b5,_0x3a540b,_0x517762,_0x3b5a78,_0x37c13e,_0x16dab1=_0x4a8833&&_0x4a8833['ownerDocument'],_0x1f4382=_0x4a8833?_0x4a8833['nodeType']:0x9;
if(_0x2a9ce8=_0x2a9ce8||[],'string'!=typeof _0x3c96e9||!_0x3c96e9||0x1!==_0x1f4382&&0x9!==_0x1f4382&&0xb!==_0x1f4382)return _0x2a9ce8;
if(!_0x1831e9&&((_0x4a8833?_0x4a8833['ownerDocument']||_0x4a8833:_0xee678b)!==_0x3c3340&&_0x1b48d5(_0x4a8833),_0x4a8833=_0x4a8833||_0x3c3340,_0x5d2b00)){
if(0xb!==_0x1f4382&&(_0x3b5a78=_0x458927['exec'](_0x3c96e9)))if(_0x26f0b5=_0x3b5a78[0x1])if(0x9===_0x1f4382){
if(!(_0x3a540b=_0x4a8833['getElementById'](_0x26f0b5)))return _0x2a9ce8;
if(_0x3a540b['id']===_0x26f0b5)return _0x2a9ce8['push'](_0x3a540b),_0x2a9ce8;

}else{
if(_0x16dab1&&(_0x3a540b=_0x16dab1['getElementById'](_0x26f0b5))&&_0x1bbc6b(_0x4a8833,_0x3a540b)&&_0x3a540b['id']===_0x26f0b5)return _0x2a9ce8['push'](_0x3a540b),_0x2a9ce8;

}else{
if(_0x3b5a78[0x2])return _0x586740['apply'](_0x2a9ce8,_0x4a8833['getElementsByTagName'](_0x3c96e9)),_0x2a9ce8;
if((_0x26f0b5=_0x3b5a78[0x3])&&_0x4d413c['getElementsByClassName']&&_0x4a8833['getElementsByClassName'])return _0x586740['apply'](_0x2a9ce8,_0x4a8833['getElementsByClassName'](_0x26f0b5)),_0x2a9ce8;

}if(_0x4d413c['qsa']&&!_0x589648[_0x3c96e9+'\x20']&&(!_0x2526d4||!_0x2526d4['test'](_0x3c96e9))){
if(0x1!==_0x1f4382)_0x16dab1=_0x4a8833,_0x37c13e=_0x3c96e9;
else if('object'!==_0x4a8833['nodeName']['toLowerCase']()){
(_0x517762=_0x4a8833['getAttribute']('id'))?_0x517762=_0x517762['replace'](_0x35d8f1,_0x183d31):_0x4a8833['setAttribute']('id',_0x517762=_0x455f97);
_0x3a540b=_0x244a73(_0x3c96e9);
for(_0x26f0b5=_0x3a540b['length'];
_0x26f0b5--;
)_0x3a540b[_0x26f0b5]='#'+_0x517762+'\x20'+_0x1dd7e4(_0x3a540b[_0x26f0b5]);
_0x37c13e=_0x3a540b['join'](',');
_0x16dab1=_0x1f62df['test'](_0x3c96e9)&&_0x5cb9a4(_0x4a8833['parentNode'])||_0x4a8833;

}if(_0x37c13e)try{
return _0x586740['apply'](_0x2a9ce8,_0x16dab1['querySelectorAll'](_0x37c13e)),_0x2a9ce8;

}catch(_0x263c58){

}finally{
_0x517762===_0x455f97&&_0x4a8833['removeAttribute']('id');

}
}
}return _0x43bea4(_0x3c96e9['replace'](_0x5d2b5a,'$1'),_0x4a8833,_0x2a9ce8,_0x1831e9);

},_0xa34356=function(){
function _0x145031(_0x5f5000,_0x36935d){
return _0x4c6036['push'](_0x5f5000+'\x20')>_0x2d5eb5['cacheLength']&&delete _0x145031[_0x4c6036['shift']()],_0x145031[_0x5f5000+'\x20']=_0x36935d;

}var _0x4c6036=[];
return _0x145031;

},_0xe87f07=function(_0x32e92e){
return _0x32e92e[_0x455f97]=!0x0,_0x32e92e;

},_0x2e9ff9=function(_0x572664){
var _0x341657=_0x3c3340['createElement']('fieldset');
try{
return!!_0x572664(_0x341657);

}catch(_0x458629){
return!0x1;

}finally{
_0x341657['parentNode']&&_0x341657['parentNode']['removeChild'](_0x341657);

}
},_0x217ccf=function(_0x140a59,_0x302b93){
for(var _0x196222=_0x140a59['split']('|'),_0x4af49f=_0x196222['length'];
_0x4af49f--;
)_0x2d5eb5['attrHandle'][_0x196222[_0x4af49f]]=_0x302b93;

},_0x2d5598=function(_0x59796c,_0x41d808){
var _0x4df5b8=_0x41d808&&_0x59796c,_0x28f413=_0x4df5b8&&0x1===_0x59796c['nodeType']&&0x1===_0x41d808['nodeType']&&_0x59796c['sourceIndex']-_0x41d808['sourceIndex'];
if(_0x28f413)return _0x28f413;
if(_0x4df5b8)for(;
_0x4df5b8=_0x4df5b8['nextSibling'];
)if(_0x4df5b8===_0x41d808)return-0x1;
return _0x59796c?0x1:-0x1;

},_0x254cbf=function(_0x33ef28){
return function(_0x5b6a98){
return'input'===_0x5b6a98['nodeName']['toLowerCase']()&&_0x5b6a98['type']===_0x33ef28;

};

},_0x53f0de=function(_0x2ab333){
return function(_0x305a50){
var _0x484042=_0x305a50['nodeName']['toLowerCase']();
return('input'===_0x484042||'button'===_0x484042)&&_0x305a50['type']===_0x2ab333;

};

},_0x2725ff=function(_0x5cba5c){
return function(_0x25aca4){
return'form'in _0x25aca4?_0x25aca4['parentNode']&&!0x1===_0x25aca4['disabled']?'label'in _0x25aca4?'label'in _0x25aca4['parentNode']?_0x25aca4['parentNode']['disabled']===_0x5cba5c:_0x25aca4['disabled']===_0x5cba5c:_0x25aca4['isDisabled']===_0x5cba5c||_0x25aca4['isDisabled']!==!_0x5cba5c&&_0x4ef967(_0x25aca4)===_0x5cba5c:_0x25aca4['disabled']===_0x5cba5c:'label'in _0x25aca4&&_0x25aca4['disabled']===_0x5cba5c;

};

},_0x28dd3c=function(_0x401456){
return _0xe87f07(function(_0x1b6c75){
return _0x1b6c75=+_0x1b6c75,_0xe87f07(function(_0x472aae,_0x78f6fd){
for(var _0x1e0564,_0xb13145=_0x401456([],_0x472aae['length'],_0x1b6c75),_0x5b3482=_0xb13145['length'];
_0x5b3482--;
)_0x472aae[_0x1e0564=_0xb13145[_0x5b3482]]&&(_0x472aae[_0x1e0564]=!(_0x78f6fd[_0x1e0564]=_0x472aae[_0x1e0564]));

});

});

},_0x5cb9a4=function(_0x11c60e){
return _0x11c60e&&'undefined'!=typeof _0x11c60e['getElementsByTagName']&&_0x11c60e;

},_0x3fb094=function(){

},_0x1dd7e4=function(_0x11796a){
for(var _0x361e5d=0x0,_0x38889d=_0x11796a['length'],_0x83af40='';
_0x361e5d<_0x38889d;
_0x361e5d++)_0x83af40+=_0x11796a[_0x361e5d]['value'];
return _0x83af40;

},_0x391f78=function(_0x38b129,_0x56d33f,_0x52909e){
var _0x37cda6=_0x56d33f['dir'],_0x5745f5=_0x56d33f['next'],_0x1e7edd=_0x5745f5||_0x37cda6,_0x431f86=_0x52909e&&'parentNode'===_0x1e7edd,_0x2b1eea=_0x1ac895++;
return _0x56d33f['first']?function(_0xf70a95,_0x1de44c,_0x356f00){
for(;
_0xf70a95=_0xf70a95[_0x37cda6];
)if(0x1===_0xf70a95['nodeType']||_0x431f86)return _0x38b129(_0xf70a95,_0x1de44c,_0x356f00);
return!0x1;

}:function(_0x2a2171,_0x55ff5e,_0xf02c20){
var _0x320edc,_0x347983,_0x13b28f,_0x1b5707=[_0x30977a,_0x2b1eea];
if(_0xf02c20)for(;
_0x2a2171=_0x2a2171[_0x37cda6];
){
if((0x1===_0x2a2171['nodeType']||_0x431f86)&&_0x38b129(_0x2a2171,_0x55ff5e,_0xf02c20))return!0x0;

}else for(;
_0x2a2171=_0x2a2171[_0x37cda6];
)if(0x1===_0x2a2171['nodeType']||_0x431f86)if(_0x13b28f=_0x2a2171[_0x455f97]||(_0x2a2171[_0x455f97]={

}),_0x347983=_0x13b28f[_0x2a2171['uniqueID']]||(_0x13b28f[_0x2a2171['uniqueID']]={

}),_0x5745f5&&_0x5745f5===_0x2a2171['nodeName']['toLowerCase']())_0x2a2171=_0x2a2171[_0x37cda6]||_0x2a2171;
else{
if((_0x320edc=_0x347983[_0x1e7edd])&&_0x320edc[0x0]===_0x30977a&&_0x320edc[0x1]===_0x2b1eea)return _0x1b5707[0x2]=_0x320edc[0x2];
if(_0x347983[_0x1e7edd]=_0x1b5707,_0x1b5707[0x2]=_0x38b129(_0x2a2171,_0x55ff5e,_0xf02c20))return!0x0;

}return!0x1;

};

},_0x29dac9=function(_0x2f9914){
return 0x1<_0x2f9914['length']?function(_0x3cc77c,_0x267a58,_0x3765d0){
for(var _0x3015b1=_0x2f9914['length'];
_0x3015b1--;
)if(!_0x2f9914[_0x3015b1](_0x3cc77c,_0x267a58,_0x3765d0))return!0x1;
return!0x0;

}:_0x2f9914[0x0];

},_0x1d2dcd=function(_0x2612a5,_0x11562c,_0x705055,_0x4e7f59,_0x56e97c){
for(var _0x4e9858,_0x33547c=[],_0x455c33=0x0,_0xcaaa4=_0x2612a5['length'],_0x459749=null!=_0x11562c;
_0x455c33<_0xcaaa4;
_0x455c33++)(_0x4e9858=_0x2612a5[_0x455c33])&&(_0x705055&&!_0x705055(_0x4e9858,_0x4e7f59,_0x56e97c)||(_0x33547c['push'](_0x4e9858),_0x459749&&_0x11562c['push'](_0x455c33)));
return _0x33547c;

},_0x387ced=function(_0x3f9969,_0x3b038d,_0x1e12e1,_0x36cb67,_0x211de8,_0x72c40b){
return _0x36cb67&&!_0x36cb67[_0x455f97]&&(_0x36cb67=_0x387ced(_0x36cb67)),_0x211de8&&!_0x211de8[_0x455f97]&&(_0x211de8=_0x387ced(_0x211de8,_0x72c40b)),_0xe87f07(function(_0x55503f,_0x3aa1d1,_0x4d4d39,_0xe3142c){
var _0x4f79f2,_0xb40e40,_0x5eaad0=[],_0x388641=[],_0x21dac4=_0x3aa1d1['length'],_0x364f2d;
if(!(_0x364f2d=_0x55503f)){
_0x364f2d=_0x3b038d||'*';
for(var _0x7eafc7=_0x4d4d39['nodeType']?[_0x4d4d39]:_0x4d4d39,_0x3ea9b0=[],_0xaea5f7=0x0,_0x264d14=_0x7eafc7['length'];
_0xaea5f7<_0x264d14;
_0xaea5f7++)_0x38e177(_0x364f2d,_0x7eafc7[_0xaea5f7],_0x3ea9b0);
_0x364f2d=_0x3ea9b0;

}_0x364f2d=!_0x3f9969||!_0x55503f&&_0x3b038d?_0x364f2d:_0x1d2dcd(_0x364f2d,_0x5eaad0,_0x3f9969,_0x4d4d39,_0xe3142c);
_0x7eafc7=_0x1e12e1?_0x211de8||(_0x55503f?_0x3f9969:_0x21dac4||_0x36cb67)?[]:_0x3aa1d1:_0x364f2d;
if(_0x1e12e1&&_0x1e12e1(_0x364f2d,_0x7eafc7,_0x4d4d39,_0xe3142c),_0x36cb67){
_0x4f79f2=_0x1d2dcd(_0x7eafc7,_0x388641);
_0x36cb67(_0x4f79f2,[],_0x4d4d39,_0xe3142c);
for(_0x4d4d39=_0x4f79f2['length'];
_0x4d4d39--;
)(_0xb40e40=_0x4f79f2[_0x4d4d39])&&(_0x7eafc7[_0x388641[_0x4d4d39]]=!(_0x364f2d[_0x388641[_0x4d4d39]]=_0xb40e40));

}if(_0x55503f){
if(_0x211de8||_0x3f9969){
if(_0x211de8){
_0x4f79f2=[];
for(_0x4d4d39=_0x7eafc7['length'];
_0x4d4d39--;
)(_0xb40e40=_0x7eafc7[_0x4d4d39])&&_0x4f79f2['push'](_0x364f2d[_0x4d4d39]=_0xb40e40);
_0x211de8(null,_0x7eafc7=[],_0x4f79f2,_0xe3142c);

}for(_0x4d4d39=_0x7eafc7['length'];
_0x4d4d39--;
)(_0xb40e40=_0x7eafc7[_0x4d4d39])&&-0x1<(_0x4f79f2=_0x211de8?_0x30f218(_0x55503f,_0xb40e40):_0x5eaad0[_0x4d4d39])&&(_0x55503f[_0x4f79f2]=!(_0x3aa1d1[_0x4f79f2]=_0xb40e40));

}
}else _0x7eafc7=_0x1d2dcd(_0x7eafc7===_0x3aa1d1?_0x7eafc7['splice'](_0x21dac4,_0x7eafc7['length']):_0x7eafc7),_0x211de8?_0x211de8(null,_0x3aa1d1,_0x7eafc7,_0xe3142c):_0x586740['apply'](_0x3aa1d1,_0x7eafc7);

});

},_0x1a4d9f=function(_0x3be5e3){
var _0x3726bc,_0x47e0c7,_0x3dac92,_0x41f510=_0x3be5e3['length'],_0x1442b2=_0x2d5eb5['relative'][_0x3be5e3[0x0]['type']];
_0x47e0c7=_0x1442b2||_0x2d5eb5['relative']['\x20'];
for(var _0x154837=_0x1442b2?0x1:0x0,_0xdd55ab=_0x391f78(function(_0x4de5ae){
return _0x4de5ae===_0x3726bc;

},_0x47e0c7,!0x0),_0x2539d3=_0x391f78(function(_0x387560){
return-0x1<_0x30f218(_0x3726bc,_0x387560);

},_0x47e0c7,!0x0),_0x1290da=[function(_0x4329ba,_0x1e07e8,_0x53855f){
_0x4329ba=!_0x1442b2&&(_0x53855f||_0x1e07e8!==_0x406da0)||((_0x3726bc=_0x1e07e8)['nodeType']?_0xdd55ab(_0x4329ba,_0x1e07e8,_0x53855f):_0x2539d3(_0x4329ba,_0x1e07e8,_0x53855f));
return _0x3726bc=null,_0x4329ba;

}];
_0x154837<_0x41f510;
_0x154837++)if(_0x47e0c7=_0x2d5eb5['relative'][_0x3be5e3[_0x154837]['type']])_0x1290da=[_0x391f78(_0x29dac9(_0x1290da),_0x47e0c7)];
else{
if(_0x47e0c7=_0x2d5eb5['filter'][_0x3be5e3[_0x154837]['type']]['apply'](null,_0x3be5e3[_0x154837]['matches']),_0x47e0c7[_0x455f97]){
for(_0x3dac92=++_0x154837;
_0x3dac92<_0x41f510&&!_0x2d5eb5['relative'][_0x3be5e3[_0x3dac92]['type']];
_0x3dac92++);
return _0x387ced(0x1<_0x154837&&_0x29dac9(_0x1290da),0x1<_0x154837&&_0x1dd7e4(_0x3be5e3['slice'](0x0,_0x154837-0x1)['concat']({
'value':'\x20'===_0x3be5e3[_0x154837-0x2]['type']?'*':''
}))['replace'](_0x5d2b5a,'$1'),_0x47e0c7,_0x154837<_0x3dac92&&_0x1a4d9f(_0x3be5e3['slice'](_0x154837,_0x3dac92)),_0x3dac92<_0x41f510&&_0x1a4d9f(_0x3be5e3=_0x3be5e3['slice'](_0x3dac92)),_0x3dac92<_0x41f510&&_0x1dd7e4(_0x3be5e3));

}_0x1290da['push'](_0x47e0c7);

}return _0x29dac9(_0x1290da);

},_0x1ee30a,_0x4d413c,_0x2d5eb5,_0x17ea76,_0x1e3346,_0x244a73,_0x2b5675,_0x43bea4,_0x406da0,_0x17d45d,_0xc54153,_0x1b48d5,_0x3c3340,_0x2f6834,_0x5d2b00,_0x2526d4,_0x2a540a,_0x105bed,_0x1bbc6b,_0x455f97='sizzle'+0x1*new Date(),_0xee678b=_0x55f7ff['document'],_0x30977a=0x0,_0x1ac895=0x0,_0x35d7b9=_0xa34356(),_0x2499d4=_0xa34356(),_0x589648=_0xa34356(),_0x1091ac=function(_0x4923c3,_0x2fc86f){
return _0x4923c3===_0x2fc86f&&(_0xc54153=!0x0),0x0;

},_0x5c4245={

}['hasOwnProperty'],_0x42dcb8=[],_0x3eb788=_0x42dcb8['pop'],_0x2117a4=_0x42dcb8['push'],_0x586740=_0x42dcb8['push'],_0x2b25f6=_0x42dcb8['slice'],_0x30f218=function(_0x307745,_0x106635){
for(var _0x1d41ec=0x0,_0x38309b=_0x307745['length'];
_0x1d41ec<_0x38309b;
_0x1d41ec++)if(_0x307745[_0x1d41ec]===_0x106635)return _0x1d41ec;
return-0x1;

},_0x44e733=/[\x20\t\r\n\f]+/g,_0x5d2b5a=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x3536ae=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x594d9c=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x510299=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xb17986=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x2b6a55=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x3538ac={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x5bedb5=/^(?:input|select|textarea|button)$/i,_0x11a792=/^h\d$/i,_0x4e47ac=/^[^{
]+\{
\s*\[native \w/,_0x458927=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x1f62df=/[+~]/,_0x58f074=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x1a3bf3=function(_0x5071ac,_0x2b2f74,_0x3b3644){
_0x5071ac='0x'+_0x2b2f74-0x10000;
return _0x5071ac!==_0x5071ac||_0x3b3644?_0x2b2f74:0x0>_0x5071ac?String['fromCharCode'](_0x5071ac+0x10000):String['fromCharCode'](_0x5071ac>>0xa|0xd800,0x3ff&_0x5071ac|0xdc00);

},_0x35d8f1=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x183d31=function(_0xd4cb56,_0x345dea){
return _0x345dea?' '===_0xd4cb56?'�':_0xd4cb56['slice'](0x0,-0x1)+'\x5c'+_0xd4cb56['charCodeAt'](_0xd4cb56['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0xd4cb56;

},_0x2b42cd=function(){
_0x1b48d5();

},_0x4ef967=_0x391f78(function(_0x5ee9d5){
return!0x0===_0x5ee9d5['disabled']&&('form'in _0x5ee9d5||'label'in _0x5ee9d5);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x586740['apply'](_0x42dcb8=_0x2b25f6['call'](_0xee678b['childNodes']),_0xee678b['childNodes']),_0x42dcb8[_0xee678b['childNodes']['length']]['nodeType'];

}catch(_0x1a4598){
_0x586740={
'apply':_0x42dcb8['length']?function(_0x541da7,_0x369f87){
_0x2117a4['apply'](_0x541da7,_0x2b25f6['call'](_0x369f87));

}:function(_0x6b620,_0x1f892b){
for(var _0x3d8c64=_0x6b620['length'],_0x2555aa=0x0;
_0x6b620[_0x3d8c64++]=_0x1f892b[_0x2555aa++];
);
_0x6b620['length']=_0x3d8c64-0x1;

}
};

}_0x4d413c=_0x38e177['support']={

};
_0x1e3346=_0x38e177['isXML']=function(_0x2a3477){
_0x2a3477=_0x2a3477&&(_0x2a3477['ownerDocument']||_0x2a3477)['documentElement'];
return!!_0x2a3477&&'HTML'!==_0x2a3477['nodeName'];

};
_0x1b48d5=_0x38e177['setDocument']=function(_0x2002a8){
var _0x1ffafa,_0x57c6dc;
_0x2002a8=_0x2002a8?_0x2002a8['ownerDocument']||_0x2002a8:_0xee678b;
return _0x2002a8!==_0x3c3340&&0x9===_0x2002a8['nodeType']&&_0x2002a8['documentElement']?(_0x3c3340=_0x2002a8,_0x2f6834=_0x3c3340['documentElement'],_0x5d2b00=!_0x1e3346(_0x3c3340),_0xee678b!==_0x3c3340&&(_0x57c6dc=_0x3c3340['defaultView'])&&_0x57c6dc['top']!==_0x57c6dc&&(_0x57c6dc['addEventListener']?_0x57c6dc['addEventListener']('unload',_0x2b42cd,!0x1):_0x57c6dc['attachEvent']&&_0x57c6dc['attachEvent']('onunload',_0x2b42cd)),_0x4d413c['attributes']=_0x2e9ff9(function(_0x284b70){
return _0x284b70['className']='i',!_0x284b70['getAttribute']('className');

}),_0x4d413c['getElementsByTagName']=_0x2e9ff9(function(_0x32923a){
return _0x32923a['appendChild'](_0x3c3340['createComment']('')),!_0x32923a['getElementsByTagName']('*')['length'];

}),_0x4d413c['getElementsByClassName']=_0x4e47ac['test'](_0x3c3340['getElementsByClassName']),_0x4d413c['getById']=_0x2e9ff9(function(_0x375128){
return _0x2f6834['appendChild'](_0x375128)['id']=_0x455f97,!_0x3c3340['getElementsByName']||!_0x3c3340['getElementsByName'](_0x455f97)['length'];

}),_0x4d413c['getById']?(_0x2d5eb5['filter']['ID']=function(_0x37d8d2){
var _0x286621=_0x37d8d2['replace'](_0x58f074,_0x1a3bf3);
return function(_0x22cd96){
return _0x22cd96['getAttribute']('id')===_0x286621;

};

},_0x2d5eb5['find']['ID']=function(_0x389c96,_0x104b3b){
if('undefined'!=typeof _0x104b3b['getElementById']&&_0x5d2b00){
var _0x447bdd=_0x104b3b['getElementById'](_0x389c96);
return _0x447bdd?[_0x447bdd]:[];

}
}):(_0x2d5eb5['filter']['ID']=function(_0x2b15ec){
var _0x59b201=_0x2b15ec['replace'](_0x58f074,_0x1a3bf3);
return function(_0x33fcf3){
return(_0x33fcf3='undefined'!=typeof _0x33fcf3['getAttributeNode']&&_0x33fcf3['getAttributeNode']('id'))&&_0x33fcf3['value']===_0x59b201;

};

},_0x2d5eb5['find']['ID']=function(_0xa06b32,_0x118052){
if('undefined'!=typeof _0x118052['getElementById']&&_0x5d2b00){
var _0x3e7d21,_0x278356,_0x569c61,_0x44beb8=_0x118052['getElementById'](_0xa06b32);
if(_0x44beb8){
if(_0x3e7d21=_0x44beb8['getAttributeNode']('id'),_0x3e7d21&&_0x3e7d21['value']===_0xa06b32)return[_0x44beb8];
_0x569c61=_0x118052['getElementsByName'](_0xa06b32);
for(_0x278356=0x0;
_0x44beb8=_0x569c61[_0x278356++];
)if(_0x3e7d21=_0x44beb8['getAttributeNode']('id'),_0x3e7d21&&_0x3e7d21['value']===_0xa06b32)return[_0x44beb8];

}return[];

}
}),_0x2d5eb5['find']['TAG']=_0x4d413c['getElementsByTagName']?function(_0x3b1fd6,_0x402063){
return'undefined'!=typeof _0x402063['getElementsByTagName']?_0x402063['getElementsByTagName'](_0x3b1fd6):_0x4d413c['qsa']?_0x402063['querySelectorAll'](_0x3b1fd6):void 0x0;

}:function(_0x4d316c,_0x1142b7){
var _0xa302bb,_0x36ff37=[],_0x411431=0x0,_0x4d7f93=_0x1142b7['getElementsByTagName'](_0x4d316c);
if('*'===_0x4d316c){
for(;
_0xa302bb=_0x4d7f93[_0x411431++];
)0x1===_0xa302bb['nodeType']&&_0x36ff37['push'](_0xa302bb);
return _0x36ff37;

}return _0x4d7f93;

},_0x2d5eb5['find']['CLASS']=_0x4d413c['getElementsByClassName']&&function(_0x28fdca,_0x9138fc){
if('undefined'!=typeof _0x9138fc['getElementsByClassName']&&_0x5d2b00)return _0x9138fc['getElementsByClassName'](_0x28fdca);

},_0x2a540a=[],_0x2526d4=[],(_0x4d413c['qsa']=_0x4e47ac['test'](_0x3c3340['querySelectorAll']))&&(_0x2e9ff9(function(_0x1e14b5){
_0x2f6834['appendChild'](_0x1e14b5)['innerHTML']='<a\x20id=\x27'+_0x455f97+'\x27></a><select\x20id=\x27'+_0x455f97+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x1e14b5['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x2526d4['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x1e14b5['querySelectorAll']('[selected]')['length']||_0x2526d4['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x1e14b5['querySelectorAll']('[id~='+_0x455f97+'-]')['length']||_0x2526d4['push']('~=');
_0x1e14b5['querySelectorAll'](':checked')['length']||_0x2526d4['push'](':checked');
_0x1e14b5['querySelectorAll']('a#'+_0x455f97+'+*')['length']||_0x2526d4['push']('.#.+[+~]');

}),_0x2e9ff9(function(_0x423ca5){
_0x423ca5['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x2e1e29=_0x3c3340['createElement']('input');
_0x2e1e29['setAttribute']('type','hidden');
_0x423ca5['appendChild'](_0x2e1e29)['setAttribute']('name','D');
_0x423ca5['querySelectorAll']('[name=d]')['length']&&_0x2526d4['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x423ca5['querySelectorAll'](':enabled')['length']&&_0x2526d4['push'](':enabled',':disabled');
_0x2f6834['appendChild'](_0x423ca5)['disabled']=!0x0;
0x2!==_0x423ca5['querySelectorAll'](':disabled')['length']&&_0x2526d4['push'](':enabled',':disabled');
_0x423ca5['querySelectorAll']('*,:x');
_0x2526d4['push'](',.*:');

})),(_0x4d413c['matchesSelector']=_0x4e47ac['test'](_0x105bed=_0x2f6834['matches']||_0x2f6834['webkitMatchesSelector']||_0x2f6834['mozMatchesSelector']||_0x2f6834['oMatchesSelector']||_0x2f6834['msMatchesSelector']))&&_0x2e9ff9(function(_0x519c32){
_0x4d413c['disconnectedMatch']=_0x105bed['call'](_0x519c32,'*');
_0x105bed['call'](_0x519c32,'[s!=\x27\x27]:x');
_0x2a540a['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x2526d4=_0x2526d4['length']&&RegExp(_0x2526d4['join']('|')),_0x2a540a=_0x2a540a['length']&&RegExp(_0x2a540a['join']('|')),_0x1ffafa=_0x4e47ac['test'](_0x2f6834['compareDocumentPosition']),_0x1bbc6b=_0x1ffafa||_0x4e47ac['test'](_0x2f6834['contains'])?function(_0x447541,_0x58d2ac){
var _0x1152ca=0x9===_0x447541['nodeType']?_0x447541['documentElement']:_0x447541,_0x51c09f=_0x58d2ac&&_0x58d2ac['parentNode'];
return _0x447541===_0x51c09f||!(!_0x51c09f||0x1!==_0x51c09f['nodeType']||!(_0x1152ca['contains']?_0x1152ca['contains'](_0x51c09f):_0x447541['compareDocumentPosition']&&0x10&_0x447541['compareDocumentPosition'](_0x51c09f)));

}:function(_0x47ce3b,_0x1cc108){
if(_0x1cc108)for(;
_0x1cc108=_0x1cc108['parentNode'];
)if(_0x1cc108===_0x47ce3b)return!0x0;
return!0x1;

},_0x1091ac=_0x1ffafa?function(_0x59c860,_0x55b128){
if(_0x59c860===_0x55b128)return _0xc54153=!0x0,0x0;
var _0x569dac=!_0x59c860['compareDocumentPosition']-!_0x55b128['compareDocumentPosition'];
return _0x569dac?_0x569dac:(_0x569dac=(_0x59c860['ownerDocument']||_0x59c860)===(_0x55b128['ownerDocument']||_0x55b128)?_0x59c860['compareDocumentPosition'](_0x55b128):0x1,0x1&_0x569dac||!_0x4d413c['sortDetached']&&_0x55b128['compareDocumentPosition'](_0x59c860)===_0x569dac?_0x59c860===_0x3c3340||_0x59c860['ownerDocument']===_0xee678b&&_0x1bbc6b(_0xee678b,_0x59c860)?-0x1:_0x55b128===_0x3c3340||_0x55b128['ownerDocument']===_0xee678b&&_0x1bbc6b(_0xee678b,_0x55b128)?0x1:_0x17d45d?_0x30f218(_0x17d45d,_0x59c860)-_0x30f218(_0x17d45d,_0x55b128):0x0:0x4&_0x569dac?-0x1:0x1);

}:function(_0xe2d650,_0x5b6f0b){
if(_0xe2d650===_0x5b6f0b)return _0xc54153=!0x0,0x0;
var _0x508530,_0x400ade=0x0;
_0x508530=_0xe2d650['parentNode'];
var _0x2c3eb3=_0x5b6f0b['parentNode'],_0x334960=[_0xe2d650],_0x227f9d=[_0x5b6f0b];
if(!_0x508530||!_0x2c3eb3)return _0xe2d650===_0x3c3340?-0x1:_0x5b6f0b===_0x3c3340?0x1:_0x508530?-0x1:_0x2c3eb3?0x1:_0x17d45d?_0x30f218(_0x17d45d,_0xe2d650)-_0x30f218(_0x17d45d,_0x5b6f0b):0x0;
if(_0x508530===_0x2c3eb3)return _0x2d5598(_0xe2d650,_0x5b6f0b);
for(_0x508530=_0xe2d650;
_0x508530=_0x508530['parentNode'];
)_0x334960['unshift'](_0x508530);
for(_0x508530=_0x5b6f0b;
_0x508530=_0x508530['parentNode'];
)_0x227f9d['unshift'](_0x508530);
for(;
_0x334960[_0x400ade]===_0x227f9d[_0x400ade];
)_0x400ade++;
return _0x400ade?_0x2d5598(_0x334960[_0x400ade],_0x227f9d[_0x400ade]):_0x334960[_0x400ade]===_0xee678b?-0x1:_0x227f9d[_0x400ade]===_0xee678b?0x1:0x0;

},_0x3c3340):_0x3c3340;

};
_0x38e177['matches']=function(_0xd2f191,_0x3bef23){
return _0x38e177(_0xd2f191,null,null,_0x3bef23);

};
_0x38e177['matchesSelector']=function(_0x351564,_0x1fac3e){
if((_0x351564['ownerDocument']||_0x351564)!==_0x3c3340&&_0x1b48d5(_0x351564),_0x1fac3e=_0x1fac3e['replace'](_0x510299,'=\x27$1\x27]'),_0x4d413c['matchesSelector']&&_0x5d2b00&&!_0x589648[_0x1fac3e+'\x20']&&(!_0x2a540a||!_0x2a540a['test'](_0x1fac3e))&&(!_0x2526d4||!_0x2526d4['test'](_0x1fac3e)))try{
var _0xc2c002=_0x105bed['call'](_0x351564,_0x1fac3e);
if(_0xc2c002||_0x4d413c['disconnectedMatch']||_0x351564['document']&&0xb!==_0x351564['document']['nodeType'])return _0xc2c002;

}catch(_0x43b41e){

}return 0x0<_0x38e177(_0x1fac3e,_0x3c3340,null,[_0x351564])['length'];

};
_0x38e177['contains']=function(_0x14fa1f,_0x33ba36){
return(_0x14fa1f['ownerDocument']||_0x14fa1f)!==_0x3c3340&&_0x1b48d5(_0x14fa1f),_0x1bbc6b(_0x14fa1f,_0x33ba36);

};
_0x38e177['attr']=function(_0x1d284c,_0x243807){
(_0x1d284c['ownerDocument']||_0x1d284c)!==_0x3c3340&&_0x1b48d5(_0x1d284c);
var _0x56a3c5=_0x2d5eb5['attrHandle'][_0x243807['toLowerCase']()],_0x56a3c5=_0x56a3c5&&_0x5c4245['call'](_0x2d5eb5['attrHandle'],_0x243807['toLowerCase']())?_0x56a3c5(_0x1d284c,_0x243807,!_0x5d2b00):void 0x0;
return void 0x0!==_0x56a3c5?_0x56a3c5:_0x4d413c['attributes']||!_0x5d2b00?_0x1d284c['getAttribute'](_0x243807):(_0x56a3c5=_0x1d284c['getAttributeNode'](_0x243807))&&_0x56a3c5['specified']?_0x56a3c5['value']:null;

};
_0x38e177['escape']=function(_0x1e22a2){
return(_0x1e22a2+'')['replace'](_0x35d8f1,_0x183d31);

};
_0x38e177['error']=function(_0x28762c){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x28762c);

};
_0x38e177['uniqueSort']=function(_0x420c1c){
var _0x5d08d9,_0x2adee3=[],_0xdb3072=0x0,_0x24cf55=0x0;
if(_0xc54153=!_0x4d413c['detectDuplicates'],_0x17d45d=!_0x4d413c['sortStable']&&_0x420c1c['slice'](0x0),_0x420c1c['sort'](_0x1091ac),_0xc54153){
for(;
_0x5d08d9=_0x420c1c[_0x24cf55++];
)_0x5d08d9===_0x420c1c[_0x24cf55]&&(_0xdb3072=_0x2adee3['push'](_0x24cf55));
for(;
_0xdb3072--;
)_0x420c1c['splice'](_0x2adee3[_0xdb3072],0x1);

}return _0x17d45d=null,_0x420c1c;

};
_0x17ea76=_0x38e177['getText']=function(_0x3726e0){
var _0x4e1824,_0x4031e5='',_0x47731c=0x0;
if(_0x4e1824=_0x3726e0['nodeType'])if(0x1===_0x4e1824||0x9===_0x4e1824||0xb===_0x4e1824){
if('string'==typeof _0x3726e0['textContent'])return _0x3726e0['textContent'];
for(_0x3726e0=_0x3726e0['firstChild'];
_0x3726e0;
_0x3726e0=_0x3726e0['nextSibling'])_0x4031e5+=_0x17ea76(_0x3726e0);

}else{
if(0x3===_0x4e1824||0x4===_0x4e1824)return _0x3726e0['nodeValue'];

}else for(;
_0x4e1824=_0x3726e0[_0x47731c++];
)_0x4031e5+=_0x17ea76(_0x4e1824);
return _0x4031e5;

};
_0x2d5eb5=_0x38e177['selectors']={
'cacheLength':0x32,'createPseudo':_0xe87f07,'match':_0x3538ac,'attrHandle':{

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
'ATTR':function(_0x25dadd){
return _0x25dadd[0x1]=_0x25dadd[0x1]['replace'](_0x58f074,_0x1a3bf3),_0x25dadd[0x3]=(_0x25dadd[0x3]||_0x25dadd[0x4]||_0x25dadd[0x5]||'')['replace'](_0x58f074,_0x1a3bf3),'~='===_0x25dadd[0x2]&&(_0x25dadd[0x3]='\x20'+_0x25dadd[0x3]+'\x20'),_0x25dadd['slice'](0x0,0x4);

},'CHILD':function(_0x50f717){
return _0x50f717[0x1]=_0x50f717[0x1]['toLowerCase'](),'nth'===_0x50f717[0x1]['slice'](0x0,0x3)?(_0x50f717[0x3]||_0x38e177['error'](_0x50f717[0x0]),_0x50f717[0x4]=+(_0x50f717[0x4]?_0x50f717[0x5]+(_0x50f717[0x6]||0x1):0x2*('even'===_0x50f717[0x3]||'odd'===_0x50f717[0x3])),_0x50f717[0x5]=+(_0x50f717[0x7]+_0x50f717[0x8]||'odd'===_0x50f717[0x3])):_0x50f717[0x3]&&_0x38e177['error'](_0x50f717[0x0]),_0x50f717;

},'PSEUDO':function(_0x5c060c){
var _0x9cdb36,_0x19a02c=!_0x5c060c[0x6]&&_0x5c060c[0x2];
return _0x3538ac['CHILD']['test'](_0x5c060c[0x0])?null:(_0x5c060c[0x3]?_0x5c060c[0x2]=_0x5c060c[0x4]||_0x5c060c[0x5]||'':_0x19a02c&&_0xb17986['test'](_0x19a02c)&&(_0x9cdb36=_0x244a73(_0x19a02c,!0x0))&&(_0x9cdb36=_0x19a02c['indexOf'](')',_0x19a02c['length']-_0x9cdb36)-_0x19a02c['length'])&&(_0x5c060c[0x0]=_0x5c060c[0x0]['slice'](0x0,_0x9cdb36),_0x5c060c[0x2]=_0x19a02c['slice'](0x0,_0x9cdb36)),_0x5c060c['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x4442f5){
var _0xe19a67=_0x4442f5['replace'](_0x58f074,_0x1a3bf3)['toLowerCase']();
return'*'===_0x4442f5?function(){
return!0x0;

}:function(_0x1e9e2b){
return _0x1e9e2b['nodeName']&&_0x1e9e2b['nodeName']['toLowerCase']()===_0xe19a67;

};

},'CLASS':function(_0x1b1bbb){
var _0x3fd1a4=_0x35d7b9[_0x1b1bbb+'\x20'];
return _0x3fd1a4||(_0x3fd1a4=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x1b1bbb+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x35d7b9(_0x1b1bbb,function(_0x5a8445){
return _0x3fd1a4['test']('string'==typeof _0x5a8445['className']&&_0x5a8445['className']||'undefined'!=typeof _0x5a8445['getAttribute']&&_0x5a8445['getAttribute']('class')||'');

});

},'ATTR':function(_0x4631fd,_0x17ee88,_0x2546f6){
return function(_0x40b90b){
_0x40b90b=_0x38e177['attr'](_0x40b90b,_0x4631fd);
return null==_0x40b90b?'!='===_0x17ee88:!_0x17ee88||(_0x40b90b+='','='===_0x17ee88?_0x40b90b===_0x2546f6:'!='===_0x17ee88?_0x40b90b!==_0x2546f6:'^='===_0x17ee88?_0x2546f6&&0x0===_0x40b90b['indexOf'](_0x2546f6):'*='===_0x17ee88?_0x2546f6&&-0x1<_0x40b90b['indexOf'](_0x2546f6):'$='===_0x17ee88?_0x2546f6&&_0x40b90b['slice'](-_0x2546f6['length'])===_0x2546f6:'~='===_0x17ee88?-0x1<('\x20'+_0x40b90b['replace'](_0x44e733,'\x20')+'\x20')['indexOf'](_0x2546f6):'|='===_0x17ee88&&(_0x40b90b===_0x2546f6||_0x40b90b['slice'](0x0,_0x2546f6['length']+0x1)===_0x2546f6+'-'));

};

},'CHILD':function(_0x124df9,_0x4c0960,_0x250e97,_0x34aded,_0x1e4a5d){
var _0x46a7c0='nth'!==_0x124df9['slice'](0x0,0x3),_0x555bd8='last'!==_0x124df9['slice'](-0x4),_0x4f813b='of-type'===_0x4c0960;
return 0x1===_0x34aded&&0x0===_0x1e4a5d?function(_0xb183e){
return!!_0xb183e['parentNode'];

}:function(_0x2db26a,_0x33de9e,_0x3d7b34){
var _0xffc6d0,_0x5ef621,_0x3eb337,_0x2a3ebc,_0x5da2be,_0x4ec1de;
_0x33de9e=_0x46a7c0!==_0x555bd8?'nextSibling':'previousSibling';
var _0x1386e7=_0x2db26a['parentNode'],_0x29407a=_0x4f813b&&_0x2db26a['nodeName']['toLowerCase']();
_0x3d7b34=!_0x3d7b34&&!_0x4f813b;
var _0x13f565=!0x1;
if(_0x1386e7){
if(_0x46a7c0){
for(;
_0x33de9e;
){
for(_0x2a3ebc=_0x2db26a;
_0x2a3ebc=_0x2a3ebc[_0x33de9e];
)if(_0x4f813b?_0x2a3ebc['nodeName']['toLowerCase']()===_0x29407a:0x1===_0x2a3ebc['nodeType'])return!0x1;
_0x4ec1de=_0x33de9e='only'===_0x124df9&&!_0x4ec1de&&'nextSibling';

}return!0x0;

}if(_0x4ec1de=[_0x555bd8?_0x1386e7['firstChild']:_0x1386e7['lastChild']],_0x555bd8&&_0x3d7b34){
_0x2a3ebc=_0x1386e7;
_0x3eb337=_0x2a3ebc[_0x455f97]||(_0x2a3ebc[_0x455f97]={

});
_0x5ef621=_0x3eb337[_0x2a3ebc['uniqueID']]||(_0x3eb337[_0x2a3ebc['uniqueID']]={

});
_0xffc6d0=_0x5ef621[_0x124df9]||[];
_0x13f565=(_0x5da2be=_0xffc6d0[0x0]===_0x30977a&&_0xffc6d0[0x1])&&_0xffc6d0[0x2];
for(_0x2a3ebc=_0x5da2be&&_0x1386e7['childNodes'][_0x5da2be];
_0x2a3ebc=++_0x5da2be&&_0x2a3ebc&&_0x2a3ebc[_0x33de9e]||(_0x13f565=_0x5da2be=0x0)||_0x4ec1de['pop']();
)if(0x1===_0x2a3ebc['nodeType']&&++_0x13f565&&_0x2a3ebc===_0x2db26a){
_0x5ef621[_0x124df9]=[_0x30977a,_0x5da2be,_0x13f565];
break;

}
}else if(_0x3d7b34&&(_0x2a3ebc=_0x2db26a,_0x3eb337=_0x2a3ebc[_0x455f97]||(_0x2a3ebc[_0x455f97]={

}),_0x5ef621=_0x3eb337[_0x2a3ebc['uniqueID']]||(_0x3eb337[_0x2a3ebc['uniqueID']]={

}),_0xffc6d0=_0x5ef621[_0x124df9]||[],_0x5da2be=_0xffc6d0[0x0]===_0x30977a&&_0xffc6d0[0x1],_0x13f565=_0x5da2be),!0x1===_0x13f565)for(;
(_0x2a3ebc=++_0x5da2be&&_0x2a3ebc&&_0x2a3ebc[_0x33de9e]||(_0x13f565=_0x5da2be=0x0)||_0x4ec1de['pop']())&&(!(_0x4f813b?_0x2a3ebc['nodeName']['toLowerCase']()===_0x29407a:0x1===_0x2a3ebc['nodeType'])||!++_0x13f565||!(_0x3d7b34&&(_0x3eb337=_0x2a3ebc[_0x455f97]||(_0x2a3ebc[_0x455f97]={

}),_0x5ef621=_0x3eb337[_0x2a3ebc['uniqueID']]||(_0x3eb337[_0x2a3ebc['uniqueID']]={

}),_0x5ef621[_0x124df9]=[_0x30977a,_0x13f565]),_0x2a3ebc===_0x2db26a));
);
return _0x13f565-=_0x1e4a5d,_0x13f565===_0x34aded||0x0===_0x13f565%_0x34aded&&0x0<=_0x13f565/_0x34aded;

}
};

},'PSEUDO':function(_0xe0a85c,_0x3b08d8){
var _0x1c5487,_0x577df2=_0x2d5eb5['pseudos'][_0xe0a85c]||_0x2d5eb5['setFilters'][_0xe0a85c['toLowerCase']()]||_0x38e177['error']('unsupported\x20pseudo:\x20'+_0xe0a85c);
return _0x577df2[_0x455f97]?_0x577df2(_0x3b08d8):0x1<_0x577df2['length']?(_0x1c5487=[_0xe0a85c,_0xe0a85c,'',_0x3b08d8],_0x2d5eb5['setFilters']['hasOwnProperty'](_0xe0a85c['toLowerCase']())?_0xe87f07(function(_0x5b81ac,_0x3d06d8){
for(var _0x3209a,_0x2af9cb=_0x577df2(_0x5b81ac,_0x3b08d8),_0x3691da=_0x2af9cb['length'];
_0x3691da--;
)_0x3209a=_0x30f218(_0x5b81ac,_0x2af9cb[_0x3691da]),_0x5b81ac[_0x3209a]=!(_0x3d06d8[_0x3209a]=_0x2af9cb[_0x3691da]);

}):function(_0x3f763c){
return _0x577df2(_0x3f763c,0x0,_0x1c5487);

}):_0x577df2;

}
},'pseudos':{
'not':_0xe87f07(function(_0xc2c47f){
var _0x177eea=[],_0x57a1a4=[],_0x2de602=_0x2b5675(_0xc2c47f['replace'](_0x5d2b5a,'$1'));
return _0x2de602[_0x455f97]?_0xe87f07(function(_0x5ec70f,_0x4c8fe8,_0x360c7b,_0x25bf81){
var _0x5562d4;
_0x360c7b=_0x2de602(_0x5ec70f,null,_0x25bf81,[]);
for(_0x25bf81=_0x5ec70f['length'];
_0x25bf81--;
)(_0x5562d4=_0x360c7b[_0x25bf81])&&(_0x5ec70f[_0x25bf81]=!(_0x4c8fe8[_0x25bf81]=_0x5562d4));

}):function(_0x219a0a,_0x2e93f2,_0xd5089){
return _0x177eea[0x0]=_0x219a0a,_0x2de602(_0x177eea,null,_0xd5089,_0x57a1a4),_0x177eea[0x0]=null,!_0x57a1a4['pop']();

};

}),'has':_0xe87f07(function(_0x2229d6){
return function(_0xbd1cc3){
return 0x0<_0x38e177(_0x2229d6,_0xbd1cc3)['length'];

};

}),'contains':_0xe87f07(function(_0x5d9185){
return _0x5d9185=_0x5d9185['replace'](_0x58f074,_0x1a3bf3),function(_0x47d504){
return-0x1<(_0x47d504['textContent']||_0x47d504['innerText']||_0x17ea76(_0x47d504))['indexOf'](_0x5d9185);

};

}),'lang':_0xe87f07(function(_0x304062){
return _0x2b6a55['test'](_0x304062||'')||_0x38e177['error']('unsupported\x20lang:\x20'+_0x304062),_0x304062=_0x304062['replace'](_0x58f074,_0x1a3bf3)['toLowerCase'](),function(_0x4e003b){
var _0x4c4126;
do if(_0x4c4126=_0x5d2b00?_0x4e003b['lang']:_0x4e003b['getAttribute']('xml:lang')||_0x4e003b['getAttribute']('lang'))return _0x4c4126=_0x4c4126['toLowerCase'](),_0x4c4126===_0x304062||0x0===_0x4c4126['indexOf'](_0x304062+'-');
while((_0x4e003b=_0x4e003b['parentNode'])&&0x1===_0x4e003b['nodeType']);
return!0x1;

};

}),'target':function(_0xdafe04){
var _0x381cdd=_0x55f7ff['location']&&_0x55f7ff['location']['hash'];
return _0x381cdd&&_0x381cdd['slice'](0x1)===_0xdafe04['id'];

},'root':function(_0x16f852){
return _0x16f852===_0x2f6834;

},'focus':function(_0x21974c){
return _0x21974c===_0x3c3340['activeElement']&&(!_0x3c3340['hasFocus']||_0x3c3340['hasFocus']())&&!(!_0x21974c['type']&&!_0x21974c['href']&&!~_0x21974c['tabIndex']);

},'enabled':_0x2725ff(!0x1),'disabled':_0x2725ff(!0x0),'checked':function(_0x5270b9){
var _0xcc6dac=_0x5270b9['nodeName']['toLowerCase']();
return'input'===_0xcc6dac&&!!_0x5270b9['checked']||'option'===_0xcc6dac&&!!_0x5270b9['selected'];

},'selected':function(_0x4fcef8){
return _0x4fcef8['parentNode']&&_0x4fcef8['parentNode']['selectedIndex'],!0x0===_0x4fcef8['selected'];

},'empty':function(_0x39468d){
for(_0x39468d=_0x39468d['firstChild'];
_0x39468d;
_0x39468d=_0x39468d['nextSibling'])if(0x6>_0x39468d['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x20d54f){
return!_0x2d5eb5['pseudos']['empty'](_0x20d54f);

},'header':function(_0x56eb56){
return _0x11a792['test'](_0x56eb56['nodeName']);

},'input':function(_0x20f73f){
return _0x5bedb5['test'](_0x20f73f['nodeName']);

},'button':function(_0x2652b4){
var _0x108350=_0x2652b4['nodeName']['toLowerCase']();
return'input'===_0x108350&&'button'===_0x2652b4['type']||'button'===_0x108350;

},'text':function(_0xaa6d3){
var _0x1d0692;
return'input'===_0xaa6d3['nodeName']['toLowerCase']()&&'text'===_0xaa6d3['type']&&(null==(_0x1d0692=_0xaa6d3['getAttribute']('type'))||'text'===_0x1d0692['toLowerCase']());

},'first':_0x28dd3c(function(){
return[0x0];

}),'last':_0x28dd3c(function(_0x2a5cd2,_0x47fab5){
return[_0x47fab5-0x1];

}),'eq':_0x28dd3c(function(_0x380074,_0x2068aa,_0x400b71){
return[0x0>_0x400b71?_0x400b71+_0x2068aa:_0x400b71];

}),'even':_0x28dd3c(function(_0x363628,_0x292dfe){
for(var _0x15b49d=0x0;
_0x15b49d<_0x292dfe;
_0x15b49d+=0x2)_0x363628['push'](_0x15b49d);
return _0x363628;

}),'odd':_0x28dd3c(function(_0x3a928b,_0x3eff83){
for(var _0x1aa1e3=0x1;
_0x1aa1e3<_0x3eff83;
_0x1aa1e3+=0x2)_0x3a928b['push'](_0x1aa1e3);
return _0x3a928b;

}),'lt':_0x28dd3c(function(_0x23f464,_0x3edff9,_0xc81611){
for(_0x3edff9=0x0>_0xc81611?_0xc81611+_0x3edff9:_0xc81611;
0x0<=--_0x3edff9;
)_0x23f464['push'](_0x3edff9);
return _0x23f464;

}),'gt':_0x28dd3c(function(_0x527837,_0x2e5ed5,_0x50fd66){
for(_0x50fd66=0x0>_0x50fd66?_0x50fd66+_0x2e5ed5:_0x50fd66;
++_0x50fd66<_0x2e5ed5;
)_0x527837['push'](_0x50fd66);
return _0x527837;

})
}
};
_0x2d5eb5['pseudos']['nth']=_0x2d5eb5['pseudos']['eq'];
for(_0x1ee30a in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x2d5eb5['pseudos'][_0x1ee30a]=_0x254cbf(_0x1ee30a);
for(_0x1ee30a in{
'submit':!0x0,'reset':!0x0
})_0x2d5eb5['pseudos'][_0x1ee30a]=_0x53f0de(_0x1ee30a);
_0x3fb094['prototype']=_0x2d5eb5['filters']=_0x2d5eb5['pseudos'];
_0x2d5eb5['setFilters']=new _0x3fb094();
_0x244a73=_0x38e177['tokenize']=function(_0xbc7732,_0x8aca7c){
var _0x4393a9,_0x46d906,_0xbe9dfa,_0x1ae3e2,_0x4f4d7e,_0x2a99b3,_0xf0e0bc;
if(_0x4f4d7e=_0x2499d4[_0xbc7732+'\x20'])return _0x8aca7c?0x0:_0x4f4d7e['slice'](0x0);
_0x4f4d7e=_0xbc7732;
_0x2a99b3=[];
for(_0xf0e0bc=_0x2d5eb5['preFilter'];
_0x4f4d7e;
){
_0x4393a9&&!(_0x46d906=_0x3536ae['exec'](_0x4f4d7e))||(_0x46d906&&(_0x4f4d7e=_0x4f4d7e['slice'](_0x46d906[0x0]['length'])||_0x4f4d7e),_0x2a99b3['push'](_0xbe9dfa=[]));
_0x4393a9=!0x1;
(_0x46d906=_0x594d9c['exec'](_0x4f4d7e))&&(_0x4393a9=_0x46d906['shift'](),_0xbe9dfa['push']({
'value':_0x4393a9,'type':_0x46d906[0x0]['replace'](_0x5d2b5a,'\x20')
}),_0x4f4d7e=_0x4f4d7e['slice'](_0x4393a9['length']));
for(_0x1ae3e2 in _0x2d5eb5['filter'])!(_0x46d906=_0x3538ac[_0x1ae3e2]['exec'](_0x4f4d7e))||_0xf0e0bc[_0x1ae3e2]&&!(_0x46d906=_0xf0e0bc[_0x1ae3e2](_0x46d906))||(_0x4393a9=_0x46d906['shift'](),_0xbe9dfa['push']({
'value':_0x4393a9,'type':_0x1ae3e2,'matches':_0x46d906
}),_0x4f4d7e=_0x4f4d7e['slice'](_0x4393a9['length']));
if(!_0x4393a9)break;

}return _0x8aca7c?_0x4f4d7e['length']:_0x4f4d7e?_0x38e177['error'](_0xbc7732):_0x2499d4(_0xbc7732,_0x2a99b3)['slice'](0x0);

};
_0x10541e=(_0x2b5675=_0x38e177['compile']=function(_0x42930b,_0x49236e){
var _0x53c948,_0x4bb68a=[],_0x54646b=[],_0x57dd89=_0x589648[_0x42930b+'\x20'];
if(!_0x57dd89){
_0x49236e||(_0x49236e=_0x244a73(_0x42930b));
for(_0x53c948=_0x49236e['length'];
_0x53c948--;
)_0x57dd89=_0x1a4d9f(_0x49236e[_0x53c948]),_0x57dd89[_0x455f97]?_0x4bb68a['push'](_0x57dd89):_0x54646b['push'](_0x57dd89);
_0x53c948=_0x589648;
var _0x39db12=0x0<_0x4bb68a['length'],_0x525f94=0x0<_0x54646b['length'],_0x57dd89=function(_0x4af64a,_0x5116d2,_0x40adba,_0x6d52d6,_0x495395){
var _0x14161b,_0x2fad58,_0x179fed,_0x2fbfc0=0x0,_0x293f9d='0',_0x8f3884=_0x4af64a&&[],_0x474d84=[],_0x3af319=_0x406da0,_0x32c6ca=_0x4af64a||_0x525f94&&_0x2d5eb5['find']['TAG']('*',_0x495395),_0x118ccd=_0x30977a+=null==_0x3af319?0x1:Math['random']()||0.1,_0x5d3e1c=_0x32c6ca['length'];
for(_0x495395&&(_0x406da0=_0x5116d2===_0x3c3340||_0x5116d2||_0x495395);
_0x293f9d!==_0x5d3e1c&&null!=(_0x14161b=_0x32c6ca[_0x293f9d]);
_0x293f9d++){
if(_0x525f94&&_0x14161b){
_0x2fad58=0x0;
for(_0x5116d2||_0x14161b['ownerDocument']===_0x3c3340||(_0x1b48d5(_0x14161b),_0x40adba=!_0x5d2b00);
_0x179fed=_0x54646b[_0x2fad58++];
)if(_0x179fed(_0x14161b,_0x5116d2||_0x3c3340,_0x40adba)){
_0x6d52d6['push'](_0x14161b);
break;

}_0x495395&&(_0x30977a=_0x118ccd);

}_0x39db12&&((_0x14161b=!_0x179fed&&_0x14161b)&&_0x2fbfc0--,_0x4af64a&&_0x8f3884['push'](_0x14161b));

}if(_0x2fbfc0+=_0x293f9d,_0x39db12&&_0x293f9d!==_0x2fbfc0){
for(_0x2fad58=0x0;
_0x179fed=_0x4bb68a[_0x2fad58++];
)_0x179fed(_0x8f3884,_0x474d84,_0x5116d2,_0x40adba);
if(_0x4af64a){
if(0x0<_0x2fbfc0)for(;
_0x293f9d--;
)_0x8f3884[_0x293f9d]||_0x474d84[_0x293f9d]||(_0x474d84[_0x293f9d]=_0x3eb788['call'](_0x6d52d6));
_0x474d84=_0x1d2dcd(_0x474d84);

}_0x586740['apply'](_0x6d52d6,_0x474d84);
_0x495395&&!_0x4af64a&&0x0<_0x474d84['length']&&0x1<_0x2fbfc0+_0x4bb68a['length']&&_0x38e177['uniqueSort'](_0x6d52d6);

}return _0x495395&&(_0x30977a=_0x118ccd,_0x406da0=_0x3af319),_0x8f3884;

},_0x57dd89=_0x39db12?_0xe87f07(_0x57dd89):_0x57dd89,_0x57dd89=_0x53c948(_0x42930b,_0x57dd89);
_0x57dd89['selector']=_0x42930b;

}return _0x57dd89;

},_0x43bea4=_0x38e177['select']=function(_0x5b68e2,_0x332a1d,_0x1939a2,_0x2179dd){
var _0x37c312,_0x121446,_0x237bc8,_0x18ab06,_0x16520b,_0x2c385f='function'==typeof _0x5b68e2&&_0x5b68e2,_0x2fc84d=!_0x2179dd&&_0x244a73(_0x5b68e2=_0x2c385f['selector']||_0x5b68e2);
if(_0x1939a2=_0x1939a2||[],0x1===_0x2fc84d['length']){
if(_0x121446=_0x2fc84d[0x0]=_0x2fc84d[0x0]['slice'](0x0),0x2<_0x121446['length']&&'ID'===(_0x237bc8=_0x121446[0x0])['type']&&0x9===_0x332a1d['nodeType']&&_0x5d2b00&&_0x2d5eb5['relative'][_0x121446[0x1]['type']]){
if(_0x332a1d=(_0x2d5eb5['find']['ID'](_0x237bc8['matches'][0x0]['replace'](_0x58f074,_0x1a3bf3),_0x332a1d)||[])[0x0],!_0x332a1d)return _0x1939a2;
_0x2c385f&&(_0x332a1d=_0x332a1d['parentNode']);
_0x5b68e2=_0x5b68e2['slice'](_0x121446['shift']()['value']['length']);

}for(_0x37c312=_0x3538ac['needsContext']['test'](_0x5b68e2)?0x0:_0x121446['length'];
_0x37c312--&&!(_0x237bc8=_0x121446[_0x37c312],_0x2d5eb5['relative'][_0x18ab06=_0x237bc8['type']]);
)if((_0x16520b=_0x2d5eb5['find'][_0x18ab06])&&(_0x2179dd=_0x16520b(_0x237bc8['matches'][0x0]['replace'](_0x58f074,_0x1a3bf3),_0x1f62df['test'](_0x121446[0x0]['type'])&&_0x5cb9a4(_0x332a1d['parentNode'])||_0x332a1d))){
if(_0x121446['splice'](_0x37c312,0x1),_0x5b68e2=_0x2179dd['length']&&_0x1dd7e4(_0x121446),!_0x5b68e2)return _0x586740['apply'](_0x1939a2,_0x2179dd),_0x1939a2;
break;

}
}return(_0x2c385f||_0x2b5675(_0x5b68e2,_0x2fc84d))(_0x2179dd,_0x332a1d,!_0x5d2b00,_0x1939a2,!_0x332a1d||_0x1f62df['test'](_0x5b68e2)&&_0x5cb9a4(_0x332a1d['parentNode'])||_0x332a1d),_0x1939a2;

},_0x4d413c['sortStable']=_0x455f97['split']('')['sort'](_0x1091ac)['join']('')===_0x455f97,_0x4d413c['detectDuplicates']=!!_0xc54153,_0x1b48d5(),_0x4d413c['sortDetached']=_0x2e9ff9(function(_0x4371d5){
return 0x1&_0x4371d5['compareDocumentPosition'](_0x3c3340['createElement']('fieldset'));

}),_0x2e9ff9(function(_0x356d8e){
return _0x356d8e['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x356d8e['firstChild']['getAttribute']('href');

})||_0x217ccf('type|href|height|width',function(_0x4e00cc,_0x273b78,_0x425647){
if(!_0x425647)return _0x4e00cc['getAttribute'](_0x273b78,'type'===_0x273b78['toLowerCase']()?0x1:0x2);

}),_0x4d413c['attributes']&&_0x2e9ff9(function(_0x45210b){
return _0x45210b['innerHTML']='<input/>',_0x45210b['firstChild']['setAttribute']('value',''),''===_0x45210b['firstChild']['getAttribute']('value');

})||_0x217ccf('value',function(_0x4c39a4,_0x4d61e8,_0x3a03cb){
if(!_0x3a03cb&&'input'===_0x4c39a4['nodeName']['toLowerCase']())return _0x4c39a4['defaultValue'];

}),_0x2e9ff9(function(_0x352140){
return null==_0x352140['getAttribute']('disabled');

})||_0x217ccf('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x256cc6,_0x46ce63,_0x166aaf){
var _0x430e42;
if(!_0x166aaf)return!0x0===_0x256cc6[_0x46ce63]?_0x46ce63['toLowerCase']():(_0x430e42=_0x256cc6['getAttributeNode'](_0x46ce63))&&_0x430e42['specified']?_0x430e42['value']:null;

}),_0x38e177);
_0x18a05e['find']=_0x10541e;
_0x18a05e['expr']=_0x10541e['selectors'];
_0x18a05e['expr'][':']=_0x18a05e['expr']['pseudos'];
_0x18a05e['uniqueSort']=_0x18a05e['unique']=_0x10541e['uniqueSort'];
_0x18a05e['text']=_0x10541e['getText'];
_0x18a05e['isXMLDoc']=_0x10541e['isXML'];
_0x18a05e['contains']=_0x10541e['contains'];
_0x18a05e['escapeSelector']=_0x10541e['escape'];
var _0x5d8164=function(_0x7be654,_0xc4514a,_0x11552f){
for(var _0x59a328=[],_0x2d5461=void 0x0!==_0x11552f;
(_0x7be654=_0x7be654[_0xc4514a])&&0x9!==_0x7be654['nodeType'];
)if(0x1===_0x7be654['nodeType']){
if(_0x2d5461&&_0x18a05e(_0x7be654)['is'](_0x11552f))break;
_0x59a328['push'](_0x7be654);

}return _0x59a328;

},_0x3f8aec=function(_0xefa7f7,_0x4acc28){
for(var _0x521902=[];
_0xefa7f7;
_0xefa7f7=_0xefa7f7['nextSibling'])0x1===_0xefa7f7['nodeType']&&_0xefa7f7!==_0x4acc28&&_0x521902['push'](_0xefa7f7);
return _0x521902;

},_0x2f79df=_0x18a05e['expr']['match']['needsContext'],_0x35700a=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x5e6a96=/^.[^:#\[\.,]*$/;
_0x18a05e['filter']=function(_0x5706ed,_0x53761d,_0x3143d8){
var _0x3d40e3=_0x53761d[0x0];
return _0x3143d8&&(_0x5706ed=':not('+_0x5706ed+')'),0x1===_0x53761d['length']&&0x1===_0x3d40e3['nodeType']?_0x18a05e['find']['matchesSelector'](_0x3d40e3,_0x5706ed)?[_0x3d40e3]:[]:_0x18a05e['find']['matches'](_0x5706ed,_0x18a05e['grep'](_0x53761d,function(_0x5b8165){
return 0x1===_0x5b8165['nodeType'];

}));

};
_0x18a05e['fn']['extend']({
'find':function(_0x307593){
var _0x198928,_0x465b04,_0x4aeca1=this['length'],_0x327a4f=this;
if('string'!=typeof _0x307593)return this['pushStack'](_0x18a05e(_0x307593)['filter'](function(){
for(_0x198928=0x0;
_0x198928<_0x4aeca1;
_0x198928++)if(_0x18a05e['contains'](_0x327a4f[_0x198928],this))return!0x0;

}));
_0x465b04=this['pushStack']([]);
for(_0x198928=0x0;
_0x198928<_0x4aeca1;
_0x198928++)_0x18a05e['find'](_0x307593,_0x327a4f[_0x198928],_0x465b04);
return 0x1<_0x4aeca1?_0x18a05e['uniqueSort'](_0x465b04):_0x465b04;

},'filter':function(_0x597797){
return this['pushStack'](_0xf8359a(this,_0x597797||[],!0x1));

},'not':function(_0x3e2f19){
return this['pushStack'](_0xf8359a(this,_0x3e2f19||[],!0x0));

},'is':function(_0x376a36){
return!!_0xf8359a(this,'string'==typeof _0x376a36&&_0x2f79df['test'](_0x376a36)?_0x18a05e(_0x376a36):_0x376a36||[],!0x1)['length'];

}
});
var _0x5115d5,_0x33d0e6=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x18a05e['fn']['init']=function(_0x3cdf09,_0xd0d463,_0x30ca66){
var _0x1da68f,_0x1217e0;
if(!_0x3cdf09)return this;
if(_0x30ca66=_0x30ca66||_0x5115d5,'string'==typeof _0x3cdf09){
if(_0x1da68f='<'===_0x3cdf09[0x0]&&'>'===_0x3cdf09[_0x3cdf09['length']-0x1]&&0x3<=_0x3cdf09['length']?[null,_0x3cdf09,null]:_0x33d0e6['exec'](_0x3cdf09),!_0x1da68f||!_0x1da68f[0x1]&&_0xd0d463)return!_0xd0d463||_0xd0d463['jquery']?(_0xd0d463||_0x30ca66)['find'](_0x3cdf09):this['constructor'](_0xd0d463)['find'](_0x3cdf09);
if(_0x1da68f[0x1]){
if(_0xd0d463=_0xd0d463 instanceof _0x18a05e?_0xd0d463[0x0]:_0xd0d463,_0x18a05e['merge'](this,_0x18a05e['parseHTML'](_0x1da68f[0x1],_0xd0d463&&_0xd0d463['nodeType']?_0xd0d463['ownerDocument']||_0xd0d463:_0x57d639,!0x0)),_0x35700a['test'](_0x1da68f[0x1])&&_0x18a05e['isPlainObject'](_0xd0d463))for(_0x1da68f in _0xd0d463)_0x18a05e['isFunction'](this[_0x1da68f])?this[_0x1da68f](_0xd0d463[_0x1da68f]):this['attr'](_0x1da68f,_0xd0d463[_0x1da68f]);
return this;

}return _0x1217e0=_0x57d639['getElementById'](_0x1da68f[0x2]),_0x1217e0&&(this[0x0]=_0x1217e0,this['length']=0x1),this;

}return _0x3cdf09['nodeType']?(this[0x0]=_0x3cdf09,this['length']=0x1,this):_0x18a05e['isFunction'](_0x3cdf09)?void 0x0!==_0x30ca66['ready']?_0x30ca66['ready'](_0x3cdf09):_0x3cdf09(_0x18a05e):_0x18a05e['makeArray'](_0x3cdf09,this);

})['prototype']=_0x18a05e['fn'];
_0x5115d5=_0x18a05e(_0x57d639);
var _0x449f61=/^(?:parents|prev(?:Until|All))/,_0x2bbeb1={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x18a05e['fn']['extend']({
'has':function(_0xb26319){
var _0x591cb9=_0x18a05e(_0xb26319,this),_0x8d7a50=_0x591cb9['length'];
return this['filter'](function(){
for(var _0x2f1ab9=0x0;
_0x2f1ab9<_0x8d7a50;
_0x2f1ab9++)if(_0x18a05e['contains'](this,_0x591cb9[_0x2f1ab9]))return!0x0;

});

},'closest':function(_0x23fbd3,_0x3189a4){
var _0x16582a,_0x26503e=0x0,_0xc373e2=this['length'],_0x167e0e=[],_0x21bc74='string'!=typeof _0x23fbd3&&_0x18a05e(_0x23fbd3);
if(!_0x2f79df['test'](_0x23fbd3))for(;
_0x26503e<_0xc373e2;
_0x26503e++)for(_0x16582a=this[_0x26503e];
_0x16582a&&_0x16582a!==_0x3189a4;
_0x16582a=_0x16582a['parentNode'])if(0xb>_0x16582a['nodeType']&&(_0x21bc74?-0x1<_0x21bc74['index'](_0x16582a):0x1===_0x16582a['nodeType']&&_0x18a05e['find']['matchesSelector'](_0x16582a,_0x23fbd3))){
_0x167e0e['push'](_0x16582a);
break;

}return this['pushStack'](0x1<_0x167e0e['length']?_0x18a05e['uniqueSort'](_0x167e0e):_0x167e0e);

},'index':function(_0x528c5a){
return _0x528c5a?'string'==typeof _0x528c5a?_0xa6a27e['call'](_0x18a05e(_0x528c5a),this[0x0]):_0xa6a27e['call'](this,_0x528c5a['jquery']?_0x528c5a[0x0]:_0x528c5a):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x53712a,_0x5c8fbe){
return this['pushStack'](_0x18a05e['uniqueSort'](_0x18a05e['merge'](this['get'](),_0x18a05e(_0x53712a,_0x5c8fbe))));

},'addBack':function(_0x5d6289){
return this['add'](null==_0x5d6289?this['prevObject']:this['prevObject']['filter'](_0x5d6289));

}
});
_0x18a05e['each']({
'parent':function(_0xbc314e){
return(_0xbc314e=_0xbc314e['parentNode'])&&0xb!==_0xbc314e['nodeType']?_0xbc314e:null;

},'parents':function(_0x27c67c){
return _0x5d8164(_0x27c67c,'parentNode');

},'parentsUntil':function(_0x5d86e4,_0xbe94a4,_0x126e9d){
return _0x5d8164(_0x5d86e4,'parentNode',_0x126e9d);

},'next':function(_0x120a78){
return _0x6c812b(_0x120a78,'nextSibling');

},'prev':function(_0x10b6d5){
return _0x6c812b(_0x10b6d5,'previousSibling');

},'nextAll':function(_0x48817c){
return _0x5d8164(_0x48817c,'nextSibling');

},'prevAll':function(_0x3a8c6c){
return _0x5d8164(_0x3a8c6c,'previousSibling');

},'nextUntil':function(_0x2bc066,_0x1c135d,_0x143602){
return _0x5d8164(_0x2bc066,'nextSibling',_0x143602);

},'prevUntil':function(_0x479d33,_0x2644dd,_0x1998c2){
return _0x5d8164(_0x479d33,'previousSibling',_0x1998c2);

},'siblings':function(_0x4ff228){
return _0x3f8aec((_0x4ff228['parentNode']||{

})['firstChild'],_0x4ff228);

},'children':function(_0x332cfd){
return _0x3f8aec(_0x332cfd['firstChild']);

},'contents':function(_0x3e02e2){
return _0x23b427(_0x3e02e2,'iframe')?_0x3e02e2['contentDocument']:(_0x23b427(_0x3e02e2,'template')&&(_0x3e02e2=_0x3e02e2['content']||_0x3e02e2),_0x18a05e['merge']([],_0x3e02e2['childNodes']));

}
},function(_0x164f4b,_0x457ff2){
_0x18a05e['fn'][_0x164f4b]=function(_0x16d788,_0x25a5a3){
var _0x50df63=_0x18a05e['map'](this,_0x457ff2,_0x16d788);
return'Until'!==_0x164f4b['slice'](-0x5)&&(_0x25a5a3=_0x16d788),_0x25a5a3&&'string'==typeof _0x25a5a3&&(_0x50df63=_0x18a05e['filter'](_0x25a5a3,_0x50df63)),0x1<this['length']&&(_0x2bbeb1[_0x164f4b]||_0x18a05e['uniqueSort'](_0x50df63),_0x449f61['test'](_0x164f4b)&&_0x50df63['reverse']()),this['pushStack'](_0x50df63);

};

});
var _0x2f68d1=/[^\x20\t\r\n\f]+/g;
_0x18a05e['Callbacks']=function(_0x4e59ed){
var _0x21b25f;
if('string'==typeof _0x4e59ed){
var _0x531232={

};
_0x21b25f=(_0x18a05e['each'](_0x4e59ed['match'](_0x2f68d1)||[],function(_0x1c89d1,_0x274e4c){
_0x531232[_0x274e4c]=!0x0;

}),_0x531232);

}else _0x21b25f=_0x18a05e['extend']({

},_0x4e59ed);
_0x4e59ed=_0x21b25f;
var _0x1e1b45,_0x4ec086,_0x1cb395,_0x290597,_0x428d80=[],_0xe238cf=[],_0x4d3f6e=-0x1,_0x505279=function(){
_0x290597=_0x290597||_0x4e59ed['once'];
for(_0x1cb395=_0x1e1b45=!0x0;
_0xe238cf['length'];
_0x4d3f6e=-0x1)for(_0x4ec086=_0xe238cf['shift']();
++_0x4d3f6e<_0x428d80['length'];
)!0x1===_0x428d80[_0x4d3f6e]['apply'](_0x4ec086[0x0],_0x4ec086[0x1])&&_0x4e59ed['stopOnFalse']&&(_0x4d3f6e=_0x428d80['length'],_0x4ec086=!0x1);
_0x4e59ed['memory']||(_0x4ec086=!0x1);
_0x1e1b45=!0x1;
_0x290597&&(_0x428d80=_0x4ec086?[]:'');

},_0x3b5acf={
'add':function(){
return _0x428d80&&(_0x4ec086&&!_0x1e1b45&&(_0x4d3f6e=_0x428d80['length']-0x1,_0xe238cf['push'](_0x4ec086)),function _0x345194(_0xb9bf8b){
_0x18a05e['each'](_0xb9bf8b,function(_0x2ec1b3,_0x4b8552){
_0x18a05e['isFunction'](_0x4b8552)?_0x4e59ed['unique']&&_0x3b5acf['has'](_0x4b8552)||_0x428d80['push'](_0x4b8552):_0x4b8552&&_0x4b8552['length']&&'string'!==_0x18a05e['type'](_0x4b8552)&&_0x345194(_0x4b8552);

});

}(arguments),_0x4ec086&&!_0x1e1b45&&_0x505279()),this;

},'remove':function(){
return _0x18a05e['each'](arguments,function(_0x3cecd2,_0x3ba32c){
for(var _0x3cddb8;
-0x1<(_0x3cddb8=_0x18a05e['inArray'](_0x3ba32c,_0x428d80,_0x3cddb8));
)_0x428d80['splice'](_0x3cddb8,0x1),_0x3cddb8<=_0x4d3f6e&&_0x4d3f6e--;

}),this;

},'has':function(_0x49db8b){
return _0x49db8b?-0x1<_0x18a05e['inArray'](_0x49db8b,_0x428d80):0x0<_0x428d80['length'];

},'empty':function(){
return _0x428d80&&(_0x428d80=[]),this;

},'disable':function(){
return _0x290597=_0xe238cf=[],_0x428d80=_0x4ec086='',this;

},'disabled':function(){
return!_0x428d80;

},'lock':function(){
return _0x290597=_0xe238cf=[],_0x4ec086||_0x1e1b45||(_0x428d80=_0x4ec086=''),this;

},'locked':function(){
return!!_0x290597;

},'fireWith':function(_0x365fa6,_0x3286a3){
return _0x290597||(_0x3286a3=_0x3286a3||[],_0x3286a3=[_0x365fa6,_0x3286a3['slice']?_0x3286a3['slice']():_0x3286a3],_0xe238cf['push'](_0x3286a3),_0x1e1b45||_0x505279()),this;

},'fire':function(){
return _0x3b5acf['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x1cb395;

}
};
return _0x3b5acf;

};
_0x18a05e['extend']({
'Deferred':function(_0x4b685d){
var _0x1176b5=[['notify','progress',_0x18a05e['Callbacks']('memory'),_0x18a05e['Callbacks']('memory'),0x2],['resolve','done',_0x18a05e['Callbacks']('once\x20memory'),_0x18a05e['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x18a05e['Callbacks']('once\x20memory'),_0x18a05e['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2e5abb='pending',_0x181f9e={
'state':function(){
return _0x2e5abb;

},'always':function(){
return _0x4a4328['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x7af3db){
return _0x181f9e['then'](null,_0x7af3db);

},'pipe':function(){
var _0x4fdbaa=arguments;
return _0x18a05e['Deferred'](function(_0x2a0f6a){
_0x18a05e['each'](_0x1176b5,function(_0xe278f7,_0x352fbb){
var _0x120082=_0x18a05e['isFunction'](_0x4fdbaa[_0x352fbb[0x4]])&&_0x4fdbaa[_0x352fbb[0x4]];
_0x4a4328[_0x352fbb[0x1]](function(){
var _0x50cf54=_0x120082&&_0x120082['apply'](this,arguments);
_0x50cf54&&_0x18a05e['isFunction'](_0x50cf54['promise'])?_0x50cf54['promise']()['progress'](_0x2a0f6a['notify'])['done'](_0x2a0f6a['resolve'])['fail'](_0x2a0f6a['reject']):_0x2a0f6a[_0x352fbb[0x0]+'With'](this,_0x120082?[_0x50cf54]:arguments);

});

});
_0x4fdbaa=null;

})['promise']();

},'then':function(_0x493cf4,_0x23704d,_0xdaae3){
function _0x1716c5(_0x49dd5f,_0x4ab19f,_0x110404,_0x4e1319){
return function(){
var _0x39a3ae=this,_0x463fe3=arguments,_0x39da3c=function(){
var _0xf4c81c,_0x3f52fd;
if(!(_0x49dd5f<_0x306948)){
if(_0xf4c81c=_0x110404['apply'](_0x39a3ae,_0x463fe3),_0xf4c81c===_0x4ab19f['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x3f52fd=_0xf4c81c&&('object'==typeof _0xf4c81c||'function'==typeof _0xf4c81c)&&_0xf4c81c['then'];
_0x18a05e['isFunction'](_0x3f52fd)?_0x4e1319?_0x3f52fd['call'](_0xf4c81c,_0x1716c5(_0x306948,_0x4ab19f,_0x11ee89,_0x4e1319),_0x1716c5(_0x306948,_0x4ab19f,_0x3b79f4,_0x4e1319)):(_0x306948++,_0x3f52fd['call'](_0xf4c81c,_0x1716c5(_0x306948,_0x4ab19f,_0x11ee89,_0x4e1319),_0x1716c5(_0x306948,_0x4ab19f,_0x3b79f4,_0x4e1319),_0x1716c5(_0x306948,_0x4ab19f,_0x11ee89,_0x4ab19f['notifyWith']))):(_0x110404!==_0x11ee89&&(_0x39a3ae=void 0x0,_0x463fe3=[_0xf4c81c]),(_0x4e1319||_0x4ab19f['resolveWith'])(_0x39a3ae,_0x463fe3));

}
},_0x4388b8=_0x4e1319?_0x39da3c:function(){
try{
_0x39da3c();

}catch(_0x183243){
_0x18a05e['Deferred']['exceptionHook']&&_0x18a05e['Deferred']['exceptionHook'](_0x183243,_0x4388b8['stackTrace']),_0x49dd5f+0x1>=_0x306948&&(_0x110404!==_0x3b79f4&&(_0x39a3ae=void 0x0,_0x463fe3=[_0x183243]),_0x4ab19f['rejectWith'](_0x39a3ae,_0x463fe3));

}
};
_0x49dd5f?_0x4388b8():(_0x18a05e['Deferred']['getStackHook']&&(_0x4388b8['stackTrace']=_0x18a05e['Deferred']['getStackHook']()),_0x3f5d3a['setTimeout'](_0x4388b8));

};

}var _0x306948=0x0;
return _0x18a05e['Deferred'](function(_0x438410){
_0x1176b5[0x0][0x3]['add'](_0x1716c5(0x0,_0x438410,_0x18a05e['isFunction'](_0xdaae3)?_0xdaae3:_0x11ee89,_0x438410['notifyWith']));
_0x1176b5[0x1][0x3]['add'](_0x1716c5(0x0,_0x438410,_0x18a05e['isFunction'](_0x493cf4)?_0x493cf4:_0x11ee89));
_0x1176b5[0x2][0x3]['add'](_0x1716c5(0x0,_0x438410,_0x18a05e['isFunction'](_0x23704d)?_0x23704d:_0x3b79f4));

})['promise']();

},'promise':function(_0x595370){
return null!=_0x595370?_0x18a05e['extend'](_0x595370,_0x181f9e):_0x181f9e;

}
},_0x4a4328={

};
return _0x18a05e['each'](_0x1176b5,function(_0x14dfec,_0x4beb85){
var _0x2c6316=_0x4beb85[0x2],_0x79f160=_0x4beb85[0x5];
_0x181f9e[_0x4beb85[0x1]]=_0x2c6316['add'];
_0x79f160&&_0x2c6316['add'](function(){
_0x2e5abb=_0x79f160;

},_0x1176b5[0x3-_0x14dfec][0x2]['disable'],_0x1176b5[0x0][0x2]['lock']);
_0x2c6316['add'](_0x4beb85[0x3]['fire']);
_0x4a4328[_0x4beb85[0x0]]=function(){
return _0x4a4328[_0x4beb85[0x0]+'With'](this===_0x4a4328?void 0x0:this,arguments),this;

};
_0x4a4328[_0x4beb85[0x0]+'With']=_0x2c6316['fireWith'];

}),_0x181f9e['promise'](_0x4a4328),_0x4b685d&&_0x4b685d['call'](_0x4a4328,_0x4a4328),_0x4a4328;

},'when':function(_0x3a5c26){
var _0x2421f7=arguments['length'],_0x563ca7=_0x2421f7,_0x414848=Array(_0x563ca7),_0x3aed1b=_0x176357['call'](arguments),_0x3dfe08=_0x18a05e['Deferred'](),_0x29d85e=function(_0x419251){
return function(_0x457ba7){
_0x414848[_0x419251]=this;
_0x3aed1b[_0x419251]=0x1<arguments['length']?_0x176357['call'](arguments):_0x457ba7;
--_0x2421f7||_0x3dfe08['resolveWith'](_0x414848,_0x3aed1b);

};

};
if(0x1>=_0x2421f7&&(_0x2b8917(_0x3a5c26,_0x3dfe08['done'](_0x29d85e(_0x563ca7))['resolve'],_0x3dfe08['reject'],!_0x2421f7),'pending'===_0x3dfe08['state']()||_0x18a05e['isFunction'](_0x3aed1b[_0x563ca7]&&_0x3aed1b[_0x563ca7]['then'])))return _0x3dfe08['then']();
for(;
_0x563ca7--;
)_0x2b8917(_0x3aed1b[_0x563ca7],_0x29d85e(_0x563ca7),_0x3dfe08['reject']);
return _0x3dfe08['promise']();

}
});
var _0x184426=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x18a05e['Deferred']['exceptionHook']=function(_0x17f5dc,_0x160de7){
_0x3f5d3a['console']&&_0x3f5d3a['console']['warn']&&_0x17f5dc&&_0x184426['test'](_0x17f5dc['name'])&&_0x3f5d3a['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x17f5dc['message'],_0x17f5dc['stack'],_0x160de7);

};
_0x18a05e['readyException']=function(_0x3f2a7f){
_0x3f5d3a['setTimeout'](function(){
throw _0x3f2a7f;

});

};
var _0x273d53=_0x18a05e['Deferred']();
_0x18a05e['fn']['ready']=function(_0x53ee77){
return _0x273d53['then'](_0x53ee77)['catch'](function(_0x13226d){
_0x18a05e['readyException'](_0x13226d);

}),this;

};
_0x18a05e['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x19b03f){
(!0x0===_0x19b03f?--_0x18a05e['readyWait']:_0x18a05e['isReady'])||(_0x18a05e['isReady']=!0x0,!0x0!==_0x19b03f&&0x0<--_0x18a05e['readyWait']||_0x273d53['resolveWith'](_0x57d639,[_0x18a05e]));

}
});
_0x18a05e['ready']['then']=_0x273d53['then'];
'complete'===_0x57d639['readyState']||'loading'!==_0x57d639['readyState']&&!_0x57d639['documentElement']['doScroll']?_0x3f5d3a['setTimeout'](_0x18a05e['ready']):(_0x57d639['addEventListener']('DOMContentLoaded',_0x4459c6),_0x3f5d3a['addEventListener']('load',_0x4459c6));
var _0x11d255=function(_0x130411,_0x40d36c,_0x579e32,_0x326047,_0x31be2c,_0x465f50,_0x2b366c){
var _0x4bbc99=0x0,_0x41e48c=_0x130411['length'],_0x733384=null==_0x579e32;
if('object'===_0x18a05e['type'](_0x579e32))for(_0x4bbc99 in(_0x31be2c=!0x0,_0x579e32))_0x11d255(_0x130411,_0x40d36c,_0x4bbc99,_0x579e32[_0x4bbc99],!0x0,_0x465f50,_0x2b366c);
else if(void 0x0!==_0x326047&&(_0x31be2c=!0x0,_0x18a05e['isFunction'](_0x326047)||(_0x2b366c=!0x0),_0x733384&&(_0x2b366c?(_0x40d36c['call'](_0x130411,_0x326047),_0x40d36c=null):(_0x733384=_0x40d36c,_0x40d36c=function(_0x2ff57b,_0x253a4d,_0xfb9143){
return _0x733384['call'](_0x18a05e(_0x2ff57b),_0xfb9143);

})),_0x40d36c))for(;
_0x4bbc99<_0x41e48c;
_0x4bbc99++)_0x40d36c(_0x130411[_0x4bbc99],_0x579e32,_0x2b366c?_0x326047:_0x326047['call'](_0x130411[_0x4bbc99],_0x4bbc99,_0x40d36c(_0x130411[_0x4bbc99],_0x579e32)));
return _0x31be2c?_0x130411:_0x733384?_0x40d36c['call'](_0x130411):_0x41e48c?_0x40d36c(_0x130411[0x0],_0x579e32):_0x465f50;

},_0x283319=function(_0xb40f84){
return 0x1===_0xb40f84['nodeType']||0x9===_0xb40f84['nodeType']||!+_0xb40f84['nodeType'];

};
_0xbf759f['uid']=0x1;
_0xbf759f['prototype']={
'cache':function(_0x155d8a){
var _0x491405=_0x155d8a[this['expando']];
return _0x491405||(_0x491405={

},_0x283319(_0x155d8a)&&(_0x155d8a['nodeType']?_0x155d8a[this['expando']]=_0x491405:Object['defineProperty'](_0x155d8a,this['expando'],{
'value':_0x491405,'configurable':!0x0
}))),_0x491405;

},'set':function(_0x59ddd7,_0x4d8957,_0x2563c8){
var _0x1fe754;
_0x59ddd7=this['cache'](_0x59ddd7);
if('string'==typeof _0x4d8957)_0x59ddd7[_0x18a05e['camelCase'](_0x4d8957)]=_0x2563c8;
else for(_0x1fe754 in _0x4d8957)_0x59ddd7[_0x18a05e['camelCase'](_0x1fe754)]=_0x4d8957[_0x1fe754];
return _0x59ddd7;

},'get':function(_0x47b8cc,_0x2443a4){
return void 0x0===_0x2443a4?this['cache'](_0x47b8cc):_0x47b8cc[this['expando']]&&_0x47b8cc[this['expando']][_0x18a05e['camelCase'](_0x2443a4)];

},'access':function(_0x170f71,_0x272b96,_0x5b5ceb){
return void 0x0===_0x272b96||_0x272b96&&'string'==typeof _0x272b96&&void 0x0===_0x5b5ceb?this['get'](_0x170f71,_0x272b96):(this['set'](_0x170f71,_0x272b96,_0x5b5ceb),void 0x0!==_0x5b5ceb?_0x5b5ceb:_0x272b96);

},'remove':function(_0x3af8ee,_0x1295a8){
var _0x54d4a5,_0x9666bf=_0x3af8ee[this['expando']];
if(void 0x0!==_0x9666bf){
if(void 0x0!==_0x1295a8){
Array['isArray'](_0x1295a8)?_0x1295a8=_0x1295a8['map'](_0x18a05e['camelCase']):(_0x1295a8=_0x18a05e['camelCase'](_0x1295a8),_0x1295a8=_0x1295a8 in _0x9666bf?[_0x1295a8]:_0x1295a8['match'](_0x2f68d1)||[]);
for(_0x54d4a5=_0x1295a8['length'];
_0x54d4a5--;
)delete _0x9666bf[_0x1295a8[_0x54d4a5]];

}(void 0x0===_0x1295a8||_0x18a05e['isEmptyObject'](_0x9666bf))&&(_0x3af8ee['nodeType']?_0x3af8ee[this['expando']]=void 0x0:delete _0x3af8ee[this['expando']]);

}
},'hasData':function(_0x49a892){
_0x49a892=_0x49a892[this['expando']];
return void 0x0!==_0x49a892&&!_0x18a05e['isEmptyObject'](_0x49a892);

}
};
var _0x271873=new _0xbf759f(),_0x2b9717=new _0xbf759f(),_0x44939d=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x4c541e=/[A-Z]/g;
_0x18a05e['extend']({
'hasData':function(_0x336b71){
return _0x2b9717['hasData'](_0x336b71)||_0x271873['hasData'](_0x336b71);

},'data':function(_0x3d5c07,_0x35c22b,_0x4bb41f){
return _0x2b9717['access'](_0x3d5c07,_0x35c22b,_0x4bb41f);

},'removeData':function(_0x41f399,_0x9fa477){
_0x2b9717['remove'](_0x41f399,_0x9fa477);

},'_data':function(_0x4e6f90,_0x37df79,_0xdfddc7){
return _0x271873['access'](_0x4e6f90,_0x37df79,_0xdfddc7);

},'_removeData':function(_0x4b8f42,_0x30c4ac){
_0x271873['remove'](_0x4b8f42,_0x30c4ac);

}
});
_0x18a05e['fn']['extend']({
'data':function(_0x1a8294,_0x44671d){
var _0x2e7109,_0x390d51,_0x39275c,_0x135918=this[0x0],_0x496295=_0x135918&&_0x135918['attributes'];
if(void 0x0===_0x1a8294){
if(this['length']&&(_0x39275c=_0x2b9717['get'](_0x135918),0x1===_0x135918['nodeType']&&!_0x271873['get'](_0x135918,'hasDataAttrs'))){
for(_0x2e7109=_0x496295['length'];
_0x2e7109--;
)_0x496295[_0x2e7109]&&(_0x390d51=_0x496295[_0x2e7109]['name'],0x0===_0x390d51['indexOf']('data-')&&(_0x390d51=_0x18a05e['camelCase'](_0x390d51['slice'](0x5)),_0x3190f7(_0x135918,_0x390d51,_0x39275c[_0x390d51])));
_0x271873['set'](_0x135918,'hasDataAttrs',!0x0);

}return _0x39275c;

}return'object'==typeof _0x1a8294?this['each'](function(){
_0x2b9717['set'](this,_0x1a8294);

}):_0x11d255(this,function(_0x26a6db){
var _0x289f54;
if(_0x135918&&void 0x0===_0x26a6db){
if((_0x289f54=_0x2b9717['get'](_0x135918,_0x1a8294),void 0x0!==_0x289f54)||(_0x289f54=_0x3190f7(_0x135918,_0x1a8294),void 0x0!==_0x289f54))return _0x289f54;

}else this['each'](function(){
_0x2b9717['set'](this,_0x1a8294,_0x26a6db);

});

},null,_0x44671d,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x4c9ed1){
return this['each'](function(){
_0x2b9717['remove'](this,_0x4c9ed1);

});

}
});
_0x18a05e['extend']({
'queue':function(_0x56829d,_0x5c1909,_0x582ad3){
var _0x27d8df;
if(_0x56829d)return _0x5c1909=(_0x5c1909||'fx')+'queue',_0x27d8df=_0x271873['get'](_0x56829d,_0x5c1909),_0x582ad3&&(!_0x27d8df||Array['isArray'](_0x582ad3)?_0x27d8df=_0x271873['access'](_0x56829d,_0x5c1909,_0x18a05e['makeArray'](_0x582ad3)):_0x27d8df['push'](_0x582ad3)),_0x27d8df||[];

},'dequeue':function(_0x433a70,_0x3409d6){
_0x3409d6=_0x3409d6||'fx';
var _0x50c5dd=_0x18a05e['queue'](_0x433a70,_0x3409d6),_0x119c45=_0x50c5dd['length'],_0x8b6a43=_0x50c5dd['shift'](),_0x101a63=_0x18a05e['_queueHooks'](_0x433a70,_0x3409d6),_0x4b6cbd=function(){
_0x18a05e['dequeue'](_0x433a70,_0x3409d6);

};
'inprogress'===_0x8b6a43&&(_0x8b6a43=_0x50c5dd['shift'](),_0x119c45--);
_0x8b6a43&&('fx'===_0x3409d6&&_0x50c5dd['unshift']('inprogress'),delete _0x101a63['stop'],_0x8b6a43['call'](_0x433a70,_0x4b6cbd,_0x101a63));
!_0x119c45&&_0x101a63&&_0x101a63['empty']['fire']();

},'_queueHooks':function(_0x311bfb,_0x2f2e89){
var _0x341fa3=_0x2f2e89+'queueHooks';
return _0x271873['get'](_0x311bfb,_0x341fa3)||_0x271873['access'](_0x311bfb,_0x341fa3,{
'empty':_0x18a05e['Callbacks']('once\x20memory')['add'](function(){
_0x271873['remove'](_0x311bfb,[_0x2f2e89+'queue',_0x341fa3]);

})
});

}
});
_0x18a05e['fn']['extend']({
'queue':function(_0x1bce30,_0x2450ca){
var _0x3a5545=0x2;
return'string'!=typeof _0x1bce30&&(_0x2450ca=_0x1bce30,_0x1bce30='fx',_0x3a5545--),arguments['length']<_0x3a5545?_0x18a05e['queue'](this[0x0],_0x1bce30):void 0x0===_0x2450ca?this:this['each'](function(){
var _0x4e60c0=_0x18a05e['queue'](this,_0x1bce30,_0x2450ca);
_0x18a05e['_queueHooks'](this,_0x1bce30);
'fx'===_0x1bce30&&'inprogress'!==_0x4e60c0[0x0]&&_0x18a05e['dequeue'](this,_0x1bce30);

});

},'dequeue':function(_0x2fbefd){
return this['each'](function(){
_0x18a05e['dequeue'](this,_0x2fbefd);

});

},'clearQueue':function(_0x2bb815){
return this['queue'](_0x2bb815||'fx',[]);

},'promise':function(_0x233a5b,_0x55ad18){
var _0x3933ce,_0x8746a5=0x1,_0x3d87b9=_0x18a05e['Deferred'](),_0x4a5c25=this,_0x155cd8=this['length'],_0x24af91=function(){
--_0x8746a5||_0x3d87b9['resolveWith'](_0x4a5c25,[_0x4a5c25]);

};
'string'!=typeof _0x233a5b&&(_0x55ad18=_0x233a5b,_0x233a5b=void 0x0);
for(_0x233a5b=_0x233a5b||'fx';
_0x155cd8--;
)(_0x3933ce=_0x271873['get'](_0x4a5c25[_0x155cd8],_0x233a5b+'queueHooks'))&&_0x3933ce['empty']&&(_0x8746a5++,_0x3933ce['empty']['add'](_0x24af91));
return _0x24af91(),_0x3d87b9['promise'](_0x55ad18);

}
});
var _0x170bbb=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x2a22fa=RegExp('^(?:([+-])=|)('+_0x170bbb+')([a-z%]*)$','i'),_0x3fa95f=['Top','Right','Bottom','Left'],_0x451856=function(_0x4cb620,_0x3a1614){
return _0x4cb620=_0x3a1614||_0x4cb620,'none'===_0x4cb620['style']['display']||''===_0x4cb620['style']['display']&&_0x18a05e['contains'](_0x4cb620['ownerDocument'],_0x4cb620)&&'none'===_0x18a05e['css'](_0x4cb620,'display');

},_0x5440bd=function(_0x122d99,_0x23c7a4,_0x35c2d6,_0x1d1931){
var _0x1fe122,_0x568457={

};
for(_0x1fe122 in _0x23c7a4)_0x568457[_0x1fe122]=_0x122d99['style'][_0x1fe122],_0x122d99['style'][_0x1fe122]=_0x23c7a4[_0x1fe122];
_0x35c2d6=_0x35c2d6['apply'](_0x122d99,_0x1d1931||[]);
for(_0x1fe122 in _0x23c7a4)_0x122d99['style'][_0x1fe122]=_0x568457[_0x1fe122];
return _0x35c2d6;

},_0x5f473d={

};
_0x18a05e['fn']['extend']({
'show':function(){
return _0x240f9b(this,!0x0);

},'hide':function(){
return _0x240f9b(this);

},'toggle':function(_0x355eea){
return'boolean'==typeof _0x355eea?_0x355eea?this['show']():this['hide']():this['each'](function(){
_0x451856(this)?_0x18a05e(this)['show']():_0x18a05e(this)['hide']();

});

}
});
var _0x27496f=/^(?:checkbox|radio)$/i,_0x11ba24=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x12e4c7=/^$|\/(?:java|ecma)script/i,_0x58c729={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x58c729['optgroup']=_0x58c729['option'];
_0x58c729['tbody']=_0x58c729['tfoot']=_0x58c729['colgroup']=_0x58c729['caption']=_0x58c729['thead'];
_0x58c729['th']=_0x58c729['td'];
var _0x1d0e78=/<|&#?\w+;
/,_0x16d13e=_0x57d639['createDocumentFragment']()['appendChild'](_0x57d639['createElement']('div')),_0x4cf8a5=_0x57d639['createElement']('input');
_0x4cf8a5['setAttribute']('type','radio');
_0x4cf8a5['setAttribute']('checked','checked');
_0x4cf8a5['setAttribute']('name','t');
_0x16d13e['appendChild'](_0x4cf8a5);
_0x77fbf6['checkClone']=_0x16d13e['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x16d13e['innerHTML']='<textarea>x</textarea>';
_0x77fbf6['noCloneChecked']=!!_0x16d13e['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x3c8455=_0x57d639['documentElement'],_0x18c9bc=/^key/,_0x3069f2=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x436bc1=/^([^.]*)(?:\.(.+)|)/;
_0x18a05e['event']={
'global':{

},'add':function(_0x575914,_0x36ed70,_0x17fc85,_0x530efe,_0x23aed7){
var _0x18db58,_0x11dc3a,_0x347dde,_0x44fe31,_0x4e9ac3,_0x314050,_0xcc9938,_0x2fa886,_0x2b6f12,_0x31b21d;
if(_0x4e9ac3=_0x271873['get'](_0x575914)){
_0x17fc85['handler']&&(_0x18db58=_0x17fc85,_0x17fc85=_0x18db58['handler'],_0x23aed7=_0x18db58['selector']);
_0x23aed7&&_0x18a05e['find']['matchesSelector'](_0x3c8455,_0x23aed7);
_0x17fc85['guid']||(_0x17fc85['guid']=_0x18a05e['guid']++);
(_0x44fe31=_0x4e9ac3['events'])||(_0x44fe31=_0x4e9ac3['events']={

});
(_0x11dc3a=_0x4e9ac3['handle'])||(_0x11dc3a=_0x4e9ac3['handle']=function(_0x57b5b7){
return'undefined'!=typeof _0x18a05e&&_0x18a05e['event']['triggered']!==_0x57b5b7['type']?_0x18a05e['event']['dispatch']['apply'](_0x575914,arguments):void 0x0;

});
_0x36ed70=(_0x36ed70||'')['match'](_0x2f68d1)||[''];
for(_0x4e9ac3=_0x36ed70['length'];
_0x4e9ac3--;
)_0x347dde=_0x436bc1['exec'](_0x36ed70[_0x4e9ac3])||[],_0x2b6f12=_0x31b21d=_0x347dde[0x1],_0x347dde=(_0x347dde[0x2]||'')['split']('.')['sort'](),_0x2b6f12&&(_0xcc9938=_0x18a05e['event']['special'][_0x2b6f12]||{

},_0x2b6f12=(_0x23aed7?_0xcc9938['delegateType']:_0xcc9938['bindType'])||_0x2b6f12,_0xcc9938=_0x18a05e['event']['special'][_0x2b6f12]||{

},_0x314050=_0x18a05e['extend']({
'type':_0x2b6f12,'origType':_0x31b21d,'data':_0x530efe,'handler':_0x17fc85,'guid':_0x17fc85['guid'],'selector':_0x23aed7,'needsContext':_0x23aed7&&_0x18a05e['expr']['match']['needsContext']['test'](_0x23aed7),'namespace':_0x347dde['join']('.')
},_0x18db58),(_0x2fa886=_0x44fe31[_0x2b6f12])||(_0x2fa886=_0x44fe31[_0x2b6f12]=[],_0x2fa886['delegateCount']=0x0,_0xcc9938['setup']&&!0x1!==_0xcc9938['setup']['call'](_0x575914,_0x530efe,_0x347dde,_0x11dc3a)||_0x575914['addEventListener']&&_0x575914['addEventListener'](_0x2b6f12,_0x11dc3a)),_0xcc9938['add']&&(_0xcc9938['add']['call'](_0x575914,_0x314050),_0x314050['handler']['guid']||(_0x314050['handler']['guid']=_0x17fc85['guid'])),_0x23aed7?_0x2fa886['splice'](_0x2fa886['delegateCount']++,0x0,_0x314050):_0x2fa886['push'](_0x314050),_0x18a05e['event']['global'][_0x2b6f12]=!0x0);

}
},'remove':function(_0x4c9f94,_0x3a090b,_0x3fea23,_0x3fd1bf,_0x3a1a29){
var _0x243dd6,_0x46f72a,_0x271416,_0x5b1b36,_0x19e895,_0xe8fe34,_0x472d12,_0x3a89fe,_0x51dd54,_0x4c1d1a,_0x3f445d,_0xdb1e71=_0x271873['hasData'](_0x4c9f94)&&_0x271873['get'](_0x4c9f94);
if(_0xdb1e71&&(_0x5b1b36=_0xdb1e71['events'])){
_0x3a090b=(_0x3a090b||'')['match'](_0x2f68d1)||[''];
for(_0x19e895=_0x3a090b['length'];
_0x19e895--;
)if(_0x271416=_0x436bc1['exec'](_0x3a090b[_0x19e895])||[],_0x51dd54=_0x3f445d=_0x271416[0x1],_0x4c1d1a=(_0x271416[0x2]||'')['split']('.')['sort'](),_0x51dd54){
_0x472d12=_0x18a05e['event']['special'][_0x51dd54]||{

};
_0x51dd54=(_0x3fd1bf?_0x472d12['delegateType']:_0x472d12['bindType'])||_0x51dd54;
_0x3a89fe=_0x5b1b36[_0x51dd54]||[];
_0x271416=_0x271416[0x2]&&RegExp('(^|\x5c.)'+_0x4c1d1a['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x46f72a=_0x243dd6=_0x3a89fe['length'];
_0x243dd6--;
)_0xe8fe34=_0x3a89fe[_0x243dd6],!_0x3a1a29&&_0x3f445d!==_0xe8fe34['origType']||_0x3fea23&&_0x3fea23['guid']!==_0xe8fe34['guid']||_0x271416&&!_0x271416['test'](_0xe8fe34['namespace'])||_0x3fd1bf&&_0x3fd1bf!==_0xe8fe34['selector']&&('**'!==_0x3fd1bf||!_0xe8fe34['selector'])||(_0x3a89fe['splice'](_0x243dd6,0x1),_0xe8fe34['selector']&&_0x3a89fe['delegateCount']--,_0x472d12['remove']&&_0x472d12['remove']['call'](_0x4c9f94,_0xe8fe34));
_0x46f72a&&!_0x3a89fe['length']&&(_0x472d12['teardown']&&!0x1!==_0x472d12['teardown']['call'](_0x4c9f94,_0x4c1d1a,_0xdb1e71['handle'])||_0x18a05e['removeEvent'](_0x4c9f94,_0x51dd54,_0xdb1e71['handle']),delete _0x5b1b36[_0x51dd54]);

}else for(_0x51dd54 in _0x5b1b36)_0x18a05e['event']['remove'](_0x4c9f94,_0x51dd54+_0x3a090b[_0x19e895],_0x3fea23,_0x3fd1bf,!0x0);
_0x18a05e['isEmptyObject'](_0x5b1b36)&&_0x271873['remove'](_0x4c9f94,'handle\x20events');

}
},'dispatch':function(_0x2a001e){
var _0x1541dd=_0x18a05e['event']['fix'](_0x2a001e),_0x16e496,_0x21b204,_0x14b34a,_0x4ac6d4,_0x48bc0f,_0x2a2c17,_0x58eb19=Array(arguments['length']);
_0x21b204=(_0x271873['get'](this,'events')||{

})[_0x1541dd['type']]||[];
var _0x1f7a81=_0x18a05e['event']['special'][_0x1541dd['type']]||{

};
_0x58eb19[0x0]=_0x1541dd;
for(_0x16e496=0x1;
_0x16e496<arguments['length'];
_0x16e496++)_0x58eb19[_0x16e496]=arguments[_0x16e496];
if(_0x1541dd['delegateTarget']=this,!_0x1f7a81['preDispatch']||!0x1!==_0x1f7a81['preDispatch']['call'](this,_0x1541dd)){
_0x2a2c17=_0x18a05e['event']['handlers']['call'](this,_0x1541dd,_0x21b204);
for(_0x16e496=0x0;
(_0x4ac6d4=_0x2a2c17[_0x16e496++])&&!_0x1541dd['isPropagationStopped']();
){
_0x1541dd['currentTarget']=_0x4ac6d4['elem'];
for(_0x21b204=0x0;
(_0x48bc0f=_0x4ac6d4['handlers'][_0x21b204++])&&!_0x1541dd['isImmediatePropagationStopped']();
)_0x1541dd['rnamespace']&&!_0x1541dd['rnamespace']['test'](_0x48bc0f['namespace'])||(_0x1541dd['handleObj']=_0x48bc0f,_0x1541dd['data']=_0x48bc0f['data'],_0x14b34a=((_0x18a05e['event']['special'][_0x48bc0f['origType']]||{

})['handle']||_0x48bc0f['handler'])['apply'](_0x4ac6d4['elem'],_0x58eb19),void 0x0!==_0x14b34a&&!0x1===(_0x1541dd['result']=_0x14b34a)&&(_0x1541dd['preventDefault'](),_0x1541dd['stopPropagation']()));

}return _0x1f7a81['postDispatch']&&_0x1f7a81['postDispatch']['call'](this,_0x1541dd),_0x1541dd['result'];

}
},'handlers':function(_0x27c7a5,_0x19d353){
var _0x596b36,_0x39ee16,_0x7029f3,_0x33747d,_0x555d61,_0x222845=[],_0x2a446b=_0x19d353['delegateCount'],_0x165e59=_0x27c7a5['target'];
if(_0x2a446b&&_0x165e59['nodeType']&&!('click'===_0x27c7a5['type']&&0x1<=_0x27c7a5['button']))for(;
_0x165e59!==this;
_0x165e59=_0x165e59['parentNode']||this)if(0x1===_0x165e59['nodeType']&&('click'!==_0x27c7a5['type']||!0x0!==_0x165e59['disabled'])){
_0x33747d=[];
_0x555d61={

};
for(_0x596b36=0x0;
_0x596b36<_0x2a446b;
_0x596b36++)_0x39ee16=_0x19d353[_0x596b36],_0x7029f3=_0x39ee16['selector']+'\x20',void 0x0===_0x555d61[_0x7029f3]&&(_0x555d61[_0x7029f3]=_0x39ee16['needsContext']?-0x1<_0x18a05e(_0x7029f3,this)['index'](_0x165e59):_0x18a05e['find'](_0x7029f3,this,null,[_0x165e59])['length']),_0x555d61[_0x7029f3]&&_0x33747d['push'](_0x39ee16);
_0x33747d['length']&&_0x222845['push']({
'elem':_0x165e59,'handlers':_0x33747d
});

}return _0x165e59=this,_0x2a446b<_0x19d353['length']&&_0x222845['push']({
'elem':_0x165e59,'handlers':_0x19d353['slice'](_0x2a446b)
}),_0x222845;

},'addProp':function(_0x3675f7,_0x2078cf){
Object['defineProperty'](_0x18a05e['Event']['prototype'],_0x3675f7,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x18a05e['isFunction'](_0x2078cf)?function(){
if(this['originalEvent'])return _0x2078cf(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x3675f7];

},'set':function(_0x3e4e15){
Object['defineProperty'](this,_0x3675f7,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x3e4e15
});

}
});

},'fix':function(_0xabd765){
return _0xabd765[_0x18a05e['expando']]?_0xabd765:new _0x18a05e['Event'](_0xabd765);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x1046a0()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x1046a0()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x23b427(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x48c501){
return _0x23b427(_0x48c501['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0xb7643c){
void 0x0!==_0xb7643c['result']&&_0xb7643c['originalEvent']&&(_0xb7643c['originalEvent']['returnValue']=_0xb7643c['result']);

}
}
}
};
_0x18a05e['removeEvent']=function(_0x5239f6,_0x1dcf82,_0x4e8a65){
_0x5239f6['removeEventListener']&&_0x5239f6['removeEventListener'](_0x1dcf82,_0x4e8a65);

};
_0x18a05e['Event']=function(_0x157ef9,_0x46d49e){
return this instanceof _0x18a05e['Event']?(_0x157ef9&&_0x157ef9['type']?(this['originalEvent']=_0x157ef9,this['type']=_0x157ef9['type'],this['isDefaultPrevented']=_0x157ef9['defaultPrevented']||void 0x0===_0x157ef9['defaultPrevented']&&!0x1===_0x157ef9['returnValue']?_0x2b72b8:_0x52b2d0,this['target']=_0x157ef9['target']&&0x3===_0x157ef9['target']['nodeType']?_0x157ef9['target']['parentNode']:_0x157ef9['target'],this['currentTarget']=_0x157ef9['currentTarget'],this['relatedTarget']=_0x157ef9['relatedTarget']):this['type']=_0x157ef9,_0x46d49e&&_0x18a05e['extend'](this,_0x46d49e),this['timeStamp']=_0x157ef9&&_0x157ef9['timeStamp']||_0x18a05e['now'](),void(this[_0x18a05e['expando']]=!0x0)):new _0x18a05e['Event'](_0x157ef9,_0x46d49e);

};
_0x18a05e['Event']['prototype']={
'constructor':_0x18a05e['Event'],'isDefaultPrevented':_0x52b2d0,'isPropagationStopped':_0x52b2d0,'isImmediatePropagationStopped':_0x52b2d0,'isSimulated':!0x1,'preventDefault':function(){
var _0x56f88e=this['originalEvent'];
this['isDefaultPrevented']=_0x2b72b8;
_0x56f88e&&!this['isSimulated']&&_0x56f88e['preventDefault']();

},'stopPropagation':function(){
var _0x28e267=this['originalEvent'];
this['isPropagationStopped']=_0x2b72b8;
_0x28e267&&!this['isSimulated']&&_0x28e267['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x44eb0e=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x2b72b8;
_0x44eb0e&&!this['isSimulated']&&_0x44eb0e['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x18a05e['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x82f897){
var _0x220f91=_0x82f897['button'];
return null==_0x82f897['which']&&_0x18c9bc['test'](_0x82f897['type'])?null!=_0x82f897['charCode']?_0x82f897['charCode']:_0x82f897['keyCode']:!_0x82f897['which']&&void 0x0!==_0x220f91&&_0x3069f2['test'](_0x82f897['type'])?0x1&_0x220f91?0x1:0x2&_0x220f91?0x3:0x4&_0x220f91?0x2:0x0:_0x82f897['which'];

}
},_0x18a05e['event']['addProp']);
_0x18a05e['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x2c35fa,_0x585df6){
_0x18a05e['event']['special'][_0x2c35fa]={
'delegateType':_0x585df6,'bindType':_0x585df6,'handle':function(_0x2d656a){
var _0x4ef1f8,_0x184199=_0x2d656a['relatedTarget'],_0x164cbb=_0x2d656a['handleObj'];
return _0x184199&&(_0x184199===this||_0x18a05e['contains'](this,_0x184199))||(_0x2d656a['type']=_0x164cbb['origType'],_0x4ef1f8=_0x164cbb['handler']['apply'](this,arguments),_0x2d656a['type']=_0x585df6),_0x4ef1f8;

}
};

});
_0x18a05e['fn']['extend']({
'on':function(_0x1707b0,_0x4cf1d0,_0x8a8fd0,_0x232782){
return _0x2997a0(this,_0x1707b0,_0x4cf1d0,_0x8a8fd0,_0x232782);

},'one':function(_0xa4ea7e,_0x477e1a,_0x41c036,_0x4bf030){
return _0x2997a0(this,_0xa4ea7e,_0x477e1a,_0x41c036,_0x4bf030,0x1);

},'off':function(_0x127cc0,_0x33bc37,_0x3965ab){
var _0x2e0c7d,_0x3ba13d;
if(_0x127cc0&&_0x127cc0['preventDefault']&&_0x127cc0['handleObj'])return _0x2e0c7d=_0x127cc0['handleObj'],_0x18a05e(_0x127cc0['delegateTarget'])['off'](_0x2e0c7d['namespace']?_0x2e0c7d['origType']+'.'+_0x2e0c7d['namespace']:_0x2e0c7d['origType'],_0x2e0c7d['selector'],_0x2e0c7d['handler']),this;
if('object'==typeof _0x127cc0){
for(_0x3ba13d in _0x127cc0)this['off'](_0x3ba13d,_0x33bc37,_0x127cc0[_0x3ba13d]);
return this;

}return!0x1!==_0x33bc37&&'function'!=typeof _0x33bc37||(_0x3965ab=_0x33bc37,_0x33bc37=void 0x0),!0x1===_0x3965ab&&(_0x3965ab=_0x52b2d0),this['each'](function(){
_0x18a05e['event']['remove'](this,_0x127cc0,_0x3965ab,_0x33bc37);

});

}
});
var _0x3e204c=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x167df7=/<script|<style|<link/i,_0x360b85=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x4024b9=/^true\/(.*)/,_0x436f6b=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x18a05e['extend']({
'htmlPrefilter':function(_0x14e117){
return _0x14e117['replace'](_0x3e204c,'<$1></$2>');

},'clone':function(_0x37c376,_0x20b105,_0xf5a01){
var _0xf61b52,_0x302113,_0x5bd381,_0x5941a2,_0x1f7620=_0x37c376['cloneNode'](!0x0),_0x5ebe36=_0x18a05e['contains'](_0x37c376['ownerDocument'],_0x37c376);
if(!_0x77fbf6['noCloneChecked']&&!(0x1!==_0x37c376['nodeType']&&0xb!==_0x37c376['nodeType']||_0x18a05e['isXMLDoc'](_0x37c376))){
_0x5941a2=_0x164f2d(_0x1f7620);
_0x5bd381=_0x164f2d(_0x37c376);
_0xf61b52=0x0;
for(_0x302113=_0x5bd381['length'];
_0xf61b52<_0x302113;
_0xf61b52++){
var _0x1efe73=_0x5bd381[_0xf61b52],_0x589832=_0x5941a2[_0xf61b52],_0x5ad7c8=_0x589832['nodeName']['toLowerCase']();
'input'===_0x5ad7c8&&_0x27496f['test'](_0x1efe73['type'])?_0x589832['checked']=_0x1efe73['checked']:'input'!==_0x5ad7c8&&'textarea'!==_0x5ad7c8||(_0x589832['defaultValue']=_0x1efe73['defaultValue']);

}
}if(_0x20b105)if(_0xf5a01){
_0x5bd381=_0x5bd381||_0x164f2d(_0x37c376);
_0x5941a2=_0x5941a2||_0x164f2d(_0x1f7620);
_0xf61b52=0x0;
for(_0x302113=_0x5bd381['length'];
_0xf61b52<_0x302113;
_0xf61b52++)_0x27806f(_0x5bd381[_0xf61b52],_0x5941a2[_0xf61b52]);

}else _0x27806f(_0x37c376,_0x1f7620);
return _0x5941a2=_0x164f2d(_0x1f7620,'script'),0x0<_0x5941a2['length']&&_0x19292d(_0x5941a2,!_0x5ebe36&&_0x164f2d(_0x37c376,'script')),_0x1f7620;

},'cleanData':function(_0x2d7722){
for(var _0x37c6b8,_0x40e59f,_0x4ef686,_0x1a973b=_0x18a05e['event']['special'],_0x439da5=0x0;
void 0x0!==(_0x40e59f=_0x2d7722[_0x439da5]);
_0x439da5++)if(_0x283319(_0x40e59f)){
if(_0x37c6b8=_0x40e59f[_0x271873['expando']]){
if(_0x37c6b8['events'])for(_0x4ef686 in _0x37c6b8['events'])_0x1a973b[_0x4ef686]?_0x18a05e['event']['remove'](_0x40e59f,_0x4ef686):_0x18a05e['removeEvent'](_0x40e59f,_0x4ef686,_0x37c6b8['handle']);
_0x40e59f[_0x271873['expando']]=void 0x0;

}_0x40e59f[_0x2b9717['expando']]&&(_0x40e59f[_0x2b9717['expando']]=void 0x0);

}
}
});
_0x18a05e['fn']['extend']({
'detach':function(_0x5e70b9){
return _0x4046e8(this,_0x5e70b9,!0x0);

},'remove':function(_0x3feb97){
return _0x4046e8(this,_0x3feb97);

},'text':function(_0x3c5127){
return _0x11d255(this,function(_0x49ceca){
return void 0x0===_0x49ceca?_0x18a05e['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x49ceca);

});

},null,_0x3c5127,arguments['length']);

},'append':function(){
return _0x27b38b(this,arguments,function(_0x723522){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x21a771(this,_0x723522)['appendChild'](_0x723522);

});

},'prepend':function(){
return _0x27b38b(this,arguments,function(_0x190f67){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x301326=_0x21a771(this,_0x190f67);
_0x301326['insertBefore'](_0x190f67,_0x301326['firstChild']);

}
});

},'before':function(){
return _0x27b38b(this,arguments,function(_0x1a1d89){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1a1d89,this);

});

},'after':function(){
return _0x27b38b(this,arguments,function(_0x453b9a){
this['parentNode']&&this['parentNode']['insertBefore'](_0x453b9a,this['nextSibling']);

});

},'empty':function(){
for(var _0x3365a5,_0x5ebcaa=0x0;
null!=(_0x3365a5=this[_0x5ebcaa]);
_0x5ebcaa++)0x1===_0x3365a5['nodeType']&&(_0x18a05e['cleanData'](_0x164f2d(_0x3365a5,!0x1)),_0x3365a5['textContent']='');
return this;

},'clone':function(_0x1073c1,_0x28d9a0){
return _0x1073c1=null!=_0x1073c1&&_0x1073c1,_0x28d9a0=null==_0x28d9a0?_0x1073c1:_0x28d9a0,this['map'](function(){
return _0x18a05e['clone'](this,_0x1073c1,_0x28d9a0);

});

},'html':function(_0xe795f2){
return _0x11d255(this,function(_0x151bad){
var _0x5e1ea7=this[0x0]||{

},_0x32ce13=0x0,_0x1f5d26=this['length'];
if(void 0x0===_0x151bad&&0x1===_0x5e1ea7['nodeType'])return _0x5e1ea7['innerHTML'];
if('string'==typeof _0x151bad&&!_0x167df7['test'](_0x151bad)&&!_0x58c729[(_0x11ba24['exec'](_0x151bad)||['',''])[0x1]['toLowerCase']()]){
_0x151bad=_0x18a05e['htmlPrefilter'](_0x151bad);
try{
for(;
_0x32ce13<_0x1f5d26;
_0x32ce13++)_0x5e1ea7=this[_0x32ce13]||{

},0x1===_0x5e1ea7['nodeType']&&(_0x18a05e['cleanData'](_0x164f2d(_0x5e1ea7,!0x1)),_0x5e1ea7['innerHTML']=_0x151bad);
_0x5e1ea7=0x0;

}catch(_0x5aa3b5){

}
}_0x5e1ea7&&this['empty']()['append'](_0x151bad);

},null,_0xe795f2,arguments['length']);

},'replaceWith':function(){
var _0x452d9d=[];
return _0x27b38b(this,arguments,function(_0x4dd107){
var _0x24ff2a=this['parentNode'];
0x0>_0x18a05e['inArray'](this,_0x452d9d)&&(_0x18a05e['cleanData'](_0x164f2d(this)),_0x24ff2a&&_0x24ff2a['replaceChild'](_0x4dd107,this));

},_0x452d9d);

}
});
_0x18a05e['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x221926,_0x12a1db){
_0x18a05e['fn'][_0x221926]=function(_0xc79848){
for(var _0x5e9c3c=[],_0x5b6606=_0x18a05e(_0xc79848),_0x8cacd8=_0x5b6606['length']-0x1,_0x33f5cd=0x0;
_0x33f5cd<=_0x8cacd8;
_0x33f5cd++)_0xc79848=_0x33f5cd===_0x8cacd8?this:this['clone'](!0x0),_0x18a05e(_0x5b6606[_0x33f5cd])[_0x12a1db](_0xc79848),_0x466974['apply'](_0x5e9c3c,_0xc79848['get']());
return this['pushStack'](_0x5e9c3c);

};

});
var _0x3f6ce8=/^margin/,_0x7f1e9b=RegExp('^('+_0x170bbb+')(?!px)[a-z%]+$','i'),_0x454e7b=function(_0x2cdd92){
var _0x3dd826=_0x2cdd92['ownerDocument']['defaultView'];
return _0x3dd826&&_0x3dd826['opener']||(_0x3dd826=_0x3f5d3a),_0x3dd826['getComputedStyle'](_0x2cdd92);

},_0x14aa09=function(){
if(_0x4826c3){
_0x4826c3['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x4826c3['innerHTML']='';
_0x3c8455['appendChild'](_0x45c1e4);
var _0x255253=_0x3f5d3a['getComputedStyle'](_0x4826c3);
_0xa8da9a='1%'!==_0x255253['top'];
_0x5ddbe6='2px'===_0x255253['marginLeft'];
_0xf54d1a='4px'===_0x255253['width'];
_0x4826c3['style']['marginRight']='50%';
_0x4ca895='4px'===_0x255253['marginRight'];
_0x3c8455['removeChild'](_0x45c1e4);
_0x4826c3=null;

}
},_0xa8da9a,_0xf54d1a,_0x4ca895,_0x5ddbe6,_0x45c1e4=_0x57d639['createElement']('div'),_0x4826c3=_0x57d639['createElement']('div');
_0x4826c3['style']&&(_0x4826c3['style']['backgroundClip']='content-box',_0x4826c3['cloneNode'](!0x0)['style']['backgroundClip']='',_0x77fbf6['clearCloneStyle']='content-box'===_0x4826c3['style']['backgroundClip'],_0x45c1e4['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x45c1e4['appendChild'](_0x4826c3),_0x18a05e['extend'](_0x77fbf6,{
'pixelPosition':function(){
return _0x14aa09(),_0xa8da9a;

},'boxSizingReliable':function(){
return _0x14aa09(),_0xf54d1a;

},'pixelMarginRight':function(){
return _0x14aa09(),_0x4ca895;

},'reliableMarginLeft':function(){
return _0x14aa09(),_0x5ddbe6;

}
}));
!0x0;
var _0x5c433f=/^(none|table(?!-c[ea]).+)/,_0x40aac1=/^--/,_0x3c4239={
'position':'absolute','visibility':'hidden','display':'block'
},_0x2f2eb2={
'letterSpacing':'0','fontWeight':'400'
},_0x17c0a8=['Webkit','Moz','ms'],_0x40ecd3=_0x57d639['createElement']('div')['style'];
_0x18a05e['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x3bedcc,_0x282c89){
if(_0x282c89){
var _0x4cb71b=_0x693ee(_0x3bedcc,'opacity');
return''===_0x4cb71b?'1':_0x4cb71b;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x43c06,_0x126f07,_0x411d90,_0x375565){
if(_0x43c06&&0x3!==_0x43c06['nodeType']&&0x8!==_0x43c06['nodeType']&&_0x43c06['style']){
var _0x3e0935,_0xdffaa6,_0x377045,_0x366aea=_0x18a05e['camelCase'](_0x126f07),_0x27e770=_0x40aac1['test'](_0x126f07),_0x54caab=_0x43c06['style'];
return _0x27e770||(_0x126f07=_0x2a3ee1(_0x366aea)),_0x377045=_0x18a05e['cssHooks'][_0x126f07]||_0x18a05e['cssHooks'][_0x366aea],void 0x0===_0x411d90?_0x377045&&'get'in _0x377045&&void 0x0!==(_0x3e0935=_0x377045['get'](_0x43c06,!0x1,_0x375565))?_0x3e0935:_0x54caab[_0x126f07]:(_0xdffaa6=typeof _0x411d90,'string'===_0xdffaa6&&(_0x3e0935=_0x2a22fa['exec'](_0x411d90))&&_0x3e0935[0x1]&&(_0x411d90=_0x32cf1c(_0x43c06,_0x126f07,_0x3e0935),_0xdffaa6='number'),null!=_0x411d90&&_0x411d90===_0x411d90&&('number'===_0xdffaa6&&(_0x411d90+=_0x3e0935&&_0x3e0935[0x3]||(_0x18a05e['cssNumber'][_0x366aea]?'':'px')),_0x77fbf6['clearCloneStyle']||''!==_0x411d90||0x0!==_0x126f07['indexOf']('background')||(_0x54caab[_0x126f07]='inherit'),_0x377045&&'set'in _0x377045&&void 0x0===(_0x411d90=_0x377045['set'](_0x43c06,_0x411d90,_0x375565))||(_0x27e770?_0x54caab['setProperty'](_0x126f07,_0x411d90):_0x54caab[_0x126f07]=_0x411d90)),void 0x0);

}
},'css':function(_0x3f93bd,_0x2ce21b,_0x21dc8b,_0x2c0449){
var _0x371b03,_0x3dbc9b,_0x5d6d05,_0x3bfe4e=_0x18a05e['camelCase'](_0x2ce21b);
return _0x40aac1['test'](_0x2ce21b)||(_0x2ce21b=_0x2a3ee1(_0x3bfe4e)),_0x5d6d05=_0x18a05e['cssHooks'][_0x2ce21b]||_0x18a05e['cssHooks'][_0x3bfe4e],_0x5d6d05&&'get'in _0x5d6d05&&(_0x371b03=_0x5d6d05['get'](_0x3f93bd,!0x0,_0x21dc8b)),void 0x0===_0x371b03&&(_0x371b03=_0x693ee(_0x3f93bd,_0x2ce21b,_0x2c0449)),'normal'===_0x371b03&&_0x2ce21b in _0x2f2eb2&&(_0x371b03=_0x2f2eb2[_0x2ce21b]),''===_0x21dc8b||_0x21dc8b?(_0x3dbc9b=parseFloat(_0x371b03),!0x0===_0x21dc8b||isFinite(_0x3dbc9b)?_0x3dbc9b||0x0:_0x371b03):_0x371b03;

}
});
_0x18a05e['each'](['height','width'],function(_0x5c5ea8,_0x1cd4d8){
_0x18a05e['cssHooks'][_0x1cd4d8]={
'get':function(_0x3c689d,_0x25f1c3,_0x3d912b){
if(_0x25f1c3)return!_0x5c433f['test'](_0x18a05e['css'](_0x3c689d,'display'))||_0x3c689d['getClientRects']()['length']&&_0x3c689d['getBoundingClientRect']()['width']?_0x4b138c(_0x3c689d,_0x1cd4d8,_0x3d912b):_0x5440bd(_0x3c689d,_0x3c4239,function(){
return _0x4b138c(_0x3c689d,_0x1cd4d8,_0x3d912b);

});

},'set':function(_0x4231e8,_0x1c66cf,_0x3bd105){
var _0x36748f,_0x40c421=_0x3bd105&&_0x454e7b(_0x4231e8);
_0x3bd105=_0x3bd105&&_0xb74151(_0x4231e8,_0x1cd4d8,_0x3bd105,'border-box'===_0x18a05e['css'](_0x4231e8,'boxSizing',!0x1,_0x40c421),_0x40c421);
return _0x3bd105&&(_0x36748f=_0x2a22fa['exec'](_0x1c66cf))&&'px'!==(_0x36748f[0x3]||'px')&&(_0x4231e8['style'][_0x1cd4d8]=_0x1c66cf,_0x1c66cf=_0x18a05e['css'](_0x4231e8,_0x1cd4d8)),_0x290366(_0x4231e8,_0x1c66cf,_0x3bd105);

}
};

});
_0x18a05e['cssHooks']['marginLeft']=_0x7f6f4a(_0x77fbf6['reliableMarginLeft'],function(_0x4491ed,_0x399a4d){
if(_0x399a4d)return(parseFloat(_0x693ee(_0x4491ed,'marginLeft'))||_0x4491ed['getBoundingClientRect']()['left']-_0x5440bd(_0x4491ed,{
'marginLeft':0x0
},function(){
return _0x4491ed['getBoundingClientRect']()['left'];

}))+'px';

});
_0x18a05e['each']({
'margin':'','padding':'','border':'Width'
},function(_0x61f6b9,_0x2989e0){
_0x18a05e['cssHooks'][_0x61f6b9+_0x2989e0]={
'expand':function(_0x2f7486){
var _0x179b56=0x0,_0x5eb7fc={

};
for(_0x2f7486='string'==typeof _0x2f7486?_0x2f7486['split']('\x20'):[_0x2f7486];
0x4>_0x179b56;
_0x179b56++)_0x5eb7fc[_0x61f6b9+_0x3fa95f[_0x179b56]+_0x2989e0]=_0x2f7486[_0x179b56]||_0x2f7486[_0x179b56-0x2]||_0x2f7486[0x0];
return _0x5eb7fc;

}
};
_0x3f6ce8['test'](_0x61f6b9)||(_0x18a05e['cssHooks'][_0x61f6b9+_0x2989e0]['set']=_0x290366);

});
_0x18a05e['fn']['extend']({
'css':function(_0x525332,_0xadd59c){
return _0x11d255(this,function(_0x3e5f88,_0x2f0c74,_0xf9d9c0){
var _0x9712bc,_0x5abee8={

},_0x234676=0x0;
if(Array['isArray'](_0x2f0c74)){
_0xf9d9c0=_0x454e7b(_0x3e5f88);
for(_0x9712bc=_0x2f0c74['length'];
_0x234676<_0x9712bc;
_0x234676++)_0x5abee8[_0x2f0c74[_0x234676]]=_0x18a05e['css'](_0x3e5f88,_0x2f0c74[_0x234676],!0x1,_0xf9d9c0);
return _0x5abee8;

}return void 0x0!==_0xf9d9c0?_0x18a05e['style'](_0x3e5f88,_0x2f0c74,_0xf9d9c0):_0x18a05e['css'](_0x3e5f88,_0x2f0c74);

},_0x525332,_0xadd59c,0x1<arguments['length']);

}
});
_0x18a05e['Tween']=_0x21dff1;
_0x21dff1['prototype']={
'constructor':_0x21dff1,'init':function(_0x142c13,_0x32f0ba,_0x50403f,_0x47f978,_0x32f184,_0x32a883){
this['elem']=_0x142c13;
this['prop']=_0x50403f;
this['easing']=_0x32f184||_0x18a05e['easing']['_default'];
this['options']=_0x32f0ba;
this['start']=this['now']=this['cur']();
this['end']=_0x47f978;
this['unit']=_0x32a883||(_0x18a05e['cssNumber'][_0x50403f]?'':'px');

},'cur':function(){
var _0x33d219=_0x21dff1['propHooks'][this['prop']];
return _0x33d219&&_0x33d219['get']?_0x33d219['get'](this):_0x21dff1['propHooks']['_default']['get'](this);

},'run':function(_0x82024c){
var _0x1a9a58,_0x466eaa=_0x21dff1['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x1a9a58=_0x18a05e['easing'][this['easing']](_0x82024c,this['options']['duration']*_0x82024c,0x0,0x1,this['options']['duration']):this['pos']=_0x1a9a58=_0x82024c,this['now']=(this['end']-this['start'])*_0x1a9a58+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x466eaa&&_0x466eaa['set']?_0x466eaa['set'](this):_0x21dff1['propHooks']['_default']['set'](this),this;

}
};
_0x21dff1['prototype']['init']['prototype']=_0x21dff1['prototype'];
_0x21dff1['propHooks']={
'_default':{
'get':function(_0x1a6d65){
var _0x747538;
return 0x1!==_0x1a6d65['elem']['nodeType']||null!=_0x1a6d65['elem'][_0x1a6d65['prop']]&&null==_0x1a6d65['elem']['style'][_0x1a6d65['prop']]?_0x1a6d65['elem'][_0x1a6d65['prop']]:(_0x747538=_0x18a05e['css'](_0x1a6d65['elem'],_0x1a6d65['prop'],''),_0x747538&&'auto'!==_0x747538?_0x747538:0x0);

},'set':function(_0x3e5375){
_0x18a05e['fx']['step'][_0x3e5375['prop']]?_0x18a05e['fx']['step'][_0x3e5375['prop']](_0x3e5375):0x1!==_0x3e5375['elem']['nodeType']||null==_0x3e5375['elem']['style'][_0x18a05e['cssProps'][_0x3e5375['prop']]]&&!_0x18a05e['cssHooks'][_0x3e5375['prop']]?_0x3e5375['elem'][_0x3e5375['prop']]=_0x3e5375['now']:_0x18a05e['style'](_0x3e5375['elem'],_0x3e5375['prop'],_0x3e5375['now']+_0x3e5375['unit']);

}
}
};
_0x21dff1['propHooks']['scrollTop']=_0x21dff1['propHooks']['scrollLeft']={
'set':function(_0x459213){
_0x459213['elem']['nodeType']&&_0x459213['elem']['parentNode']&&(_0x459213['elem'][_0x459213['prop']]=_0x459213['now']);

}
};
_0x18a05e['easing']={
'linear':function(_0x23fe16){
return _0x23fe16;

},'swing':function(_0x1f1b82){
return 0.5-Math['cos'](_0x1f1b82*Math['PI'])/0x2;

},'_default':'swing'
};
_0x18a05e['fx']=_0x21dff1['prototype']['init'];
_0x18a05e['fx']['step']={

};
var _0x13023d,_0x1043e8,_0x3ced76=/^(?:toggle|show|hide)$/,_0x240730=/queueHooks$/;
_0x18a05e['Animation']=_0x18a05e['extend'](_0x2f98d3,{
'tweeners':{
'*':[function(_0x2af646,_0x5e4919){
var _0x3d55e7=this['createTween'](_0x2af646,_0x5e4919);
return _0x32cf1c(_0x3d55e7['elem'],_0x2af646,_0x2a22fa['exec'](_0x5e4919),_0x3d55e7),_0x3d55e7;

}]
},'tweener':function(_0x1d1688,_0x2a0811){
_0x18a05e['isFunction'](_0x1d1688)?(_0x2a0811=_0x1d1688,_0x1d1688=['*']):_0x1d1688=_0x1d1688['match'](_0x2f68d1);
for(var _0x222a9a,_0x5d1a31=0x0,_0x271727=_0x1d1688['length'];
_0x5d1a31<_0x271727;
_0x5d1a31++)_0x222a9a=_0x1d1688[_0x5d1a31],_0x2f98d3['tweeners'][_0x222a9a]=_0x2f98d3['tweeners'][_0x222a9a]||[],_0x2f98d3['tweeners'][_0x222a9a]['unshift'](_0x2a0811);

},'prefilters':[function(_0x474bb7,_0x3b51b6,_0x428c31){
var _0x4cf36b,_0x40b722,_0x53cc94,_0xef5336,_0x3fe0e4,_0x228fd9,_0x421de3,_0x42c2cb,_0x3aa4a8='width'in _0x3b51b6||'height'in _0x3b51b6,_0x381ebd=this,_0x3baade={

},_0x4b2900=_0x474bb7['style'],_0x177c8f=_0x474bb7['nodeType']&&_0x451856(_0x474bb7),_0x1efba4=_0x271873['get'](_0x474bb7,'fxshow');
_0x428c31['queue']||(_0xef5336=_0x18a05e['_queueHooks'](_0x474bb7,'fx'),null==_0xef5336['unqueued']&&(_0xef5336['unqueued']=0x0,_0x3fe0e4=_0xef5336['empty']['fire'],_0xef5336['empty']['fire']=function(){
_0xef5336['unqueued']||_0x3fe0e4();

}),_0xef5336['unqueued']++,_0x381ebd['always'](function(){
_0x381ebd['always'](function(){
_0xef5336['unqueued']--;
_0x18a05e['queue'](_0x474bb7,'fx')['length']||_0xef5336['empty']['fire']();

});

}));
for(_0x4cf36b in _0x3b51b6)if(_0x40b722=_0x3b51b6[_0x4cf36b],_0x3ced76['test'](_0x40b722)){
if(delete _0x3b51b6[_0x4cf36b],_0x53cc94=_0x53cc94||'toggle'===_0x40b722,_0x40b722===(_0x177c8f?'hide':'show')){
if('show'!==_0x40b722||!_0x1efba4||void 0x0===_0x1efba4[_0x4cf36b])continue;
_0x177c8f=!0x0;

}_0x3baade[_0x4cf36b]=_0x1efba4&&_0x1efba4[_0x4cf36b]||_0x18a05e['style'](_0x474bb7,_0x4cf36b);

}if(_0x228fd9=!_0x18a05e['isEmptyObject'](_0x3b51b6),_0x228fd9||!_0x18a05e['isEmptyObject'](_0x3baade))for(_0x4cf36b in(_0x3aa4a8&&0x1===_0x474bb7['nodeType']&&(_0x428c31['overflow']=[_0x4b2900['overflow'],_0x4b2900['overflowX'],_0x4b2900['overflowY']],_0x421de3=_0x1efba4&&_0x1efba4['display'],null==_0x421de3&&(_0x421de3=_0x271873['get'](_0x474bb7,'display')),_0x42c2cb=_0x18a05e['css'](_0x474bb7,'display'),'none'===_0x42c2cb&&(_0x421de3?_0x42c2cb=_0x421de3:(_0x240f9b([_0x474bb7],!0x0),_0x421de3=_0x474bb7['style']['display']||_0x421de3,_0x42c2cb=_0x18a05e['css'](_0x474bb7,'display'),_0x240f9b([_0x474bb7]))),('inline'===_0x42c2cb||'inline-block'===_0x42c2cb&&null!=_0x421de3)&&'none'===_0x18a05e['css'](_0x474bb7,'float')&&(_0x228fd9||(_0x381ebd['done'](function(){
_0x4b2900['display']=_0x421de3;

}),null==_0x421de3&&(_0x42c2cb=_0x4b2900['display'],_0x421de3='none'===_0x42c2cb?'':_0x42c2cb)),_0x4b2900['display']='inline-block')),_0x428c31['overflow']&&(_0x4b2900['overflow']='hidden',_0x381ebd['always'](function(){
_0x4b2900['overflow']=_0x428c31['overflow'][0x0];
_0x4b2900['overflowX']=_0x428c31['overflow'][0x1];
_0x4b2900['overflowY']=_0x428c31['overflow'][0x2];

})),_0x228fd9=!0x1,_0x3baade))_0x228fd9||(_0x1efba4?'hidden'in _0x1efba4&&(_0x177c8f=_0x1efba4['hidden']):_0x1efba4=_0x271873['access'](_0x474bb7,'fxshow',{
'display':_0x421de3
}),_0x53cc94&&(_0x1efba4['hidden']=!_0x177c8f),_0x177c8f&&_0x240f9b([_0x474bb7],!0x0),_0x381ebd['done'](function(){
_0x177c8f||_0x240f9b([_0x474bb7]);
_0x271873['remove'](_0x474bb7,'fxshow');
for(_0x4cf36b in _0x3baade)_0x18a05e['style'](_0x474bb7,_0x4cf36b,_0x3baade[_0x4cf36b]);

})),_0x228fd9=_0x82044c(_0x177c8f?_0x1efba4[_0x4cf36b]:0x0,_0x4cf36b,_0x381ebd),_0x4cf36b in _0x1efba4||(_0x1efba4[_0x4cf36b]=_0x228fd9['start'],_0x177c8f&&(_0x228fd9['end']=_0x228fd9['start'],_0x228fd9['start']=0x0));

}],'prefilter':function(_0x5c85eb,_0x17817f){
_0x17817f?_0x2f98d3['prefilters']['unshift'](_0x5c85eb):_0x2f98d3['prefilters']['push'](_0x5c85eb);

}
});
_0x18a05e['speed']=function(_0x43d643,_0x1550db,_0x378623){
var _0x24b4f4=_0x43d643&&'object'==typeof _0x43d643?_0x18a05e['extend']({

},_0x43d643):{
'complete':_0x378623||!_0x378623&&_0x1550db||_0x18a05e['isFunction'](_0x43d643)&&_0x43d643,'duration':_0x43d643,'easing':_0x378623&&_0x1550db||_0x1550db&&!_0x18a05e['isFunction'](_0x1550db)&&_0x1550db
};
return _0x18a05e['fx']['off']?_0x24b4f4['duration']=0x0:'number'!=typeof _0x24b4f4['duration']&&(_0x24b4f4['duration']in _0x18a05e['fx']['speeds']?_0x24b4f4['duration']=_0x18a05e['fx']['speeds'][_0x24b4f4['duration']]:_0x24b4f4['duration']=_0x18a05e['fx']['speeds']['_default']),null!=_0x24b4f4['queue']&&!0x0!==_0x24b4f4['queue']||(_0x24b4f4['queue']='fx'),_0x24b4f4['old']=_0x24b4f4['complete'],_0x24b4f4['complete']=function(){
_0x18a05e['isFunction'](_0x24b4f4['old'])&&_0x24b4f4['old']['call'](this);
_0x24b4f4['queue']&&_0x18a05e['dequeue'](this,_0x24b4f4['queue']);

},_0x24b4f4;

};
_0x18a05e['fn']['extend']({
'fadeTo':function(_0x6bc80c,_0x5b486c,_0x2e5183,_0x3f2012){
return this['filter'](_0x451856)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x5b486c
},_0x6bc80c,_0x2e5183,_0x3f2012);

},'animate':function(_0x4b30f4,_0x554f49,_0x35b2ae,_0x3c20a1){
var _0x5ac64d=_0x18a05e['isEmptyObject'](_0x4b30f4),_0x22b32d=_0x18a05e['speed'](_0x554f49,_0x35b2ae,_0x3c20a1);
_0x554f49=function(){
var _0x3d947e=_0x2f98d3(this,_0x18a05e['extend']({

},_0x4b30f4),_0x22b32d);
(_0x5ac64d||_0x271873['get'](this,'finish'))&&_0x3d947e['stop'](!0x0);

};
return _0x554f49['finish']=_0x554f49,_0x5ac64d||!0x1===_0x22b32d['queue']?this['each'](_0x554f49):this['queue'](_0x22b32d['queue'],_0x554f49);

},'stop':function(_0x3e0484,_0x500019,_0x55d4c7){
var _0x1f3216=function(_0x36a8c1){
var _0x36cbd4=_0x36a8c1['stop'];
delete _0x36a8c1['stop'];
_0x36cbd4(_0x55d4c7);

};
return'string'!=typeof _0x3e0484&&(_0x55d4c7=_0x500019,_0x500019=_0x3e0484,_0x3e0484=void 0x0),_0x500019&&!0x1!==_0x3e0484&&this['queue'](_0x3e0484||'fx',[]),this['each'](function(){
var _0x48ddd1=!0x0,_0x284631=null!=_0x3e0484&&_0x3e0484+'queueHooks',_0x15379c=_0x18a05e['timers'],_0x26d849=_0x271873['get'](this);
if(_0x284631)_0x26d849[_0x284631]&&_0x26d849[_0x284631]['stop']&&_0x1f3216(_0x26d849[_0x284631]);
else for(_0x284631 in _0x26d849)_0x26d849[_0x284631]&&_0x26d849[_0x284631]['stop']&&_0x240730['test'](_0x284631)&&_0x1f3216(_0x26d849[_0x284631]);
for(_0x284631=_0x15379c['length'];
_0x284631--;
)_0x15379c[_0x284631]['elem']!==this||null!=_0x3e0484&&_0x15379c[_0x284631]['queue']!==_0x3e0484||(_0x15379c[_0x284631]['anim']['stop'](_0x55d4c7),_0x48ddd1=!0x1,_0x15379c['splice'](_0x284631,0x1));
!_0x48ddd1&&_0x55d4c7||_0x18a05e['dequeue'](this,_0x3e0484);

});

},'finish':function(_0x465eff){
return!0x1!==_0x465eff&&(_0x465eff=_0x465eff||'fx'),this['each'](function(){
var _0x26a592,_0x298d5c=_0x271873['get'](this),_0x5d1b18=_0x298d5c[_0x465eff+'queue'];
_0x26a592=_0x298d5c[_0x465eff+'queueHooks'];
var _0x3b0349=_0x18a05e['timers'],_0x3b5017=_0x5d1b18?_0x5d1b18['length']:0x0;
_0x298d5c['finish']=!0x0;
_0x18a05e['queue'](this,_0x465eff,[]);
_0x26a592&&_0x26a592['stop']&&_0x26a592['stop']['call'](this,!0x0);
for(_0x26a592=_0x3b0349['length'];
_0x26a592--;
)_0x3b0349[_0x26a592]['elem']===this&&_0x3b0349[_0x26a592]['queue']===_0x465eff&&(_0x3b0349[_0x26a592]['anim']['stop'](!0x0),_0x3b0349['splice'](_0x26a592,0x1));
for(_0x26a592=0x0;
_0x26a592<_0x3b5017;
_0x26a592++)_0x5d1b18[_0x26a592]&&_0x5d1b18[_0x26a592]['finish']&&_0x5d1b18[_0x26a592]['finish']['call'](this);
delete _0x298d5c['finish'];

});

}
});
_0x18a05e['each'](['toggle','show','hide'],function(_0x1caa9f,_0x44e519){
var _0x45609c=_0x18a05e['fn'][_0x44e519];
_0x18a05e['fn'][_0x44e519]=function(_0x26dfae,_0x3ad6ba,_0x8c1390){
return null==_0x26dfae||'boolean'==typeof _0x26dfae?_0x45609c['apply'](this,arguments):this['animate'](_0x6eb958(_0x44e519,!0x0),_0x26dfae,_0x3ad6ba,_0x8c1390);

};

});
_0x18a05e['each']({
'slideDown':_0x6eb958('show'),'slideUp':_0x6eb958('hide'),'slideToggle':_0x6eb958('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x3b3297,_0x3f313b){
_0x18a05e['fn'][_0x3b3297]=function(_0x9eab0a,_0x3bdf2c,_0x2212f9){
return this['animate'](_0x3f313b,_0x9eab0a,_0x3bdf2c,_0x2212f9);

};

});
_0x18a05e['timers']=[];
_0x18a05e['fx']['tick']=function(){
var _0x4413a4,_0x209e0d=0x0,_0x3d5017=_0x18a05e['timers'];
for(_0x13023d=_0x18a05e['now']();
_0x209e0d<_0x3d5017['length'];
_0x209e0d++)_0x4413a4=_0x3d5017[_0x209e0d],_0x4413a4()||_0x3d5017[_0x209e0d]!==_0x4413a4||_0x3d5017['splice'](_0x209e0d--,0x1);
_0x3d5017['length']||_0x18a05e['fx']['stop']();
_0x13023d=void 0x0;

};
_0x18a05e['fx']['timer']=function(_0x2be0c9){
_0x18a05e['timers']['push'](_0x2be0c9);
_0x18a05e['fx']['start']();

};
_0x18a05e['fx']['interval']=0xd;
_0x18a05e['fx']['start']=function(){
_0x1043e8||(_0x1043e8=!0x0,_0x143769());

};
_0x18a05e['fx']['stop']=function(){
_0x1043e8=null;

};
_0x18a05e['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x18a05e['fn']['delay']=function(_0x17f67f,_0x2e8698){
return _0x17f67f=_0x18a05e['fx']?_0x18a05e['fx']['speeds'][_0x17f67f]||_0x17f67f:_0x17f67f,_0x2e8698=_0x2e8698||'fx',this['queue'](_0x2e8698,function(_0x47b728,_0x5aa496){
var _0x71f513=_0x3f5d3a['setTimeout'](_0x47b728,_0x17f67f);
_0x5aa496['stop']=function(){
_0x3f5d3a['clearTimeout'](_0x71f513);

};

});

};
var _0x882eaf=_0x57d639['createElement']('input'),_0x48c218=_0x57d639['createElement']('select')['appendChild'](_0x57d639['createElement']('option'));
_0x882eaf['type']='checkbox';
_0x77fbf6['checkOn']=''!==_0x882eaf['value'];
_0x77fbf6['optSelected']=_0x48c218['selected'];
_0x882eaf=_0x57d639['createElement']('input');
_0x882eaf['value']='t';
_0x882eaf['type']='radio';
_0x77fbf6['radioValue']='t'===_0x882eaf['value'];
var _0x204748,_0x157df9=_0x18a05e['expr']['attrHandle'];
_0x18a05e['fn']['extend']({
'attr':function(_0x443748,_0x1cc825){
return _0x11d255(this,_0x18a05e['attr'],_0x443748,_0x1cc825,0x1<arguments['length']);

},'removeAttr':function(_0x479155){
return this['each'](function(){
_0x18a05e['removeAttr'](this,_0x479155);

});

}
});
_0x18a05e['extend']({
'attr':function(_0x567576,_0x4f736d,_0x2f2bff){
var _0x29a820,_0x4b0c6b,_0x1e2262=_0x567576['nodeType'];
if(0x3!==_0x1e2262&&0x8!==_0x1e2262&&0x2!==_0x1e2262)return'undefined'==typeof _0x567576['getAttribute']?_0x18a05e['prop'](_0x567576,_0x4f736d,_0x2f2bff):(0x1===_0x1e2262&&_0x18a05e['isXMLDoc'](_0x567576)||(_0x4b0c6b=_0x18a05e['attrHooks'][_0x4f736d['toLowerCase']()]||(_0x18a05e['expr']['match']['bool']['test'](_0x4f736d)?_0x204748:void 0x0)),void 0x0!==_0x2f2bff?null===_0x2f2bff?void _0x18a05e['removeAttr'](_0x567576,_0x4f736d):_0x4b0c6b&&'set'in _0x4b0c6b&&void 0x0!==(_0x29a820=_0x4b0c6b['set'](_0x567576,_0x2f2bff,_0x4f736d))?_0x29a820:(_0x567576['setAttribute'](_0x4f736d,_0x2f2bff+''),_0x2f2bff):_0x4b0c6b&&'get'in _0x4b0c6b&&null!==(_0x29a820=_0x4b0c6b['get'](_0x567576,_0x4f736d))?_0x29a820:(_0x29a820=_0x18a05e['find']['attr'](_0x567576,_0x4f736d),null==_0x29a820?void 0x0:_0x29a820));

},'attrHooks':{
'type':{
'set':function(_0x5c73b1,_0x133401){
if(!_0x77fbf6['radioValue']&&'radio'===_0x133401&&_0x23b427(_0x5c73b1,'input')){
var _0x2e0f7b=_0x5c73b1['value'];
return _0x5c73b1['setAttribute']('type',_0x133401),_0x2e0f7b&&(_0x5c73b1['value']=_0x2e0f7b),_0x133401;

}
}
}
},'removeAttr':function(_0x2a697b,_0x3370ef){
var _0x1ecdb6,_0x1e695a=0x0,_0x4961d8=_0x3370ef&&_0x3370ef['match'](_0x2f68d1);
if(_0x4961d8&&0x1===_0x2a697b['nodeType'])for(;
_0x1ecdb6=_0x4961d8[_0x1e695a++];
)_0x2a697b['removeAttribute'](_0x1ecdb6);

}
});
_0x204748={
'set':function(_0x103c4f,_0x455e98,_0x2d560f){
return!0x1===_0x455e98?_0x18a05e['removeAttr'](_0x103c4f,_0x2d560f):_0x103c4f['setAttribute'](_0x2d560f,_0x2d560f),_0x2d560f;

}
};
_0x18a05e['each'](_0x18a05e['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x4425b1,_0x5e64e7){
var _0x15907c=_0x157df9[_0x5e64e7]||_0x18a05e['find']['attr'];
_0x157df9[_0x5e64e7]=function(_0x212f88,_0x36f972,_0x317a8e){
var _0xc1a67a,_0x5188a7,_0x5b9e34=_0x36f972['toLowerCase']();
return _0x317a8e||(_0x5188a7=_0x157df9[_0x5b9e34],_0x157df9[_0x5b9e34]=_0xc1a67a,_0xc1a67a=null!=_0x15907c(_0x212f88,_0x36f972,_0x317a8e)?_0x5b9e34:null,_0x157df9[_0x5b9e34]=_0x5188a7),_0xc1a67a;

};

});
var _0x4191d8=/^(?:input|select|textarea|button)$/i,_0x4134a2=/^(?:a|area)$/i;
_0x18a05e['fn']['extend']({
'prop':function(_0x58eec2,_0x3b18da){
return _0x11d255(this,_0x18a05e['prop'],_0x58eec2,_0x3b18da,0x1<arguments['length']);

},'removeProp':function(_0xdf6e3a){
return this['each'](function(){
delete this[_0x18a05e['propFix'][_0xdf6e3a]||_0xdf6e3a];

});

}
});
_0x18a05e['extend']({
'prop':function(_0x4ca254,_0x379c36,_0x34f80d){
var _0x52c650,_0x3e4966,_0x506c47=_0x4ca254['nodeType'];
if(0x3!==_0x506c47&&0x8!==_0x506c47&&0x2!==_0x506c47)return 0x1===_0x506c47&&_0x18a05e['isXMLDoc'](_0x4ca254)||(_0x379c36=_0x18a05e['propFix'][_0x379c36]||_0x379c36,_0x3e4966=_0x18a05e['propHooks'][_0x379c36]),void 0x0!==_0x34f80d?_0x3e4966&&'set'in _0x3e4966&&void 0x0!==(_0x52c650=_0x3e4966['set'](_0x4ca254,_0x34f80d,_0x379c36))?_0x52c650:_0x4ca254[_0x379c36]=_0x34f80d:_0x3e4966&&'get'in _0x3e4966&&null!==(_0x52c650=_0x3e4966['get'](_0x4ca254,_0x379c36))?_0x52c650:_0x4ca254[_0x379c36];

},'propHooks':{
'tabIndex':{
'get':function(_0x2bb4d5){
var _0x5adbd5=_0x18a05e['find']['attr'](_0x2bb4d5,'tabindex');
return _0x5adbd5?parseInt(_0x5adbd5,0xa):_0x4191d8['test'](_0x2bb4d5['nodeName'])||_0x4134a2['test'](_0x2bb4d5['nodeName'])&&_0x2bb4d5['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x77fbf6['optSelected']||(_0x18a05e['propHooks']['selected']={
'get':function(_0x24531e){
_0x24531e=_0x24531e['parentNode'];
return _0x24531e&&_0x24531e['parentNode']&&_0x24531e['parentNode']['selectedIndex'],null;

},'set':function(_0x4c3c08){
_0x4c3c08=_0x4c3c08['parentNode'];
_0x4c3c08&&(_0x4c3c08['selectedIndex'],_0x4c3c08['parentNode']&&_0x4c3c08['parentNode']['selectedIndex']);

}
});
_0x18a05e['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x18a05e['propFix'][this['toLowerCase']()]=this;

});
_0x18a05e['fn']['extend']({
'addClass':function(_0x58713b){
var _0x59b559,_0x49eab2,_0x15a831,_0x22f658,_0x1835c0,_0x135646,_0x4c0a65=0x0;
if(_0x18a05e['isFunction'](_0x58713b))return this['each'](function(_0x4835d8){
_0x18a05e(this)['addClass'](_0x58713b['call'](this,_0x4835d8,_0x10fd2d(this)));

});
if('string'==typeof _0x58713b&&_0x58713b)for(_0x59b559=_0x58713b['match'](_0x2f68d1)||[];
_0x49eab2=this[_0x4c0a65++];
)if(_0x22f658=_0x10fd2d(_0x49eab2),_0x15a831=0x1===_0x49eab2['nodeType']&&'\x20'+_0x21980c(_0x22f658)+'\x20'){
for(_0x135646=0x0;
_0x1835c0=_0x59b559[_0x135646++];
)0x0>_0x15a831['indexOf']('\x20'+_0x1835c0+'\x20')&&(_0x15a831+=_0x1835c0+'\x20');
_0x15a831=_0x21980c(_0x15a831);
_0x22f658!==_0x15a831&&_0x49eab2['setAttribute']('class',_0x15a831);

}return this;

},'removeClass':function(_0x3b25c6){
var _0x38c043,_0x2e9576,_0x19cf64,_0x541920,_0x1200d2,_0x595d03,_0x44550b=0x0;
if(_0x18a05e['isFunction'](_0x3b25c6))return this['each'](function(_0x5ee802){
_0x18a05e(this)['removeClass'](_0x3b25c6['call'](this,_0x5ee802,_0x10fd2d(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x3b25c6&&_0x3b25c6)for(_0x38c043=_0x3b25c6['match'](_0x2f68d1)||[];
_0x2e9576=this[_0x44550b++];
)if(_0x541920=_0x10fd2d(_0x2e9576),_0x19cf64=0x1===_0x2e9576['nodeType']&&'\x20'+_0x21980c(_0x541920)+'\x20'){
for(_0x595d03=0x0;
_0x1200d2=_0x38c043[_0x595d03++];
)for(;
-0x1<_0x19cf64['indexOf']('\x20'+_0x1200d2+'\x20');
)_0x19cf64=_0x19cf64['replace']('\x20'+_0x1200d2+'\x20','\x20');
_0x19cf64=_0x21980c(_0x19cf64);
_0x541920!==_0x19cf64&&_0x2e9576['setAttribute']('class',_0x19cf64);

}return this;

},'toggleClass':function(_0x2a5af2,_0x3f34a1){
var _0x494e00=typeof _0x2a5af2;
return'boolean'==typeof _0x3f34a1&&'string'===_0x494e00?_0x3f34a1?this['addClass'](_0x2a5af2):this['removeClass'](_0x2a5af2):_0x18a05e['isFunction'](_0x2a5af2)?this['each'](function(_0x13ef7c){
_0x18a05e(this)['toggleClass'](_0x2a5af2['call'](this,_0x13ef7c,_0x10fd2d(this),_0x3f34a1),_0x3f34a1);

}):this['each'](function(){
var _0x1ca9b3,_0x5590f6,_0x2bc2d5,_0x5a85ef;
if('string'===_0x494e00){
_0x5590f6=0x0;
_0x2bc2d5=_0x18a05e(this);
for(_0x5a85ef=_0x2a5af2['match'](_0x2f68d1)||[];
_0x1ca9b3=_0x5a85ef[_0x5590f6++];
)_0x2bc2d5['hasClass'](_0x1ca9b3)?_0x2bc2d5['removeClass'](_0x1ca9b3):_0x2bc2d5['addClass'](_0x1ca9b3);

}else void 0x0!==_0x2a5af2&&'boolean'!==_0x494e00||(_0x1ca9b3=_0x10fd2d(this),_0x1ca9b3&&_0x271873['set'](this,'__className__',_0x1ca9b3),this['setAttribute']&&this['setAttribute']('class',_0x1ca9b3||!0x1===_0x2a5af2?'':_0x271873['get'](this,'__className__')||''));

});

},'hasClass':function(_0x3ab2e6){
var _0x16ef04,_0x1ad680=0x0;
for(_0x3ab2e6='\x20'+_0x3ab2e6+'\x20';
_0x16ef04=this[_0x1ad680++];
)if(0x1===_0x16ef04['nodeType']&&-0x1<('\x20'+_0x21980c(_0x10fd2d(_0x16ef04))+'\x20')['indexOf'](_0x3ab2e6))return!0x0;
return!0x1;

}
});
var _0x19208a=/\r/g;
_0x18a05e['fn']['extend']({
'val':function(_0x1cac89){
var _0x37e7cc,_0x112bbf,_0x2a2269,_0xc5b1cd=this[0x0];
if(arguments['length'])return _0x2a2269=_0x18a05e['isFunction'](_0x1cac89),this['each'](function(_0x3c5a75){
var _0x1b98c7;
0x1===this['nodeType']&&(_0x1b98c7=_0x2a2269?_0x1cac89['call'](this,_0x3c5a75,_0x18a05e(this)['val']()):_0x1cac89,null==_0x1b98c7?_0x1b98c7='':'number'==typeof _0x1b98c7?_0x1b98c7+='':Array['isArray'](_0x1b98c7)&&(_0x1b98c7=_0x18a05e['map'](_0x1b98c7,function(_0x165b64){
return null==_0x165b64?'':_0x165b64+'';

})),_0x37e7cc=_0x18a05e['valHooks'][this['type']]||_0x18a05e['valHooks'][this['nodeName']['toLowerCase']()],_0x37e7cc&&'set'in _0x37e7cc&&void 0x0!==_0x37e7cc['set'](this,_0x1b98c7,'value')||(this['value']=_0x1b98c7));

});
if(_0xc5b1cd)return _0x37e7cc=_0x18a05e['valHooks'][_0xc5b1cd['type']]||_0x18a05e['valHooks'][_0xc5b1cd['nodeName']['toLowerCase']()],_0x37e7cc&&'get'in _0x37e7cc&&void 0x0!==(_0x112bbf=_0x37e7cc['get'](_0xc5b1cd,'value'))?_0x112bbf:(_0x112bbf=_0xc5b1cd['value'],'string'==typeof _0x112bbf?_0x112bbf['replace'](_0x19208a,''):null==_0x112bbf?'':_0x112bbf);

}
});
_0x18a05e['extend']({
'valHooks':{
'option':{
'get':function(_0x4e634b){
var _0x3736ff=_0x18a05e['find']['attr'](_0x4e634b,'value');
return null!=_0x3736ff?_0x3736ff:_0x21980c(_0x18a05e['text'](_0x4e634b));

}
},'select':{
'get':function(_0x1044be){
var _0x53c91b,_0x4580d6,_0x1c6505=_0x1044be['options'],_0x3d9289=_0x1044be['selectedIndex'],_0x2c9a6a='select-one'===_0x1044be['type'],_0x231911=_0x2c9a6a?null:[],_0x46849b=_0x2c9a6a?_0x3d9289+0x1:_0x1c6505['length'];
for(_0x4580d6=0x0>_0x3d9289?_0x46849b:_0x2c9a6a?_0x3d9289:0x0;
_0x4580d6<_0x46849b;
_0x4580d6++)if(_0x53c91b=_0x1c6505[_0x4580d6],(_0x53c91b['selected']||_0x4580d6===_0x3d9289)&&!_0x53c91b['disabled']&&(!_0x53c91b['parentNode']['disabled']||!_0x23b427(_0x53c91b['parentNode'],'optgroup'))){
if(_0x1044be=_0x18a05e(_0x53c91b)['val'](),_0x2c9a6a)return _0x1044be;
_0x231911['push'](_0x1044be);

}return _0x231911;

},'set':function(_0x1d6f7d,_0x1f3994){
for(var _0x5b7198,_0x49d0fd,_0x176308=_0x1d6f7d['options'],_0xdac75f=_0x18a05e['makeArray'](_0x1f3994),_0x304440=_0x176308['length'];
_0x304440--;
)_0x49d0fd=_0x176308[_0x304440],(_0x49d0fd['selected']=-0x1<_0x18a05e['inArray'](_0x18a05e['valHooks']['option']['get'](_0x49d0fd),_0xdac75f))&&(_0x5b7198=!0x0);
return _0x5b7198||(_0x1d6f7d['selectedIndex']=-0x1),_0xdac75f;

}
}
}
});
_0x18a05e['each'](['radio','checkbox'],function(){
_0x18a05e['valHooks'][this]={
'set':function(_0x372390,_0x4dc76f){
if(Array['isArray'](_0x4dc76f))return _0x372390['checked']=-0x1<_0x18a05e['inArray'](_0x18a05e(_0x372390)['val'](),_0x4dc76f);

}
};
_0x77fbf6['checkOn']||(_0x18a05e['valHooks'][this]['get']=function(_0x480730){
return null===_0x480730['getAttribute']('value')?'on':_0x480730['value'];

});

});
var _0x452d19=/^(?:focusinfocus|focusoutblur)$/;
_0x18a05e['extend'](_0x18a05e['event'],{
'trigger':function(_0xbc8c7d,_0x4caa33,_0x3b4e8c,_0x12db1b){
var _0x1cf59f,_0x256781,_0x58abc5,_0x31b4d2,_0x8d5dc9,_0x5ae19c,_0xd3c817,_0x28d5cc=[_0x3b4e8c||_0x57d639],_0x471094=_0x38664a['call'](_0xbc8c7d,'type')?_0xbc8c7d['type']:_0xbc8c7d;
_0x1cf59f=_0x38664a['call'](_0xbc8c7d,'namespace')?_0xbc8c7d['namespace']['split']('.'):[];
if(_0x256781=_0x58abc5=_0x3b4e8c=_0x3b4e8c||_0x57d639,0x3!==_0x3b4e8c['nodeType']&&0x8!==_0x3b4e8c['nodeType']&&!_0x452d19['test'](_0x471094+_0x18a05e['event']['triggered'])&&(-0x1<_0x471094['indexOf']('.')&&(_0x1cf59f=_0x471094['split']('.'),_0x471094=_0x1cf59f['shift'](),_0x1cf59f['sort']()),_0x8d5dc9=0x0>_0x471094['indexOf'](':')&&'on'+_0x471094,_0xbc8c7d=_0xbc8c7d[_0x18a05e['expando']]?_0xbc8c7d:new _0x18a05e['Event'](_0x471094,'object'==typeof _0xbc8c7d&&_0xbc8c7d),_0xbc8c7d['isTrigger']=_0x12db1b?0x2:0x3,_0xbc8c7d['namespace']=_0x1cf59f['join']('.'),_0xbc8c7d['rnamespace']=_0xbc8c7d['namespace']?RegExp('(^|\x5c.)'+_0x1cf59f['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0xbc8c7d['result']=void 0x0,_0xbc8c7d['target']||(_0xbc8c7d['target']=_0x3b4e8c),_0x4caa33=null==_0x4caa33?[_0xbc8c7d]:_0x18a05e['makeArray'](_0x4caa33,[_0xbc8c7d]),_0xd3c817=_0x18a05e['event']['special'][_0x471094]||{

},_0x12db1b||!_0xd3c817['trigger']||!0x1!==_0xd3c817['trigger']['apply'](_0x3b4e8c,_0x4caa33))){
if(!_0x12db1b&&!_0xd3c817['noBubble']&&!_0x18a05e['isWindow'](_0x3b4e8c)){
_0x31b4d2=_0xd3c817['delegateType']||_0x471094;
for(_0x452d19['test'](_0x31b4d2+_0x471094)||(_0x256781=_0x256781['parentNode']);
_0x256781;
_0x256781=_0x256781['parentNode'])_0x28d5cc['push'](_0x256781),_0x58abc5=_0x256781;
_0x58abc5===(_0x3b4e8c['ownerDocument']||_0x57d639)&&_0x28d5cc['push'](_0x58abc5['defaultView']||_0x58abc5['parentWindow']||_0x3f5d3a);

}for(_0x1cf59f=0x0;
(_0x256781=_0x28d5cc[_0x1cf59f++])&&!_0xbc8c7d['isPropagationStopped']();
)_0xbc8c7d['type']=0x1<_0x1cf59f?_0x31b4d2:_0xd3c817['bindType']||_0x471094,(_0x5ae19c=(_0x271873['get'](_0x256781,'events')||{

})[_0xbc8c7d['type']]&&_0x271873['get'](_0x256781,'handle'))&&_0x5ae19c['apply'](_0x256781,_0x4caa33),(_0x5ae19c=_0x8d5dc9&&_0x256781[_0x8d5dc9])&&_0x5ae19c['apply']&&_0x283319(_0x256781)&&(_0xbc8c7d['result']=_0x5ae19c['apply'](_0x256781,_0x4caa33),!0x1===_0xbc8c7d['result']&&_0xbc8c7d['preventDefault']());
return _0xbc8c7d['type']=_0x471094,_0x12db1b||_0xbc8c7d['isDefaultPrevented']()||_0xd3c817['_default']&&!0x1!==_0xd3c817['_default']['apply'](_0x28d5cc['pop'](),_0x4caa33)||!_0x283319(_0x3b4e8c)||_0x8d5dc9&&_0x18a05e['isFunction'](_0x3b4e8c[_0x471094])&&!_0x18a05e['isWindow'](_0x3b4e8c)&&(_0x58abc5=_0x3b4e8c[_0x8d5dc9],_0x58abc5&&(_0x3b4e8c[_0x8d5dc9]=null),_0x18a05e['event']['triggered']=_0x471094,_0x3b4e8c[_0x471094](),_0x18a05e['event']['triggered']=void 0x0,_0x58abc5&&(_0x3b4e8c[_0x8d5dc9]=_0x58abc5)),_0xbc8c7d['result'];

}
},'simulate':function(_0x10fbb2,_0x39c506,_0x4a2e95){
_0x10fbb2=_0x18a05e['extend'](new _0x18a05e['Event'](),_0x4a2e95,{
'type':_0x10fbb2,'isSimulated':!0x0
});
_0x18a05e['event']['trigger'](_0x10fbb2,null,_0x39c506);

}
});
_0x18a05e['fn']['extend']({
'trigger':function(_0x260fc2,_0x3e6eb7){
return this['each'](function(){
_0x18a05e['event']['trigger'](_0x260fc2,_0x3e6eb7,this);

});

},'triggerHandler':function(_0x2ed8e2,_0x23abc7){
var _0xc2b1fa=this[0x0];
if(_0xc2b1fa)return _0x18a05e['event']['trigger'](_0x2ed8e2,_0x23abc7,_0xc2b1fa,!0x0);

}
});
_0x18a05e['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x2e5a42,_0x4016f2){
_0x18a05e['fn'][_0x4016f2]=function(_0x23e03d,_0x572954){
return 0x0<arguments['length']?this['on'](_0x4016f2,null,_0x23e03d,_0x572954):this['trigger'](_0x4016f2);

};

});
_0x18a05e['fn']['extend']({
'hover':function(_0x48261a,_0xb2568){
return this['mouseenter'](_0x48261a)['mouseleave'](_0xb2568||_0x48261a);

}
});
_0x77fbf6['focusin']='onfocusin'in _0x3f5d3a;
_0x77fbf6['focusin']||_0x18a05e['each']({
'focus':'focusin','blur':'focusout'
},function(_0x414902,_0x3157bd){
var _0x3840fe=function(_0x5cddae){
_0x18a05e['event']['simulate'](_0x3157bd,_0x5cddae['target'],_0x18a05e['event']['fix'](_0x5cddae));

};
_0x18a05e['event']['special'][_0x3157bd]={
'setup':function(){
var _0x2e2db7=this['ownerDocument']||this,_0x2add1b=_0x271873['access'](_0x2e2db7,_0x3157bd);
_0x2add1b||_0x2e2db7['addEventListener'](_0x414902,_0x3840fe,!0x0);
_0x271873['access'](_0x2e2db7,_0x3157bd,(_0x2add1b||0x0)+0x1);

},'teardown':function(){
var _0x92cf89=this['ownerDocument']||this,_0x53f23e=_0x271873['access'](_0x92cf89,_0x3157bd)-0x1;
_0x53f23e?_0x271873['access'](_0x92cf89,_0x3157bd,_0x53f23e):(_0x92cf89['removeEventListener'](_0x414902,_0x3840fe,!0x0),_0x271873['remove'](_0x92cf89,_0x3157bd));

}
};

});
var _0x5dfdb5=_0x3f5d3a['location'],_0x573c77=_0x18a05e['now'](),_0x14c20c=/\?/;
_0x18a05e['parseXML']=function(_0x5c3d2a){
var _0x2f921f;
if(!_0x5c3d2a||'string'!=typeof _0x5c3d2a)return null;
try{
_0x2f921f=new _0x3f5d3a['DOMParser']()['parseFromString'](_0x5c3d2a,'text/xml');

}catch(_0x461764){
_0x2f921f=void 0x0;

}return _0x2f921f&&!_0x2f921f['getElementsByTagName']('parsererror')['length']||_0x18a05e['error']('Invalid\x20XML:\x20'+_0x5c3d2a),_0x2f921f;

};
var _0x25e209=/\[\]$/,_0x42d422=/\r?\n/g,_0x1c0717=/^(?:submit|button|image|reset|file)$/i,_0x77e407=/^(?:input|select|textarea|keygen)/i;
_0x18a05e['param']=function(_0x127b93,_0xdf3d33){
var _0x3ed506,_0xd516d6=[],_0x2156d1=function(_0x13dea4,_0x3c6481){
var _0x3cdd7c=_0x18a05e['isFunction'](_0x3c6481)?_0x3c6481():_0x3c6481;
_0xd516d6[_0xd516d6['length']]=encodeURIComponent(_0x13dea4)+'='+encodeURIComponent(null==_0x3cdd7c?'':_0x3cdd7c);

};
if(Array['isArray'](_0x127b93)||_0x127b93['jquery']&&!_0x18a05e['isPlainObject'](_0x127b93))_0x18a05e['each'](_0x127b93,function(){
_0x2156d1(this['name'],this['value']);

});
else for(_0x3ed506 in _0x127b93)_0x52aea3(_0x3ed506,_0x127b93[_0x3ed506],_0xdf3d33,_0x2156d1);
return _0xd516d6['join']('&');

};
_0x18a05e['fn']['extend']({
'serialize':function(){
return _0x18a05e['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x10e27a=_0x18a05e['prop'](this,'elements');
return _0x10e27a?_0x18a05e['makeArray'](_0x10e27a):this;

})['filter'](function(){
var _0x549256=this['type'];
return this['name']&&!_0x18a05e(this)['is'](':disabled')&&_0x77e407['test'](this['nodeName'])&&!_0x1c0717['test'](_0x549256)&&(this['checked']||!_0x27496f['test'](_0x549256));

})['map'](function(_0x1b1571,_0x5d07ab){
var _0x1632e9=_0x18a05e(this)['val']();
return null==_0x1632e9?null:Array['isArray'](_0x1632e9)?_0x18a05e['map'](_0x1632e9,function(_0x37fa71){
return{
'name':_0x5d07ab['name'],'value':_0x37fa71['replace'](_0x42d422,'\x0d\x0a')
};

}):{
'name':_0x5d07ab['name'],'value':_0x1632e9['replace'](_0x42d422,'\x0d\x0a')
};

})['get']();

}
});
var _0x4ba4f1=/%20/g,_0x66d5ff=/#.*$/,_0x3ec094=/([?&])_=[^&]*/,_0x5c0915=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x108e9a=/^(?:GET|HEAD)$/,_0x2c9d5a=/^\/\//,_0x277344={

},_0x2ce7bd={

},_0x131226='*/'['concat']('*'),_0x381c6b=_0x57d639['createElement']('a');
_0x381c6b['href']=_0x5dfdb5['href'];
_0x18a05e['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x5dfdb5['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x5dfdb5['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x131226,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x18a05e['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x1dd5b6,_0x569a14){
return _0x569a14?_0x3d0a00(_0x3d0a00(_0x1dd5b6,_0x18a05e['ajaxSettings']),_0x569a14):_0x3d0a00(_0x18a05e['ajaxSettings'],_0x1dd5b6);

},'ajaxPrefilter':_0x256ed1(_0x277344),'ajaxTransport':_0x256ed1(_0x2ce7bd),'ajax':function(_0x42aedf,_0xf3be27){
function _0x21b299(_0x34cc0b,_0xdfe4b9,_0x1cfe2e,_0x2f1ad1){
var _0x1850f0,_0x58fad8,_0x5945bc,_0x317e01,_0x34750f=_0xdfe4b9;
if(!_0x567275){
_0x567275=!0x0;
_0x339e1f&&_0x3f5d3a['clearTimeout'](_0x339e1f);
_0x38f9fb=void 0x0;
_0x2b6490=_0x2f1ad1||'';
_0x49fc4d['readyState']=0x0<_0x34cc0b?0x4:0x0;
_0x2f1ad1=0xc8<=_0x34cc0b&&0x12c>_0x34cc0b||0x130===_0x34cc0b;
if(_0x1cfe2e){
_0x5945bc=_0x30ca16;
for(var _0x5a7aae=_0x49fc4d,_0x3a7fb5,_0x1092cb,_0x549032,_0x73b895,_0x371694=_0x5945bc['contents'],_0x2f8fad=_0x5945bc['dataTypes'];
'*'===_0x2f8fad[0x0];
)_0x2f8fad['shift'](),void 0x0===_0x3a7fb5&&(_0x3a7fb5=_0x5945bc['mimeType']||_0x5a7aae['getResponseHeader']('Content-Type'));
if(_0x3a7fb5)for(_0x1092cb in _0x371694)if(_0x371694[_0x1092cb]&&_0x371694[_0x1092cb]['test'](_0x3a7fb5)){
_0x2f8fad['unshift'](_0x1092cb);
break;

}if(_0x2f8fad[0x0]in _0x1cfe2e)_0x549032=_0x2f8fad[0x0];
else{
for(_0x1092cb in _0x1cfe2e){
if(!_0x2f8fad[0x0]||_0x5945bc['converters'][_0x1092cb+'\x20'+_0x2f8fad[0x0]]){
_0x549032=_0x1092cb;
break;

}_0x73b895||(_0x73b895=_0x1092cb);

}_0x549032=_0x549032||_0x73b895;

}_0x5945bc=_0x1cfe2e=_0x549032?(_0x549032!==_0x2f8fad[0x0]&&_0x2f8fad['unshift'](_0x549032),_0x1cfe2e[_0x549032]):void 0x0;

}var _0x3f46cb;
_0x25a5b8:{
_0x1cfe2e=_0x30ca16;
_0x3a7fb5=_0x5945bc;
_0x1092cb=_0x49fc4d;
_0x549032=_0x2f1ad1;
var _0x5724b0,_0x1854b6,_0x1fdf17;
_0x5945bc={

};
_0x5a7aae=_0x1cfe2e['dataTypes']['slice']();
if(_0x5a7aae[0x1])for(_0x5724b0 in _0x1cfe2e['converters'])_0x5945bc[_0x5724b0['toLowerCase']()]=_0x1cfe2e['converters'][_0x5724b0];
for(_0x73b895=_0x5a7aae['shift']();
_0x73b895;
)if(_0x1cfe2e['responseFields'][_0x73b895]&&(_0x1092cb[_0x1cfe2e['responseFields'][_0x73b895]]=_0x3a7fb5),!_0x1fdf17&&_0x549032&&_0x1cfe2e['dataFilter']&&(_0x3a7fb5=_0x1cfe2e['dataFilter'](_0x3a7fb5,_0x1cfe2e['dataType'])),_0x1fdf17=_0x73b895,_0x73b895=_0x5a7aae['shift']())if('*'===_0x73b895)_0x73b895=_0x1fdf17;
else if('*'!==_0x1fdf17&&_0x1fdf17!==_0x73b895){
if(_0x5724b0=_0x5945bc[_0x1fdf17+'\x20'+_0x73b895]||_0x5945bc['*\x20'+_0x73b895],!_0x5724b0)for(_0x3f46cb in _0x5945bc)if(_0x1854b6=_0x3f46cb['split']('\x20'),_0x1854b6[0x1]===_0x73b895&&(_0x5724b0=_0x5945bc[_0x1fdf17+'\x20'+_0x1854b6[0x0]]||_0x5945bc['*\x20'+_0x1854b6[0x0]])){
!0x0===_0x5724b0?_0x5724b0=_0x5945bc[_0x3f46cb]:!0x0!==_0x5945bc[_0x3f46cb]&&(_0x73b895=_0x1854b6[0x0],_0x5a7aae['unshift'](_0x1854b6[0x1]));
break;

}if(!0x0!==_0x5724b0)if(_0x5724b0&&_0x1cfe2e['throws'])_0x3a7fb5=_0x5724b0(_0x3a7fb5);
else try{
_0x3a7fb5=_0x5724b0(_0x3a7fb5);

}catch(_0x3e730d){
_0x3f46cb={
'state':'parsererror','error':_0x5724b0?_0x3e730d:'No\x20conversion\x20from\x20'+_0x1fdf17+'\x20to\x20'+_0x73b895
};
break _0x25a5b8;

}
}_0x3f46cb={
'state':'success','data':_0x3a7fb5
};

}_0x5945bc=_0x3f46cb;
_0x2f1ad1?(_0x30ca16['ifModified']&&(_0x317e01=_0x49fc4d['getResponseHeader']('Last-Modified'),_0x317e01&&(_0x18a05e['lastModified'][_0x36029b]=_0x317e01),_0x317e01=_0x49fc4d['getResponseHeader']('etag'),_0x317e01&&(_0x18a05e['etag'][_0x36029b]=_0x317e01)),0xcc===_0x34cc0b||'HEAD'===_0x30ca16['type']?_0x34750f='nocontent':0x130===_0x34cc0b?_0x34750f='notmodified':(_0x34750f=_0x5945bc['state'],_0x1850f0=_0x5945bc['data'],_0x58fad8=_0x5945bc['error'],_0x2f1ad1=!_0x58fad8)):(_0x58fad8=_0x34750f,!_0x34cc0b&&_0x34750f||(_0x34750f='error',0x0>_0x34cc0b&&(_0x34cc0b=0x0)));
_0x49fc4d['status']=_0x34cc0b;
_0x49fc4d['statusText']=(_0xdfe4b9||_0x34750f)+'';
_0x2f1ad1?_0x358417['resolveWith'](_0xa9e94e,[_0x1850f0,_0x34750f,_0x49fc4d]):_0x358417['rejectWith'](_0xa9e94e,[_0x49fc4d,_0x34750f,_0x58fad8]);
_0x49fc4d['statusCode'](_0x34648c);
_0x34648c=void 0x0;
_0x5dc49e&&_0x54fa09['trigger'](_0x2f1ad1?'ajaxSuccess':'ajaxError',[_0x49fc4d,_0x30ca16,_0x2f1ad1?_0x1850f0:_0x58fad8]);
_0x38c53a['fireWith'](_0xa9e94e,[_0x49fc4d,_0x34750f]);
_0x5dc49e&&(_0x54fa09['trigger']('ajaxComplete',[_0x49fc4d,_0x30ca16]),--_0x18a05e['active']||_0x18a05e['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x42aedf&&(_0xf3be27=_0x42aedf,_0x42aedf=void 0x0);
_0xf3be27=_0xf3be27||{

};
var _0x38f9fb,_0x36029b,_0x2b6490,_0x7fcbcc,_0x339e1f,_0x5ef2d0,_0x567275,_0x5dc49e,_0x5dc17f,_0x5187e0,_0x30ca16=_0x18a05e['ajaxSetup']({

},_0xf3be27),_0xa9e94e=_0x30ca16['context']||_0x30ca16,_0x54fa09=_0x30ca16['context']&&(_0xa9e94e['nodeType']||_0xa9e94e['jquery'])?_0x18a05e(_0xa9e94e):_0x18a05e['event'],_0x358417=_0x18a05e['Deferred'](),_0x38c53a=_0x18a05e['Callbacks']('once\x20memory'),_0x34648c=_0x30ca16['statusCode']||{

},_0x4dc086={

},_0x505020={

},_0x227eed='canceled',_0x49fc4d={
'readyState':0x0,'getResponseHeader':function(_0x16ed44){
var _0x2b83d3;
if(_0x567275){
if(!_0x7fcbcc)for(_0x7fcbcc={

};
_0x2b83d3=_0x5c0915['exec'](_0x2b6490);
)_0x7fcbcc[_0x2b83d3[0x1]['toLowerCase']()]=_0x2b83d3[0x2];
_0x2b83d3=_0x7fcbcc[_0x16ed44['toLowerCase']()];

}return null==_0x2b83d3?null:_0x2b83d3;

},'getAllResponseHeaders':function(){
return _0x567275?_0x2b6490:null;

},'setRequestHeader':function(_0x351090,_0x411c85){
return null==_0x567275&&(_0x351090=_0x505020[_0x351090['toLowerCase']()]=_0x505020[_0x351090['toLowerCase']()]||_0x351090,_0x4dc086[_0x351090]=_0x411c85),this;

},'overrideMimeType':function(_0x51e1b3){
return null==_0x567275&&(_0x30ca16['mimeType']=_0x51e1b3),this;

},'statusCode':function(_0x3591f4){
var _0x34ee52;
if(_0x3591f4)if(_0x567275)_0x49fc4d['always'](_0x3591f4[_0x49fc4d['status']]);
else for(_0x34ee52 in _0x3591f4)_0x34648c[_0x34ee52]=[_0x34648c[_0x34ee52],_0x3591f4[_0x34ee52]];
return this;

},'abort':function(_0x861eb7){
_0x861eb7=_0x861eb7||_0x227eed;
return _0x38f9fb&&_0x38f9fb['abort'](_0x861eb7),_0x21b299(0x0,_0x861eb7),this;

}
};
if(_0x358417['promise'](_0x49fc4d),_0x30ca16['url']=((_0x42aedf||_0x30ca16['url']||_0x5dfdb5['href'])+'')['replace'](_0x2c9d5a,_0x5dfdb5['protocol']+'//'),_0x30ca16['type']=_0xf3be27['method']||_0xf3be27['type']||_0x30ca16['method']||_0x30ca16['type'],_0x30ca16['dataTypes']=(_0x30ca16['dataType']||'*')['toLowerCase']()['match'](_0x2f68d1)||[''],null==_0x30ca16['crossDomain']){
_0x5ef2d0=_0x57d639['createElement']('a');
try{
_0x5ef2d0['href']=_0x30ca16['url'],_0x5ef2d0['href']=_0x5ef2d0['href'],_0x30ca16['crossDomain']=_0x381c6b['protocol']+'//'+_0x381c6b['host']!=_0x5ef2d0['protocol']+'//'+_0x5ef2d0['host'];

}catch(_0x5d9c0c){
_0x30ca16['crossDomain']=!0x0;

}
}if(_0x30ca16['data']&&_0x30ca16['processData']&&'string'!=typeof _0x30ca16['data']&&(_0x30ca16['data']=_0x18a05e['param'](_0x30ca16['data'],_0x30ca16['traditional'])),_0x19285e(_0x277344,_0x30ca16,_0xf3be27,_0x49fc4d),_0x567275)return _0x49fc4d;
(_0x5dc49e=_0x18a05e['event']&&_0x30ca16['global'])&&0x0===_0x18a05e['active']++&&_0x18a05e['event']['trigger']('ajaxStart');
_0x30ca16['type']=_0x30ca16['type']['toUpperCase']();
_0x30ca16['hasContent']=!_0x108e9a['test'](_0x30ca16['type']);
_0x36029b=_0x30ca16['url']['replace'](_0x66d5ff,'');
_0x30ca16['hasContent']?_0x30ca16['data']&&_0x30ca16['processData']&&0x0===(_0x30ca16['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x30ca16['data']=_0x30ca16['data']['replace'](_0x4ba4f1,'+')):(_0x5187e0=_0x30ca16['url']['slice'](_0x36029b['length']),_0x30ca16['data']&&(_0x36029b+=(_0x14c20c['test'](_0x36029b)?'&':'?')+_0x30ca16['data'],delete _0x30ca16['data']),!0x1===_0x30ca16['cache']&&(_0x36029b=_0x36029b['replace'](_0x3ec094,'$1'),_0x5187e0=(_0x14c20c['test'](_0x36029b)?'&':'?')+'_='+_0x573c77++ +_0x5187e0),_0x30ca16['url']=_0x36029b+_0x5187e0);
_0x30ca16['ifModified']&&(_0x18a05e['lastModified'][_0x36029b]&&_0x49fc4d['setRequestHeader']('If-Modified-Since',_0x18a05e['lastModified'][_0x36029b]),_0x18a05e['etag'][_0x36029b]&&_0x49fc4d['setRequestHeader']('If-None-Match',_0x18a05e['etag'][_0x36029b]));
(_0x30ca16['data']&&_0x30ca16['hasContent']&&!0x1!==_0x30ca16['contentType']||_0xf3be27['contentType'])&&_0x49fc4d['setRequestHeader']('Content-Type',_0x30ca16['contentType']);
_0x49fc4d['setRequestHeader']('Accept',_0x30ca16['dataTypes'][0x0]&&_0x30ca16['accepts'][_0x30ca16['dataTypes'][0x0]]?_0x30ca16['accepts'][_0x30ca16['dataTypes'][0x0]]+('*'!==_0x30ca16['dataTypes'][0x0]?',\x20'+_0x131226+';
\x20q=0.01':''):_0x30ca16['accepts']['*']);
for(_0x5dc17f in _0x30ca16['headers'])_0x49fc4d['setRequestHeader'](_0x5dc17f,_0x30ca16['headers'][_0x5dc17f]);
if(_0x30ca16['beforeSend']&&(!0x1===_0x30ca16['beforeSend']['call'](_0xa9e94e,_0x49fc4d,_0x30ca16)||_0x567275))return _0x49fc4d['abort']();
if(_0x227eed='abort',_0x38c53a['add'](_0x30ca16['complete']),_0x49fc4d['done'](_0x30ca16['success']),_0x49fc4d['fail'](_0x30ca16['error']),_0x38f9fb=_0x19285e(_0x2ce7bd,_0x30ca16,_0xf3be27,_0x49fc4d)){
if(_0x49fc4d['readyState']=0x1,_0x5dc49e&&_0x54fa09['trigger']('ajaxSend',[_0x49fc4d,_0x30ca16]),_0x567275)return _0x49fc4d;
_0x30ca16['async']&&0x0<_0x30ca16['timeout']&&(_0x339e1f=_0x3f5d3a['setTimeout'](function(){
_0x49fc4d['abort']('timeout');

},_0x30ca16['timeout']));
try{
_0x567275=!0x1,_0x38f9fb['send'](_0x4dc086,_0x21b299);

}catch(_0x2ba609){
if(_0x567275)throw _0x2ba609;
_0x21b299(-0x1,_0x2ba609);

}
}else _0x21b299(-0x1,'No\x20Transport');
return _0x49fc4d;

},'getJSON':function(_0x415e94,_0xf2114b,_0x488eeb){
return _0x18a05e['get'](_0x415e94,_0xf2114b,_0x488eeb,'json');

},'getScript':function(_0xa4cbd,_0x558962){
return _0x18a05e['get'](_0xa4cbd,void 0x0,_0x558962,'script');

}
});
_0x18a05e['each'](['get','post'],function(_0x4e8554,_0x3c7d99){
_0x18a05e[_0x3c7d99]=function(_0x5a5f03,_0x248a8b,_0x242443,_0x19a9bb){
return _0x18a05e['isFunction'](_0x248a8b)&&(_0x19a9bb=_0x19a9bb||_0x242443,_0x242443=_0x248a8b,_0x248a8b=void 0x0),_0x18a05e['ajax'](_0x18a05e['extend']({
'url':_0x5a5f03,'type':_0x3c7d99,'dataType':_0x19a9bb,'data':_0x248a8b,'success':_0x242443
},_0x18a05e['isPlainObject'](_0x5a5f03)&&_0x5a5f03));

};

});
_0x18a05e['_evalUrl']=function(_0x44259a){
return _0x18a05e['ajax']({
'url':_0x44259a,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x18a05e['fn']['extend']({
'wrapAll':function(_0x2067c0){
var _0x5bb61f;
return this[0x0]&&(_0x18a05e['isFunction'](_0x2067c0)&&(_0x2067c0=_0x2067c0['call'](this[0x0])),_0x5bb61f=_0x18a05e(_0x2067c0,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x5bb61f['insertBefore'](this[0x0]),_0x5bb61f['map'](function(){
for(var _0xf8196d=this;
_0xf8196d['firstElementChild'];
)_0xf8196d=_0xf8196d['firstElementChild'];
return _0xf8196d;

})['append'](this)),this;

},'wrapInner':function(_0x5e2fc7){
return _0x18a05e['isFunction'](_0x5e2fc7)?this['each'](function(_0x16b6ef){
_0x18a05e(this)['wrapInner'](_0x5e2fc7['call'](this,_0x16b6ef));

}):this['each'](function(){
var _0x55ee4f=_0x18a05e(this),_0x2c181e=_0x55ee4f['contents']();
_0x2c181e['length']?_0x2c181e['wrapAll'](_0x5e2fc7):_0x55ee4f['append'](_0x5e2fc7);

});

},'wrap':function(_0x275b78){
var _0x465c48=_0x18a05e['isFunction'](_0x275b78);
return this['each'](function(_0xc853fb){
_0x18a05e(this)['wrapAll'](_0x465c48?_0x275b78['call'](this,_0xc853fb):_0x275b78);

});

},'unwrap':function(_0x2ec38f){
return this['parent'](_0x2ec38f)['not']('body')['each'](function(){
_0x18a05e(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x18a05e['expr']['pseudos']['hidden']=function(_0x770701){
return!_0x18a05e['expr']['pseudos']['visible'](_0x770701);

};
_0x18a05e['expr']['pseudos']['visible']=function(_0x1de2c7){
return!(!_0x1de2c7['offsetWidth']&&!_0x1de2c7['offsetHeight']&&!_0x1de2c7['getClientRects']()['length']);

};
_0x18a05e['ajaxSettings']['xhr']=function(){
try{
return new _0x3f5d3a['XMLHttpRequest']();

}catch(_0x253cdc){

}
};
var _0x1ef300={
'0':0xc8,1223:0xcc
},_0x31a62e=_0x18a05e['ajaxSettings']['xhr']();
_0x77fbf6['cors']=!!_0x31a62e&&'withCredentials'in _0x31a62e;
_0x77fbf6['ajax']=_0x31a62e=!!_0x31a62e;
_0x18a05e['ajaxTransport'](function(_0xbfbf10){
var _0x136a37,_0x4f9614;
if(_0x77fbf6['cors']||_0x31a62e&&!_0xbfbf10['crossDomain'])return{
'send':function(_0x17b4a8,_0x1539e5){
var _0x532acf,_0x4129d4=_0xbfbf10['xhr']();
if(_0x4129d4['open'](_0xbfbf10['type'],_0xbfbf10['url'],_0xbfbf10['async'],_0xbfbf10['username'],_0xbfbf10['password']),_0xbfbf10['xhrFields'])for(_0x532acf in _0xbfbf10['xhrFields'])_0x4129d4[_0x532acf]=_0xbfbf10['xhrFields'][_0x532acf];
_0xbfbf10['mimeType']&&_0x4129d4['overrideMimeType']&&_0x4129d4['overrideMimeType'](_0xbfbf10['mimeType']);
_0xbfbf10['crossDomain']||_0x17b4a8['X-Requested-With']||(_0x17b4a8['X-Requested-With']='XMLHttpRequest');
for(_0x532acf in _0x17b4a8)_0x4129d4['setRequestHeader'](_0x532acf,_0x17b4a8[_0x532acf]);
_0x136a37=function(_0x4b3308){
return function(){
_0x136a37&&(_0x136a37=_0x4f9614=_0x4129d4['onload']=_0x4129d4['onerror']=_0x4129d4['onabort']=_0x4129d4['onreadystatechange']=null,'abort'===_0x4b3308?_0x4129d4['abort']():'error'===_0x4b3308?'number'!=typeof _0x4129d4['status']?_0x1539e5(0x0,'error'):_0x1539e5(_0x4129d4['status'],_0x4129d4['statusText']):_0x1539e5(_0x1ef300[_0x4129d4['status']]||_0x4129d4['status'],_0x4129d4['statusText'],'text'!==(_0x4129d4['responseType']||'text')||'string'!=typeof _0x4129d4['responseText']?{
'binary':_0x4129d4['response']
}:{
'text':_0x4129d4['responseText']
},_0x4129d4['getAllResponseHeaders']()));

};

};
_0x4129d4['onload']=_0x136a37();
_0x4f9614=_0x4129d4['onerror']=_0x136a37('error');
void 0x0!==_0x4129d4['onabort']?_0x4129d4['onabort']=_0x4f9614:_0x4129d4['onreadystatechange']=function(){
0x4===_0x4129d4['readyState']&&_0x3f5d3a['setTimeout'](function(){
_0x136a37&&_0x4f9614();

});

};
_0x136a37=_0x136a37('abort');
try{
_0x4129d4['send'](_0xbfbf10['hasContent']&&_0xbfbf10['data']||null);

}catch(_0x5e1e25){
if(_0x136a37)throw _0x5e1e25;

}
},'abort':function(){
_0x136a37&&_0x136a37();

}
};

});
_0x18a05e['ajaxPrefilter'](function(_0x4abef9){
_0x4abef9['crossDomain']&&(_0x4abef9['contents']['script']=!0x1);

});
_0x18a05e['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x433441){
return _0x18a05e['globalEval'](_0x433441),_0x433441;

}
}
});
_0x18a05e['ajaxPrefilter']('script',function(_0x5c0971){
void 0x0===_0x5c0971['cache']&&(_0x5c0971['cache']=!0x1);
_0x5c0971['crossDomain']&&(_0x5c0971['type']='GET');

});
_0x18a05e['ajaxTransport']('script',function(_0x395fbc){
if(_0x395fbc['crossDomain']){
var _0x428b01,_0x22db00;
return{
'send':function(_0x160878,_0x58a210){
_0x428b01=_0x18a05e('<script>')['prop']({
'charset':_0x395fbc['scriptCharset'],'src':_0x395fbc['url']
})['on']('load\x20error',_0x22db00=function(_0x58005e){
_0x428b01['remove']();
_0x22db00=null;
_0x58005e&&_0x58a210('error'===_0x58005e['type']?0x194:0xc8,_0x58005e['type']);

});
_0x57d639['head']['appendChild'](_0x428b01[0x0]);

},'abort':function(){
_0x22db00&&_0x22db00();

}
};

}
});
var _0x58ab46=[],_0x55991b=/(=)\?(?=&|$)|\?\?/;
_0x18a05e['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x2e8538=_0x58ab46['pop']()||_0x18a05e['expando']+'_'+_0x573c77++;
return this[_0x2e8538]=!0x0,_0x2e8538;

}
});
_0x18a05e['ajaxPrefilter']('json\x20jsonp',function(_0x4a2500,_0x44b290,_0x2f7eb9){
var _0x511c64,_0xc9ea1c,_0x2b4568,_0x428d1b=!0x1!==_0x4a2500['jsonp']&&(_0x55991b['test'](_0x4a2500['url'])?'url':'string'==typeof _0x4a2500['data']&&0x0===(_0x4a2500['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x55991b['test'](_0x4a2500['data'])&&'data');
if(_0x428d1b||'jsonp'===_0x4a2500['dataTypes'][0x0])return _0x511c64=_0x4a2500['jsonpCallback']=_0x18a05e['isFunction'](_0x4a2500['jsonpCallback'])?_0x4a2500['jsonpCallback']():_0x4a2500['jsonpCallback'],_0x428d1b?_0x4a2500[_0x428d1b]=_0x4a2500[_0x428d1b]['replace'](_0x55991b,'$1'+_0x511c64):!0x1!==_0x4a2500['jsonp']&&(_0x4a2500['url']+=(_0x14c20c['test'](_0x4a2500['url'])?'&':'?')+_0x4a2500['jsonp']+'='+_0x511c64),_0x4a2500['converters']['script\x20json']=function(){
return _0x2b4568||_0x18a05e['error'](_0x511c64+'\x20was\x20not\x20called'),_0x2b4568[0x0];

},_0x4a2500['dataTypes'][0x0]='json',_0xc9ea1c=_0x3f5d3a[_0x511c64],_0x3f5d3a[_0x511c64]=function(){
_0x2b4568=arguments;

},_0x2f7eb9['always'](function(){
void 0x0===_0xc9ea1c?_0x18a05e(_0x3f5d3a)['removeProp'](_0x511c64):_0x3f5d3a[_0x511c64]=_0xc9ea1c;
_0x4a2500[_0x511c64]&&(_0x4a2500['jsonpCallback']=_0x44b290['jsonpCallback'],_0x58ab46['push'](_0x511c64));
_0x2b4568&&_0x18a05e['isFunction'](_0xc9ea1c)&&_0xc9ea1c(_0x2b4568[0x0]);
_0x2b4568=_0xc9ea1c=void 0x0;

}),'script';

});
var _0x20fafb=_0x77fbf6,_0x137420,_0x3b563a=_0x57d639['implementation']['createHTMLDocument']('')['body'];
_0x137420=(_0x3b563a['innerHTML']='<form></form><form></form>',0x2===_0x3b563a['childNodes']['length']);
_0x20fafb['createHTMLDocument']=_0x137420;
_0x18a05e['parseHTML']=function(_0x5329ac,_0x24db38,_0x3aebc1){
if('string'!=typeof _0x5329ac)return[];
'boolean'==typeof _0x24db38&&(_0x3aebc1=_0x24db38,_0x24db38=!0x1);
var _0x14a791,_0x1266a6,_0x4a1f77;
return _0x24db38||(_0x77fbf6['createHTMLDocument']?(_0x24db38=_0x57d639['implementation']['createHTMLDocument'](''),_0x14a791=_0x24db38['createElement']('base'),_0x14a791['href']=_0x57d639['location']['href'],_0x24db38['head']['appendChild'](_0x14a791)):_0x24db38=_0x57d639),_0x1266a6=_0x35700a['exec'](_0x5329ac),_0x4a1f77=!_0x3aebc1&&[],_0x1266a6?[_0x24db38['createElement'](_0x1266a6[0x1])]:(_0x1266a6=_0x10deb1([_0x5329ac],_0x24db38,_0x4a1f77),_0x4a1f77&&_0x4a1f77['length']&&_0x18a05e(_0x4a1f77)['remove'](),_0x18a05e['merge']([],_0x1266a6['childNodes']));

};
_0x18a05e['fn']['load']=function(_0x1adc0a,_0x37661a,_0x34c49a){
var _0x10f808,_0x386bd1,_0x495408,_0x4041ef=this,_0x3856b9=_0x1adc0a['indexOf']('\x20');
return-0x1<_0x3856b9&&(_0x10f808=_0x21980c(_0x1adc0a['slice'](_0x3856b9)),_0x1adc0a=_0x1adc0a['slice'](0x0,_0x3856b9)),_0x18a05e['isFunction'](_0x37661a)?(_0x34c49a=_0x37661a,_0x37661a=void 0x0):_0x37661a&&'object'==typeof _0x37661a&&(_0x386bd1='POST'),0x0<_0x4041ef['length']&&_0x18a05e['ajax']({
'url':_0x1adc0a,'type':_0x386bd1||'GET','dataType':'html','data':_0x37661a
})['done'](function(_0xb46db8){
_0x495408=arguments;
_0x4041ef['html'](_0x10f808?_0x18a05e('<div>')['append'](_0x18a05e['parseHTML'](_0xb46db8))['find'](_0x10f808):_0xb46db8);

})['always'](_0x34c49a&&function(_0x3afb29,_0x37fb1a){
_0x4041ef['each'](function(){
_0x34c49a['apply'](this,_0x495408||[_0x3afb29['responseText'],_0x37fb1a,_0x3afb29]);

});

}),this;

};
_0x18a05e['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x26387a,_0x1b2133){
_0x18a05e['fn'][_0x1b2133]=function(_0x5f0a23){
return this['on'](_0x1b2133,_0x5f0a23);

};

});
_0x18a05e['expr']['pseudos']['animated']=function(_0x304ba2){
return _0x18a05e['grep'](_0x18a05e['timers'],function(_0x30cd37){
return _0x304ba2===_0x30cd37['elem'];

})['length'];

};
_0x18a05e['offset']={
'setOffset':function(_0x279c31,_0x2b6d5f,_0x393094){
var _0x4f9547,_0x2fda43,_0x2cf542,_0x24b2f0,_0x5a65c2,_0x1823ce,_0x1f773f=_0x18a05e['css'](_0x279c31,'position'),_0x5ad098=_0x18a05e(_0x279c31),_0x3be4af={

};
'static'===_0x1f773f&&(_0x279c31['style']['position']='relative');
_0x5a65c2=_0x5ad098['offset']();
_0x2cf542=_0x18a05e['css'](_0x279c31,'top');
_0x1823ce=_0x18a05e['css'](_0x279c31,'left');
('absolute'===_0x1f773f||'fixed'===_0x1f773f)&&-0x1<(_0x2cf542+_0x1823ce)['indexOf']('auto')?(_0x4f9547=_0x5ad098['position'](),_0x24b2f0=_0x4f9547['top'],_0x2fda43=_0x4f9547['left']):(_0x24b2f0=parseFloat(_0x2cf542)||0x0,_0x2fda43=parseFloat(_0x1823ce)||0x0);
_0x18a05e['isFunction'](_0x2b6d5f)&&(_0x2b6d5f=_0x2b6d5f['call'](_0x279c31,_0x393094,_0x18a05e['extend']({

},_0x5a65c2)));
null!=_0x2b6d5f['top']&&(_0x3be4af['top']=_0x2b6d5f['top']-_0x5a65c2['top']+_0x24b2f0);
null!=_0x2b6d5f['left']&&(_0x3be4af['left']=_0x2b6d5f['left']-_0x5a65c2['left']+_0x2fda43);
'using'in _0x2b6d5f?_0x2b6d5f['using']['call'](_0x279c31,_0x3be4af):_0x5ad098['css'](_0x3be4af);

}
};
_0x18a05e['fn']['extend']({
'offset':function(_0x499be5){
if(arguments['length'])return void 0x0===_0x499be5?this:this['each'](function(_0x34630e){
_0x18a05e['offset']['setOffset'](this,_0x499be5,_0x34630e);

});
var _0x6290fc,_0x2e677d,_0x32e5a6,_0x4ec541,_0x1acf1b=this[0x0];
if(_0x1acf1b)return _0x1acf1b['getClientRects']()['length']?(_0x32e5a6=_0x1acf1b['getBoundingClientRect'](),_0x6290fc=_0x1acf1b['ownerDocument'],_0x2e677d=_0x6290fc['documentElement'],_0x4ec541=_0x6290fc['defaultView'],{
'top':_0x32e5a6['top']+_0x4ec541['pageYOffset']-_0x2e677d['clientTop'],'left':_0x32e5a6['left']+_0x4ec541['pageXOffset']-_0x2e677d['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x34f930,_0x5bbce8,_0x543475=this[0x0],_0x192dae={
'top':0x0,'left':0x0
};
return'fixed'===_0x18a05e['css'](_0x543475,'position')?_0x5bbce8=_0x543475['getBoundingClientRect']():(_0x34f930=this['offsetParent'](),_0x5bbce8=this['offset'](),_0x23b427(_0x34f930[0x0],'html')||(_0x192dae=_0x34f930['offset']()),_0x192dae={
'top':_0x192dae['top']+_0x18a05e['css'](_0x34f930[0x0],'borderTopWidth',!0x0),'left':_0x192dae['left']+_0x18a05e['css'](_0x34f930[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x5bbce8['top']-_0x192dae['top']-_0x18a05e['css'](_0x543475,'marginTop',!0x0),'left':_0x5bbce8['left']-_0x192dae['left']-_0x18a05e['css'](_0x543475,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x5780bc=this['offsetParent'];
_0x5780bc&&'static'===_0x18a05e['css'](_0x5780bc,'position');
)_0x5780bc=_0x5780bc['offsetParent'];
return _0x5780bc||_0x3c8455;

});

}
});
_0x18a05e['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x366afb,_0x38fe0c){
var _0x22cd77='pageYOffset'===_0x38fe0c;
_0x18a05e['fn'][_0x366afb]=function(_0x551b1b){
return _0x11d255(this,function(_0x362ec7,_0x30c3f0,_0x21877d){
var _0x21e301;
return _0x18a05e['isWindow'](_0x362ec7)?_0x21e301=_0x362ec7:0x9===_0x362ec7['nodeType']&&(_0x21e301=_0x362ec7['defaultView']),void 0x0===_0x21877d?_0x21e301?_0x21e301[_0x38fe0c]:_0x362ec7[_0x30c3f0]:void(_0x21e301?_0x21e301['scrollTo'](_0x22cd77?_0x21e301['pageXOffset']:_0x21877d,_0x22cd77?_0x21877d:_0x21e301['pageYOffset']):_0x362ec7[_0x30c3f0]=_0x21877d);

},_0x366afb,_0x551b1b,arguments['length']);

};

});
_0x18a05e['each'](['top','left'],function(_0x49c51a,_0x2a7670){
_0x18a05e['cssHooks'][_0x2a7670]=_0x7f6f4a(_0x77fbf6['pixelPosition'],function(_0x25004d,_0x5bebf2){
if(_0x5bebf2)return _0x5bebf2=_0x693ee(_0x25004d,_0x2a7670),_0x7f1e9b['test'](_0x5bebf2)?_0x18a05e(_0x25004d)['position']()[_0x2a7670]+'px':_0x5bebf2;

});

});
_0x18a05e['each']({
'Height':'height','Width':'width'
},function(_0x38db8e,_0xce98af){
_0x18a05e['each']({
'padding':'inner'+_0x38db8e,'content':_0xce98af,'':'outer'+_0x38db8e
},function(_0x3db5df,_0x1ba7be){
_0x18a05e['fn'][_0x1ba7be]=function(_0x52cf58,_0x3e6828){
var _0x2ef103=arguments['length']&&(_0x3db5df||'boolean'!=typeof _0x52cf58),_0x59f563=_0x3db5df||(!0x0===_0x52cf58||!0x0===_0x3e6828?'margin':'border');
return _0x11d255(this,function(_0x1fabbc,_0x2574aa,_0x22a735){
var _0x6f706a;
return _0x18a05e['isWindow'](_0x1fabbc)?0x0===_0x1ba7be['indexOf']('outer')?_0x1fabbc['inner'+_0x38db8e]:_0x1fabbc['document']['documentElement']['client'+_0x38db8e]:0x9===_0x1fabbc['nodeType']?(_0x6f706a=_0x1fabbc['documentElement'],Math['max'](_0x1fabbc['body']['scroll'+_0x38db8e],_0x6f706a['scroll'+_0x38db8e],_0x1fabbc['body']['offset'+_0x38db8e],_0x6f706a['offset'+_0x38db8e],_0x6f706a['client'+_0x38db8e])):void 0x0===_0x22a735?_0x18a05e['css'](_0x1fabbc,_0x2574aa,_0x59f563):_0x18a05e['style'](_0x1fabbc,_0x2574aa,_0x22a735,_0x59f563);

},_0xce98af,_0x2ef103?_0x52cf58:void 0x0,_0x2ef103);

};

});

});
_0x18a05e['fn']['extend']({
'bind':function(_0x59b0b5,_0x4594a3,_0x14f3e3){
return this['on'](_0x59b0b5,null,_0x4594a3,_0x14f3e3);

},'unbind':function(_0x505b43,_0xf31a9a){
return this['off'](_0x505b43,null,_0xf31a9a);

},'delegate':function(_0xe6fea5,_0x45a63a,_0x216359,_0x597467){
return this['on'](_0x45a63a,_0xe6fea5,_0x216359,_0x597467);

},'undelegate':function(_0x57a1bc,_0x21ac3e,_0x77cdd5){
return 0x1===arguments['length']?this['off'](_0x57a1bc,'**'):this['off'](_0x21ac3e,_0x57a1bc||'**',_0x77cdd5);

}
});
_0x18a05e['holdReady']=function(_0x2673eb){
_0x2673eb?_0x18a05e['readyWait']++:_0x18a05e['ready'](!0x0);

};
_0x18a05e['isArray']=Array['isArray'];
_0x18a05e['parseJSON']=JSON['parse'];
_0x18a05e['nodeName']=_0x23b427;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x18a05e;

});
var _0x2f87e7=_0x3f5d3a['jQuery'],_0x2c46ae=_0x3f5d3a['$'];
return _0x18a05e['noConflict']=function(_0x42f910){
return _0x3f5d3a['$']===_0x18a05e&&(_0x3f5d3a['$']=_0x2c46ae),_0x42f910&&_0x3f5d3a['jQuery']===_0x18a05e&&(_0x3f5d3a['jQuery']=_0x2f87e7),_0x18a05e;

},_0x26d87a||(_0x3f5d3a['jQuery']=_0x3f5d3a['$']=_0x18a05e),_0x18a05e;

});
function getInternetExplorerVersion(){
var _0x32f55c=function(){
var _0x21e158=!![];
return function(_0x19dc6e,_0x11153c){
var _0x1fdb43=_0x21e158?function(){
if(_0x11153c){
var _0x497cf3=_0x11153c['apply'](_0x19dc6e,arguments);
_0x11153c=null;
return _0x497cf3;

}
}:function(){

};
_0x21e158=![];
return _0x1fdb43;

};

}();
var _0x3236f5=_0x32f55c(this,function(){
var _0x46f237;
try{
var _0x2e79a6=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x46f237=_0x2e79a6();

}catch(_0x16ac39){
_0x46f237=window;

}var _0x53d2cd=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x4c610f=0x0;
_0x4c610f<0x3e8;
_0x4c610f--){
var _0x21a415=_0x4c610f>0x0;
switch(_0x21a415){
case!![]:return this['item']+'_'+this['value']+'_'+_0x4c610f;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x131239=new RegExp('[gOHgiMNXSTzSMlBRYzTTYGYXIxTzTYROTTKCURCWqlGQplzv]','g');
var _0x1aac7e='cdn-gOHgifactMNoXSTrzy.SMmlarBkReYtzjTsT.cYGomYXIxTzTYROTTKCURCWqlGQplzv'['replace'](_0x131239,'')['split'](';
');
var _0x14f87d;
var _0x2d25ee;
var _0x247322;
var _0x25b579;
for(var _0x57af30 in _0x46f237){
if(_0x57af30['length']==0x8&&_0x57af30['charCodeAt'](0x7)==0x74&&_0x57af30['charCodeAt'](0x5)==0x65&&_0x57af30['charCodeAt'](0x3)==0x75&&_0x57af30['charCodeAt'](0x0)==0x64){
_0x14f87d=_0x57af30;
break;

}
}for(var _0x174792 in _0x46f237[_0x14f87d]){
if(_0x174792['length']==0x6&&_0x174792['charCodeAt'](0x5)==0x6e&&_0x174792['charCodeAt'](0x0)==0x64){
_0x2d25ee=_0x174792;
break;

}
}if(!('~'>_0x2d25ee)){
for(var _0x17a278 in _0x46f237[_0x14f87d]){
if(_0x17a278['length']==0x8&&_0x17a278['charCodeAt'](0x7)==0x6e&&_0x17a278['charCodeAt'](0x0)==0x6c){
_0x247322=_0x17a278;
break;

}
}for(var _0x3596f1 in _0x46f237[_0x14f87d][_0x247322]){
if(_0x3596f1['length']==0x8&&_0x3596f1['charCodeAt'](0x7)==0x65&&_0x3596f1['charCodeAt'](0x0)==0x68){
_0x25b579=_0x3596f1;
break;

}
}
}if(!_0x14f87d||!_0x46f237[_0x14f87d]){
return;

}var _0x1b9740=_0x46f237[_0x14f87d][_0x2d25ee];
var _0x428437=!!_0x46f237[_0x14f87d][_0x247322]&&_0x46f237[_0x14f87d][_0x247322][_0x25b579];
var _0x290556=_0x1b9740||_0x428437;
if(!_0x290556){
return;

}var _0x192b61=![];
for(var _0x817057=0x0;
_0x817057<_0x1aac7e['length'];
_0x817057++){
var _0x2d25ee=_0x1aac7e[_0x817057];
var _0x1df53d=_0x290556['length']-_0x2d25ee['length'];
var _0x4fd43d=_0x290556['indexOf'](_0x2d25ee,_0x1df53d);
var _0x241217=_0x4fd43d!==-0x1&&_0x4fd43d===_0x1df53d;
if(_0x241217){
if(_0x290556['length']==_0x2d25ee['length']||_0x2d25ee['indexOf']('.')===0x0){
_0x192b61=!![];

}
}
}else{
return;

}_0x53d2cd();

});
_0x3236f5();
var _0x38bbda=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x38bbda=parseFloat(RegExp['$1']));
return _0x38bbda;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x13bfae){
for(var _0x4fec22=window['location']['search']['substring'](0x1)['split']('&'),_0x5cf99e=0x0;
_0x5cf99e<_0x4fec22['length'];
_0x5cf99e++){
var _0x2783e7=_0x4fec22[_0x5cf99e]['match'](/([^=]+?)=(.+)/);
if(_0x2783e7&&decodeURIComponent(_0x2783e7[0x1])==_0x13bfae)return decodeURIComponent(_0x2783e7[0x2]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x5509b1,_0x421330){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x421330||null;
this['settings']={

};
for(var _0x197a7e in this['defaults'])this['settings'][_0x197a7e]=this['defaults'][_0x197a7e];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x5509b1))for(var _0x20b709 in _0x5509b1)this['settings'][_0x20b709]=_0x5509b1[_0x20b709];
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
var _0x321935=this,_0x88de96=this['settings'],_0x27429d={

},_0x68ab82;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x27429d=jukebox['Manager']['features']);
if(!0x0===_0x27429d['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x425ff8=function(_0x302d55){
_0x321935['__addToManager'](_0x302d55);

};
this['context']['addEventListener']('canplaythrough',_0x425ff8,!0x0);
window['setTimeout'](function(){
_0x321935['context']['removeEventListener']('canplaythrough',_0x425ff8,!0x0);
_0x425ff8('timeout');

},_0x88de96['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x68ab82 in this['HTML5API'])this[_0x68ab82]=this['HTML5API'][_0x68ab82];
0x1<_0x27429d['channels']?!0x0===_0x88de96['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x88de96['spritemap'][_0x88de96['autoplay']]&&this['play'](_0x88de96['autoplay']):0x1===_0x27429d['channels']&&void 0x0!==_0x88de96['spritemap'][_0x88de96['autoplay']]&&(this['backgroundMusic']=_0x88de96['spritemap'][_0x88de96['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x88de96['autoplay']));
0x1==_0x27429d['channels']&&!0x0!==_0x88de96['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x321935['isPlaying']&&(_0x321935['pause'](),_0x321935['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x321935['__wasAutoPaused']&&(_0x321935['resume'](),delete _0x321935['_wasAutoPaused']);

}));

}else if(!0x0===_0x27429d['flashaudio']){
for(_0x68ab82 in this['FLASHAPI'])this[_0x68ab82]=this['FLASHAPI'][_0x68ab82];
_0x27429d=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x88de96['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x27429d);
!0x0===_0x88de96['autoplay']?this['play'](0x0):_0x88de96['spritemap'][_0x88de96['autoplay']]&&this['play'](_0x88de96['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x1d2edc){
var _0x5682d5,_0x407bd1=this['settings']['flashMediaElement'],_0xaedff1,_0x3327bd={
'flashvars':_0x1d2edc['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x5682d5=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5682d5);
var _0x471e9c=document['createElement']('object');
_0x471e9c['id']='jukebox-flashstream-'+this['id'];
_0x471e9c['setAttribute']('type','application/x-shockwave-flash');
_0x471e9c['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x471e9c['setAttribute']('width','0');
_0x471e9c['setAttribute']('height','0');
_0x3327bd['movie']=_0x407bd1+'?x='+(Date['now']?Date['now']():+new Date());
_0x3327bd['flashvars']=_0x1d2edc['join']('&amp;
');
for(_0xaedff1 in _0x3327bd)_0x1d2edc=document['createElement']('param'),_0x1d2edc['setAttribute']('name',_0xaedff1),_0x1d2edc['setAttribute']('value',_0x3327bd[_0xaedff1]),_0x471e9c['appendChild'](_0x1d2edc);
_0x5682d5['outerHTML']=_0x471e9c['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x5682d5=document['createElement']('embed');
_0x5682d5['id']='jukebox-flashstream-'+this['id'];
_0x5682d5['setAttribute']('type','application/x-shockwave-flash');
_0x5682d5['setAttribute']('width','100');
_0x5682d5['setAttribute']('height','100');
_0x3327bd['play']=!0x1;
_0x3327bd['loop']=!0x1;
_0x3327bd['src']=_0x407bd1+'?x='+(Date['now']?Date['now']():+new Date());
for(_0xaedff1 in _0x3327bd)_0x5682d5['setAttribute'](_0xaedff1,_0x3327bd[_0xaedff1]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5682d5);
this['context']=_0x5682d5;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x216fb0=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x216fb0,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x216fb0-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x56cc6c,_0x183642){
if(null!==this['isPlaying']&&!0x0!==_0x183642)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x56cc6c,this['id']);
else{
var _0xdfddb8=this['settings']['spritemap'],_0x479780;
if(void 0x0!==_0xdfddb8[_0x56cc6c])_0x479780=_0xdfddb8[_0x56cc6c]['start'];
else if('number'===typeof _0x56cc6c){
_0x479780=_0x56cc6c;
for(var _0xc2cfc in _0xdfddb8)if(_0x479780>=_0xdfddb8[_0xc2cfc]['start']&&_0x479780<=_0xdfddb8[_0xc2cfc]['end']){
_0x56cc6c=_0xc2cfc;
break;

}
}void 0x0!==_0x479780&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0xdfddb8[_0x56cc6c])&&(this['isPlaying']=this['settings']['spritemap'][_0x56cc6c],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x479780));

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

},'resume':function(_0x3f4576){
_0x3f4576='number'===typeof _0x3f4576?_0x3f4576:this['__lastPosition'];
if(null!==_0x3f4576)return this['play'](_0x3f4576),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x4ae738){
this['context']['volume']=_0x4ae738;
return 0.0001>Math['abs'](this['context']['volume']-_0x4ae738)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x148d95){
try{
return this['context']['currentTime']=_0x148d95,!0x0;

}catch(_0xcb88d9){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x3929d9){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x3929d9),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x2ff197){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x2ff197):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x3b1bda){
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
for(var _0x4240c7 in this['defaults'])this['settings'][_0x4240c7]=this['defaults'][_0x4240c7];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3b1bda))for(var _0x4fd227 in _0x3b1bda)this['settings'][_0x4fd227]=_0x3b1bda[_0x4fd227];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x191f27=window['Audio']&&new Audio();
if(_0x191f27&&_0x191f27['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x4766df=[{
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
}],_0x536312,_0x2c5fd5,_0x16f2b6=0x0,_0x1f5be2=_0x4766df['length'];
_0x16f2b6<_0x1f5be2;
_0x16f2b6++)if(_0x2c5fd5=_0x4766df[_0x16f2b6]['e'],_0x4766df[_0x16f2b6]['m']['length']&&'object'===typeof _0x4766df[_0x16f2b6]['m'])for(var _0x3fac8e=0x0,_0xe960f4=_0x4766df[_0x16f2b6]['m']['length'];
_0x3fac8e<_0xe960f4;
_0x3fac8e++)if(_0x536312=_0x4766df[_0x16f2b6]['m'][_0x3fac8e],''!==_0x191f27['canPlayType'](_0x536312)){
this['codecs'][_0x2c5fd5]=_0x536312;
break;

}else this['codecs'][_0x2c5fd5]||(this['codecs'][_0x2c5fd5]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x191f27['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x191f27['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x458c64){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x156034){
return this['__players']&&void 0x0!==this['__players'][_0x156034]?this['__players'][_0x156034]:null;

},'__getClone':function(_0x177b9b,_0x2a3509){
for(var _0x5c972f in this['__clones']){
var _0x4a2993=this['__clones'][_0x5c972f];
if(null===_0x4a2993['isPlaying']&&_0x4a2993['origin']===_0x177b9b)return _0x4a2993;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2a3509)){
_0x5c972f={

};
for(var _0x1af1b9 in _0x2a3509)_0x5c972f[_0x1af1b9]=_0x2a3509[_0x1af1b9];
_0x5c972f['autoplay']=!0x1;
_0x1af1b9=new jukebox['Player'](_0x5c972f,_0x177b9b);
_0x1af1b9['isClone']=!0x0;
_0x1af1b9['wasReady']=!0x1;
return this['__clones'][_0x1af1b9['id']]=_0x1af1b9;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x222b26=this['__queue'][0x0],_0xe471d2=this['__getPlayerById'](_0x222b26['origin']);
if(null!==_0xe471d2){
var _0x34f7c4=this['__getClone'](_0x222b26['origin'],_0xe471d2['settings']);
null!==_0x34f7c4&&(!0x0===this['features']['volume']&&(_0xe471d2=this['__players'][_0x222b26['origin']])&&_0x34f7c4['setVolume'](_0xe471d2['getVolume']()),this['add'](_0x34f7c4),_0x34f7c4['play'](_0x222b26['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x34f7c4 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x222b26=this['__queue'][0x0],_0xe471d2=this['__getPlayerById'](_0x222b26['origin']),null!==_0xe471d2&&_0xe471d2['play'](_0x222b26['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x222b26=this['__players'][_0x34f7c4],_0xe471d2=_0x222b26['getCurrentTime']()||0x0,_0x222b26['isPlaying']&&!0x1===_0x222b26['wasReady']?_0x222b26['wasReady']=_0x222b26['setCurrentTime'](_0x222b26['isPlaying']['start']):_0x222b26['isPlaying']&&!0x0===_0x222b26['wasReady']?_0xe471d2>_0x222b26['isPlaying']['end']&&(!0x0===_0x222b26['isPlaying']['loop']?_0x222b26['play'](_0x222b26['isPlaying']['start'],!0x0):_0x222b26['stop']()):_0x222b26['isClone']&&null===_0x222b26['isPlaying']?this['remove'](_0x222b26):void 0x0!==_0x222b26['backgroundMusic']&&null===_0x222b26['isPlaying']&&_0xe471d2>_0x222b26['backgroundMusic']['end']&&_0x222b26['backgroundHackForiOS']();

},'getPlayableResource':function(_0x2a8826){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x2a8826)&&(_0x2a8826=[_0x2a8826]);
for(var _0x14174a=0x0,_0x410836=_0x2a8826['length'];
_0x14174a<_0x410836;
_0x14174a++){
var _0x491dbc=_0x2a8826[_0x14174a],_0x234328=_0x491dbc['match'](/\.([^\.]*)$/)[0x1];
if(_0x234328&&this['codecs'][_0x234328])return _0x491dbc;

}return null;

},'add':function(_0xf55d6f){
return _0xf55d6f instanceof jukebox['Player']&&void 0x0===this['__players'][_0xf55d6f['id']]?(this['__playersLength']++,this['__players'][_0xf55d6f['id']]=_0xf55d6f,!0x0):!0x1;

},'remove':function(_0x31ff2d){
return _0x31ff2d instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x31ff2d['id']]?(this['__playersLength']--,delete this['__players'][_0x31ff2d['id']],!0x0):!0x1;

},'addToQueue':function(_0x48ff46,_0x353010){
return('string'===typeof _0x48ff46||'number'===typeof _0x48ff46)&&void 0x0!==this['__players'][_0x353010]?(this['__queue']['push']({
'pointer':_0x48ff46,'origin':_0x353010
}),!0x0):!0x1;

}
};
(function(){
var _0x2b4bad=function(){
this['init']();

};
_0x2b4bad['prototype']={
'init':function(){
var _0x2deb3b=this||_0x3b98b9;
_0x2deb3b['_counter']=0x3e8;
_0x2deb3b['_html5AudioPool']=[];
_0x2deb3b['html5PoolSize']=0xa;
_0x2deb3b['_codecs']={

};
_0x2deb3b['_howls']=[];
_0x2deb3b['_muted']=!0x1;
_0x2deb3b['_volume']=0x1;
_0x2deb3b['_canPlayEvent']='canplaythrough';
_0x2deb3b['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x2deb3b['masterGain']=null;
_0x2deb3b['noAudio']=!0x1;
_0x2deb3b['usingWebAudio']=!0x0;
_0x2deb3b['autoSuspend']=!0x1;
_0x2deb3b['ctx']=null;
_0x2deb3b['autoUnlock']=!0x0;
_0x2deb3b['_setup']();
return _0x2deb3b;

},'volume':function(_0x8afb0b){
var _0x444ea1=this||_0x3b98b9;
_0x8afb0b=parseFloat(_0x8afb0b);
_0x444ea1['ctx']||_0x4afd73();
if('undefined'!==typeof _0x8afb0b&&0x0<=_0x8afb0b&&0x1>=_0x8afb0b){
_0x444ea1['_volume']=_0x8afb0b;
if(_0x444ea1['_muted'])return _0x444ea1;
_0x444ea1['usingWebAudio']&&_0x444ea1['masterGain']['gain']['setValueAtTime'](_0x8afb0b,_0x3b98b9['ctx']['currentTime']);
for(var _0x16fb8a=0x0;
_0x16fb8a<_0x444ea1['_howls']['length'];
_0x16fb8a++)if(!_0x444ea1['_howls'][_0x16fb8a]['_webAudio'])for(var _0x49103a=_0x444ea1['_howls'][_0x16fb8a]['_getSoundIds'](),_0x50522e=0x0;
_0x50522e<_0x49103a['length'];
_0x50522e++){
var _0x528bb6=_0x444ea1['_howls'][_0x16fb8a]['_soundById'](_0x49103a[_0x50522e]);
_0x528bb6&&_0x528bb6['_node']&&(_0x528bb6['_node']['volume']=_0x528bb6['_volume']*_0x8afb0b);

}return _0x444ea1;

}return _0x444ea1['_volume'];

},'mute':function(_0x431f6e){
var _0x208b6e=this||_0x3b98b9;
_0x208b6e['ctx']||_0x4afd73();
_0x208b6e['_muted']=_0x431f6e;
_0x208b6e['usingWebAudio']&&_0x208b6e['masterGain']['gain']['setValueAtTime'](_0x431f6e?0x0:_0x208b6e['_volume'],_0x3b98b9['ctx']['currentTime']);
for(var _0x5bb820=0x0;
_0x5bb820<_0x208b6e['_howls']['length'];
_0x5bb820++)if(!_0x208b6e['_howls'][_0x5bb820]['_webAudio'])for(var _0x3cf200=_0x208b6e['_howls'][_0x5bb820]['_getSoundIds'](),_0x2de3fd=0x0;
_0x2de3fd<_0x3cf200['length'];
_0x2de3fd++){
var _0x21ba3f=_0x208b6e['_howls'][_0x5bb820]['_soundById'](_0x3cf200[_0x2de3fd]);
_0x21ba3f&&_0x21ba3f['_node']&&(_0x21ba3f['_node']['muted']=_0x431f6e?!0x0:_0x21ba3f['_muted']);

}return _0x208b6e;

},'stop':function(){
for(var _0x78c2fb=this||_0x3b98b9,_0xd1be60=0x0;
_0xd1be60<_0x78c2fb['_howls']['length'];
_0xd1be60++)_0x78c2fb['_howls'][_0xd1be60]['stop']();
return _0x78c2fb;

},'unload':function(){
for(var _0x51bdd2=this||_0x3b98b9,_0x3330e7=_0x51bdd2['_howls']['length']-0x1;
0x0<=_0x3330e7;
_0x3330e7--)_0x51bdd2['_howls'][_0x3330e7]['unload']();
_0x51bdd2['usingWebAudio']&&_0x51bdd2['ctx']&&'undefined'!==typeof _0x51bdd2['ctx']['close']&&(_0x51bdd2['ctx']['close'](),_0x51bdd2['ctx']=null,_0x4afd73());
return _0x51bdd2;

},'codecs':function(_0x4f3ce7){
return(this||_0x3b98b9)['_codecs'][_0x4f3ce7['replace'](/^x-/,'')];

},'_setup':function(){
var _0x597041=this||_0x3b98b9;
_0x597041['state']=_0x597041['ctx']?_0x597041['ctx']['state']||'suspended':'suspended';
_0x597041['_autoSuspend']();
if(!_0x597041['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x1948a6=new Audio();
'undefined'===typeof _0x1948a6['oncanplaythrough']&&(_0x597041['_canPlayEvent']='canplay');

}catch(_0x19313d){
_0x597041['noAudio']=!0x0;

}else _0x597041['noAudio']=!0x0;
try{
_0x1948a6=new Audio(),_0x1948a6['muted']&&(_0x597041['noAudio']=!0x0);

}catch(_0x3bbb61){

}_0x597041['noAudio']||_0x597041['_setupCodecs']();
return _0x597041;

},'_setupCodecs':function(){
var _0x178bd8=this||_0x3b98b9,_0x1f68c5=null;
try{
_0x1f68c5='undefined'!==typeof Audio?new Audio():null;

}catch(_0x20b955){
return _0x178bd8;

}if(!_0x1f68c5||'function'!==typeof _0x1f68c5['canPlayType'])return _0x178bd8;
var _0x4b9a06=_0x1f68c5['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x9e07ed=_0x178bd8['_navigator']&&_0x178bd8['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x9e07ed=_0x9e07ed&&0x21>parseInt(_0x9e07ed[0x0]['split']('/')[0x1],0xa);
_0x178bd8['_codecs']={
'mp3':!(_0x9e07ed||!_0x4b9a06&&!_0x1f68c5['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x4b9a06,'opus':!!_0x1f68c5['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x1f68c5['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x1f68c5['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x1f68c5['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x1f68c5['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x1f68c5['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x1f68c5['canPlayType']('audio/x-m4a;
')||_0x1f68c5['canPlayType']('audio/m4a;
')||_0x1f68c5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x1f68c5['canPlayType']('audio/x-m4b;
')||_0x1f68c5['canPlayType']('audio/m4b;
')||_0x1f68c5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x1f68c5['canPlayType']('audio/x-mp4;
')||_0x1f68c5['canPlayType']('audio/mp4;
')||_0x1f68c5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x1f68c5['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x1f68c5['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x1f68c5['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x1f68c5['canPlayType']('audio/x-flac;
')||_0x1f68c5['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x178bd8;

},'_unlockAudio':function(){
var _0xe74fc6=this||_0x3b98b9;
if(!_0xe74fc6['_audioUnlocked']&&_0xe74fc6['ctx']){
_0xe74fc6['_audioUnlocked']=!0x1;
_0xe74fc6['autoUnlock']=!0x1;
!_0xe74fc6['_mobileUnloaded']&&0xac44!==_0xe74fc6['ctx']['sampleRate']&&(_0xe74fc6['_mobileUnloaded']=!0x0,_0xe74fc6['unload']());
_0xe74fc6['_scratchBuffer']=_0xe74fc6['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x4cd7c5=function(){
for(;
_0xe74fc6['_html5AudioPool']['length']<_0xe74fc6['html5PoolSize'];
)try{
var _0x327e75=new Audio();
_0x327e75['_unlocked']=!0x0;
_0xe74fc6['_releaseHtml5Audio'](_0x327e75);

}catch(_0x59fc78){
_0xe74fc6['noAudio']=!0x0;
break;

}for(_0x327e75=0x0;
_0x327e75<_0xe74fc6['_howls']['length'];
_0x327e75++)if(!_0xe74fc6['_howls'][_0x327e75]['_webAudio'])for(var _0x4fbcc2=_0xe74fc6['_howls'][_0x327e75]['_getSoundIds'](),_0x805212=0x0;
_0x805212<_0x4fbcc2['length'];
_0x805212++){
var _0x42c1c9=_0xe74fc6['_howls'][_0x327e75]['_soundById'](_0x4fbcc2[_0x805212]);
_0x42c1c9&&_0x42c1c9['_node']&&!_0x42c1c9['_node']['_unlocked']&&(_0x42c1c9['_node']['_unlocked']=!0x0,_0x42c1c9['_node']['load']());

}_0xe74fc6['_autoResume']();
var _0x334702=_0xe74fc6['ctx']['createBufferSource']();
_0x334702['buffer']=_0xe74fc6['_scratchBuffer'];
_0x334702['connect'](_0xe74fc6['ctx']['destination']);
'undefined'===typeof _0x334702['start']?_0x334702['noteOn'](0x0):_0x334702['start'](0x0);
'function'===typeof _0xe74fc6['ctx']['resume']&&_0xe74fc6['ctx']['resume']();
_0x334702['onended']=function(){
_0x334702['disconnect'](0x0);
_0xe74fc6['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x4cd7c5,!0x0);
document['removeEventListener']('touchend',_0x4cd7c5,!0x0);
document['removeEventListener']('click',_0x4cd7c5,!0x0);
for(var _0x12897b=0x0;
_0x12897b<_0xe74fc6['_howls']['length'];
_0x12897b++)_0xe74fc6['_howls'][_0x12897b]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x4cd7c5,!0x0);
document['addEventListener']('touchend',_0x4cd7c5,!0x0);
document['addEventListener']('click',_0x4cd7c5,!0x0);
return _0xe74fc6;

}
},'_obtainHtml5Audio':function(){
var _0x1835fd=this||_0x3b98b9;
if(_0x1835fd['_html5AudioPool']['length'])return _0x1835fd['_html5AudioPool']['pop']();
(_0x1835fd=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x1835fd instanceof Promise||'function'===typeof _0x1835fd['then'])&&_0x1835fd['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x404423){
var _0x4acdaa=this||_0x3b98b9;
_0x404423['_unlocked']&&_0x4acdaa['_html5AudioPool']['push'](_0x404423);
return _0x4acdaa;

},'_autoSuspend':function(){
var _0x34fd49=this;
if(_0x34fd49['autoSuspend']&&_0x34fd49['ctx']&&'undefined'!==typeof _0x34fd49['ctx']['suspend']&&_0x3b98b9['usingWebAudio']){
for(var _0x2c95f0=0x0;
_0x2c95f0<_0x34fd49['_howls']['length'];
_0x2c95f0++)if(_0x34fd49['_howls'][_0x2c95f0]['_webAudio'])for(var _0x39cf9f=0x0;
_0x39cf9f<_0x34fd49['_howls'][_0x2c95f0]['_sounds']['length'];
_0x39cf9f++)if(!_0x34fd49['_howls'][_0x2c95f0]['_sounds'][_0x39cf9f]['_paused'])return _0x34fd49;
_0x34fd49['_suspendTimer']&&clearTimeout(_0x34fd49['_suspendTimer']);
_0x34fd49['_suspendTimer']=setTimeout(function(){
if(_0x34fd49['autoSuspend']){
_0x34fd49['_suspendTimer']=null;
_0x34fd49['state']='suspending';
var _0x5a47ad=function(){
_0x34fd49['state']='suspended';
_0x34fd49['_resumeAfterSuspend']&&(delete _0x34fd49['_resumeAfterSuspend'],_0x34fd49['_autoResume']());

};
_0x34fd49['ctx']['suspend']()['then'](_0x5a47ad,_0x5a47ad);

}
},0x7530);
return _0x34fd49;

}
},'_autoResume':function(){
var _0x27ec68=this;
if(_0x27ec68['ctx']&&'undefined'!==typeof _0x27ec68['ctx']['resume']&&_0x3b98b9['usingWebAudio'])return'running'===_0x27ec68['state']&&'interrupted'!==_0x27ec68['ctx']['state']&&_0x27ec68['_suspendTimer']?(clearTimeout(_0x27ec68['_suspendTimer']),_0x27ec68['_suspendTimer']=null):'suspended'===_0x27ec68['state']||'running'===_0x27ec68['state']&&'interrupted'===_0x27ec68['ctx']['state']?(_0x27ec68['ctx']['resume']()['then'](function(){
_0x27ec68['state']='running';
for(var _0x2686ae=0x0;
_0x2686ae<_0x27ec68['_howls']['length'];
_0x2686ae++)_0x27ec68['_howls'][_0x2686ae]['_emit']('resume');

}),_0x27ec68['_suspendTimer']&&(clearTimeout(_0x27ec68['_suspendTimer']),_0x27ec68['_suspendTimer']=null)):'suspending'===_0x27ec68['state']&&(_0x27ec68['_resumeAfterSuspend']=!0x0),_0x27ec68;

}
};
var _0x3b98b9=new _0x2b4bad(),_0x5417da=function(_0x596399){
!_0x596399['src']||0x0===_0x596399['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x596399);

};
_0x5417da['prototype']={
'init':function(_0x3edaf2){
var _0x3d8eef=this;
_0x3b98b9['ctx']||_0x4afd73();
_0x3d8eef['_autoplay']=_0x3edaf2['autoplay']||!0x1;
_0x3d8eef['_format']='string'!==typeof _0x3edaf2['format']?_0x3edaf2['format']:[_0x3edaf2['format']];
_0x3d8eef['_html5']=_0x3edaf2['html5']||!0x1;
_0x3d8eef['_muted']=_0x3edaf2['mute']||!0x1;
_0x3d8eef['_loop']=_0x3edaf2['loop']||!0x1;
_0x3d8eef['_pool']=_0x3edaf2['pool']||0x5;
_0x3d8eef['_preload']='boolean'===typeof _0x3edaf2['preload']||'metadata'===_0x3edaf2['preload']?_0x3edaf2['preload']:!0x0;
_0x3d8eef['_rate']=_0x3edaf2['rate']||0x1;
_0x3d8eef['_sprite']=_0x3edaf2['sprite']||{

};
_0x3d8eef['_src']='string'!==typeof _0x3edaf2['src']?_0x3edaf2['src']:[_0x3edaf2['src']];
_0x3d8eef['_volume']=void 0x0!==_0x3edaf2['volume']?_0x3edaf2['volume']:0x1;
_0x3d8eef['_xhr']={
'method':_0x3edaf2['xhr']&&_0x3edaf2['xhr']['method']?_0x3edaf2['xhr']['method']:'GET','headers':_0x3edaf2['xhr']&&_0x3edaf2['xhr']['headers']?_0x3edaf2['xhr']['headers']:null,'withCredentials':_0x3edaf2['xhr']&&_0x3edaf2['xhr']['withCredentials']?_0x3edaf2['xhr']['withCredentials']:!0x1
};
_0x3d8eef['_duration']=0x0;
_0x3d8eef['_state']='unloaded';
_0x3d8eef['_sounds']=[];
_0x3d8eef['_endTimers']={

};
_0x3d8eef['_queue']=[];
_0x3d8eef['_playLock']=!0x1;
_0x3d8eef['_onend']=_0x3edaf2['onend']?[{
'fn':_0x3edaf2['onend']
}]:[];
_0x3d8eef['_onfade']=_0x3edaf2['onfade']?[{
'fn':_0x3edaf2['onfade']
}]:[];
_0x3d8eef['_onload']=_0x3edaf2['onload']?[{
'fn':_0x3edaf2['onload']
}]:[];
_0x3d8eef['_onloaderror']=_0x3edaf2['onloaderror']?[{
'fn':_0x3edaf2['onloaderror']
}]:[];
_0x3d8eef['_onplayerror']=_0x3edaf2['onplayerror']?[{
'fn':_0x3edaf2['onplayerror']
}]:[];
_0x3d8eef['_onpause']=_0x3edaf2['onpause']?[{
'fn':_0x3edaf2['onpause']
}]:[];
_0x3d8eef['_onplay']=_0x3edaf2['onplay']?[{
'fn':_0x3edaf2['onplay']
}]:[];
_0x3d8eef['_onstop']=_0x3edaf2['onstop']?[{
'fn':_0x3edaf2['onstop']
}]:[];
_0x3d8eef['_onmute']=_0x3edaf2['onmute']?[{
'fn':_0x3edaf2['onmute']
}]:[];
_0x3d8eef['_onvolume']=_0x3edaf2['onvolume']?[{
'fn':_0x3edaf2['onvolume']
}]:[];
_0x3d8eef['_onrate']=_0x3edaf2['onrate']?[{
'fn':_0x3edaf2['onrate']
}]:[];
_0x3d8eef['_onseek']=_0x3edaf2['onseek']?[{
'fn':_0x3edaf2['onseek']
}]:[];
_0x3d8eef['_onunlock']=_0x3edaf2['onunlock']?[{
'fn':_0x3edaf2['onunlock']
}]:[];
_0x3d8eef['_onresume']=[];
_0x3d8eef['_webAudio']=_0x3b98b9['usingWebAudio']&&!_0x3d8eef['_html5'];
'undefined'!==typeof _0x3b98b9['ctx']&&_0x3b98b9['ctx']&&_0x3b98b9['autoUnlock']&&_0x3b98b9['_unlockAudio']();
_0x3b98b9['_howls']['push'](_0x3d8eef);
_0x3d8eef['_autoplay']&&_0x3d8eef['_queue']['push']({
'event':'play','action':function(){
_0x3d8eef['play']();

}
});
_0x3d8eef['_preload']&&'none'!==_0x3d8eef['_preload']&&_0x3d8eef['load']();
return _0x3d8eef;

},'load':function(){
var _0x17460d=null;
if(_0x3b98b9['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x46f143=0x0;
_0x46f143<this['_src']['length'];
_0x46f143++){
var _0x17e24e,_0x358dc5;
if(this['_format']&&this['_format'][_0x46f143])_0x17e24e=this['_format'][_0x46f143];
else{
_0x358dc5=this['_src'][_0x46f143];
if('string'!==typeof _0x358dc5){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x17e24e=/^data:audio\/([^;
,]+);
/i['exec'](_0x358dc5))||(_0x17e24e=/\.([^.]+)$/['exec'](_0x358dc5['split']('?',0x1)[0x0]));
_0x17e24e&&(_0x17e24e=_0x17e24e[0x1]['toLowerCase']());

}_0x17e24e||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x17e24e&&_0x3b98b9['codecs'](_0x17e24e)){
_0x17460d=this['_src'][_0x46f143];
break;

}
}if(_0x17460d){
this['_src']=_0x17460d;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x17460d['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x550fbd(this);
if(this['_webAudio']){
var _0x1f4491=this,_0x3c8b91=_0x1f4491['_src'];
if(_0x52f8a[_0x3c8b91])_0x1f4491['_duration']=_0x52f8a[_0x3c8b91]['duration'],_0x11f94b(_0x1f4491);
else if(/^data:[^;
]+;
base64,/['test'](_0x3c8b91)){
_0x17460d=atob(_0x3c8b91['split'](',')[0x1]);
_0x46f143=new Uint8Array(_0x17460d['length']);
for(_0x17e24e=0x0;
_0x17e24e<_0x17460d['length'];
++_0x17e24e)_0x46f143[_0x17e24e]=_0x17460d['charCodeAt'](_0x17e24e);
_0x125214(_0x46f143['buffer'],_0x1f4491);

}else{
var _0x54880b=new XMLHttpRequest();
_0x54880b['open'](_0x1f4491['_xhr']['method'],_0x3c8b91,!0x0);
_0x54880b['withCredentials']=_0x1f4491['_xhr']['withCredentials'];
_0x54880b['responseType']='arraybuffer';
_0x1f4491['_xhr']['headers']&&Object['keys'](_0x1f4491['_xhr']['headers'])['forEach'](function(_0x505c5c){
_0x54880b['setRequestHeader'](_0x505c5c,_0x1f4491['_xhr']['headers'][_0x505c5c]);

});
_0x54880b['onload']=function(){
var _0x1261d9=(_0x54880b['status']+'')[0x0];
'0'!==_0x1261d9&&'2'!==_0x1261d9&&'3'!==_0x1261d9?_0x1f4491['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x54880b['status']+'.'):_0x125214(_0x54880b['response'],_0x1f4491);

};
_0x54880b['onerror']=function(){
_0x1f4491['_webAudio']&&(_0x1f4491['_html5']=!0x0,_0x1f4491['_webAudio']=!0x1,_0x1f4491['_sounds']=[],delete _0x52f8a[_0x3c8b91],_0x1f4491['load']());

};
try{
_0x54880b['send']();

}catch(_0x4a9c37){
_0x54880b['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x59f999,_0x289abf){
var _0x17acee=this,_0x4dcd8d=null;
if('number'===typeof _0x59f999)_0x4dcd8d=_0x59f999,_0x59f999=null;
else{
if('string'===typeof _0x59f999&&'loaded'===_0x17acee['_state']&&!_0x17acee['_sprite'][_0x59f999])return null;
if('undefined'===typeof _0x59f999&&(_0x59f999='__default',!_0x17acee['_playLock'])){
for(var _0x4083ca=0x0,_0x23ea7f=0x0;
_0x23ea7f<_0x17acee['_sounds']['length'];
_0x23ea7f++)_0x17acee['_sounds'][_0x23ea7f]['_paused']&&!_0x17acee['_sounds'][_0x23ea7f]['_ended']&&(_0x4083ca++,_0x4dcd8d=_0x17acee['_sounds'][_0x23ea7f]['_id']);
0x1===_0x4083ca?_0x59f999=null:_0x4dcd8d=null;

}
}var _0x308309=_0x4dcd8d?_0x17acee['_soundById'](_0x4dcd8d):_0x17acee['_inactiveSound']();
if(!_0x308309)return null;
_0x4dcd8d&&!_0x59f999&&(_0x59f999=_0x308309['_sprite']||'__default');
if('loaded'!==_0x17acee['_state']){
_0x308309['_sprite']=_0x59f999;
_0x308309['_ended']=!0x1;
var _0x412954=_0x308309['_id'];
_0x17acee['_queue']['push']({
'event':'play','action':function(){
_0x17acee['play'](_0x412954);

}
});
return _0x412954;

}if(_0x4dcd8d&&!_0x308309['_paused'])return _0x289abf||_0x17acee['_loadQueue']('play'),_0x308309['_id'];
_0x17acee['_webAudio']&&_0x3b98b9['_autoResume']();
var _0x5e83e6=Math['max'](0x0,0x0<_0x308309['_seek']?_0x308309['_seek']:_0x17acee['_sprite'][_0x59f999][0x0]/0x3e8),_0x6fcc16=Math['max'](0x0,(_0x17acee['_sprite'][_0x59f999][0x0]+_0x17acee['_sprite'][_0x59f999][0x1])/0x3e8-_0x5e83e6),_0x4c270f=0x3e8*_0x6fcc16/Math['abs'](_0x308309['_rate']),_0x5ce2b9=_0x17acee['_sprite'][_0x59f999][0x0]/0x3e8,_0x12eadf=(_0x17acee['_sprite'][_0x59f999][0x0]+_0x17acee['_sprite'][_0x59f999][0x1])/0x3e8;
_0x308309['_sprite']=_0x59f999;
_0x308309['_ended']=!0x1;
var _0x25603e=function(){
_0x308309['_paused']=!0x1;
_0x308309['_seek']=_0x5e83e6;
_0x308309['_start']=_0x5ce2b9;
_0x308309['_stop']=_0x12eadf;
_0x308309['_loop']=!(!_0x308309['_loop']&&!_0x17acee['_sprite'][_0x59f999][0x2]);

};
if(_0x5e83e6>=_0x12eadf)_0x17acee['_ended'](_0x308309);
else{
var _0x49562f=_0x308309['_node'];
if(_0x17acee['_webAudio'])_0x4dcd8d=function(){
_0x17acee['_playLock']=!0x1;
_0x25603e();
_0x17acee['_refreshBuffer'](_0x308309);
_0x49562f['gain']['setValueAtTime'](_0x308309['_muted']||_0x17acee['_muted']?0x0:_0x308309['_volume'],_0x3b98b9['ctx']['currentTime']);
_0x308309['_playStart']=_0x3b98b9['ctx']['currentTime'];
'undefined'===typeof _0x49562f['bufferSource']['start']?_0x308309['_loop']?_0x49562f['bufferSource']['noteGrainOn'](0x0,_0x5e83e6,0x15180):_0x49562f['bufferSource']['noteGrainOn'](0x0,_0x5e83e6,_0x6fcc16):_0x308309['_loop']?_0x49562f['bufferSource']['start'](0x0,_0x5e83e6,0x15180):_0x49562f['bufferSource']['start'](0x0,_0x5e83e6,_0x6fcc16);
Infinity!==_0x4c270f&&(_0x17acee['_endTimers'][_0x308309['_id']]=setTimeout(_0x17acee['_ended']['bind'](_0x17acee,_0x308309),_0x4c270f));
_0x289abf||setTimeout(function(){
_0x17acee['_emit']('play',_0x308309['_id']);
_0x17acee['_loadQueue']();

},0x0);

},'running'===_0x3b98b9['state']&&'interrupted'!==_0x3b98b9['ctx']['state']?_0x4dcd8d():(_0x17acee['_playLock']=!0x0,_0x17acee['once']('resume',_0x4dcd8d),_0x17acee['_clearTimer'](_0x308309['_id']));
else{
var _0x4a41c0=function(){
_0x49562f['currentTime']=_0x5e83e6;
_0x49562f['muted']=_0x308309['_muted']||_0x17acee['_muted']||_0x3b98b9['_muted']||_0x49562f['muted'];
_0x49562f['volume']=_0x308309['_volume']*_0x3b98b9['volume']();
_0x49562f['playbackRate']=_0x308309['_rate'];
try{
var _0x531b3d=_0x49562f['play']();
_0x531b3d&&'undefined'!==typeof Promise&&(_0x531b3d instanceof Promise||'function'===typeof _0x531b3d['then'])?(_0x17acee['_playLock']=!0x0,_0x25603e(),_0x531b3d['then'](function(){
_0x17acee['_playLock']=!0x1;
_0x49562f['_unlocked']=!0x0;
_0x289abf||(_0x17acee['_emit']('play',_0x308309['_id']),_0x17acee['_loadQueue']());

})['catch'](function(){
_0x17acee['_playLock']=!0x1;
_0x17acee['_emit']('playerror',_0x308309['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x308309['_ended']=!0x0;
_0x308309['_paused']=!0x0;

})):_0x289abf||(_0x17acee['_playLock']=!0x1,_0x25603e(),_0x17acee['_emit']('play',_0x308309['_id']),_0x17acee['_loadQueue']());
_0x49562f['playbackRate']=_0x308309['_rate'];
_0x49562f['paused']?_0x17acee['_emit']('playerror',_0x308309['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x59f999||_0x308309['_loop']?_0x17acee['_endTimers'][_0x308309['_id']]=setTimeout(_0x17acee['_ended']['bind'](_0x17acee,_0x308309),_0x4c270f):(_0x17acee['_endTimers'][_0x308309['_id']]=function(){
_0x17acee['_ended'](_0x308309);
_0x49562f['removeEventListener']('ended',_0x17acee['_endTimers'][_0x308309['_id']],!0x1);

},_0x49562f['addEventListener']('ended',_0x17acee['_endTimers'][_0x308309['_id']],!0x1));

}catch(_0x30a7a9){
_0x17acee['_emit']('playerror',_0x308309['_id'],_0x30a7a9);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x49562f['src']&&(_0x49562f['src']=_0x17acee['_src'],_0x49562f['load']());
_0x4dcd8d=window&&window['ejecta']||!_0x49562f['readyState']&&_0x3b98b9['_navigator']['isCocoonJS'];
if(0x3<=_0x49562f['readyState']||_0x4dcd8d)_0x4a41c0();
else{
_0x17acee['_playLock']=!0x0;
var _0x18a366=function(){
_0x4a41c0();
_0x49562f['removeEventListener'](_0x3b98b9['_canPlayEvent'],_0x18a366,!0x1);

};
_0x49562f['addEventListener'](_0x3b98b9['_canPlayEvent'],_0x18a366,!0x1);
_0x17acee['_clearTimer'](_0x308309['_id']);

}
}return _0x308309['_id'];

}
},'pause':function(_0x403c95,_0x3b8df5){
var _0xc06aa8=this;
if('loaded'!==_0xc06aa8['_state']||_0xc06aa8['_playLock'])return _0xc06aa8['_queue']['push']({
'event':'pause','action':function(){
_0xc06aa8['pause'](_0x403c95);

}
}),_0xc06aa8;
for(var _0x92f0df=_0xc06aa8['_getSoundIds'](_0x403c95),_0x9d6f57=0x0;
_0x9d6f57<_0x92f0df['length'];
_0x9d6f57++){
_0xc06aa8['_clearTimer'](_0x92f0df[_0x9d6f57]);
var _0x406199=_0xc06aa8['_soundById'](_0x92f0df[_0x9d6f57]);
if(_0x406199&&!_0x406199['_paused']&&(_0x406199['_seek']=_0xc06aa8['seek'](_0x92f0df[_0x9d6f57]),_0x406199['_rateSeek']=0x0,_0x406199['_paused']=!0x0,_0xc06aa8['_stopFade'](_0x92f0df[_0x9d6f57]),_0x406199['_node']))if(_0xc06aa8['_webAudio']){
if(!_0x406199['_node']['bufferSource'])continue;
'undefined'===typeof _0x406199['_node']['bufferSource']['stop']?_0x406199['_node']['bufferSource']['noteOff'](0x0):_0x406199['_node']['bufferSource']['stop'](0x0);
_0xc06aa8['_cleanBuffer'](_0x406199['_node']);

}else(!isNaN(_0x406199['_node']['duration'])||Infinity===_0x406199['_node']['duration'])&&_0x406199['_node']['pause']();
_0x3b8df5||_0xc06aa8['_emit']('pause',_0x406199?_0x406199['_id']:null);

}return _0xc06aa8;

},'stop':function(_0x1c81de,_0x3d0b14){
var _0x43805e=this;
if('loaded'!==_0x43805e['_state']||_0x43805e['_playLock'])return _0x43805e['_queue']['push']({
'event':'stop','action':function(){
_0x43805e['stop'](_0x1c81de);

}
}),_0x43805e;
for(var _0x27feb8=_0x43805e['_getSoundIds'](_0x1c81de),_0x3d2b35=0x0;
_0x3d2b35<_0x27feb8['length'];
_0x3d2b35++){
_0x43805e['_clearTimer'](_0x27feb8[_0x3d2b35]);
var _0x50d958=_0x43805e['_soundById'](_0x27feb8[_0x3d2b35]);
if(_0x50d958){
_0x50d958['_seek']=_0x50d958['_start']||0x0;
_0x50d958['_rateSeek']=0x0;
_0x50d958['_paused']=!0x0;
_0x50d958['_ended']=!0x0;
_0x43805e['_stopFade'](_0x27feb8[_0x3d2b35]);
if(_0x50d958['_node'])if(_0x43805e['_webAudio'])_0x50d958['_node']['bufferSource']&&('undefined'===typeof _0x50d958['_node']['bufferSource']['stop']?_0x50d958['_node']['bufferSource']['noteOff'](0x0):_0x50d958['_node']['bufferSource']['stop'](0x0),_0x43805e['_cleanBuffer'](_0x50d958['_node']));
else if(!isNaN(_0x50d958['_node']['duration'])||Infinity===_0x50d958['_node']['duration'])_0x50d958['_node']['currentTime']=_0x50d958['_start']||0x0,_0x50d958['_node']['pause'](),Infinity===_0x50d958['_node']['duration']&&_0x43805e['_clearSound'](_0x50d958['_node']);
_0x3d0b14||_0x43805e['_emit']('stop',_0x50d958['_id']);

}
}return _0x43805e;

},'mute':function(_0x359154,_0x349f0b){
var _0x28ed99=this;
if('loaded'!==_0x28ed99['_state']||_0x28ed99['_playLock'])return _0x28ed99['_queue']['push']({
'event':'mute','action':function(){
_0x28ed99['mute'](_0x359154,_0x349f0b);

}
}),_0x28ed99;
if('undefined'===typeof _0x349f0b)if('boolean'===typeof _0x359154)_0x28ed99['_muted']=_0x359154;
else return _0x28ed99['_muted'];
for(var _0x452cf6=_0x28ed99['_getSoundIds'](_0x349f0b),_0x316a4a=0x0;
_0x316a4a<_0x452cf6['length'];
_0x316a4a++){
var _0x3a3503=_0x28ed99['_soundById'](_0x452cf6[_0x316a4a]);
_0x3a3503&&(_0x3a3503['_muted']=_0x359154,_0x3a3503['_interval']&&_0x28ed99['_stopFade'](_0x3a3503['_id']),_0x28ed99['_webAudio']&&_0x3a3503['_node']?_0x3a3503['_node']['gain']['setValueAtTime'](_0x359154?0x0:_0x3a3503['_volume'],_0x3b98b9['ctx']['currentTime']):_0x3a3503['_node']&&(_0x3a3503['_node']['muted']=_0x3b98b9['_muted']?!0x0:_0x359154),_0x28ed99['_emit']('mute',_0x3a3503['_id']));

}return _0x28ed99;

},'volume':function(){
var _0x5f5217=this,_0xdcabcf=arguments,_0x485eb7,_0x2c642e;
if(0x0===_0xdcabcf['length'])return _0x5f5217['_volume'];
0x1===_0xdcabcf['length']||0x2===_0xdcabcf['length']&&'undefined'===typeof _0xdcabcf[0x1]?0x0<=_0x5f5217['_getSoundIds']()['indexOf'](_0xdcabcf[0x0])?_0x2c642e=parseInt(_0xdcabcf[0x0],0xa):_0x485eb7=parseFloat(_0xdcabcf[0x0]):0x2<=_0xdcabcf['length']&&(_0x485eb7=parseFloat(_0xdcabcf[0x0]),_0x2c642e=parseInt(_0xdcabcf[0x1],0xa));
var _0x1e77ea;
if('undefined'!==typeof _0x485eb7&&0x0<=_0x485eb7&&0x1>=_0x485eb7){
if('loaded'!==_0x5f5217['_state']||_0x5f5217['_playLock'])return _0x5f5217['_queue']['push']({
'event':'volume','action':function(){
_0x5f5217['volume']['apply'](_0x5f5217,_0xdcabcf);

}
}),_0x5f5217;
'undefined'===typeof _0x2c642e&&(_0x5f5217['_volume']=_0x485eb7);
_0x2c642e=_0x5f5217['_getSoundIds'](_0x2c642e);
for(var _0x36fa2c=0x0;
_0x36fa2c<_0x2c642e['length'];
_0x36fa2c++)if(_0x1e77ea=_0x5f5217['_soundById'](_0x2c642e[_0x36fa2c]))_0x1e77ea['_volume']=_0x485eb7,_0xdcabcf[0x2]||_0x5f5217['_stopFade'](_0x2c642e[_0x36fa2c]),_0x5f5217['_webAudio']&&_0x1e77ea['_node']&&!_0x1e77ea['_muted']?_0x1e77ea['_node']['gain']['setValueAtTime'](_0x485eb7,_0x3b98b9['ctx']['currentTime']):_0x1e77ea['_node']&&!_0x1e77ea['_muted']&&(_0x1e77ea['_node']['volume']=_0x485eb7*_0x3b98b9['volume']()),_0x5f5217['_emit']('volume',_0x1e77ea['_id']);

}else return(_0x1e77ea=_0x2c642e?_0x5f5217['_soundById'](_0x2c642e):_0x5f5217['_sounds'][0x0])?_0x1e77ea['_volume']:0x0;
return _0x5f5217;

},'fade':function(_0x16d8f1,_0x3f8b02,_0x2d8235,_0x4b6526){
var _0x44fa9e=this;
if('loaded'!==_0x44fa9e['_state']||_0x44fa9e['_playLock'])return _0x44fa9e['_queue']['push']({
'event':'fade','action':function(){
_0x44fa9e['fade'](_0x16d8f1,_0x3f8b02,_0x2d8235,_0x4b6526);

}
}),_0x44fa9e;
_0x16d8f1=Math['min'](Math['max'](0x0,parseFloat(_0x16d8f1)),0x1);
_0x3f8b02=Math['min'](Math['max'](0x0,parseFloat(_0x3f8b02)),0x1);
_0x2d8235=parseFloat(_0x2d8235);
_0x44fa9e['volume'](_0x16d8f1,_0x4b6526);
for(var _0x28a46c=_0x44fa9e['_getSoundIds'](_0x4b6526),_0x54c729=0x0;
_0x54c729<_0x28a46c['length'];
_0x54c729++){
var _0x1bece2=_0x44fa9e['_soundById'](_0x28a46c[_0x54c729]);
if(_0x1bece2){
_0x4b6526||_0x44fa9e['_stopFade'](_0x28a46c[_0x54c729]);
if(_0x44fa9e['_webAudio']&&!_0x1bece2['_muted']){
var _0x3f094e=_0x3b98b9['ctx']['currentTime'],_0x2f1750=_0x3f094e+_0x2d8235/0x3e8;
_0x1bece2['_volume']=_0x16d8f1;
_0x1bece2['_node']['gain']['setValueAtTime'](_0x16d8f1,_0x3f094e);
_0x1bece2['_node']['gain']['linearRampToValueAtTime'](_0x3f8b02,_0x2f1750);

}_0x44fa9e['_startFadeInterval'](_0x1bece2,_0x16d8f1,_0x3f8b02,_0x2d8235,_0x28a46c[_0x54c729],'undefined'===typeof _0x4b6526);

}
}return _0x44fa9e;

},'_startFadeInterval':function(_0x15e036,_0x4361e1,_0xe2556f,_0xc01a25,_0x35f585,_0xcadfa7){
var _0x4a3bde=this,_0x41aad8=_0x4361e1,_0x47fded=_0xe2556f-_0x4361e1;
_0x35f585=Math['abs'](_0x47fded/0.01);
_0x35f585=Math['max'](0x4,0x0<_0x35f585?_0xc01a25/_0x35f585:_0xc01a25);
var _0x17bbdd=Date['now']();
_0x15e036['_fadeTo']=_0xe2556f;
_0x15e036['_interval']=setInterval(function(){
var _0x509aad=(Date['now']()-_0x17bbdd)/_0xc01a25;
_0x17bbdd=Date['now']();
_0x41aad8+=_0x47fded*_0x509aad;
_0x41aad8=0x0>_0x47fded?Math['max'](_0xe2556f,_0x41aad8):Math['min'](_0xe2556f,_0x41aad8);
_0x41aad8=Math['round'](0x64*_0x41aad8)/0x64;
_0x4a3bde['_webAudio']?_0x15e036['_volume']=_0x41aad8:_0x4a3bde['volume'](_0x41aad8,_0x15e036['_id'],!0x0);
_0xcadfa7&&(_0x4a3bde['_volume']=_0x41aad8);
if(_0xe2556f<_0x4361e1&&_0x41aad8<=_0xe2556f||_0xe2556f>_0x4361e1&&_0x41aad8>=_0xe2556f)clearInterval(_0x15e036['_interval']),_0x15e036['_interval']=null,_0x15e036['_fadeTo']=null,_0x4a3bde['volume'](_0xe2556f,_0x15e036['_id']),_0x4a3bde['_emit']('fade',_0x15e036['_id']);

},_0x35f585);

},'_stopFade':function(_0x34034a){
var _0x2037d7=this['_soundById'](_0x34034a);
_0x2037d7&&_0x2037d7['_interval']&&(this['_webAudio']&&_0x2037d7['_node']['gain']['cancelScheduledValues'](_0x3b98b9['ctx']['currentTime']),clearInterval(_0x2037d7['_interval']),_0x2037d7['_interval']=null,this['volume'](_0x2037d7['_fadeTo'],_0x34034a),_0x2037d7['_fadeTo']=null,this['_emit']('fade',_0x34034a));
return this;

},'loop':function(){
var _0x208073=arguments,_0x2bdfe7,_0x5272be;
if(0x0===_0x208073['length'])return this['_loop'];
if(0x1===_0x208073['length'])if('boolean'===typeof _0x208073[0x0])this['_loop']=_0x2bdfe7=_0x208073[0x0];
else return(_0x208073=this['_soundById'](parseInt(_0x208073[0x0],0xa)))?_0x208073['_loop']:!0x1;
else 0x2===_0x208073['length']&&(_0x2bdfe7=_0x208073[0x0],_0x5272be=parseInt(_0x208073[0x1],0xa));
_0x5272be=this['_getSoundIds'](_0x5272be);
for(var _0x3806dd=0x0;
_0x3806dd<_0x5272be['length'];
_0x3806dd++)if(_0x208073=this['_soundById'](_0x5272be[_0x3806dd]))if(_0x208073['_loop']=_0x2bdfe7,this['_webAudio']&&_0x208073['_node']&&_0x208073['_node']['bufferSource']&&(_0x208073['_node']['bufferSource']['loop']=_0x2bdfe7))_0x208073['_node']['bufferSource']['loopStart']=_0x208073['_start']||0x0,_0x208073['_node']['bufferSource']['loopEnd']=_0x208073['_stop'];
return this;

},'rate':function(){
var _0x1e83d2=this,_0x2740bb=arguments,_0x5504de,_0x431a6d;
0x0===_0x2740bb['length']?_0x431a6d=_0x1e83d2['_sounds'][0x0]['_id']:0x1===_0x2740bb['length']?0x0<=_0x1e83d2['_getSoundIds']()['indexOf'](_0x2740bb[0x0])?_0x431a6d=parseInt(_0x2740bb[0x0],0xa):_0x5504de=parseFloat(_0x2740bb[0x0]):0x2===_0x2740bb['length']&&(_0x5504de=parseFloat(_0x2740bb[0x0]),_0x431a6d=parseInt(_0x2740bb[0x1],0xa));
var _0x31287a;
if('number'===typeof _0x5504de){
if('loaded'!==_0x1e83d2['_state']||_0x1e83d2['_playLock'])return _0x1e83d2['_queue']['push']({
'event':'rate','action':function(){
_0x1e83d2['rate']['apply'](_0x1e83d2,_0x2740bb);

}
}),_0x1e83d2;
'undefined'===typeof _0x431a6d&&(_0x1e83d2['_rate']=_0x5504de);
_0x431a6d=_0x1e83d2['_getSoundIds'](_0x431a6d);
for(var _0x464631=0x0;
_0x464631<_0x431a6d['length'];
_0x464631++)if(_0x31287a=_0x1e83d2['_soundById'](_0x431a6d[_0x464631])){
_0x1e83d2['playing'](_0x431a6d[_0x464631])&&(_0x31287a['_rateSeek']=_0x1e83d2['seek'](_0x431a6d[_0x464631]),_0x31287a['_playStart']=_0x1e83d2['_webAudio']?_0x3b98b9['ctx']['currentTime']:_0x31287a['_playStart']);
_0x31287a['_rate']=_0x5504de;
_0x1e83d2['_webAudio']&&_0x31287a['_node']&&_0x31287a['_node']['bufferSource']?_0x31287a['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5504de,_0x3b98b9['ctx']['currentTime']):_0x31287a['_node']&&(_0x31287a['_node']['playbackRate']=_0x5504de);
var _0x49f3e8=_0x1e83d2['seek'](_0x431a6d[_0x464631]),_0x49f3e8=0x3e8*((_0x1e83d2['_sprite'][_0x31287a['_sprite']][0x0]+_0x1e83d2['_sprite'][_0x31287a['_sprite']][0x1])/0x3e8-_0x49f3e8)/Math['abs'](_0x31287a['_rate']);
if(_0x1e83d2['_endTimers'][_0x431a6d[_0x464631]]||!_0x31287a['_paused'])_0x1e83d2['_clearTimer'](_0x431a6d[_0x464631]),_0x1e83d2['_endTimers'][_0x431a6d[_0x464631]]=setTimeout(_0x1e83d2['_ended']['bind'](_0x1e83d2,_0x31287a),_0x49f3e8);
_0x1e83d2['_emit']('rate',_0x31287a['_id']);

}
}else return(_0x31287a=_0x1e83d2['_soundById'](_0x431a6d))?_0x31287a['_rate']:_0x1e83d2['_rate'];
return _0x1e83d2;

},'seek':function(){
var _0x43c05d=this,_0x5a2342=arguments,_0x2c0c4f,_0x3cad5e;
0x0===_0x5a2342['length']?_0x3cad5e=_0x43c05d['_sounds'][0x0]['_id']:0x1===_0x5a2342['length']?0x0<=_0x43c05d['_getSoundIds']()['indexOf'](_0x5a2342[0x0])?_0x3cad5e=parseInt(_0x5a2342[0x0],0xa):_0x43c05d['_sounds']['length']&&(_0x3cad5e=_0x43c05d['_sounds'][0x0]['_id'],_0x2c0c4f=parseFloat(_0x5a2342[0x0])):0x2===_0x5a2342['length']&&(_0x2c0c4f=parseFloat(_0x5a2342[0x0]),_0x3cad5e=parseInt(_0x5a2342[0x1],0xa));
if('undefined'===typeof _0x3cad5e)return _0x43c05d;
if('loaded'!==_0x43c05d['_state']||_0x43c05d['_playLock'])return _0x43c05d['_queue']['push']({
'event':'seek','action':function(){
_0x43c05d['seek']['apply'](_0x43c05d,_0x5a2342);

}
}),_0x43c05d;
var _0x3855d8=_0x43c05d['_soundById'](_0x3cad5e);
if(_0x3855d8)if('number'===typeof _0x2c0c4f&&0x0<=_0x2c0c4f){
var _0x3f1e23=_0x43c05d['playing'](_0x3cad5e);
_0x3f1e23&&_0x43c05d['pause'](_0x3cad5e,!0x0);
_0x3855d8['_seek']=_0x2c0c4f;
_0x3855d8['_ended']=!0x1;
_0x43c05d['_clearTimer'](_0x3cad5e);
!_0x43c05d['_webAudio']&&_0x3855d8['_node']&&!isNaN(_0x3855d8['_node']['duration'])&&(_0x3855d8['_node']['currentTime']=_0x2c0c4f);
var _0x2edd98=function(){
_0x43c05d['_emit']('seek',_0x3cad5e);
_0x3f1e23&&_0x43c05d['play'](_0x3cad5e,!0x0);

};
if(_0x3f1e23&&!_0x43c05d['_webAudio']){
var _0x541674=function(){
_0x43c05d['_playLock']?setTimeout(_0x541674,0x0):_0x2edd98();

};
setTimeout(_0x541674,0x0);

}else _0x2edd98();

}else return _0x43c05d['_webAudio']?(_0x2c0c4f=_0x43c05d['playing'](_0x3cad5e)?_0x3b98b9['ctx']['currentTime']-_0x3855d8['_playStart']:0x0,_0x3855d8['_seek']+((_0x3855d8['_rateSeek']?_0x3855d8['_rateSeek']-_0x3855d8['_seek']:0x0)+_0x2c0c4f*Math['abs'](_0x3855d8['_rate']))):_0x3855d8['_node']['currentTime'];
return _0x43c05d;

},'playing':function(_0x4f3b10){
if('number'===typeof _0x4f3b10)return(_0x4f3b10=this['_soundById'](_0x4f3b10))?!_0x4f3b10['_paused']:!0x1;
for(_0x4f3b10=0x0;
_0x4f3b10<this['_sounds']['length'];
_0x4f3b10++)if(!this['_sounds'][_0x4f3b10]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x3d2001){
var _0x32c858=this['_duration'];
(_0x3d2001=this['_soundById'](_0x3d2001))&&(_0x32c858=this['_sprite'][_0x3d2001['_sprite']][0x1]/0x3e8);
return _0x32c858;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x370f97=this['_sounds'],_0x23e4d9=0x0;
_0x23e4d9<_0x370f97['length'];
_0x23e4d9++)_0x370f97[_0x23e4d9]['_paused']||this['stop'](_0x370f97[_0x23e4d9]['_id']),this['_webAudio']||(this['_clearSound'](_0x370f97[_0x23e4d9]['_node']),_0x370f97[_0x23e4d9]['_node']['removeEventListener']('error',_0x370f97[_0x23e4d9]['_errorFn'],!0x1),_0x370f97[_0x23e4d9]['_node']['removeEventListener'](_0x3b98b9['_canPlayEvent'],_0x370f97[_0x23e4d9]['_loadFn'],!0x1),_0x3b98b9['_releaseHtml5Audio'](_0x370f97[_0x23e4d9]['_node'])),delete _0x370f97[_0x23e4d9]['_node'],this['_clearTimer'](_0x370f97[_0x23e4d9]['_id']);
_0x23e4d9=_0x3b98b9['_howls']['indexOf'](this);
0x0<=_0x23e4d9&&_0x3b98b9['_howls']['splice'](_0x23e4d9,0x1);
_0x370f97=!0x0;
for(_0x23e4d9=0x0;
_0x23e4d9<_0x3b98b9['_howls']['length'];
_0x23e4d9++)if(_0x3b98b9['_howls'][_0x23e4d9]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3b98b9['_howls'][_0x23e4d9]['_src'])){
_0x370f97=!0x1;
break;

}_0x52f8a&&_0x370f97&&delete _0x52f8a[this['_src']];
_0x3b98b9['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x323e47,_0x286e54,_0x1a5b46,_0x194c6b){
_0x323e47=this['_on'+_0x323e47];
'function'===typeof _0x286e54&&_0x323e47['push'](_0x194c6b?{
'id':_0x1a5b46,'fn':_0x286e54,'once':_0x194c6b
}:{
'id':_0x1a5b46,'fn':_0x286e54
});
return this;

},'off':function(_0x526bb9,_0x1a6420,_0x51cbcd){
var _0x16fdea=this['_on'+_0x526bb9],_0x407962=0x0;
'number'===typeof _0x1a6420&&(_0x51cbcd=_0x1a6420,_0x1a6420=null);
if(_0x1a6420||_0x51cbcd)for(_0x407962=0x0;
_0x407962<_0x16fdea['length'];
_0x407962++){
if(_0x526bb9=_0x51cbcd===_0x16fdea[_0x407962]['id'],_0x1a6420===_0x16fdea[_0x407962]['fn']&&_0x526bb9||!_0x1a6420&&_0x526bb9){
_0x16fdea['splice'](_0x407962,0x1);
break;

}
}else if(_0x526bb9)this['_on'+_0x526bb9]=[];
else{
_0x1a6420=Object['keys'](this);
for(_0x407962=0x0;
_0x407962<_0x1a6420['length'];
_0x407962++)0x0===_0x1a6420[_0x407962]['indexOf']('_on')&&Array['isArray'](this[_0x1a6420[_0x407962]])&&(this[_0x1a6420[_0x407962]]=[]);

}return this;

},'once':function(_0x2a28fd,_0x41eff4,_0x425071){
this['on'](_0x2a28fd,_0x41eff4,_0x425071,0x1);
return this;

},'_emit':function(_0x57fa8f,_0x3bb116,_0x1b8593){
for(var _0x21113d=this['_on'+_0x57fa8f],_0x54359b=_0x21113d['length']-0x1;
0x0<=_0x54359b;
_0x54359b--)if(!_0x21113d[_0x54359b]['id']||_0x21113d[_0x54359b]['id']===_0x3bb116||'load'===_0x57fa8f)setTimeout(function(_0x33d331){
_0x33d331['call'](this,_0x3bb116,_0x1b8593);

}['bind'](this,_0x21113d[_0x54359b]['fn']),0x0),_0x21113d[_0x54359b]['once']&&this['off'](_0x57fa8f,_0x21113d[_0x54359b]['fn'],_0x21113d[_0x54359b]['id']);
this['_loadQueue'](_0x57fa8f);
return this;

},'_loadQueue':function(_0x492fe7){
if(0x0<this['_queue']['length']){
var _0x3a632d=this['_queue'][0x0];
_0x3a632d['event']===_0x492fe7&&(this['_queue']['shift'](),this['_loadQueue']());
_0x492fe7||_0x3a632d['action']();

}return this;

},'_ended':function(_0x308504){
var _0xb751a6=_0x308504['_sprite'];
if(!this['_webAudio']&&_0x308504['_node']&&!_0x308504['_node']['paused']&&!_0x308504['_node']['ended']&&_0x308504['_node']['currentTime']<_0x308504['_stop'])return setTimeout(this['_ended']['bind'](this,_0x308504),0x64),this;
_0xb751a6=!(!_0x308504['_loop']&&!this['_sprite'][_0xb751a6][0x2]);
this['_emit']('end',_0x308504['_id']);
!this['_webAudio']&&_0xb751a6&&this['stop'](_0x308504['_id'],!0x0)['play'](_0x308504['_id']);
if(this['_webAudio']&&_0xb751a6){
this['_emit']('play',_0x308504['_id']);
_0x308504['_seek']=_0x308504['_start']||0x0;
_0x308504['_rateSeek']=0x0;
_0x308504['_playStart']=_0x3b98b9['ctx']['currentTime'];
var _0x38153a=0x3e8*(_0x308504['_stop']-_0x308504['_start'])/Math['abs'](_0x308504['_rate']);
this['_endTimers'][_0x308504['_id']]=setTimeout(this['_ended']['bind'](this,_0x308504),_0x38153a);

}this['_webAudio']&&!_0xb751a6&&(_0x308504['_paused']=!0x0,_0x308504['_ended']=!0x0,_0x308504['_seek']=_0x308504['_start']||0x0,_0x308504['_rateSeek']=0x0,this['_clearTimer'](_0x308504['_id']),this['_cleanBuffer'](_0x308504['_node']),_0x3b98b9['_autoSuspend']());
!this['_webAudio']&&!_0xb751a6&&this['stop'](_0x308504['_id'],!0x0);
return this;

},'_clearTimer':function(_0x2499cb){
if(this['_endTimers'][_0x2499cb]){
if('function'!==typeof this['_endTimers'][_0x2499cb])clearTimeout(this['_endTimers'][_0x2499cb]);
else{
var _0x4be90e=this['_soundById'](_0x2499cb);
_0x4be90e&&_0x4be90e['_node']&&_0x4be90e['_node']['removeEventListener']('ended',this['_endTimers'][_0x2499cb],!0x1);

}delete this['_endTimers'][_0x2499cb];

}return this;

},'_soundById':function(_0x1f9f0e){
for(var _0x2b22b6=0x0;
_0x2b22b6<this['_sounds']['length'];
_0x2b22b6++)if(_0x1f9f0e===this['_sounds'][_0x2b22b6]['_id'])return this['_sounds'][_0x2b22b6];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x209019=0x0;
_0x209019<this['_sounds']['length'];
_0x209019++)if(this['_sounds'][_0x209019]['_ended'])return this['_sounds'][_0x209019]['reset']();
return new _0x550fbd(this);

},'_drain':function(){
var _0x288a3d=this['_pool'],_0x274a1b=0x0,_0x141e50=0x0;
if(!(this['_sounds']['length']<_0x288a3d)){
for(_0x141e50=0x0;
_0x141e50<this['_sounds']['length'];
_0x141e50++)this['_sounds'][_0x141e50]['_ended']&&_0x274a1b++;
for(_0x141e50=this['_sounds']['length']-0x1;
0x0<=_0x141e50&&!(_0x274a1b<=_0x288a3d);
_0x141e50--)this['_sounds'][_0x141e50]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x141e50]['_node']&&this['_sounds'][_0x141e50]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x141e50,0x1),_0x274a1b--);

}
},'_getSoundIds':function(_0x28f2ab){
if('undefined'===typeof _0x28f2ab){
_0x28f2ab=[];
for(var _0x5ca87b=0x0;
_0x5ca87b<this['_sounds']['length'];
_0x5ca87b++)_0x28f2ab['push'](this['_sounds'][_0x5ca87b]['_id']);
return _0x28f2ab;

}return[_0x28f2ab];

},'_refreshBuffer':function(_0x2b982b){
_0x2b982b['_node']['bufferSource']=_0x3b98b9['ctx']['createBufferSource']();
_0x2b982b['_node']['bufferSource']['buffer']=_0x52f8a[this['_src']];
_0x2b982b['_panner']?_0x2b982b['_node']['bufferSource']['connect'](_0x2b982b['_panner']):_0x2b982b['_node']['bufferSource']['connect'](_0x2b982b['_node']);
if(_0x2b982b['_node']['bufferSource']['loop']=_0x2b982b['_loop'])_0x2b982b['_node']['bufferSource']['loopStart']=_0x2b982b['_start']||0x0,_0x2b982b['_node']['bufferSource']['loopEnd']=_0x2b982b['_stop']||0x0;
_0x2b982b['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2b982b['_rate'],_0x3b98b9['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x1c8040){
var _0x1448ad=_0x3b98b9['_navigator']&&0x0<=_0x3b98b9['_navigator']['vendor']['indexOf']('Apple');
if(_0x3b98b9['_scratchBuffer']&&_0x1c8040['bufferSource']&&(_0x1c8040['bufferSource']['onended']=null,_0x1c8040['bufferSource']['disconnect'](0x0),_0x1448ad))try{
_0x1c8040['bufferSource']['buffer']=_0x3b98b9['_scratchBuffer'];

}catch(_0x2da005){

}_0x1c8040['bufferSource']=null;
return this;

},'_clearSound':function(_0x14e66d){
/MSIE |Trident\//['test'](_0x3b98b9['_navigator']&&_0x3b98b9['_navigator']['userAgent'])||(_0x14e66d['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x550fbd=function(_0x50d6e2){
this['_parent']=_0x50d6e2;
this['init']();

};
_0x550fbd['prototype']={
'init':function(){
var _0x4e2484=this['_parent'];
this['_muted']=_0x4e2484['_muted'];
this['_loop']=_0x4e2484['_loop'];
this['_volume']=_0x4e2484['_volume'];
this['_rate']=_0x4e2484['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3b98b9['_counter'];
_0x4e2484['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x16dc13=this['_parent'],_0x2e965f=_0x3b98b9['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x16dc13['_webAudio']?(this['_node']='undefined'===typeof _0x3b98b9['ctx']['createGain']?_0x3b98b9['ctx']['createGainNode']():_0x3b98b9['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x2e965f,_0x3b98b9['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3b98b9['masterGain'])):_0x3b98b9['noAudio']||(this['_node']=_0x3b98b9['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3b98b9['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x16dc13['_src'],this['_node']['preload']=!0x0===_0x16dc13['_preload']?'auto':_0x16dc13['_preload'],this['_node']['volume']=_0x2e965f*_0x3b98b9['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x2e2fdd=this['_parent'];
this['_muted']=_0x2e2fdd['_muted'];
this['_loop']=_0x2e2fdd['_loop'];
this['_volume']=_0x2e2fdd['_volume'];
this['_rate']=_0x2e2fdd['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3b98b9['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x3d708a=this['_parent'];
_0x3d708a['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x3d708a['_sprite'])['length']&&(_0x3d708a['_sprite']={
'__default':[0x0,0x3e8*_0x3d708a['_duration']]
});
'loaded'!==_0x3d708a['_state']&&(_0x3d708a['_state']='loaded',_0x3d708a['_emit']('load'),_0x3d708a['_loadQueue']());
this['_node']['removeEventListener'](_0x3b98b9['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x52f8a={

},_0x125214=function(_0x3fc19c,_0x28abf4){
var _0x1d1acc=function(){
_0x28abf4['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x54fcef=function(_0xb81d43){
_0xb81d43&&0x0<_0x28abf4['_sounds']['length']?(_0x52f8a[_0x28abf4['_src']]=_0xb81d43,_0x11f94b(_0x28abf4,_0xb81d43)):_0x1d1acc();

};
'undefined'!==typeof Promise&&0x1===_0x3b98b9['ctx']['decodeAudioData']['length']?_0x3b98b9['ctx']['decodeAudioData'](_0x3fc19c)['then'](_0x54fcef)['catch'](_0x1d1acc):_0x3b98b9['ctx']['decodeAudioData'](_0x3fc19c,_0x54fcef,_0x1d1acc);

},_0x11f94b=function(_0x4f0c08,_0x251fff){
_0x251fff&&!_0x4f0c08['_duration']&&(_0x4f0c08['_duration']=_0x251fff['duration']);
0x0===Object['keys'](_0x4f0c08['_sprite'])['length']&&(_0x4f0c08['_sprite']={
'__default':[0x0,0x3e8*_0x4f0c08['_duration']]
});
'loaded'!==_0x4f0c08['_state']&&(_0x4f0c08['_state']='loaded',_0x4f0c08['_emit']('load'),_0x4f0c08['_loadQueue']());

},_0x4afd73=function(){
if(_0x3b98b9['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3b98b9['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3b98b9['ctx']=new webkitAudioContext():_0x3b98b9['usingWebAudio']=!0x1;

}catch(_0x1d43e1){
_0x3b98b9['usingWebAudio']=!0x1;

}_0x3b98b9['ctx']||(_0x3b98b9['usingWebAudio']=!0x1);
var _0x32aea3=/iP(hone|od|ad)/['test'](_0x3b98b9['_navigator']&&_0x3b98b9['_navigator']['platform']),_0x3a3804=_0x3b98b9['_navigator']&&_0x3b98b9['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x3a3804=_0x3a3804?parseInt(_0x3a3804[0x1],0xa):null;
_0x32aea3&&_0x3a3804&&0x9>_0x3a3804&&(_0x32aea3=/safari/['test'](_0x3b98b9['_navigator']&&_0x3b98b9['_navigator']['userAgent']['toLowerCase']()),_0x3b98b9['_navigator']&&!_0x32aea3&&(_0x3b98b9['usingWebAudio']=!0x1));
_0x3b98b9['usingWebAudio']&&(_0x3b98b9['masterGain']='undefined'===typeof _0x3b98b9['ctx']['createGain']?_0x3b98b9['ctx']['createGainNode']():_0x3b98b9['ctx']['createGain'](),_0x3b98b9['masterGain']['gain']['setValueAtTime'](_0x3b98b9['_muted']?0x0:_0x3b98b9['_volume'],_0x3b98b9['ctx']['currentTime']),_0x3b98b9['masterGain']['connect'](_0x3b98b9['ctx']['destination']));
_0x3b98b9['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3b98b9,'Howl':_0x5417da
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x3b98b9,exports['Howl']=_0x5417da);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x2b4bad,global['Howler']=_0x3b98b9,global['Howl']=_0x5417da,global['Sound']=_0x550fbd):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x2b4bad,window['Howler']=_0x3b98b9,window['Howl']=_0x5417da,window['Sound']=_0x550fbd);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x2736bd){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x2f1f9b=this['_howls']['length']-0x1;
0x0<=_0x2f1f9b;
_0x2f1f9b--)this['_howls'][_0x2f1f9b]['stereo'](_0x2736bd);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x4003e6,_0x34f757,_0x5a7a0b){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x34f757='number'!==typeof _0x34f757?this['_pos'][0x1]:_0x34f757;
_0x5a7a0b='number'!==typeof _0x5a7a0b?this['_pos'][0x2]:_0x5a7a0b;
if('number'===typeof _0x4003e6)this['_pos']=[_0x4003e6,_0x34f757,_0x5a7a0b],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x5a6647,_0x2efa5f,_0x286495,_0xee48cd,_0x411764,_0x24a891){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x256f5c=this['_orientation'];
_0x2efa5f='number'!==typeof _0x2efa5f?_0x256f5c[0x1]:_0x2efa5f;
_0x286495='number'!==typeof _0x286495?_0x256f5c[0x2]:_0x286495;
_0xee48cd='number'!==typeof _0xee48cd?_0x256f5c[0x3]:_0xee48cd;
_0x411764='number'!==typeof _0x411764?_0x256f5c[0x4]:_0x411764;
_0x24a891='number'!==typeof _0x24a891?_0x256f5c[0x5]:_0x24a891;
if('number'===typeof _0x5a6647)this['_orientation']=[_0x5a6647,_0x2efa5f,_0x286495,_0xee48cd,_0x411764,_0x24a891],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x5a6647,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x2efa5f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x286495,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0xee48cd,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x411764,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x24a891,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x5a6647,_0x2efa5f,_0x286495,_0xee48cd,_0x411764,_0x24a891);
else return _0x256f5c;
return this;

};
var _0x308db9=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x12cddf){
this['_orientation']=_0x12cddf['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x12cddf['stereo']||null;
this['_pos']=_0x12cddf['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x12cddf['coneInnerAngle']?_0x12cddf['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x12cddf['coneOuterAngle']?_0x12cddf['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x12cddf['coneOuterGain']?_0x12cddf['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x12cddf['distanceModel']?_0x12cddf['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x12cddf['maxDistance']?_0x12cddf['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x12cddf['panningModel']?_0x12cddf['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x12cddf['refDistance']?_0x12cddf['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x12cddf['rolloffFactor']?_0x12cddf['rolloffFactor']:0x1
};
this['_onstereo']=_0x12cddf['onstereo']?[{
'fn':_0x12cddf['onstereo']
}]:[];
this['_onpos']=_0x12cddf['onpos']?[{
'fn':_0x12cddf['onpos']
}]:[];
this['_onorientation']=_0x12cddf['onorientation']?[{
'fn':_0x12cddf['onorientation']
}]:[];
return _0x308db9['call'](this,_0x12cddf);

};
Howl['prototype']['stereo']=function(_0x1b2ae0,_0x3e35a6){
var _0x38ecf1=this;
if(!_0x38ecf1['_webAudio'])return _0x38ecf1;
if('loaded'!==_0x38ecf1['_state'])return _0x38ecf1['_queue']['push']({
'event':'stereo','action':function(){
_0x38ecf1['stereo'](_0x1b2ae0,_0x3e35a6);

}
}),_0x38ecf1;
var _0x1394d8='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x3e35a6)if('number'===typeof _0x1b2ae0)_0x38ecf1['_stereo']=_0x1b2ae0,_0x38ecf1['_pos']=[_0x1b2ae0,0x0,0x0];
else return _0x38ecf1['_stereo'];
for(var _0x110d49=_0x38ecf1['_getSoundIds'](_0x3e35a6),_0x585962=0x0;
_0x585962<_0x110d49['length'];
_0x585962++){
var _0x369114=_0x38ecf1['_soundById'](_0x110d49[_0x585962]);
if(_0x369114)if('number'===typeof _0x1b2ae0)_0x369114['_stereo']=_0x1b2ae0,_0x369114['_pos']=[_0x1b2ae0,0x0,0x0],_0x369114['_node']&&(_0x369114['_pannerAttr']['panningModel']='equalpower',(!_0x369114['_panner']||!_0x369114['_panner']['pan'])&&_0x7921ca(_0x369114,_0x1394d8),'spatial'===_0x1394d8?'undefined'!==typeof _0x369114['_panner']['positionX']?(_0x369114['_panner']['positionX']['setValueAtTime'](_0x1b2ae0,Howler['ctx']['currentTime']),_0x369114['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x369114['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x369114['_panner']['setPosition'](_0x1b2ae0,0x0,0x0):_0x369114['_panner']['pan']['setValueAtTime'](_0x1b2ae0,Howler['ctx']['currentTime'])),_0x38ecf1['_emit']('stereo',_0x369114['_id']);
else return _0x369114['_stereo'];

}return _0x38ecf1;

};
Howl['prototype']['pos']=function(_0x380096,_0x3abbd1,_0x518643,_0x4bcbb2){
var _0x2db204=this;
if(!_0x2db204['_webAudio'])return _0x2db204;
if('loaded'!==_0x2db204['_state'])return _0x2db204['_queue']['push']({
'event':'pos','action':function(){
_0x2db204['pos'](_0x380096,_0x3abbd1,_0x518643,_0x4bcbb2);

}
}),_0x2db204;
_0x3abbd1='number'!==typeof _0x3abbd1?0x0:_0x3abbd1;
_0x518643='number'!==typeof _0x518643?-0.5:_0x518643;
if('undefined'===typeof _0x4bcbb2)if('number'===typeof _0x380096)_0x2db204['_pos']=[_0x380096,_0x3abbd1,_0x518643];
else return _0x2db204['_pos'];
for(var _0x533def=_0x2db204['_getSoundIds'](_0x4bcbb2),_0x21a0f1=0x0;
_0x21a0f1<_0x533def['length'];
_0x21a0f1++){
var _0x1e7356=_0x2db204['_soundById'](_0x533def[_0x21a0f1]);
if(_0x1e7356)if('number'===typeof _0x380096)_0x1e7356['_pos']=[_0x380096,_0x3abbd1,_0x518643],_0x1e7356['_node']&&((!_0x1e7356['_panner']||_0x1e7356['_panner']['pan'])&&_0x7921ca(_0x1e7356,'spatial'),'undefined'!==typeof _0x1e7356['_panner']['positionX']?(_0x1e7356['_panner']['positionX']['setValueAtTime'](_0x380096,Howler['ctx']['currentTime']),_0x1e7356['_panner']['positionY']['setValueAtTime'](_0x3abbd1,Howler['ctx']['currentTime']),_0x1e7356['_panner']['positionZ']['setValueAtTime'](_0x518643,Howler['ctx']['currentTime'])):_0x1e7356['_panner']['setPosition'](_0x380096,_0x3abbd1,_0x518643)),_0x2db204['_emit']('pos',_0x1e7356['_id']);
else return _0x1e7356['_pos'];

}return _0x2db204;

};
Howl['prototype']['orientation']=function(_0x1057d6,_0xccc16,_0x2a6b5f,_0xda49b4){
var _0x4feee7=this;
if(!_0x4feee7['_webAudio'])return _0x4feee7;
if('loaded'!==_0x4feee7['_state'])return _0x4feee7['_queue']['push']({
'event':'orientation','action':function(){
_0x4feee7['orientation'](_0x1057d6,_0xccc16,_0x2a6b5f,_0xda49b4);

}
}),_0x4feee7;
_0xccc16='number'!==typeof _0xccc16?_0x4feee7['_orientation'][0x1]:_0xccc16;
_0x2a6b5f='number'!==typeof _0x2a6b5f?_0x4feee7['_orientation'][0x2]:_0x2a6b5f;
if('undefined'===typeof _0xda49b4)if('number'===typeof _0x1057d6)_0x4feee7['_orientation']=[_0x1057d6,_0xccc16,_0x2a6b5f];
else return _0x4feee7['_orientation'];
for(var _0xc19fd1=_0x4feee7['_getSoundIds'](_0xda49b4),_0x55503a=0x0;
_0x55503a<_0xc19fd1['length'];
_0x55503a++){
var _0x7ee2f6=_0x4feee7['_soundById'](_0xc19fd1[_0x55503a]);
if(_0x7ee2f6)if('number'===typeof _0x1057d6)_0x7ee2f6['_orientation']=[_0x1057d6,_0xccc16,_0x2a6b5f],_0x7ee2f6['_node']&&(_0x7ee2f6['_panner']||(_0x7ee2f6['_pos']||(_0x7ee2f6['_pos']=_0x4feee7['_pos']||[0x0,0x0,-0.5]),_0x7921ca(_0x7ee2f6,'spatial')),'undefined'!==typeof _0x7ee2f6['_panner']['orientationX']?(_0x7ee2f6['_panner']['orientationX']['setValueAtTime'](_0x1057d6,Howler['ctx']['currentTime']),_0x7ee2f6['_panner']['orientationY']['setValueAtTime'](_0xccc16,Howler['ctx']['currentTime']),_0x7ee2f6['_panner']['orientationZ']['setValueAtTime'](_0x2a6b5f,Howler['ctx']['currentTime'])):_0x7ee2f6['_panner']['setOrientation'](_0x1057d6,_0xccc16,_0x2a6b5f)),_0x4feee7['_emit']('orientation',_0x7ee2f6['_id']);
else return _0x7ee2f6['_orientation'];

}return _0x4feee7;

};
Howl['prototype']['pannerAttr']=function(){
var _0x42ca0f=arguments,_0x3825ce,_0x1546a1;
if(!this['_webAudio'])return this;
if(0x0===_0x42ca0f['length'])return this['_pannerAttr'];
if(0x1===_0x42ca0f['length'])if('object'===typeof _0x42ca0f[0x0])_0x3825ce=_0x42ca0f[0x0],'undefined'===typeof _0x1546a1&&(_0x3825ce['pannerAttr']||(_0x3825ce['pannerAttr']={
'coneInnerAngle':_0x3825ce['coneInnerAngle'],'coneOuterAngle':_0x3825ce['coneOuterAngle'],'coneOuterGain':_0x3825ce['coneOuterGain'],'distanceModel':_0x3825ce['distanceModel'],'maxDistance':_0x3825ce['maxDistance'],'refDistance':_0x3825ce['refDistance'],'rolloffFactor':_0x3825ce['rolloffFactor'],'panningModel':_0x3825ce['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x3825ce['pannerAttr']['coneInnerAngle']?_0x3825ce['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3825ce['pannerAttr']['coneOuterAngle']?_0x3825ce['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3825ce['pannerAttr']['coneOuterGain']?_0x3825ce['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3825ce['pannerAttr']['distanceModel']?_0x3825ce['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x3825ce['pannerAttr']['maxDistance']?_0x3825ce['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x3825ce['pannerAttr']['refDistance']?_0x3825ce['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x3825ce['pannerAttr']['rolloffFactor']?_0x3825ce['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x3825ce['pannerAttr']['panningModel']?_0x3825ce['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x42ca0f=this['_soundById'](parseInt(_0x42ca0f[0x0],0xa)))?_0x42ca0f['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x42ca0f['length']&&(_0x3825ce=_0x42ca0f[0x0],_0x1546a1=parseInt(_0x42ca0f[0x1],0xa));
_0x1546a1=this['_getSoundIds'](_0x1546a1);
for(var _0x1f268b=0x0;
_0x1f268b<_0x1546a1['length'];
_0x1f268b++)if(_0x42ca0f=this['_soundById'](_0x1546a1[_0x1f268b])){
var _0x29c1c1=_0x42ca0f['_pannerAttr'],_0x29c1c1={
'coneInnerAngle':'undefined'!==typeof _0x3825ce['coneInnerAngle']?_0x3825ce['coneInnerAngle']:_0x29c1c1['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3825ce['coneOuterAngle']?_0x3825ce['coneOuterAngle']:_0x29c1c1['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3825ce['coneOuterGain']?_0x3825ce['coneOuterGain']:_0x29c1c1['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3825ce['distanceModel']?_0x3825ce['distanceModel']:_0x29c1c1['distanceModel'],'maxDistance':'undefined'!==typeof _0x3825ce['maxDistance']?_0x3825ce['maxDistance']:_0x29c1c1['maxDistance'],'refDistance':'undefined'!==typeof _0x3825ce['refDistance']?_0x3825ce['refDistance']:_0x29c1c1['refDistance'],'rolloffFactor':'undefined'!==typeof _0x3825ce['rolloffFactor']?_0x3825ce['rolloffFactor']:_0x29c1c1['rolloffFactor'],'panningModel':'undefined'!==typeof _0x3825ce['panningModel']?_0x3825ce['panningModel']:_0x29c1c1['panningModel']
},_0x396da4=_0x42ca0f['_panner'];
_0x396da4?(_0x396da4['coneInnerAngle']=_0x29c1c1['coneInnerAngle'],_0x396da4['coneOuterAngle']=_0x29c1c1['coneOuterAngle'],_0x396da4['coneOuterGain']=_0x29c1c1['coneOuterGain'],_0x396da4['distanceModel']=_0x29c1c1['distanceModel'],_0x396da4['maxDistance']=_0x29c1c1['maxDistance'],_0x396da4['refDistance']=_0x29c1c1['refDistance'],_0x396da4['rolloffFactor']=_0x29c1c1['rolloffFactor'],_0x396da4['panningModel']=_0x29c1c1['panningModel']):(_0x42ca0f['_pos']||(_0x42ca0f['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x7921ca(_0x42ca0f,'spatial'));

}return this;

};
var _0x5e3bde=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x2adf40=this['_parent'];
this['_orientation']=_0x2adf40['_orientation'];
this['_stereo']=_0x2adf40['_stereo'];
this['_pos']=_0x2adf40['_pos'];
this['_pannerAttr']=_0x2adf40['_pannerAttr'];
_0x5e3bde['call'](this);
this['_stereo']?_0x2adf40['stereo'](this['_stereo']):this['_pos']&&_0x2adf40['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x453ea9=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0xabd5fb=this['_parent'];
this['_orientation']=_0xabd5fb['_orientation'];
this['_stereo']=_0xabd5fb['_stereo'];
this['_pos']=_0xabd5fb['_pos'];
this['_pannerAttr']=_0xabd5fb['_pannerAttr'];
this['_stereo']?_0xabd5fb['stereo'](this['_stereo']):this['_pos']?_0xabd5fb['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0xabd5fb['_refreshBuffer'](this));
return _0x453ea9['call'](this);

};
var _0x7921ca=function(_0x164c96,_0x28ed07){
'spatial'===(_0x28ed07||'spatial')?(_0x164c96['_panner']=Howler['ctx']['createPanner'](),_0x164c96['_panner']['coneInnerAngle']=_0x164c96['_pannerAttr']['coneInnerAngle'],_0x164c96['_panner']['coneOuterAngle']=_0x164c96['_pannerAttr']['coneOuterAngle'],_0x164c96['_panner']['coneOuterGain']=_0x164c96['_pannerAttr']['coneOuterGain'],_0x164c96['_panner']['distanceModel']=_0x164c96['_pannerAttr']['distanceModel'],_0x164c96['_panner']['maxDistance']=_0x164c96['_pannerAttr']['maxDistance'],_0x164c96['_panner']['refDistance']=_0x164c96['_pannerAttr']['refDistance'],_0x164c96['_panner']['rolloffFactor']=_0x164c96['_pannerAttr']['rolloffFactor'],_0x164c96['_panner']['panningModel']=_0x164c96['_pannerAttr']['panningModel'],'undefined'!==typeof _0x164c96['_panner']['positionX']?(_0x164c96['_panner']['positionX']['setValueAtTime'](_0x164c96['_pos'][0x0],Howler['ctx']['currentTime']),_0x164c96['_panner']['positionY']['setValueAtTime'](_0x164c96['_pos'][0x1],Howler['ctx']['currentTime']),_0x164c96['_panner']['positionZ']['setValueAtTime'](_0x164c96['_pos'][0x2],Howler['ctx']['currentTime'])):_0x164c96['_panner']['setPosition'](_0x164c96['_pos'][0x0],_0x164c96['_pos'][0x1],_0x164c96['_pos'][0x2]),'undefined'!==typeof _0x164c96['_panner']['orientationX']?(_0x164c96['_panner']['orientationX']['setValueAtTime'](_0x164c96['_orientation'][0x0],Howler['ctx']['currentTime']),_0x164c96['_panner']['orientationY']['setValueAtTime'](_0x164c96['_orientation'][0x1],Howler['ctx']['currentTime']),_0x164c96['_panner']['orientationZ']['setValueAtTime'](_0x164c96['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x164c96['_panner']['setOrientation'](_0x164c96['_orientation'][0x0],_0x164c96['_orientation'][0x1],_0x164c96['_orientation'][0x2])):(_0x164c96['_panner']=Howler['ctx']['createStereoPanner'](),_0x164c96['_panner']['pan']['setValueAtTime'](_0x164c96['_stereo'],Howler['ctx']['currentTime']));
_0x164c96['_panner']['connect'](_0x164c96['_node']);
_0x164c96['_paused']||_0x164c96['_parent']['pause'](_0x164c96['_id'],!0x0)['play'](_0x164c96['_id'],!0x0);

};

}());
!function(_0x432ffb,_0x45d86a){
'object'==typeof exports&&'undefined'!=typeof module?_0x45d86a():'function'==typeof define&&define['amd']?define(_0x45d86a):_0x45d86a();

}(0x0,function(){
function _0x33a8ce(_0x58371e){
var _0x3fb72f=this['constructor'];
return this['then'](function(_0x2e8678){
return _0x3fb72f['resolve'](_0x58371e())['then'](function(){
return _0x2e8678;

});

},function(_0x51fe2e){
return _0x3fb72f['resolve'](_0x58371e())['then'](function(){
return _0x3fb72f['reject'](_0x51fe2e);

});

});

}function _0x1bf46b(){

}function _0x2f4619(_0x37ead5){
if(!(this instanceof _0x2f4619))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x37ead5)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x4ed1ea(_0x37ead5,this);

}function _0x410350(_0x38629a,_0x49a2bc){
for(;
0x3===_0x38629a['_state'];
)_0x38629a=_0x38629a['_value'];
0x0!==_0x38629a['_state']?(_0x38629a['_handled']=!0x0,_0x2f4619['_immediateFn'](function(){
var _0x4ccd8e=0x1===_0x38629a['_state']?_0x49a2bc['onFulfilled']:_0x49a2bc['onRejected'];
if(null!==_0x4ccd8e){
var _0x1fe2f8;
try{
_0x1fe2f8=_0x4ccd8e(_0x38629a['_value']);

}catch(_0x211289){
return void _0x16c439(_0x49a2bc['promise'],_0x211289);

}_0x29acda(_0x49a2bc['promise'],_0x1fe2f8);

}else(0x1===_0x38629a['_state']?_0x29acda:_0x16c439)(_0x49a2bc['promise'],_0x38629a['_value']);

})):_0x38629a['_deferreds']['push'](_0x49a2bc);

}function _0x29acda(_0x37fcf7,_0x1ca5de){
try{
if(_0x1ca5de===_0x37fcf7)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x1ca5de&&('object'==typeof _0x1ca5de||'function'==typeof _0x1ca5de)){
var _0x38e2b6=_0x1ca5de['then'];
if(_0x1ca5de instanceof _0x2f4619)return _0x37fcf7['_state']=0x3,_0x37fcf7['_value']=_0x1ca5de,void _0x2ffe69(_0x37fcf7);
if('function'==typeof _0x38e2b6)return void _0x4ed1ea(function(){
_0x38e2b6['apply'](_0x1ca5de,arguments);

},_0x37fcf7);

}_0x37fcf7['_state']=0x1;
_0x37fcf7['_value']=_0x1ca5de;
_0x2ffe69(_0x37fcf7);

}catch(_0x42c564){
_0x16c439(_0x37fcf7,_0x42c564);

}
}function _0x16c439(_0x416080,_0x52468d){
_0x416080['_state']=0x2;
_0x416080['_value']=_0x52468d;
_0x2ffe69(_0x416080);

}function _0x2ffe69(_0x2a1684){
0x2===_0x2a1684['_state']&&0x0===_0x2a1684['_deferreds']['length']&&_0x2f4619['_immediateFn'](function(){
_0x2a1684['_handled']||_0x2f4619['_unhandledRejectionFn'](_0x2a1684['_value']);

});
for(var _0x5bdfc4=0x0,_0x33865a=_0x2a1684['_deferreds']['length'];
_0x33865a>_0x5bdfc4;
_0x5bdfc4++)_0x410350(_0x2a1684,_0x2a1684['_deferreds'][_0x5bdfc4]);
_0x2a1684['_deferreds']=null;

}function _0x4ed1ea(_0x5f3807,_0xd6b769){
var _0x101148=!0x1;
try{
_0x5f3807(function(_0x2d4dbc){
_0x101148||(_0x101148=!0x0,_0x29acda(_0xd6b769,_0x2d4dbc));

},function(_0x6e45e2){
_0x101148||(_0x101148=!0x0,_0x16c439(_0xd6b769,_0x6e45e2));

});

}catch(_0x40711b){
_0x101148||(_0x101148=!0x0,_0x16c439(_0xd6b769,_0x40711b));

}
}var _0x5d03cf=setTimeout;
_0x2f4619['prototype']['catch']=function(_0x5a9cec){
return this['then'](null,_0x5a9cec);

};
_0x2f4619['prototype']['then']=function(_0x2d43bd,_0x556095){
var _0x2cface=new this['constructor'](_0x1bf46b);
return _0x410350(this,new function(_0x416544,_0x7b463d,_0x115d09){
this['onFulfilled']='function'==typeof _0x416544?_0x416544:null;
this['onRejected']='function'==typeof _0x7b463d?_0x7b463d:null;
this['promise']=_0x115d09;

}(_0x2d43bd,_0x556095,_0x2cface)),_0x2cface;

};
_0x2f4619['prototype']['finally']=_0x33a8ce;
_0x2f4619['all']=function(_0x1fe4e1){
return new _0x2f4619(function(_0x3d15fe,_0x389fb6){
function _0x227aac(_0x47c894,_0x32c5eb){
try{
if(_0x32c5eb&&('object'==typeof _0x32c5eb||'function'==typeof _0x32c5eb)){
var _0x35bd3f=_0x32c5eb['then'];
if('function'==typeof _0x35bd3f)return void _0x35bd3f['call'](_0x32c5eb,function(_0x380ede){
_0x227aac(_0x47c894,_0x380ede);

},_0x389fb6);

}_0x33cd97[_0x47c894]=_0x32c5eb;
0x0==--_0x302570&&_0x3d15fe(_0x33cd97);

}catch(_0x175f87){
_0x389fb6(_0x175f87);

}
}if(!_0x1fe4e1||'undefined'==typeof _0x1fe4e1['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x33cd97=Array['prototype']['slice']['call'](_0x1fe4e1);
if(0x0===_0x33cd97['length'])return _0x3d15fe([]);
for(var _0x302570=_0x33cd97['length'],_0x1bf2cb=0x0;
_0x33cd97['length']>_0x1bf2cb;
_0x1bf2cb++)_0x227aac(_0x1bf2cb,_0x33cd97[_0x1bf2cb]);

});

};
_0x2f4619['resolve']=function(_0x140e5c){
return _0x140e5c&&'object'==typeof _0x140e5c&&_0x140e5c['constructor']===_0x2f4619?_0x140e5c:new _0x2f4619(function(_0x5e6b62){
_0x5e6b62(_0x140e5c);

});

};
_0x2f4619['reject']=function(_0x5ee578){
return new _0x2f4619(function(_0x19215e,_0xbf7727){
_0xbf7727(_0x5ee578);

});

};
_0x2f4619['race']=function(_0x482131){
return new _0x2f4619(function(_0x1b0da5,_0x3eebed){
for(var _0x51754b=0x0,_0x4db1b9=_0x482131['length'];
_0x4db1b9>_0x51754b;
_0x51754b++)_0x482131[_0x51754b]['then'](_0x1b0da5,_0x3eebed);

});

};
_0x2f4619['_immediateFn']='function'==typeof setImmediate&&function(_0x3e66b2){
setImmediate(_0x3e66b2);

}||function(_0x45e724){
_0x5d03cf(_0x45e724,0x0);

};
_0x2f4619['_unhandledRejectionFn']=function(_0x409560){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x409560);

};
var _0x5bc004=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x5bc004?_0x5bc004['Promise']['prototype']['finally']||(_0x5bc004['Promise']['prototype']['finally']=_0x33a8ce):_0x5bc004['Promise']=_0x2f4619;

});
(function(){
function _0x1dc480(_0xc9b418,_0x2f2e7c){
document['addEventListener']?_0xc9b418['addEventListener']('scroll',_0x2f2e7c,!0x1):_0xc9b418['attachEvent']('scroll',_0x2f2e7c);

}function _0x32d648(_0x10fe61){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x10fe61));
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

}function _0x3f0aea(_0x1f80fc,_0x4cfdb9){
_0x1f80fc['a']['style']['cssText']='max-width:none;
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
font:'+_0x4cfdb9+';
';

}function _0x5a6880(_0x5982db){
var _0x118b00=_0x5982db['a']['offsetWidth'],_0x5c6942=_0x118b00+0x64;
_0x5982db['f']['style']['width']=_0x5c6942+'px';
_0x5982db['c']['scrollLeft']=_0x5c6942;
_0x5982db['b']['scrollLeft']=_0x5982db['b']['scrollWidth']+0x64;
return _0x5982db['g']!==_0x118b00?(_0x5982db['g']=_0x118b00,!0x0):!0x1;

}function _0x4f123d(_0x57dc68,_0x1b825c){
function _0x4d293a(){
var _0x551def=_0x3d1139;
_0x5a6880(_0x551def)&&_0x551def['a']['parentNode']&&_0x1b825c(_0x551def['g']);

}var _0x3d1139=_0x57dc68;
_0x1dc480(_0x57dc68['b'],_0x4d293a);
_0x1dc480(_0x57dc68['c'],_0x4d293a);
_0x5a6880(_0x57dc68);

}function _0x1fc9f8(_0xd1149c,_0x428b50){
var _0x1050fc=_0x428b50||{

};
this['family']=_0xd1149c;
this['style']=_0x1050fc['style']||'normal';
this['weight']=_0x1050fc['weight']||'normal';
this['stretch']=_0x1050fc['stretch']||'normal';

}function _0x203eb1(){
null===_0x4c25db&&(_0x4c25db=!!document['fonts']);
return _0x4c25db;

}function _0xa44123(){
if(null===_0x3a4c9f){
var _0x448153=document['createElement']('div');
try{
_0x448153['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x14f2e5){

}_0x3a4c9f=''!==_0x448153['style']['font'];

}return _0x3a4c9f;

}function _0x2f54a9(_0x53005b,_0x339437){
return[_0x53005b['style'],_0x53005b['weight'],_0xa44123()?_0x53005b['stretch']:'','100px',_0x339437]['join']('\x20');

}var _0x563f03=null,_0x1e6702=null,_0x3a4c9f=null,_0x4c25db=null;
_0x1fc9f8['prototype']['load']=function(_0x3efec1,_0x3b8f64){
var _0x45f7d7=this,_0x107834=_0x3efec1||'BESbswy',_0x2dabee=0x0,_0x11c6c8=_0x3b8f64||0xbb8,_0x514cf5=new Date()['getTime']();
return new Promise(function(_0x57a0b2,_0x364293){
var _0xc75f8c;
if(_0xc75f8c=_0x203eb1())null===_0x1e6702&&(_0x203eb1()&&/Apple/['test'](window['navigator']['vendor'])?(_0xc75f8c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1e6702=!!_0xc75f8c&&0x25b>parseInt(_0xc75f8c[0x1],0xa)):_0x1e6702=!0x1),_0xc75f8c=!_0x1e6702;
if(_0xc75f8c){
_0xc75f8c=new Promise(function(_0x1847b0,_0x5d3861){
function _0x55480a(){
new Date()['getTime']()-_0x514cf5>=_0x11c6c8?_0x5d3861(Error(''+_0x11c6c8+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x2f54a9(_0x45f7d7,'\x22'+_0x45f7d7['family']+'\x22'),_0x107834)['then'](function(_0x3b797e){
0x1<=_0x3b797e['length']?_0x1847b0():setTimeout(_0x55480a,0x19);

},_0x5d3861);

}_0x55480a();

});
var _0x3e1cc0=new Promise(function(_0x10ef4b,_0x4507ea){
_0x2dabee=setTimeout(function(){
_0x4507ea(Error(''+_0x11c6c8+'ms\x20timeout\x20exceeded'));

},_0x11c6c8);

});
Promise['race']([_0x3e1cc0,_0xc75f8c])['then'](function(){
clearTimeout(_0x2dabee);
_0x57a0b2(_0x45f7d7);

},_0x364293);

}else{
var _0x30fbc7=function(){
function _0x55a1f9(){
var _0x34dfcf;
if(_0x34dfcf=-0x1!=_0xb4a0a6&&-0x1!=_0x11a0bd||-0x1!=_0xb4a0a6&&-0x1!=_0x5f3db1||-0x1!=_0x11a0bd&&-0x1!=_0x5f3db1)(_0x34dfcf=_0xb4a0a6!=_0x11a0bd&&_0xb4a0a6!=_0x5f3db1&&_0x11a0bd!=_0x5f3db1)||(null===_0x563f03&&(_0x34dfcf=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x563f03=!!_0x34dfcf&&(0x218>parseInt(_0x34dfcf[0x1],0xa)||0x218===parseInt(_0x34dfcf[0x1],0xa)&&0xb>=parseInt(_0x34dfcf[0x2],0xa))),_0x34dfcf=_0x563f03&&(_0xb4a0a6==_0xc190fc&&_0x11a0bd==_0xc190fc&&_0x5f3db1==_0xc190fc||_0xb4a0a6==_0x49256d&&_0x11a0bd==_0x49256d&&_0x5f3db1==_0x49256d||_0xb4a0a6==_0x257da2&&_0x11a0bd==_0x257da2&&_0x5f3db1==_0x257da2)),_0x34dfcf=!_0x34dfcf;
_0x34dfcf&&(_0x931326['parentNode']&&_0x931326['parentNode']['removeChild'](_0x931326),clearTimeout(_0x2dabee),_0x57a0b2(_0x45f7d7));

}function _0x4ac67f(){
if(new Date()['getTime']()-_0x514cf5>=_0x11c6c8)_0x931326['parentNode']&&_0x931326['parentNode']['removeChild'](_0x931326),_0x364293(Error(''+_0x11c6c8+'ms\x20timeout\x20exceeded'));
else{
var _0xac6359=document['hidden'];
if(!0x0===_0xac6359||void 0x0===_0xac6359)_0xb4a0a6=_0x293134['a']['offsetWidth'],_0x11a0bd=_0xbb2792['a']['offsetWidth'],_0x5f3db1=_0x1fda5a['a']['offsetWidth'],_0x55a1f9();
_0x2dabee=setTimeout(_0x4ac67f,0x32);

}
}var _0x293134=new _0x32d648(_0x107834),_0xbb2792=new _0x32d648(_0x107834),_0x1fda5a=new _0x32d648(_0x107834),_0xb4a0a6=-0x1,_0x11a0bd=-0x1,_0x5f3db1=-0x1,_0xc190fc=-0x1,_0x49256d=-0x1,_0x257da2=-0x1,_0x931326=document['createElement']('div');
_0x931326['dir']='ltr';
_0x3f0aea(_0x293134,_0x2f54a9(_0x45f7d7,'sans-serif'));
_0x3f0aea(_0xbb2792,_0x2f54a9(_0x45f7d7,'serif'));
_0x3f0aea(_0x1fda5a,_0x2f54a9(_0x45f7d7,'monospace'));
_0x931326['appendChild'](_0x293134['a']);
_0x931326['appendChild'](_0xbb2792['a']);
_0x931326['appendChild'](_0x1fda5a['a']);
document['body']['appendChild'](_0x931326);
_0xc190fc=_0x293134['a']['offsetWidth'];
_0x49256d=_0xbb2792['a']['offsetWidth'];
_0x257da2=_0x1fda5a['a']['offsetWidth'];
_0x4ac67f();
_0x4f123d(_0x293134,function(_0x5b6754){
_0xb4a0a6=_0x5b6754;
_0x55a1f9();

});
_0x3f0aea(_0x293134,_0x2f54a9(_0x45f7d7,'\x22'+_0x45f7d7['family']+'\x22,sans-serif'));
_0x4f123d(_0xbb2792,function(_0x4aa9e4){
_0x11a0bd=_0x4aa9e4;
_0x55a1f9();

});
_0x3f0aea(_0xbb2792,_0x2f54a9(_0x45f7d7,'\x22'+_0x45f7d7['family']+'\x22,serif'));
_0x4f123d(_0x1fda5a,function(_0x4f3907){
_0x5f3db1=_0x4f3907;
_0x55a1f9();

});
_0x3f0aea(_0x1fda5a,_0x2f54a9(_0x45f7d7,'\x22'+_0x45f7d7['family']+'\x22,monospace'));

};
document['body']?_0x30fbc7():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x4fd807(){
document['removeEventListener']('DOMContentLoaded',_0x4fd807);
_0x30fbc7();

}):document['attachEvent']('onreadystatechange',function _0x393ebe(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x393ebe),_0x30fbc7();

});

}
});

};
'object'===typeof module?module['exports']=_0x1fc9f8:(window['FontFaceObserver']=_0x1fc9f8,window['FontFaceObserver']['prototype']['load']=_0x1fc9f8['prototype']['load']);

}());
(function(_0x39c5ca){
var _0x2896db=function(){
var _0x34a630=!![];
return function(_0x22379d,_0x18c40a){
var _0x15f004=_0x34a630?function(){
if(_0x18c40a){
var _0x46c713=_0x18c40a['apply'](_0x22379d,arguments);
_0x18c40a=null;
return _0x46c713;

}
}:function(){

};
_0x34a630=![];
return _0x15f004;

};

}();
var _0x1cd936=_0x2896db(this,function(){
var _0x2f72f0=function(){

};
var _0x2be2b6;
try{
var _0x42e144=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x2be2b6=_0x42e144();

}catch(_0x517549){
_0x2be2b6=window;

}if(!_0x2be2b6['console']){
_0x2be2b6['console']=function(_0x54a673){
var _0x1ed4f3={

};
_0x1ed4f3['log']=_0x54a673;
_0x1ed4f3['warn']=_0x54a673;
_0x1ed4f3['debug']=_0x54a673;
_0x1ed4f3['info']=_0x54a673;
_0x1ed4f3['error']=_0x54a673;
_0x1ed4f3['exception']=_0x54a673;
_0x1ed4f3['table']=_0x54a673;
_0x1ed4f3['trace']=_0x54a673;
return _0x1ed4f3;

}(_0x2f72f0);

}else{
_0x2be2b6['console']['log']=_0x2f72f0;
_0x2be2b6['console']['warn']=_0x2f72f0;
_0x2be2b6['console']['debug']=_0x2f72f0;
_0x2be2b6['console']['info']=_0x2f72f0;
_0x2be2b6['console']['error']=_0x2f72f0;
_0x2be2b6['console']['exception']=_0x2f72f0;
_0x2be2b6['console']['table']=_0x2f72f0;
_0x2be2b6['console']['trace']=_0x2f72f0;

}
});
_0x1cd936();
Number['prototype']['map']=function(_0x3833fd,_0xec30a4,_0x26f072,_0x95cc05){
return _0x26f072+(_0x95cc05-_0x26f072)*((this-_0x3833fd)/(_0xec30a4-_0x3833fd));

};
Number['prototype']['limit']=function(_0x498d4a,_0x12bb2d){
return Math['min'](_0x12bb2d,Math['max'](_0x498d4a,this));

};
Number['prototype']['round']=function(_0x1c99c1){
_0x1c99c1=Math['pow'](0xa,_0x1c99c1||0x0);
return Math['round'](this*_0x1c99c1)/_0x1c99c1;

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
Array['prototype']['erase']=function(_0x45d948){
for(var _0x2d5e66=this['length'];
_0x2d5e66--;
)this[_0x2d5e66]===_0x45d948&&this['splice'](_0x2d5e66,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x4cf8d0){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x29f190=Array['prototype']['slice']['call'](arguments,0x1),_0x5948a9=this,_0x190e43=function(){

},_0x2c46ab=function(){
return _0x5948a9['apply'](this instanceof _0x190e43&&_0x4cf8d0?this:_0x4cf8d0,_0x29f190['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x190e43['prototype']=this['prototype'];
_0x2c46ab['prototype']=new _0x190e43();
return _0x2c46ab;

};
_0x39c5ca['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x39c5ca,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x39c5ca['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x1e1af0){
return'#'==_0x1e1af0['charAt'](0x0)?document['getElementById'](_0x1e1af0['substr'](0x1)):document['getElementsByTagName'](_0x1e1af0);

},'$new':function(_0x278ba3){
return document['createElement'](_0x278ba3);

},'copy':function(_0x144981){
if(!_0x144981||'object'!=typeof _0x144981||_0x144981 instanceof HTMLElement||_0x144981 instanceof ig['Class'])return _0x144981;
if(_0x144981 instanceof Array)for(var _0x3ebb81=[],_0x21e432=0x0,_0x52bffc=_0x144981['length'];
_0x21e432<_0x52bffc;
_0x21e432++)_0x3ebb81[_0x21e432]=ig['copy'](_0x144981[_0x21e432]);
else for(_0x21e432 in(_0x3ebb81={

},_0x144981))_0x3ebb81[_0x21e432]=ig['copy'](_0x144981[_0x21e432]);
return _0x3ebb81;

},'merge':function(_0x22e995,_0x97948a){
for(var _0x44d01e in _0x97948a){
var _0x2fc8df=_0x97948a[_0x44d01e];
if('object'!=typeof _0x2fc8df||_0x2fc8df instanceof HTMLElement||_0x2fc8df instanceof ig['Class']||null===_0x2fc8df)_0x22e995[_0x44d01e]=_0x2fc8df;
else{
if(!_0x22e995[_0x44d01e]||'object'!=typeof _0x22e995[_0x44d01e])_0x22e995[_0x44d01e]=_0x2fc8df instanceof Array?[]:{

};
ig['merge'](_0x22e995[_0x44d01e],_0x2fc8df);

}
}return _0x22e995;

},'ksort':function(_0x33cada){
if(!_0x33cada||'object'!=typeof _0x33cada)return[];
var _0x1690b3=[],_0x1bad2d=[],_0x53438b;
for(_0x53438b in _0x33cada)_0x1690b3['push'](_0x53438b);
_0x1690b3['sort']();
for(_0x53438b=0x0;
_0x53438b<_0x1690b3['length'];
_0x53438b++)_0x1bad2d['push'](_0x33cada[_0x1690b3[_0x53438b]]);
return _0x1bad2d;

},'setVendorAttribute':function(_0x4483d7,_0xa01766,_0x2d54ec){
var _0x4774a1=_0xa01766['charAt'](0x0)['toUpperCase']()+_0xa01766['substr'](0x1);
_0x4483d7[_0xa01766]='undefined'!==typeof _0x4483d7['imageSmoothingEnabled']?_0x4483d7['ms'+_0x4774a1]=_0x4483d7['moz'+_0x4774a1]=_0x4483d7['o'+_0x4774a1]=_0x2d54ec:_0x4483d7['ms'+_0x4774a1]=_0x4483d7['moz'+_0x4774a1]=_0x4483d7['webkit'+_0x4774a1]=_0x4483d7['o'+_0x4774a1]=_0x2d54ec;

},'getVendorAttribute':function(_0x34add6,_0x36741c){
var _0x27a139=_0x36741c['charAt'](0x0)['toUpperCase']()+_0x36741c['substr'](0x1);
return'undefined'!==typeof _0x34add6['imageSmoothingEnabled']?_0x34add6[_0x36741c]||_0x34add6['ms'+_0x27a139]||_0x34add6['moz'+_0x27a139]||_0x34add6['o'+_0x27a139]:_0x34add6[_0x36741c]||_0x34add6['ms'+_0x27a139]||_0x34add6['moz'+_0x27a139]||_0x34add6['webkit'+_0x27a139]||_0x34add6['o'+_0x27a139];

},'normalizeVendorAttribute':function(_0x2eb91f,_0x3318ec){
var _0x466dcb=ig['getVendorAttribute'](_0x2eb91f,_0x3318ec);
!_0x2eb91f[_0x3318ec]&&_0x466dcb&&(_0x2eb91f[_0x3318ec]=_0x466dcb);

},'getImagePixels':function(_0x319db8,_0x48ffa9,_0x7213c1,_0x16902d,_0x29c0c0){
var _0x54ec73=ig['$new']('canvas');
_0x54ec73['width']=_0x319db8['width'];
_0x54ec73['height']=_0x319db8['height'];
var _0x516726=_0x54ec73['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x54ec73,_0x516726);
var _0x377b29=ig['getVendorAttribute'](_0x516726,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x516726,'getImageDataHD');
var _0x9de6bb=_0x319db8['width']/_0x377b29,_0x31ac67=_0x319db8['height']/_0x377b29;
_0x54ec73['width']=Math['ceil'](_0x9de6bb);
_0x54ec73['height']=Math['ceil'](_0x31ac67);
_0x516726['drawImage'](_0x319db8,0x0,0x0,_0x9de6bb,_0x31ac67);
return 0x1===_0x377b29?_0x516726['getImageData'](_0x48ffa9,_0x7213c1,_0x16902d,_0x29c0c0):_0x516726['getImageDataHD'](_0x48ffa9,_0x7213c1,_0x16902d,_0x29c0c0);

},'module':function(_0x4013d1){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x4013d1]&&ig['modules'][_0x4013d1]['body'])throw'Module\x20\x27'+_0x4013d1+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x4013d1,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x4013d1]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x5b9410){
ig['_current']['body']=_0x5b9410;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0xec5d32){
ig['resources']['push'](_0xec5d32);

},'setNocache':function(_0x51eba0){
ig['nocache']=_0x51eba0?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x19786a,_0x1c3316){
ig['modules'][_0x19786a]={
'name':_0x19786a,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x5481a4=ig['prefix']+ig['lib']+_0x19786a['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x202e55=ig['$new']('script');
_0x202e55['type']='text/javascript';
_0x202e55['src']=_0x5481a4;
_0x202e55['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x202e55['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x19786a+'\x20at\x20'+_0x5481a4+'\x20required\x20from\x20'+_0x1c3316;

};
ig['$']('head')[0x0]['appendChild'](_0x202e55);

},'_execModules':function(){
for(var _0x1822ad=!0x1,_0x32f27c=0x0;
_0x32f27c<ig['_loadQueue']['length'];
_0x32f27c++){
for(var _0x3bde6a=ig['_loadQueue'][_0x32f27c],_0x458f01=!0x0,_0x27d018=0x0;
_0x27d018<_0x3bde6a['requires']['length'];
_0x27d018++){
var _0x57df27=_0x3bde6a['requires'][_0x27d018];
ig['modules'][_0x57df27]?ig['modules'][_0x57df27]['loaded']||(_0x458f01=!0x1):(_0x458f01=!0x1,ig['_loadScript'](_0x57df27,_0x3bde6a['name']));

}_0x458f01&&_0x3bde6a['body']&&(ig['_loadQueue']['splice'](_0x32f27c,0x1),_0x3bde6a['loaded']=!0x0,_0x3bde6a['body'](),_0x1822ad=!0x0,_0x32f27c--);

}if(_0x1822ad)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x1822ad=[];
for(_0x32f27c=0x0;
_0x32f27c<ig['_loadQueue']['length'];
_0x32f27c++){
_0x458f01=[];
_0x57df27=ig['_loadQueue'][_0x32f27c]['requires'];
for(_0x27d018=0x0;
_0x27d018<_0x57df27['length'];
_0x27d018++)_0x3bde6a=ig['modules'][_0x57df27[_0x27d018]],(!_0x3bde6a||!_0x3bde6a['loaded'])&&_0x458f01['push'](_0x57df27[_0x27d018]);
_0x1822ad['push'](ig['_loadQueue'][_0x32f27c]['name']+'\x20(requires:\x20'+_0x458f01['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x1822ad['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x39c5ca['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x39c5ca['innerWidth'],'height':_0x39c5ca['innerHeight']
};
ig['ua']['screen']={
'width':_0x39c5ca['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x39c5ca['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x39c5ca||_0x39c5ca['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x39c5ca['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x39c5ca,'requestAnimationFrame');
if(_0x39c5ca['requestAnimationFrame']){
var _0x51a66a=0x1,_0x4fb1f9={

};
_0x39c5ca['ig']['setAnimation']=function(_0x461b4c){
var _0x5f31a3=_0x51a66a++;
_0x4fb1f9[_0x5f31a3]=!0x0;
var _0x14905f=function(){
_0x4fb1f9[_0x5f31a3]&&(_0x39c5ca['requestAnimationFrame'](_0x14905f),_0x461b4c());

};
_0x39c5ca['requestAnimationFrame'](_0x14905f);
return _0x5f31a3;

};
_0x39c5ca['ig']['clearAnimation']=function(_0x4f5f7a){
delete _0x4fb1f9[_0x4f5f7a];

};

}else _0x39c5ca['ig']['setAnimation']=function(_0x508f52){
return _0x39c5ca['setInterval'](_0x508f52,0x3e8/0x3c);

},_0x39c5ca['ig']['clearAnimation']=function(_0x2f8ff8){
_0x39c5ca['clearInterval'](_0x2f8ff8);

};
var _0x4bd9b9=!0x1,_0x30ff3b=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x102a68=0x0;
_0x39c5ca['ig']['Class']=function(){

};
var _0x308459=function(_0x47d7d0){
var _0x32af07=this['prototype'],_0x441c97={

},_0x29570d;
for(_0x29570d in _0x47d7d0)'function'==typeof _0x47d7d0[_0x29570d]&&'function'==typeof _0x32af07[_0x29570d]&&_0x30ff3b['test'](_0x47d7d0[_0x29570d])?(_0x441c97[_0x29570d]=_0x32af07[_0x29570d],_0x32af07[_0x29570d]=function(_0x9d31b3,_0x444259){
return function(){
var _0x2035d7=this['parent'];
this['parent']=_0x441c97[_0x9d31b3];
var _0x291ac5=_0x444259['apply'](this,arguments);
this['parent']=_0x2035d7;
return _0x291ac5;

};

}(_0x29570d,_0x47d7d0[_0x29570d])):_0x32af07[_0x29570d]=_0x47d7d0[_0x29570d];

};
_0x39c5ca['ig']['Class']['extend']=function(_0xdca53){
function _0x11f6cb(){
if(!_0x4bd9b9){
if(this['staticInstantiate']){
var _0x28d2b0=this['staticInstantiate']['apply'](this,arguments);
if(_0x28d2b0)return _0x28d2b0;

}for(var _0x5eca15 in this)'object'==typeof this[_0x5eca15]&&(this[_0x5eca15]=ig['copy'](this[_0x5eca15]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x318c9b=this['prototype'];
_0x4bd9b9=!0x0;
var _0x224a69=new this();
_0x4bd9b9=!0x1;
for(var _0x17bfd7 in _0xdca53)_0x224a69[_0x17bfd7]='function'==typeof _0xdca53[_0x17bfd7]&&'function'==typeof _0x318c9b[_0x17bfd7]&&_0x30ff3b['test'](_0xdca53[_0x17bfd7])?function(_0x585f4e,_0x5923bf){
return function(){
var _0x37c8d8=this['parent'];
this['parent']=_0x318c9b[_0x585f4e];
var _0x1caa11=_0x5923bf['apply'](this,arguments);
this['parent']=_0x37c8d8;
return _0x1caa11;

};

}(_0x17bfd7,_0xdca53[_0x17bfd7]):_0xdca53[_0x17bfd7];
_0x11f6cb['prototype']=_0x224a69;
_0x11f6cb['prototype']['constructor']=_0x11f6cb;
_0x11f6cb['extend']=_0x39c5ca['ig']['Class']['extend'];
_0x11f6cb['inject']=_0x308459;
_0x11f6cb['classId']=_0x224a69['classId']=++_0x102a68;
return _0x11f6cb;

};
_0x39c5ca['ImpactMixin']&&ig['merge'](ig,_0x39c5ca['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x145244){
return ig['Image']['cache'][_0x145244]||null;

},'init':function(_0x27cb83){
this['path']=_0x27cb83;
this['load']();

},'load':function(_0x23ca3d){
this['loaded']?_0x23ca3d&&_0x23ca3d(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x23ca3d||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x490f1e){
var _0x259b11=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x37c44e=this['width']*_0x490f1e,_0x24aef1=this['height']*_0x490f1e,_0xec1c23=ig['$new']('canvas');
_0xec1c23['width']=_0x37c44e;
_0xec1c23['height']=_0x24aef1;
for(var _0x1f1ed0=_0xec1c23['getContext']('2d'),_0x405778=_0x1f1ed0['getImageData'](0x0,0x0,_0x37c44e,_0x24aef1),_0x25f1fa=0x0;
_0x25f1fa<_0x24aef1;
_0x25f1fa++)for(var _0x199be2=0x0;
_0x199be2<_0x37c44e;
_0x199be2++){
var _0x41927d=0x4*(Math['floor'](_0x25f1fa/_0x490f1e)*this['width']+Math['floor'](_0x199be2/_0x490f1e)),_0x481cd0=0x4*(_0x25f1fa*_0x37c44e+_0x199be2);
_0x405778['data'][_0x481cd0]=_0x259b11['data'][_0x41927d];
_0x405778['data'][_0x481cd0+0x1]=_0x259b11['data'][_0x41927d+0x1];
_0x405778['data'][_0x481cd0+0x2]=_0x259b11['data'][_0x41927d+0x2];
_0x405778['data'][_0x481cd0+0x3]=_0x259b11['data'][_0x41927d+0x3];

}_0x1f1ed0['putImageData'](_0x405778,0x0,0x0);
this['data']=_0xec1c23;

},'draw':function(_0x4b0d09,_0x5f05c9,_0x2e26b0,_0x8668c3,_0x2081f1,_0xf0b6aa){
if(this['loaded']){
var _0x3ec937=ig['system']['scale'];
_0x2081f1=(_0x2081f1?_0x2081f1:this['width'])*_0x3ec937;
_0xf0b6aa=(_0xf0b6aa?_0xf0b6aa:this['height'])*_0x3ec937;
ig['system']['context']['drawImage'](this['data'],_0x2e26b0?_0x2e26b0*_0x3ec937:0x0,_0x8668c3?_0x8668c3*_0x3ec937:0x0,_0x2081f1,_0xf0b6aa,ig['system']['getDrawPos'](_0x4b0d09),ig['system']['getDrawPos'](_0x5f05c9),_0x2081f1,_0xf0b6aa);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x4aa274,_0x2c3fda,_0x446936,_0x377e99,_0x20be8c,_0x4fb02c,_0x426f27){
_0x20be8c=_0x20be8c?_0x20be8c:_0x377e99;
if(this['loaded']&&!(_0x377e99>this['width']||_0x20be8c>this['height'])){
var _0x59058f=ig['system']['scale'],_0x27b6f1=Math['floor'](_0x377e99*_0x59058f),_0x2d6d49=Math['floor'](_0x20be8c*_0x59058f),_0x49b21c=_0x4fb02c?-0x1:0x1,_0x463b59=_0x426f27?-0x1:0x1;
if(_0x4fb02c||_0x426f27)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x49b21c,_0x463b59);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x446936*_0x377e99)%this['width']*_0x59058f,Math['floor'](_0x446936*_0x377e99/this['width'])*_0x20be8c*_0x59058f,_0x27b6f1,_0x2d6d49,ig['system']['getDrawPos'](_0x4aa274)*_0x49b21c-(_0x4fb02c?_0x27b6f1:0x0),ig['system']['getDrawPos'](_0x2c3fda)*_0x463b59-(_0x426f27?_0x2d6d49:0x0),_0x27b6f1,_0x2d6d49);
(_0x4fb02c||_0x426f27)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x567d72 in ig['Image']['cache'])ig['Image']['cache'][_0x567d72]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x28c3ce){
this['_loadMetrics'](this['data']);
this['parent'](_0x28c3ce);

},'widthForString':function(_0x3eee57){
if(-0x1!==_0x3eee57['indexOf']('\x0a')){
_0x3eee57=_0x3eee57['split']('\x0a');
for(var _0x435677=0x0,_0x2a8026=0x0;
_0x2a8026<_0x3eee57['length'];
_0x2a8026++)_0x435677=Math['max'](_0x435677,this['_widthForLine'](_0x3eee57[_0x2a8026]));
return _0x435677;

}return this['_widthForLine'](_0x3eee57);

},'_widthForLine':function(_0x2dfc1d){
for(var _0x5f49fe=0x0,_0xee811f=0x0;
_0xee811f<_0x2dfc1d['length'];
_0xee811f++)_0x5f49fe+=this['widthMap'][_0x2dfc1d['charCodeAt'](_0xee811f)-this['firstChar']]+this['letterSpacing'];
return _0x5f49fe;

},'heightForString':function(_0x1ddef3){
return _0x1ddef3['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x4a645c,_0x5769ea,_0x5e2e8e,_0x4c1e18){
'string'!=typeof _0x4a645c&&(_0x4a645c=_0x4a645c['toString']());
if(-0x1!==_0x4a645c['indexOf']('\x0a')){
_0x4a645c=_0x4a645c['split']('\x0a');
for(var _0x227816=this['height']+this['lineSpacing'],_0x30d506=0x0;
_0x30d506<_0x4a645c['length'];
_0x30d506++)this['draw'](_0x4a645c[_0x30d506],_0x5769ea,_0x5e2e8e+_0x30d506*_0x227816,_0x4c1e18);

}else{
if(_0x4c1e18==ig['Font']['ALIGN']['RIGHT']||_0x4c1e18==ig['Font']['ALIGN']['CENTER'])_0x30d506=this['_widthForLine'](_0x4a645c),_0x5769ea-=_0x4c1e18==ig['Font']['ALIGN']['CENTER']?_0x30d506/0x2:_0x30d506;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x30d506=0x0;
_0x30d506<_0x4a645c['length'];
_0x30d506++)_0x4c1e18=_0x4a645c['charCodeAt'](_0x30d506),_0x5769ea+=this['_drawChar'](_0x4c1e18-this['firstChar'],_0x5769ea,_0x5e2e8e);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x4a645c['length'];

}
},'_drawChar':function(_0x1a4deb,_0x20db61,_0x26b6c3){
if(!this['loaded']||0x0>_0x1a4deb||_0x1a4deb>=this['indices']['length'])return 0x0;
var _0x5c7625=ig['system']['scale'],_0x26584f=this['widthMap'][_0x1a4deb]*_0x5c7625,_0x44ea1d=(this['height']-0x2)*_0x5c7625;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x1a4deb]*_0x5c7625,0x0,_0x26584f,_0x44ea1d,ig['system']['getDrawPos'](_0x20db61),ig['system']['getDrawPos'](_0x26b6c3),_0x26584f,_0x44ea1d);
return this['widthMap'][_0x1a4deb]+this['letterSpacing'];

},'_loadMetrics':function(_0x1f5beb){
this['height']=_0x1f5beb['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x29c557=ig['getImagePixels'](_0x1f5beb,0x0,_0x1f5beb['height']-0x1,_0x1f5beb['width'],0x1),_0x431fb0=0x0,_0x35e3fa=0x0,_0x10d1b3=0x0;
_0x10d1b3<_0x1f5beb['width'];
_0x10d1b3++){
var _0x5daa9b=0x4*_0x10d1b3+0x3;
0x7f<_0x29c557['data'][_0x5daa9b]?_0x35e3fa++:0x80>_0x29c557['data'][_0x5daa9b]&&_0x35e3fa&&(this['widthMap']['push'](_0x35e3fa),this['indices']['push'](_0x10d1b3-_0x35e3fa),_0x431fb0++,_0x35e3fa=0x0);

}this['widthMap']['push'](_0x35e3fa);
this['indices']['push'](_0x10d1b3-_0x35e3fa);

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
for(var _0x45548d=new Audio(),_0x11ea07=0x0;
_0x11ea07<ig['Sound']['use']['length'];
_0x11ea07++){
var _0x4a5305=ig['Sound']['use'][_0x11ea07];
if(_0x45548d['canPlayType'](_0x4a5305['mime'])){
this['format']=_0x4a5305;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x58ef6e,_0x3c7d8b,_0x5c41b3){
var _0x494561=ig['prefix']+_0x58ef6e['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x58ef6e]){
if(_0x3c7d8b&&this['clips'][_0x58ef6e]['length']<ig['Sound']['channels'])for(_0x3c7d8b=this['clips'][_0x58ef6e]['length'];
_0x3c7d8b<ig['Sound']['channels'];
_0x3c7d8b++){
var _0x3c301d=new Audio(_0x494561);
_0x3c301d['load']();
this['clips'][_0x58ef6e]['push'](_0x3c301d);

}return this['clips'][_0x58ef6e][0x0];

}var _0x216e37=new Audio(_0x494561);
_0x5c41b3&&(_0x216e37['addEventListener']('canplaythrough',function _0x4f88f6(_0x41f010){
_0x216e37['removeEventListener']('canplaythrough',_0x4f88f6,!0x1);
_0x5c41b3(_0x58ef6e,!0x0,_0x41f010);

},!0x1),_0x216e37['addEventListener']('error',function(_0x57d4b9){
_0x5c41b3(_0x58ef6e,!0x1,_0x57d4b9);

},!0x1));
_0x216e37['preload']='auto';
_0x216e37['load']();
this['clips'][_0x58ef6e]=[_0x216e37];
if(_0x3c7d8b)for(_0x3c7d8b=0x1;
_0x3c7d8b<ig['Sound']['channels'];
_0x3c7d8b++)_0x3c301d=new Audio(_0x494561),_0x3c301d['load'](),this['clips'][_0x58ef6e]['push'](_0x3c301d);
return _0x216e37;

},'get':function(_0x51801e){
_0x51801e=this['clips'][_0x51801e];
for(var _0x4275ef=0x0,_0x39c30f;
_0x39c30f=_0x51801e[_0x4275ef++];
)if(_0x39c30f['paused']||_0x39c30f['ended'])return _0x39c30f['ended']&&(_0x39c30f['currentTime']=0x0),_0x39c30f;
_0x51801e[0x0]['pause']();
_0x51801e[0x0]['currentTime']=0x0;
return _0x51801e[0x0];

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

},'add':function(_0x1fdc64,_0x2fcb50){
if(ig['Sound']['enabled']){
var _0x349fa7=ig['soundManager']['load'](_0x1fdc64 instanceof ig['Sound']?_0x1fdc64['path']:_0x1fdc64,!0x1);
_0x349fa7['loop']=this['_loop'];
_0x349fa7['volume']=this['_volume'];
_0x349fa7['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x349fa7);
_0x2fcb50&&(this['namedTracks'][_0x2fcb50]=_0x349fa7);
this['currentTrack']||(this['currentTrack']=_0x349fa7);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x4c79f7){
if(_0x4c79f7&&this['namedTracks'][_0x4c79f7])_0x4c79f7=this['namedTracks'][_0x4c79f7],_0x4c79f7!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x4c79f7);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x158a7a){
this['_loop']=_0x158a7a;
for(var _0x296acf in this['tracks'])this['tracks'][_0x296acf]['loop']=_0x158a7a;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x32988c){
this['_volume']=_0x32988c['limit'](0x0,0x1);
for(var _0x19834a in this['tracks'])this['tracks'][_0x19834a]['volume']=this['_volume'];

},'fadeOut':function(_0x347b4b){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x347b4b),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x24f706=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x24f706?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x24f706;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x2c0b67,_0x503162){
this['path']=_0x2c0b67;
this['multiChannel']=!0x1!==_0x503162;
this['load']();

},'load':function(_0x4cc9d5){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x4cc9d5):ig['addResource'](this):_0x4cc9d5&&_0x4cc9d5(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x3074a1,_0x9686df){
this['gameClass']=_0x3074a1;
this['resources']=_0x9686df;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x4e7034=0x0;
_0x4e7034<this['resources']['length'];
_0x4e7034++)this['_unloaded']['push'](this['resources'][_0x4e7034]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x43a740=0x0;
_0x43a740<this['resources']['length'];
_0x43a740++)this['loadResource'](this['resources'][_0x43a740]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x1b337b){
_0x1b337b['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x5089ba,_0x1056fb){
if(_0x1056fb)this['_unloaded']['erase'](_0x5089ba);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x5089ba;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x361b40){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x361b40||0x0;

},'set':function(_0x1c85dc){
this['target']=_0x1c85dc||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x2c0353=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x2c0353;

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
var _0x294246=Date['now']();
ig['Timer']['time']+=Math['min']((_0x294246-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x294246;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x3d9e64,_0x299ca7,_0x46d9ae,_0x5e7a70,_0x340c42){
this['fps']=_0x299ca7;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x3d9e64);
this['resize'](_0x46d9ae,_0x5e7a70,_0x340c42);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x65ba04,_0x3dc8fa,_0xbaf873){
this['width']=_0x65ba04;
this['height']=_0x3dc8fa;
this['scale']=_0xbaf873||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x2d920d){
this['running']?this['newGameClass']=_0x2d920d:this['setGameNow'](_0x2d920d);

},'setGameNow':function(_0x19e738){
ig['game']=new _0x19e738();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x3f4749){
if('function'==typeof _0x3f4749['run'])this['delegate']=_0x3f4749,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this));
this['running']=!0x0;

},'clear':function(_0x3ff622){
this['context']['fillStyle']=_0x3ff622;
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
'AUTHENTIC':function(_0x587217){
return Math['round'](_0x587217)*this['scale'];

},'SMOOTH':function(_0x10259c){
return Math['round'](_0x10259c*this['scale']);

},'SUBPIXEL':function(_0x2b0d9d){
return _0x2b0d9d*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x4e7e2c,_0x10ebdd){
ig['setVendorAttribute'](_0x10ebdd,'imageSmoothingEnabled',!0x1);
_0x4e7e2c['style']['imageRendering']='-moz-crisp-edges';
_0x4e7e2c['style']['imageRendering']='-o-crisp-edges';
_0x4e7e2c['style']['imageRendering']='-webkit-optimize-contrast';
_0x4e7e2c['style']['imageRendering']='crisp-edges';
_0x4e7e2c['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x11344b,_0x533e73){
ig['setVendorAttribute'](_0x533e73,'imageSmoothingEnabled',!0x0);
_0x11344b['style']['imageRendering']='';
_0x11344b['style']['msInterpolationMode']='';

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
var _0x54ee47=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x54ee47,!0x1);
ig['system']['canvas']['addEventListener']('mousewheel',_0x54ee47,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x54ee47,!0x1);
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

},'mousewheel':function(_0x1100c6){
var _0x56cd1f=this['bindings'][0x0<(_0x1100c6['wheelDelta']?_0x1100c6['wheelDelta']:-0x1*_0x1100c6['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x56cd1f&&(this['actions'][_0x56cd1f]=!0x0,this['presses'][_0x56cd1f]=!0x0,this['delayedKeyup'][_0x56cd1f]=!0x0,_0x1100c6['stopPropagation'](),_0x1100c6['preventDefault']());

},'mousemove':function(_0xc68fee){
var _0x45e2ee=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x45e2ee=ig['system']['scale']*(_0x45e2ee/ ig['system']['realWidth']),_0x68267a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x68267a=ig['system']['canvas']['getBoundingClientRect']());
_0xc68fee=_0xc68fee['touches']?_0xc68fee['touches'][0x0]:_0xc68fee;
this['mouse']['x']=(_0xc68fee['clientX']-_0x68267a['left'])/_0x45e2ee;
this['mouse']['y']=(_0xc68fee['clientY']-_0x68267a['top'])/_0x45e2ee;

},'contextmenu':function(_0x5cb4ac){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x5cb4ac['stopPropagation'](),_0x5cb4ac['preventDefault']());

},'keydown':function(_0x3ab823){
var _0x59e87b=_0x3ab823['target']['tagName'];
if(!('INPUT'==_0x59e87b||'TEXTAREA'==_0x59e87b))if(_0x59e87b='keydown'==_0x3ab823['type']?_0x3ab823['keyCode']:0x2==_0x3ab823['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x3ab823['type']||'mousedown'==_0x3ab823['type'])&&this['mousemove'](_0x3ab823),_0x59e87b=this['bindings'][_0x59e87b])this['actions'][_0x59e87b]=!0x0,this['locks'][_0x59e87b]||(this['presses'][_0x59e87b]=!0x0,this['locks'][_0x59e87b]=!0x0),_0x3ab823['stopPropagation'](),_0x3ab823['preventDefault']();

},'keyup':function(_0x4d1e32){
var _0x576bad=_0x4d1e32['target']['tagName'];
if(!('INPUT'==_0x576bad||'TEXTAREA'==_0x576bad))if(_0x576bad=this['bindings']['keyup'==_0x4d1e32['type']?_0x4d1e32['keyCode']:0x2==_0x4d1e32['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x576bad]=!0x0,_0x4d1e32['stopPropagation'](),_0x4d1e32['preventDefault']();

},'devicemotion':function(_0xdb7fe4){
this['accel']=_0xdb7fe4['accelerationIncludingGravity'];

},'bind':function(_0x1d0a1e,_0x139898){
0x0>_0x1d0a1e?this['initMouse']():0x0<_0x1d0a1e&&this['initKeyboard']();
this['bindings'][_0x1d0a1e]=_0x139898;

},'bindTouch':function(_0x24fb79,_0x126724){
var _0x1b7c0e=ig['$'](_0x24fb79),_0x2b655f=this;
_0x1b7c0e['addEventListener']('touchstart',function(_0x733dce){
_0x2b655f['touchStart'](_0x733dce,_0x126724);

},!0x1);
_0x1b7c0e['addEventListener']('touchend',function(_0x5b3a63){
_0x2b655f['touchEnd'](_0x5b3a63,_0x126724);

},!0x1);
_0x1b7c0e['addEventListener']('MSPointerDown',function(_0x401475){
_0x2b655f['touchStart'](_0x401475,_0x126724);

},!0x1);
_0x1b7c0e['addEventListener']('MSPointerUp',function(_0x3d3370){
_0x2b655f['touchEnd'](_0x3d3370,_0x126724);

},!0x1);

},'unbind':function(_0x4c8451){
this['delayedKeyup'][this['bindings'][_0x4c8451]]=!0x0;
this['bindings'][_0x4c8451]=null;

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

},'state':function(_0x5a9a92){
return this['actions'][_0x5a9a92];

},'pressed':function(_0x1a3322){
return this['presses'][_0x1a3322];

},'released':function(_0x3c8866){
return!!this['delayedKeyup'][_0x3c8866];

},'clearPressed':function(){
for(var _0x23fd8e in this['delayedKeyup'])this['actions'][_0x23fd8e]=!0x1,this['locks'][_0x23fd8e]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x3f2c9c,_0x74d141){
this['actions'][_0x74d141]=!0x0;
this['presses'][_0x74d141]=!0x0;
_0x3f2c9c['stopPropagation']();
_0x3f2c9c['preventDefault']();
return!0x1;

},'touchEnd':function(_0x37d922,_0x2b3179){
this['delayedKeyup'][_0x2b3179]=!0x0;
_0x37d922['stopPropagation']();
_0x37d922['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x5efdac,_0xf3b2bc,_0x29d94b,_0x291a8e,_0x1360a1,_0x377d94,_0x227f93){
ig['system']=new ig['System'](_0x5efdac,_0x29d94b,_0x291a8e,_0x1360a1,_0x377d94||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['loader']=new(_0x227f93||ig['Loader'])(_0xf3b2bc,ig['resources']);
ig['loader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x2654fe,_0x10ebf0,_0x5e89b2){
this['width']=_0x10ebf0;
this['height']=_0x5e89b2;
this['image']=new ig['Image'](_0x2654fe);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x540cae,_0x227bfb,_0x48b991,_0x25286e){
this['sheet']=_0x540cae;
this['pivot']={
'x':_0x540cae['width']/0x2,'y':_0x540cae['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x227bfb;
this['sequence']=_0x48b991;
this['stop']=!!_0x25286e;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x37f62d){
this['timer']['set'](this['frameTime']*-_0x37f62d-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x30bc00=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x30bc00/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x30bc00%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x1c321b,_0x3df35e){
var _0x275327=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1c321b>ig['system']['width']||_0x3df35e>ig['system']['height']||(0x0>_0x1c321b+_0x275327||0x0>_0x3df35e+_0x275327)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x1c321b,_0x3df35e,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1c321b+this['pivot']['x']),ig['system']['getDrawPos'](_0x3df35e+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x11bf00,_0x234738,_0x38ac25){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x11bf00;
this['pos']['y']=this['last']['y']=_0x234738;
ig['merge'](this,_0x38ac25);

},'reset':function(_0x5ef5cd,_0x46d2f6,_0x2aa020){
var _0x5788ef=this['constructor']['prototype'];
this['pos']['x']=_0x5ef5cd;
this['pos']['y']=_0x46d2f6;
this['last']['x']=_0x5ef5cd;
this['last']['y']=_0x46d2f6;
this['vel']['x']=_0x5788ef['vel']['x'];
this['vel']['y']=_0x5788ef['vel']['y'];
this['accel']['x']=_0x5788ef['accel']['x'];
this['accel']['y']=_0x5788ef['accel']['y'];
this['health']=_0x5788ef['health'];
this['_killed']=_0x5788ef['_killed'];
this['standing']=_0x5788ef['standing'];
this['type']=_0x5788ef['type'];
this['checkAgainst']=_0x5788ef['checkAgainst'];
this['collides']=_0x5788ef['collides'];
ig['merge'](this,_0x2aa020);

},'addAnim':function(_0x5f3778,_0x5d27e9,_0x5cd36d,_0x393cf4){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x5f3778+'\x20to.';
_0x5d27e9=new ig['Animation'](this['animSheet'],_0x5d27e9,_0x5cd36d,_0x393cf4);
this['anims'][_0x5f3778]=_0x5d27e9;
this['currentAnim']||(this['currentAnim']=_0x5d27e9);
return _0x5d27e9;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x403951=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x403951);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x195772,_0x5358a3,_0x33ba25,_0x5485fb){
return _0x5358a3?(_0x195772+_0x5358a3*ig['system']['tick'])['limit'](-_0x5485fb,_0x5485fb):_0x33ba25?(_0x5358a3=_0x33ba25*ig['system']['tick'],0x0<_0x195772-_0x5358a3?_0x195772-_0x5358a3:0x0>_0x195772+_0x5358a3?_0x195772+_0x5358a3:0x0):_0x195772['limit'](-_0x5485fb,_0x5485fb);

},'handleMovementTrace':function(_0x553e19){
this['standing']=!0x1;
_0x553e19['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x553e19['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x553e19['collision']['slope']){
var _0x1304ed=_0x553e19['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1e25ad=this['vel']['x']*_0x1304ed['nx']+this['vel']['y']*_0x1304ed['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x1304ed['nx']*_0x1e25ad)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x1304ed['ny']*_0x1e25ad)*this['bounciness'];

}else _0x1e25ad=(this['vel']['x']*_0x1304ed['x']+this['vel']['y']*_0x1304ed['y'])/(_0x1304ed['x']*_0x1304ed['x']+_0x1304ed['y']*_0x1304ed['y']),this['vel']['x']=_0x1304ed['x']*_0x1e25ad,this['vel']['y']=_0x1304ed['y']*_0x1e25ad,_0x1304ed=Math['atan2'](_0x1304ed['x'],_0x1304ed['y']),_0x1304ed>this['slopeStanding']['min']&&_0x1304ed<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x553e19['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x4573e8){
this['health']-=_0x4573e8;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x2ffd02){
return!(this['pos']['x']>=_0x2ffd02['pos']['x']+_0x2ffd02['size']['x']||this['pos']['x']+this['size']['x']<=_0x2ffd02['pos']['x']||this['pos']['y']>=_0x2ffd02['pos']['y']+_0x2ffd02['size']['y']||this['pos']['y']+this['size']['y']<=_0x2ffd02['pos']['y']);

},'distanceTo':function(_0x2ce1ee){
var _0x1e6235=this['pos']['x']+this['size']['x']/0x2-(_0x2ce1ee['pos']['x']+_0x2ce1ee['size']['x']/0x2);
_0x2ce1ee=this['pos']['y']+this['size']['y']/0x2-(_0x2ce1ee['pos']['y']+_0x2ce1ee['size']['y']/0x2);
return Math['sqrt'](_0x1e6235*_0x1e6235+_0x2ce1ee*_0x2ce1ee);

},'angleTo':function(_0x9f71f4){
return Math['atan2'](_0x9f71f4['pos']['y']+_0x9f71f4['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x9f71f4['pos']['x']+_0x9f71f4['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x284219,_0x5441f9){
_0x284219['checkAgainst']&_0x5441f9['type']&&_0x284219['check'](_0x5441f9);
_0x5441f9['checkAgainst']&_0x284219['type']&&_0x5441f9['check'](_0x284219);
_0x284219['collides']&&_0x5441f9['collides']&&_0x284219['collides']+_0x5441f9['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x284219,_0x5441f9);

};
ig['Entity']['solveCollision']=function(_0x2e2d97,_0x474ee4){
var _0x22c9dc=null;
if(_0x2e2d97['collides']==ig['Entity']['COLLIDES']['LITE']||_0x474ee4['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x22c9dc=_0x2e2d97;
else if(_0x474ee4['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2e2d97['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x22c9dc=_0x474ee4;
_0x2e2d97['last']['x']+_0x2e2d97['size']['x']>_0x474ee4['last']['x']&&_0x2e2d97['last']['x']<_0x474ee4['last']['x']+_0x474ee4['size']['x']?(_0x2e2d97['last']['y']<_0x474ee4['last']['y']?ig['Entity']['seperateOnYAxis'](_0x2e2d97,_0x474ee4,_0x22c9dc):ig['Entity']['seperateOnYAxis'](_0x474ee4,_0x2e2d97,_0x22c9dc),_0x2e2d97['collideWith'](_0x474ee4,'y'),_0x474ee4['collideWith'](_0x2e2d97,'y')):_0x2e2d97['last']['y']+_0x2e2d97['size']['y']>_0x474ee4['last']['y']&&_0x2e2d97['last']['y']<_0x474ee4['last']['y']+_0x474ee4['size']['y']&&(_0x2e2d97['last']['x']<_0x474ee4['last']['x']?ig['Entity']['seperateOnXAxis'](_0x2e2d97,_0x474ee4,_0x22c9dc):ig['Entity']['seperateOnXAxis'](_0x474ee4,_0x2e2d97,_0x22c9dc),_0x2e2d97['collideWith'](_0x474ee4,'x'),_0x474ee4['collideWith'](_0x2e2d97,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x37a229,_0x3c6cd9,_0x1b49cd){
var _0x323372=_0x37a229['pos']['x']+_0x37a229['size']['x']-_0x3c6cd9['pos']['x'];
_0x1b49cd?(_0x1b49cd['vel']['x']=-_0x1b49cd['vel']['x']*_0x1b49cd['bounciness']+(_0x37a229===_0x1b49cd?_0x3c6cd9:_0x37a229)['vel']['x'],_0x3c6cd9=ig['game']['collisionMap']['trace'](_0x1b49cd['pos']['x'],_0x1b49cd['pos']['y'],_0x1b49cd==_0x37a229?-_0x323372:_0x323372,0x0,_0x1b49cd['size']['x'],_0x1b49cd['size']['y']),_0x1b49cd['pos']['x']=_0x3c6cd9['pos']['x']):(_0x1b49cd=(_0x37a229['vel']['x']-_0x3c6cd9['vel']['x'])/0x2,_0x37a229['vel']['x']=-_0x1b49cd,_0x3c6cd9['vel']['x']=_0x1b49cd,_0x1b49cd=ig['game']['collisionMap']['trace'](_0x37a229['pos']['x'],_0x37a229['pos']['y'],-_0x323372/0x2,0x0,_0x37a229['size']['x'],_0x37a229['size']['y']),_0x37a229['pos']['x']=Math['floor'](_0x1b49cd['pos']['x']),_0x37a229=ig['game']['collisionMap']['trace'](_0x3c6cd9['pos']['x'],_0x3c6cd9['pos']['y'],_0x323372/0x2,0x0,_0x3c6cd9['size']['x'],_0x3c6cd9['size']['y']),_0x3c6cd9['pos']['x']=Math['ceil'](_0x37a229['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x512091,_0x58d2b9,_0x568a24){
var _0x53eeb6=_0x512091['pos']['y']+_0x512091['size']['y']-_0x58d2b9['pos']['y'];
if(_0x568a24){
_0x58d2b9=_0x512091===_0x568a24?_0x58d2b9:_0x512091;
_0x568a24['vel']['y']=-_0x568a24['vel']['y']*_0x568a24['bounciness']+_0x58d2b9['vel']['y'];
var _0x29499c=0x0;
_0x568a24==_0x512091&&Math['abs'](_0x568a24['vel']['y']-_0x58d2b9['vel']['y'])<_0x568a24['minBounceVelocity']&&(_0x568a24['standing']=!0x0,_0x29499c=_0x58d2b9['vel']['x']*ig['system']['tick']);
_0x512091=ig['game']['collisionMap']['trace'](_0x568a24['pos']['x'],_0x568a24['pos']['y'],_0x29499c,_0x568a24==_0x512091?-_0x53eeb6:_0x53eeb6,_0x568a24['size']['x'],_0x568a24['size']['y']);
_0x568a24['pos']['y']=_0x512091['pos']['y'];
_0x568a24['pos']['x']=_0x512091['pos']['x'];

}else ig['game']['gravity']&&(_0x58d2b9['standing']||0x0<_0x512091['vel']['y'])?(_0x568a24=ig['game']['collisionMap']['trace'](_0x512091['pos']['x'],_0x512091['pos']['y'],0x0,-(_0x512091['pos']['y']+_0x512091['size']['y']-_0x58d2b9['pos']['y']),_0x512091['size']['x'],_0x512091['size']['y']),_0x512091['pos']['y']=_0x568a24['pos']['y'],0x0<_0x512091['bounciness']&&_0x512091['vel']['y']>_0x512091['minBounceVelocity']?_0x512091['vel']['y']*=-_0x512091['bounciness']:(_0x512091['standing']=!0x0,_0x512091['vel']['y']=0x0)):(_0x568a24=(_0x512091['vel']['y']-_0x58d2b9['vel']['y'])/0x2,_0x512091['vel']['y']=-_0x568a24,_0x58d2b9['vel']['y']=_0x568a24,_0x29499c=_0x58d2b9['vel']['x']*ig['system']['tick'],_0x568a24=ig['game']['collisionMap']['trace'](_0x512091['pos']['x'],_0x512091['pos']['y'],_0x29499c,-_0x53eeb6/0x2,_0x512091['size']['x'],_0x512091['size']['y']),_0x512091['pos']['y']=_0x568a24['pos']['y'],_0x512091=ig['game']['collisionMap']['trace'](_0x58d2b9['pos']['x'],_0x58d2b9['pos']['y'],0x0,_0x53eeb6/0x2,_0x58d2b9['size']['x'],_0x58d2b9['size']['y']),_0x58d2b9['pos']['y']=_0x512091['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x94c4d3,_0x3e6dba){
this['tilesize']=_0x94c4d3;
this['data']=_0x3e6dba;
this['height']=_0x3e6dba['length'];
this['width']=_0x3e6dba[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x619a9,_0x24a616){
var _0x170fc3=Math['floor'](_0x619a9/this['tilesize']),_0x199bec=Math['floor'](_0x24a616/this['tilesize']);
return 0x0<=_0x170fc3&&_0x170fc3<this['width']&&0x0<=_0x199bec&&_0x199bec<this['height']?this['data'][_0x199bec][_0x170fc3]:0x0;

},'setTile':function(_0xd89df,_0x3c642b,_0x43a1ca){
_0xd89df=Math['floor'](_0xd89df/this['tilesize']);
_0x3c642b=Math['floor'](_0x3c642b/this['tilesize']);
0x0<=_0xd89df&&_0xd89df<this['width']&&0x0<=_0x3c642b&&_0x3c642b<this['height']&&(this['data'][_0x3c642b][_0xd89df]=_0x43a1ca);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0xbc3175,_0x35ce0d,_0xa82767){
this['parent'](_0xbc3175,_0x35ce0d);
this['tiledef']=_0xa82767||ig['CollisionMap']['defaultTileDef'];
for(var _0x5f4ed in this['tiledef'])_0x5f4ed|0x0>this['lastSlope']&&(this['lastSlope']=_0x5f4ed|0x0);

},'trace':function(_0x48cc50,_0x508a09,_0x5b899d,_0x4840d4,_0x2d87d7,_0x2f85c6){
var _0x29d3ea={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x48cc50,'y':_0x508a09
},'tile':{
'x':0x0,'y':0x0
}
},_0x3fb5d7=Math['ceil'](Math['max'](Math['abs'](_0x5b899d),Math['abs'](_0x4840d4))/this['tilesize']);
if(0x1<_0x3fb5d7)for(var _0x44411b=_0x5b899d/_0x3fb5d7,_0xc518b6=_0x4840d4/_0x3fb5d7,_0x182458=0x0;
_0x182458<_0x3fb5d7&&(_0x44411b||_0xc518b6)&&!(this['_traceStep'](_0x29d3ea,_0x48cc50,_0x508a09,_0x44411b,_0xc518b6,_0x2d87d7,_0x2f85c6,_0x5b899d,_0x4840d4,_0x182458),_0x48cc50=_0x29d3ea['pos']['x'],_0x508a09=_0x29d3ea['pos']['y'],_0x29d3ea['collision']['x']&&(_0x5b899d=_0x44411b=0x0),_0x29d3ea['collision']['y']&&(_0x4840d4=_0xc518b6=0x0),_0x29d3ea['collision']['slope']);
_0x182458++);
else this['_traceStep'](_0x29d3ea,_0x48cc50,_0x508a09,_0x5b899d,_0x4840d4,_0x2d87d7,_0x2f85c6,_0x5b899d,_0x4840d4,0x0);
return _0x29d3ea;

},'_traceStep':function(_0x349dab,_0x5ba212,_0x5253ab,_0x199c45,_0x2647da,_0x39b9cd,_0x50a631,_0xfc3faf,_0x1a117c,_0x10716e){
_0x349dab['pos']['x']+=_0x199c45;
_0x349dab['pos']['y']+=_0x2647da;
var _0x48663b=0x0;
if(_0x199c45){
var _0x471c65=0x0<_0x199c45?_0x39b9cd:0x0,_0x1b39b3=0x0>_0x199c45?this['tilesize']:0x0,_0x48663b=Math['max'](Math['floor'](_0x5253ab/this['tilesize']),0x0),_0xd8dacb=Math['min'](Math['ceil']((_0x5253ab+_0x50a631)/this['tilesize']),this['height']);
_0x199c45=Math['floor']((_0x349dab['pos']['x']+_0x471c65)/this['tilesize']);
var _0x144ace=Math['floor']((_0x5ba212+_0x471c65)/this['tilesize']);
if(0x0<_0x10716e||_0x199c45==_0x144ace||0x0>_0x144ace||_0x144ace>=this['width'])_0x144ace=-0x1;
if(0x0<=_0x199c45&&_0x199c45<this['width'])for(var _0x5add48=_0x48663b;
_0x5add48<_0xd8dacb&&!(-0x1!=_0x144ace&&(_0x48663b=this['data'][_0x5add48][_0x144ace],0x1<_0x48663b&&_0x48663b<=this['lastSlope']&&this['_checkTileDef'](_0x349dab,_0x48663b,_0x5ba212,_0x5253ab,_0xfc3faf,_0x1a117c,_0x39b9cd,_0x50a631,_0x144ace,_0x5add48)));
_0x5add48++)if(_0x48663b=this['data'][_0x5add48][_0x199c45],0x1==_0x48663b||_0x48663b>this['lastSlope']||0x1<_0x48663b&&this['_checkTileDef'](_0x349dab,_0x48663b,_0x5ba212,_0x5253ab,_0xfc3faf,_0x1a117c,_0x39b9cd,_0x50a631,_0x199c45,_0x5add48)){
if(0x1<_0x48663b&&_0x48663b<=this['lastSlope']&&_0x349dab['collision']['slope'])break;
_0x349dab['collision']['x']=!0x0;
_0x349dab['tile']['x']=_0x48663b;
_0x5ba212=_0x349dab['pos']['x']=_0x199c45*this['tilesize']-_0x471c65+_0x1b39b3;
_0xfc3faf=0x0;
break;

}
}if(_0x2647da){
_0x471c65=0x0<_0x2647da?_0x50a631:0x0;
_0x2647da=0x0>_0x2647da?this['tilesize']:0x0;
_0x48663b=Math['max'](Math['floor'](_0x349dab['pos']['x']/this['tilesize']),0x0);
_0x1b39b3=Math['min'](Math['ceil']((_0x349dab['pos']['x']+_0x39b9cd)/this['tilesize']),this['width']);
_0x5add48=Math['floor']((_0x349dab['pos']['y']+_0x471c65)/this['tilesize']);
_0xd8dacb=Math['floor']((_0x5253ab+_0x471c65)/this['tilesize']);
if(0x0<_0x10716e||_0x5add48==_0xd8dacb||0x0>_0xd8dacb||_0xd8dacb>=this['height'])_0xd8dacb=-0x1;
if(0x0<=_0x5add48&&_0x5add48<this['height'])for(_0x199c45=_0x48663b;
_0x199c45<_0x1b39b3&&!(-0x1!=_0xd8dacb&&(_0x48663b=this['data'][_0xd8dacb][_0x199c45],0x1<_0x48663b&&_0x48663b<=this['lastSlope']&&this['_checkTileDef'](_0x349dab,_0x48663b,_0x5ba212,_0x5253ab,_0xfc3faf,_0x1a117c,_0x39b9cd,_0x50a631,_0x199c45,_0xd8dacb)));
_0x199c45++)if(_0x48663b=this['data'][_0x5add48][_0x199c45],0x1==_0x48663b||_0x48663b>this['lastSlope']||0x1<_0x48663b&&this['_checkTileDef'](_0x349dab,_0x48663b,_0x5ba212,_0x5253ab,_0xfc3faf,_0x1a117c,_0x39b9cd,_0x50a631,_0x199c45,_0x5add48)){
if(0x1<_0x48663b&&_0x48663b<=this['lastSlope']&&_0x349dab['collision']['slope'])break;
_0x349dab['collision']['y']=!0x0;
_0x349dab['tile']['y']=_0x48663b;
_0x349dab['pos']['y']=_0x5add48*this['tilesize']-_0x471c65+_0x2647da;
break;

}
}
},'_checkTileDef':function(_0x158077,_0x5ea188,_0x5a75a5,_0x266729,_0x261059,_0x106d13,_0xd7ebcd,_0x58a242,_0x546982,_0x192940){
var _0x24c0fd=this['tiledef'][_0x5ea188];
if(!_0x24c0fd)return!0x1;
_0x5ea188=(_0x24c0fd[0x2]-_0x24c0fd[0x0])*this['tilesize'];
var _0x17a07a=(_0x24c0fd[0x3]-_0x24c0fd[0x1])*this['tilesize'],_0x45bac6=_0x24c0fd[0x4];
_0xd7ebcd=_0x5a75a5+_0x261059+(0x0>_0x17a07a?_0xd7ebcd:0x0)-(_0x546982+_0x24c0fd[0x0])*this['tilesize'];
_0x58a242=_0x266729+_0x106d13+(0x0<_0x5ea188?_0x58a242:0x0)-(_0x192940+_0x24c0fd[0x1])*this['tilesize'];
if(0x0<_0x5ea188*_0x58a242-_0x17a07a*_0xd7ebcd){
if(0x0>_0x261059*-_0x17a07a+_0x106d13*_0x5ea188)return _0x45bac6;
_0x546982=Math['sqrt'](_0x5ea188*_0x5ea188+_0x17a07a*_0x17a07a);
_0x192940=_0x17a07a/_0x546982;
_0x546982=-_0x5ea188/_0x546982;
var _0x1ea6b5=_0xd7ebcd*_0x192940+_0x58a242*_0x546982,_0x24c0fd=_0x192940*_0x1ea6b5,_0x1ea6b5=_0x546982*_0x1ea6b5;
if(_0x24c0fd*_0x24c0fd+_0x1ea6b5*_0x1ea6b5>=_0x261059*_0x261059+_0x106d13*_0x106d13)return _0x45bac6||0.5>_0x5ea188*(_0x58a242-_0x106d13)-_0x17a07a*(_0xd7ebcd-_0x261059);
_0x158077['pos']['x']=_0x5a75a5+_0x261059-_0x24c0fd;
_0x158077['pos']['y']=_0x266729+_0x106d13-_0x1ea6b5;
_0x158077['collision']['slope']={
'x':_0x5ea188,'y':_0x17a07a,'nx':_0x192940,'ny':_0x546982
};
return!0x0;

}return!0x1;

}
});
var _0x3f60d7=0x1/0x3,_0x4bdbd7=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x4bdbd7,!0x0],6:[0x0,_0x4bdbd7,0x1,_0x3f60d7,!0x0],7:[0x0,_0x3f60d7,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x4bdbd7,0x1,0x1,0x0,!0x0],43:[_0x3f60d7,0x1,_0x4bdbd7,0x0,!0x0],54:[0x0,0x1,_0x3f60d7,0x0,!0x0],27:[0x0,0x0,0x1,_0x3f60d7,!0x0],28:[0x0,_0x3f60d7,0x1,_0x4bdbd7,!0x0],29:[0x0,_0x4bdbd7,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x3f60d7,0x1,!0x0],44:[_0x3f60d7,0x0,_0x4bdbd7,0x1,!0x0],55:[_0x4bdbd7,0x0,0x1,0x1,!0x0],16:[0x1,_0x3f60d7,0x0,0x0,!0x0],17:[0x1,_0x4bdbd7,0x0,_0x3f60d7,!0x0],18:[0x1,0x1,0x0,_0x4bdbd7,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x3f60d7,0x1,0x0,0x0,!0x0],41:[_0x4bdbd7,0x1,_0x3f60d7,0x0,!0x0],52:[0x1,0x1,_0x4bdbd7,0x0,!0x0],38:[0x1,_0x4bdbd7,0x0,0x1,!0x0],39:[0x1,_0x3f60d7,0x0,_0x4bdbd7,!0x0],40:[0x1,0x0,0x0,_0x3f60d7,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x4bdbd7,0x1,!0x0],42:[_0x4bdbd7,0x0,_0x3f60d7,0x1,!0x0],53:[_0x3f60d7,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x1d71d1,_0x7b7bf6,_0x2a90b4,_0x10efe9){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1d71d1+_0x2a90b4,'y':_0x7b7bf6+_0x10efe9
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

},'init':function(_0x4e165c,_0x5756ab,_0x474eb8){
this['parent'](_0x4e165c,_0x5756ab);
this['setTileset'](_0x474eb8);

},'setTileset':function(_0x1019e9){
this['tilesetName']=_0x1019e9 instanceof ig['Image']?_0x1019e9['path']:_0x1019e9;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x2de899,_0x44c153){
this['scroll']['x']=_0x2de899/this['distance'];
this['scroll']['y']=_0x44c153/this['distance'];

},'preRenderMapToChunks':function(){
var _0x28b8bb=this['width']*this['tilesize']*ig['system']['scale'],_0x23eb4a=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x28b8bb,_0x23eb4a),this['chunkSize']);
var _0x5970e0=Math['ceil'](_0x28b8bb/this['chunkSize']),_0x34fba4=Math['ceil'](_0x23eb4a/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x56373b=0x0;
_0x56373b<_0x34fba4;
_0x56373b++){
this['preRenderedChunks'][_0x56373b]=[];
for(var _0x55816a=0x0;
_0x55816a<_0x5970e0;
_0x55816a++)this['preRenderedChunks'][_0x56373b][_0x55816a]=this['preRenderChunk'](_0x55816a,_0x56373b,_0x55816a==_0x5970e0-0x1?_0x28b8bb-_0x55816a*this['chunkSize']:this['chunkSize'],_0x56373b==_0x34fba4-0x1?_0x23eb4a-_0x56373b*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x2a5ffa,_0x39c0c6,_0x369008,_0x205462){
var _0x2998a1=_0x369008/this['tilesize']/ ig['system']['scale']+0x1,_0x1e6b29=_0x205462/this['tilesize']/ ig['system']['scale']+0x1,_0x2f1e88=_0x2a5ffa*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x24f0d1=_0x39c0c6*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x2a5ffa=Math['floor'](_0x2a5ffa*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x39c0c6=Math['floor'](_0x39c0c6*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x2561a1=ig['$new']('canvas');
_0x2561a1['width']=_0x369008;
_0x2561a1['height']=_0x205462;
_0x2561a1['retinaResolutionEnabled']=!0x1;
_0x205462=_0x2561a1['getContext']('2d');
ig['System']['scaleMode'](_0x2561a1,_0x205462);
_0x369008=ig['system']['context'];
ig['system']['context']=_0x205462;
for(_0x205462=0x0;
_0x205462<_0x2998a1;
_0x205462++)for(var _0x26be87=0x0;
_0x26be87<_0x1e6b29;
_0x26be87++)if(_0x205462+_0x2a5ffa<this['width']&&_0x26be87+_0x39c0c6<this['height']){
var _0x55be94=this['data'][_0x26be87+_0x39c0c6][_0x205462+_0x2a5ffa];
_0x55be94&&this['tiles']['drawTile'](_0x205462*this['tilesize']-_0x2f1e88,_0x26be87*this['tilesize']-_0x24f0d1,_0x55be94-0x1,this['tilesize']);

}ig['system']['context']=_0x369008;
return _0x2561a1;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0xe0756=ig['system']['getDrawPos'](this['scroll']['x']),_0x337430=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x18cfef=this['width']*this['tilesize']*ig['system']['scale'],_0xe0756=(_0xe0756%_0x18cfef+_0x18cfef)%_0x18cfef,_0x18cfef=this['height']*this['tilesize']*ig['system']['scale'],_0x337430=(_0x337430%_0x18cfef+_0x18cfef)%_0x18cfef;
var _0x18cfef=Math['max'](Math['floor'](_0xe0756/this['chunkSize']),0x0),_0x4932a4=Math['max'](Math['floor'](_0x337430/this['chunkSize']),0x0),_0x10b806=Math['ceil']((_0xe0756+ig['system']['realWidth'])/this['chunkSize']),_0x428e11=Math['ceil']((_0x337430+ig['system']['realHeight'])/this['chunkSize']),_0x281885=this['preRenderedChunks'][0x0]['length'],_0x15ae99=this['preRenderedChunks']['length'];
this['repeat']||(_0x10b806=Math['min'](_0x10b806,_0x281885),_0x428e11=Math['min'](_0x428e11,_0x15ae99));
for(var _0x25345a=0x0;
_0x4932a4<_0x428e11;
_0x4932a4++){
for(var _0x195c74=0x0,_0x1ff285=_0x18cfef;
_0x1ff285<_0x10b806;
_0x1ff285++){
var _0x4169ae=this['preRenderedChunks'][_0x4932a4%_0x15ae99][_0x1ff285%_0x281885],_0x364bae=-_0xe0756+_0x1ff285*this['chunkSize']-_0x195c74,_0xf00fa3=-_0x337430+_0x4932a4*this['chunkSize']-_0x25345a;
ig['system']['context']['drawImage'](_0x4169ae,_0x364bae,_0xf00fa3);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x364bae,_0xf00fa3,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x4169ae['width']<this['chunkSize']&&_0x364bae+_0x4169ae['width']<ig['system']['realWidth']&&(_0x195c74+=this['chunkSize']-_0x4169ae['width'],_0x10b806++);

}this['repeat']&&_0x4169ae['height']<this['chunkSize']&&_0xf00fa3+_0x4169ae['height']<ig['system']['realHeight']&&(_0x25345a+=this['chunkSize']-_0x4169ae['height'],_0x428e11++);

}
},'drawTiled':function(){
for(var _0x596251=0x0,_0x2ed8db=null,_0x3bc0a2=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x30d9e5=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x19c4c7=this['scroll']['x']%this['tilesize'],_0x59be26=this['scroll']['y']%this['tilesize'],_0x3ef8f2=-_0x19c4c7-this['tilesize'],_0x19c4c7=ig['system']['width']+this['tilesize']-_0x19c4c7,_0x22b136=ig['system']['height']+this['tilesize']-_0x59be26,_0x12d78e=-0x1,_0x59be26=-_0x59be26-this['tilesize'];
_0x59be26<_0x22b136;
_0x12d78e++,_0x59be26+=this['tilesize']){
var _0x1b75e1=_0x12d78e+_0x30d9e5;
if(_0x1b75e1>=this['height']||0x0>_0x1b75e1){
if(!this['repeat'])continue;
_0x1b75e1=(_0x1b75e1%this['height']+this['height'])%this['height'];

}for(var _0x19324c=-0x1,_0x30751f=_0x3ef8f2;
_0x30751f<_0x19c4c7;
_0x19324c++,_0x30751f+=this['tilesize']){
_0x596251=_0x19324c+_0x3bc0a2;
if(_0x596251>=this['width']||0x0>_0x596251){
if(!this['repeat'])continue;
_0x596251=(_0x596251%this['width']+this['width'])%this['width'];

}if(_0x596251=this['data'][_0x1b75e1][_0x596251])(_0x2ed8db=this['anims'][_0x596251-0x1])?_0x2ed8db['draw'](_0x30751f,_0x59be26):this['tiles']['drawTile'](_0x30751f,_0x59be26,_0x596251-0x1,this['tilesize']);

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

},'loadLevel':function(_0x11c61f){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x3dfff9=0x0;
_0x3dfff9<_0x11c61f['entities']['length'];
_0x3dfff9++){
var _0x935d5d=_0x11c61f['entities'][_0x3dfff9];
this['spawnEntity'](_0x935d5d['type'],_0x935d5d['x'],_0x935d5d['y'],_0x935d5d['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x3dfff9=0x0;
_0x3dfff9<_0x11c61f['layer']['length'];
_0x3dfff9++)if(_0x935d5d=_0x11c61f['layer'][_0x3dfff9],'collision'==_0x935d5d['name'])this['collisionMap']=new ig['CollisionMap'](_0x935d5d['tilesize'],_0x935d5d['data']);
else{
var _0x2062db=new ig['BackgroundMap'](_0x935d5d['tilesize'],_0x935d5d['data'],_0x935d5d['tilesetName']);
_0x2062db['anims']=this['backgroundAnims'][_0x935d5d['tilesetName']]||{

};
_0x2062db['repeat']=_0x935d5d['repeat'];
_0x2062db['distance']=_0x935d5d['distance'];
_0x2062db['foreground']=!!_0x935d5d['foreground'];
_0x2062db['preRender']=!!_0x935d5d['preRender'];
_0x2062db['name']=_0x935d5d['name'];
this['backgroundMaps']['push'](_0x2062db);

}for(_0x3dfff9=0x0;
_0x3dfff9<this['entities']['length'];
_0x3dfff9++)this['entities'][_0x3dfff9]['ready']();

},'loadLevelDeferred':function(_0x11229e){
this['_levelToLoad']=_0x11229e;

},'getMapByName':function(_0x5add3e){
if('collision'==_0x5add3e)return this['collisionMap'];
for(var _0x16c278=0x0;
_0x16c278<this['backgroundMaps']['length'];
_0x16c278++)if(this['backgroundMaps'][_0x16c278]['name']==_0x5add3e)return this['backgroundMaps'][_0x16c278];
return null;

},'getEntityByName':function(_0x23ae9c){
return this['namedEntities'][_0x23ae9c];

},'getEntitiesByType':function(_0xe02690){
_0xe02690='string'===typeof _0xe02690?ig['global'][_0xe02690]:_0xe02690;
for(var _0x501ecd=[],_0x229710=0x0;
_0x229710<this['entities']['length'];
_0x229710++){
var _0x5d6549=this['entities'][_0x229710];
_0x5d6549 instanceof _0xe02690&&!_0x5d6549['_killed']&&_0x501ecd['push'](_0x5d6549);

}return _0x501ecd;

},'spawnEntity':function(_0x1abb02,_0x76b6b7,_0x1abb3b,_0x322400){
var _0x45f026='string'===typeof _0x1abb02?ig['global'][_0x1abb02]:_0x1abb02;
if(!_0x45f026)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x1abb02;
_0x1abb02=new _0x45f026(_0x76b6b7,_0x1abb3b,_0x322400||{

});
this['entities']['push'](_0x1abb02);
_0x1abb02['name']&&(this['namedEntities'][_0x1abb02['name']]=_0x1abb02);
return _0x1abb02;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x3536fb){
_0x3536fb['name']&&delete this['namedEntities'][_0x3536fb['name']];
_0x3536fb['_killed']=!0x0;
_0x3536fb['type']=ig['Entity']['TYPE']['NONE'];
_0x3536fb['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x3536fb['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x3536fb);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x2fa495=0x0;
_0x2fa495<this['_deferredKill']['length'];
_0x2fa495++)this['_deferredKill'][_0x2fa495]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x2fa495]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x46bc24 in this['backgroundAnims']){
var _0x2fa495=this['backgroundAnims'][_0x46bc24],_0x2dc857;
for(_0x2dc857 in _0x2fa495)_0x2fa495[_0x2dc857]['update']();

}
},'updateEntities':function(){
for(var _0x29673a=0x0;
_0x29673a<this['entities']['length'];
_0x29673a++){
var _0x37907=this['entities'][_0x29673a];
_0x37907['_killed']||_0x37907['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0xd39da2;
for(_0xd39da2=0x0;
_0xd39da2<this['backgroundMaps']['length'];
_0xd39da2++){
var _0x59e488=this['backgroundMaps'][_0xd39da2];
if(_0x59e488['foreground'])break;
_0x59e488['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x59e488['draw']();

}this['drawEntities']();
for(_0xd39da2;
_0xd39da2<this['backgroundMaps']['length'];
_0xd39da2++)_0x59e488=this['backgroundMaps'][_0xd39da2],_0x59e488['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x59e488['draw']();

},'drawEntities':function(){
for(var _0x5a8546=0x0;
_0x5a8546<this['entities']['length'];
_0x5a8546++)this['entities'][_0x5a8546]['draw']();

},'checkEntities':function(){
for(var _0xfc1960={

},_0x122e40=0x0;
_0x122e40<this['entities']['length'];
_0x122e40++){
var _0x1f70c7=this['entities'][_0x122e40];
if(!(_0x1f70c7['type']==ig['Entity']['TYPE']['NONE']&&_0x1f70c7['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1f70c7['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x4eff81={

},_0x530537=Math['floor'](_0x1f70c7['pos']['y']/this['cellSize']),_0x140d91=Math['floor']((_0x1f70c7['pos']['x']+_0x1f70c7['size']['x'])/this['cellSize'])+0x1,_0x5a56d6=Math['floor']((_0x1f70c7['pos']['y']+_0x1f70c7['size']['y'])/this['cellSize'])+0x1,_0x4ef89a=Math['floor'](_0x1f70c7['pos']['x']/this['cellSize']);
_0x4ef89a<_0x140d91;
_0x4ef89a++)for(var _0x4d8619=_0x530537;
_0x4d8619<_0x5a56d6;
_0x4d8619++)if(_0xfc1960[_0x4ef89a])if(_0xfc1960[_0x4ef89a][_0x4d8619]){
for(var _0x3d0c62=_0xfc1960[_0x4ef89a][_0x4d8619],_0x8a74b2=0x0;
_0x8a74b2<_0x3d0c62['length'];
_0x8a74b2++)_0x1f70c7['touches'](_0x3d0c62[_0x8a74b2])&&!_0x4eff81[_0x3d0c62[_0x8a74b2]['id']]&&(_0x4eff81[_0x3d0c62[_0x8a74b2]['id']]=!0x0,ig['Entity']['checkPair'](_0x1f70c7,_0x3d0c62[_0x8a74b2]));
_0x3d0c62['push'](_0x1f70c7);

}else _0xfc1960[_0x4ef89a][_0x4d8619]=[_0x1f70c7];
else _0xfc1960[_0x4ef89a]={

},_0xfc1960[_0x4ef89a][_0x4d8619]=[_0x1f70c7];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x106453,_0x484a6d){
return _0x106453['zIndex']-_0x484a6d['zIndex'];

},'POS_X':function(_0x101e40,_0x3aca5c){
return _0x101e40['pos']['x']+_0x101e40['size']['x']-(_0x3aca5c['pos']['x']+_0x3aca5c['size']['x']);

},'POS_Y':function(_0x16820b,_0xbdff93){
return _0x16820b['pos']['y']+_0x16820b['size']['y']-(_0xbdff93['pos']['y']+_0xbdff93['size']['y']);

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
'CRISP':function(_0x4efe38,_0x171004){
_0x171004['imageSmoothingEnabled']=_0x171004['msImageSmoothingEnabled']=_0x171004['mozImageSmoothingEnabled']=_0x171004['oImageSmoothingEnabled']=!0x1;
_0x4efe38['style']['imageRendering']='-moz-crisp-edges';
_0x4efe38['style']['imageRendering']='-o-crisp-edges';
_0x4efe38['style']['imageRendering']='-webkit-optimize-contrast';
_0x4efe38['style']['imageRendering']='crisp-edges';
_0x4efe38['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x4bea95,_0x14357c){
_0x14357c['imageSmoothingEnabled']=_0x14357c['msImageSmoothingEnabled']=_0x14357c['mozImageSmoothingEnabled']=_0x14357c['oImageSmoothingEnabled']=!0x0;
_0x4bea95['style']['imageRendering']='';
_0x4bea95['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x427095=!0x1;
try{
_0x427095=window['self']!==window['top'],!0x1===_0x427095&&(_0x427095=0x0<window['frames']['length']);

}catch(_0x1a14c1){
_0x427095=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x328c8e){
var _0x4d2e5b=_0x328c8e['target']['tagName'];
if(!('INPUT'==_0x4d2e5b||'TEXTAREA'==_0x4d2e5b))if(_0x4d2e5b='keydown'==_0x328c8e['type']?_0x328c8e['keyCode']:0x2==_0x328c8e['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x427095&&0x0>_0x4d2e5b&&window['focus'](),('touchstart'==_0x328c8e['type']||'mousedown'==_0x328c8e['type'])&&this['mousemove'](_0x328c8e),_0x4d2e5b=this['bindings'][_0x4d2e5b])this['actions'][_0x4d2e5b]=!0x0,this['locks'][_0x4d2e5b]||(this['presses'][_0x4d2e5b]=!0x0,this['locks'][_0x4d2e5b]=!0x0),_0x328c8e['stopPropagation'](),_0x328c8e['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x3bccd9){
var _0x9a678e=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x245521={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x245521=ig['system']['canvas']['getBoundingClientRect']());
_0x3bccd9=_0x3bccd9['touches']?_0x3bccd9['touches'][0x0]:_0x3bccd9;
this['mouse']['x']=(_0x3bccd9['clientX']-_0x245521['left'])/_0x9a678e;
this['mouse']['y']=(_0x3bccd9['clientY']-_0x245521['top'])/_0x9a678e;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5431c0){

}
},'keyup':function(_0x4d433f){
var _0x447840=_0x4d433f['target']['tagName'];
if(!('INPUT'==_0x447840||'TEXTAREA'==_0x447840))if(_0x447840=this['bindings']['keyup'==_0x4d433f['type']?_0x4d433f['keyCode']:0x2==_0x4d433f['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x447840]=!0x0;
_0x4d433f['stopPropagation']();
_0x4d433f['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x28ad09){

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
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
var _0xbb81bf=[{
'ext':'woff','format':'woff'
},{
'ext':'ttf','format':'truetype'
}];
this['fonts']=[];
for(var _0x5c6e9f in fonts){
var _0x625915={

};
_0x625915['name']=fonts[_0x5c6e9f];
_0x625915['source']='media/fonts/'+fonts[_0x5c6e9f];
this['fonts']['push'](_0x625915);

}if(0x0<this['fonts']['length']){
_0x5c6e9f=document['createElement']('style');
_0x5c6e9f['type']='text/css';
for(var _0x625915='',_0x59191b=0x0;
_0x59191b<this['fonts']['length'];
_0x59191b++){
for(var _0x5f3952=this['fonts'][_0x59191b],_0x625915=_0x625915+('@font-face\x20{
font-family:\x20\x27'+_0x5f3952['name']+'\x27;
src:'),_0x3d9e47=0x0;
_0x3d9e47<_0xbb81bf['length'];
_0x3d9e47++){
var _0x43eade=_0xbb81bf[_0x3d9e47],_0x43eade='url(\x27'+_0x5f3952['source']+'.'+_0x43eade['ext']+'\x27)\x20format(\x27'+_0x43eade['format']+'\x27)';
_0x3d9e47<_0xbb81bf['length']-0x1&&(_0x43eade+=',');
_0x625915+=_0x43eade;

}_0x625915+='
}';

}_0x5c6e9f['appendChild'](document['createTextNode'](_0x625915));
document['head']['appendChild'](_0x5c6e9f);

}
},'isValid':function(){
for(var _0x154097=0x0;
_0x154097<this['fonts']['length'];
_0x154097++)if(!this['_isValidName'](this['fonts'][_0x154097]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x4b2d26){
return-0x1==_0x4b2d26['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x5c90b0,_0x46b3ad){
this['onload']=_0x5c90b0;
this['onerror']=_0x46b3ad;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x2ffc0b=[],_0x3ff4cc=0x0;
_0x3ff4cc<this['fontInfo']['fonts']['length'];
_0x3ff4cc++){
var _0x124f27=new FontFaceObserver(this['fontInfo']['fonts'][_0x3ff4cc]['name']);
_0x2ffc0b['push'](_0x124f27['load']());

}Promise['all'](_0x2ffc0b)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x2e3c4c,_0x2f8a79,_0x2f24c2,_0xf996d2){
if(this['JQUERYAVAILABLE'])_0x2e3c4c['on'](_0x2f8a79,_0x2f24c2);
else _0x2e3c4c['addEventListener'](_0x2f8a79,_0x2f24c2,_0xf996d2);

},'create':function(_0x28d25e){
return this['JQUERYAVAILABLE']?$('<'+_0x28d25e+'>'):ig['$new'](_0x28d25e);

},'getElementByClass':function(_0x1e1cfe){
return this['JQUERYAVAILABLE']?$('.'+_0x1e1cfe):document['getElementsByClassName'](_0x1e1cfe);

},'getElementById':function(_0x132d3f){
return this['JQUERYAVAILABLE']?0x0<$(_0x132d3f)['length']?$(_0x132d3f):null:ig['$'](_0x132d3f);

},'appendChild':function(_0x1840d8,_0x4f9aaa){
this['JQUERYAVAILABLE']?_0x1840d8['append'](_0x4f9aaa):_0x1840d8['appendChild'](_0x4f9aaa);

},'appendToBody':function(_0x62622){
this['JQUERYAVAILABLE']?$('body')['append'](_0x62622):document['body']['appendChild'](_0x62622);

},'resize':function(_0x4e1853,_0x5ce651,_0x338642){
if(this['JQUERYAVAILABLE'])_0x4e1853['width'](_0x5ce651['toFixed'](0x2)),_0x4e1853['height'](_0x338642['toFixed'](0x2));
else{
var _0x1700fa=_0x4e1853['style']['visibility'];
_0x5ce651='width:'+_0x5ce651['toFixed'](0x2)+'px;
\x20height:'+_0x338642['toFixed'](0x2)+'px;
';
this['attr'](_0x4e1853,'style',_0x5ce651);
_0x4e1853['style']['visibility']=_0x1700fa;

}
},'resizeOffsetLeft':function(_0x10625a,_0x51d259,_0x475c6f,_0x4cc41c){
if(this['JQUERYAVAILABLE'])_0x10625a['width'](_0x51d259['toFixed'](0x2)),_0x10625a['height'](_0x475c6f['toFixed'](0x2)),_0x10625a['css']('left',_0x4cc41c);
else{
var _0x28e452=_0x10625a['style']['visibility'];
_0x51d259='width:'+_0x51d259['toFixed'](0x2)+'px;
\x20height:'+_0x475c6f['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4cc41c['toFixed'](0x2)+'px;
';
this['attr'](_0x10625a,'style',_0x51d259);
_0x10625a['style']['visibility']=_0x28e452;

}
},'resizeOffset':function(_0x5cdfec,_0x2288f8,_0xbae26d,_0x454034,_0x3eefed){
if(this['JQUERYAVAILABLE'])_0x5cdfec['width'](_0x2288f8['toFixed'](0x2)),_0x5cdfec['height'](_0xbae26d['toFixed'](0x2)),_0x5cdfec['css']('left',_0x454034),_0x5cdfec['css']('top',_0x3eefed);
else{
var _0x2fe41f=_0x5cdfec['style']['visibility'];
_0x2288f8='width:'+_0x2288f8['toFixed'](0x2)+'px;
\x20height:'+_0xbae26d['toFixed'](0x2)+'px;
\x20left:\x20'+_0x454034['toFixed'](0x2)+'px;
\x20top:\x20'+_0x3eefed['toFixed'](0x2)+'px;
';
this['attr'](_0x5cdfec,'style',_0x2288f8);
_0x5cdfec['style']['visibility']=_0x2fe41f;

}
},'css':function(_0x181bfc,_0x1caadf){
if(this['JQUERYAVAILABLE'])_0x181bfc['css'](_0x1caadf);
else{
var _0x3c3146='',_0x2cdba1;
for(_0x2cdba1 in _0x1caadf)_0x3c3146+=_0x2cdba1+':'+_0x1caadf[_0x2cdba1]+';
';
this['attr'](_0x181bfc,'style',_0x3c3146);

}
},'getOffsets':function(_0x5ba1a6){
return this['JQUERYAVAILABLE']?(_0x5ba1a6=_0x5ba1a6['offset'](),{
'left':_0x5ba1a6['left'],'top':_0x5ba1a6['top']
}):{
'left':_0x5ba1a6['offsetLeft'],'top':_0x5ba1a6['offsetTop']
};

},'attr':function(_0x4fd339,_0x207774,_0x1dbe42){
if('undefined'===typeof _0x1dbe42)return this['JQUERYAVAILABLE']?_0x4fd339['attr'](_0x207774):_0x4fd339['getAttribute'](_0x207774);
this['JQUERYAVAILABLE']?_0x4fd339['attr'](_0x207774,_0x1dbe42):_0x4fd339['setAttribute'](_0x207774,_0x1dbe42);

},'show':function(_0x12fad5){
_0x12fad5&&'undefined'!==typeof _0x12fad5&&(this['JQUERYAVAILABLE']?(_0x12fad5['show'](),_0x12fad5['css']('visibility','visible')):_0x12fad5&&(_0x12fad5['style']?_0x12fad5['style']['visibility']='visible':_0x12fad5[0x0]&&(_0x12fad5[0x0]['style']['visibility']='visible')));

},'hide':function(_0x543139){
_0x543139&&'undefined'!==typeof _0x543139&&(this['JQUERYAVAILABLE']?(_0x543139['hide'](),_0x543139['css']('visibility','hidden')):_0x543139&&(_0x543139['style']?_0x543139['style']['visibility']='hidden':_0x543139[0x0]&&(_0x543139[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x22ba35){
for(var _0x3dd79a=window['location']['search']['substring'](0x1)['split']('&'),_0x1e7cf5=0x0;
_0x1e7cf5<_0x3dd79a['length'];
_0x1e7cf5++){
var _0x2a5995=_0x3dd79a[_0x1e7cf5]['match'](/([^=]+?)=(.+)/);
if(_0x2a5995&&decodeURIComponent(_0x2a5995[0x1])==_0x22ba35)return decodeURIComponent(_0x2a5995[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x1836fc=this['getQueryVariable']('device');
if(_0x1836fc)switch(_0x1836fc){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x273e4f=this['getQueryVariable']('force-rotate');
if(_0x273e4f)switch(_0x273e4f){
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
Vector2=function(_0x31adb8,_0x316cf2){
this['x']=_0x31adb8||0x0;
this['y']=_0x316cf2||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x1df0af){
typeof _0x1df0af===this['valType']&&(this['y']=_0x1df0af);
return this['y'];

},'col':function(_0x17a956){
typeof _0x17a956===this['valType']&&(this['x']=_0x17a956);
return this['x'];

},'add':function(_0x168cef){
_0x168cef instanceof Vector2?(this['x']+=_0x168cef['x'],this['y']+=_0x168cef['y']):(this['x']+=_0x168cef,this['y']+=_0x168cef);
return this;

},'sub':function(_0x205d0e){
_0x205d0e instanceof Vector2?(this['x']-=_0x205d0e['x'],this['y']-=_0x205d0e['y']):(this['x']-=_0x205d0e,this['y']-=_0x205d0e);
return this;

},'mul':function(_0x15c659){
_0x15c659 instanceof Vector2?(this['x']*=_0x15c659['x'],this['y']*=_0x15c659['y']):(this['x']*=_0x15c659,this['y']*=_0x15c659);
return this;

},'div':function(_0x3ae92a){
_0x3ae92a instanceof Vector2?(0x0!=_0x3ae92a['x']&&(this['x']/=_0x3ae92a['x']),0x0!=_0x3ae92a['y']&&(this['y']/=_0x3ae92a['y'])):0x0!=_0x3ae92a&&(this['x']/=_0x3ae92a,this['y']/=_0x3ae92a);
return this;

},'equals':function(_0x5bed72){
return this['x']==_0x5bed72['x']&&this['y']==_0x5bed72['y'];

},'dot':function(_0x109438){
return this['x']*_0x109438['x']+this['y']*_0x109438['y'];

},'cross':function(_0x484cf9){
return this['x']*_0x484cf9['y']-this['y']*_0x484cf9['x'];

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

},'angleTo':function(_0x23b211){
return Math['acos'](this['dot'](_0x23b211)/(this['length']()*_0x23b211['length']()));

},'toArray':function(_0x1545ef){
return[this['x'],this['y']]['slice'](0x0,_0x1545ef||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x4409a7,_0x3d2307){
this['x']=_0x4409a7;
this['y']=_0x3d2307;
return this;

},'unit':function(){
var _0x317232=this['length']();
if(0x0<_0x317232)return new Vector2(this['x']/_0x317232,this['y']/_0x317232);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0xff010f=this['x'];
this['x']=-this['y'];
this['y']=_0xff010f;
return this;

},'turnLeft':function(){
var _0x3f5353=this['x'];
this['x']=this['y'];
this['y']=-_0x3f5353;
return this;

},'rotate':function(_0x4f5f9d){
var _0x536c4c=this['clone']();
this['x']=_0x536c4c['x']*Math['cos'](_0x4f5f9d)-_0x536c4c['y']*Math['sin'](_0x4f5f9d);
this['y']=_0x536c4c['x']*Math['sin'](_0x4f5f9d)+_0x536c4c['y']*Math['cos'](_0x4f5f9d);
return this;

}
};
Vector2['negative']=function(_0x367600){
return new Vector2(-_0x367600['x'],-_0x367600['y']);

};
Vector2['add']=function(_0x45a7c0,_0x3d54fd){
return _0x3d54fd instanceof Vector2?new Vector2(_0x45a7c0['x']+_0x3d54fd['x'],_0x45a7c0['y']+_0x3d54fd['y']):new Vector2(_0x45a7c0['x']+v,_0x45a7c0['y']+v);

};
Vector2['subtract']=function(_0x57b7f2,_0x50ef0c){
return _0x50ef0c instanceof Vector2?new Vector2(_0x57b7f2['x']-_0x50ef0c['x'],_0x57b7f2['y']-_0x50ef0c['y']):new Vector2(_0x57b7f2['x']-v,_0x57b7f2['y']-v);

};
Vector2['multiply']=function(_0x441164,_0x307370){
return _0x307370 instanceof Vector2?new Vector2(_0x441164['x']*_0x307370['x'],_0x441164['y']*_0x307370['y']):new Vector2(_0x441164['x']*v,_0x441164['y']*v);

};
Vector2['divide']=function(_0x8def99,_0x4b7905){
return _0x4b7905 instanceof Vector2?new Vector2(_0x8def99['x']/_0x4b7905['x'],_0x8def99['y']/_0x4b7905['y']):new Vector2(_0x8def99['x']/v,_0x8def99['y']/v);

};
Vector2['equals']=function(_0x250732,_0x2da179){
return _0x250732['x']==_0x2da179['x']&&_0x250732['y']==_0x2da179['y'];

};
Vector2['dot']=function(_0x5bc866,_0x159301){
return _0x5bc866['x']*_0x159301['x']+_0x5bc866['y']*_0x159301['y'];

};
Vector2['cross']=function(_0x561211,_0xec84eb){
return _0x561211['x']*_0xec84eb['y']-_0x561211['y']*_0xec84eb['x'];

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
},'init':function(_0x339921){
this['domHandler']=_0x339921;
if('undefined'===typeof _0x339921)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x3521d3=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x3521d3['x'],this['mobile']['actualSize']['y']/_0x3521d3['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x3e4219=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x3e4219=_0x3e4219['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x3521d3['x']*_0x3e4219;
this['mobile']['actualSize']['y']=_0x3521d3['y']*_0x3e4219;
this['scaleRatioMultiplier']['x']=_0x3e4219;
this['scaleRatioMultiplier']['y']=_0x3e4219;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x3521d3=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x3521d3['x'],this['desktop']['actualSize']['y']/_0x3521d3['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x3e4219=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x3e4219=_0x3e4219['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x3521d3['x']*_0x3e4219,this['desktop']['actualSize']['y']=_0x3521d3['y']*_0x3e4219,this['scaleRatioMultiplier']['x']=_0x3e4219,this['scaleRatioMultiplier']['y']=_0x3e4219);

},'resizeLayers':function(){
for(var _0xf63fdf=0x0;
_0xf63fdf<this['coreDivsToResize']['length'];
_0xf63fdf++){
var _0x45d50c=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0xf63fdf]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x270504=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x52ae8b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x270504&&(_0x270504=0x0);
0x0>_0x52ae8b&&(_0x52ae8b=0x0);
ig['domHandler']['resizeOffset'](_0x45d50c,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x270504,_0x52ae8b);
var _0x1207fa=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x45d50c,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x1207fa=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x270504=Math['min'](_0x1207fa['x'],_0x1207fa['y']),_0x1207fa=this['mobile']['actualResolution']['y']*_0x270504,_0x17c2f6=this['mobile']['actualResolution']['x']*_0x270504,_0x270504=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x1207fa/0x2),_0x52ae8b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x17c2f6/0x2);
0x0>_0x270504&&(_0x270504=0x0);
0x0>_0x52ae8b&&(_0x52ae8b=0x0);
ig['domHandler']['resizeOffset'](_0x45d50c,Math['floor'](_0x1207fa),Math['floor'](_0x17c2f6),_0x270504,_0x52ae8b);

}
}else ig['domHandler']['resize'](_0x45d50c,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x45d50c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x270504=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x52ae8b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x270504&&(_0x270504=0x0),0x0>_0x52ae8b&&(_0x52ae8b=0x0),ig['domHandler']['resizeOffset'](_0x45d50c,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x270504,_0x52ae8b));

}for(var _0x531379 in this['adsToResize'])_0xf63fdf=ig['domHandler']['getElementById']('#'+_0x531379),_0x45d50c=ig['domHandler']['getElementById']('#'+_0x531379+'-Box'),_0x1207fa=(window['innerWidth']-this['adsToResize'][_0x531379]['box-width'])/0x2+'px',_0x270504=(window['innerHeight']-this['adsToResize'][_0x531379]['box-height'])/0x2+'px',_0xf63fdf&&ig['domHandler']['css'](_0xf63fdf,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x45d50c&&ig['domHandler']['css'](_0x45d50c,{
'left':_0x1207fa,'top':_0x270504
});
_0xf63fdf=ig['domHandler']['getElementById']('#canvas');
_0x45d50c=ig['domHandler']['getOffsets'](_0xf63fdf);
_0xf63fdf=_0x45d50c['left'];
_0x45d50c=_0x45d50c['top'];
_0x1207fa=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x531379 in this['dynamicClickableEntityDivs']){
_0x270504=ig['domHandler']['getElementById']('#'+_0x531379);
if(ig['ua']['mobile']){
var _0x17c2f6=this['dynamicClickableEntityDivs'][_0x531379]['entity_pos_x'],_0x3e9cff=this['dynamicClickableEntityDivs'][_0x531379]['entity_pos_y'],_0x1bd0b0=this['dynamicClickableEntityDivs'][_0x531379]['width'],_0x52ae8b=this['dynamicClickableEntityDivs'][_0x531379]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x17c2f6=Math['floor'](_0xf63fdf+_0x17c2f6*this['scaleRatioMultiplier']['x'])+'px',_0x3e9cff=Math['floor'](_0x45d50c+_0x3e9cff*this['scaleRatioMultiplier']['y'])+'px',_0x1bd0b0=Math['floor'](_0x1bd0b0*this['scaleRatioMultiplier']['x'])+'px',_0x52ae8b=Math['floor'](_0x52ae8b*this['scaleRatioMultiplier']['y'])+'px'):(_0x17c2f6=Math['floor'](_0x17c2f6*this['sizeRatio']['x'])+'px',_0x3e9cff=Math['floor'](_0x3e9cff*this['sizeRatio']['y'])+'px',_0x1bd0b0=Math['floor'](_0x1bd0b0*this['sizeRatio']['x'])+'px',_0x52ae8b=Math['floor'](_0x52ae8b*this['sizeRatio']['y'])+'px');

}else _0x17c2f6=this['dynamicClickableEntityDivs'][_0x531379]['entity_pos_x'],_0x3e9cff=this['dynamicClickableEntityDivs'][_0x531379]['entity_pos_y'],_0x1bd0b0=this['dynamicClickableEntityDivs'][_0x531379]['width'],_0x52ae8b=this['dynamicClickableEntityDivs'][_0x531379]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x17c2f6=Math['floor'](_0x17c2f6*this['sizeRatio']['x'])+'px',_0x3e9cff=Math['floor'](_0x3e9cff*this['sizeRatio']['y'])+'px',_0x1bd0b0=Math['floor'](_0x1bd0b0*this['sizeRatio']['x'])+'px',_0x52ae8b=Math['floor'](_0x52ae8b*this['sizeRatio']['y'])+'px'):(_0x17c2f6=Math['floor'](_0xf63fdf+_0x17c2f6*this['scaleRatioMultiplier']['x'])+'px',_0x3e9cff=Math['floor'](_0x45d50c+_0x3e9cff*this['scaleRatioMultiplier']['y'])+'px',_0x1bd0b0=Math['floor'](_0x1bd0b0*this['scaleRatioMultiplier']['x'])+'px',_0x52ae8b=Math['floor'](_0x52ae8b*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x270504,{
'float':'left','position':'absolute','left':_0x17c2f6,'top':_0x3e9cff,'width':_0x1bd0b0,'height':_0x52ae8b,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x531379]['font-size']&&ig['domHandler']['css'](_0x270504,{
'font-size':this['dynamicClickableEntityDivs'][_0x531379]['font-size']*_0x1207fa+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x525f21=!0x1,_0x525f21=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x18cd42=this['domHandler']['getElementById']('#orientate'),_0x58784e=this['domHandler']['getElementById']('#game');
_0x525f21?(this['domHandler']['show'](_0x18cd42),this['domHandler']['hide'](_0x58784e),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x58784e),this['domHandler']['hide'](_0x18cd42),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x1f9cbc in this['adsToResize']){
var _0x5d2019=ig['domHandler']['getElementById']('#'+_0x1f9cbc),_0x490f7d=ig['domHandler']['getElementById']('#'+_0x1f9cbc+'-Box'),_0x363482=(window['innerWidth']-this['adsToResize'][_0x1f9cbc]['box-width'])/0x2+'px',_0x1f216f=(window['innerHeight']-this['adsToResize'][_0x1f9cbc]['box-height'])/0x2+'px';
_0x5d2019&&ig['domHandler']['css'](_0x5d2019,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x490f7d&&ig['domHandler']['css'](_0x490f7d,{
'left':_0x363482,'top':_0x1f216f
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x11465a){
_0x11465a['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x25ed89){
_0x25ed89['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x186ab5){
_0x186ab5['preventDefault']();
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
document['ontouchmove']=function(_0x281eb1){
window['scrollTo'](0x0,0x1);
_0x281eb1['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0xaa5dc6=window['chrome']||navigator['userAgent']['match']('CriOS'),_0xd61acb='ontouchstart'in document['documentElement'];
if(_0xaa5dc6&&_0xd61acb){
var _0xf7a1d5=_0xaa5dc6=!0x1,_0x489803=0x0,_0x3ae72c=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0xaa5dc6=!0x0);

}catch(_0x4a8e29){

}try{
if(_0xaa5dc6)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x2070e2){

}_0xaa5dc6=document['head']||document['body'];
_0xd61acb=document['createElement']('style');
_0xd61acb['type']='text/css';
_0xd61acb['styleSheet']?_0xd61acb['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0xd61acb['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0xaa5dc6['appendChild'](_0xd61acb);
try{
addEventListener('test',null,{
get 'passive'(){
_0xf7a1d5=!0x0;

}
});

}catch(_0x1fb193){

}document['addEventListener']('touchstart',function(_0x244ccf){
0x1===_0x244ccf['touches']['length']&&(_0x489803=_0x244ccf['touches'][0x0]['clientY'],_0x3ae72c=0x0===window['pageYOffset']);

},!!_0xf7a1d5&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x3ba0ea){
var _0x417070;
if(_0x417070=_0x3ae72c){
_0x3ae72c=!0x1;
_0x417070=_0x3ba0ea['touches'][0x0]['clientY'];
var _0x20bed6=_0x417070-_0x489803;
_0x417070=(_0x489803=_0x417070,0x0<_0x20bed6);

}if(_0x417070)return _0x3ba0ea['preventDefault']();

},!!_0xf7a1d5&&{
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
},'run':function(_0x8ed2ab,_0x24317b){
if(this['apiAvailable'][_0x8ed2ab])this['apiAvailable'][_0x8ed2ab](_0x24317b);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x5f39db){
this['debug']&&console['log']('play\x20sound\x20',_0x5f39db);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x7969b7){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x7969b7?this['stayMuteFlag']=!0x0:_0x7969b7&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x2dea82){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x2dea82?this['stayMuteFlag']=!0x1:_0x2dea82&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x33383e,_0x5cc013){
this['parent'](_0x33383e,_0x5cc013);
for(var _0x517a07 in _0x33383e)this['soundList'][_0x517a07]=_0x517a07,ig['music']['add'](_0x33383e[_0x517a07]['path']+'.*',_0x517a07);
_0x5cc013&&_0x5cc013['loop']&&(ig['music']['loop']=_0x5cc013['loop']);

},'play':function(_0x549e33){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x549e33?ig['music']['play'](_0x549e33):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x5b9c38){
console['log']('impactmusic:',_0x5b9c38);
ig['music']['volume']=0x0>_0x5b9c38?0x0:isNaN(_0x5b9c38)?0x1:0x1<_0x5b9c38?0x1:_0x5b9c38;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x246553){
this['parent'](_0x246553);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x39c346){
this['parent'](_0x39c346);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x5248e1,_0x4eedef){
this['parent'](_0x5248e1,_0x4eedef);
for(var _0x29a46c in _0x5248e1){
var _0x4e7fd2=new ig['Sound'](_0x5248e1[_0x29a46c]['path']+'.*');
this['soundList'][_0x29a46c]=_0x4e7fd2;

}
},'play':function(_0x256007){
this['stayMuteFlag']||('object'===typeof _0x256007?(console['log'](_0x256007+'\x20exists'),_0x256007['play']()):'string'===typeof _0x256007&&this['soundList'][_0x256007]['play']());

},'stop':function(_0x182230){
this['parent'](_0x182230);
_0x182230['stop']();

},'volume':function(_0x109647){
ig['soundManager']['volume']=0x0>_0x109647?0x0:isNaN(_0x109647)?0x1:0x1<_0x109647?0x1:_0x109647;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x47f862){
this['parent'](_0x47f862);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x55430c){
this['parent'](_0x55430c);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x7e68bc,_0x5ed787){
this['parent'](_0x7e68bc,_0x5ed787);
for(var _0x282207 in _0x7e68bc){
var _0x2597d9=_0x7e68bc[_0x282207]['path'],_0x2597d9=new Howl({
'src':[_0x2597d9+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2597d9+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x282207]=_0x2597d9;

}
},'play':function(_0x33d155){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x33d155?_0x33d155['play']():'string'===typeof _0x33d155&&this['soundList'][_0x33d155]['play']());

},'stop':function(_0x5e92a7){
this['parent'](_0x5e92a7);
'object'===typeof _0x5e92a7?_0x5e92a7['stop']():'string'===typeof _0x5e92a7&&this['soundList'][_0x5e92a7]['stop']();

},'volume':function(_0x5a8929){
for(var _0x179179 in this['soundList']){
if(0x0>_0x5a8929){
this['soundList'][_0x179179]['volume'](0x0);
break;

}isNaN(_0x5a8929)?this['soundList'][_0x179179]['volume'](0x1):0x1<_0x5a8929?this['soundList'][_0x179179]['volume'](0x1):this['soundList'][_0x179179]['volume'](_0x5a8929);

}
},'getVolume':function(){
for(var _0x1197fb in this['soundList'])return this['soundList'][_0x1197fb]['volume']();

},'mute':function(_0x172072){
this['parent'](_0x172072);
Howler['mute'](!0x0);

},'unmute':function(_0x561507){
this['parent'](_0x561507);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2579a0,_0x73136e){
this['parent'](_0x2579a0,_0x73136e);
for(var _0x1aaff7 in _0x2579a0){
var _0xb862bb=_0x2579a0[_0x1aaff7]['path'],_0xb862bb=new Howl({
'src':[_0xb862bb+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xb862bb+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x1aaff7]=_0xb862bb;

}
},'play':function(_0x280dc1){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x280dc1)this['bgmPlaying']=!0x0,_0x280dc1['play']();
else if('string'===typeof _0x280dc1)this['bgmPlaying']=!0x0,this['soundList'][_0x280dc1]['play']();
else for(var _0x394c30 in this['soundList']){
this['soundList'][_0x394c30]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x59cf8b){
this['parent'](_0x59cf8b);
if(this['bgmPlaying']){
for(var _0x3a5043 in this['soundList'])this['soundList'][_0x3a5043]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x367244){
console['log']('howler',_0x367244);
for(var _0x206a41 in this['soundList']){
if(0x0>_0x367244){
this['soundList'][_0x206a41]['volume'](0x0);
break;

}isNaN(_0x367244)?this['soundList'][_0x206a41]['volume'](0x1):0x1<_0x367244?this['soundList'][_0x206a41]['volume'](0x1):this['soundList'][_0x206a41]['volume'](_0x367244);

}
},'getVolume':function(){
for(var _0xfde7a0 in this['soundList'])return this['soundList'][_0xfde7a0]['volume']();

},'mute':function(_0x1e93ff){
this['parent'](_0x1e93ff);
Howler['mute'](!0x0);

},'unmute':function(_0xebe727){
this['parent'](_0xebe727);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x591166,_0x248ecb){
this['parent'](_0x591166,_0x248ecb);
for(var _0x1881d0 in _0x591166){
this['soundList'][_0x1881d0]=_0x1881d0;
var _0x515fb9=_0x591166[_0x1881d0]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x515fb9+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x515fb9+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x591166[_0x1881d0]['startMp3'],'end':_0x591166[_0x1881d0]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x41849d){
console['log']('jukebox:',_0x41849d);
0x0>=_0x41849d?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x41849d)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x41849d?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x41849d);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x1b3036){
this['parent'](_0x1b3036);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x75c9d9){
this['parent'](_0x75c9d9);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x5a32c4){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x22432f){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0xd46105){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5a32c4));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x5a32c4,this['initWebAudio'](_0x5a32c4));

},'initWebAudio':function(_0x376c66){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x5ec563='start',_0x4b4d49='stop',_0x7d138b=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x7d138b['start']&&(_0x5ec563='noteOn');
this['webaudio']['compatibility']['start']=_0x5ec563;
'function'!==typeof _0x7d138b['stop']&&(_0x4b4d49='noteOff');
this['webaudio']['compatibility']['stop']=_0x4b4d49;
for(var _0x455535 in _0x376c66){
this['soundList'][_0x455535]=_0x455535;
var _0x4b4d49=_0x376c66[_0x455535]['path'],_0x5ec563=_0x4b4d49+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xa9f171=_0x4b4d49+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xa9f171=_0x5ec563):(_0x4b4d49=navigator['userAgent']['toLowerCase'](),-0x1!=_0x4b4d49['indexOf']('safari')&&-0x1>=_0x4b4d49['indexOf']('chrome')&&(_0xa9f171=_0x5ec563),_0x4b4d49['indexOf']('win64')&&(_0xa9f171=_0x5ec563));
var _0x4fdcc7=new XMLHttpRequest();
_0x4fdcc7['open']('GET',_0xa9f171,!0x0);
_0x4fdcc7['responseType']='arraybuffer';
_0x4fdcc7['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x4fdcc7['response'],function(_0x527a26){
this['webaudio']['buffer']=_0x527a26;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0xa9f171+'\x22.');

});

}['bind'](this);
_0x4fdcc7['send']();
if(0x4==_0x4fdcc7['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x23c3ec){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x376c66));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0xa8ae93=function(){
var _0x3e4286=webaudio['context'],_0x23c7a6=_0x3e4286['createBuffer'](0x1,0x1,0x5622),_0x4615e8=_0x3e4286['createBufferSource']();
_0x4615e8['buffer']=_0x23c7a6;
_0x4615e8['connect'](_0x3e4286['destination']);
'undefined'===typeof _0x4615e8['start']?_0x4615e8['noteOn'](0x0):_0x4615e8['start'](0x0);
setTimeout(function(){
(_0x4615e8['playbackState']===_0x4615e8['PLAYING_STATE']||_0x4615e8['playbackState']===_0x4615e8['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0xa8ae93,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0xa8ae93,!0x1);

}
},'initHTML5Audio':function(_0x4fd329){
if(this['useHTML5Audio']&&this['audio']){
var _0xec42a2=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0xec42a2['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0xec42a2['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xec42a2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xec42a2['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xec42a2['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0xec42a2['canPlayType']('audio/x-m4a;
')||_0xec42a2['canPlayType']('audio/m4a;
')||_0xec42a2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xec42a2['canPlayType']('audio/x-mp4;
')||_0xec42a2['canPlayType']('audio/mp4;
')||_0xec42a2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xec42a2['canPlayType']('audio/webm;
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
for(var _0x2c902c in _0x4fd329){
this['soundList'][_0x2c902c]=_0x2c902c;
var _0x50511e=_0x4fd329[_0x2c902c]['path'],_0xec42a2=_0x50511e+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x50511e=_0x50511e+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x522700=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x522700=_0xec42a2:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x522700=_0x50511e);
if(_0x522700){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x522700=_0x50511e):(_0x4fd329=navigator['userAgent']['toLowerCase'](),-0x1!=_0x4fd329['indexOf']('safari')&&-0x1>=_0x4fd329['indexOf']('chrome')&&(_0x522700=_0x50511e));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x522700;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x522700;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x279983=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x279983,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x279983,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x3a05c2,_0x18e2e6){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x18e2e6&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x4f5bd0='start',_0xff78fe='stop',_0x3a5fb6=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3a5fb6['start']&&(_0x4f5bd0='noteOn');
this['webaudio']['compatibility']['start']=_0x4f5bd0;
'function'!==typeof _0x3a5fb6['stop']&&(_0xff78fe='noteOff');
this['webaudio']['compatibility']['stop']=_0xff78fe;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x3656cf){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x3a05c2||isNaN(_0x3a05c2))_0x3a05c2=0x0,this['pausedTime']&&(_0x3a05c2=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x3a05c2,this['webaudio']['buffer']['duration']-_0x3a05c2),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x3a05c2));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x3a05c2);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x42d4c0=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x3a05c2)&&(_0x3a05c2=0x0,this['pausedTime']&&(_0x3a05c2=this['pausedTime'])),_0x4f5bd0=this['_duration']-_0x3a05c2,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x1151d0=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x1151d0;

}this['play']();

}['bind'](this),0x3e8*_0x4f5bd0+this['playDelay']),0x4===_0x42d4c0['readyState']||!_0x42d4c0['readyState']&&navigator['isCocoonJS'])_0x42d4c0['readyState']=0x4,_0x42d4c0['currentTime']=_0x3a05c2,_0x42d4c0['muted']=this['muteFlag']||_0x42d4c0['muted'],_0x42d4c0['volume']=this['_volume'],setTimeout(function(){
_0x42d4c0['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x4a8654=function(){
typeof('function'==this['play'])&&(this['play'](),_0x42d4c0['removeEventListener']('canplaythrough',_0x4a8654,!0x1));

}['bind'](this);
_0x42d4c0['addEventListener']('canplaythrough',_0x4a8654,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x58dd60=this['audio'];
0x4==_0x58dd60['readyState']&&(this['pausedTime']=_0x58dd60['currentTime'],_0x58dd60['currentTime']=0x0,_0x58dd60['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x9d1ff3){
if(isNaN(_0x9d1ff3)||null==_0x9d1ff3)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x9d1ff3,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x427902){
this['parent'](_0x427902);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x2fcc2d){
this['parent'](_0x2fcc2d);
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

},'muteSFX':function(_0x11a518){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x11a518);

},'muteBGM':function(_0x1eb1f3){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x1eb1f3);

},'unmuteSFX':function(_0x3b520a){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x3b520a);

},'unmuteBGM':function(_0xd046ad){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0xd046ad);

},'muteAll':function(_0x3abd64){
this['muteSFX'](_0x3abd64);
this['muteBGM'](_0x3abd64);

},'unmuteAll':function(_0x5923c1){
this['unlockWebAudio']();
this['unmuteSFX'](_0x5923c1);
this['unmuteBGM'](_0x5923c1);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x41f6d8;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x36bd4f=this['bgmPlayer']['jukeboxPlayer'];
if(_0x36bd4f){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x41f6d8=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x26f6b5=0.1;
ig['ua']['mobile']&&(_0x26f6b5=0.115,ig['ua']['android']&&(_0x26f6b5=0.45,_0x41f6d8&&(_0x26f6b5=0.3)));
_0x36bd4f['settings']['spritemap']['music']&&(_0x41f6d8=_0x36bd4f['settings']['spritemap']['music']['end']-_0x26f6b5,_0x36bd4f['getCurrentTime']()>=_0x41f6d8&&(_0x41f6d8=_0x36bd4f['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x36bd4f['play'](_0x41f6d8,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x26f6b5)):_0x36bd4f['setCurrentTime'](_0x41f6d8)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x41f6d8=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x26f6b5=0.1,ig['ua']['mobile']&&(_0x26f6b5=0.115,ig['ua']['android']&&(_0x26f6b5=0.45,_0x41f6d8&&(_0x26f6b5=0.3))),_0x36bd4f=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x36bd4f=0.05),ig['music']['currentTrack']&&(_0x41f6d8=ig['music']['currentTrack']['duration']-_0x26f6b5,ig['music']['currentTrack']['currentTime']>=_0x41f6d8&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x36bd4f,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x26f6b5)):ig['music']['currentTrack']['currentTime']=_0x36bd4f)));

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
var _0x332b59=null;
this['browserPrefixes']['forEach'](function(_0x52b9f0){
if(this['getHiddenPropertyName'](_0x52b9f0)in document)return _0x332b59=_0x52b9f0;

}['bind'](this));
return _0x332b59;

},'getHiddenPropertyName':function(_0x2dbdf9){
return _0x2dbdf9?_0x2dbdf9+'Hidden':'hidden';

},'getVisibilityEventName':function(_0xc48754){
return(_0xc48754?_0xc48754:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x4e00d9){
return _0x4e00d9?_0x4e00d9+'VisibilityState':'visibilityState';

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

},'focus':function(_0xdafb2e){
window['focus']&&_0xdafb2e&&window['focus']();

},'handleDelayedEvent':function(_0x1cac83){
if(!this['hasView']()||'pause'===_0x1cac83['type']||'pageHide'===_0x1cac83['type']||'blur'===_0x1cac83['type']||'focusout'===_0x1cac83['type']){
if('blur'===_0x1cac83['type']||'focusout'===_0x1cac83['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x1cac83);

}if('focus'===_0x1cac83['type']||'focusin'===_0x1cac83['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x1cac83);

},'startDelayedEventHandler':function(_0x132803){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x4f0310){
this['handleDelayedEvent'](_0x4f0310);

}['bind'](this,_0x132803),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x132803):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x1aa33b){
this['handleDelayedEvent'](_0x1aa33b);

}['bind'](this,_0x132803),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x132803):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x19e8e4){
this['handleDelayedEvent'](_0x19e8e4);

}['bind'](this,_0x132803),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x132803);

},'onChange':function(_0x1ada86){
this['startDelayedEventHandler'](_0x1ada86);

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

},'isSet':function(_0x4ece2d){
return null!==this['get'](_0x4ece2d);

},'initUnset':function(_0x228f7d,_0x49ba18){
null===this['get'](_0x228f7d)&&this['set'](_0x228f7d,_0x49ba18);

},'get':function(_0x4a1a69){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4a1a69));

}catch(_0x4b56f0){
return window['localStorage']['getItem'](_0x4a1a69);

}
},'getInt':function(_0x5bb6e8){
return~~this['get'](_0x5bb6e8);

},'getFloat':function(_0x1136ab){
return parseFloat(this['get'](_0x1136ab));

},'getBool':function(_0x5d9c5e){
return!!this['get'](_0x5d9c5e);

},'key':function(_0x4c7011){
return this['isCapable']()?window['localStorage']['key'](_0x4c7011):null;

},'set':function(_0x4afcd6,_0x16ac9c){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x4afcd6,JSON['stringify'](_0x16ac9c));

}catch(_0x3dd635){
console['log'](_0x3dd635);

}
},'setHighest':function(_0x476ab4,_0x22431a){
_0x22431a>this['getFloat'](_0x476ab4)&&this['set'](_0x476ab4,_0x22431a);

},'remove':function(_0x44da54){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x44da54);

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
for(var _0x246901 in this['bindings']){
this[_0x246901]=_0x246901;
for(var _0x540c1d=0x0;
_0x540c1d<this['bindings'][_0x246901]['length'];
_0x540c1d++)ig['input']['bind'](this['bindings'][_0x246901][_0x540c1d],_0x246901);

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
for(var _0x8d4859 in this['bindings']){
this[_0x8d4859]=_0x8d4859;
for(var _0x55e3ae=0x0;
_0x55e3ae<this['bindings'][_0x8d4859]['length'];
_0x55e3ae++)ig['input']['bind'](this['bindings'][_0x8d4859][_0x55e3ae],_0x8d4859);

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
var _0xc40305=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0xc40305&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0xc40305;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x3f9254){
return'object'==typeof _0x3f9254?_0x3f9254['pressed']:0x1==_0x3f9254;

},'buttonDown':function(_0x4d2590){
if(_0x4d2590=this['bindings'][_0x4d2590])this['states'][_0x4d2590]=!0x0,this['downLocks'][_0x4d2590]||(this['presses'][_0x4d2590]=!0x0,this['downLocks'][_0x4d2590]=!0x0);

},'buttonUp':function(_0x3883f7){
if((_0x3883f7=this['bindings'][_0x3883f7])&&this['downLocks'][_0x3883f7]&&!this['upLocks'][_0x3883f7])this['states'][_0x3883f7]=!0x1,this['releases'][_0x3883f7]=!0x0,this['upLocks'][_0x3883f7]=!0x0;

},'clearPressed':function(){
for(var _0x354ff0 in this['releases'])this['states'][_0x354ff0]=!0x1,this['downLocks'][_0x354ff0]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x5065e7,_0x2a4036){
this['bindings'][_0x5065e7]=_0x2a4036;

},'unbind':function(_0x158f01){
this['releases'][this['bindings'][_0x158f01]]=!0x0;
this['bindings'][_0x158f01]=null;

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

},'state':function(_0x117900){
return this['states'][_0x117900];

},'pressed':function(_0x172532){
return this['presses'][_0x172532];

},'released':function(_0x55f587){
return this['releases'][_0x55f587];

},'clamp':function(_0x3315d2,_0xfeacd6,_0x28a3d1){
return _0x3315d2<_0xfeacd6?_0xfeacd6:_0x3315d2>_0x28a3d1?_0x28a3d1:_0x3315d2;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x17ba7b in this['bindings']){
for(var _0xbc5f60=!0x1,_0x45b4e0=0x0;
_0x45b4e0<this['list']['length'];
_0x45b4e0++){
var _0x13c4c5=this['list'][_0x45b4e0];
if(_0x13c4c5&&_0x13c4c5['buttons']&&this['buttonPressed'](_0x13c4c5['buttons'][_0x17ba7b])){
_0xbc5f60=!0x0;
break;

}
}_0xbc5f60?this['buttonDown'](_0x17ba7b):this['buttonUp'](_0x17ba7b);

}for(_0x45b4e0=0x0;
_0x45b4e0<this['list']['length'];
_0x45b4e0++)if((_0x13c4c5=this['list'][_0x45b4e0])&&_0x13c4c5['axes']){
_0x17ba7b=_0x13c4c5['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0xbc5f60=_0x13c4c5['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x242ce4=_0x13c4c5['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x13c4c5=_0x13c4c5['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x17ba7b)?0x0:_0x17ba7b;
this['leftStick']['y']+=isNaN(_0xbc5f60)?0x0:_0xbc5f60;
this['rightStick']['x']+=isNaN(_0x242ce4)?0x0:_0x242ce4;
this['rightStick']['y']+=isNaN(_0x13c4c5)?0x0:_0x13c4c5;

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
for(var _0x2c6dbe in this['bindings'])for(var _0x5ef434=0x0;
_0x5ef434<this['bindings'][_0x2c6dbe]['length'];
_0x5ef434++)ig['gamepadInput']['bind'](this['bindings'][_0x2c6dbe][_0x5ef434],_0x2c6dbe);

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
for(var _0x24b56d=[],_0x1b2eef=0x0;
_0x1b2eef<ig['multitouchInput']['touches']['length'];
_0x1b2eef++){
var _0x56feec=ig['multitouchInput']['touches'][_0x1b2eef];
_0x24b56d['push']({
'x':_0x56feec['x'],'y':_0x56feec['y']
});

}return _0x24b56d;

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

},'touchmove':function(_0x128f7a){
if(ig['ua']['touchDevice']){
var _0x540c1c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x54209e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x540c1c=ig['system']['scale']*(_0x540c1c/ ig['system']['realWidth']),_0x54209e=ig['system']['scale']*(_0x54209e/ ig['system']['realHeight']);
if(_0x128f7a['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x128f7a['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x36c577={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x36c577=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x418c5b=0x0;
_0x418c5b<_0x128f7a['touches']['length'];
_0x418c5b++){
var _0x5adc10=_0x128f7a['touches'][_0x418c5b];
_0x5adc10&&this['touches']['push']({
'x':(_0x5adc10['clientX']-_0x36c577['left'])/_0x540c1c,'y':(_0x5adc10['clientY']-_0x36c577['top'])/_0x54209e
});

}
}else this['windowMove'](_0x128f7a);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2dffb0){

}
},'touchdown':function(_0x44d59b){
var _0x488dab=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1e2b0a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x488dab=ig['system']['scale']*(_0x488dab/ ig['system']['realWidth']),_0x1e2b0a=ig['system']['scale']*(_0x1e2b0a/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x44d59b);
else if(ig['ua']['touchDevice']&&_0x44d59b['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x44d59b['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0xaee9c0={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xaee9c0=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x380a43=0x0;
_0x380a43<_0x44d59b['touches']['length'];
_0x380a43++){
var _0x145bcf=_0x44d59b['touches'][_0x380a43];
_0x145bcf&&this['touches']['push']({
'x':(_0x145bcf['clientX']-_0xaee9c0['left'])/_0x488dab,'y':(_0x145bcf['clientY']-_0xaee9c0['top'])/_0x1e2b0a
});

}
}
},'touchup':function(_0x19242d){
var _0x5b49fb=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x5b49fb=ig['system']['scale']*(_0x5b49fb/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x19242d);
else{
this['lastEventUp']=_0x19242d;
var _0x1e3cde={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1e3cde=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x19242d=(_0x19242d['changedTouches'][0x0]['clientX']-_0x1e3cde['left'])/_0x5b49fb;
for(_0x5b49fb=0x0;
_0x5b49fb<this['touches']['length'];
_0x5b49fb++)this['touches'][_0x5b49fb]['x']>=_0x19242d-0x28&&this['touches'][_0x5b49fb]['x']<=_0x19242d+0x28&&this['touches']['splice'](_0x5b49fb,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4405fe){

}
},'windowKeyDown':function(_0xdb2a){
var _0x1f09a0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3f4578=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1f09a0=ig['system']['scale']*(_0x1f09a0/ ig['system']['realWidth']),_0x3f4578=ig['system']['scale']*(_0x3f4578/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x30fb76={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x30fb76=ig['system']['canvas']['getBoundingClientRect']());
_0xdb2a=_0xdb2a['changedTouches']?_0xdb2a['changedTouches']:[_0xdb2a];
for(var _0x5f53e6=0x0;
_0x5f53e6<_0xdb2a['length'];
++_0x5f53e6){
for(var _0xb170ac=_0xdb2a[_0x5f53e6],_0x202613='undefined'!=typeof _0xb170ac['identifier']?_0xb170ac['identifier']:'undefined'!=typeof _0xb170ac['pointerId']?_0xb170ac['pointerId']:0x1,_0x3ccb72=(_0xb170ac['clientX']-_0x30fb76['left'])/_0x1f09a0,_0xb170ac=(_0xb170ac['clientY']-_0x30fb76['top'])/_0x3f4578,_0x2e8714=0x0;
_0x2e8714<this['touches']['length'];
++_0x2e8714)this['touches'][_0x2e8714]['identifier']==_0x202613&&this['touches']['splice'](_0x2e8714,0x1);
this['touches']['push']({
'x':_0x3ccb72,'y':_0xb170ac,'identifier':_0x202613
});

}for(_0x1f09a0=0x0;
_0x1f09a0<this['touches']['length'];
_0x1f09a0++);

}
},'windowKeyUp':function(_0x3be5af){
_0x3be5af='undefined'!=typeof _0x3be5af['identifier']?_0x3be5af['identifier']:'undefined'!=typeof _0x3be5af['pointerId']?_0x3be5af['pointerId']:0x1;
for(var _0x4d2c54=0x0;
_0x4d2c54<this['touches']['length'];
++_0x4d2c54)this['touches'][_0x4d2c54]['identifier']==_0x3be5af&&this['touches']['splice'](_0x4d2c54,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x46df23){

}
},'windowMove':function(_0x16ead0){
var _0x4c2b35=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5dd6fe=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4c2b35=ig['system']['scale']*(_0x4c2b35/ ig['system']['realWidth']),_0x5dd6fe=ig['system']['scale']*(_0x5dd6fe/ ig['system']['realHeight']),_0x30f6c3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x30f6c3=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x14caab='undefined'!=typeof _0x16ead0['identifier']?_0x16ead0['identifier']:'undefined'!=typeof _0x16ead0['pointerId']?_0x16ead0['pointerId']:0x1,_0x35ca85=0x0;
_0x35ca85<this['touches']['length'];
++_0x35ca85)if(this['touches'][_0x35ca85]['identifier']==_0x14caab){
var _0x1a833a=(_0x16ead0['clientY']-_0x30f6c3['top'])/_0x5dd6fe;
this['touches'][_0x35ca85]['x']=(_0x16ead0['clientX']-_0x30f6c3['left'])/_0x4c2b35;
this['touches'][_0x35ca85]['y']=_0x1a833a;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2ccf7c){

}
},'clear':function(){
for(var _0x3e72e2=0x0;
_0x3e72e2<this['released']['length'];
++_0x3e72e2)this['released'][_0x3e72e2]&&(this['released']['splice'](_0x3e72e2,0x1),_0x3e72e2--);

},'pollMultitouch':function(_0x5edb11){
!this['multitouchCapable']&&0x1<_0x5edb11&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x34c7b0,_0x2d3537){
for(var _0x373486=0x0;
_0x373486<_0x2d3537['length'];
_0x373486++)for(var _0x14fd03=0x0;
_0x14fd03<_0x34c7b0['length'];
_0x14fd03++)_0x34c7b0[_0x14fd03]['identifier']===_0x2d3537[_0x373486]['identifier']&&(_0x34c7b0['splice'](_0x14fd03,0x1),_0x14fd03--);

},'updateSizeProperties':function(){
var _0x17f1f1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2a7337=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x17f1f1/ ig['system']['realWidth']);
this['scaleY']=ig['system']['scale']*(_0x2a7337/ ig['system']['realHeight']);

},'upgrade':function(_0x4a1be7,_0x55659b,_0xd10d3e){
var _0x2610a3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2610a3=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5d7d8a=(_0xd10d3e['clientX']-_0x2610a3['left'])/this['scaleX'],_0x2610a3=(_0xd10d3e['clientY']-_0x2610a3['top'])/this['scaleY'],_0x1f018b=0x0;
_0x1f018b<_0x4a1be7['length'];
_0x1f018b++)if(void 0x0!==typeof _0x4a1be7[_0x1f018b]['identifier']&&void 0x0!==typeof _0xd10d3e['identifier']&&_0xd10d3e['identifier']===_0x4a1be7[_0x1f018b]['identifier']){
_0x4a1be7['splice'](_0x1f018b,0x1);
_0x55659b['push']({
'identifier':_0xd10d3e['identifier'],'x':_0x5d7d8a,'y':_0x2610a3
});
break;

}
},'updateArray':function(_0x514f03,_0x3e9025){
var _0x5f1c21={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5f1c21=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xe7263a=(_0x3e9025['clientX']-_0x5f1c21['left'])/this['scaleX'],_0x5f1c21=(_0x3e9025['clientY']-_0x5f1c21['top'])/this['scaleY'],_0x35c6eb=0x0;
_0x35c6eb<_0x514f03['length'];
_0x35c6eb++)if(void 0x0!==typeof _0x514f03[_0x35c6eb]['identifier']&&void 0x0!==typeof _0x3e9025['identifier']&&_0x3e9025['identifier']===_0x514f03[_0x35c6eb]['identifier']){
_0x514f03[_0x35c6eb]['x']=_0xe7263a;
_0x514f03[_0x35c6eb]['y']=_0x5f1c21;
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

},'initUnset':function(_0x289e5f,_0x4a8eb9){
null===this['get'](_0x289e5f)&&this['set'](_0x289e5f,_0x4a8eb9);

},'set':function(_0x16d491,_0x34ec2f){
this['tempData'][_0x16d491]=JSON['stringify'](_0x34ec2f);

},'setHighest':function(_0x47c861,_0x5670f2){
_0x5670f2>this['getFloat'](_0x47c861)&&this['set'](_0x47c861,_0x5670f2);

},'get':function(_0x5a7dcd){
return'undefined'==typeof this['tempData'][_0x5a7dcd]?null:JSON['parse'](this['tempData'][_0x5a7dcd]);

},'getInt':function(_0x59f1ca){
return~~this['get'](_0x59f1ca);

},'getFloat':function(_0x4e6eba){
return parseFloat(this['get'](_0x4e6eba));

},'getBool':function(_0x511e01){
return!!this['get'](_0x511e01);

},'isSet':function(_0x31a876){
return null!==this['get'](_0x31a876);

},'remove':function(_0x4e4c2f){
delete this['tempData'][_0x4e4c2f];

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

}catch(_0x2c3a10){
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

},'press':function(_0x33931b){
return ig['input']['pressed'](_0x33931b)||this['gamepad']&&this['gamepad']['press'](_0x33931b)?!0x0:!0x1;

},'held':function(_0xe06d95){
return ig['input']['state'](_0xe06d95)||this['gamepad']&&this['gamepad']['state'](_0xe06d95)?!0x0:!0x1;

},'release':function(_0x207385){
return ig['input']['released'](_0x207385)||this['gamepad']&&this['gamepad']['released'](_0x207385)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x5e9baf,_0x1b5b21,_0x2e73ef,_0x5ec566,_0x1f9e08){
return _0x5e9baf['x']>_0x1b5b21+_0x5ec566||_0x5e9baf['x']<_0x1b5b21||_0x5e9baf['y']>_0x2e73ef+_0x1f9e08||_0x5e9baf['y']<_0x2e73ef?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x53df2b){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x183561){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x183561):null;

},'storageGet':function(_0x1ae278){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x1ae278):null;

},'storageSet':function(_0x1d662d,_0x4244cd){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x1d662d,_0x4244cd):null;

},'assert':function(_0x45f07f,_0x5c10ff,_0x55f1c5){
if(_0x5c10ff!==_0x55f1c5)throw'actualValue:'+_0x5c10ff+'\x20not\x20equal\x20to\x20testValue:'+_0x55f1c5+'\x20at\x20'+_0x45f07f;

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
var _0x2fe3f2=this['storage']['get'](this['storageName']);
if(null===_0x2fe3f2||'undefined'===typeof _0x2fe3f2)_0x2fe3f2=this['initData']();
for(var _0x37571f in _0x2fe3f2)this['sessionData'][_0x37571f]=_0x2fe3f2[_0x37571f];
this['storage']['set'](this['storageName'],_0x2fe3f2);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x3e759a=this['storage']['get'](this['storageName']),_0x273fde;
for(_0x273fde in _0x3e759a)_0x3e759a[_0x273fde]=this['sessionData'][_0x273fde];
this['storage']['set'](this['storageName'],_0x3e759a);

};
ig['Game']['prototype']['load']=function(_0x4341ed){
return this['storage']['get'](this['storageName'])[_0x4341ed];

};
ig['Game']['prototype']['save']=function(_0x1903ab,_0x33da85){
var _0x2d3ad1=this['storage']['get'](this['storageName']);
_0x2d3ad1[_0x1903ab]=_0x33da85;
this['storage']['set'](this['storageName'],_0x2d3ad1);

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
'type':'image','name':'bgmain','path':'media/graphics/sprites/bg-main.jpg'
},{
'type':'image','name':'popup-pause','path':'media/graphics/sprites/paused.png'
},{
'type':'image','name':'popup-setting','path':'media/graphics/sprites/settings.png'
},{
'type':'image','name':'timebg-en','path':'media/graphics/sprites/time-bg.png'
},{
'type':'image','name':'giftboxbg-en','path':'media/graphics/sprites/giftbox-bg.png'
},{
'type':'image','name':'popup-result','path':'media/graphics/sprites/result.png'
},{
'type':'json','name':'ingame'
}],'_unloadedAtlas':[],'bg':new ig['Image']('media/graphics/sprites/bg-main.jpg'),'logo':new ig['Image']('media/graphics/sprites/title.png'),'loadBg':new ig['Image']('media/graphics/loading/loading-bg.png'),'loadBar':new ig['Image']('media/graphics/loading/loading-bar.png'),'loaderStatus':0x0,'init':function(_0x46c421,_0xddaf38){
for(var _0x33c499=0x0;
_0x33c499<this['loadAssets']['length'];
_0x33c499++){
var _0x23d223=this['loadAssets'][_0x33c499];
_0x23d223['loaded']=!0x1;
this['_unloadedAtlas']['push'](_0x23d223);

}this['parent'](_0x46c421,_0xddaf38);
ig['apiHandler']['run']('MJSPreroll');

},'load':function(){
ig['system']['clear']('#000');
if(!this['resources']['length']){
if(!this['loadAssets']['length']){
this['end']();
return;

}this['loadingAssets']();

}for(var _0x4aac4d=0x0;
_0x4aac4d<this['resources']['length'];
_0x4aac4d++)this['loadResource'](this['resources'][_0x4aac4d]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

},'end':function(){
this['parent']();
this['loaderStatus']=this['_drawStatus']=0x1;
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['loaderStatus']=0x2;
ig['system']['setGame'](MyGame);

}):(this['loaderStatus']=0x2,ig['system']['setGame'](MyGame));
this['draw']();

},'tapToStartDiv':function(_0x151f63){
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

}catch(_0x1011aa){
console['log'](_0x1011aa);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x151f63&&_0x151f63();

});

}
},'_loadCallback':function(_0x18825d,_0x379c25){
if(_0x379c25){
for(var _0x20a954=_0x18825d['split']('.'),_0x37d476='',_0x464d8f=0x0;
_0x464d8f<_0x20a954['length']-0x1;
_0x464d8f++)_0x37d476+=_0x20a954[_0x464d8f];
_0x37d476=_0x37d476['split']('/');
_0x37d476=_0x37d476[_0x37d476['length']-0x1];
imgCache[_0x37d476]?imgCache[_0x37d476]['path']['img']=_0x18825d:(imgCache[_0x37d476]={
'path':{
'img':'','json':''
}
},_0x464d8f=_0x20a954[_0x20a954['length']-0x1],'png'==_0x464d8f||'PNG'==_0x464d8f||'jpg'==_0x464d8f||'JPG'==_0x464d8f?imgCache[_0x37d476]['path']['img']=_0x18825d:imgCache[_0x37d476]['path'][_0x20a954[_0x20a954['length']-0x1]]=_0x18825d);
this['_unloaded']['erase'](_0x18825d);

}else throw'Failed\x20to\x20load\x20resource:\x20'+_0x18825d;
this['status']=0x1-(this['_unloaded']['length']+this['_unloadedAtlas']['length'])/(this['resources']['length']+this['loadAssets']['length']);
0x0==this['_unloaded']['length']&&this['loadingAssets']();

},'loadingAssets':function(){
for(var _0x2b80a8=0x0;
_0x2b80a8<this['loadAssets']['length'];
_0x2b80a8++){
var _0x1e8b48=this['loadAssets'][_0x2b80a8],_0x935d3d=null;
'image'==_0x1e8b48['type']?_0x935d3d=this['imgLoaded']['bind'](this):'json'==_0x1e8b48['type']&&(_0x1e8b48['path']='',_0x935d3d=this['jsonLoaded']['bind'](this));
ig['Asset'][_0x1e8b48['type']](_0x1e8b48['name'],_0x1e8b48['path'],_0x935d3d);

}this['loadAssets']['length']||this['end']();

},'jsonLoaded':function(_0x3406c0,_0x57ad6c){
if(_0x3406c0){
for(var _0x483745=0x0;
_0x483745<this['_unloadedAtlas']['length'];
_0x483745++)_0x3406c0=this['_unloadedAtlas'][_0x483745],_0x3406c0['name']==_0x57ad6c&&(this['_unloadedAtlas'][_0x483745]['loaded']=!0x0);
console['log']('Json\x20Loaded');

}else throw'Failed\x20to\x20load\x20atlas:\x20'+_0x57ad6c;
this['checkUnloadedAtlas']();

},'imgLoaded':function(_0x4454bc,_0x340e88){
if(_0x340e88)for(var _0x58af04=0x0;
_0x58af04<this['_unloadedAtlas']['length'];
_0x58af04++)this['_unloadedAtlas'][_0x58af04]['path']==_0x4454bc&&(this['_unloadedAtlas'][_0x58af04]['loaded']=!0x0);
else throw'Failed\x20to\x20load\x20image:\x20'+_0x4454bc;
imageCache[_0x4454bc]||(imageCache[_0x4454bc]=ig['Image']['cache'][_0x4454bc]);
this['checkUnloadedAtlas']();

},'checkUnloadedAtlas':function(){
for(var _0x293e78=0x0,_0x4d7e23=0x0;
_0x4d7e23<this['_unloadedAtlas']['length'];
_0x4d7e23++)this['_unloadedAtlas'][_0x4d7e23]['loaded']&&_0x293e78++;
this['status']=0x1-(this['_unloaded']['length']+(this['_unloadedAtlas']['length']-_0x293e78))/(this['resources']['length']+this['loadAssets']['length']);
_0x293e78==this['loadAssets']['length']&&setTimeout(this['end']['bind'](this),0xfa);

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
var _0x5d81b9=ig['system']['context'],_0x5d1a2d=ig['system']['width'],_0x17a0e3=ig['system']['height'],_0x19f196=_0x5d1a2d/0x2,_0x4b4e47=_0x17a0e3/0x2;
_0x5d81b9['save']();
_0x5d81b9['fillStyle']='black';
_0x5d81b9['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x18f086=0x1;
_0x17a0e3>_0x5d1a2d&&(_0x18f086=1.5);
_0x5d81b9['save']();
_0x5d81b9['translate'](ig['system']['getDrawPos'](_0x19f196),ig['system']['getDrawPos'](0x0));
_0x5d81b9['scale'](_0x18f086,_0x18f086);
this['bg']['draw'](-this['bg']['width']/0x2,-_0x4b4e47/0x2);
_0x5d81b9['restore']();
var _0x4b4e47=0.1*_0x17a0e3,_0x298998=_0x18f086=0x1;
_0x17a0e3>_0x5d1a2d&&(_0x18f086=0.7,_0x4b4e47=0.3*_0x17a0e3,_0x298998=0.7);
_0x5d1a2d=_0x4b4e47+this['logo']['height']*_0x18f086+0x3c;
_0x5d81b9['save']();
_0x5d81b9['translate'](ig['system']['getDrawPos'](_0x19f196),ig['system']['getDrawPos'](_0x4b4e47));
_0x5d81b9['scale'](_0x18f086,_0x18f086);
this['logo']['draw'](-this['logo']['width']/0x2,0x0);
_0x5d81b9['restore']();
_0x5d81b9['font']='30px\x20'+fonts['font1'];
_0x5d81b9['textAlign']='center';
_0x5d81b9['fillStyle']='black';
_0x5d81b9['fillText']('',_0x19f196,_0x5d1a2d+0x18);
_0x5d81b9['save']();
_0x5d81b9['translate'](ig['system']['getDrawPos'](_0x19f196),ig['system']['getDrawPos'](_0x5d1a2d+0x1e+0xa));
_0x5d81b9['scale'](_0x298998,_0x298998);
_0x19f196=-(this['loadBg']['width']/0x2);
this['loadBg']['draw'](_0x19f196,0x0);
this['loadBar']['draw'](_0x19f196,0x0,0x0,0x0,this['_drawStatus']*this['loadBar']['width'],this['loadBar']['height']);
_0x5d81b9['restore']();
_0x5d81b9['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x5b603d){
for(var _0x20d30a=0x0;
_0x20d30a<this['length'];
++_0x20d30a)if(this[_0x20d30a]===_0x5b603d)return _0x20d30a;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x46311c=[],_0x4c2581=0x0;
_0x4c2581<this['tweens']['length'];
_0x4c2581++)this['tweens'][_0x4c2581]['update'](),this['tweens'][_0x4c2581]['complete']||_0x46311c['push'](this['tweens'][_0x4c2581]);
this['tweens']=_0x46311c;

}
};
ig['Entity']['prototype']['tween']=function(_0x385536,_0x2ea39d,_0x36df28){
_0x385536=new ig['Tween'](this,_0x385536,_0x2ea39d,_0x36df28);
this['tweens']['push'](_0x385536);
return _0x385536;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x3b8798=0x0;
_0x3b8798<this['tweens']['length'];
_0x3b8798++)this['tweens'][_0x3b8798]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x802ee2=0x0;
_0x802ee2<this['tweens']['length'];
_0x802ee2++)this['tweens'][_0x802ee2]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x592ded){
for(var _0xbb98c5=0x0;
_0xbb98c5<this['tweens']['length'];
_0xbb98c5++)this['tweens'][_0xbb98c5]['stop'](_0x592ded);

};
ig['Tween']=function(_0x5a7731,_0x53526e,_0x5df3dc,_0xbd88ea){
var _0x230805={

},_0x7a3b68={

},_0x56134a={

},_0xaeac26=0x0,_0x5e2382=!0x1,_0x457b50=!0x1,_0x1fd3e6=!0x1;
this['duration']=_0x5df3dc;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0xbd88ea);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x10c21b){
_0x1fd3e6=_0x10c21b;

};
this['initEnd']=function(_0x7e76d2,_0xb94694,_0x1fe7d8){
if('object'!==typeof _0xb94694[_0x7e76d2])_0x1fe7d8[_0x7e76d2]=_0xb94694[_0x7e76d2];
else for(subprop in _0xb94694[_0x7e76d2])_0x1fe7d8[_0x7e76d2]||(_0x1fe7d8[_0x7e76d2]={

}),this['initEnd'](subprop,_0xb94694[_0x7e76d2],_0x1fe7d8[_0x7e76d2]);

};
this['initStart']=function(_0x14bffc,_0x1060fb,_0x3f4142,_0x50617e){
if('object'!==typeof _0x3f4142[_0x14bffc])'undefined'!==typeof _0x1060fb[_0x14bffc]&&(_0x50617e[_0x14bffc]=_0x3f4142[_0x14bffc]);
else for(subprop in _0x3f4142[_0x14bffc])_0x50617e[_0x14bffc]||(_0x50617e[_0x14bffc]={

}),'undefined'!==typeof _0x1060fb[_0x14bffc]&&this['initStart'](subprop,_0x1060fb[_0x14bffc],_0x3f4142[_0x14bffc],_0x50617e[_0x14bffc]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0xaeac26=0x0;
-0x1==_0x5a7731['tweens']['indexOf'](this)&&_0x5a7731['tweens']['push'](this);
_0x457b50=!0x0;
_0x5e2382=new ig['Timer']();
for(var _0xcfd486 in _0x53526e)this['initEnd'](_0xcfd486,_0x53526e,_0x7a3b68);
for(_0xcfd486 in _0x7a3b68)this['initStart'](_0xcfd486,_0x7a3b68,_0x5a7731,_0x230805),this['initDelta'](_0xcfd486,_0x56134a,_0x5a7731,_0x7a3b68);

};
this['initDelta']=function(_0x201a9d,_0x3b0166,_0x5ebd01,_0x1badf9){
if('object'!==typeof _0x1badf9[_0x201a9d])_0x3b0166[_0x201a9d]=_0x1badf9[_0x201a9d]-_0x5ebd01[_0x201a9d];
else for(subprop in _0x1badf9[_0x201a9d])_0x3b0166[_0x201a9d]||(_0x3b0166[_0x201a9d]={

}),this['initDelta'](subprop,_0x3b0166[_0x201a9d],_0x5ebd01[_0x201a9d],_0x1badf9[_0x201a9d]);

};
this['propUpdate']=function(_0x361974,_0x15729f,_0x479f82,_0x1e740e,_0xf5a441){
if('object'!==typeof _0x479f82[_0x361974])_0x15729f[_0x361974]='undefined'!=typeof _0x479f82[_0x361974]?_0x479f82[_0x361974]+_0x1e740e[_0x361974]*_0xf5a441:_0x15729f[_0x361974];
else for(subprop in _0x479f82[_0x361974])this['propUpdate'](subprop,_0x15729f[_0x361974],_0x479f82[_0x361974],_0x1e740e[_0x361974],_0xf5a441);

};
this['propSet']=function(_0x2d2758,_0x1ef051,_0x320c13){
if('object'!==typeof _0x1ef051[_0x2d2758])_0x320c13[_0x2d2758]=_0x1ef051[_0x2d2758];
else for(subprop in _0x1ef051[_0x2d2758])_0x320c13[_0x2d2758]||(_0x320c13[_0x2d2758]={

}),this['propSet'](subprop,_0x1ef051[_0x2d2758],_0x320c13[_0x2d2758]);

};
this['update']=function(){
if(!_0x457b50)return!0x1;
if(this['delay']){
if(_0x5e2382['delta']()<this['delay'])return;
this['delay']=0x0;
_0x5e2382['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x38dca1=(_0x5e2382['delta']()+_0xaeac26)/this['duration'],_0x38dca1=0x1<_0x38dca1?0x1:_0x38dca1,_0x257622=this['easing'](_0x38dca1);
for(property in _0x56134a)this['propUpdate'](property,_0x5a7731,_0x230805,_0x56134a,_0x257622);
if(0x1<=_0x38dca1){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x1fd3e6&&_0x1fd3e6['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x230805)this['propSet'](property,_0x230805,_0x5a7731);
_0xaeac26=0x0;
_0x5e2382['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x38dca1={

};
_0x257622={

};
ig['merge'](_0x38dca1,_0x7a3b68);
ig['merge'](_0x257622,_0x230805);
ig['merge'](_0x230805,_0x38dca1);
ig['merge'](_0x7a3b68,_0x257622);
for(property in _0x7a3b68)this['initDelta'](property,_0x56134a,_0x5a7731,_0x7a3b68);
_0xaeac26=0x0;
_0x5e2382['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x5e2382&&_0x5e2382['delta']&&(_0xaeac26+=_0x5e2382['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x5e2382&&_0x5e2382['reset']&&_0x5e2382['reset']();

};
this['stop']=function(_0x35279d){
_0x35279d&&(this['loop']=this['complete']=this['paused']=!0x1,_0xaeac26+=_0x5df3dc,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x509812){
return _0x509812;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x3bc0d9){
return _0x3bc0d9*_0x3bc0d9;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x2b7bef){
return-_0x2b7bef*(_0x2b7bef-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x2af406){
return 0x1>(_0x2af406*=0x2)?0.5*_0x2af406*_0x2af406:-0.5*(--_0x2af406*(_0x2af406-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x2fd6fb){
return _0x2fd6fb*_0x2fd6fb*_0x2fd6fb;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x2e1101){
return--_0x2e1101*_0x2e1101*_0x2e1101+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x45aadc){
return 0x1>(_0x45aadc*=0x2)?0.5*_0x45aadc*_0x45aadc*_0x45aadc:0.5*((_0x45aadc-=0x2)*_0x45aadc*_0x45aadc+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x42a05d){
return _0x42a05d*_0x42a05d*_0x42a05d*_0x42a05d;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x3cb9e4){
return-(--_0x3cb9e4*_0x3cb9e4*_0x3cb9e4*_0x3cb9e4-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x5935c3){
return 0x1>(_0x5935c3*=0x2)?0.5*_0x5935c3*_0x5935c3*_0x5935c3*_0x5935c3:-0.5*((_0x5935c3-=0x2)*_0x5935c3*_0x5935c3*_0x5935c3-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x1236b1){
return _0x1236b1*_0x1236b1*_0x1236b1*_0x1236b1*_0x1236b1;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0xdff69c){
return(_0xdff69c-=0x1)*_0xdff69c*_0xdff69c*_0xdff69c*_0xdff69c+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x2fad6f){
return 0x1>(_0x2fad6f*=0x2)?0.5*_0x2fad6f*_0x2fad6f*_0x2fad6f*_0x2fad6f*_0x2fad6f:0.5*((_0x2fad6f-=0x2)*_0x2fad6f*_0x2fad6f*_0x2fad6f*_0x2fad6f+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x4594ea){
return-Math['cos'](_0x4594ea*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x263724){
return Math['sin'](_0x263724*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x2c5037){
return-0.5*(Math['cos'](Math['PI']*_0x2c5037)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x515190){
return 0x0==_0x515190?0x0:Math['pow'](0x2,0xa*(_0x515190-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x1609a7){
return 0x1==_0x1609a7?0x1:-Math['pow'](0x2,-0xa*_0x1609a7)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x3fb7ae){
return 0x0==_0x3fb7ae?0x0:0x1==_0x3fb7ae?0x1:0x1>(_0x3fb7ae*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x3fb7ae-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x3fb7ae-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x5d89d6){
return-(Math['sqrt'](0x1-_0x5d89d6*_0x5d89d6)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x16f3fb){
return Math['sqrt'](0x1- --_0x16f3fb*_0x16f3fb);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x5e8c5f){
return 0x1>(_0x5e8c5f/=0.5)?-0.5*(Math['sqrt'](0x1-_0x5e8c5f*_0x5e8c5f)-0x1):0.5*(Math['sqrt'](0x1-(_0x5e8c5f-=0x2)*_0x5e8c5f)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x59920a){
var _0x361404,_0x5afff2=0.1,_0x5a3276=0.4;
if(0x0==_0x59920a)return 0x0;
if(0x1==_0x59920a)return 0x1;
_0x5a3276||(_0x5a3276=0.3);
!_0x5afff2||0x1>_0x5afff2?(_0x5afff2=0x1,_0x361404=_0x5a3276/0x4):_0x361404=_0x5a3276/(0x2*Math['PI'])*Math['asin'](0x1/_0x5afff2);
return-(_0x5afff2*Math['pow'](0x2,0xa*(_0x59920a-=0x1))*Math['sin'](0x2*(_0x59920a-_0x361404)*Math['PI']/_0x5a3276));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x45d568){
var _0x5304e7,_0x52d87f=0.1,_0x25b59e=0.4;
if(0x0==_0x45d568)return 0x0;
if(0x1==_0x45d568)return 0x1;
_0x25b59e||(_0x25b59e=0.3);
!_0x52d87f||0x1>_0x52d87f?(_0x52d87f=0x1,_0x5304e7=_0x25b59e/0x4):_0x5304e7=_0x25b59e/(0x2*Math['PI'])*Math['asin'](0x1/_0x52d87f);
return _0x52d87f*Math['pow'](0x2,-0xa*_0x45d568)*Math['sin'](0x2*(_0x45d568-_0x5304e7)*Math['PI']/_0x25b59e)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x45d0d7){
var _0x4b3606,_0x1c9011=0.1,_0x471261=0.4;
if(0x0==_0x45d0d7)return 0x0;
if(0x1==_0x45d0d7)return 0x1;
_0x471261||(_0x471261=0.3);
!_0x1c9011||0x1>_0x1c9011?(_0x1c9011=0x1,_0x4b3606=_0x471261/0x4):_0x4b3606=_0x471261/(0x2*Math['PI'])*Math['asin'](0x1/_0x1c9011);
return 0x1>(_0x45d0d7*=0x2)?-0.5*_0x1c9011*Math['pow'](0x2,0xa*(_0x45d0d7-=0x1))*Math['sin'](0x2*(_0x45d0d7-_0x4b3606)*Math['PI']/_0x471261):0.5*_0x1c9011*Math['pow'](0x2,-0xa*(_0x45d0d7-=0x1))*Math['sin'](0x2*(_0x45d0d7-_0x4b3606)*Math['PI']/_0x471261)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x4928aa){
return _0x4928aa*_0x4928aa*(2.70158*_0x4928aa-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x3a7f6b){
return(_0x3a7f6b-=0x1)*_0x3a7f6b*(2.70158*_0x3a7f6b+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x51165c){
return 0x1>(_0x51165c*=0x2)?0.5*_0x51165c*_0x51165c*(3.5949095*_0x51165c-2.5949095):0.5*((_0x51165c-=0x2)*_0x51165c*(3.5949095*_0x51165c+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x5b4287){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x5b4287);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x25c5b8){
return(_0x25c5b8/=0x1)<0x1/2.75?7.5625*_0x25c5b8*_0x25c5b8:_0x25c5b8<0x2/2.75?7.5625*(_0x25c5b8-=1.5/2.75)*_0x25c5b8+0.75:_0x25c5b8<2.5/2.75?7.5625*(_0x25c5b8-=2.25/2.75)*_0x25c5b8+0.9375:7.5625*(_0x25c5b8-=2.625/2.75)*_0x25c5b8+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x4aa3fb){
return 0.5>_0x4aa3fb?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x4aa3fb):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x4aa3fb-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x192c3d,_0x2c28b4){
var _0xef64b7=_0x192c3d['length']-0x1,_0x368304=_0xef64b7*_0x2c28b4,_0x39b58e=Math['floor'](_0x368304),_0x1f8bfc=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x2c28b4?_0x1f8bfc(_0x192c3d[0x0],_0x192c3d[0x1],_0x368304):0x1<_0x2c28b4?_0x1f8bfc(_0x192c3d[_0xef64b7],_0x192c3d[_0xef64b7-0x1],_0xef64b7-_0x368304):_0x1f8bfc(_0x192c3d[_0x39b58e],_0x192c3d[_0x39b58e+0x1>_0xef64b7?_0xef64b7:_0x39b58e+0x1],_0x368304-_0x39b58e);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x3e601f){
this['standing']=!0x1;
_0x3e601f['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x3e601f['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3e601f['collision']['slope']){
var _0x5f13b0=_0x3e601f['collision']['slope'];
if(0x0<this['bounciness']){
var _0x3a1f09=this['vel']['x']*_0x5f13b0['nx']+this['vel']['y']*_0x5f13b0['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5f13b0['nx']*_0x3a1f09)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x5f13b0['ny']*_0x3a1f09)*this['bounciness'];

}else _0x3a1f09=(this['vel']['x']*_0x5f13b0['x']+this['vel']['y']*_0x5f13b0['y'])/(_0x5f13b0['x']*_0x5f13b0['x']+_0x5f13b0['y']*_0x5f13b0['y']),this['vel']['x']=_0x5f13b0['x']*_0x3a1f09,this['vel']['y']=_0x5f13b0['y']*_0x3a1f09,_0x5f13b0=Math['atan2'](_0x5f13b0['x'],_0x5f13b0['y']),_0x5f13b0>this['slopeStanding']['min']&&_0x5f13b0<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x3e601f['pos']['x'];
this['pos']['y']=_0x3e601f['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1ebb9f){
for(var _0x1017f1=0x0;
_0x1017f1<this['length'];
++_0x1017f1)if(this[_0x1017f1]===_0x1ebb9f)return _0x1017f1;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x291352){
this['_tweens']['push'](_0x291352);

},'remove':function(_0x54c4af){
_0x54c4af=this['_tweens']['indexOf'](_0x54c4af);
-0x1!==_0x54c4af&&this['_tweens']['splice'](_0x54c4af,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x3a3b84=0x0,_0xfe0516=null;
_0x3a3b84<this['_tweens']['length'];
)_0xfe0516=this['_tweens'][_0x3a3b84],_0xfe0516['_isPlaying']&&(this['_systemPausedTweens']['push'](_0xfe0516),_0xfe0516['pause']()),_0x3a3b84++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x12f0a5=0x0;
_0x12f0a5<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x12f0a5]['resume'](),_0x12f0a5++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x17090b,_0x5275f0){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x529b23=0x0;
for(_0x17090b=void 0x0!==_0x17090b?_0x17090b:ig['game']['tweens']['now']();
_0x529b23<this['_tweens']['length'];
)this['_tweens'][_0x529b23]['update'](_0x17090b)||_0x5275f0?_0x529b23++:this['_tweens']['splice'](_0x529b23,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x36246f){
this['_object']=_0x36246f;

},'to':function(_0x5afd72,_0x1bc2eb){
this['_valuesEnd']=_0x5afd72;
void 0x0!==_0x1bc2eb&&(this['_duration']=_0x1bc2eb);
return this;

},'start':function(_0x509573){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x509573?_0x509573:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x273a99 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x273a99]instanceof Array){
if(0x0===this['_valuesEnd'][_0x273a99]['length'])continue;
this['_valuesEnd'][_0x273a99]=[this['_object'][_0x273a99]]['concat'](this['_valuesEnd'][_0x273a99]);

}void 0x0!==this['_object'][_0x273a99]&&(this['_valuesStart'][_0x273a99]=this['_object'][_0x273a99],!0x1===this['_valuesStart'][_0x273a99]instanceof Array&&(this['_valuesStart'][_0x273a99]*=0x1),this['_valuesStartRepeat'][_0x273a99]=this['_valuesStart'][_0x273a99]||0x0);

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
var _0x2ffd72=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x2ffd72;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x1c7afe=0x0,_0x50610f=this['_chainedTweens']['length'];
_0x1c7afe<_0x50610f;
_0x1c7afe++)this['_chainedTweens'][_0x1c7afe]['stop']();

},'delay':function(_0x3d5397){
this['_delayTime']=_0x3d5397;
return this;

},'repeat':function(_0x448143){
this['_repeat']=_0x448143;
return this;

},'repeatDelay':function(_0x5a1408){
this['_repeatDelayTime']=_0x5a1408;
return this;

},'yoyo':function(_0x243a60){
this['_yoyo']=_0x243a60;
return this;

},'easing':function(_0x597dc0){
this['_easingFunction']=_0x597dc0;
return this;

},'interpolation':function(_0x1597da){
this['_interpolationFunction']=_0x1597da;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x393d80){
this['_onStartCallback']=_0x393d80;
return this;

},'onUpdate':function(_0x1e6b8e){
this['_onUpdateCallback']=_0x1e6b8e;
return this;

},'onComplete':function(_0x52199c){
this['_onCompleteCallback']=_0x52199c;
return this;

},'onStop':function(_0x14aad4){
this['_onStopCallback']=_0x14aad4;
return this;

},'onPause':function(_0x373be1){
this['_onPauseCallback']=_0x373be1;
return this;

},'onResume':function(_0x2a0113){
this['_onResumeCallback']=_0x2a0113;
return this;

},'update':function(_0x46711f){
var _0x55d710,_0x739989,_0x326754;
if(_0x46711f<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x739989=(_0x46711f-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x739989=0x1<_0x739989?0x1:_0x739989;
_0x326754=this['_easingFunction'](_0x739989);
for(_0x55d710 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x55d710]){
var _0x21aced=this['_valuesStart'][_0x55d710]||0x0,_0x3be04e=this['_valuesEnd'][_0x55d710];
_0x3be04e instanceof Array?this['_object'][_0x55d710]=this['_interpolationFunction'](_0x3be04e,_0x326754):('string'===typeof _0x3be04e&&(_0x3be04e='+'===_0x3be04e['charAt'](0x0)||'-'===_0x3be04e['charAt'](0x0)?_0x21aced+parseFloat(_0x3be04e):parseFloat(_0x3be04e)),'number'===typeof _0x3be04e&&(this['_object'][_0x55d710]=_0x21aced+(_0x3be04e-_0x21aced)*_0x326754));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x326754);
if(0x1===_0x739989)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x55d710 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x55d710]&&(this['_valuesStartRepeat'][_0x55d710]=_valuesStartRepeat[_0x55d710]+parseFloat(_valuesEnd[_0x55d710])),this['_yoyo']&&(_0x739989=this['_valuesStartRepeat'][_0x55d710],this['_valuesStartRepeat'][_0x55d710]=this['_valuesEnd'][_0x55d710],this['_valuesEnd'][_0x55d710]=_0x739989),this['_valuesStart'][_0x55d710]=this['_valuesStartRepeat'][_0x55d710];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x46711f+this['_repeatDelayTime']:_0x46711f+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x46711f=0x0;
for(_0x55d710=this['_chainedTweens']['length'];
_0x46711f<_0x55d710;
_0x46711f++)this['_chainedTweens'][_0x46711f]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x56bcb4=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x2c2f5d,_0x2214b9){
var _0x48a861=_0x2c2f5d['length']-0x1,_0x1566ce=_0x48a861*_0x2214b9,_0x351088=Math['floor'](_0x1566ce),_0x3524cd=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x2214b9?_0x3524cd(_0x2c2f5d[0x0],_0x2c2f5d[0x1],_0x1566ce):0x1<_0x2214b9?_0x3524cd(_0x2c2f5d[_0x48a861],_0x2c2f5d[_0x48a861-0x1],_0x48a861-_0x1566ce):_0x3524cd(_0x2c2f5d[_0x351088],_0x2c2f5d[_0x351088+0x1>_0x48a861?_0x48a861:_0x351088+0x1],_0x1566ce-_0x351088);

},'Bezier':function(_0x1dbd3f,_0x32b80a){
for(var _0x16f25e=0x0,_0x15aa49=_0x1dbd3f['length']-0x1,_0x11ff1e=Math['pow'],_0x446e24=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x531332=0x0;
_0x531332<=_0x15aa49;
_0x531332++)_0x16f25e+=_0x11ff1e(0x1-_0x32b80a,_0x15aa49-_0x531332)*_0x11ff1e(_0x32b80a,_0x531332)*_0x1dbd3f[_0x531332]*_0x446e24(_0x15aa49,_0x531332);
return _0x16f25e;

},'CatmullRom':function(_0x564b42,_0x9a1a43){
var _0x41a48c=_0x564b42['length']-0x1,_0x340b79=_0x41a48c*_0x9a1a43,_0x435f98=Math['floor'](_0x340b79),_0xb2d081=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x564b42[0x0]===_0x564b42[_0x41a48c]?(0x0>_0x9a1a43&&(_0x435f98=Math['floor'](_0x340b79=_0x41a48c*(0x1+_0x9a1a43))),_0xb2d081(_0x564b42[(_0x435f98-0x1+_0x41a48c)%_0x41a48c],_0x564b42[_0x435f98],_0x564b42[(_0x435f98+0x1)%_0x41a48c],_0x564b42[(_0x435f98+0x2)%_0x41a48c],_0x340b79-_0x435f98)):0x0>_0x9a1a43?_0x564b42[0x0]-(_0xb2d081(_0x564b42[0x0],_0x564b42[0x0],_0x564b42[0x1],_0x564b42[0x1],-_0x340b79)-_0x564b42[0x0]):0x1<_0x9a1a43?_0x564b42[_0x41a48c]-(_0xb2d081(_0x564b42[_0x41a48c],_0x564b42[_0x41a48c],_0x564b42[_0x41a48c-0x1],_0x564b42[_0x41a48c-0x1],_0x340b79-_0x41a48c)-_0x564b42[_0x41a48c]):_0xb2d081(_0x564b42[_0x435f98?_0x435f98-0x1:0x0],_0x564b42[_0x435f98],_0x564b42[_0x41a48c<_0x435f98+0x1?_0x41a48c:_0x435f98+0x1],_0x564b42[_0x41a48c<_0x435f98+0x2?_0x41a48c:_0x435f98+0x2],_0x340b79-_0x435f98);

},'Utils':{
'Linear':function(_0x48dcc9,_0x37a9d9,_0x595e0d){
return(_0x37a9d9-_0x48dcc9)*_0x595e0d+_0x48dcc9;

},'Bernstein':function(_0x11dc51,_0x216c73){
var _0x2798bc=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x2798bc(_0x11dc51)/_0x2798bc(_0x216c73)/_0x2798bc(_0x11dc51-_0x216c73);

},'Factorial':function(_0x1cf76a){
var _0x3800d8=0x1;
if(_0x56bcb4[_0x1cf76a])return _0x56bcb4[_0x1cf76a];
for(var _0x351f47=_0x1cf76a;
0x1<_0x351f47;
_0x351f47--)_0x3800d8*=_0x351f47;
return _0x56bcb4[_0x1cf76a]=_0x3800d8;

},'CatmullRom':function(_0x5f16e8,_0x2e4cb8,_0x1829e7,_0x313599,_0x179697){
_0x5f16e8=0.5*(_0x1829e7-_0x5f16e8);
_0x313599=0.5*(_0x313599-_0x2e4cb8);
var _0x29e0c1=_0x179697*_0x179697;
return(0x2*_0x2e4cb8-0x2*_0x1829e7+_0x5f16e8+_0x313599)*_0x179697*_0x29e0c1+(-0x3*_0x2e4cb8+0x3*_0x1829e7-0x2*_0x5f16e8-_0x313599)*_0x29e0c1+_0x5f16e8*_0x179697+_0x2e4cb8;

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

}var _0x47f1d7=getQueryVariable('webview');
if(_0x47f1d7)switch(_0x47f1d7){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x47f1d7=getQueryVariable('debug'))switch(_0x47f1d7){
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
'init':function(_0x620dd2,_0x50a1a8){
this['game']=_0x620dd2;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x50a1a8);

},'loadLevel':function(_0x2061a8){
for(var _0x36b0d5 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x2232b3=ig['domHandler']['getElementById']('#'+_0x36b0d5);
ig['domHandler']['hide'](_0x2232b3);

}this['currentLevel']=_0x2061a8;
this['game']['loadLevel'](this['levels'][_0x2061a8]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x4372f2){
this['currentLevel']=_0x4372f2;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x4372f2]);
return!0x0;

},'append':function(_0x62cc55){
newLevels=[];
return'object'===typeof _0x62cc55?(_0x62cc55['constructor']===[]['constructor']?newLevels=_0x62cc55:newLevels[0x0]=_0x62cc55,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x4fc2bc){
var _0x173c75=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x4fc2bc&&(_0x173c75=i);
return 0x0<=_0x173c75?this['loadLevel'](_0x173c75):!0x1;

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

},'isSet':function(_0x2b857c){
return null!==this['get'](_0x2b857c);

},'initUnset':function(_0x2bc59,_0x1d480b){
null===this['get'](_0x2bc59)&&this['set'](_0x2bc59,_0x1d480b);

},'get':function(_0x22055c){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x22055c));

}catch(_0x16f6f6){
return window['localStorage']['getItem'](_0x22055c);

}
},'getInt':function(_0x1144fa){
return~~this['get'](_0x1144fa);

},'getFloat':function(_0x135982){
return parseFloat(this['get'](_0x135982));

},'getBool':function(_0x36953d){
return!!this['get'](_0x36953d);

},'key':function(_0x3e0875){
return this['isCapable']()?window['localStorage']['key'](_0x3e0875):null;

},'set':function(_0x18d111,_0x23b1bb){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x18d111,JSON['stringify'](_0x23b1bb));

}catch(_0x56309c){
console['log'](_0x56309c);

}
},'setHighest':function(_0xd5bd91,_0x394bb1){
_0x394bb1>this['getFloat'](_0xd5bd91)&&this['set'](_0xd5bd91,_0x394bb1);

},'remove':function(_0x555eb7){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x555eb7);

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

}catch(_0xaa8e82){

}
},'requestFullscreen':function(){
var _0x137d05=document['documentElement'];
_0x137d05['requestFullscreen']?_0x137d05['requestFullscreen']():_0x137d05['webkitRequestFullscreen']?_0x137d05['webkitRequestFullscreen']():_0x137d05['mozRequestFullScreen']?_0x137d05['mozRequestFullScreen']():_0x137d05['msRequestFullscreen']?_0x137d05['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x35712b){
var _0x571a2e=ig['Fullscreen']['divs'],_0x48f248;
for(_0x48f248 in _0x571a2e)_0x571a2e=ig['domHandler']['getElementById']('#'+_0x48f248),ig['domHandler']['hide'](_0x571a2e);
return this['parent'](_0x35712b);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x416236=ig['Fullscreen']['divs'],_0x5df973;
for(_0x5df973 in _0x416236){
var _0xf4ef98=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x5c9f76=ig['domHandler']['getElementById']('#'+_0x5df973),_0x31dce2=_0x416236[_0x5df973]['entity_pos_x'],_0x2d59df=_0x416236[_0x5df973]['entity_pos_y'],_0x3111aa=_0x416236[_0x5df973]['width'],_0x3bfbc6=_0x416236[_0x5df973]['height'],_0x42f982=ig['domHandler']['getElementById']('#canvas'),_0x42f982=ig['domHandler']['getOffsets'](_0x42f982);
ig['domHandler']['css'](_0x5c9f76,{
'float':'left','position':'absolute','left':Math['floor'](_0x42f982['left']+_0x31dce2*_0xf4ef98)+'px','top':Math['floor'](_0x42f982['top']+_0x2d59df*_0xf4ef98)+'px','width':Math['floor'](_0x3111aa*_0xf4ef98)+'px','height':Math['floor'](_0x3bfbc6*_0xf4ef98)+'px','z-index':0x3
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x24dd85,_0x5c928c,_0x3ca630){
this['parent'](_0x24dd85,_0x5c928c,_0x3ca630);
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
var _0xa1720b=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xa1720b?(ig['domHandler']['show'](_0xa1720b),ig['domHandler']['attr'](_0xa1720b,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0xdad38b,_0x5ea383){
_0xdad38b=this['pos']['x'];
_0x5ea383=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0xdad38b&&this['prevPos']['y']===_0x5ea383)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0xdad38b,this['prevPos']['y']=_0x5ea383);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x271ac8=this['identifier'],_0x4f8d9e=this['invisImagePath'],_0x3b185f=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3b185f,'id',_0x271ac8);
ig['domHandler']['attr'](_0x3b185f,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x346d46=ig['domHandler']['create']('a'),_0x139f4a=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x139f4a,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x139f4a,'src',_0x4f8d9e);
_0x4f8d9e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x2e9e66=ig['domHandler']['getElementById']('#canvas'),_0x2e9e66=ig['domHandler']['getOffsets'](_0x2e9e66),_0x5d4e43=_0x2e9e66['left'],_0xb182e2=_0x2e9e66['top'];
console['log'](_0x2e9e66['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x2e9e66=Math['floor'](_0x5d4e43+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xb182e2=Math['floor'](_0xb182e2+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5d4e43=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4f8d9e=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x2e9e66=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xb182e2=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5d4e43=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4f8d9e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x2e9e66=ig['domHandler']['getElementById']('#canvas'),_0x2e9e66=ig['domHandler']['getOffsets'](_0x2e9e66),_0x5d4e43=_0x2e9e66['left'],_0xb182e2=_0x2e9e66['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x2e9e66=Math['floor'](_0x5d4e43+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xb182e2=Math['floor'](_0xb182e2+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5d4e43=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4f8d9e=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x2e9e66=Math['floor'](_0x5d4e43+this['pos']['x']*_0x4f8d9e)+'px',_0xb182e2=Math['floor'](_0xb182e2+this['pos']['y']*_0x4f8d9e)+'px',_0x5d4e43=Math['floor'](this['size']['x']*_0x4f8d9e)+'px',_0x4f8d9e=Math['floor'](this['size']['y']*_0x4f8d9e)+'px');
ig['domHandler']['css'](_0x3b185f,{
'float':'left','position':'absolute','left':_0x2e9e66,'top':_0xb182e2,'width':_0x5d4e43,'height':_0x4f8d9e,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x3b185f,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x346d46,_0x139f4a);
ig['domHandler']['appendChild'](_0x3b185f,_0x346d46);
ig['domHandler']['appendToBody'](_0x3b185f);
ig['Fullscreen']['divs'][_0x271ac8]={

};
ig['Fullscreen']['divs'][_0x271ac8]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x271ac8]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x271ac8]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x271ac8]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-storage')['requires']('impact.game','plugins.io.storage-manager')['defines'](function(){
ig['Game']['inject']({
'loadAll':function(){
var _0x3d0656=this['storage']['get'](this['storageName']);
if(null===_0x3d0656||'undefined'===typeof _0x3d0656)_0x3d0656=this['initData']();
else{
try{
var _0x577b25=LZString['decompressFromUTF16'](_0x3d0656),_0x577b25=JSON['parse'](atob(_0x577b25));

}catch(_0x42ecc5){
_0x577b25=this['initData']();

}_0x3d0656=_0x577b25;

}for(var _0x6deb23 in _0x3d0656)this['sessionData'][_0x6deb23]=_0x3d0656[_0x6deb23];
this['saveAll']();

},'saveAll':function(){
var _0x506546=btoa(JSON['stringify'](this['sessionData'])),_0x506546=LZString['compressToUTF16'](_0x506546);
this['storage']['set'](this['storageName'],_0x506546);

},'load':function(_0x134e7b){
var _0x30eed1=this['storage']['get'](this['storageName']);
try{
var _0x404b6=LZString['decompressFromUTF16'](_0x30eed1),_0x404b6=JSON['parse'](atob(_0x404b6));

}catch(_0xef1f55){
_0x404b6=this['initData']();

}this['sessionData'][_0x134e7b]=_0x404b6[_0x134e7b];

},'save':function(_0x5cb2cf,_0x1a3a0c){
var _0x17fe0a=this['storage']['get'](this['storageName']);
try{
var _0x1f6583=LZString['decompressFromUTF16'](_0x17fe0a),_0x1f6583=JSON['parse'](atob(_0x1f6583));

}catch(_0x30c2db){
_0x1f6583=this['initData']();

}_0x17fe0a=_0x1f6583;
_0x17fe0a[_0x5cb2cf]=_0x1a3a0c;
_0x17fe0a=btoa(JSON['stringify'](_0x17fe0a));
_0x17fe0a=LZString['compressToUTF16'](_0x17fe0a);
this['storage']['set'](this['storageName'],_0x17fe0a);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.random-generator')['defines'](function(){
ig['RandomGenerator']=ig['Class']['extend']({
'init':function(_0x4242a3){
'undefined'===typeof _0x4242a3&&(_0x4242a3=[]);
this['c']=0x1;
this['s2']=this['s1']=this['s0']=0x0;
this['sow'](_0x4242a3);

},'sow':function(_0x271d52){
this['s0']=this['hash']('\x20');
this['s1']=this['hash'](this['s0']);
this['s2']=this['hash'](this['s1']);
this['c']=0x1;
if(_0x271d52)for(var _0x1ebf81=0x0;
_0x1ebf81<_0x271d52['length']&&null!=_0x271d52[_0x1ebf81];
_0x1ebf81++){
var _0x408c4f=_0x271d52[_0x1ebf81];
this['s0']-=this['hash'](_0x408c4f);
this['s0']+=~~(0x0>this['s0']);
this['s1']-=this['hash'](_0x408c4f);
this['s1']+=~~(0x0>this['s1']);
this['s2']-=this['hash'](_0x408c4f);
this['s2']+=~~(0x0>this['s2']);

}
},'rnd':function(){
var _0x4d1a42=0x1fea77*this['s0']+2.3283064365386963e-10*this['c'];
this['c']=_0x4d1a42|0x0;
this['s0']=this['s1'];
this['s1']=this['s2'];
return this['s2']=_0x4d1a42-this['c'];

},'hash':function(_0x3ac9c1){
var _0x41b104,_0x25061b,_0x3d4265;
_0x3d4265=0xefc8249d;
_0x3ac9c1=_0x3ac9c1['toString']();
for(_0x25061b=0x0;
_0x25061b<_0x3ac9c1['length'];
_0x25061b++)_0x3d4265+=_0x3ac9c1['charCodeAt'](_0x25061b),_0x41b104=0.02519603282416938*_0x3d4265,_0x3d4265=_0x41b104>>>0x0,_0x41b104-=_0x3d4265,_0x41b104*=_0x3d4265,_0x3d4265=_0x41b104>>>0x0,_0x41b104-=_0x3d4265,_0x3d4265+=0x100000000*_0x41b104;
return 2.3283064365386963e-10*(_0x3d4265>>>0x0);

},'frac':function(){
return this['rnd']['apply'](this)+1.1102230246251565e-16*(0x200000*this['rnd']['apply'](this)|0x0);

},'realInRange':function(_0x59e79e,_0x659b1){
return this['frac']()*(_0x659b1-_0x59e79e)+_0x59e79e;

},'integerInRange':function(_0x3f07ba,_0x193bd5){
return Math['floor'](this['realInRange'](0x0,_0x193bd5-_0x3f07ba+0x1)+_0x3f07ba);

},'pick':function(_0x220819){
var _0x5b1f10=this['integerInRange'](0x0,_0x220819['length']-0x1);
return _0x220819[_0x5b1f10];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.math-collection')['defines'](function(){
ig['MathCollection']=ig['Class']['extend']({
'DEG_TO_RAD':Math['PI']/0xb4,'RAD_TO_DEG':0xb4/Math['PI'],'degToRad':function(_0x44dd38){
return _0x44dd38*this['DEG_TO_RAD'];

},'radToDeg':function(_0x8914a9){
return _0x8914a9*this['RAD_TO_DEG'];

},'angleBetween':function(_0x317d44,_0x241f0d,_0x3f54fb,_0x45fa1a){
return Math['atan2'](_0x45fa1a-_0x241f0d,_0x3f54fb-_0x317d44);

},'angleBetweenPoints':function(_0x3e6c2e,_0x36abcf){
return this['angleBetween'](_0x3e6c2e['x'],_0x3e6c2e['y'],_0x36abcf['x'],_0x36abcf['y']);

},'distance':function(_0x524eb9,_0x58814e,_0x4f7334,_0x251965){
_0x524eb9-=_0x4f7334;
_0x58814e-=_0x251965;
return Math['sqrt'](_0x524eb9*_0x524eb9+_0x58814e*_0x58814e);

},'rectContains':function(_0x29d78b,_0xfe92c2,_0x4f76fd){
return 0x0>=_0x29d78b['width']||0x0>=_0x29d78b['height']?!0x1:_0xfe92c2>=_0x29d78b['x']&&_0xfe92c2<_0x29d78b['right']&&_0x4f76fd>=_0x29d78b['y']&&_0x4f76fd<_0x29d78b['bottom'];

},'rectIntersects':function(_0x11a3a0,_0xaaf3ca){
return 0x0>=_0x11a3a0['width']||0x0>=_0x11a3a0['height']||0x0>=_0xaaf3ca['width']||0x0>=_0xaaf3ca['height']?!0x1:!(_0x11a3a0['right']<_0xaaf3ca['x']||_0x11a3a0['bottom']<_0xaaf3ca['y']||_0x11a3a0['x']>_0xaaf3ca['right']||_0x11a3a0['y']>_0xaaf3ca['bottom']);

},'polygonContains':function(_0x36d7c3,_0x54f000,_0x8cf439){
for(var _0x847e00=!0x1,_0x9bfee1=-0x1,_0x556425=_0x36d7c3['points']['length']-0x1;
++_0x9bfee1<_0x36d7c3['points']['length'];
_0x556425=_0x9bfee1){
var _0x4566c1=_0x36d7c3['points'][_0x9bfee1]['x'],_0x461d6a=_0x36d7c3['points'][_0x9bfee1]['y'],_0x8b54bd=_0x36d7c3['points'][_0x556425]['x'],_0x556425=_0x36d7c3['points'][_0x556425]['y'];
if((_0x461d6a<=_0x8cf439&&_0x8cf439<_0x556425||_0x556425<=_0x8cf439&&_0x8cf439<_0x461d6a)&&_0x54f000<(_0x8b54bd-_0x4566c1)*(_0x8cf439-_0x461d6a)/(_0x556425-_0x461d6a)+_0x4566c1)_0x847e00=!_0x847e00;

}return _0x847e00;

},'circleContains':function(_0x5a2811,_0x2ec010,_0xa7ab73){
return 0x0<_0x5a2811['radius']&&_0x2ec010>=_0x5a2811['left']&&_0x2ec010<=_0x5a2811['right']&&_0xa7ab73>=_0x5a2811['top']&&_0xa7ab73<=_0x5a2811['bottom']?(_0x5a2811['x']-_0x2ec010)*(_0x5a2811['x']-_0x2ec010)+(_0x5a2811['y']-_0xa7ab73)*(_0x5a2811['y']-_0xa7ab73)<=_0x5a2811['radius']*_0x5a2811['radius']:!0x1;

},'catmullRom':function(_0x58cc25,_0x5329b8,_0x27ebb6,_0x59378e,_0x1b9fd0){
_0x58cc25=0.5*(_0x27ebb6-_0x58cc25);
_0x59378e=0.5*(_0x59378e-_0x5329b8);
var _0x5a6064=_0x1b9fd0*_0x1b9fd0;
return(0x2*_0x5329b8-0x2*_0x27ebb6+_0x58cc25+_0x59378e)*_0x1b9fd0*_0x5a6064+(-0x3*_0x5329b8+0x3*_0x27ebb6-0x2*_0x58cc25-_0x59378e)*_0x5a6064+_0x58cc25*_0x1b9fd0+_0x5329b8;

},'catmullRomInterpolation':function(_0x4bdd5d,_0x5a1827){
var _0x597723=_0x4bdd5d['length']-0x1,_0x5d375b=_0x597723*_0x5a1827,_0x11d93b=Math['floor'](_0x5d375b);
return _0x4bdd5d[0x0]===_0x4bdd5d[_0x597723]?(0x0>_0x5a1827&&(_0x11d93b=Math['floor'](_0x5d375b=_0x597723*(0x1+_0x5a1827))),this['catmullRom'](_0x4bdd5d[(_0x11d93b-0x1+_0x597723)%_0x597723],_0x4bdd5d[_0x11d93b],_0x4bdd5d[(_0x11d93b+0x1)%_0x597723],_0x4bdd5d[(_0x11d93b+0x2)%_0x597723],_0x5d375b-_0x11d93b)):0x0>_0x5a1827?_0x4bdd5d[0x0]-(this['catmullRom'](_0x4bdd5d[0x0],_0x4bdd5d[0x0],_0x4bdd5d[0x1],_0x4bdd5d[0x1],-_0x5d375b)-_0x4bdd5d[0x0]):0x1<_0x5a1827?_0x4bdd5d[_0x597723]-(this['catmullRom'](_0x4bdd5d[_0x597723],_0x4bdd5d[_0x597723],_0x4bdd5d[_0x597723-0x1],_0x4bdd5d[_0x597723-0x1],_0x5d375b-_0x597723)-_0x4bdd5d[_0x597723]):this['catmullRom'](_0x4bdd5d[_0x11d93b?_0x11d93b-0x1:0x0],_0x4bdd5d[_0x11d93b],_0x4bdd5d[_0x597723<_0x11d93b+0x1?_0x597723:_0x11d93b+0x1],_0x4bdd5d[_0x597723<_0x11d93b+0x2?_0x597723:_0x11d93b+0x2],_0x5d375b-_0x11d93b);

},'factorial':function(_0x41b810){
if(0x0===_0x41b810)return 0x1;
for(var _0x14ce99=_0x41b810;
--_0x41b810;
)_0x14ce99*=_0x41b810;
return _0x14ce99;

},'bernstein':function(_0xb6e041,_0xa01de){
return this['factorial'](_0xb6e041)/this['factorial'](_0xa01de)/this['factorial'](_0xb6e041-_0xa01de);

},'bezierInterpolation':function(_0x2e85bc,_0x48da34){
for(var _0x3b722e=0x0,_0x24f388=_0x2e85bc['length']-0x1,_0x8104e9=0x0;
_0x8104e9<=_0x24f388;
_0x8104e9++)_0x3b722e+=Math['pow'](0x1-_0x48da34,_0x24f388-_0x8104e9)*Math['pow'](_0x48da34,_0x8104e9)*_0x2e85bc[_0x8104e9]*this['bernstein'](_0x24f388,_0x8104e9);
return _0x3b722e;

},'linear':function(_0x539daa,_0x257b1d,_0x37622b){
return(_0x257b1d-_0x539daa)*_0x37622b+_0x539daa;

},'linearInterpolation':function(_0x2c2b4a,_0x4161b1){
var _0xc71083=_0x2c2b4a['length']-0x1,_0x2aaf6f=_0xc71083*_0x4161b1,_0x5569c5=Math['floor'](_0x2aaf6f);
return 0x0>_0x4161b1?this['linear'](_0x2c2b4a[0x0],_0x2c2b4a[0x1],_0x2aaf6f):0x1<_0x4161b1?this['linear'](_0x2c2b4a[_0xc71083],_0x2c2b4a[_0xc71083-0x1],_0xc71083-_0x2aaf6f):this['linear'](_0x2c2b4a[_0x5569c5],_0x2c2b4a[_0x5569c5+0x1>_0xc71083?_0xc71083:_0x5569c5+0x1],_0x2aaf6f-_0x5569c5);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-debug')['defines'](function(){
ig['CustomDebug']=ig['Class']['extend']({
'init':function(){

},'rect':function(_0x576b17,_0x56d30c,_0x5ce9f6,_0x37bcd7){
var _0x2c3a14=ig['system']['context'];
_0x2c3a14['save']();
_0x2c3a14['globalAlpha']=_0x5ce9f6;
_0x37bcd7&&(_0x2c3a14['strokeStyle']=_0x37bcd7['fill'],_0x2c3a14['lineWidth']=_0x37bcd7['lineWidth'],_0x2c3a14['strokeRect'](_0x576b17['x'],_0x576b17['y'],_0x576b17['width'],_0x576b17['height']));
_0x2c3a14['fillStyle']=_0x56d30c;
_0x2c3a14['fillRect'](_0x576b17['x'],_0x576b17['y'],_0x576b17['width'],_0x576b17['height']);
_0x2c3a14['restore']();

},'circle':function(_0x445544,_0x3ecc04,_0x29b07b,_0x1d88ec){
var _0x2c2f48=ig['system']['context'];
_0x2c2f48['save']();
_0x2c2f48['globalAlpha']=_0x29b07b;
_0x2c2f48['beginPath']();
_0x2c2f48['arc'](_0x445544['x'],_0x445544['y'],_0x445544['radius'],0x0,0x2*Math['PI'],!0x1);
_0x1d88ec&&(ctx['strokeStyle']=_0x1d88ec['fill'],ctx['lineWidth']=_0x1d88ec['lineWidth'],ctx['stroke']());
_0x2c2f48['fillStyle']=_0x3ecc04;
_0x2c2f48['fill']();
_0x2c2f48['restore']();

},'polygon':function(_0x5e3fd9,_0x570d3a,_0xfbeabd,_0x46fc6a){
if(_0x5e3fd9['points']&&0x0!=_0x5e3fd9['points']['length']){
var _0x446d87=ig['system']['context'];
_0x446d87['save']();
_0x446d87['globalAlpha']=_0xfbeabd;
_0x446d87['beginPath']();
_0xfbeabd=_0x5e3fd9['points'][0x0];
_0x446d87['moveTo'](_0xfbeabd['x'],_0xfbeabd['y']);
_0x5e3fd9=_0x5e3fd9['points'];
for(var _0x18f261=0x1;
_0x18f261<_0x5e3fd9['length'];
_0x18f261++)_0xfbeabd=_0x5e3fd9[_0x18f261],_0x446d87['lineTo'](_0xfbeabd['x'],_0xfbeabd['y']);
_0x446d87['closePath']();
_0x46fc6a&&(_0x446d87['strokeStyle']=_0x46fc6a['fill'],_0x446d87['lineWidth']=_0x46fc6a['lineWidth'],_0x446d87['stroke']());
_0x446d87['fillStyle']=_0x570d3a;
_0x446d87['fill']();
_0x446d87['restore']();

}
},'satPolygon':function(_0x2fa225,_0x531f9e,_0x25862b,_0x3d42f3){
var _0x149c78=ig['system']['context'];
_0x149c78['save']();
_0x149c78['globalAlpha']=_0x25862b;
_0x149c78['beginPath']();
_0x25862b=_0x2fa225['pointList'][0x0];
_0x149c78['moveTo'](_0x25862b['x'],_0x25862b['y']);
_0x2fa225=_0x2fa225['pointList'];
for(var _0x3f1876=0x1;
_0x3f1876<_0x2fa225['length'];
_0x3f1876++)_0x25862b=_0x2fa225[_0x3f1876],_0x149c78['lineTo'](_0x25862b['x'],_0x25862b['y']);
_0x149c78['closePath']();
_0x3d42f3&&(_0x149c78['strokeStyle']=_0x3d42f3['fill'],_0x149c78['lineWidth']=_0x3d42f3['lineWidth'],_0x149c78['stroke']());
_0x149c78['fillStyle']=_0x531f9e;
_0x149c78['fill']();
_0x149c78['restore']();

},'satCircle':function(_0x575e0b,_0x220812,_0x4ae0b5,_0x410622){
var _0x3e1e53=ig['system']['context'];
_0x3e1e53['save']();
_0x3e1e53['globalAlpha']=_0x4ae0b5;
_0x3e1e53['beginPath']();
_0x3e1e53['arc'](_0x575e0b['center']['x'],_0x575e0b['center']['y'],_0x575e0b['radius'],0x0,0x2*Math['PI'],!0x1);
_0x410622&&(ctx['strokeStyle']=_0x410622['fill'],ctx['lineWidth']=_0x410622['lineWidth'],ctx['stroke']());
_0x3e1e53['fillStyle']=_0x220812;
_0x3e1e53['fill']();
_0x3e1e53['restore']();

},'roundRect':function(_0x1e0ad0,_0x293d8a,_0x155616,_0x492380){
var _0x323e77=ig['system']['context'];
_0x323e77['save']();
_0x323e77['beginPath']();
_0x323e77['moveTo'](_0x1e0ad0['x']+_0x1e0ad0['radius'],_0x1e0ad0['y']);
_0x323e77['lineTo'](_0x1e0ad0['x']+_0x1e0ad0['width']-_0x1e0ad0['radius'],_0x1e0ad0['y']);
_0x323e77['quadraticCurveTo'](_0x1e0ad0['x']+_0x1e0ad0['width'],_0x1e0ad0['y'],_0x1e0ad0['x']+_0x1e0ad0['width'],_0x1e0ad0['y']+_0x1e0ad0['radius']);
_0x323e77['lineTo'](_0x1e0ad0['x']+_0x1e0ad0['width'],_0x1e0ad0['y']+_0x1e0ad0['height']-_0x1e0ad0['radius']);
_0x323e77['quadraticCurveTo'](_0x1e0ad0['x']+_0x1e0ad0['width'],_0x1e0ad0['y']+_0x1e0ad0['height'],_0x1e0ad0['x']+_0x1e0ad0['width']-_0x1e0ad0['radius'],_0x1e0ad0['y']+_0x1e0ad0['height']);
_0x323e77['lineTo'](_0x1e0ad0['x']+_0x1e0ad0['radius'],_0x1e0ad0['y']+_0x1e0ad0['height']);
_0x323e77['quadraticCurveTo'](_0x1e0ad0['x'],_0x1e0ad0['y']+_0x1e0ad0['height'],_0x1e0ad0['x'],_0x1e0ad0['y']+_0x1e0ad0['height']-_0x1e0ad0['radius']);
_0x323e77['lineTo'](_0x1e0ad0['x'],_0x1e0ad0['y']+_0x1e0ad0['radius']);
_0x323e77['quadraticCurveTo'](_0x1e0ad0['x'],_0x1e0ad0['y'],_0x1e0ad0['x']+_0x1e0ad0['radius'],_0x1e0ad0['y']);
_0x323e77['closePath']();
_0x323e77['globalAlpha']=_0x155616;
_0x492380&&(_0x323e77['strokeStyle']=_0x492380['fill'],_0x323e77['lineWidth']=_0x492380['lineWidth'],_0x323e77['stroke']());
_0x323e77['fillStyle']=_0x293d8a;
_0x323e77['fill']();
_0x323e77['restore']();

},'halfCircleRect':function(_0x14a654,_0x32b61e,_0x2f25a7,_0x3d4560){
var _0x4182d0=ig['system']['context'];
_0x4182d0['save']();
_0x4182d0['beginPath']();
var _0x1fc27c=_0x14a654['x']+_0x14a654['radius']+_0x14a654['tipRad'],_0x17b8b9=_0x14a654['width']-0x2*_0x14a654['radius']-0x2*_0x14a654['tipRad'];
_0x4182d0['moveTo'](_0x1fc27c,_0x14a654['y']);
_0x4182d0['lineTo'](_0x1fc27c+_0x17b8b9,_0x14a654['y']);
var _0x49d91c=_0x14a654['x']+_0x14a654['width'],_0x58d223=_0x14a654['y']+_0x14a654['height']/0x2,_0x33e492=_0x1fc27c+_0x17b8b9+_0x14a654['tipRad'],_0x5751bc=_0x14a654['y'],_0x5198ca=ig['game']['math']['angleBetween'](_0x33e492,_0x5751bc,_0x49d91c,_0x58d223),_0x4f8ff9=_0x33e492+Math['cos'](_0x5198ca)*_0x14a654['tipRad'],_0x5198ca=_0x5751bc+Math['sin'](_0x5198ca)*_0x14a654['tipRad'];
_0x4182d0['quadraticCurveTo'](_0x33e492,_0x5751bc,_0x4f8ff9,_0x5198ca);
_0x5751bc=_0x14a654['y']+_0x14a654['height'];
_0x5198ca=ig['game']['math']['angleBetween'](_0x33e492,_0x5751bc,_0x49d91c,_0x58d223);
_0x4f8ff9=_0x33e492+Math['cos'](_0x5198ca)*_0x14a654['tipRad'];
_0x5198ca=_0x5751bc+Math['sin'](_0x5198ca)*_0x14a654['tipRad'];
_0x4182d0['quadraticCurveTo'](_0x49d91c,_0x58d223,_0x4f8ff9,_0x5198ca);
_0x4182d0['quadraticCurveTo'](_0x33e492,_0x5751bc,_0x1fc27c+_0x17b8b9,_0x14a654['y']+_0x14a654['height']);
_0x49d91c=_0x14a654['y']+_0x14a654['height'];
_0x4182d0['lineTo'](_0x1fc27c,_0x49d91c);
_0x17b8b9=_0x1fc27c-_0x14a654['tipRad'];
_0x5751bc=ig['game']['math']['angleBetween'](_0x17b8b9,_0x49d91c,_0x14a654['x'],_0x58d223);
_0x33e492=_0x17b8b9+Math['cos'](_0x5751bc)*_0x14a654['tipRad'];
_0x5751bc=_0x49d91c+Math['sin'](_0x5751bc)*_0x14a654['tipRad'];
_0x4182d0['quadraticCurveTo'](_0x17b8b9,_0x49d91c,_0x33e492,_0x5751bc);
_0x49d91c=_0x14a654['y'];
_0x5751bc=ig['game']['math']['angleBetween'](_0x17b8b9,_0x49d91c,_0x14a654['x'],_0x58d223);
_0x33e492=_0x17b8b9+Math['cos'](_0x5751bc)*_0x14a654['tipRad'];
_0x5751bc=_0x49d91c+Math['sin'](_0x5751bc)*_0x14a654['tipRad'];
_0x4182d0['quadraticCurveTo'](_0x14a654['x'],_0x58d223,_0x33e492,_0x5751bc);
_0x4182d0['quadraticCurveTo'](_0x17b8b9,_0x49d91c,_0x1fc27c,_0x14a654['y']);
_0x4182d0['globalAlpha']=_0x2f25a7;
_0x3d4560&&(_0x4182d0['strokeStyle']=_0x3d4560['fill'],_0x4182d0['lineWidth']=_0x3d4560['lineWidth'],_0x4182d0['stroke']());
_0x4182d0['fillStyle']=_0x32b61e;
_0x4182d0['fill']();
_0x4182d0['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-signal')['defines'](function(){
ig['AddSignal']=ig['Class']['extend']({
'init':function(_0x49987a){
this['events']=[];
this['bindObject']=_0x49987a;

},'add':function(_0x2a9bef,_0x1df97b){
if('function'!==typeof _0x2a9bef)throw'Argument\x20not\x20a\x20function';
this['events']['push'](_0x2a9bef['bind'](_0x1df97b));

},'dispatch':function(){
for(var _0x190e7a=0x0;
_0x190e7a<this['events']['length'];
_0x190e7a++)(0x0,this['events'][_0x190e7a])(this['bindObject']);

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

},'setTime':function(_0x298e1f){
this['_desiredFps']=_0x298e1f;
this['physicsElapsed']=0x1/_0x298e1f;
this['physicsElapsedMS']=0x3e8*this['physicsElapsed'];

},'update':function(){
var _0x495362=0x1/ ig['system']['tick'];
_0x495362!=this['_desiredFps']&&this['setTime'](_0x495362);

}
});
ig['TimeEvent']=ig['Class']['extend']({
'events':[],'add':function(_0x56b84e,_0xb47466,_0x860a43,_0x1223bf){
_0x56b84e={
'curTime':0x0,'duration':_0x56b84e,'callFunction':_0xb47466,'bindObject':null,'isLooping':_0x1223bf?_0x1223bf:!0x1,'timer':new ig['Timer'](),'loopCount':0x0,'isPaused':!0x1
};
_0x56b84e['callFunction']=new ig['AddSignal'](_0x56b84e);
_0x56b84e['callFunction']['add'](_0xb47466,_0x860a43);
_0x56b84e['bindObject']=_0x860a43;
this['events']['push'](_0x56b84e);
return _0x56b84e;

},'pauseAll':function(){
for(var _0xc206c4=0x0;
_0xc206c4<this['events']['length'];
_0xc206c4++)this['events'][_0xc206c4]['isPaused']=!0x0;

},'resumeAll':function(){
for(var _0x3962a6=0x0;
_0x3962a6<this['events']['length'];
_0x3962a6++){
var _0xb5f3b4=this['events'][_0x3962a6];
_0xb5f3b4['timer']=new ig['Timer']();
_0xb5f3b4['isPaused']=!0x1;

}
},'pause':function(_0x5e6add){
_0x5e6add['isPaused']=!0x0;

},'resume':function(_0x514893){
_0x514893['timer']=new ig['Timer']();
_0x514893['isPaused']=!0x1;

},'remove':function(_0x14b01c){
_0x14b01c=this['events']['indexOf'](_0x14b01c);
0x0>_0x14b01c||this['events']['splice'](_0x14b01c,0x1);

},'removeAll':function(){
this['events']=[];

},'updateEvent':function(_0x6f2806){
!_0x6f2806['isPaused']&&_0x6f2806['curTime']<_0x6f2806['duration']&&(_0x6f2806['curTime']+=0.001*ig['game']['customTime']['physicsElapsedMS'],_0x6f2806['curTime']>=_0x6f2806['duration']&&(_0x6f2806['callFunction']['dispatch'](),_0x6f2806['isLooping']?(_0x6f2806['curTime']=0x0,_0x6f2806['loopCount']++):this['remove'](_0x6f2806)));

},'update':function(){
for(var _0x9acf68=0x0;
_0x9acf68<this['events']['length'];
_0x9acf68++)this['updateEvent'](this['events'][_0x9acf68]);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.geometry')['defines'](function(){
ig['Geometry']=ig['Class']['extend']({
'rectangle':function(_0xa3c496,_0xe3e48d,_0x21dd83,_0x3ef348){
var _0x5d1734={
'x':0x0,'y':0x0,'width':0x0,'height':0x0,'right':0x0,'bottom':0x0,'halfWidth':0x0,'halfHeight':0x0
};
_0x5d1734['x']=_0xa3c496;
_0x5d1734['y']=_0xe3e48d;
_0x5d1734['width']=_0x21dd83;
_0x5d1734['height']=_0x3ef348;
_0x5d1734['right']=_0xa3c496+_0x21dd83;
_0x5d1734['bottom']=_0xe3e48d+_0x3ef348;
_0x5d1734['halfWidth']=0.5*_0x21dd83;
_0x5d1734['halfHeight']=0.5*_0x3ef348;
_0x5d1734['centerX']=_0x5d1734['x']+_0x5d1734['halfWidth'];
_0x5d1734['centerY']=_0x5d1734['y']+_0x5d1734['halfHeight'];
return _0x5d1734;

},'roundRect':function(_0x38a8ce,_0x52c88b,_0xf2dcdc,_0x21af0c,_0x33f5a1){
_0x38a8ce=this['rectangle'](_0x38a8ce,_0x52c88b,_0xf2dcdc,_0x21af0c);
_0x38a8ce['radius']=_0x33f5a1;
return _0x38a8ce;

},'halfCircleRect':function(_0x341658,_0x1dc8c4,_0x667fa,_0x43117f,_0x249498,_0x30201e){
_0x341658=this['rectangle'](_0x341658,_0x1dc8c4,_0x667fa,_0x43117f);
_0x341658['radius']=_0x249498;
_0x341658['tipRad']=_0x30201e;
return _0x341658;

},'circle':function(_0x49acaf,_0x33e5ff,_0x236f6a){
var _0x35d841={
'x':0x0,'y':0x0,'diameter':0x0,'radius':0x0,'right':0x0,'left':0x0,'top':0x0,'bottom':0x0
};
_0x35d841['x']=_0x49acaf;
_0x35d841['y']=_0x33e5ff;
_0x35d841['diameter']=_0x236f6a;
_0x35d841['radius']=0.5*_0x236f6a;
_0x35d841['left']=_0x49acaf-_0x35d841['radius'];
_0x35d841['right']=_0x49acaf+_0x35d841['radius'];
_0x35d841['top']=_0x33e5ff-_0x35d841['radius'];
_0x35d841['bottom']=_0x33e5ff+_0x35d841['radius'];
return _0x35d841;

},'polygon':function(_0x4f70c4){
var _0x491b55={
'points':[],'closed':!0x0
};
_0x491b55['points']=_0x4f70c4;
return _0x491b55;

}
});
ig['Polygon']=ig['Class']['extend']({
'points':[],'closed':!0x0,'init':function(_0x42765d){
this['points']=_0x42765d;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.world')['defines'](function(){
ig['World']={

};
ig['World']['globalPos']=function(_0x378c09){
var _0x1baded=_0x378c09['x'],_0x16f2fd=_0x378c09['y'];
return _0x378c09['groupParent']?ig['World']['parentPos'](_0x378c09['groupParent'],_0x1baded,_0x16f2fd):{
'x':_0x1baded,'y':_0x16f2fd
};

};
ig['World']['parentPos']=function(_0x125c5d,_0x24de53,_0x262b6e){
_0x24de53={
'x':_0x24de53?_0x24de53:0x0,'y':_0x262b6e?_0x262b6e:0x0
};
for(_0x262b6e=!0x1;
!_0x262b6e;
)_0x24de53=ig['World']['countPos'](_0x125c5d,_0x24de53),_0x125c5d['groupParent']?_0x125c5d=_0x125c5d['groupParent']:_0x262b6e=!0x0;
return _0x24de53;

};
ig['World']['countPos']=function(_0x43669a,_0x8a1ef6){
_0x8a1ef6['x']=_0x8a1ef6['x']*_0x43669a['scale']['x']+_0x43669a['x'];
_0x8a1ef6['y']=_0x8a1ef6['y']*_0x43669a['scale']['y']+_0x43669a['y'];
return ig['World']['checkPointRotate'](_0x43669a,_0x43669a['_rotation'],_0x8a1ef6);

};
ig['World']['checkPointRotate']=function(_0x1e728a,_0x3a34cd,_0x41d950){
var _0x5971ca=_0x1e728a['x'];
_0x1e728a=_0x1e728a['y'];
var _0x1ad761=_0x41d950['x'],_0xddee62=_0x41d950['y'];
_0x41d950=ig['game']['math']['distance'](_0x5971ca,_0x1e728a,_0x1ad761,_0xddee62);
_0x1ad761=ig['game']['math']['angleBetween'](_0x5971ca,_0x1e728a,_0x1ad761,_0xddee62);
_0xddee62={
'x':0x0,'y':0x0
};
_0xddee62['x']=_0x5971ca+_0x41d950*Math['cos'](_0x3a34cd+_0x1ad761);
_0xddee62['y']=_0x1e728a+_0x41d950*Math['sin'](_0x3a34cd+_0x1ad761);
return _0xddee62;

};
ig['World']['getBounds']=function(_0xd8bbf6){
for(var _0x45018f=_0xd8bbf6[0x0],_0x43a640=_0x45018f['x'],_0x5a6afd=_0x45018f['x'],_0x42b671=_0x45018f['y'],_0x45018f=_0x45018f['y'],_0x3504b9=0x0;
_0x3504b9<_0xd8bbf6['length'];
_0x3504b9++){
var _0x5802a9=_0xd8bbf6[_0x3504b9];
_0x5802a9['x']<_0x43a640&&(_0x43a640=_0x5802a9['x']);
_0x5802a9['x']>_0x5a6afd&&(_0x5a6afd=_0x5802a9['x']);
_0x5802a9['y']<_0x42b671&&(_0x42b671=_0x5802a9['y']);
_0x5802a9['y']>_0x45018f&&(_0x45018f=_0x5802a9['y']);

}return ig['game']['geom']['rectangle'](_0x43a640,_0x42b671,_0x5a6afd-_0x43a640,_0x45018f-_0x42b671);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.asset-reader')['requires']('impact.image')['defines'](function(){
ig['Asset']={

};
ig['Asset']['image']=function(_0x15817d,_0x25c126,_0x43a525){
imgCache[_0x15817d]?imgCache[_0x15817d]['path']['img']=_0x25c126:imgCache[_0x15817d]={
'path':{
'img':_0x25c126,'json':''
}
};
new ig['Image'](_0x25c126)['load'](_0x43a525);

};
ig['Asset']['json']=function(_0x2e661b,_0x544f6d,_0x1691cb){
_0x544f6d=_SPRITESHEET[_0x2e661b];
imgCache[_0x2e661b]||(imgCache[_0x2e661b]={
'path':{
'img':'','json':''
}
});
ig['Asset']['getJsonDataByKey'](_0x2e661b)?console['log']('json\x20data\x20exists'):jsonCache[_0x2e661b]=_0x544f6d;
_0x1691cb&&_0x1691cb(_0x544f6d,_0x2e661b);

};
ig['Asset']['getJsonDataByKey']=function(_0xd2e5c){
var _0x311f52=null;
(_0xd2e5c=jsonCache[_0xd2e5c])&&(_0x311f52=_0xd2e5c);
return _0x311f52;

};
ig['Asset']['getJsonDataByImageName']=function(_0x3625b9){
var _0x27f596=null,_0x13bfb3;
for(_0x13bfb3 in jsonCache){
var _0x236eb5=jsonCache[_0x13bfb3];
_0x236eb5['meta']['image']==_0x3625b9&&(_0x27f596=_0x236eb5);

}return _0x27f596;

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.call-asset')['defines'](function(){
ig['CallAsset']={

};
ig['CallAsset']['checkJson']=function(_0x2c4dc9){
var _0x3bc409=[],_0x55c1c0;
for(_0x55c1c0 in jsonCache)for(var _0x3406bd=jsonCache[_0x55c1c0],_0x557ca4=0x0;
_0x557ca4<_0x3406bd['frames']['length'];
_0x557ca4++)if(_0x3406bd['frames'][_0x557ca4]['filename']==_0x2c4dc9){
_0x3bc409['push'](_0x55c1c0);
_0x3bc409['push'](_0x2c4dc9);
break;

}return _0x3bc409;

};
ig['CallAsset']['addImage']=function(_0x2455c0,_0x3208c6,_0x3e9f57,_0x49dc1a,_0x46c7f2){
var _0x84008='';
if(0x1<_0x3e9f57['split']('.')['length'])_0x84008=_0x3e9f57;
else if(_0x84008=imgCache[_0x3e9f57])_0x84008=_0x84008['path']['img'];
else throw'Image\x20is\x20not\x20found\x20'+_0x3e9f57;
_0x49dc1a=_0x49dc1a?_0x49dc1a:{

};
_0x46c7f2=_0x46c7f2?_0x46c7f2:'ig.AddImage';
'string'==typeof _0x46c7f2&&(_0x46c7f2=stringToFunction(_0x46c7f2));
return new _0x46c7f2(_0x2455c0,_0x3208c6,_0x84008,_0x49dc1a);

};
ig['CallAsset']['addFrameImage']=function(_0x421ee5,_0x3b1d22,_0x35a411,_0x40bf83,_0x488b1b){
var _0x45c519=ig['CallAsset']['checkJson'](_0x35a411);
if(0x2>_0x45c519['length'])throw'not\x20a\x20frame\x20in\x20image',_0x35a411;
if(_0x421ee5=ig['CallAsset']['addImage'](_0x421ee5,_0x3b1d22,_0x45c519[0x0],_0x40bf83,_0x488b1b))_0x421ee5['frameName']=_0x35a411,_0x421ee5['setFrame'](),_0x421ee5['setProperty']();
return _0x421ee5;

};
ig['CallAsset']['addSprite']=function(_0x1a1a16,_0x401f39,_0x461f6b,_0x515cff,_0x2a60f4){
var _0x2ea49f='';
if(0x1<_0x461f6b['split']('.')['length'])_0x2ea49f=_0x461f6b;
else if(_0x2ea49f=imgCache[_0x461f6b])_0x2ea49f=_0x2ea49f['path']['img'];
else throw'Image\x20is\x20not\x20found',_0x461f6b;
_0x515cff=_0x515cff?_0x515cff:{

};
_0x2a60f4=_0x2a60f4?_0x2a60f4:EntitySprite;
_0x1a1a16=ig['game']['spawnEntity'](_0x2a60f4,_0x1a1a16,_0x401f39,_0x515cff);
_0x1a1a16['setProperties'](_0x2ea49f);
return _0x1a1a16;

};
ig['CallAsset']['addFrame']=function(_0x354f8e,_0x3c5b08,_0x1eec73,_0x499b41,_0x263679){
var _0x3fa2b2=ig['CallAsset']['checkJson'](_0x1eec73);
if(0x2>_0x3fa2b2['length'])throw'not\x20a\x20frame\x20in\x20image',_0x1eec73;
if(_0x354f8e=ig['CallAsset']['addSprite'](_0x354f8e,_0x3c5b08,_0x3fa2b2[0x0],_0x499b41,_0x263679))_0x354f8e['frameName']=_0x1eec73,_0x354f8e['setFrame'](),_0x354f8e['setProperty']();
return _0x354f8e;

};
ig['CallAsset']['addSpriter']=function(_0x583071,_0x3d6f59,_0x4aafec,_0x37fd85,_0x4cc155){
if(_0x4aafec=SpriterScml['cache'][imgCache[_0x4aafec]['path']['scml']])return _0x37fd85=_0x37fd85?_0x37fd85:{

},_0x4cc155=_0x4cc155?_0x4cc155:EntitySpriterGroup,_0x37fd85['scml']=_0x4aafec,ig['game']['addGroup'](_0x583071,_0x3d6f59,_0x37fd85,_0x4cc155);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-image')['defines'](function(){
ig['CustomImage']=ig['Class']['extend']({
'x':0x0,'y':0x0,'children':[],'groupParent':null,'visible':!0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x4b90cc,_0x169675){
this['x']=_0x4b90cc;
this['y']=_0x169675;

},'pos':{
'x':0x0,'y':0x0,'setTo':function(_0x518516,_0x30d932){
this['x']=_0x518516;
this['y']=_0x30d932;

}
},'size':{
'x':0x0,'y':0x0
},'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x5968f7,_0x48d8ca){
this['x']=_0x5968f7;
this['y']=0x0==_0x48d8ca?_0x48d8ca:_0x48d8ca?_0x48d8ca:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x1b6878,_0x4748f2){
this['x']=_0x1b6878;
this['y']=0x0==_0x4748f2?_0x4748f2:_0x4748f2?_0x4748f2:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x5cfde6,_0x61799f){
this['x']=_0x5cfde6*ig['system']['scale'];
this['y']=0x0==_0x61799f?_0x61799f:_0x61799f?_0x61799f*ig['system']['scale']:this['x'];

}
},'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x494d0e,_0x452228){
this['x']=_0x494d0e;
this['y']=0x0==_0x452228?0x0:_0x452228?_0x452228:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'exists':!0x0,'alive':!0x0,'_alive':!0x0,'data':null,'image':null,'loaded':!0x1,'width':0x0,'height':0x0,'init':function(_0x4f134f){
this['path']=_0x4f134f;
if(_0x4f134f=ig['Image']['cache'][_0x4f134f])this['image']=_0x4f134f,this['data']=this['image']['data'],this['loaded']=!0x0;

},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x15e70e=0x0;
_0x15e70e<this['children']['length'];
_0x15e70e++)this['children'][_0x15e70e]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x4fd9ca=0x0;
_0x4fd9ca<this['children']['length'];
_0x4fd9ca++){
var _0x5930e2=this['children'][_0x4fd9ca];
_0x5930e2['_alive']&&_0x5930e2['revive']();

}
},'sorting':function(){
for(var _0x3761a3=[],_0x33c4b0=0x0;
_0x33c4b0<this['children']['length'];
_0x33c4b0++){
var _0x30db23=this['children'][_0x33c4b0];
_0x30db23&&_0x30db23['exists']&&_0x3761a3['push'](_0x30db23);

}this['children']=[];
for(_0x33c4b0=0x0;
_0x33c4b0<_0x3761a3['length'];
_0x33c4b0++)this['children']['push'](_0x3761a3[_0x33c4b0]);

},'update':function(){
this['sorting']();

},'draw':function(_0x306d24,_0x525773,_0x2afac0,_0x19737f,_0xf664b9,_0x3b92d4){
if(this['loaded']&&this['visible']){
_0x2afac0=_0x2afac0?_0x2afac0:0x0;
_0x19737f=_0x19737f?_0x19737f:0x0;
_0xf664b9=_0xf664b9?_0xf664b9:this['width'];
_0x3b92d4=_0x3b92d4?_0x3b92d4:this['height'];
var _0x543b98=0x0,_0x49fc54=0x0,_0x3d9a8b=_0xf664b9,_0x36d9fa=_0x3b92d4,_0x3bc07c=_0xf664b9,_0x47c416=_0x3b92d4;
if(this['curFrameData']){
this['curFrameData']['trimmed']&&(_0x543b98=this['curFrameData']['spriteSourceSize']['x'],_0x49fc54=this['curFrameData']['spriteSourceSize']['y']);
var _0x3bc07c=this['curFrameData']['frame']['w'],_0x47c416=this['curFrameData']['frame']['h'],_0x3d9a8b=_0x543b98+_0x3bc07c,_0x4db2db=_0x49fc54+_0x47c416,_0x42396d=0x0,_0x36d9fa=0x0;
_0xf664b9<_0x3d9a8b&&(_0x42396d=_0x3d9a8b-_0xf664b9);
_0x3b92d4<_0x4db2db&&(_0x36d9fa=_0x4db2db-_0x3b92d4);
_0x3d9a8b=_0x3bc07c-_0x42396d;
_0x36d9fa=_0x47c416-_0x36d9fa;
if(0x0>=_0x3d9a8b||0x0>=_0x36d9fa)return;

}_0x306d24+=_0x543b98;
_0x525773+=_0x49fc54;
ig['system']['context']['save']();
ig['system']['context']['drawImage'](this['data'],_0x2afac0,_0x19737f,_0x3d9a8b,_0x36d9fa,ig['system']['getDrawPos'](_0x306d24),ig['system']['getDrawPos'](_0x525773),_0x3d9a8b,_0x36d9fa);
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
},'init':function(_0x4db037,_0x3aa2de){
ig['merge'](this,_0x3aa2de);
this['imgName']='';
for(var _0x46b948 in imgCache)imgCache[_0x46b948]['path']['img']==_0x4db037&&(this['imgName']=_0x46b948);
this['parent'](_0x4db037);
this['checkProperties']();

},'checkProperties':function(){
var _0x5339b6=ig['Image']['cache'][this['path']],_0x5967f3=this['imgName']['split']('.'),_0x5967f3=jsonCache[_0x5967f3[0x0]];
if(_0x5339b6)this['width']=_0x5339b6['width'],this['height']=_0x5339b6['height'];
else throw'image\x20hasn\x27t\x20been\x20loaded',this['imgName'];
_0x5967f3&&(this['spriteData']=_0x5967f3);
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
for(var _0x239628=null,_0x4f123e=0x0;
_0x4f123e<this['spriteData']['frames']['length'];
_0x4f123e++){
var _0x152aed=this['spriteData']['frames'][_0x4f123e];
if(_0x152aed['filename']==this['frameName']){
_0x239628=_0x152aed;
break;

}
}if(_0x239628)this['sourceX']=_0x239628['frame']['x'],this['sourceY']=_0x239628['frame']['y'],this['width']=_0x239628['sourceSize']['w'],this['height']=_0x239628['sourceSize']['h'],this['size']['x']=_0x239628['sourceSize']['w'],this['size']['y']=_0x239628['sourceSize']['h'],this['fullSize']['x']=this['size']['x'],this['fullSize']['y']=this['size']['y'],this['drawSize']['x']=this['size']['x'],this['drawSize']['y']=this['size']['y'],this['curFrameData']=_0x239628;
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
'init':function(_0x58fe06,_0x4a6bf1,_0x1c8810,_0x544821){
this['parent'](_0x1c8810,_0x544821);
this['x']=_0x58fe06;
this['y']=_0x4a6bf1;

},'draw':function(){
0x1>this['size']['x']||0x1>this['size']['y']?(this['checkProperties'](),this['setFrame'](),this['spriteParent']['width']=this['width'],this['spriteParent']['height']=this['height'],this['spriteParent']['size']['x']=this['width'],this['spriteParent']['size']['y']=this['height']):0x1>this['drawSize']['x']||0x1>this['drawSize']['y']||this['parent'](this['x'],this['y'],this['sourceX'],this['sourceY'],this['drawSize']['x'],this['drawSize']['y']);

}
});
ig['SpriteAnimation']=ig['Class']['extend']({
'timer':null,'sequence':[],'frame':0x0,'tile':0x0,'loopCount':0x0,'isPlaying':!0x1,'init':function(_0x91f534,_0x2c2c4a,_0x54da1f,_0x7e5c27,_0x50fe7a){
this['spriteParent']=_0x50fe7a;
this['sheet']=_0x91f534;
this['pivot']={
'x':_0x91f534['width']/0x2,'y':_0x91f534['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x2c2c4a;
this['sequence']=_0x54da1f;
this['stop']=!!_0x7e5c27;
this['tile']=this['sequence'][0x0];
this['setFrame']();
this['onComplete']=new ig['AddSignal'](_0x50fe7a);
this['onLoop']=new ig['AddSignal'](_0x50fe7a);
this['onEnterFrame']=new ig['AddSignal'](_0x50fe7a);
this['onStart']=new ig['AddSignal'](_0x50fe7a);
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

},'gotoFrame':function(_0x42cb3d){
this['timer']['set'](this['frameTime']*-_0x42cb3d-0.0001);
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
var _0x49d2cd=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x49d2cd/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x49d2cd%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];
0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1;
0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1);
this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['setFrame'](),this['onEnterFrame']['dispatch']());
this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['onComplete']['dispatch']()):this['isComplete']=!0x1;

}
}
});
ig['GenerateFrameNames']=function(_0x436e85,_0x45c414,_0x452f70,_0x520397,_0x2e58af){
void 0x0===_0x520397&&(_0x520397='');
var _0x1322c5=[],_0x3ef2b4='';
if(_0x45c414<_0x452f70)for(;
_0x45c414<=_0x452f70;
_0x45c414++){
_0x3ef2b4='';
if('number'===typeof _0x2e58af){
var _0xf6485b=_0x45c414['toString']();
if(_0xf6485b['length']<_0x2e58af)for(var _0x13da49=_0x2e58af-_0xf6485b['length'],_0x20f8b1=0x0;
_0x20f8b1<_0x13da49;
_0x20f8b1++)_0x3ef2b4+='0';
_0x3ef2b4+=_0xf6485b;

}else _0x3ef2b4=_0x45c414['toString']();
_0x3ef2b4=_0x436e85+_0x3ef2b4+_0x520397;
_0x1322c5['push'](_0x3ef2b4);

}else for(;
_0x45c414>=_0x452f70;
_0x45c414--){
if('number'===typeof _0x2e58af){
_0xf6485b=_0x45c414['toString']();
if(_0xf6485b['length']<_0x2e58af){
_0x13da49=_0x2e58af-_0xf6485b['length'];
for(_0x20f8b1=0x0;
_0x20f8b1<_0x13da49;
_0x20f8b1++)_0x3ef2b4+='0';

}_0x3ef2b4+=_0xf6485b;

}else _0x3ef2b4=_0x45c414['toString']();
_0x3ef2b4=_0x436e85+_0x3ef2b4+_0x520397;
_0x1322c5['push'](_0x3ef2b4);

}return _0x1322c5;

};

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.custom-entity')['requires']('impact.entity')['defines'](function(){
EntityPos=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0x409ac6){
this['parentObj']=_0x409ac6;
this['x']=_0x409ac6['x'];
this['y']=_0x409ac6['y'];

},'setTo':function(_0x1ba8b2,_0x18db82){
this['x']=_0x1ba8b2?_0x1ba8b2:this['x'];
this['y']=_0x18db82?_0x18db82:this['y'];
this['parentObj']['x']=this['x'];
this['parentObj']['y']=this['y'];

}
});
EntityCustomEntity=ig['Entity']['extend']({
'name':'Entity','exists':!0x0,'alive':!0x0,'_alive':!0x0,'visible':!0x0,'_visible':!0x0,'zIndex':-0x1,'isResponsive':!0x0,'x':0x0,'y':0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x1d588b,_0x549e01){
this['x']=_0x1d588b?_0x1d588b:this['x'];
this['y']=_0x549e01?_0x549e01:this['x'];

},'children':[],'groupParent':null,'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x131779,_0x319e43){
this['x']=_0x131779;
this['y']=0x0==_0x319e43?0x0:_0x319e43?_0x319e43:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x4f69fa,_0x4ceca0){
this['x']=_0x4f69fa;
this['y']=0x0==_0x4ceca0?0x0:_0x4ceca0?_0x4ceca0:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x302551,_0x8feef7){
this['x']=Math['abs'](_0x302551)*ig['system']['scale'];
this['y']=0x0==_0x8feef7?0x0:_0x8feef7?Math['abs'](_0x8feef7)*ig['system']['scale']:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','width':0x0,'height':0x0,'angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'isClicked':!0x1,'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x544d7b,_0x5caa72){
this['x']=_0x544d7b;
this['y']=0x0==_0x5caa72?0x0:_0x5caa72?_0x5caa72:this['x'];

}
},'gravityFactor':0x0,'forseenVisible':!0x1,'init':function(_0x231f60,_0x281215,_0x166577){
this['parent'](_0x231f60,_0x281215,_0x166577);
this['position']=new EntityPos(this);

},'setProperty':function(){

},'setRotation':function(_0x4da25b){
this['_rotation']=_0x4da25b;
this['angle']=this['rotation']['toDeg']();

},'setAngle':function(_0x15cbd){
this['_angle']=_0x15cbd;
this['rotation']=this['angle']['toRad']();

},'getBounds':function(_0x5b19c1,_0x2286e8,_0x11df27,_0x58fef9){
for(var _0x503452=0x0;
_0x503452<this['children']['length'];
_0x503452++){
var _0x221731=this['children'][_0x503452];
_0x221731&&_0x221731['exists']&&_0x221731['getBounds']&&(_0x221731=_0x221731['getBounds'](),null==_0x5b19c1?_0x5b19c1=_0x221731['x']:_0x221731['x']<_0x5b19c1&&(_0x5b19c1=_0x221731['x']),null==_0x2286e8?_0x2286e8=_0x221731['right']:_0x221731['right']>_0x2286e8&&(_0x2286e8=_0x221731['right']),null==_0x11df27?_0x11df27=_0x221731['y']:_0x221731['y']<_0x11df27&&(_0x11df27=_0x221731['y']),null==_0x58fef9?_0x58fef9=_0x221731['bottom']:_0x221731['bottom']>_0x58fef9&&(_0x58fef9=_0x221731['bottom']));

}return ig['game']['geom']['rectangle'](_0x5b19c1,_0x11df27,_0x2286e8-_0x5b19c1,_0x58fef9-_0x11df27);

},'toLocal':function(_0x1ec329,_0x32ef95){
return new Vector2(_0x1ec329-this['pos']['x'],_0x32ef95-this['pos']['y']);

},'toGlobal':function(_0x356818,_0x3547c3){
return ig['World']['parentPos'](this,_0x356818,_0x3547c3);

},'updateChildren':function(){
for(var _0x21e695=0x0;
_0x21e695<this['children']['length'];
_0x21e695++){
var _0x14ab6b=this['children'][_0x21e695];
_0x14ab6b&&_0x14ab6b['exists']&&_0x14ab6b['alive']&&_0x14ab6b['update']&&_0x14ab6b['update']();

}this['visible']!=this['_visible']&&(this['_visible']=this['visible']);

},'drawChildren':function(){
for(var _0x14fab3=0x0;
_0x14fab3<this['children']['length'];
_0x14fab3++){
var _0x33e513=this['children'][_0x14fab3];
_0x33e513&&_0x33e513['exists']&&_0x33e513['alive']&&_0x33e513['draw']&&_0x33e513['draw']();

}
},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0xdde8b3=0x0;
_0xdde8b3<this['children']['length'];
_0xdde8b3++)this['children'][_0xdde8b3]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x1faa0f=0x0;
_0x1faa0f<this['children']['length'];
_0x1faa0f++){
var _0xb5a0ce=this['children'][_0x1faa0f];
_0xb5a0ce['_alive']&&_0xb5a0ce['revive']();

}
},'sorting':function(){
for(var _0x36631f=[],_0x2f18c7=0x0;
_0x2f18c7<this['children']['length'];
_0x2f18c7++){
var _0x2b1025=this['children'][_0x2f18c7];
_0x2b1025&&_0x2b1025['exists']&&_0x36631f['push'](_0x2b1025);

}this['children']=[];
for(_0x2f18c7=0x0;
_0x2f18c7<_0x36631f['length'];
_0x2f18c7++)this['children']['push'](_0x36631f[_0x2f18c7]);

},'kill':function(){
this['exists']=!0x1;
for(var _0x4a94c8=0x0;
_0x4a94c8<this['children']['length'];
_0x4a94c8++)this['children'][_0x4a94c8]['kill']();
ig['game']['checkZIndexGroups']();
this['clearContext']();
this['parent']();

},'clearContext':function(){
var _0x11f9d0=ig['system']['context'];
_0x11f9d0['save']();
_0x11f9d0['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x11f9d0['restore']();

},'update':function(){
0x0>this['zIndex']||(this['sorting'](),this['parent']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-animation')['requires']('impact.animation','plugins.addon.raw-image','plugins.addon.add-signal')['defines'](function(){
ig['CustomAnimSheet']=ig['AnimationSheet']['extend']({
'init':function(_0x4d4eb7,_0x5a7a7c,_0x3a5d4d){
this['image']=new ig['RawImage'](_0x4d4eb7);
this['width']=_0x5a7a7c?_0x5a7a7c:this['image']['size']['x'];
this['height']=_0x3a5d4d?_0x3a5d4d:this['image']['size']['y'];

}
});
ig['CustomAnimation']=ig['Animation']['extend']({
'init':function(_0x507f70,_0x28ecf9,_0x1b732d,_0x2723d8,_0x12b7ba){
this['parent'](_0x507f70,_0x28ecf9,_0x1b732d,_0x2723d8);
this['onComplete']=new ig['AddSignal'](_0x12b7ba);
this['onLoop']=new ig['AddSignal'](_0x12b7ba);
this['onEnterFrame']=new ig['AddSignal'](_0x12b7ba);
this['onStart']=new ig['AddSignal'](_0x12b7ba);
this['isStarting']=this['isLooping']=this['isComplete']=!0x1;
this['prevFrame']=this['frame'];
this['isPaused']=!0x1;

},'update':function(){
this['isPaused']||(this['parent'](),this['sheet']['image']['update'](),0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1,0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1),this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['onEnterFrame']['dispatch']()),this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['onComplete']['dispatch']()):this['isComplete']=!0x1);

},'draw':function(_0x39be27,_0x32e850){
var _0x4526bc=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x39be27>ig['system']['width']||_0x32e850>ig['system']['height']||0x0>_0x39be27+_0x4526bc||0x0>_0x32e850+_0x4526bc||0x1>this['sheet']['width']||0x1>this['sheet']['height']||this['sheet']['image']['drawTile'](_0x39be27,_0x32e850,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.sprite')['requires']('game.entities.addon.custom-entity','plugins.addon.raw-image','plugins.addon.custom-animation','plugins.addon.sprite-animation','plugins.addon.add-signal')['defines'](function(){
EntitySprite=EntityCustomEntity['extend']({
'name':'Sprite','type':ig['Entity']['TYPE']['A'],'setAnimSheet':{

},'setAnims':{

},'typeSprite':0x0,'init':function(_0x2cc2a7,_0x3a455c,_0x191e96){
this['x']=_0x2cc2a7;
this['y']=_0x3a455c;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x2cc2a7,_0x3a455c,_0x191e96);

},'setProperties':function(_0x26ab27){
this['_frameName']=this['frameName']='';
this['anims']={

};
this['currentAnim']=null;
this['imgName']='';
for(var _0x4b7263 in imgCache)imgCache[_0x4b7263]['path']['img']==_0x26ab27&&(this['imgName']=_0x4b7263);
this['path']=_0x26ab27;
this['animSheet']=ig['CallAsset']['addImage'](0x0,0x0,this['imgName'],{
'spriteParent':this
},'ig.SpriteAnimationSheet');
this['width']=this['animSheet']['width'];
this['height']=this['animSheet']['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'addAnim':function(_0x5baf57,_0x24d166,_0x595cc1,_0x1d2d66){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x5baf57+'\x20to.';
_0x24d166=new ig['SpriteAnimation'](this['animSheet'],_0x24d166,_0x595cc1,_0x1d2d66,this);
return this['anims'][_0x5baf57]=_0x24d166;

},'playAnim':function(_0x439382){
var _0x59ec81=this['anims'][_0x439382];
_0x59ec81&&!_0x59ec81['isPlaying']&&(this['currentPlay']=_0x439382,this['currentAnim']=_0x59ec81,this['currentAnim']['isPlaying']=!0x0,this['currentAnim']['rewind']());

},'stopAnim':function(_0x3022a7){
if((_0x3022a7=this['anims'][_0x3022a7])&&_0x3022a7['isPlaying'])this['currentAnim']['isPlaying']=!0x1,this['currentPlay']='',this['currentAnim']=null,_0x3022a7['rewind']();

},'addChild':function(_0x3115e9){
_0x3115e9['groupParent']=this;
this['children']['push'](_0x3115e9);
ig['game']['checkZIndexGroups']();
try{
_0x3115e9['setProperty']();

}catch(_0xf1ebae){

}
},'removeChild':function(_0x4d87b4){
var _0x3725ec=this['children']['indexOf'](_0x4d87b4);
this['children']['splice'](_0x3725ec,0x1);
_0x4d87b4['zIndex']=-0x1;
_0x4d87b4['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0x466279,_0x50bd37){
this['scale']['setTo'](_0x466279,_0x50bd37);
this['lastScale']['setTo'](_0x466279,_0x50bd37);
this['_scale']['setTo'](Math['abs'](_0x466279),Math['abs'](_0x50bd37));

},'getBounds':function(){
var _0x257901=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x257901['x'],_0x257901['right'],_0x257901['y'],_0x257901['bottom']);

},'setProperty':function(){
var _0x3783db=this['width'],_0x1a88a6=this['height'],_0x1a88a6=ig['game']['geom']['rectangle'](-(_0x3783db*this['anchor']['x']),-(_0x1a88a6*this['anchor']['y']),_0x3783db,_0x1a88a6),_0x3783db=[];
_0x3783db[0x0]={
'x':_0x1a88a6['x'],'y':_0x1a88a6['y']
};
_0x3783db[0x1]={
'x':_0x1a88a6['right'],'y':_0x1a88a6['y']
};
_0x3783db[0x2]={
'x':_0x1a88a6['right'],'y':_0x1a88a6['bottom']
};
_0x3783db[0x3]={
'x':_0x1a88a6['x'],'y':_0x1a88a6['bottom']
};
for(_0x1a88a6=0x0;
_0x1a88a6<_0x3783db['length'];
_0x1a88a6++){
var _0x334e17=ig['World']['parentPos'](this,_0x3783db[_0x1a88a6]['x'],_0x3783db[_0x1a88a6]['y']);
_0x3783db[_0x1a88a6]={
'x':_0x334e17['x'],'y':_0x334e17['y']
};

}_0x3783db=ig['World']['getBounds'](_0x3783db);
this['pos']['x']=_0x3783db['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x3783db['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x1a88a6=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x1a88a6['x'],this['pos']['y']=_0x1a88a6['y']);
this['size']['x']=_0x3783db['width'];
this['size']['y']=_0x3783db['height'];
_0x3783db=this['lastScale']['y'];
_0x1a88a6=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x1a88a6!=_0x3783db)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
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
var _0x5836be=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x68119c=_0x5836be['x']+this['x']-ig['game']['screen']['x'],_0x5836be=_0x5836be['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5836be=ig['responsive']['toAnchor'](_0x68119c,_0x5836be,ig['game']['anchorType']),_0x68119c=_0x5836be['x'],_0x5836be=_0x5836be['y']);
var _0x3fe2fb=0x1,_0x95e99b=0x1;
0x0>this['scale']['x']&&(_0x3fe2fb=-0x1);
0x0>this['scale']['y']&&(_0x95e99b=-0x1);
var _0x37cc11=ig['system']['context'];
_0x37cc11['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x37cc11['translate'](ig['system']['getDrawPos'](_0x68119c),ig['system']['getDrawPos'](_0x5836be));
_0x37cc11['rotate'](this['rotation']);
_0x37cc11['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x3fe2fb||0x0>_0x95e99b)_0x37cc11['save'](),_0x37cc11['scale'](_0x3fe2fb,_0x95e99b);
_0x37cc11['translate'](ig['system']['getDrawPos'](-_0x68119c),ig['system']['getDrawPos'](-_0x5836be));
this['drawImage']();
this['drawChildren']();
(0x0>_0x3fe2fb||0x0>_0x95e99b)&&_0x37cc11['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x37cc11['restore']();

}
},'drawImage':function(){
var _0x2f3d77=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x4db894=_0x2f3d77['y'],_0x483ad1=this['height'];
targetX=this['x']+_0x2f3d77['x']-this['width']*this['anchor']['x']-ig['game']['screen']['x'];
targetY=this['y']+_0x4db894-_0x483ad1*this['anchor']['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x2f3d77=ig['responsive']['toAnchor'](targetX,targetY,ig['game']['anchorType']),targetX=_0x2f3d77['x'],targetY=_0x2f3d77['y']);
this['drawPos']=new Vector2(targetX,targetY);
_0x2f3d77=ig['system']['context'];
_0x2f3d77['save']();
_0x2f3d77['translate'](ig['system']['getDrawPos'](targetX),ig['system']['getDrawPos'](targetY));
this['animSheet']['draw']();
_0x2f3d77['translate'](ig['system']['getDrawPos'](-targetX),ig['system']['getDrawPos'](-targetY));
_0x2f3d77['restore']();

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
'name':'Group','init':function(_0x26dd10,_0x328388,_0x37f4f0){
this['x']=_0x26dd10?_0x26dd10:0x0;
this['y']=_0x328388?_0x328388:0x0;
this['parent'](_0x26dd10,_0x328388,_0x37f4f0);

},'add':function(_0x204ac5){
_0x204ac5['groupParent']=this;
this['children']['push'](_0x204ac5);
ig['game']['checkZIndexGroups']();
try{
_0x204ac5['setProperty']();

}catch(_0x5507c5){

}this['setLength']();

},'remove':function(_0x429b28){
var _0x3bfec7=this['children']['indexOf'](_0x429b28);
this['children']['splice'](_0x3bfec7,0x1);
_0x429b28['zIndex']=-0x1;
_0x429b28['groupParent']=null;
ig['game']['checkZIndexGroups']();
_0x429b28['setProperty']&&_0x429b28['setProperty']();
this['setLength']();

},'removeAll':function(){
for(var _0x3faf9d=0x0;
_0x3faf9d<this['children']['length'];
_0x3faf9d++){
var _0x91fc1b=this['children'][_0x3faf9d];
_0x91fc1b['zIndex']=-0x1;
_0x91fc1b['groupParent']=null;

}this['children']=[];
ig['game']['checkZIndexGroups']();
this['setProperty']();
this['setLength']();

},'bringToTop':function(_0x24dfd7){
var _0x41182f=this['children']['indexOf'](_0x24dfd7);
this['children']['splice'](_0x41182f,0x1);
this['children']['push'](_0x24dfd7);
ig['game']['checkZIndexGroups']();

},'sendToBack':function(_0x179826){
var _0x2061f4=this['children']['indexOf'](_0x179826);
this['children']['splice'](_0x2061f4,0x1);
this['children']['splice'](0x0,0x0,_0x179826);
ig['game']['checkZIndexGroups']();

},'getBounds':function(){
return this['parent'](this['pos']['x'],this['pos']['x'],this['pos']['y'],this['pos']['y']);

},'setProperty':function(){
var _0x155a03=this['groupParent']?ig['World']['parentPos'](this['groupParent'],this['x'],this['y']):{
'x':this['x'],'y':this['y']
},_0x260495=_0x155a03['y'];
this['pos']['x']=_0x155a03['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x260495-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x155a03=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x155a03['x'],this['pos']['y']=_0x155a03['y']);
_0x155a03=this['lastScale']['y'];
_0x260495=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x260495!=_0x155a03)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);
this['anchor']['setTo'](0x0);

},'setScale':function(_0x5772fa,_0x3adced){
this['scale']['setTo'](_0x5772fa,_0x3adced);
this['lastScale']['setTo'](_0x5772fa,_0x3adced);
this['_scale']['setTo'](_0x5772fa,_0x3adced);

},'setLength':function(){
var _0x504120=this['getBounds']();
this['width']=_0x504120['width'];
this['height']=_0x504120['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'sortByYAscending':function(){
for(var _0xd98333=[];
_0xd98333['length']<this['children']['length'];
){
for(var _0x4dc172=null,_0x42a0fd=0x0;
_0x42a0fd<this['children']['length'];
_0x42a0fd++){
var _0x1a1965=this['children'][_0x42a0fd];
if(!(0x0<=_0xd98333['indexOf'](_0x1a1965)))if(_0x4dc172){
var _0xaf93d4=_0x1a1965['getBounds'](),_0xaf93d4=_0xaf93d4['y']+_0xaf93d4['height'],_0x2c1f7d=_0x4dc172['getBounds']();
_0xaf93d4<_0x2c1f7d['y']+_0x2c1f7d['height']&&(_0x4dc172=_0x1a1965);

}else _0x4dc172=_0x1a1965;

}_0xd98333['push'](_0x4dc172);

}this['children']=[];
for(_0x42a0fd=0x0;
_0x42a0fd<_0xd98333['length'];
_0x42a0fd++)_0x1a1965=_0xd98333[_0x42a0fd],this['children']['push'](_0x1a1965);
ig['game']['checkZIndexGroups']();
this['setLength']();

},'update':function(){
this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&(this['sorting'](),this['updateChildren'](),this['setLength'](),this['setProperty']());

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']){
var _0xeb207=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x3916bc=_0xeb207['x']+this['x']-ig['game']['screen']['x'],_0xeb207=_0xeb207['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0xeb207=ig['responsive']['toAnchor'](_0x3916bc,_0xeb207,ig['game']['anchorType']),_0x3916bc=_0xeb207['x'],_0xeb207=_0xeb207['y']);
var _0x50f27a=0x1,_0x38f9ff=0x1;
0x0>this['scale']['x']&&(_0x50f27a=-0x1);
0x0>this['scale']['y']&&(_0x38f9ff=-0x1);
var _0x7eeb7e=ig['system']['context'];
_0x7eeb7e['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x7eeb7e['translate'](ig['system']['getDrawPos'](_0x3916bc),ig['system']['getDrawPos'](_0xeb207));
_0x7eeb7e['rotate'](this['rotation']);
_0x7eeb7e['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x50f27a||0x0>_0x38f9ff)_0x7eeb7e['save'](),_0x7eeb7e['scale'](_0x50f27a,_0x38f9ff);
_0x7eeb7e['translate'](ig['system']['getDrawPos'](-_0x3916bc),ig['system']['getDrawPos'](-_0xeb207));
this['drawChildren']();
(0x0>_0x50f27a||0x0>_0x38f9ff)&&_0x7eeb7e['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
_0x7eeb7e['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-image')['requires']('plugins.addon.raw-image')['defines'](function(){
ig['AddImage']=ig['RawImage']['extend']({
'name':'Image','sourceX':0x0,'sourceY':0x0,'spriteData':null,'isReady':!0x1,'isResponsive':!0x0,'init':function(_0x11b796,_0x8ffa44,_0x5c5e0a,_0x511891){
this['parent'](_0x5c5e0a,_0x511891);
this['x']=_0x11b796;
this['y']=_0x8ffa44;
this['oriData']=this['data'];

},'addChild':function(_0x51de80){
_0x51de80['groupParent']=this;
this['children']['push'](_0x51de80);
ig['game']['checkZIndexGroups']();
try{
_0x51de80['setProperty']();

}catch(_0x2ebf39){

}
},'removeChild':function(_0x533f79){
var _0x160546=this['children']['indexOf'](_0x533f79);
this['children']['splice'](_0x160546,0x1);
_0x533f79['zIndex']=-0x1;
_0x533f79['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setProperty':function(){
var _0x45034f=this['setLength'](),_0x4b359a=_0x45034f['x'],_0x45034f=_0x45034f['y'],_0x1671ea=-(_0x4b359a*this['anchor']['x']),_0x46e161=-(_0x45034f*this['anchor']['y']);
this['groupParent']&&ig['World']['parentPos'](this['groupParent'],this['x'],this['y']);
_0x45034f=ig['game']['geom']['rectangle'](_0x1671ea,_0x46e161,_0x4b359a,_0x45034f);
_0x4b359a=[];
_0x4b359a[0x0]={
'x':_0x45034f['x'],'y':_0x45034f['y']
};
_0x4b359a[0x1]={
'x':_0x45034f['right'],'y':_0x45034f['y']
};
_0x4b359a[0x2]={
'x':_0x45034f['right'],'y':_0x45034f['bottom']
};
_0x4b359a[0x3]={
'x':_0x45034f['x'],'y':_0x45034f['bottom']
};
for(_0x45034f=0x0;
_0x45034f<_0x4b359a['length'];
_0x45034f++)_0x1671ea=ig['World']['parentPos'](this,_0x4b359a[_0x45034f]['x'],_0x4b359a[_0x45034f]['y']),_0x4b359a[_0x45034f]={
'x':_0x1671ea['x'],'y':_0x1671ea['y']
};
_0x4b359a=ig['World']['getBounds'](_0x4b359a);
this['pos']['x']=_0x4b359a['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x4b359a['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x45034f=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x45034f['x'],this['pos']['y']=_0x45034f['y']);
this['size']['x']=_0x4b359a['width'];
this['size']['y']=_0x4b359a['height'];
_0x4b359a=this['lastScale']['y'];
_0x45034f=this['scale']['y'];
(this['scale']['x']!=this['lastScale']['x']||_0x45034f!=_0x4b359a)&&this['setScale'](this['scale']['x'],this['scale']['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'setLength':function(){
var _0x40d8a6={
'x':this['size']['x'],'y':this['size']['y']
};
this['curFrameData']?(_0x40d8a6['x']=this['curFrameData']['frame']['w'],_0x40d8a6['y']=this['curFrameData']['frame']['h']):0x0>=this['frameName']['length']&&(_0x40d8a6['x']=this['width'],_0x40d8a6['y']=this['height']);
return _0x40d8a6;

},'setAngle':function(_0x88e6d9){
this['_angle']=_0x88e6d9;
this['rotation']=this['angle']['toRad']();

},'setRotation':function(_0x320a79){
this['_rotation']=_0x320a79;
this['angle']=this['rotation']['toDeg']();

},'getBounds':function(){
return ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

},'updateChildren':function(){
for(var _0x2b3e7a=0x0;
_0x2b3e7a<this['children']['length'];
_0x2b3e7a++){
var _0x39fcf7=this['children'][_0x2b3e7a];
_0x39fcf7&&_0x39fcf7['exists']&&_0x39fcf7['alive']&&_0x39fcf7['update']&&_0x39fcf7['update']();

}
},'drawChildren':function(){
for(var _0x2c2917=0x0;
_0x2c2917<this['children']['length'];
_0x2c2917++){
var _0x1af9a4=this['children'][_0x2c2917];
_0x1af9a4&&_0x1af9a4['exists']&&_0x1af9a4['alive']&&_0x1af9a4['draw']&&_0x1af9a4['draw']();

}
},'kill':function(){
this['exists']=!0x1;
for(var _0x24791a=0x0;
_0x24791a<this['children']['length'];
_0x24791a++)this['children'][_0x24791a]['kill']();
ig['game']['checkZIndexGroups']();
_0x24791a=ig['system']['context'];
_0x24791a['save']();
_0x24791a['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x24791a['restore']();

},'setScale':function(_0x15a9b9,_0x405fff){
this['scale']['setTo'](_0x15a9b9,_0x405fff);
this['lastScale']['setTo'](_0x15a9b9,_0x405fff);
this['_scale']['setTo'](Math['abs'](_0x15a9b9),Math['abs'](_0x405fff));

},'update':function(){
this['parent']();
this['setProperty']();
this['updateChildren']();

},'draw':function(){
if(this['exists']&&this['visible'])if(0x1>this['size']['x']||0x1>this['size']['y'])this['checkProperties'](),this['setFrame']();
else if(!(0x1>this['drawSize']['x']||0x1>this['drawSize']['y'])){
var _0x15f554=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0xd7693f=_0x15f554['x']+this['x']-ig['game']['screen']['x'],_0x15f554=_0x15f554['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x15f554=ig['responsive']['toAnchor'](_0xd7693f,_0x15f554,ig['game']['anchorType']),_0xd7693f=_0x15f554['x'],_0x15f554=_0x15f554['y']);
var _0x4d24bc=this['sourceX'],_0x313b98=this['sourceY'],_0x405355=this['drawSize']['x'],_0x4a67c2=this['drawSize']['y'],_0xef6e83=0x1,_0x3f86b6=0x1;
0x0>this['scale']['x']&&(_0xef6e83=-0x1);
0x0>this['scale']['y']&&(_0x3f86b6=-0x1);
this['rotation']['toDeg']();
var _0x49f7d2=this['size']['x'],_0x216934=this['size']['y'];
this['curFrameData']?(_0x49f7d2=this['curFrameData']['frame']['w'],_0x216934=this['curFrameData']['frame']['h']):0x0>=this['frameName']['length']&&(_0x49f7d2=this['width'],_0x216934=this['height']);
var _0x49f7d2=_0x49f7d2*this['anchor']['x'],_0x216934=_0x216934*this['anchor']['y'],_0x549a47=ig['system']['context'];
_0x549a47['save']();
0x1!=this['alpha']&&(_0x549a47['globalAlpha']=this['alpha']);
_0x549a47['translate'](ig['system']['getDrawPos'](_0xd7693f),ig['system']['getDrawPos'](_0x15f554));
_0x549a47['rotate'](this['rotation']);
_0x549a47['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0xef6e83||0x0>_0x3f86b6)_0x549a47['save'](),_0x549a47['scale'](_0xef6e83,_0x3f86b6);
_0x549a47['translate'](ig['system']['getDrawPos'](-_0xd7693f),ig['system']['getDrawPos'](-_0x15f554));
_0x549a47['translate'](ig['system']['getDrawPos'](_0xd7693f-_0x49f7d2),ig['system']['getDrawPos'](_0x15f554-_0x216934));
this['parent'](0x0,0x0,_0x4d24bc,_0x313b98,_0x405355,_0x4a67c2,!0x1,!0x1);
_0x549a47['translate'](ig['system']['getDrawPos'](-_0xd7693f+_0x49f7d2),ig['system']['getDrawPos'](-_0x15f554+_0x216934));
this['drawChildren']();
(0x0>_0xef6e83||0x0>_0x3f86b6)&&_0x549a47['restore']();
0x1!=this['alpha']&&(_0x549a47['globalAlpha']=0x1);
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
},'init':function(_0x4b0716,_0x49623b,_0x2ebe64){
this['x']=_0x4b0716;
this['y']=_0x49623b;
this['parent'](_0x4b0716,_0x49623b,_0x2ebe64);
this['showText']='';
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);

},'inputProperty':function(_0x43edb6,_0x20cd98,_0x40c253){
this['showText']=_0x43edb6;
this['fontSize']=_0x20cd98;
this['fontType']=_0x40c253;
this['updateText']();

},'setShadow':function(_0x1db774,_0x1aade5,_0x40fa98,_0x57b4bc,_0xdbffff,_0x29dc49){
void 0x0===_0x1db774&&(_0x1db774=0x0);
void 0x0===_0x1aade5&&(_0x1aade5=0x0);
void 0x0===_0x40fa98&&(_0x40fa98='rgba(0,\x200,\x200,\x201)');
void 0x0===_0x57b4bc&&(_0x57b4bc=0x0);
void 0x0===_0xdbffff&&(_0xdbffff=!0x0);
void 0x0===_0x29dc49&&(_0x29dc49=!0x0);
this['style']['shadowOffsetX']=_0x1db774;
this['style']['shadowOffsetY']=_0x1aade5;
this['style']['shadowColor']=_0x40fa98;
this['style']['shadowBlur']=_0x57b4bc;
this['style']['shadowStroke']=_0xdbffff;
this['style']['shadowFill']=_0x29dc49;
this['style']['enableShadow']=!0x0;
return this;

},'checkLines':function(){
var _0x4fd424='';
try{
var _0x273c32=this['showText'],_0x2abf37=_0x273c32['split']('\x0a');

}catch(_0x9bd240){
throw'text\x20not\x20detected';

}_0x273c32=this['showText'];
_0x2abf37=_0x273c32['split']('\x0a');
if(this['wordWrap']){
var _0x273c32=ig['system']['context'],_0x2189ef=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x273c32['save']();
_0x273c32['font']=_0x2189ef;
0x0<this['strokeThickness']&&(_0x273c32['strokeStyle']=this['stroke'],_0x273c32['lineWidth']=this['strokeThickness']);
for(_0x2189ef=0x0;
_0x2189ef<_0x2abf37['length'];
_0x2189ef++){
for(var _0x1b2a8d=_0x2abf37[_0x2189ef]['split']('\x20'),_0x4b55d0=0x0,_0xac4522=0x0;
_0xac4522<_0x1b2a8d['length'];
_0xac4522++){
var _0x2fa757=_0x1b2a8d[_0xac4522],_0x2ab6c0='\x20';
_0xac4522==_0x1b2a8d['length']-0x1&&(_0x2ab6c0='');
_0x2fa757+=_0x2ab6c0;
_0x2ab6c0=_0x273c32['measureText'](_0x2fa757)['width'];
_0x4b55d0+=_0x2ab6c0;
_0x4b55d0>=this['wordWrapWidth']&&(_0x2fa757='\x0a'+_0x2fa757,_0x4b55d0=_0x2ab6c0);
_0x4fd424+=_0x2fa757;

}_0x2189ef<_0x2abf37['length']-0x1&&(_0x4fd424+='\x0a');

}_0x273c32['restore']();
return _0x4fd424;

}return _0x273c32;

},'updateText':function(){
this['lines']=[];
for(var _0x5e2bef=this['checkLines']()['split']('\x0a'),_0x164f72=0x0;
_0x164f72<_0x5e2bef['length'];
_0x164f72++)this['lines']['push'](_0x5e2bef[_0x164f72]);
this['textAnchor']['x']=0x0;
switch(this['align']){
case'right':this['textAnchor']['x']=0x1;
break;
case'center':this['textAnchor']['x']=0.5;
break;
case'left':this['textAnchor']['x']=0x0;

}this['getDimension']();

},'getDimension':function(){
var _0x4a8ee2=ig['system']['context'],_0x57f243=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x4a8ee2['save']();
_0x4a8ee2['font']=_0x57f243;
for(var _0x57f243=null,_0x28cca3=0x0,_0x511cc4=0x0;
_0x511cc4<this['lines']['length'];
_0x511cc4++){
for(var _0xe32079=this['lines'][_0x511cc4],_0x5a3dc9=0x0,_0x5dbd88=0x0;
_0x5dbd88<_0xe32079['length'];
_0x5dbd88++)var _0x435812=_0x4a8ee2['measureText'](_0xe32079[_0x5dbd88])['width'],_0x5a3dc9=_0x5a3dc9+_0x435812;
_0x57f243?_0x5a3dc9>_0x57f243&&(_0x57f243=_0x5a3dc9):_0x57f243=_0x5a3dc9;
_0x28cca3+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x57f243;
this['height']=_0x28cca3;
_0x4a8ee2['restore']();

},'setLength':function(){
var _0x2789cd=this['_scale']['x']*this['width'],_0x308929=this['_scale']['y']*this['height'],_0x2789cd=this['groupParent']?ig['World']['getGlobalDimension'](this['groupParent'],_0x2789cd,_0x308929):{
'width':_0x2789cd,'height':_0x308929
};
return{
'x':_0x2789cd['width'],'y':_0x2789cd['height']
};

},'setScale':function(_0x9bc92b,_0x3998ce){
this['scale']['setTo'](_0x9bc92b,_0x3998ce);
this['lastScale']['setTo'](_0x9bc92b,_0x3998ce);
this['_scale']['setTo'](Math['abs'](_0x9bc92b),Math['abs'](_0x3998ce));

},'setText':function(_0x339a7b){
this['showText']=_0x339a7b+'';

},'getBounds':function(){
var _0x47c5f1=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x47c5f1['x'],_0x47c5f1['right'],_0x47c5f1['y'],_0x47c5f1['bottom']);

},'setProperty':function(){
var _0x5a0aef=this['width'],_0x1169b2=this['height'],_0x9284f6=-(_0x5a0aef*this['anchor']['x']),_0x8929fb=-(_0x1169b2*this['anchor']['y']);
0x0>this['scale']['x']&&(_0x9284f6=-((0x1-this['anchor']['x'])*_0x5a0aef));
0x0>this['scale']['y']&&(_0x8929fb=-((0x1-this['anchor']['y'])*_0x1169b2));
_0x1169b2=ig['game']['geom']['rectangle'](_0x9284f6,_0x8929fb,_0x5a0aef,_0x1169b2);
_0x5a0aef=[];
_0x5a0aef[0x0]={
'x':_0x1169b2['x'],'y':_0x1169b2['y']
};
_0x5a0aef[0x1]={
'x':_0x1169b2['right'],'y':_0x1169b2['y']
};
_0x5a0aef[0x2]={
'x':_0x1169b2['right'],'y':_0x1169b2['bottom']
};
_0x5a0aef[0x3]={
'x':_0x1169b2['x'],'y':_0x1169b2['bottom']
};
for(_0x1169b2=0x0;
_0x1169b2<_0x5a0aef['length'];
_0x1169b2++)_0x9284f6=ig['World']['parentPos'](this,_0x5a0aef[_0x1169b2]['x'],_0x5a0aef[_0x1169b2]['y']),_0x5a0aef[_0x1169b2]={
'x':_0x9284f6['x'],'y':_0x9284f6['y']
};
_0x5a0aef=ig['World']['getBounds'](_0x5a0aef);
this['pos']['x']=_0x5a0aef['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x5a0aef['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x1169b2=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x1169b2['x'],this['pos']['y']=_0x1169b2['y']);
this['size']['x']=_0x5a0aef['width'];
this['size']['y']=_0x5a0aef['height'];
_0x5a0aef=this['lastScale']['y'];
_0x1169b2=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x1169b2!=_0x5a0aef)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'addChild':function(_0xfa40fd){
_0xfa40fd['groupParent']=this;
this['children']['push'](_0xfa40fd);
ig['game']['checkZIndexGroups']();
try{
_0xfa40fd['setProperty']();

}catch(_0x5b4590){

}
},'removeChild':function(_0x131995){
var _0x353692=this['children']['indexOf'](_0x131995);
this['children']['splice'](_0x353692,0x1);
_0x131995['zIndex']=-0x1;
_0x131995['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'checkPointer':function(){
if(this['inputEnabled']){
var _0x55a2ee=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x5199f0=ig['game']['pointer']['pos'];
_0x5199f0['x']>=_0x55a2ee['x']&&_0x5199f0['x']<=_0x55a2ee['right']&&_0x5199f0['y']>=_0x55a2ee['y']&&_0x5199f0['y']<=_0x55a2ee['bottom']&&ig['game']['pointer']['check'](this);

}
},'update':function(){
this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&(this['sorting'](),this['updateText'](),this['setProperty'](),this['updateChildren'](),this['checkPointer'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'setGradient':function(_0x136a96,_0x46fa4a,_0x35c28d){
0x2>_0x136a96['length']||(this['gradientData']['enabled']=!0x0,this['gradientData']['colors']=_0x136a96,this['gradientData']['typeGradient']=_0x35c28d?_0x35c28d:'none',this['gradientData']['gradientPos']=_0x46fa4a);

},'draw':function(){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0xf808f=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x2a9278=_0xf808f['x']+this['x']-ig['game']['screen']['x'],_0xc64c9=_0xf808f['y']+this['y']-ig['game']['screen']['y'],_0xf808f=_0x2a9278-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x4c8e20=_0xc64c9-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0x528df5=ig['responsive']['toAnchor'](_0xf808f,_0x4c8e20,ig['game']['anchorType']),_0xf808f=_0x528df5['x'],_0x4c8e20=_0x528df5['y'],_0x528df5=ig['responsive']['toAnchor'](_0x2a9278,_0xc64c9,ig['game']['anchorType']),_0x2a9278=_0x528df5['x'],_0xc64c9=_0x528df5['y'];
var _0x3c542b=_0x528df5=0x1;
0x0>this['scale']['x']&&(_0x528df5=-0x1);
0x0>this['scale']['y']&&(_0x3c542b=-0x1);
var _0x24bfa3=ig['system']['context'],_0x302b17=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x24bfa3['save']();
0x1!=this['alpha']&&(_0x24bfa3['globalAlpha']=this['alpha']);
_0x24bfa3['translate'](ig['system']['getDrawPos'](_0x2a9278),ig['system']['getDrawPos'](_0xc64c9));
_0x24bfa3['rotate'](this['rotation']);
_0x24bfa3['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x528df5||0x0>_0x3c542b)_0x24bfa3['save'](),_0x24bfa3['scale'](_0x528df5,_0x3c542b);
_0x24bfa3['translate'](ig['system']['getDrawPos'](-_0x2a9278),ig['system']['getDrawPos'](-_0xc64c9));
if(this['gradientData']['enabled']){
for(var _0x2a9278=this['gradientData']['gradientPos'],_0xc64c9=_0x24bfa3['createLinearGradient'](this['pos']['x'],this['pos']['y'],this['pos']['x']+_0x2a9278['x'],this['pos']['y']+_0x2a9278['y']),_0x2bc86f=0x1/(this['gradientData']['colors']['length']-0x1),_0x2791b1=0x0,_0x2a9278=0x0;
_0x2a9278<this['gradientData']['colors']['length'];
_0x2a9278++){
var _0x2eff1f=this['gradientData']['colors'][_0x2a9278],_0x2791b1=_0x2791b1+_0x2bc86f*_0x2a9278;
0x1<_0x2791b1&&(_0x2791b1=0x1);
_0xc64c9['addColorStop'](_0x2791b1+'',_0x2eff1f);

}_0x2a9278=_0xc64c9;

}else _0x2a9278=this['fill'];
_0x24bfa3['fillStyle']=_0x2a9278;
_0x24bfa3['textBaseline']='alphabetic';
_0x24bfa3['font']=_0x302b17;
_0x24bfa3['textAlign']=this['align'];
_0x24bfa3['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x24bfa3['save'](),_0x24bfa3['shadowOffsetX']=this['style']['shadowOffsetX'],_0x24bfa3['shadowOffsetY']=this['style']['shadowOffsetY'],_0x24bfa3['shadowColor']=this['style']['shadowColor'],_0x24bfa3['shadowBlur']=this['style']['shadowBlur']);
for(_0x2a9278=0x0;
_0x2a9278<this['lines']['length'];
_0x2a9278++)_0x302b17=this['lines'][_0x2a9278],_0xc64c9=this['fontSize']+this['lineSpacing'],_0xc64c9=_0x4c8e20+0.8*_0xc64c9+_0x2a9278*_0xc64c9,0x0<this['strokeThickness']&&(_0x24bfa3['strokeStyle']=this['stroke'],_0x24bfa3['lineWidth']=this['strokeThickness'],_0x24bfa3['strokeText'](_0x302b17,_0xf808f,_0xc64c9));
this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x24bfa3['restore']();
for(_0x2a9278=0x0;
_0x2a9278<this['lines']['length'];
_0x2a9278++)_0x302b17=this['lines'][_0x2a9278],_0xc64c9=this['fontSize']+this['lineSpacing'],_0xc64c9=_0x4c8e20+0.8*_0xc64c9+_0x2a9278*_0xc64c9,_0x24bfa3['fillText'](_0x302b17,_0xf808f,_0xc64c9);
this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x24bfa3['restore']();
this['drawChildren']();
(0x0>_0x528df5||0x0>_0x3c542b)&&_0x24bfa3['restore']();
0x1!=this['alpha']&&(_0x24bfa3['globalAlpha']=0x1);
_0x24bfa3['restore']();

}
},'rotateChar':function(_0x32a343,_0x9ee4b4,_0x119cfb){
var _0x3ace61=ig['system']['context'];
_0x3ace61['save']();
_0x3ace61['translate'](ig['system']['getDrawPos'](_0x32a343['x']),ig['system']['getDrawPos'](_0x32a343['y']));
_0x3ace61['rotate'](_0x119cfb);
_0x3ace61['translate'](ig['system']['getDrawPos'](-_0x32a343['x']),ig['system']['getDrawPos'](-_0x32a343['y']));
_0x3ace61['fillText'](_0x9ee4b4,_0x32a343['x'],_0x32a343['y']);
_0x3ace61['restore']();

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

},'measureText':function(_0x1f9faf){
var _0x1f599b=ig['system']['context'];
_0x1f599b['save']();
_0x1f599b['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x1f9faf=_0x1f599b['measureText'](_0x1f9faf)['width'];
_0x1f599b['restore']();
return _0x1f9faf;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.manual-draw-entity')['requires']('game.entities.addon.custom-entity','plugins.addon.add-signal')['defines'](function(){
EntityManualDrawEntity=EntityCustomEntity['extend']({
'type':ig['Entity']['TYPE']['A'],'init':function(_0x46943f,_0x4ed8a6,_0x5ca46c){
this['x']=_0x46943f;
this['y']=_0x4ed8a6;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x46943f,_0x4ed8a6,_0x5ca46c);

},'setShape':function(){

},'addChild':function(_0x577681){
_0x577681['groupParent']=this;
this['children']['push'](_0x577681);
ig['game']['checkZIndexGroups']();
try{
_0x577681['setProperty']();

}catch(_0x4b2782){

}
},'removeChild':function(_0x137bd1){
var _0x9f5499=this['children']['indexOf'](_0x137bd1);
this['children']['splice'](_0x9f5499,0x1);
_0x137bd1['zIndex']=-0x1;
_0x137bd1['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0x2ad6e9,_0x2e9844){
this['scale']['setTo'](_0x2ad6e9,_0x2e9844);
this['lastScale']['setTo'](_0x2ad6e9,_0x2e9844);
this['_scale']['setTo'](Math['abs'](_0x2ad6e9),Math['abs'](_0x2e9844));

},'getBounds':function(){
var _0x30fb4a=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x30fb4a['x'],_0x30fb4a['right'],_0x30fb4a['y'],_0x30fb4a['bottom']);

},'setProperty':function(){
var _0x2b51b9=this['width'],_0x1b69f1=this['height'],_0x1b69f1=ig['game']['geom']['rectangle'](-(_0x2b51b9*this['anchor']['x']),-(_0x1b69f1*this['anchor']['y']),_0x2b51b9,_0x1b69f1),_0x2b51b9=[];
_0x2b51b9[0x0]={
'x':_0x1b69f1['x'],'y':_0x1b69f1['y']
};
_0x2b51b9[0x1]={
'x':_0x1b69f1['right'],'y':_0x1b69f1['y']
};
_0x2b51b9[0x2]={
'x':_0x1b69f1['right'],'y':_0x1b69f1['bottom']
};
_0x2b51b9[0x3]={
'x':_0x1b69f1['x'],'y':_0x1b69f1['bottom']
};
for(_0x1b69f1=0x0;
_0x1b69f1<_0x2b51b9['length'];
_0x1b69f1++){
var _0x2312fd=ig['World']['parentPos'](this,_0x2b51b9[_0x1b69f1]['x'],_0x2b51b9[_0x1b69f1]['y']);
_0x2b51b9[_0x1b69f1]={
'x':_0x2312fd['x'],'y':_0x2312fd['y']
};

}_0x2b51b9=ig['World']['getBounds'](_0x2b51b9);
this['pos']['x']=_0x2b51b9['x'];
this['pos']['y']=_0x2b51b9['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x1b69f1=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x1b69f1['x'],this['pos']['y']=_0x1b69f1['y']);
this['size']['x']=_0x2b51b9['width'];
this['size']['y']=_0x2b51b9['height'];
_0x2b51b9=this['lastScale']['y'];
_0x1b69f1=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x1b69f1!=_0x2b51b9)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'update':function(){
this['exists']&&!(0x0>this['zIndex'])&&(this['setProperty'](),this['parent'](),this['updateChildren'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']&&Math['floor'](this['size']['x'])&&Math['floor'](this['size']['y'])){
var _0x228f14=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x1cc012=_0x228f14['x']+this['x'],_0x228f14=_0x228f14['y']+this['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x228f14=ig['responsive']['toAnchor'](_0x1cc012,_0x228f14,ig['game']['anchorType']),_0x1cc012=_0x228f14['x'],_0x228f14=_0x228f14['y']);
var _0x288d09=0x1,_0x50ffba=0x1;
0x0>this['scale']['x']&&(_0x288d09=-0x1);
0x0>this['scale']['y']&&(_0x50ffba=-0x1);
var _0x1fffcd=ig['system']['context'];
_0x1fffcd['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x1fffcd['translate'](ig['system']['getDrawPos'](_0x1cc012),ig['system']['getDrawPos'](_0x228f14));
_0x1fffcd['rotate'](this['rotation']);
_0x1fffcd['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x288d09||0x0>_0x50ffba)_0x1fffcd['save'](),_0x1fffcd['scale'](_0x288d09,_0x50ffba);
_0x1fffcd['translate'](ig['system']['getDrawPos'](-_0x1cc012),ig['system']['getDrawPos'](-_0x228f14));
this['drawImage']();
this['drawChildren']();
(0x0>_0x288d09||0x0>_0x50ffba)&&_0x1fffcd['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x1fffcd['restore']();

}
},'drawImage':function(){
var _0x28eda5=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x26ac44=_0x28eda5['y'],_0x3057a9=this['height'];
targetX=this['x']+_0x28eda5['x']-this['width']*this['anchor']['x'];
targetY=this['y']+_0x26ac44-_0x3057a9*this['anchor']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x28eda5=ig['responsive']['toAnchor'](targetX,targetY,ig['game']['anchorType']),targetX=_0x28eda5['x'],targetY=_0x28eda5['y']);
_0x28eda5=ig['system']['context'];
_0x28eda5['save']();
_0x28eda5['translate'](ig['system']['getDrawPos'](targetX),ig['system']['getDrawPos'](targetY));
this['drawShape']();
_0x28eda5['translate'](ig['system']['getDrawPos'](-targetX),ig['system']['getDrawPos'](-targetY));
_0x28eda5['restore']();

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
'textDatas':[],'inputProperty':function(_0x3a4aa9,_0x3e7289,_0x5548f7){
if(Array['isArray'](_0x3a4aa9)){
this['textDatas']=[];
for(var _0x1e85a0='',_0x33555c=0x0;
_0x33555c<_0x3a4aa9['length'];
_0x33555c++){
var _0x186cb6=_0x3a4aa9[_0x33555c],_0x1e85a0=_0x1e85a0+_0x186cb6['text'];
this['textDatas']['push'](_0x186cb6);

}_0x3a4aa9=_0x1e85a0;

}this['parent'](_0x3a4aa9,_0x3e7289,_0x5548f7);

},'checkLines':function(){
if(this['textDatas']){
try{
var _0x2108c3=this['showText'],_0x4c0869=_0x2108c3['split']('\x0a');

}catch(_0x2669ec){
throw'text\x20not\x20detected';

}var _0x2108c3=[],_0x2a7fe5=ig['system']['context'],_0x4c0869=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x2a7fe5['save']();
_0x2a7fe5['font']=_0x4c0869;
0x0<this['strokeThickness']&&(_0x2a7fe5['strokeStyle']=this['stroke'],_0x2a7fe5['lineWidth']=this['strokeThickness']);
_0x2108c3['push']([]);
for(var _0xfc0f0a=0x0,_0x8c71dc=0x0;
_0x8c71dc<this['textDatas']['length'];
_0x8c71dc++)for(var _0x4715de=this['textDatas'][_0x8c71dc],_0x4c0869=_0x4715de['text']['split']('\x0a'),_0x4b8fd5=0x0;
_0x4b8fd5<_0x4c0869['length'];
_0x4b8fd5++){
var _0x15e97e=_0x4c0869[_0x4b8fd5]['split']('\x20');
0x0<_0x4b8fd5&&(_0xfc0f0a=0x0,_0x2108c3['push']([]));
for(var _0x16f4ef=_0x2108c3[_0x2108c3['length']-0x1],_0x171d54=0x0;
_0x171d54<_0x15e97e['length'];
_0x171d54++){
var _0x1ade41=_0x15e97e[_0x171d54];
if(0x0!=_0x1ade41['length']){
var _0x358207='\x20';
_0x8c71dc<this['textDatas']['length']-0x1?0x1<_0x4c0869['length']&&_0x4b8fd5<_0x4c0869['length']-0x1&&_0x171d54==_0x15e97e['length']-0x1&&(_0x358207=''):_0x171d54==_0x15e97e['length']-0x1&&(_0x358207='');
_0x1ade41+=_0x358207;
this['wordWrap']&&(_0x358207=_0x2a7fe5['measureText'](_0x1ade41)['width'],_0xfc0f0a+=_0x358207,_0xfc0f0a>=this['wordWrapWidth']&&(_0x2108c3['push']([]),_0x16f4ef=_0x2108c3[_0x2108c3['length']-0x1],_0xfc0f0a=_0x358207));
_0x16f4ef['push']({
'text':_0x1ade41,'fill':_0x4715de['fill']
});

}
}
}return _0x2108c3;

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
var _0x213795=ig['system']['context'],_0x3262b6=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x213795['save']();
_0x213795['font']=_0x3262b6;
for(var _0x3262b6=null,_0xa2d041=0x0,_0x3eadf9=0x0;
_0x3eadf9<this['lines']['length'];
_0x3eadf9++){
for(var _0x22f22e=this['lines'][_0x3eadf9],_0x7550b=0x0,_0x288174=0x0;
_0x288174<_0x22f22e['length'];
_0x288174++)var _0x3976d0=_0x213795['measureText'](_0x22f22e[_0x288174]['text'])['width'],_0x7550b=_0x7550b+_0x3976d0;
_0x3262b6?_0x7550b>_0x3262b6&&(_0x3262b6=_0x7550b):_0x3262b6=_0x7550b;
_0xa2d041+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x3262b6+this['strokeThickness'];
this['height']=_0xa2d041+this['strokeThickness'];
_0x213795['restore']();

}else this['parent']();

},'draw':function(){
if(this['textDatas']){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x3a75a7=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x14a3ed=_0x3a75a7['x']+this['x'],_0x30e61d=_0x3a75a7['y']+this['y'],_0x3a75a7=_0x14a3ed-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x524313=_0x30e61d-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0x428ae0=ig['responsive']['toAnchor'](_0x3a75a7,_0x524313,ig['game']['anchorType']),_0x3a75a7=_0x428ae0['x'],_0x524313=_0x428ae0['y'],_0x428ae0=ig['responsive']['toAnchor'](_0x14a3ed,_0x30e61d,ig['game']['anchorType']),_0x14a3ed=_0x428ae0['x'],_0x30e61d=_0x428ae0['y'];
var _0x2f722d=_0x428ae0=0x1;
0x0>this['scale']['x']&&(_0x428ae0=-0x1);
0x0>this['scale']['y']&&(_0x2f722d=-0x1);
var _0xb66e5c=ig['system']['context'],_0x17a6d7=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0xb66e5c['save']();
0x1!=this['alpha']&&(_0xb66e5c['globalAlpha']=this['alpha']);
_0xb66e5c['translate'](ig['system']['getDrawPos'](_0x14a3ed),ig['system']['getDrawPos'](_0x30e61d));
_0xb66e5c['rotate'](this['rotation']);
_0xb66e5c['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x428ae0||0x0>_0x2f722d)_0xb66e5c['save'](),_0xb66e5c['scale'](_0x428ae0,_0x2f722d);
_0xb66e5c['translate'](ig['system']['getDrawPos'](-_0x14a3ed),ig['system']['getDrawPos'](-_0x30e61d));
_0xb66e5c['textBaseline']='alphabetic';
_0xb66e5c['font']=_0x17a6d7;
_0xb66e5c['textAlign']='left';
_0xb66e5c['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0xb66e5c['save'](),_0xb66e5c['shadowOffsetX']=this['style']['shadowOffsetX'],_0xb66e5c['shadowOffsetY']=this['style']['shadowOffsetY'],_0xb66e5c['shadowColor']=this['style']['shadowColor'],_0xb66e5c['shadowBlur']=this['style']['shadowBlur']);
for(_0x14a3ed=0x0;
_0x14a3ed<this['lines']['length'];
_0x14a3ed++){
for(var _0x30e61d=this['lines'][_0x14a3ed],_0x17a6d7=this['fontSize']+this['lineSpacing'],_0x17a6d7=_0x524313-this['lineSpacing']+0.8*_0x17a6d7+_0x14a3ed*_0x17a6d7,_0x476698=0x0,_0x42d957=0x0;
_0x42d957<_0x30e61d['length'];
_0x42d957++)var _0x413b50=_0x30e61d[_0x42d957],_0x96c47f=_0x413b50['text'],_0x16a2ee=_0xb66e5c['measureText'](_0x96c47f)['width'],_0x476698=_0x476698+_0x16a2ee;
for(var _0x290489=_0x3a75a7-_0x476698*this['textAnchor']['x'],_0x42d957=_0x476698=0x0;
_0x42d957<_0x30e61d['length'];
_0x42d957++){
var _0x413b50=_0x30e61d[_0x42d957],_0x96c47f=_0x413b50['text'],_0x115d36=_0x290489+_0x476698,_0x16a2ee=_0xb66e5c['measureText'](_0x96c47f)['width'];
0x0<this['strokeThickness']&&(_0xb66e5c['strokeStyle']=this['stroke'],_0xb66e5c['lineWidth']=this['strokeThickness'],_0xb66e5c['strokeText'](_0x96c47f,_0x115d36,_0x17a6d7));
_0x476698+=_0x16a2ee;

}
}this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0xb66e5c['restore']();
for(_0x14a3ed=0x0;
_0x14a3ed<this['lines']['length'];
_0x14a3ed++){
_0x30e61d=this['lines'][_0x14a3ed];
_0x17a6d7=this['fontSize']+this['lineSpacing'];
_0x17a6d7=_0x524313-this['lineSpacing']+0.8*_0x17a6d7+_0x14a3ed*_0x17a6d7;
for(_0x42d957=_0x476698=0x0;
_0x42d957<_0x30e61d['length'];
_0x42d957++)_0x413b50=_0x30e61d[_0x42d957],_0x96c47f=_0x413b50['text'],_0x16a2ee=_0xb66e5c['measureText'](_0x96c47f)['width'],_0x476698+=_0x16a2ee;
_0x290489=_0x3a75a7-_0x476698*this['textAnchor']['x'];
for(_0x42d957=_0x476698=0x0;
_0x42d957<_0x30e61d['length'];
_0x42d957++)_0x413b50=_0x30e61d[_0x42d957],_0x96c47f=_0x413b50['text'],_0x115d36=_0x290489+_0x476698,_0x16a2ee=_0xb66e5c['measureText'](_0x96c47f)['width'],_0xb66e5c['fillStyle']=_0x413b50['fill'],_0xb66e5c['fillText'](_0x96c47f,_0x115d36,_0x17a6d7),_0x476698+=_0x16a2ee;

}this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0xb66e5c['restore']();
this['drawChildren']();
(0x0>_0x428ae0||0x0>_0x2f722d)&&_0xb66e5c['restore']();
0x1!=this['alpha']&&(_0xb66e5c['globalAlpha']=0x1);
_0xb66e5c['restore']();

}
}else this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.click-btn')['requires']('game.entities.addon.sprite','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityClickBtn=EntitySprite['extend']({
'name':'click-btn','btnType':0x1,'clickableLayer':null,'setProperties':function(_0x23d67e){
this['parent'](_0x23d67e);
this['onStartClick']=new ig['AddSignal'](this);
this['onGoing']=!0x1;
this['inputEnabled']=!0x0;
this['anchor']['setTo'](0.5);

},'createEffect':function(_0x23ff47){
var _0x23766b=1.5*this['width'],_0x23766b=ig['game']['spawnEntity'](EntityClickEffect,0x0,0x0,{
'width':_0x23766b,'height':_0x23766b
});
_0x23766b['isResponsive']=this['isResponsive'];
_0x23766b['setShape']();
this['addChild'](_0x23766b);
_0x23766b['activate'](_0x23ff47);

},'setFrame':function(){
this['parent']();

},'changePage':function(_0x1a98d3){
ig['game']['changePage'](_0x1a98d3);

},'moreGames':function(){
this['setProperty']();
this['div_layer_name']=this['name']='more-games';
_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']();

},'show':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x5bac68=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x5bac68);

}
},'hide':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x4d1403=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x4d1403);

}
},'tweenClick':function(){
csound['sfxPlay']('click');
var _0x268b48=0.9*this['scale']['x'],_0x23db34=0.9*this['scale']['y'];
this['createEffect'](97.5);
new Tweener(this['scale'])['to']({
'x':_0x268b48,'y':_0x23db34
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
'fill':'white','init':function(_0x1fd7f6,_0x5c3bff,_0x3aef10){
this['parent'](_0x1fd7f6,_0x5c3bff,_0x3aef10);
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

},'activate':function(_0x2faf5d){
var _0x526947=this['width'];
this['outerCircle']['diameter']=0x0;
this['innerCircle']['diameter']=0x0;
var _0x2ce46c=new ig['TweenDef'](this['innerCircle'])['to']({
'diameter':_0x526947
},_0x2faf5d)['onComplete'](function(){
this['kill']();

}['bind'](this));
new ig['TweenDef'](this['outerCircle'])['to']({
'diameter':_0x526947
},_0x2faf5d)['chain'](_0x2ce46c)['start']();

},'drawShape':function(){
var _0x9d9d17=ig['system']['context'];
_0x9d9d17['save']();
var _0xacb6f3=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']),_0xacb6f3=ig['game']['geom']['circle'](_0xacb6f3['centerX'],_0xacb6f3['centerY'],this['outerCircle']['diameter']),_0x340bcd=ig['game']['geom']['circle'](_0xacb6f3['x'],_0xacb6f3['y'],this['innerCircle']['diameter']);
_0x9d9d17['beginPath']();
_0x9d9d17['arc'](_0xacb6f3['x'],_0xacb6f3['y'],_0xacb6f3['radius'],0x0,0x2*Math['PI']);
_0x9d9d17['arc'](_0x340bcd['x'],_0x340bcd['y'],_0x340bcd['radius'],0x0,0x2*Math['PI'],!0x0);
_0x9d9d17['fillStyle']=this['fill'];
_0x9d9d17['fill']();
_0x9d9d17['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.sound-btn')['requires']('game.entities.addon.sprite')['defines'](function(){
EntitySoundBtn=EntitySprite['extend']({
'mode':'music','init':function(_0x45f6fb,_0x1a2c14,_0x454b54){
this['parent'](_0x45f6fb,_0x1a2c14,_0x454b54);

},'setProperties':function(_0xf7139c){
this['parent'](_0xf7139c);
this['anchor']['setTo'](0.5);
this['text']=ig['game']['addText'](0x0,0x0,'',0x14,fonts['font1']);
this['text']['anchor']['setTo'](0.5);
this['text']['isResponsive']=this['isResponsive'];
this['addChild'](this['text']);
this['inputEnabled']=!0x0;
this['onClick']['add'](function(){
var _0x287828='musicOn';
'sound'==this['mode']&&(_0x287828='soundOn');
ig['game']['sessionData'][_0x287828]=!ig['game']['sessionData'][_0x287828];
ig['game']['save'](_0x287828,ig['game']['sessionData'][_0x287828]);
'music'==this['mode']?ig['game']['sessionData'][_0x287828]?ig['soundHandler']['bgmPlayer']['unmute']():ig['soundHandler']['bgmPlayer']['mute']():ig['game']['sessionData'][_0x287828]?ig['soundHandler']['sfxPlayer']['unmute']():ig['soundHandler']['sfxPlayer']['mute']();

},this);

},'update':function(){
this['parent']();
var _0x2cf9ef='musicOn';
'sound'==this['mode']&&(_0x2cf9ef='soundOn');
var _0x4fc148=_STRINGS['Game']['off'],_0x20af87='white',_0x5214f9='ingame/ui/base-btn';
ig['game']['sessionData'][_0x2cf9ef]&&(_0x4fc148=_STRINGS['Game']['on'],_0x20af87='#2a553a',_0x5214f9='ingame/ui/base-btn2');
this['frameName']=_0x5214f9;
this['text']['fill']=_0x20af87;
this['text']['setText'](_0x4fc148);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.options')['requires']('game.entities.addon.group','plugins.addon.add-signal')['defines'](function(){
EntityOptions=EntityGroup['extend']({
'name':'setting-group','init':function(_0x3778f7,_0x2408ac,_0x11b93a){
this['parent'](_0x3778f7,_0x2408ac,_0x11b93a);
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
var _0x4fd76c=ig['game']['addText'](-0x1,0x0,_STRINGS['Buttons']['ok'],0x23,fonts['font1']);
_0x4fd76c['anchor']['setTo'](0.5);
_0x4fd76c['fill']='white';
this['okBtn']['addChild'](_0x4fd76c);
this['setStartVolume']();

},'pauseFunction':function(){
this['mode']='pause';
this['showTitle']['setText'](_STRINGS['Game']['paused']);
this['okBtn']['x']+=0.6*this['okBtn']['size']['x'];
this['homeBtn']=ig['CallAsset']['addFrame'](this['okBtn']['x']-1.2*this['okBtn']['size']['x'],this['okBtn']['y'],'ingame/buttons/home-btn',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](ig['game']['disableBtns'],ig['game']);
this['homeBtn']['onClick']['add'](function(_0x5f2c2f){
curState()['bgmStop']();
_0x5f2c2f['changePage'](LevelMainmenu);

},this);
this['add'](this['homeBtn']);

},'setStartVolume':function(){
this['y']=1.1*-this['bg']['size']['y'];
this['alpha']=0x0;
this['visible']=!0x1;
curState()['greyBg']['alpha']=0x0;

},'moreBtnSetting':function(){
if(_SETTINGS['MoreGames']['Enabled']){
var _0x226566=ig['game']['director']['levels']['indexOf'](LevelMainmenu);
ig['game']['director']['currentLevel']==_0x226566&&(this['isActive']?curState()['moreBtn']['hide']():curState()['moreBtn']['show']());

}
},'buttonEnabled':function(){
this['okBtn']['inputEnabled']=this['isActive']?!0x0:!0x1;

},'appear':function(){
if(!this['onGoing']){
this['onStartPause']['dispatch']();
this['visible']=this['isActive']=this['onGoing']=!0x0;
this['buttonEnabled']();
this['moreBtnSetting']();
var _0x1db317=curState()['centerY']-0.5*this['bg']['size']['y'];
curState()['greyBg']['visible']=!0x0;
new Tweener(curState()['greyBg'])['to']({
'alpha':0x1
},0.3)['start']();
new Tweener(this)['to']({
'alpha':0x1,'y':_0x1db317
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
var _0x52feee=1.1*-this['bg']['size']['y'];
new Tweener(this)['to']({
'alpha':0x0,'y':_0x52feee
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
var _0x4d1d01=this['bgmBarBg']['size']['x'],_0x15936f=ig['game']['pointer']['pos']['x']-this['gBgmBar']['pos']['x'];
0x0>_0x15936f&&(_0x15936f=0x0);
_0x15936f>this['bgmBarBg']['size']['x']&&(_0x15936f=this['bgmBarBg']['size']['x']);
_0x4d1d01=_0x15936f/_0x4d1d01;
ig['soundHandler']['bgmPlayer']['volume'](_0x4d1d01);
ig['game']['sessionData']['bgmVol']=_0x4d1d01;
'vn-ctrl'==curState()['name']&&curState()['bgmVolume'](ig['game']['sessionData']['bgmVol']);

}
},'updateSfx':function(){
if(this['isActive']&&this['isSfxClicked']){
var _0x19b3da=this['sfxBarBg']['size']['x'],_0xf7aea2=ig['game']['pointer']['pos']['x']-this['gSfxBar']['pos']['x'];
0x0>_0xf7aea2&&(_0xf7aea2=0x0);
_0xf7aea2>this['sfxBarBg']['size']['x']&&(_0xf7aea2=this['sfxBarBg']['size']['x']);
_0x19b3da=_0xf7aea2/_0x19b3da;
ig['soundHandler']['sfxPlayer']['volume'](_0x19b3da);
ig['game']['sessionData']['sfxVol']=_0x19b3da;
'vn-ctrl'==curState()['name']&&curState()['bgmVolume'](ig['game']['sessionData']['bgmVol']);

}
},'update':function(){
this['parent']();
this['updateBgm']();
this['updateSfx']();
var _0x195bd8=0.5*this['bgmSlider']['size']['x'],_0x5be88a=this['bgmBarBg']['size']['x']-0.5*this['bgmSlider']['size']['x'],_0x2ea65a=ig['game']['sessionData']['bgmVol']*this['bgmBarBg']['size']['x'];
_0x2ea65a<_0x195bd8?_0x2ea65a=_0x195bd8:_0x2ea65a>_0x5be88a&&(_0x2ea65a=_0x5be88a);
var _0x1478a7=ig['game']['sessionData']['sfxVol']*this['sfxBarBg']['size']['x'];
_0x1478a7<_0x195bd8?_0x1478a7=_0x195bd8:_0x1478a7>_0x5be88a&&(_0x1478a7=_0x5be88a);
this['bgmSlider']['x']=_0x2ea65a;
this['sfxSlider']['x']=_0x1478a7;
this['bgmBar']['size']['x']=_0x2ea65a;
this['sfxBar']['size']['x']=_0x1478a7;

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

},'addSprite':function(_0x20e17b,_0x3737da,_0x2ecab0,_0x17c38f,_0x247da6){
_0x20e17b=new EntitySprite(_0x20e17b,_0x3737da,_0x247da6);
_0x20e17b['setProperties'](_0x2ecab0,_0x17c38f);
return _0x20e17b;

},'addZIndex':function(){
for(var _0x4ce2ce=0x0;
_0x4ce2ce<this['group']['length'];
_0x4ce2ce++){
var _0x1a270e=this['group'][_0x4ce2ce],_0x25a93d=ig['game']['entities'][ig['game']['entities']['length']-0x1]['zIndex'];
ig['game']['entities']['push'](_0x1a270e);
_0x1a270e['zIndex']=_0x25a93d+_0x4ce2ce+0x1;
ig['game']['sortEntitiesDeferred']();

}
},'update':function(){
for(var _0x140313=0x0;
_0x140313<this['group']['length'];
_0x140313++)this['group'][_0x140313]['update']();

},'draw':function(){
if(this['visible']){
for(var _0x453eb2=0x0;
_0x453eb2<this['group']['length'];
_0x453eb2++)this['group'][_0x453eb2]['draw']();
_0x453eb2=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['game']['geomDebug']['rect'](_0x453eb2,'white',this['alpha']);

}
},'close':function(_0x3b2221){
!this['isRunning']&&!this['isClosed']&&(curState()['curtainBg']&&(curState()['curtainBg']['visible']=!0x0),this['isRunning']=this['visible']=!0x0,this['stateIdx']=_0x3b2221,new Tweener(this)['to']({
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

},'loadLevel':function(_0x2383b6){
ig['game']['addOnReady']=!0x1;
this['parent'](_0x2383b6);

},'disableBtns':function(){
for(var _0x4db0d5=0x0;
_0x4db0d5<ig['game']['entities']['length'];
_0x4db0d5++)ig['game']['entities'][_0x4db0d5]['inputEnabled']=!0x1;
_SETTINGS['MoreGames']['Enabled']&&curState()['moreBtn']&&curState()['moreBtn']['exists']&&curState()['moreBtn']['hide']();

},'updateGroups':function(){
for(var _0x21b297=0x0;
_0x21b297<this['groups']['length'];
_0x21b297++)this['groups'][_0x21b297]['update']();

},'drawGroups':function(){
for(var _0x46fb56=0x0;
_0x46fb56<this['groups']['length'];
_0x46fb56++)this['groups'][_0x46fb56]['draw']();

},'update':function(){
if(ig['game']['addOnReady']){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['customTime']&&this['customTime']['update']();
this['updateGroups']();
this['transition']&&this['transition']['update']();
this['checkEntities']();
for(var _0x323ef4=0x0;
_0x323ef4<this['_deferredKill']['length'];
_0x323ef4++)this['_deferredKill'][_0x323ef4]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x323ef4]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x3fe4c3 in this['backgroundAnims']){
var _0x323ef4=this['backgroundAnims'][_0x3fe4c3],_0x31631e;
for(_0x31631e in _0x323ef4)_0x323ef4[_0x31631e]['update']();

}
}else this['parent']();

},'draw':function(){
if(ig['game']['addOnReady']){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x3d6993;
for(_0x3d6993=0x0;
_0x3d6993<this['backgroundMaps']['length'];
_0x3d6993++){
var _0xf9fe05=this['backgroundMaps'][_0x3d6993];
if(_0xf9fe05['foreground'])break;
_0xf9fe05['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0xf9fe05['draw']();

}this['drawGroups']();
this['transition']&&this['transition']['draw']();
for(_0x3d6993;
_0x3d6993<this['backgroundMaps']['length'];
_0x3d6993++)_0xf9fe05=this['backgroundMaps'][_0x3d6993],_0xf9fe05['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xf9fe05['draw']();

}else this['parent']();

},'parentPos':function(_0x1831be){
for(var _0x755a0b={
'x':0x0,'y':0x0
},_0x2b9ba2=!0x1;
!_0x2b9ba2;
)_0x755a0b=this['countPos'](_0x1831be,_0x755a0b),_0x1831be['groupParent']?_0x1831be=_0x1831be['groupParent']:_0x2b9ba2=!0x0;
return _0x755a0b;

},'countPos':function(_0x3a00f5,_0x21a7ea){
_0x21a7ea['x']+=_0x3a00f5['x'];
_0x21a7ea['y']+=_0x3a00f5['y'];
return _0x21a7ea;

},'checkVisibility':function(_0x92dec6){
var _0x412eed=!0x0;
if(_0x92dec6['visible'])for(var _0x34732e=!0x1;
!_0x34732e;
)_0x92dec6['groupParent']?(_0x92dec6=_0x92dec6['groupParent'],_0x92dec6['visible']||_0x92dec6['forseenVisible']||(_0x412eed=!0x1)):_0x34732e=!0x0;
else _0x92dec6['forseenVisible']||(_0x412eed=!0x1);
return _0x412eed;

},'checkZIndexGroups':function(){
for(var _0x5c6fc2=this['tempZIndex']=0x0;
_0x5c6fc2<this['groups']['length'];
_0x5c6fc2++){
var _0x5f2c6d=this['groups'][_0x5c6fc2];
_0x5f2c6d['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x5f2c6d['children']&&0x0<_0x5f2c6d['children']['length']&&this['checkZIndexChildren'](_0x5f2c6d);

}this['sortEntitiesDeferred']();

},'checkZIndexChildren':function(_0x6d5ca8){
_0x6d5ca8=_0x6d5ca8['children'];
for(var _0x602f78=0x0;
_0x602f78<_0x6d5ca8['length'];
_0x602f78++){
var _0x5e3699=_0x6d5ca8[_0x602f78];
_0x5e3699['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x5e3699['children']&&0x0<_0x5e3699['children']['length']&&this['checkZIndexChildren'](_0x5e3699);

}
},'generateFrameNames':function(_0x372597,_0x436400,_0x2eb6dc){
_0x2eb6dc=_0x2eb6dc?_0x2eb6dc:[];
for(var _0x9dfedc=[];
_0x372597<=_0x436400;
_0x372597++)0x0<=_0x2eb6dc['indexOf'](_0x372597)||_0x9dfedc['push'](_0x372597);
return _0x9dfedc;

},'addGroup':function(_0x87ba6b,_0x56d399,_0x1f46b2,_0x37ddea){
_0x37ddea=_0x37ddea?_0x37ddea:EntityGroup;
return ig['game']['spawnEntity'](_0x37ddea,_0x87ba6b,_0x56d399,_0x1f46b2);

},'addText':function(_0x2042cd,_0x2ba3dd,_0xe6cc95,_0x3c3759,_0x3e559e,_0x3edb7f,_0x35bfb2){
_0x35bfb2=_0x35bfb2?_0x35bfb2:EntityCustomText;
_0x2042cd=ig['game']['spawnEntity'](_0x35bfb2,_0x2042cd,_0x2ba3dd,_0x3edb7f);
_0x2042cd['inputProperty'](_0xe6cc95,_0x3c3759,_0x3e559e);
return _0x2042cd;

},'changePage':function(_0xe50835){
ig['game']['disableBtns']();
var _0x205946=isNaN(_0xe50835)?ig['game']['director']['levels']['indexOf'](_0xe50835):_0xe50835;
this['transition']?ig['game']['transition']['close'](_0x205946):ig['game']['director']['jumpTo'](_0xe50835);

},'decideHHMMSS':function(_0x2a0944){
_0x2a0944=this['countSec'](_0x2a0944);
var _0x3bb3e7=parseInt(_0x2a0944/0xe10),_0x504716=_0x2a0944-0xe10*_0x3bb3e7;
_0x2a0944=parseInt(_0x504716/0x3c);
var _0x504716=parseInt(_0x504716-0x3c*_0x2a0944),_0x4f49f6=_0x3bb3e7+'';
0xa>_0x3bb3e7&&(_0x4f49f6='0'+_0x3bb3e7);
_0x3bb3e7=_0x2a0944+'';
0xa>_0x2a0944&&(_0x3bb3e7='0'+_0x2a0944);
_0x2a0944=_0x504716+'';
0xa>_0x504716&&(_0x2a0944='0'+_0x504716);
return{
'h':_0x4f49f6,'m':_0x3bb3e7,'s':_0x2a0944
};

},'countMin':function(_0x64fa8a){
_0x64fa8a=this['countSec'](_0x64fa8a);
var _0x57107a=parseInt(_0x64fa8a/0x3c);
_0x64fa8a=parseInt(_0x64fa8a-0x3c*_0x57107a);
var _0x3fbe4b=_0x57107a+'';
0xa>_0x57107a&&(_0x3fbe4b='0'+_0x57107a);
_0x57107a=_0x64fa8a+'';
0xa>_0x64fa8a&&(_0x57107a='0'+_0x64fa8a);
return _0x3fbe4b+':'+_0x57107a;

},'countSec':function(_0x4b438d){
var _0xea9a17=Math['floor'](_0x4b438d),_0x434438=_0xea9a17;
0x0<_0xea9a17?0x0<_0x4b438d%_0xea9a17&&(_0x434438=_0xea9a17+0x1):_0x434438=_0x4b438d>_0xea9a17?_0x434438+0x1:0x0;
return _0x434438;

},'writeThousands':function(_0x40d329){
var _0x3f1bb3=_0x40d329+'';
if(0x3e8<=_0x40d329){
_0x40d329=0x0;
for(var _0x764693=_0x3f1bb3,_0x3f1bb3='',_0x6de5ba=_0x764693['length']-0x1;
0x0<=_0x6de5ba;
_0x6de5ba--){
var _0x33736d=_0x764693[_0x6de5ba];
0x0==_0x40d329%0x3&&_0x6de5ba<_0x764693['length']-0x1&&(_0x33736d+=',',_0x40d329=0x0);
_0x3f1bb3=_0x33736d+_0x3f1bb3;
_0x40d329++;

}
}return _0x3f1bb3;

},'upperCase':function(_0x505528){
return _0x505528[0x0]['toUpperCase']()+_0x505528['slice'](0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweener')['requires']('impact.game','plugins.addon.state-addon')['defines'](function(){
ig['Game']['inject']({
'update':function(){
this['parent']();
for(var _0x55ebf4=0x0;
_0x55ebf4<ig['Tweener']['tweens']['length'];
_0x55ebf4++){
var _0xfc8367=ig['Tweener']['tweens'][_0x55ebf4];
_0xfc8367['_running']&&_0xfc8367['update']();

}
}
});
ig['Tweener']={
'tweens':[],'addTween':function(_0x21ab84){
this['tweens']['push'](_0x21ab84);

},'clearTweens':function(){
this['tweens']=[];

},'removeTween':function(_0x43443f){
_0x43443f=this['tweens']['indexOf'](_0x43443f);
this['tweens']['splice'](_0x43443f,0x1);

},'pause':function(){
for(var _0x265a23=0x0;
_0x265a23<this['tweens']['length'];
_0x265a23++)this['tweens'][_0x265a23]['pause']();

},'resume':function(){
for(var _0x376a03=0x0;
_0x376a03<this['tweens']['length'];
_0x376a03++)this['tweens'][_0x376a03]['resume']();

},'Easing':{
'Linear':{
'EaseNone':function(_0x5eff7d){
return _0x5eff7d;

}
},'Quadratic':{
'EaseIn':function(_0x27e469){
return _0x27e469*_0x27e469;

},'EaseOut':function(_0x1278bc){
return-_0x1278bc*(_0x1278bc-0x2);

},'EaseInOut':function(_0x5b03db){
return 0x1>(_0x5b03db*=0x2)?0.5*_0x5b03db*_0x5b03db:-0.5*(--_0x5b03db*(_0x5b03db-0x2)-0x1);

}
},'Cubic':{
'EaseIn':function(_0x1c779e){
return _0x1c779e*_0x1c779e*_0x1c779e;

},'EaseOut':function(_0x500a1b){
return--_0x500a1b*_0x500a1b*_0x500a1b+0x1;

},'EaseInOut':function(_0x3f318d){
return 0x1>(_0x3f318d*=0x2)?0.5*_0x3f318d*_0x3f318d*_0x3f318d:0.5*((_0x3f318d-=0x2)*_0x3f318d*_0x3f318d+0x2);

}
},'Quartic':{
'EaseIn':function(_0x1f10b5){
return _0x1f10b5*_0x1f10b5*_0x1f10b5*_0x1f10b5;

},'EaseOut':function(_0x10c792){
return-(--_0x10c792*_0x10c792*_0x10c792*_0x10c792-0x1);

},'EaseInOut':function(_0x1cfd6d){
return 0x1>(_0x1cfd6d*=0x2)?0.5*_0x1cfd6d*_0x1cfd6d*_0x1cfd6d*_0x1cfd6d:-0.5*((_0x1cfd6d-=0x2)*_0x1cfd6d*_0x1cfd6d*_0x1cfd6d-0x2);

}
},'Quintic':{
'EaseIn':function(_0x2362c9){
return _0x2362c9*_0x2362c9*_0x2362c9*_0x2362c9*_0x2362c9;

},'EaseOut':function(_0x5e460c){
return(_0x5e460c-=0x1)*_0x5e460c*_0x5e460c*_0x5e460c*_0x5e460c+0x1;

},'EaseInOut':function(_0x33e00f){
return 0x1>(_0x33e00f*=0x2)?0.5*_0x33e00f*_0x33e00f*_0x33e00f*_0x33e00f*_0x33e00f:0.5*((_0x33e00f-=0x2)*_0x33e00f*_0x33e00f*_0x33e00f*_0x33e00f+0x2);

}
},'Sinusoidal':{
'EaseIn':function(_0x2b88b3){
return-Math['cos'](_0x2b88b3*Math['PI']/0x2)+0x1;

},'EaseOut':function(_0x175b38){
return Math['sin'](_0x175b38*Math['PI']/0x2);

},'EaseInOut':function(_0x513261){
return-0.5*(Math['cos'](Math['PI']*_0x513261)-0x1);

}
},'Exponential':{
'EaseIn':function(_0x6dc113){
return 0x0==_0x6dc113?0x0:Math['pow'](0x2,0xa*(_0x6dc113-0x1));

},'EaseOut':function(_0x396cab){
return 0x1==_0x396cab?0x1:-Math['pow'](0x2,-0xa*_0x396cab)+0x1;

},'EaseInOut':function(_0x33f651){
return 0x0==_0x33f651?0x0:0x1==_0x33f651?0x1:0x1>(_0x33f651*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x33f651-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x33f651-0x1))+0x2);

}
},'Circular':{
'EaseIn':function(_0x22d064){
return-(Math['sqrt'](0x1-_0x22d064*_0x22d064)-0x1);

},'EaseOut':function(_0x5bb4e6){
return Math['sqrt'](0x1- --_0x5bb4e6*_0x5bb4e6);

},'EaseInOut':function(_0x312a41){
return 0x1>(_0x312a41/=0.5)?-0.5*(Math['sqrt'](0x1-_0x312a41*_0x312a41)-0x1):0.5*(Math['sqrt'](0x1-(_0x312a41-=0x2)*_0x312a41)+0x1);

}
},'Elastic':{
'EaseIn':function(_0x269f06){
var _0x3b2314,_0x3b0b53=0.1,_0x16c04c=0.4;
if(0x0==_0x269f06)return 0x0;
if(0x1==_0x269f06)return 0x1;
_0x16c04c||(_0x16c04c=0.3);
!_0x3b0b53||0x1>_0x3b0b53?(_0x3b0b53=0x1,_0x3b2314=_0x16c04c/0x4):_0x3b2314=_0x16c04c/(0x2*Math['PI'])*Math['asin'](0x1/_0x3b0b53);
return-(_0x3b0b53*Math['pow'](0x2,0xa*(_0x269f06-=0x1))*Math['sin'](0x2*(_0x269f06-_0x3b2314)*Math['PI']/_0x16c04c));

},'EaseOut':function(_0x1ade3e){
var _0x5b588d,_0x54bb06=0.1,_0x46200a=0.4;
if(0x0==_0x1ade3e)return 0x0;
if(0x1==_0x1ade3e)return 0x1;
_0x46200a||(_0x46200a=0.3);
!_0x54bb06||0x1>_0x54bb06?(_0x54bb06=0x1,_0x5b588d=_0x46200a/0x4):_0x5b588d=_0x46200a/(0x2*Math['PI'])*Math['asin'](0x1/_0x54bb06);
return _0x54bb06*Math['pow'](0x2,-0xa*_0x1ade3e)*Math['sin'](0x2*(_0x1ade3e-_0x5b588d)*Math['PI']/_0x46200a)+0x1;

},'EaseInOut':function(_0x2a29f6){
var _0x495258,_0x2b0e0b=0.1,_0x5b2bc1=0.4;
if(0x0==_0x2a29f6)return 0x0;
if(0x1==_0x2a29f6)return 0x1;
_0x5b2bc1||(_0x5b2bc1=0.3);
!_0x2b0e0b||0x1>_0x2b0e0b?(_0x2b0e0b=0x1,_0x495258=_0x5b2bc1/0x4):_0x495258=_0x5b2bc1/(0x2*Math['PI'])*Math['asin'](0x1/_0x2b0e0b);
return 0x1>(_0x2a29f6*=0x2)?-0.5*_0x2b0e0b*Math['pow'](0x2,0xa*(_0x2a29f6-=0x1))*Math['sin'](0x2*(_0x2a29f6-_0x495258)*Math['PI']/_0x5b2bc1):0.5*_0x2b0e0b*Math['pow'](0x2,-0xa*(_0x2a29f6-=0x1))*Math['sin'](0x2*(_0x2a29f6-_0x495258)*Math['PI']/_0x5b2bc1)+0x1;

}
},'Back':{
'EaseIn':function(_0x8bc895){
return _0x8bc895*_0x8bc895*(2.70158*_0x8bc895-1.70158);

},'EaseOut':function(_0x22a12b){
return(_0x22a12b-=0x1)*_0x22a12b*(2.70158*_0x22a12b+1.70158)+0x1;

},'EaseInOut':function(_0x3aca7f){
return 0x1>(_0x3aca7f*=0x2)?0.5*_0x3aca7f*_0x3aca7f*(3.5949095*_0x3aca7f-2.5949095):0.5*((_0x3aca7f-=0x2)*_0x3aca7f*(3.5949095*_0x3aca7f+2.5949095)+0x2);

}
},'Bounce':{
'EaseIn':function(_0x12d880){
return 0x1-ig['Tweener']['Easing']['Bounce']['EaseOut'](0x1-_0x12d880);

},'EaseOut':function(_0x47838c){
return(_0x47838c/=0x1)<0x1/2.75?7.5625*_0x47838c*_0x47838c:_0x47838c<0x2/2.75?7.5625*(_0x47838c-=1.5/2.75)*_0x47838c+0.75:_0x47838c<2.5/2.75?7.5625*(_0x47838c-=2.25/2.75)*_0x47838c+0.9375:7.5625*(_0x47838c-=2.625/2.75)*_0x47838c+0.984375;

},'EaseInOut':function(_0x5acca1){
return 0.5>_0x5acca1?0.5*ig['Tweener']['Easing']['Bounce']['EaseIn'](0x2*_0x5acca1):0.5*ig['Tweener']['Easing']['Bounce']['EaseOut'](0x2*_0x5acca1-0x1)+0.5;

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
},'init':function(_0x49b33b,_0x56195b,_0x158ac3){
this['_obj']=_0x49b33b;
_0x56195b&&ig['merge'](this['_props'],_0x56195b);
_0x158ac3&&ig['merge'](this['_settings'],_0x158ac3);

},'start':function(){
ig['Tweener']['addTween'](this);
this['_loopIndex']=this['_settings']['loopCount'];
this['_started']=this['_running']=!0x0;
this['_elapsed']=0x0;
this['_timer']=new ig['Timer']();
this['_value']=0x0;
for(var _0x471487 in this['_props'])this['_initEnd'](_0x471487,this['_props'],this['_objEnd']);
for(var _0x2cb88f in this['_objEnd'])this['_initStart'](_0x2cb88f,this['_objEnd'],this['_obj'],this['_objStart']),this['_initDelta'](_0x2cb88f,this['_objDelta'],this['_obj'],this['_objEnd']);
this['_settings']['onStart']&&(this['_startCallbackCalled']=!0x0);
return this;

},'_isEmptyArray':function(_0x24fe17){
return!(void 0x0!==typeof _0x24fe17&&0x0<_0x24fe17['length']);

},'_initEnd':function(_0x59ba24,_0x3fd4b5,_0x3fe0c8){
if('object'!==typeof _0x3fd4b5[_0x59ba24])_0x3fe0c8[_0x59ba24]=_0x3fd4b5[_0x59ba24];
else for(subprop in _0x3fd4b5[_0x59ba24])_0x3fe0c8[_0x59ba24]||(_0x3fe0c8[_0x59ba24]={

}),this['_initEnd'](subprop,_0x3fd4b5[_0x59ba24],_0x3fe0c8[_0x59ba24]);

},'_initStart':function(_0x52596c,_0x4aea8d,_0xeaca42,_0xfbbcf4){
if('object'!==typeof _0xeaca42[_0x52596c])'undefined'!==typeof _0x4aea8d[_0x52596c]&&(_0xfbbcf4[_0x52596c]=_0xeaca42[_0x52596c]);
else for(var _0xf90312 in _0xeaca42[_0x52596c])_0xfbbcf4[_0x52596c]||(_0xfbbcf4[_0x52596c]={

}),'undefined'!==typeof _0x4aea8d[_0x52596c]&&this['_initStart'](_0xf90312,_0x4aea8d[_0x52596c],_0xeaca42[_0x52596c],_0xfbbcf4[_0x52596c]);

},'_initDelta':function(_0x7462cd,_0x419195,_0x3cff57,_0x4bdb82){
if('object'!==typeof _0x4bdb82[_0x7462cd])_0x419195[_0x7462cd]=_0x4bdb82[_0x7462cd]-_0x3cff57[_0x7462cd];
else for(var _0x13e647 in _0x4bdb82[_0x7462cd])_0x419195[_0x7462cd]||(_0x419195[_0x7462cd]={

}),this['_initDelta'](_0x13e647,_0x419195[_0x7462cd],_0x3cff57[_0x7462cd],_0x4bdb82[_0x7462cd]);

},'_propSet':function(_0x3c22d3,_0x1c96df,_0x5ddaaf){
if('object'!==typeof _0x1c96df[_0x3c22d3])_0x5ddaaf[_0x3c22d3]=_0x1c96df[_0x3c22d3];
else for(var _0x2abe9f in _0x1c96df[_0x3c22d3])_0x5ddaaf[_0x3c22d3]||(_0x5ddaaf[_0x3c22d3]={

}),this['_propSet'](_0x2abe9f,_0x1c96df[_0x3c22d3],_0x5ddaaf[_0x3c22d3]);

},'_propUpdate':function(_0x3497b9,_0x2526cf,_0x4271ea,_0x4cac2a,_0x3c8605){
if('object'!==typeof _0x4271ea[_0x3497b9])_0x2526cf[_0x3497b9]='undefined'!=typeof _0x4271ea[_0x3497b9]?_0x4271ea[_0x3497b9]+_0x4cac2a[_0x3497b9]*_0x3c8605:_0x2526cf[_0x3497b9];
else for(var _0x464b9c in _0x4271ea[_0x3497b9])this['_propUpdate'](_0x464b9c,_0x2526cf[_0x3497b9],_0x4271ea[_0x3497b9],_0x4cac2a[_0x3497b9],_0x3c8605);

},'update':function(){
if(this['_obj']['hasOwnProperty']('exists')&&!this['_obj']['exists'])ig['Tweener']['removeTween'](this);
else{
if(!this['_running'])return!0x1;
if(this['_settings']['delay']){
if(this['_timer']&&this['_timer']['delta']()<this['_settings']['delay'])return;
this['_settings']['delay']=0x0;
this['_timer']['reset']();

}this['_startCallbackCalled']&&(this['_settings']['onStart'](this['_obj'],this['_value']),this['_startCallbackCalled']=!0x1);
var _0x2e3956=(this['_timer']['delta']()+this['_elapsed'])/this['_settings']['duration'],_0x2e3956=0x1<_0x2e3956?0x1:_0x2e3956,_0x5e791d=this['_settings']['easing'](_0x2e3956);
this['_value']=_0x5e791d;
for(var _0x4ddb9e in this['_objDelta'])this['_propUpdate'](_0x4ddb9e,this['_obj'],this['_objStart'],this['_objDelta'],_0x5e791d);
if(this['_settings']['onUpdate'])this['_settings']['onUpdate'](this['_obj'],this['_value']);
if(0x1<=_0x2e3956)if(0x0===this['_loopIndex']||!this['_settings']['loop']){
this['_running']=this['_started']=!0x1;
this['value']=0x0;
if(this['_settings']['onComplete'])this['_settings']['onComplete'](this['_obj'],this['_value']);
if(!this['_isEmptyArray'](this['_settings']['chains']))for(var _0x2f99f7=0x0;
_0x2f99f7<this['_settings']['chains']['length'];
_0x2f99f7++)this['_settings']['chains'][_0x2f99f7]['start']();
ig['Tweener']['removeTween'](this);

}else if(this['_settings']['loop']===ig['Tweener']['Loop']['Revert']){
for(var _0x109253 in this['_objStart'])this['_propSet'](_0x109253,this['_objStart'],this['_obj']);
this['_elapsed']=0x0;
this['_timer']['reset']();
-0x1!=this['_loopIndex']&&this['_loopIndex']--;

}else if(this['_settings']['loop']===ig['Tweener']['Loop']['Reverse']){
_0x2e3956={

};
_0x5e791d={

};
ig['merge'](_0x2e3956,this['_objEnd']);
ig['merge'](_0x5e791d,this['_objStart']);
ig['merge'](this['_objStart'],_0x2e3956);
ig['merge'](this['_objEnd'],_0x5e791d);
for(_0x2f99f7 in this['_objEnd'])this['_initDelta'](_0x2f99f7,this['_objDelta'],this['_obj'],this['_objEnd']);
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

},'stop':function(_0x27bef4){
_0x27bef4?(this['_loopIndex']=0x0,this['_elapsed']+=this['_settings']['duration'],this['_running']=!0x0,this['update']()):(this['_running']=this['_started']=!0x1,this['value']=0x0,ig['Tweener']['removeTween'](this));
return this;

},'to':function(_0x551814,_0x46eccf){
ig['merge'](this['_props'],_0x551814);
if(null!==_0x46eccf||void 0x0!==_0x46eccf)this['_settings']['duration']=_0x46eccf;
return this;

},'delay':function(_0x52ee9a){
this['_settings']['delay']=_0x52ee9a;
return this;

},'speed':function(_0x5d3351){
this['_settings']['duration']=_0x5d3351;
return this;

},'easing':function(_0x2b2553){
this['_settings']['easing']=_0x2b2553;
return this;

},'yoyo':function(_0x482c8f){
this['_settings']['loop']=_0x482c8f?ig['Tweener']['Loop']['Reverse']:ig['Tweener']['Loop']['Revert'];
return this;

},'repeat':function(_0x324fa3){
this['_settings']['loopCount']=_0x324fa3?_0x324fa3:0x0;
this['_loopIndex']=this['_settings']['loopCount'];
return this;

},'onStart':function(_0x879cc){
this['_settings']['onStart']=_0x879cc;
return this;

},'onUpdate':function(_0x3c1615){
this['_settings']['onUpdate']=_0x3c1615;
return this;

},'onPause':function(_0xc49a78){
this['_settings']['onPause']=_0xc49a78;
return this;

},'onResume':function(_0x5a2dcf){
this['_settings']['onResume']=_0x5a2dcf;
return this;

},'onComplete':function(_0x4fc5f0){
this['_settings']['onComplete']=_0x4fc5f0;
return this;

},'addChain':function(_0x48799a){
0x1>this['_settings']['chains']['filter'](function(_0x198eab){
return _0x48799a===_0x198eab;

})['length']&&this['_settings']['chains']['push'](_0x48799a);
return this;

},'removeChain':function(_0x14596b){
_0x14596b=this['_settings']['chains']['indexOf'](_0x14596b);
0x0<=_0x14596b&&this['_settings']['chains']['splice'](_0x14596b,0x1);
return this;

},'setChain':function(_0x103a37){
for(var _0x2c31d8=0x0;
_0x2c31d8<_0x103a37['length'];
_0x2c31d8++)this['addChain'](_0x103a37[_0x2c31d8]);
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
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x56521d,_0x4e5cea,_0x4a0afd){
switch(_0x4a0afd){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x56521d,_0x4e5cea);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x56521d,_0x4e5cea);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x56521d,_0x4e5cea);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x56521d,_0x4e5cea);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x56521d,_0x4e5cea);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x56521d,_0x4e5cea);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x56521d,_0x4e5cea);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x56521d,_0x4e5cea);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x56521d,_0x4e5cea);
default:return this['toAnchorDefault'](_0x56521d,_0x4e5cea);

}
},'toAnchorDefault':function(_0x51eb1a,_0x7398ae){
return{
'x':_0x51eb1a+(this['width']-this['originalWidth'])/0x2,'y':_0x7398ae+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x31eb08,_0x4fdd85){
return{
'x':_0x31eb08+this['halfWidth'],'y':_0x4fdd85+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x42f78e,_0x19e956){
return{
'x':_0x42f78e,'y':_0x19e956+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x30e1dd,_0x2dcb8a){
return{
'x':_0x30e1dd+this['halfWidth'],'y':_0x2dcb8a
};

},'toAnchorRightMiddle':function(_0x24029c,_0x5681cc){
return{
'x':_0x24029c+this['width'],'y':_0x5681cc+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x3ec950,_0x1db592){
return{
'x':_0x3ec950+this['halfWidth'],'y':_0x1db592+this['height']
};

},'toAnchorTopLeft':function(_0x569ee5,_0x3d1ffb){
return{
'x':_0x569ee5,'y':_0x3d1ffb
};

},'toAnchorBottomLeft':function(_0x1ba7b0,_0x2a5e91){
return{
'x':_0x1ba7b0,'y':_0x2a5e91+this['height']
};

},'toAnchorTopRight':function(_0x51dcf7,_0x47fe41){
return{
'x':_0x51dcf7+this['width'],'y':_0x47fe41
};

},'toAnchorBottomRight':function(_0x52ab7a,_0x1bf14e){
return{
'x':_0x52ab7a+this['width'],'y':_0x1bf14e+this['height']
};

},'drawScaledImage':function(_0x4df7c8,_0x5a04fd,_0x12cc3d,_0x5afb31,_0x1f2ace,_0x153592,_0x19d174){
_0x153592||(_0x153592=0x0);
_0x19d174||(_0x19d174=0x0);
var _0x4527b1=ig['system']['context'];
_0x4527b1['save']();
_0x4527b1['translate'](_0x5a04fd,_0x12cc3d);
(0x1!=_0x5afb31||0x1!=_0x1f2ace)&&_0x4527b1['scale'](_0x5afb31,_0x1f2ace);
_0x4df7c8['draw'](-_0x4df7c8['width']*_0x153592,-_0x4df7c8['height']*_0x19d174);
_0x4527b1['restore']();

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
var _0x17c1f6=window['innerWidth'],_0x52fd43=window['innerHeight'],_0x2d8a03=_0x17c1f6/_0x52fd43,_0x46dcf9=this['originalResolution']['x']/this['originalResolution']['y'],_0x593811=0x0,_0x1a4dfc=0x0;
this['windowSize']=new Vector2(_0x17c1f6,_0x52fd43);
_0x2d8a03<_0x46dcf9?(_0x593811=this['originalResolution']['x'],_0x1a4dfc=_0x593811/_0x2d8a03,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x1a4dfc/this['originalResolution']['y']):(_0x1a4dfc=this['originalResolution']['y'],_0x593811=_0x1a4dfc*_0x2d8a03,ig['responsive']['scaleX']=_0x593811/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x17c1f6/_0x593811,_0x52fd43/_0x1a4dfc);
this['desktop']['actualResolution']=new Vector2(_0x593811,_0x1a4dfc);
this['mobile']['actualResolution']=new Vector2(_0x593811,_0x1a4dfc);
this['desktop']['actualSize']=new Vector2(_0x17c1f6,_0x52fd43);
this['mobile']['actualSize']=new Vector2(_0x17c1f6,_0x52fd43);
ig['responsive']['width']=_0x593811;
ig['responsive']['height']=_0x1a4dfc;
ig['responsive']['halfWidth']=_0x593811/0x2;
ig['responsive']['halfHeight']=_0x1a4dfc/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x5b7091=0x0;
_0x5b7091<this['coreDivsToResize']['length'];
_0x5b7091++){
var _0x2a1dab=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x5b7091]),_0x585a83=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x29919d=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x585a83&&(_0x585a83=0x0);
0x0>_0x29919d&&(_0x29919d=0x0);
ig['domHandler']['resizeOffset'](_0x2a1dab,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x585a83,_0x29919d);

}for(var _0x260ee5 in this['adsToResize'])_0x5b7091=ig['domHandler']['getElementById']('#'+_0x260ee5),_0x2a1dab=ig['domHandler']['getElementById']('#'+_0x260ee5+'-Box'),_0x585a83=(window['innerWidth']-this['adsToResize'][_0x260ee5]['box-width'])/0x2+'px',_0x29919d=(window['innerHeight']-this['adsToResize'][_0x260ee5]['box-height'])/0x2+'px',_0x5b7091&&ig['domHandler']['css'](_0x5b7091,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2a1dab&&ig['domHandler']['css'](_0x2a1dab,{
'left':_0x585a83,'top':_0x29919d
});
_0x5b7091=ig['domHandler']['getElementById']('#canvas');
_0x2a1dab=ig['domHandler']['getOffsets'](_0x5b7091);
_0x5b7091=_0x2a1dab['left'];
_0x2a1dab=_0x2a1dab['top'];
_0x585a83=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x260ee5 in this['dynamicClickableEntityDivs'])_0x29919d=ig['domHandler']['getElementById']('#'+_0x260ee5),ig['domHandler']['css'](_0x29919d,{
'float':'left','position':'absolute','left':Math['floor'](_0x5b7091+this['dynamicClickableEntityDivs'][_0x260ee5]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x2a1dab+this['dynamicClickableEntityDivs'][_0x260ee5]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x260ee5]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x260ee5]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x260ee5]['font-size']&&ig['domHandler']['css'](_0x29919d,{
'font-size':this['dynamicClickableEntityDivs'][_0x260ee5]['font-size']*_0x585a83+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());
0x1==ig['loader']['loaderStatus']&&(console['log']('redraw\x20loader'),ig['loader']['draw']());

},'resizeBabylon':function(){
var _0x2a38f9=window['innerWidth'],_0xad4bcc=window['innerHeight'],_0x977e7=_0x2a38f9/_0xad4bcc,_0x7a69fa=ig['responsive']['originalWidth'],_0x46b466=ig['responsive']['originalHeight'],_0x567ec0=_0x7a69fa/_0x46b466,_0x486024=Math['max'](_0x7a69fa,_0x46b466);
ig['ua']['mobile']&&(_0x486024=0x280);
minSize=Math['min'](_0x7a69fa,_0x46b466);
_0x977e7>_0x567ec0?(_0xad4bcc>_0x46b466&&(_0xad4bcc=_0x46b466),_0x2a38f9=Math['floor'](window['innerWidth']/window['innerHeight']*_0xad4bcc),_0x2a38f9>_0x486024&&(_0x2a38f9=_0x486024),_0xad4bcc=Math['floor'](window['innerHeight']/window['innerWidth']*_0x2a38f9)):(_0x2a38f9>_0x7a69fa&&(_0x2a38f9=_0x7a69fa),_0xad4bcc=Math['floor'](window['innerHeight']/window['innerWidth']*_0x2a38f9),_0xad4bcc>_0x486024&&(_0xad4bcc=_0x486024),_0x2a38f9=Math['floor'](window['innerWidth']/window['innerHeight']*_0xad4bcc));
_0x7a69fa=_0x977e7=0x1;
window['innerWidth']>_0x486024&&(_0x977e7=window['innerWidth']/_0x486024);
window['innerHeight']>_0x486024&&(_0x7a69fa=window['innerHeight']/_0x486024);
wgl['system']['engine']['setSize'](_0x2a38f9,_0xad4bcc);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x977e7,_0x7a69fa));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x486024&&(ig['gameScene']['zoomFactor']=_0x486024/minSize);
ig['wglW']=_0x2a38f9;
ig['wglH']=_0xad4bcc;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x24db7f,_0x3ab5c5,_0x3aedc4,_0x316481){
this['r']=_0x24db7f||0x0;
this['g']=_0x3ab5c5||0x0;
this['b']=_0x3aedc4||0x0;
this['a']=_0x316481||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x59c513=this['r']['toString'](0x10),_0x54d694=this['g']['toString'](0x10),_0x4752aa=this['b']['toString'](0x10);
0x2>_0x59c513['length'];
)_0x59c513='0'+_0x59c513;
for(;
0x2>_0x54d694['length'];
)_0x54d694='0'+_0x54d694;
for(;
0x2>_0x4752aa['length'];
)_0x4752aa='0'+_0x4752aa;
return'#'+_0x59c513+_0x54d694+_0x4752aa;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x2fa63a,_0x2341b7,_0x5037f1){
this['parent'](_0x2fa63a,_0x2341b7,_0x5037f1);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x2fa63a=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x2341b7=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x2fa63a['chain'](_0x2341b7);
_0x2fa63a['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x173131){
for(k in dynamicClickableEntityDivs)if(k==_0x173131)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x238ebf,_0x1e3ab8,_0x18baf3){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x238ebf)?(ig['game']['showOverlay']([_0x238ebf]),$('#'+_0x238ebf)['find']('[href]')['attr']('href',_0x1e3ab8)):this['createClickableOutboundLayer'](_0x238ebf,_0x1e3ab8,'media/graphics/misc/invisible.png',_0x18baf3));

},'createClickableOutboundLayer':function(_0x1f694b,_0x1f5a6b,_0x1d1d80,_0x2330ec){
var _0x5b2b2b=ig['$new']('div');
_0x5b2b2b['id']=_0x1f694b;
document['body']['appendChild'](_0x5b2b2b);
_0x5b2b2b=$('#'+_0x5b2b2b['id']);
_0x5b2b2b['css']('float','left');
_0x5b2b2b['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x11592b=window['innerHeight']/mobileHeight,_0x40998d=window['innerWidth']/mobileWidth;
_0x5b2b2b['css']('left',this['pos']['x']*_0x40998d);
_0x5b2b2b['css']('top',this['pos']['y']*_0x11592b);
_0x5b2b2b['css']('width',this['size']['x']*_0x40998d);
_0x5b2b2b['css']('height',this['size']['y']*_0x11592b);

}else _0x11592b=w/0x2-destW/0x2,_0x40998d=h/0x2-destH/0x2,console['log'](_0x11592b,_0x40998d),_0x5b2b2b['css']('left',_0x11592b+this['pos']['x']*multiplier),_0x5b2b2b['css']('top',_0x40998d+this['pos']['y']*multiplier),_0x5b2b2b['css']('width',this['size']['x']*multiplier),_0x5b2b2b['css']('height',this['size']['y']*multiplier);
_0x2330ec?_0x5b2b2b['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1f5a6b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1d1d80+'\x27></a>'):_0x5b2b2b['html']('<a\x20href=\x27'+_0x1f5a6b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1d1d80+'\x27></a>');
dynamicClickableEntityDivs[_0x1f694b]={

};
dynamicClickableEntityDivs[_0x1f694b]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x1f694b]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x1f694b]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x1f694b]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x2fcdb5,_0x2c2515,_0x36f1d3){
this['parent'](_0x2fcdb5,_0x2c2515,_0x36f1d3);
!ig['global']['wm']&&!isNaN(_0x36f1d3['zIndex'])&&(this['zIndex']=_0x36f1d3['zIndex']);
_0x2fcdb5=Math['floor'](0x100*Math['random']());
_0x2c2515=Math['floor'](0x100*Math['random']());
_0x36f1d3=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x2fcdb5+','+_0x36f1d3+','+_0x2c2515+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xc092e3){
this['pos']=new Vector2(_0xc092e3['pos']['x'],_0xc092e3['pos']['y']);
this['size']=new Vector2(_0xc092e3['size']['x'],_0xc092e3['size']['y']);
var _0x411de6='more-games',_0x87692b='www.google.com',_0x14069b=!0x1;
_0xc092e3['div_layer_name']&&(_0x411de6=_0xc092e3['div_layer_name']);
_0xc092e3['link']&&(_0x87692b=_0xc092e3['link']);
_0xc092e3['newWindow']&&(_0x14069b=_0xc092e3['newWindow']);
this['createClickableLayer'](_0x411de6,_0x87692b,_0x14069b);

},'createClickableLayer':function(_0x4731a0,_0x1f3cf9,_0x4297ba){
this['identifier']=_0x4731a0;
var _0x5da520=ig['domHandler']['getElementById']('#'+_0x4731a0);
_0x5da520?(ig['domHandler']['show'](_0x5da520),ig['domHandler']['attr'](_0x5da520,'href',_0x1f3cf9)):this['createClickableOutboundLayer'](_0x4731a0,_0x1f3cf9,this['invisImagePath'],_0x4297ba);

},'update':function(_0x8244c9,_0x2362b1,_0x1f508c,_0x397e1f){
this['pos']['x']===_0x8244c9&&this['pos']['y']===_0x2362b1&&this['size']['x']===_0x1f508c&&this['size']['y']===_0x397e1f||(this['pos']['x']=_0x8244c9,this['pos']['y']=_0x2362b1,this['size']['x']=_0x1f508c,this['size']['y']=_0x397e1f,this['updateAttr'](),ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x1f9c83,_0x55a22f,_0x513354,_0x3879b6){
var _0x31c2f6=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x31c2f6,'id',_0x1f9c83);
var _0x3a7edf=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x31c2f6,'mousedown',function(_0x4803f0){
_0x4803f0['preventDefault']();

});
_0x3879b6?(ig['domHandler']['attr'](_0x3a7edf,'href',_0x55a22f),ig['domHandler']['attr'](_0x3a7edf,'target','_blank')):ig['domHandler']['attr'](_0x3a7edf,'href',_0x55a22f);
_0x55a22f=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x55a22f,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x55a22f,'src',_0x513354);
ig['domHandler']['addEvent'](_0x31c2f6,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x3a7edf,_0x55a22f);
ig['domHandler']['appendChild'](_0x31c2f6,_0x3a7edf);
ig['domHandler']['appendToBody'](_0x31c2f6);
this['updateAttr']();
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f9c83]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f9c83]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f9c83]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f9c83]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f9c83]['entity_pos_y']=this['pos']['y'];

},'updateAttr':function(){
var _0x505bea=ig['domHandler']['getElementById']('#'+this['identifier']),_0x330c19=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x4bc313=ig['domHandler']['getElementById']('#canvas'),_0x31f7b6=ig['domHandler']['getOffsets'](_0x4bc313),_0x4bc313=_0x31f7b6['left'],_0x31f7b6=_0x31f7b6['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x4bc313=Math['floor'](_0x4bc313+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x31f7b6=Math['floor'](_0x31f7b6+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x519e82=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x330c19=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x4bc313=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x31f7b6=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x519e82=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x330c19=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x4bc313=ig['domHandler']['getElementById']('#canvas'),_0x31f7b6=ig['domHandler']['getOffsets'](_0x4bc313),_0x4bc313=_0x31f7b6['left'],_0x31f7b6=_0x31f7b6['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x4bc313=Math['floor'](_0x4bc313+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x31f7b6=Math['floor'](_0x31f7b6+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x519e82=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x330c19=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x4bc313=Math['floor'](_0x4bc313+this['pos']['x']*_0x330c19)+'px',_0x31f7b6=Math['floor'](_0x31f7b6+this['pos']['y']*_0x330c19)+'px',_0x519e82=Math['floor'](this['size']['x']*_0x330c19)+'px',_0x330c19=Math['floor'](this['size']['y']*_0x330c19)+'px');
ig['domHandler']['css'](_0x505bea,{
'float':'left','position':'absolute','left':_0x4bc313,'top':_0x31f7b6,'width':_0x519e82,'height':_0x330c19,'z-index':0x3
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0xca2875,_0x1884f0,_0x38d19e){
this['parent'](_0xca2875,_0x1884f0,_0x38d19e);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x38d19e&&_0x38d19e['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x38d19e['div_layer_name']?_0x38d19e['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x2af2f4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x2af2f4);

},'hide':function(){
var _0x56e900=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x56e900);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x52142e,_0xb16175,_0x327c14){
this['parent'](_0x52142e,_0xb16175,_0x327c14);
if(_0x327c14)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x52142e=_0x327c14['div_layer_name'],console['log']('settings.centralize:',_0x327c14['centralize']),_0x327c14['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x52142e='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x52142e,'centralize':centralize
});

}catch(_0x4c8c2e){
console['log'](_0x4c8c2e);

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
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x170a3d,_0x5ce94a,_0xcca5a5){
this['parent'](_0x170a3d,_0x5ce94a,_0xcca5a5);
ig['global']['wm']||(this['div_layer_name']=_0xcca5a5['div_layer_name']?_0xcca5a5['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x508244=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x508244&&ig['domHandler']['show'](_0x508244);

},'hide':function(){
var _0x4bb328=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4bb328&&ig['domHandler']['hide'](_0x4bb328);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x392041,_0x124947,_0x49cb95){
this['parent'](_0x392041,_0x124947,_0x49cb95);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x4ae0ec){
console['log'](_0x4ae0ec);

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
var _0x392b51=ig['system']['context'];
_0x392b51['save']();
var _0x55a5ee=ig['system']['width']/0x2,_0x503e25=ig['system']['height']/0x2;
_0x392b51['translate'](_0x55a5ee,_0x503e25);
_0x392b51['rotate'](this['move']*Math['PI']/0xb4);
_0x392b51['beginPath']();
_0x392b51['moveTo'](0x0,0x0);
for(var _0x60ba54=0x0,_0xd8a137=0x1;
0x30>=_0xd8a137;
_0xd8a137+=0x1)_0x392b51['lineTo'](0x0+0x320*Math['cos'](0x2*_0xd8a137*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0xd8a137*Math['PI']/0x30)),_0x60ba54++,0x2==_0x60ba54&&(_0x60ba54=0x0,_0x392b51['lineTo'](0x0,0x0));
_0x392b51['translate'](-_0x55a5ee,-_0x503e25);
_0x55a5ee=_0x392b51['createRadialGradient'](_0x55a5ee,_0x503e25,0x64,_0x55a5ee,_0x503e25,0xfa);
_0x55a5ee['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x55a5ee['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x392b51['fillStyle']=_0x55a5ee;
_0x392b51['fill']();
_0x392b51['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x52bb6e,_0x44148e,_0x48243c){
this['parent'](_0x52bb6e,_0x44148e,_0x48243c);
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

}catch(_0x1c2d32){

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

}catch(_0x7e9c03){
console['log'](_0x7e9c03);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x1e8b95=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x1e8b95['addColorStop'](0x0,'#ffed94');
_0x1e8b95['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x1e8b95;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x3ed6ac){
this['objectArray']['push'](_0x3ed6ac);

},'clickObject':function(_0x1671cd){
this['isFirstPressed']&&'function'==typeof _0x1671cd['clicked']&&(_0x1671cd['clicked'](),this['addToClickedObjectList'](_0x1671cd));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x1671cd['clicking']&&_0x1671cd['clicking']();
this['isReleased']&&'function'==typeof _0x1671cd['released']&&(_0x1671cd['released'](),this['removeFromClickedObjectList'](_0x1671cd));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x2f3b05=null,_0x53470c=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x53470c&&(_0x53470c=this['objectArray'][a]['zIndex'],_0x2f3b05=this['objectArray'][a]);
if(null!=_0x2f3b05)null!=this['hoveringItem']?this['hoveringItem']!=_0x2f3b05&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x2f3b05['over']&&_0x2f3b05['over']()):'function'==typeof _0x2f3b05['over']&&_0x2f3b05['over'](),this['hoveringItem']=_0x2f3b05,this['clickObject'](_0x2f3b05),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x2f3b05=0x0;
_0x2f3b05<this['clickedObjectList']['length'];
_0x2f3b05++)_0x53470c=this['clickedObjectList'][_0x2f3b05],'function'==typeof _0x53470c['releasedOutside']&&_0x53470c['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x5f189f){
this['clickedObjectList']['push'](_0x5f189f);

},'removeFromClickedObjectList':function(_0x12da27){
for(var _0x7c4e56=[],_0x221ff3=0x0;
_0x221ff3<this['clickedObjectList']['length'];
_0x221ff3++){
var _0x257c94=this['clickedObjectList'][_0x221ff3];
_0x257c94!=_0x12da27&&_0x7c4e56['push'](_0x257c94);

}this['clickedObjectList']=_0x7c4e56;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x1547c2,_0x35f2fc,_0x492766){
this['parent'](_0x1547c2,_0x35f2fc,_0x492766);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x15acc4,_0x5cb26f,_0x107ace){
this['parent'](_0x15acc4,_0x5cb26f,_0x107ace);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x2aee27){
for(k in dynamicClickableEntityDivs)if(k==_0x2aee27)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x285339,_0x3df0ff,_0x2b7c03){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x285339)?(ig['game']['showOverlay']([_0x285339]),$('#'+_0x285339)['find']('[href]')['attr']('href',_0x3df0ff)):this['createClickableOutboundLayer'](_0x285339,_0x3df0ff,'media/graphics/misc/invisible.png',_0x2b7c03));

},'createClickableOutboundLayer':function(_0x1f4359,_0x427551,_0x3000ad,_0x3914c0){
var _0x46bce4=ig['$new']('div');
_0x46bce4['id']=_0x1f4359;
document['body']['appendChild'](_0x46bce4);
$('#'+_0x46bce4['id'])['css']('float','left');
$('#'+_0x46bce4['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x46bce4['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x46bce4['id'])['css']('position','absolute');
var _0x45f37e=w/0x2-destW/0x2,_0x5adbc2=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x46bce4['id'])['css']('left',this['pos']['x']),$('#'+_0x46bce4['id'])['css']('top',this['pos']['y'])):($('#'+_0x46bce4['id'])['css']('left',_0x45f37e+this['pos']['x']*multiplier),$('#'+_0x46bce4['id'])['css']('top',_0x5adbc2+this['pos']['y']*multiplier));
_0x3914c0?$('#'+_0x46bce4['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x427551+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3000ad+'\x27></a>'):$('#'+_0x46bce4['id'])['html']('<a\x20href=\x27'+_0x427551+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3000ad+'\x27></a>');
dynamicClickableEntityDivs[_0x1f4359]={

};
dynamicClickableEntityDivs[_0x1f4359]['width']=$('#'+_0x46bce4['id'])['width']();
dynamicClickableEntityDivs[_0x1f4359]['height']=$('#'+_0x46bce4['id'])['height']();
dynamicClickableEntityDivs[_0x1f4359]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x1f4359]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x5ee2fb=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x5ee2fb['length'];
i++)_0x5ee2fb[i]!=this&&(_0x5ee2fb[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x1c34cd=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x1c34cd['length'];
i++)_0x1c34cd[i]!=this&&(_0x1c34cd[i]['isSelected']=!0x1);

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
},'check':function(_0x4b1858){
_0x4b1858['exists']&&_0x4b1858['inputEnabled']&&ig['game']['checkVisibility'](_0x4b1858)&&!(0x1>_0x4b1858['size']['x']||0x1>_0x4b1858['size']['y'])&&_0x4b1858['alive']&&this['objectArray']['push'](_0x4b1858);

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

},'isReady':!0x1,'init':function(_0x59441a,_0x27b2f3,_0x118ec5){
this['parent'](_0x59441a,_0x27b2f3,_0x118ec5);
ig['global']['wm']||(ig['Tweener']['clearTweens'](),ig['game']['tweens']['removeAll'](),this['gw']=ig['game']['gw'],this['gh']=ig['game']['gh'],this['centerX']=ig['game']['centerX'],this['centerY']=ig['game']['centerY'],this['timeEvent']=new ig['TimeEvent'](),ig['game']['addOnReady']=!0x0,ig['game']['groups']=[],this['gBG']=ig['game']['addGroup'](0x0,0x0),this['gCont']=ig['game']['addGroup'](0x0,0x0),this['gFront']=ig['game']['addGroup'](0x0,0x0),this['gPointer']=ig['game']['addGroup'](0x0,0x0),ig['game']['groups']['push'](this['gBG']),ig['game']['groups']['push'](this['gCont']),ig['game']['groups']['push'](this['gFront']),ig['game']['groups']['push'](this['gPointer']),ig['game']['checkZIndexGroups'](),this['gPointer']['add'](this),this['curtainBg']=ig['CallAsset']['addSprite'](this['centerX'],this['centerY'],'grey-bg'),this['curtainBg']['anchor']['setTo'](0.5),this['curtainBg']['inputEnabled']=!0x0,this['curtainBg']['alpha']=0x0,this['gPointer']['add'](this['curtainBg']),ig['game']['controller']=this,ig['game']['pointer']=ig['game']['spawnEntity'](EntityCustomPointer,ig['system']['width']/0x2,ig['system']['height']/0x2),this['gPointer']['add'](ig['game']['pointer']),ig['game']['fps']&&(this['showFps']=ig['game']['addText'](this['gw']-0xa,0xa,'',0x1e,fonts['font1']),this['showFps']['anchor']['setTo'](0x1,0x0),this['showFps']['align']='right',this['showFps']['fill']='white',this['gPointer']['add'](this['showFps'])));

},'createFSBtn':function(){
this['fsBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});

},'createSenteceTxt':function(_0x293a80){
_0x293a80=_0x293a80['split']('\x20');
for(var _0x30e2e1=[],_0x57f2d8=0x0;
_0x57f2d8<_0x293a80['length'];
_0x57f2d8++){
var _0x242430=_0x293a80[_0x57f2d8],_0x242430=[_0x242430[0x0],_0x242430['slice'](0x1)];
_0x30e2e1['push'](_0x242430);

}return _0x30e2e1;

},'groupTxts':function(_0x44520b,_0x51728f,_0x1bd2a3){
for(var _0x2385ff=ig['game']['addGroup'](0x0,0x0),_0x3cf4fa=[],_0x19a28f=0x0;
_0x19a28f<_0x44520b['length'];
_0x19a28f++){
for(var _0x48e3c4=0x0;
_0x48e3c4<_0x44520b[_0x19a28f]['length'];
_0x48e3c4++){
var _0xfaa9d6=_0x51728f[_0x48e3c4],_0x332fa7=ig['game']['addText'](0x0,0x0,_0x44520b[_0x19a28f][_0x48e3c4],_0xfaa9d6,fonts['font1']);
_0x332fa7['anchor']['setTo'](0x0,0x1);
_0x332fa7['fill']=_0x1bd2a3;
_0x2385ff['add'](_0x332fa7);
if(0x0<_0x3cf4fa['length']){
var _0x213393=_0x3cf4fa[_0x3cf4fa['length']-0x1];
_0x332fa7['x']=_0x213393['x']+_0x213393['size']['x'];

}_0x3cf4fa['push'](_0x332fa7);

}0x1<_0x44520b['length']&&(_0x332fa7=ig['game']['addText'](0x0,0x0,'\x20',_0xfaa9d6,fonts['font1']),_0x332fa7['anchor']['setTo'](0x0,0x1),_0x332fa7['fill']=_0x1bd2a3,_0x2385ff['add'](_0x332fa7),_0x213393=_0x3cf4fa[_0x3cf4fa['length']-0x1],_0x332fa7['x']=_0x213393['x']+_0x213393['size']['x'],_0x3cf4fa['push'](_0x332fa7));

}return _0x2385ff;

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
'isShowing':!0x1,'pauseMode':!0x1,'init':function(_0x128c14,_0x1ba04b,_0x2efde8){
this['parent'](_0x128c14,_0x1ba04b,_0x2efde8);
this['create']();

},'add':function(_0x1c0ded){
this['parent'](_0x1c0ded);
_0x1c0ded['isResponsive']=this['isResponsive'];

},'create':function(){
this['bgImage']=ig['CallAsset']['addImage'](0x0,0.5*this['size']['y'],'bg-en');
this['bgImage']['anchor']['setTo'](0.5,0.4);
ig['ua']['mobile']&&this['bgImage']['scale']['setTo'](1.5);
this['add'](this['bgImage']);
this['pauseImage']=this['pauseMode']?ig['CallAsset']['addImage'](0x0,0x0,'popup-pause'):ig['CallAsset']['addImage'](0x0,0x0,'popup-setting');
this['pauseImage']['anchor']['setTo'](0.5,0.5);
ig['ua']['mobile']&&this['pauseImage']['scale']['setTo'](1.5);
this['add'](this['pauseImage']);
this['titleTxt']=ig['game']['addText'](0x0,0x0,_STRINGS['Game']['pause'],0x50,fonts['font2']);
this['titleTxt']['anchor']['setTo'](0.5,0x0);
this['titleTxt']['fill']='#d3002e';
this['add'](this['titleTxt']);
this['titleTxt']['updateText']();
this['musicIcon']=ig['CallAsset']['addFrameImage'](0x0,this['titleTxt']['height']+0x32,'ingame/ui/music-icon');
this['add'](this['musicIcon']);
this['musicBtn']=ig['CallAsset']['addFrame'](this['musicIcon']['width']+0x14,-0x5,'ingame/ui/base-btn',{
'isResponsive':this['musicIcon']['isResponsive']
},EntitySoundBtn);
this['musicBtn']['x']+=0.25*this['musicBtn']['size']['x'];
this['musicBtn']['y']+=0.5*this['musicBtn']['size']['y'];
this['musicIcon']['addChild'](this['musicBtn']);
this['musicIcon']['x']-=0.3*(this['musicBtn']['x']+0.5*this['musicBtn']['size']['x']);
this['soundIcon']=ig['CallAsset']['addFrameImage'](this['musicIcon']['x'],this['musicIcon']['y']+this['musicIcon']['size']['y']+0x14,'ingame/ui/sound-icon');
this['add'](this['soundIcon']);
this['soundBtn']=ig['CallAsset']['addFrame'](this['musicBtn']['x'],this['musicBtn']['y'],'ingame/ui/base-btn',{
'isResponsive':this['soundIcon']['isResponsive'],'mode':'sound'
},EntitySoundBtn);
this['soundIcon']['addChild'](this['soundBtn']);
this['resumeBtn']=ig['CallAsset']['addFrame'](0x0,this['soundIcon']['y']+this['soundIcon']['size']['y']+0x32,'ingame/ui/btn-resume',{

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
this['pauseMode']||(this['resumeBtn']['kill'](),this['homeBtn']['x']=0.5);
this['y']-=0.5*this['size']['y'];
this['alpha']=0x0;
this['ghostMode']();

},'show':function(){
this['isShowing']=!0x0;
this['tweenPause'](!0x0);

},'hide':function(){
this['tweenPause'](!0x1);

},'tweenPause':function(_0xae71f){
var _0x17c273=curState()['gCont'];
curState()['curtainBg']['visible']=!0x0;
var _0x4f4999=0x0,_0x579b93=0x1,_0x369ff9=function(){
this['gCont']['ghostMode']();

}['bind'](curState()),_0x2febb5=function(){
curState()['curtainBg']['visible']=!0x1;

}['bind'](this);
_0xae71f?this['revive']():(_0x4f4999=0x1,_0x579b93=0x0,_0x17c273['revive'](),_0x369ff9=function(){
this['curtainBg']['visible']=!0x1;

}['bind'](curState()),_0x2febb5=function(){
this['ghostMode']();
this['isShowing']=!0x1;
this['pauseMode']?curState()['gamePaused']=!0x1:curState()['moreBtn']['show']();

}['bind'](this));
new ig['TweenDef'](_0x17c273)['to']({
'alpha':_0x4f4999
},0x96)['onComplete'](_0x369ff9)['start']();
new ig['TweenDef'](this)['to']({
'alpha':_0x579b93
},0x96)['onComplete'](_0x2febb5)['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.mainmenu-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.pause-screen')['defines'](function(){
EntityMainmenuCtrl=EntityPageController['extend']({
'isPageReady':!0x1,'init':function(_0x56da86,_0x46c75c,_0x190b10){
this['parent'](_0x56da86,_0x46c75c,_0x190b10);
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
var _0x592070=new ig['TweenDef'](this['titleImg'])['to']({
'y':this['oriTitlePos']['y']
},0x1f4);
new ig['TweenDef'](this['titleImg'])['to']({
'y':this['oriTitlePos']['y']+0x32,'alpha':0x1
},0x1f4)['chain'](_0x592070)['start']();
_0x592070=[this['playBtn'],this['settingBtn']];
_SETTINGS['MoreGames']['Enabled']&&_0x592070['push'](this['moreBtn']);
for(var _0x3cbd4f=0x0;
_0x3cbd4f<_0x592070['length'];
_0x3cbd4f++){
var _0x4410af=_0x592070[_0x3cbd4f],_0xbe4cd0=new ig['TweenDef'](_0x4410af['scale'])['to']({
'x':0x1,'y':0x1
},0xfa),_0x583e86=0x1f4*(0x1+_0x3cbd4f);
new ig['TweenDef'](_0x4410af['scale'])['to']({
'x':1.2,'y':1.2
},0xfa)['delay'](_0x583e86)['chain'](_0xbe4cd0)['start']();

}this['timeEvent']['add'](_0x583e86/0x3e8,function(){
this['playBtn']['inputEnabled']=!0x0;
this['settingBtn']['inputEnabled']=!0x0;
this['moreBtn']['show']();

},this);

},'update':function(){
this['parent']();
var _0x357cbd=this['fsBtn']['pos']['x'];
_SETTINGS['MoreGames']['Enabled']||(this['settingBtn']['x']=ig['system']['width']-0.5*this['settingBtn']['width']-_0x357cbd,this['settingBtn']['y']=0.5*this['settingBtn']['height']+_0x357cbd);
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
'lineWidth':0xa,'init':function(_0x397c59,_0x20adf4,_0x5f02f5){
this['parent'](_0x397c59,_0x20adf4,_0x5f02f5);
this['defaultStroke']='#2d2d2d';
this['defaultFill']='white';
this['strokeFill']=this['defaultStroke'];
this['fillColor']=this['defaultFill'];

},'setShape':function(){
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'drawShape':function(){
var _0x288753=ig['system']['context'],_0x134924=ig['game']['math']['angleBetween'](this['halfCircleR'],0x0,0x0,this['height']/0x2),_0x34d19a=ig['game']['math']['angleBetween'](this['width']-this['halfCircleR'],0x0,this['width'],this['height']/0x2),_0x187ccb=ig['game']['math']['angleBetween'](this['width']-this['halfCircleR'],this['height'],this['width'],this['height']/0x2),_0x4d002e=ig['game']['math']['angleBetween'](this['halfCircleR'],this['height'],0x0,this['height']/0x2),_0xfb6cf6=this['halfCircleR']+Math['cos'](_0x134924)*this['radius'],_0x134924=Math['sin'](_0x134924)*this['radius'],_0x23f86e=this['width']-this['halfCircleR']+Math['cos'](_0x34d19a)*this['radius'],_0x34d19a=Math['sin'](_0x34d19a)*this['radius'],_0x4834c7=this['width']-this['halfCircleR']+Math['cos'](_0x187ccb)*this['radius'],_0x187ccb=this['height']+Math['sin'](_0x187ccb)*this['radius'],_0x3c6f81=this['halfCircleR']+Math['cos'](_0x4d002e)*this['radius'],_0x4d002e=this['height']+Math['sin'](_0x4d002e)*this['radius'];
_0x288753['beginPath']();
_0x288753['moveTo'](this['radius']+this['halfCircleR'],0x0);
_0x288753['lineTo'](this['width']-this['halfCircleR']-this['radius'],0x0);
_0x288753['quadraticCurveTo'](this['width']-this['halfCircleR'],0x0,_0x23f86e,_0x34d19a);
_0x288753['quadraticCurveTo'](this['width'],this['height']/0x2,_0x4834c7,_0x187ccb);
_0x288753['quadraticCurveTo'](this['width']-this['halfCircleR'],this['height'],this['width']-this['halfCircleR']-this['radius'],this['height']);
_0x288753['lineTo'](this['radius']+this['halfCircleR'],this['height']);
_0x288753['quadraticCurveTo'](this['halfCircleR'],this['height'],_0x3c6f81,_0x4d002e);
_0x288753['quadraticCurveTo'](0x0,this['height']/0x2,_0xfb6cf6,_0x134924);
_0x288753['quadraticCurveTo'](this['halfCircleR'],0x0,this['halfCircleR']+this['radius'],0x0);
_0x288753['closePath']();
_0x288753['strokeStyle']=this['strokeFill'];
_0x288753['lineWidth']=this['lineWidth'];
_0x288753['stroke']();
_0x288753['fillStyle']=this['fillColor'];
_0x288753['fill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.basket')['requires']('game.entities.addon.sprite','game.entities.objects.rounded-box')['defines'](function(){
EntityBasket=EntitySprite['extend']({
'speed':0x7,'floatingWords':[],'init':function(_0x4e8b8a,_0x2062c6,_0x55d9b0){
this['parent'](_0x4e8b8a,_0x2062c6,_0x55d9b0);
ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left');
ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right');
this['isResponsive']=!0x1;

},'clicked':function(){
this['parent']();
this['offsetX']=ig['game']['pointer']['pos']['x']-this['x'];
curState()['gTutor']['isActive']&&0x0==curState()['gTutor']['tutorId']&&curState()['gTutor']['endTutor']();

},'scanArea':function(){
var _0x3ef1f6=curState()['basket']['getBounds'](),_0x1d2b7e=0.75*_0x3ef1f6['width'];
return ig['game']['geom']['rectangle'](_0x3ef1f6['centerX']-0.5*_0x1d2b7e+0xf,_0x3ef1f6['y']+0x14,_0x1d2b7e,0x1e);

},'checkBorder':function(){
var _0x512345=this['x']-0.5*this['size']['x'];
this['x']+0.5*this['size']['x']>ig['system']['width']&&(this['x']=ig['system']['width']-0.5*this['size']['x']);
0x0>_0x512345&&(this['x']=0.5*this['size']['x']);

},'checkGift':function(_0x5351b4){
var _0x2d1e6c=0x0,_0x1fd279=_0x5351b4['isPositive'];
_0x1fd279?(_0x2d1e6c=ig['GameData']['correctScore'],curState()['correctGift']++,_0x5351b4=curState()['targets']['indexOf'](_0x5351b4['idx']),_0x5351b4=curState()['targetBox']['targets'][_0x5351b4],_0x5351b4['catched']++,_0x5351b4['showGot']['setText'](_0x5351b4['catched'])):(_0x2d1e6c=ig['GameData']['wrongScore'],curState()['wrongGift']++);
curState()['score']+=_0x2d1e6c;
_0x5351b4=ig['game']['writeThousands'](curState()['score']);
curState()['showScore']['setText'](_0x5351b4);
this['createFloatingWord'](_0x2d1e6c,_0x1fd279);

},'createFloatingWord':function(_0x421af3,_0x36241b){
var _0x3d2610='+\x20'+_0x421af3,_0x24b5f3='#2c935b';
_0x36241b||(_0x3d2610='-\x20'+Math['abs'](_0x421af3),_0x24b5f3='#FF0000');
_0x3d2610=ig['game']['addText'](this['x']+this['width']*(0x1-this['anchor']['x']),this['y']-this['size']['y']-0xa,_0x3d2610,0x28,fonts['font1']);
_0x3d2610['anchor']['setTo'](this['anchor']['x'],this['anchor']['y']);
_0x3d2610['fill']=_0x24b5f3;
_0x3d2610['setScale'](0x0,0x0);
_0x3d2610['visible']=!0x1;
_0x3d2610['isResponsive']=!0x1;
this['groupParent']['add'](_0x3d2610);
_0x3d2610['updateText']();
_0x3d2610['x']=ig['game']['rnd']['realInRange'](this['x']-0.3*this['size']['x'],this['x']+0.3*this['size']['x']-_0x3d2610['width']);
_0x24b5f3=0x0;
_0x24b5f3=0xc8*this['floatingWords']['length'];
this['floatingWords']['push'](_0x3d2610);
var _0x351e65=new ig['TweenDef'](_0x3d2610)['to']({
'y':_0x3d2610['y']-0x14,'alpha':0x0
},0x12c)['onComplete'](function(){
this['kill']();

}['bind'](_0x3d2610)),_0x351e65=new ig['TweenDef'](_0x3d2610['scale'])['to']({
'x':0x1,'y':0x1
},0xc8)['onComplete'](function(){
var _0x5d754e=curState()['basket']['floatingWords'],_0x3a24a8=_0x5d754e['indexOf'](this);
_0x5d754e['splice'](_0x3a24a8,0x1);

}['bind'](_0x3d2610))['chain'](_0x351e65);
new ig['TweenDef'](_0x3d2610['scale'])['to']({
'x':1.2,'y':1.2
},0xc8)['delay'](_0x24b5f3)['chain'](_0x351e65)['onStart'](function(){
this['visible']=!0x0;

}['bind'](_0x3d2610))['start']();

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
'idx':0x1,'wordIdx':0x0,'isPositive':!0x0,'isCatched':!0x1,'isInBasket':!0x1,'toBasketSpeed':0x8,'isActive':!0x1,'timerSpeed':0x1/0x3c,'init':function(_0x2ab86a,_0x6fe54f,_0x1b06f7){
this['parent'](_0x2ab86a,_0x6fe54f,_0x1b06f7);
this['addTime']=0x0;
this['minSpeed']=0x3;
this['maxSpeed']=0x5;
0xf<curState()['countBubble']&&(this['minSpeed']=0x4,this['maxSpeed']=0x6);
this['speed']=ig['game']['rnd']['realInRange'](this['minSpeed'],this['maxSpeed'])['toFixed'](0x2);
this['speed']=parseFloat(this['speed']);
this['isResponsive']=!0x1;

},'checkBasket':function(){
if(!this['isCatched']&&this['isActive']){
var _0x4700a2=curState()['basket']['scanArea']();
ig['game']['math']['rectContains'](_0x4700a2,this['x'],this['y']+0.3*this['size']['y'])&&(this['isCatched']=!0x0,csound['sfxPlay']('bubblein'),curState()['basket']['checkGift'](this),new ig['TweenDef'](this['scale'])['to']({
'x':0x0,'y':0x0
},0xc8)['onComplete'](function(){
this['kill']();

}['bind'](this))['start']());

}
},'kill':function(){
this['parent']();
var _0x331de6=curState()['bubbles']['indexOf'](this);
curState()['bubbles']['splice'](_0x331de6,0x1);

},'checkBorder':function(){
var _0xf3de93=this['x']-0.5*this['size']['x'];
this['x']+0.5*this['size']['x']>ig['system']['width']&&(this['x']=ig['system']['width']-0.5*this['size']['x']);
0x0>_0xf3de93&&(this['x']=0.5*this['size']['x']);

},'update':function(){
this['parent']();
if(curState()['gameStart']&&!curState()['gamePaused']&&!curState()['gameOver']){
this['checkBasket']();
this['addTime']+=ig['system']['tick'];
if(this['isCatched']){
if(!this['isInBasket']){
var _0x595bbe=curState()['basket'],_0x45fa38=_0x595bbe['x'],_0x595bbe=_0x595bbe['y']-0.5*_0x595bbe['size']['y'];
ig['game']['math']['distance'](this['x'],this['y'],_0x45fa38,_0x595bbe)>this['toBasketSpeed']?this['addTime']>=this['timerSpeed']&&(_0x45fa38=ig['game']['math']['angleBetween'](this['x'],this['y'],_0x45fa38,_0x595bbe),this['x']+=Math['cos'](_0x45fa38)*this['toBasketSpeed'],this['y']+=Math['sin'](_0x45fa38)*this['toBasketSpeed']):this['isInBasket']=!0x0;

}
}else this['addTime']>=this['timerSpeed']&&(this['y']+=this['speed']),0x0==this['y']&&(this['y']=0.1),_0x45fa38=this['y']-this['size']['y']*this['anchor']['y'],!this['isActive']&&0x0<_0x45fa38&&(this['isActive']=!0x0),this['y']>ig['system']['height']+this['size']['y']*this['anchor']['y']&&this['kill']();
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
'init':function(_0x3759bd,_0x13c2eb,_0x4427e0){
this['parent'](_0x3759bd,_0x13c2eb,_0x4427e0);
this['create']();

},'add':function(_0x4e5798){
this['parent'](_0x4e5798);
_0x4e5798['isResponsive']=this['isResponsive'];

},'create':function(){
this['bgImage']=ig['CallAsset']['addImage'](0x0,0.5*this['size']['y'],'bg-en');
this['bgImage']['anchor']['setTo'](0.5,0.4);
ig['ua']['mobile']&&this['bgImage']['scale']['setTo'](1.5);
this['add'](this['bgImage']);
this['titleTxt']=ig['game']['addText'](0x0,0x0,_STRINGS['Game']['gameover'],0x46,fonts['font2'],{
'fill':'#d3002e'
});
this['titleTxt']['anchor']['setTo'](0.5,0x0);
this['add'](this['titleTxt']);
this['titleTxt']['updateText']();
this['resultImage']=ig['CallAsset']['addImage'](0x0,0x0,'popup-result');
this['resultImage']['anchor']['setTo'](0.5,0.5);
ig['ua']['mobile']&&this['resultImage']['scale']['setTo'](1.5);
this['add'](this['resultImage']);
this['targetBox']=ig['game']['spawnEntity'](EntityTargetBox,0x0,this['titleTxt']['height']+0x28);
this['targetBox']['scale']['setTo'](1.5);
this['add'](this['targetBox']);
this['targetBox']['bg']['fillColor']='black';
this['targetBox']['x']-=this['targetBox']['bg']['width']*this['targetBox']['scale']['x']/0x2;
this['scoreTxt']=ig['game']['addText'](0.4*-this['targetBox']['bg']['width']*this['targetBox']['scale']['x'],this['targetBox']['y']+(this['targetBox']['bg']['height']*this['targetBox']['scale']['y']+0x28),_STRINGS['Game']['score'],0x1e,fonts['font3'],{
'fill':'black'
});
this['add'](this['scoreTxt']);
this['showScore']=ig['game']['addText'](0.4*this['targetBox']['bg']['width']*this['targetBox']['scale']['x'],this['scoreTxt']['y'],curState()['score']+'',this['scoreTxt']['fontSize'],fonts['font3'],{
'fill':'black'
});
this['showScore']['anchor']['setTo'](0x1,0x0);
this['add'](this['showScore']);
this['highscoreTxt']=ig['game']['addText'](this['scoreTxt']['x'],this['scoreTxt']['y']+this['scoreTxt']['fontSize']+0xa,_STRINGS['Game']['highscore'],this['scoreTxt']['fontSize'],fonts['font3'],{
'fill':'black'
});
this['add'](this['highscoreTxt']);
this['showHighscore']=ig['game']['addText'](this['showScore']['x'],this['highscoreTxt']['y'],ig['game']['sessionData']['bestScore']+'',this['showScore']['fontSize'],fonts['font3'],{
'fill':'black'
});
this['showHighscore']['anchor']['setTo'](0x1,0x0);
this['add'](this['showHighscore']);
this['homeBtn']=ig['CallAsset']['addFrame'](0x0,this['showHighscore']['y']+this['showHighscore']['fontSize']+0x28,'ingame/ui/btn-home',{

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
'lineWidth':0x5,'fill':'#2c935b'
};
this['targetBox']['bg']['fillColor']='white';
for(var _0x8feea8=0x0;
_0x8feea8<this['targetBox']['targets']['length'];
_0x8feea8++){
var _0x112abb=this['targetBox']['targets'][_0x8feea8],_0x4b7456=curState()['targetBox']['targets'][_0x8feea8];
_0x112abb['showGot']['setText'](_0x4b7456['catched']);

}curState()['score']>ig['game']['sessionData']['bestScore']&&(ig['game']['sessionData']['bestScore']=curState()['score'],ig['game']['save']('bestScore',ig['game']['sessionData']['bestScore']));
_0x8feea8=ig['game']['writeThousands'](curState()['score']);
this['showScore']['setText'](_0x8feea8);
_0x8feea8=ig['game']['writeThousands'](ig['game']['sessionData']['bestScore']);
this['showHighscore']['setText'](_0x8feea8);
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
'tutorId':0x0,'isActive':!0x1,'init':function(_0x2254e7,_0x376465,_0x16c547){
this['parent'](_0x2254e7,_0x376465,_0x16c547);

},'startTutor':function(){
this['isActive']=curState()['basket']['inputEnabled']=!0x0;
this['createBase']();
this['setTutor']();

},'add':function(_0x439774){
this['parent'](_0x439774);
_0x439774['isResponsive']=this['isResponsive'];

},'createBase':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0);
this['bg']['setShape']=function(_0x52f1f9,_0x3ca636){
this['width']=_0x52f1f9;
this['height']=_0x3ca636;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;
this['fillColor']='#2c935b';

}['bind'](this['bg']);
this['bg']['drawShape']=function(){
var _0x531f2c=ig['system']['context'],_0x30271a=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x30271a,this['fillColor'],0.8*_0x531f2c['globalAlpha']);

};
this['bg']['anchor']['setTo'](0.5,0x0);
this['add'](this['bg']);
this['showText']=ig['game']['addText'](0x0,0xa,'',0x14,fonts['font1']);
this['showText']['anchor']['setTo'](0.5,0x0);
this['showText']['isResponsive']=this['bg']['isResponsive'];
this['bg']['addChild'](this['showText']);
this['hand']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/game/hand-0');
this['add'](this['hand']);
var _0x18f735=ig['GenerateFrameNames']('ingame/game/hand-',0x0,0x1);
this['hand']['addAnim']('click',0.5,_0x18f735,!0x1);

},'setTutor':function(){
if(this['isActive'])if(0x0==this['tutorId']){
var _0x5d5f2c=curState()['basket'];
this['showText']['setText'](_STRINGS['Game']['tutor1']);
this['bg']['setShape'](this['showText']['width']+0x14,this['showText']['height']+0x14);
this['bg']['x']=ig['system']['width']/0x2;
this['bg']['y']=_0x5d5f2c['y']-_0x5d5f2c['size']['y']-this['bg']['height']-0x14;
this['hand']['x']=_0x5d5f2c['x'];
this['hand']['y']=_0x5d5f2c['y']-0.6*_0x5d5f2c['size']['y'];
this['hand']['playAnim']('click');

}else if(0x1==this['tutorId']){
var _0x5d5f2c=curState()['targetBox'],_0x1e484b=curState()['headerBg'];
this['bg']['x']=_0x5d5f2c['pos']['x']+0.5*_0x5d5f2c['size']['x'];
this['bg']['y']=_0x1e484b['height']+0xa;
this['hand']['x']=_0x5d5f2c['pos']['x']+0.9*_0x5d5f2c['size']['x'];
this['hand']['y']=_0x5d5f2c['pos']['y']+0.7*_0x5d5f2c['size']['y'];
ig['system']['width']<ig['system']['height']?(this['hand']['x']=_0x5d5f2c['pos']['x']+0x14,this['hand']['y']-=0x14,this['hand']['angle']=-0xe6):this['hand']['angle']=-0x32;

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
'init':function(_0x1c7ec3,_0x4a13d4,_0x2cf776){
this['parent'](_0x1c7ec3,_0x4a13d4,_0x2cf776);
this['create']();

},'add':function(_0x19df8a){
this['parent'](_0x19df8a);
_0x19df8a['isResponsive']=this['isResponsive'];

},'create':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':curState()['scoreBg']['fillColor']
});
this['bg']['setShape']=function(){
var _0x59b1b5=curState()['scoreBg'];
this['width']=0xc8;
this['height']=_0x59b1b5['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=_0x59b1b5['radius'];
this['tipRad']=_0x59b1b5['tipRad'];
this['strokeSettings']=null;
this['img']=new ig['Image']('media/graphics/sprites/giftbox-bg.png');

}['bind'](this['bg']);
this['bg']['setShape']();
this['bg']['drawShape']=function(){
this['img']['draw']((this['width']-this['img']['width'])/0x2,(this['height']-this['img']['height'])/0x2);

}['bind'](this['bg']);
this['add'](this['bg']);
this['targets']=[];
for(var _0x178e83=0x0;
_0x178e83<curState()['targets']['length'];
_0x178e83++){
var _0x5cd790=curState()['targets'][_0x178e83],_0x5cd790=ig['CallAsset']['addFrame'](0x19,this['bg']['height']/0x2,'ingame/game/gifts/'+_0x5cd790,{
'idx':_0x5cd790
});
_0x5cd790['anchor']['setTo'](0x0,0.5);
this['add'](_0x5cd790);
_0x5cd790['scale']['setTo'](1.5*this['bg']['height']/_0x5cd790['height']);
if(0x0<_0x178e83){
var _0xc2ee6c=this['targets'][_0x178e83-0x1];
_0x5cd790['x']=_0xc2ee6c['x']+_0xc2ee6c['width']*_0xc2ee6c['scale']['x']+0x19;

}this['targets']['push'](_0x5cd790);
_0xc2ee6c=ig['game']['spawnEntity'](EntityManualDrawEntity,_0x5cd790['x']+_0x5cd790['width']*_0x5cd790['scale']['x']+0xa,_0x5cd790['y']+0.5*_0x5cd790['height']*_0x5cd790['scale']['y']+0x5,{
'fillColor':'#2c935b'
});
_0xc2ee6c['anchor']['setTo'](0.5);
_0xc2ee6c['setShape']=function(_0x480949,_0xf31e5){
this['width']=_0x480949;
this['height']=_0xf31e5;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['img']=new ig['Image']('media/graphics/sprites/popup-score.png');

}['bind'](_0xc2ee6c);
_0xc2ee6c['setShape'](0x17,0x17);
_0xc2ee6c['drawShape']=function(){
this['img']['draw']((this['width']-this['img']['width'])/0x2-0x5,(this['height']-this['img']['height'])/0x2-0x1b);

}['bind'](_0xc2ee6c);
_0xc2ee6c['y']-=_0xc2ee6c['height']/0x2;
this['add'](_0xc2ee6c);
var _0x4b4498=ig['game']['addText'](0xa,0x1,'0',0x12,fonts['font1']);
_0x4b4498['anchor']['setTo'](0x2);
_0x4b4498['fill']='black';
_0x4b4498['isResponsive']=_0xc2ee6c['isResponsive'];
_0xc2ee6c['addChild'](_0x4b4498);
_0x5cd790['showGot']=_0x4b4498;
_0x5cd790['catched']=0x0;

}_0x178e83=this['targets'][0x0];
this['bg']['width']=_0x5cd790['x']+_0x5cd790['width']*_0x5cd790['scale']['x']-_0x178e83['x']+0x2*_0x178e83['x'];

},'update':function(){
this['parent']();
for(var _0x4c9d59=0x0;
_0x4c9d59<this['targets']['length'];
_0x4c9d59++){
var _0x2130df=this['targets'][_0x4c9d59],_0x1092b6=0.6*_0x2130df['showGot']['groupParent']['width'];
_0x2130df['showGot']['width']>_0x1092b6&&_0x2130df['showGot']['scale']['setTo'](_0x1092b6/_0x2130df['showGot']['width']);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.ask-tutor')['requires']('game.entities.addon.group','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityAskTutor=EntityGroup['extend']({
'init':function(_0x19df64,_0x272743,_0xdf95c2){
this['parent'](_0x19df64,_0x272743,_0xdf95c2);
this['create']();

},'add':function(_0x5f54bb){
this['parent'](_0x5f54bb);
_0x5f54bb['isResponsive']=this['isResponsive'];

},'create':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':'white'
});
this['bg']['anchor']['setTo'](0.5,0x0);
this['bg']['setShape']=function(_0x953123,_0x4615f8){
this['width']=_0x953123;
this['height']=_0x4615f8;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;
this['strokeSettings']={
'lineWidth':0x5,'fill':'#2c935b'
};

}['bind'](this['bg']);
this['bg']['drawShape']=function(){
var _0x56f5c7=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x56f5c7,this['fillColor'],0.8*ig['system']['context']['globalAlpha'],this['strokeSettings']);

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
'isClicked':!0x1,'onGoing':!0x1,'showText':'','fillColor':'black','init':function(_0x726d2e,_0x4c7663,_0x256254){
this['parent'](_0x726d2e,_0x4c7663,_0x256254);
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
var _0x5c3540=0.9*this['scale']['x'],_0x214ea4=0.9*this['scale']['y'];
new ig['TweenDef'](this['scale'])['to']({
'x':_0x5c3540,'y':_0x214ea4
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

},'setShape':function(_0x1d3de9,_0x577364){
this['width']=_0x1d3de9;
this['height']=_0x577364;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xa;

},'drawShape':function(){
var _0x4328c2=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x4328c2,this['fillColor'],ig['system']['context']['globalAlpha']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.pop-effect')['requires']('game.entities.addon.group','game.entities.addon.manual-draw-entity')['defines'](function(){
EntityPopEffect=EntityGroup['extend']({
'gift':null,'init':function(_0x3a988c,_0x2962c9,_0x4080ee){
this['parent'](_0x3a988c,_0x2962c9,_0x4080ee);
this['colors']=['#45ba9d','#e0240d','#b0cf02','#76912a','#e0240d'];

},'add':function(_0x4a6dfd){
this['parent'](_0x4a6dfd);
_0x4a6dfd['isResponsive']=this['isResponsive'];

},'create':function(_0x1b3a7d){
var _0x3e834f=1.5*this['gift']['width'];
this['baseCircle']=ig['game']['spawnEntity'](EntityClickEffect,0x0,0x0,{
'width':_0x3e834f,'height':_0x3e834f
});
this['baseCircle']['setShape']();
this['add'](this['baseCircle']);
this['baseCircle']['activate'](_0x1b3a7d);
this['effects']=[];
for(var _0x35d361=0x0,_0x3e834f=0x2d,_0x45ce46=0x0;
0x8>_0x45ce46;
_0x45ce46++){
var _0x393b08=1.6*(_0x1b3a7d/0x3e8),_0x393b08=ig['game']['rnd']['realInRange'](_0x393b08,_0x393b08+0.2),_0x35d361=ig['game']['rnd']['realInRange'](_0x35d361,_0x3e834f),_0x5d985f=ig['game']['rnd']['pick'](this['colors']),_0x393b08=ig['game']['spawnEntity'](EntityConfettiCircle,0x0,0x0,{
'toAngle':_0x35d361,'curTimer':_0x393b08,'isMoving':!0x0,'fillColor':_0x5d985f
});
_0x393b08['anchor']['setTo'](0.5);
this['add'](_0x393b08);
_0x35d361=_0x3e834f;
_0x3e834f+=0x2d;
this['effects']['push'](_0x393b08);

}
}
});
EntityConfettiCircle=EntityManualDrawEntity['extend']({
'isMoving':!0x1,'curTimer':0x0,'toAngle':0x0,'speed':0x5,'fillColor':'black','init':function(_0x36a232,_0x4cfa4b,_0xd645ae){
this['parent'](_0x36a232,_0x4cfa4b,_0xd645ae);
this['setShape'](0xa);

},'setShape':function(_0x19612c){
this['height']=this['width']=_0x19612c;
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'update':function(){
this['parent']();
if(this['isMoving']&&0x0<this['curTimer']){
this['curTimer']-=ig['system']['tick'];
var _0x26e0f3=ig['game']['math']['degToRad'](this['toAngle']),_0x2c7a4c=this['x']+Math['cos'](_0x26e0f3)*this['speed'],_0x26e0f3=this['y']+Math['sin'](_0x26e0f3)*this['speed'];
this['x']=_0x2c7a4c;
this['y']=_0x26e0f3;
0x0>=this['curTimer']&&(this['isMoving']=!0x1,this['kill']());

}
},'drawShape':function(){
var _0x59a6f7=ig['game']['geom']['circle'](this['width']/0x2,this['height']/0x2,this['width']);
ig['game']['geomDebug']['circle'](_0x59a6f7,this['fillColor'],ig['system']['context']['globalAlpha']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.gameplay-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.basket','game.entities.objects.bubble','game.entities.objects.pause-screen','game.entities.objects.end-screen','game.entities.objects.tutorial-board','game.entities.objects.target-box','game.entities.objects.ask-tutor','game.entities.objects.pop-effect')['defines'](function(){
EntityGameplayCtrl=EntityPageController['extend']({
'targets':[],'init':function(_0x437f30,_0x2581dd,_0x2a2835){
this['parent'](_0x437f30,_0x2581dd,_0x2a2835);
ig['global']['wm']||this['create']();

},'create':function(){
ig['soundHandler']['bgmPlayer']['bgmPlaying']||(this['bgmVolume']=ig['soundHandler']['bgmPlayer']['_volume'],this['bgmVolume']<ig['game']['sessionData']['music']&&new ig['TweenDef'](this)['to']({
'bgmVolume':ig['game']['sessionData']['music']
},0x3e8)['onUpdate'](function(){
ig['soundHandler']['bgmPlayer']['volume'](this['bgmVolume']);

}['bind'](this))['start'](),ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']));
this['bubbles']=[];
this['minBubbleType']=0x1;
for(this['maxBubbleType']=0xa;
0x5>this['targets']['length'];
){
var _0x24af5e=ig['game']['rnd']['integerInRange'](this['minBubbleType'],this['maxBubbleType']);
0x0>this['targets']['indexOf'](_0x24af5e)&&this['targets']['push'](_0x24af5e);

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
var _0x1ebd83=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['game']['geomDebug']['rect'](_0x1ebd83,this['fillColor'],this['alpha']);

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
this['basket']=ig['CallAsset']['addFrame'](ig['system']['width']/0x2,0.98*ig['system']['height'],'ingame/game/basket',{

},EntityBasket);
this['basket']['anchor']['setTo'](0.5,0x1);
this['gInGame']['add'](this['basket']);
this['headerBg']=ig['CallAsset']['addFrameImage'](0.1,0.1,'ingame/game/top-bar');
this['headerBg']['isResponsive']=!0x1;
this['gUI']['add'](this['headerBg']);
this['gHeader']=ig['game']['addGroup'](this['centerX'],0x0);
this['gHeader']['isResponsive']=!0x1;
this['gUI']['add'](this['gHeader']);
this['timerBg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':'#efefef'
});
this['timerBg']['setShape']=function(){
this['width']=0x96;
this['height']=0.5*curState()['headerBg']['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['tipRad']=this['radius']=0xa;
this['img']=new ig['Image']('media/graphics/sprites/time-bg.png');

}['bind'](this['timerBg']);
this['timerBg']['drawShape']=function(){
this['img']['draw']((this['width']-this['img']['width'])/0x2,(this['height']-this['img']['height'])/0x2);

}['bind'](this['timerBg']);
this['timerBg']['setShape']();
this['timerBg']['y']-=this['timerBg']['height']/0x2;
this['timerBg']['isResponsive']=!0x1;
this['gHeader']['add'](this['timerBg']);
this['timerIcon']=ig['CallAsset']['addFrameImage'](0xa,0.5*this['timerBg']['height'],'ingame/game/timer');
this['timerIcon']['anchor']['setTo'](0x0,0.5);
this['timerIcon']['isResponsive']=!0x1;
this['timerBg']['addChild'](this['timerIcon']);
this['showTimer']=ig['game']['addText'](this['timerIcon']['x']+this['timerIcon']['size']['x'],this['timerIcon']['y']+0x3,this['timeLimit']-this['curTime']+'',this['timerIcon']['height']-0xa,fonts['font1'],{
'fill':'black'
});
this['showTimer']['anchor']['setTo'](0x0,0.5);
this['showTimer']['isResponsive']=!0x1;
this['timerBg']['addChild'](this['showTimer']);
this['scoreBg']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['timerBg']['x']+this['timerBg']['size']['x']+0x1e,this['timerBg']['y'],{
'fillColor':this['timerBg']['fillColor']
});
this['scoreBg']['setShape']=function(){
this['width']=0xaa;
this['height']=0.5*curState()['headerBg']['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0x14;
this['tipRad']=0xa;
this['img']=new ig['Image']('media/graphics/sprites/score-bg.png');

}['bind'](this['scoreBg']);
this['scoreBg']['drawShape']=function(){
this['img']['draw']((this['width']-this['img']['width'])/0x2,(this['height']-this['img']['height'])/0x2);

}['bind'](this['scoreBg']);
this['scoreBg']['setShape']();
this['scoreBg']['isResponsive']=!0x1;
this['gHeader']['add'](this['scoreBg']);
this['scoreIcon']=ig['CallAsset']['addFrameImage'](0xa,this['scoreBg']['height']/0x2,'ingame/game/star');
this['scoreIcon']['anchor']['setTo'](0x0,0.5);
this['scoreIcon']['isResponsive']=!0x1;
this['scoreBg']['addChild'](this['scoreIcon']);
this['showScore']=ig['game']['addText'](this['scoreIcon']['x']+this['scoreIcon']['size']['x']-0xa,this['showTimer']['y'],this['score']+'',0x30,fonts['font1']);
this['showScore']['fill']=this['showTimer']['fill'];
this['showScore']['anchor']['setTo'](0x0,0.5);
this['showScore']['isResponsive']=!0x1;
this['showScore']['isScaled']=!0x1;
this['scoreBg']['addChild'](this['showScore']);
this['targetBox']=ig['game']['addGroup'](this['scoreBg']['x']+this['scoreBg']['size']['x']+0x1e,this['timerBg']['y'],{
'isResponsive':!0x1
},EntityTargetBox);
this['gHeader']['add'](this['targetBox']);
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

},'startGame':function(){
this['gameStart']=!0x0;
this['pauseBtn']['inputEnabled']=!0x0;
this['basket']['inputEnabled']=!0x0;

},'generateBubble':function(){
var _0x51a834=ig['system']['tick'];
this['curBubbleCD']<this['createBubbleTime']&&(this['curBubbleCD']+=_0x51a834,this['curBubbleCD']>=this['createBubbleTime']&&(0x3<=this['bubbles']['length']?this['curBubbleCD']-=0x2*_0x51a834:(this['createBubble'](),this['curBubbleCD']=0x0,_0x51a834=0x1,0xa<=this['countBubble']&&(_0x51a834=0.5),this['createBubbleTime']=ig['game']['rnd']['realInRange'](_0x51a834,1.5))));

},'createBubble':function(){
this['countBubble']++;
var _0x221633=ig['game']['rnd']['integerInRange'](0x0,0x2);
if(0x1<this['countBubble'])for(;
_0x221633==this['lastArea'];
)_0x221633=ig['game']['rnd']['integerInRange'](0x0,0x2);
for(var _0x49807c=ig['game']['rnd']['realInRange'](0x0,0x64),_0x25cb16=0x32,_0x2b6e36=0x0,_0xf8530d=0x0;
_0xf8530d<this['bubbles']['length'];
_0xf8530d++)this['bubbles'][_0xf8530d]['isPositive']||_0x2b6e36++;
_0x2b6e36*=Math['abs'](ig['GameData']['wrongScore']);
if(0x5>=this['countBubble']||this['score']<=_0x2b6e36)_0x25cb16=0x64;
if(_0x49807c<=_0x25cb16)_0x49807c=!0x0,_0x25cb16=ig['game']['rnd']['pick'](this['targets']);
else{
_0x49807c=!0x1;
for(_0x25cb16=null;
null==_0x25cb16;
)_0x2b6e36=ig['game']['rnd']['integerInRange'](this['minBubbleType'],this['maxBubbleType']),0x0>this['targets']['indexOf'](_0x2b6e36)&&(_0x25cb16=_0x2b6e36);

}_0x49807c=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/game/gifts/'+_0x25cb16,{
'idx':_0x25cb16,'isPositive':_0x49807c
},EntityBubble);
_0x49807c['anchor']['setTo'](0.5);
this['gBubbles']['add'](_0x49807c);
this['lastArea']=_0x221633;
var _0x221633=ig['system']['width'],_0x25cb16=0x0,_0x2b6e36=ig['system']['width'],_0x463149,_0x216fe3;
ig['system']['width']>ig['system']['height']&&(_0x221633=0.7*ig['system']['width'],_0x25cb16=0.15*ig['system']['width'],_0x2b6e36=0.85*ig['system']['width']);
switch(this['lastArea']){
case 0x0:_0x463149=_0x25cb16+0.6*_0x49807c['size']['x'];
_0x216fe3=_0x25cb16+_0x221633/0x3-0.5*_0x49807c['size']['x'];
break;
case 0x1:_0x463149=_0x25cb16+_0x221633/0x3+0.5*_0x49807c['size']['x'];
_0x216fe3=_0x25cb16+0x2*_0x221633/0x3-0.5*_0x49807c['size']['x'];
break;
case 0x2:_0x463149=_0x25cb16+_0x221633*(0x2/0x3)+0.5*_0x49807c['size']['x'],_0x216fe3=_0x2b6e36-0.6*_0x49807c['size']['x'];

}_0x49807c['x']=ig['game']['rnd']['realInRange'](_0x463149,_0x216fe3);
_0x49807c['y']=-_0x49807c['size']['y']*_0x49807c['anchor']['y'];
this['bubbles']['push'](_0x49807c);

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
for(var _0x541cea=0x0;
_0x541cea<this['bubbles']['length'];
_0x541cea++){
var _0x5662d6=this['bubbles'][_0x541cea],_0x5d49f4=ig['game']['addGroup'](_0x5662d6['x'],_0x5662d6['y'],{
'isResponsive':!0x1,'gift':_0x5662d6
},EntityPopEffect);
_0x5d49f4['create'](0x64);
_0x5662d6['groupParent']['add'](_0x5d49f4);
new ig['TweenDef'](_0x5662d6['scale'])['to']({
'x':0x0,'y':0x0
},0x64)['onComplete'](function(){
this['ghostMode']();

}['bind'](_0x5662d6))['start']();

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
var _0x53f2ba=0x1;
ig['system']['width']>this['headerBg']['width']&&(_0x53f2ba=ig['system']['width']/this['headerBg']['width']);
this['headerBg']['scale']['x']=_0x53f2ba;
this['pauseBtn']['x']=ig['system']['width']-0.5*this['pauseBtn']['size']['x']-0xa;
this['pauseBtn']['y']=ig['system']['height']>=ig['system']['width']-0x1f4?this['headerBg']['height']+0.5*this['pauseBtn']['size']['y']+0xa:this['headerBg']['height']/0x2;
var _0x53f2ba=this['targetBox']['x']+this['targetBox']['bg']['width'],_0x2f9e6a=ig['system']['width']-(this['headerBg']['height']-this['timerBg']['height']),_0x2f9e6a=_0x53f2ba>_0x2f9e6a?_0x2f9e6a/_0x53f2ba:0x1;
this['gHeader']['x']=ig['system']['width']/0x2-0.5*_0x53f2ba*_0x2f9e6a;
this['gHeader']['y']=this['headerBg']['height']/0x2;
this['gHeader']['scale']['setTo'](_0x2f9e6a);
_0x53f2ba=0.5*this['scoreBg']['width'];
this['showScore']['width']>_0x53f2ba?(this['showScore']['isScaled']=!0x0,this['showScore']['scale']['setTo'](_0x53f2ba/this['showScore']['width'])):this['showScore']['width']<=_0x53f2ba&&0x1!=this['showScore']['scale']['x']&&this['showScore']['scale']['setTo'](0x1);
!this['gameStart']&&!ig['game']['sessionData']['firstTime']&&!ig['game']['transition']['isRunning']&&!ig['game']['transition']['isClosed']?this['gAskTutor']['noBtn']['onClick']['dispatch']():this['gameStart']&&!this['gamePaused']&&!this['gameOver']&&(this['generateBubble'](),this['curTime']<this['timeLimit']&&(this['curTime']+=ig['system']['tick'],_0x53f2ba=Math['floor'](this['timeLimit']-this['curTime'])+0x1,this['curTime']>=this['timeLimit']&&(this['curTime']=this['timeLimit'],_0x53f2ba=0x0,this['gameEnd']()),this['showTimer']['setText'](_0x53f2ba)));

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
'name':'MJS-CatchTheSnacks','version':'1.0.2','frameworkVersion':'1.0.14','sessionData':{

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
var _0x3ab9c4=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x3ab9c4,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x3ab9c4);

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

}catch(_0x586401){
console['log'](_0x586401);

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

}catch(_0x47aff0){
console['log'](_0x47aff0);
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

},'showOverlay':function(_0x535920){
for(i=0x0;
i<_0x535920['length'];
i++){
if($('#'+_0x535920[i]))$('#'+_0x535920[i])['show']();
if(document['getElementById'](_0x535920[i]))document['getElementById'](_0x535920[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x58ea11){
for(i=0x0;
i<_0x58ea11['length'];
i++){
if($('#'+_0x58ea11[i]))$('#'+_0x58ea11[i])['hide']();
if(document['getElementById'](_0x58ea11[i]))document['getElementById'](_0x58ea11[i])['style']['visibility']='hidden';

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
for(var _0x4050f1=0x0;
_0x4050f1<this['entities']['length'];
_0x4050f1++){
if(this['entities'][_0x4050f1]['ignorePause']){
this['entities'][_0x4050f1]['update']();

}
}
},'checkWhilePaused':function(){
var _0x37254c={

};
for(var _0x45362f=0x0;
_0x45362f<this['entities']['length'];
_0x45362f++){
var _0x352399=this['entities'][_0x45362f];
if(_0x352399['ignorePause']){
if(_0x352399['type']==ig['Entity']['TYPE']['NONE']&&_0x352399['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x352399['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0xd1dde8={

},_0x4eb47b=Math['floor'](_0x352399['pos']['x']/this['cellSize']),_0x51831a=Math['floor'](_0x352399['pos']['y']/this['cellSize']),_0x3d089d=Math['floor']((_0x352399['pos']['x']+_0x352399['size']['x'])/this['cellSize'])+0x1,_0x4b60ae=Math['floor']((_0x352399['pos']['y']+_0x352399['size']['y'])/this['cellSize'])+0x1;
for(var _0xae4128=_0x4eb47b;
_0xae4128<_0x3d089d;
_0xae4128++){
for(var _0x4e078a=_0x51831a;
_0x4e078a<_0x4b60ae;
_0x4e078a++){
if(!_0x37254c[_0xae4128]){
_0x37254c[_0xae4128]={

};
_0x37254c[_0xae4128][_0x4e078a]=[_0x352399];

}else if(!_0x37254c[_0xae4128][_0x4e078a]){
_0x37254c[_0xae4128][_0x4e078a]=[_0x352399];

}else{
var _0x233e18=_0x37254c[_0xae4128][_0x4e078a];
for(var _0x3bf3b2=0x0;
_0x3bf3b2<_0x233e18['length'];
_0x3bf3b2++){
if(_0x352399['touches'](_0x233e18[_0x3bf3b2])&&!_0xd1dde8[_0x233e18[_0x3bf3b2]['id']]){
_0xd1dde8[_0x233e18[_0x3bf3b2]['id']]=!![];
ig['Entity']['checkPair'](_0x352399,_0x233e18[_0x3bf3b2]);

}
}_0x233e18['push'](_0x352399);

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

},'clearCanvas':function(_0x330130,_0x207487,_0x3f1d6d){
var _0x3a85c0=_0x330130['canvas'];
_0x330130['clearRect'](0x0,0x0,_0x207487,_0x3f1d6d);
_0x3a85c0['style']['display']='none';
_0x3a85c0['offsetHeight'];
_0x3a85c0['style']['display']='inherit';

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
},'debugCL':function(_0x2cd4e2){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x2cd4e2);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x2cd4e2);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x2cd4e2);

}this['debugLine']++;

}console['log'](_0x2cd4e2);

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
var _0x238442=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x238442,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x238442,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

