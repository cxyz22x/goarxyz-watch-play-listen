(function(a,b){
function c(a,k,l){
if(l===b&&1===a.nodeType)if(l="data-"+k.replace(oc,"-$1").toLowerCase(),l=a.getAttribute(l),"string"==typeof l){
try{
l="true"===l?!0:"false"===l?!1:"null"===l?null:+l+""===l?+l:pc.test(l)?e.parseJSON(l):l
}catch(c){

}e.data(a,k,l)
}else l=b;
return l
}function d(a){
for(var k in a)if(!("data"===k&&e.isEmptyObject(a[k]))&&"toJSON"!==k)return!1;
return!0
}function f(){
return!1
}function g(){
return!0
}function n(a){
return!a||!a.parentNode||11===a.parentNode.nodeType
}function j(a,
k){
do a=a[k];
while(a&&1!==a.nodeType);
return a
}function r(a,k,b){
k=k||0;
if(e.isFunction(k))return e.grep(a,function(a,s){
return!!k.call(a,s,a)===b
});
if(k.nodeType)return e.grep(a,function(a){
return a===k===b
});
if("string"==typeof k){
var c=e.grep(a,function(a){
return 1===a.nodeType
});
if(qc.test(k))return e.filter(k,c,!b);
k=e.filter(k,c)
}return e.grep(a,function(a){
return 0<=e.inArray(a,k)===b
})
}function v(a){
var k=sb.split("|");
a=a.createDocumentFragment();
if(a.createElement)for(;
k.length;
)a.createElement(k.pop());

return a
}function p(a,k){
if(1===k.nodeType&&e.hasData(a)){
var b,c,t;
c=e._data(a);
var d=e._data(k,c),q=c.events;
if(q)for(b in delete d.handle,d.events={

},q){
c=0;
for(t=q[b].length;
c<t;
c++)e.event.add(k,b,q[b][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function h(a,k){
var b;
1===k.nodeType&&(k.clearAttributes&&k.clearAttributes(),k.mergeAttributes&&k.mergeAttributes(a),b=k.nodeName.toLowerCase(),"object"===b?(k.parentNode&&(k.outerHTML=a.outerHTML),e.support.html5Clone&&a.innerHTML&&!e.trim(k.innerHTML)&&
(k.innerHTML=a.innerHTML)):"input"===b&&tb.test(a.type)?(k.defaultChecked=k.checked=a.checked,k.value!==a.value&&(k.value=a.value)):"option"===b?k.selected=a.defaultSelected:"input"===b||"textarea"===b?k.defaultValue=a.defaultValue:"script"===b&&k.text!==a.text&&(k.text=a.text),k.removeAttribute(e.expando))
}function m(a){
return"undefined"!=typeof a.getElementsByTagName?a.getElementsByTagName("*"):"undefined"!=typeof a.querySelectorAll?a.querySelectorAll("*"):[]
}function u(a){
tb.test(a.type)&&(a.defaultChecked=
a.checked)
}function E(a,k){
if(k in a)return k;
for(var b=k.charAt(0).toUpperCase()+k.slice(1),e=k,c=ub.length;
c--;
)if(k=ub[c]+b,k in a)return k;
return e
}function I(a,k){
return a=k||a,"none"===e.css(a,"display")||!e.contains(a.ownerDocument,a)
}function A(a,k){
for(var b,c,t=[],d=0,q=a.length;
d<q;
d++)b=a[d],b.style&&(t[d]=e._data(b,"olddisplay"),k?(!t[d]&&"none"===b.style.display&&(b.style.display=""),""===b.style.display&&I(b)&&(t[d]=e._data(b,"olddisplay",L(b.nodeName)))):(c=M(b,"display"),!t[d]&&"none"!==
c&&e._data(b,"olddisplay",c)));
for(d=0;
d<q;
d++)if(b=a[d],b.style&&(!k||"none"===b.style.display||""===b.style.display))b.style.display=k?t[d]||"":"none";
return a
}function H(a,k,b){
return(a=rc.exec(k))?Math.max(0,a[1]-(b||0))+(a[2]||"px"):k
}function Ta(a,k,b,c){
k=b===(c?"border":"content")?4:"width"===k?1:0;
for(var t=0;
4>k;
k+=2)"margin"===b&&(t+=e.css(a,b+aa[k],!0)),c?("content"===b&&(t-=parseFloat(M(a,"padding"+aa[k]))||0),"margin"!==b&&(t-=parseFloat(M(a,"border"+aa[k]+"Width"))||0)):(t+=parseFloat(M(a,
"padding"+aa[k]))||0,"padding"!==b&&(t+=parseFloat(M(a,"border"+aa[k]+"Width"))||0));
return t
}function B(a,b,l){
var c="width"===b?a.offsetWidth:a.offsetHeight,t=!0,d=e.support.boxSizing&&"border-box"===e.css(a,"boxSizing");
if(0>=c||null==c){
c=M(a,b);
if(0>c||null==c)c=a.style[b];
if(ua.test(c))return c;
t=d&&(e.support.boxSizingReliable||c===a.style[b]);
c=parseFloat(c)||0
}return c+Ta(a,b,l||(d?"border":"content"),t)+"px"
}function L(a){
if(Ua[a])return Ua[a];
var b=e("<"+a+">").appendTo(w.body),l=b.css("display");

b.remove();
if("none"===l||""===l){
ha=w.body.appendChild(ha||e.extend(w.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ia||!ha.createElement)ia=(ha.contentWindow||ha.contentDocument).document,ia.write("<!doctype html><html><body>"),ia.close();
b=ia.body.appendChild(ia.createElement(a));
l=M(b,"display");
w.body.removeChild(ha)
}return Ua[a]=l,l
}function J(a,b,l,c){
var t;
if(e.isArray(b))e.each(b,function(b,k){
l||sc.test(a)?c(a,k):J(a+"["+("object"==typeof k?b:"")+"]",k,l,c)
});
else if(!l&&
"object"===e.type(b))for(t in b)J(a+"["+t+"]",b[t],l,c);
else c(a,b)
}function va(a){
return function(b,l){
"string"!=typeof b&&(l=b,b="*");
var c,t,d=b.toLowerCase().split(ba),q=0,h=d.length;
if(e.isFunction(l))for(;
q<h;
q++)c=d[q],(t=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=a[c]=a[c]||[],c[t?"unshift":"push"](l)
}
}function ja(a,k,l,c,e,d){
e=e||k.dataTypes[0];
d=d||{

};
d[e]=!0;
var q;
e=a[e];
for(var h=0,f=e?e.length:0,g=a===Va;
h<f&&(g||!q);
h++)q=e[h](k,l,c),"string"==typeof q&&(!g||d[q]?q=b:(k.dataTypes.unshift(q),
q=ja(a,k,l,c,q,d)));
return(g||!q)&&!d["*"]&&(q=ja(a,k,l,c,"*",d)),q
}function oa(a,k){
var l,c,t=e.ajaxSettings.flatOptions||{

};
for(l in k)k[l]!==b&&((t[l]?a:c||(c={

}))[l]=k[l]);
c&&e.extend(!0,a,c)
}function vb(){
try{
return new a.XMLHttpRequest
}catch(s){

}
}function wb(){
return setTimeout(function(){
wa=b
},0),wa=e.now()
}function xb(a,b,l){
var c,t=0,d=xa.length,q=e.Deferred().always(function(){
delete h.elem
}),h=function(){
for(var b=wa||wb(),b=Math.max(0,f.startTime+f.duration-b),k=1-(b/f.duration||0),l=
0,c=f.tweens.length;
l<c;
l++)f.tweens[l].run(k);
return q.notifyWith(a,[f,k,b]),1>k&&c?b:(q.resolveWith(a,[f]),!1)
},f=q.promise({
elem:a,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},l),originalProperties:b,originalOptions:l,startTime:wa||wb(),duration:l.duration,tweens:[],createTween:function(b,k){
var l=e.Tween(a,f.opts,b,k,f.opts.specialEasing[b]||f.opts.easing);
return f.tweens.push(l),l
},stop:function(b){
for(var k=0,l=b?f.tweens.length:0;
k<l;
k++)f.tweens[k].run(1);
return b?q.resolveWith(a,
[f,b]):q.rejectWith(a,[f,b]),this
}
});
b=f.props;
l=f.opts.specialEasing;
var g,m,j,u;
for(c in b)if(g=e.camelCase(c),m=l[g],j=b[c],e.isArray(j)&&(m=j[1],j=b[c]=j[0]),c!==g&&(b[g]=j,delete b[c]),(u=e.cssHooks[g])&&"expand"in u)for(c in j=u.expand(j),delete b[g],j)c in b||(b[c]=j[c],l[c]=m);
else l[g]=m;
for(;
t<d;
t++)if(c=xa[t].call(f,a,b,f.opts))return c;
var r=f;
e.each(b,function(a,s){
for(var b=(pa[a]||[]).concat(pa["*"]),k=0,l=b.length;
k<l&&!b[k].call(r,a,s);
k++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(a,
f),e.fx.timer(e.extend(h,{
anim:f,queue:f.opts.queue,elem:a
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function O(a,b,l,c,e){
return new O.prototype.init(a,b,l,c,e)
}function ya(a,b){
var l,c={
height:a
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)l=aa[e],c["margin"+l]=c["padding"+l]=a;
return b&&(c.opacity=c.width=a),c
}function yb(a){
return e.isWindow(a)?a:9===a.nodeType?a.defaultView||a.parentWindow:!1
}var zb,za,w=a.document,uc=a.location,vc=a.navigator,wc=
a.jQuery,xc=a.$,Ab=Array.prototype.push,W=Array.prototype.slice,Bb=Array.prototype.indexOf,yc=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,e=function(a,b){
return new e.fn.init(a,b,zb)
},Aa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,zc=/\S/,ba=/\s+/,Ac=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Bc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Cb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Cc=/^[\],:{

}\s]*$/,Dc=/(?:^|:|,)(?:\s*\[)+/g,Ec=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Fc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Gc=/^-ms-/,Hc=/-([\da-z])/gi,Ic=function(a,b){
return(b+"").toUpperCase()
},Ba=function(){
w.addEventListener?(w.removeEventListener("DOMContentLoaded",Ba,!1),e.ready()):"complete"===w.readyState&&(w.detachEvent("onreadystatechange",Ba),e.ready())
},Db={

};
e.fn=e.prototype={
constructor:e,init:function(a,k,l){
var c,t;
if(!a)return this;
if(a.nodeType)return this.context=this[0]=a,this.length=1,this;
if("string"==typeof a){
"<"===a.charAt(0)&&">"===a.charAt(a.length-1)&&3<=a.length?c=[null,a,null]:c=Bc.exec(a);

if(c&&(c[1]||!k)){
if(c[1])return k=k instanceof e?k[0]:k,t=k&&k.nodeType?k.ownerDocument||k:w,a=e.parseHTML(c[1],t,!0),Cb.test(c[1])&&e.isPlainObject(k)&&this.attr.call(a,k,!0),e.merge(this,a);
if((k=w.getElementById(c[2]))&&k.parentNode){
if(k.id!==c[2])return l.find(a);
this.length=1;
this[0]=k
}return this.context=w,this.selector=a,this
}return!k||k.jquery?(k||l).find(a):this.constructor(k).find(a)
}return e.isFunction(a)?l.ready(a):(a.selector!==b&&(this.selector=a.selector,this.context=a.context),e.makeArray(a,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return W.call(this)
},get:function(a){
return null==a?this.toArray():0>a?this[this.length+a]:this[a]
},pushStack:function(a,b,l){
a=e.merge(this.constructor(),a);
return a.prevObject=this,a.context=this.context,"find"===b?a.selector=this.selector+(this.selector?" ":"")+l:b&&(a.selector=this.selector+"."+b+"("+l+")"),a
},each:function(a,b){
return e.each(this,a,b)
},ready:function(a){
return e.ready.promise().done(a),
this
},eq:function(a){
return a=+a,-1===a?this.slice(a):this.slice(a,a+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(W.apply(this,arguments),"slice",W.call(arguments).join(","))
},map:function(a){
return this.pushStack(e.map(this,function(b,l){
return a.call(b,l,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Ab,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var a,k,
l,c,t,d,q=arguments[0]||{

},h=1,f=arguments.length,g=!1;
"boolean"==typeof q&&(g=q,q=arguments[1]||{

},h=2);
"object"!=typeof q&&!e.isFunction(q)&&(q={

});
for(f===h&&(q=this,--h);
h<f;
h++)if(null!=(a=arguments[h]))for(k in a)l=q[k],c=a[k],q!==c&&(g&&c&&(e.isPlainObject(c)||(t=e.isArray(c)))?(t?(t=!1,d=l&&e.isArray(l)?l:[]):d=l&&e.isPlainObject(l)?l:{

},q[k]=e.extend(g,d,c)):c!==b&&(q[k]=c));
return q
};
e.extend({
noConflict:function(s){
return a.$===e&&(a.$=xc),s&&a.jQuery===e&&(a.jQuery=wc),e
},isReady:!1,readyWait:1,
holdReady:function(a){
a?e.readyWait++:e.ready(!0)
},ready:function(a){
if(!(!0===a?--e.readyWait:e.isReady)){
if(!w.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==a&&0<--e.readyWait||(za.resolveWith(w,[e]),e.fn.trigger&&e(w).trigger("ready").off("ready"))
}
},isFunction:function(a){
return"function"===e.type(a)
},isArray:Array.isArray||function(a){
return"array"===e.type(a)
},isWindow:function(a){
return null!=a&&a==a.window
},isNumeric:function(a){
return!isNaN(parseFloat(a))&&isFinite(a)
},type:function(a){
return null==
a?String(a):Db[yc.call(a)]||"object"
},isPlainObject:function(a){
if(!a||"object"!==e.type(a)||a.nodeType||e.isWindow(a))return!1;
try{
if(a.constructor&&!Wa.call(a,"constructor")&&!Wa.call(a.constructor.prototype,"isPrototypeOf"))return!1
}catch(k){
return!1
}for(var l in a);
return l===b||Wa.call(a,l)
},isEmptyObject:function(a){
for(var b in a)return!1;
return!0
},error:function(a){
throw Error(a);

},parseHTML:function(a,b,l){
var c;
return!a||"string"!=typeof a?null:("boolean"==typeof b&&(l=b,b=0),b=b||w,(c=
Cb.exec(a))?[b.createElement(c[1])]:(c=e.buildFragment([a],b,l?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(s){
if(!s||"string"!=typeof s)return null;
s=e.trim(s);
if(a.JSON&&a.JSON.parse)return a.JSON.parse(s);
if(Cc.test(s.replace(Ec,"@").replace(Fc,"]").replace(Dc,"")))return(new Function("return "+s))();
e.error("Invalid JSON: "+s)
},parseXML:function(s){
var k,l;
if(!s||"string"!=typeof s)return null;
try{
a.DOMParser?(l=new DOMParser,k=l.parseFromString(s,
"text/xml")):(k=new ActiveXObject("Microsoft.XMLDOM"),k.async="false",k.loadXML(s))
}catch(c){
k=b
}return(!k||!k.documentElement||k.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+s),k
},noop:function(){

},globalEval:function(s){
s&&zc.test(s)&&(a.execScript||function(s){
a.eval.call(a,s)
})(s)
},camelCase:function(a){
return a.replace(Gc,"ms-").replace(Hc,Ic)
},nodeName:function(a,b){
return a.nodeName&&a.nodeName.toLowerCase()===b.toLowerCase()
},each:function(a,k,l){
var c,t=0,d=a.length,
q=d===b||e.isFunction(a);
if(l)if(q)for(c in a){
if(!1===k.apply(a[c],l))break
}else for(;
t<d&&!1!==k.apply(a[t++],l);
);
else if(q)for(c in a){
if(!1===k.call(a[c],c,a[c]))break
}else for(;
t<d&&!1!==k.call(a[t],t,a[t++]);
);
return a
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(a){
return null==a?"":Xa.call(a)
}:function(a){
return null==a?"":(a+"").replace(Ac,"")
},makeArray:function(a,b){
var l,c=b||[];
return null!=a&&(l=e.type(a),null==a.length||"string"===l||"function"===l||"regexp"===l||e.isWindow(a)?Ab.call(c,
a):e.merge(c,a)),c
},inArray:function(a,b,l){
var c;
if(b){
if(Bb)return Bb.call(b,a,l);
c=b.length;
for(l=l?0>l?Math.max(0,c+l):l:0;
l<c;
l++)if(l in b&&b[l]===a)return l
}return-1
},merge:function(a,k){
var c=k.length,e=a.length,t=0;
if("number"==typeof c)for(;
t<c;
t++)a[e++]=k[t];
else for(;
k[t]!==b;
)a[e++]=k[t++];
return a.length=e,a
},grep:function(a,b,c){
var e,t=[],d=0,q=a.length;
for(c=!!c;
d<q;
d++)e=!!b(a[d],d),c!==e&&t.push(a[d]);
return t
},map:function(a,k,c){
var y,d,x=[],q=0,h=a.length;
if(a instanceof e||
h!==b&&"number"==typeof h&&(0<h&&a[0]&&a[h-1]||0===h||e.isArray(a)))for(;
q<h;
q++)y=k(a[q],q,c),null!=y&&(x[x.length]=y);
else for(d in a)y=k(a[d],d,c),null!=y&&(x[x.length]=y);
return x.concat.apply([],x)
},guid:1,proxy:function(a,k){
var c,y,d;
return"string"==typeof k&&(c=a[k],k=a,a=c),e.isFunction(a)?(y=W.call(arguments,2),d=function(){
return a.apply(k,y.concat(W.call(arguments)))
},d.guid=a.guid=a.guid||e.guid++,d):b
},access:function(a,k,c,y,d,x,q){
var h,f=null==c,g=0,m=a.length;
if(c&&"object"==typeof c){
for(g in c)e.access(a,
k,g,c[g],1,x,y);
d=1
}else if(y!==b){
h=q===b&&e.isFunction(y);
f&&(h?(h=k,k=function(a,s,b){
return h.call(e(a),b)
}):(k.call(a,y),k=null));
if(k)for(;
g<m;
g++)k(a[g],c,h?y.call(a[g],g,k(a[g],c)):y,q);
d=1
}return d?a:f?k.call(a):m?k(a[0],c):x
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(s){
if(!za)if(za=e.Deferred(),"complete"===w.readyState)setTimeout(e.ready,1);
else if(w.addEventListener)w.addEventListener("DOMContentLoaded",Ba,!1),a.addEventListener("load",e.ready,!1);
else{
w.attachEvent("onreadystatechange",
Ba);
a.attachEvent("onload",e.ready);
var b=!1;
try{
b=null==a.frameElement&&w.documentElement
}catch(c){

}b&&b.doScroll&&function t(){
if(!e.isReady){
try{
b.doScroll("left")
}catch(a){
return setTimeout(t,50)
}e.ready()
}
}()
}return za.promise(s)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(a,b){
Db["[object "+b+"]"]=b.toLowerCase()
});
zb=e(w);
var Eb={

};
e.Callbacks=function(a){
var k;
if("string"==typeof a){
if(!(k=Eb[a])){
k=a;
var c=Eb[k]={

};
k=(e.each(k.split(ba),function(a,
s){
c[s]=!0
}),c)
}
}else k=e.extend({

},a);
a=k;
var y,d,x,q,h,f,g=[],m=!a.once&&[],j=function(b){
y=a.memory&&b;
d=!0;
f=q||0;
q=0;
h=g.length;
for(x=!0;
g&&f<h;
f++)if(!1===g[f].apply(b[0],b[1])&&a.stopOnFalse){
y=!1;
break
}x=!1;
g&&(m?m.length&&j(m.shift()):y?g=[]:u.disable())
},u={
add:function(){
if(g){
var b=g.length;
(function tc(b){
e.each(b,function(b,k){
var c=e.type(k);
"function"===c&&(!a.unique||!u.has(k))?g.push(k):k&&k.length&&"string"!==c&&tc(k)
})
})(arguments);
x?h=g.length:y&&(q=b,j(y))
}return this
},remove:function(){
return g&&
e.each(arguments,function(a,s){
for(var b;
-1<(b=e.inArray(s,g,b));
)g.splice(b,1),x&&(b<=h&&h--,b<=f&&f--)
}),this
},has:function(a){
return-1<e.inArray(a,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=m=y=b,this
},disabled:function(){
return!g
},lock:function(){
return m=b,y||u.disable(),this
},locked:function(){
return!m
},fireWith:function(a,s){
return s=s||[],s=[a,s.slice?s.slice():s],g&&(!d||m)&&(x?m.push(s):j(s)),this
},fire:function(){
return u.fireWith(this,arguments),this
},fired:function(){
return!!d
}
};

return u
};
e.extend({
Deferred:function(a){
var b=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",y={
state:function(){
return c
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var a=arguments;
return e.Deferred(function(s){
e.each(b,function(b,k){
var c=k[0],l=a[b];
d[k[1]](e.isFunction(l)?function(){
var a=l.apply(this,arguments);
a&&e.isFunction(a.promise)?
a.promise().done(s.resolve).fail(s.reject).progress(s.notify):s[c+"With"](this===d?s:this,[a])
}:s[c])
});
a=null
}).promise()
},promise:function(a){
return null!=a?e.extend(a,y):y
}
},d={

};
return y.pipe=y.then,e.each(b,function(a,s){
var e=s[2],h=s[3];
y[s[1]]=e.add;
h&&e.add(function(){
c=h
},b[a^1][2].disable,b[2][2].lock);
d[s[0]]=e.fire;
d[s[0]+"With"]=e.fireWith
}),y.promise(d),a&&a.call(d,d),d
},when:function(a){
var b=0,c=W.call(arguments),y=c.length,d=1!==y||a&&e.isFunction(a.promise)?y:0,x=1===d?a:e.Deferred(),
q=function(a,s,b){
return function(k){
s[a]=this;
b[a]=1<arguments.length?W.call(arguments):k;
b===h?x.notifyWith(s,b):--d||x.resolveWith(s,b)
}
},h,f,g;
if(1<y){
h=Array(y);
f=Array(y);
for(g=Array(y);
b<y;
b++)c[b]&&e.isFunction(c[b].promise)?c[b].promise().done(q(b,g,c)).fail(x.reject).progress(q(b,f,h)):--d
}return d||x.resolveWith(g,c),x.promise()
}
});
var Jc=e,Ya;
var K,Ca,ca,Da,Ea,P,da,Fa,Za,qa,Fb,F=w.createElement("div");
F.setAttribute("className","t");
F.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ca=F.getElementsByTagName("*");
ca=F.getElementsByTagName("a")[0];
ca.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ca||!Ca.length)Ya={

};
else{
Da=w.createElement("select");
Ea=Da.appendChild(w.createElement("option"));
P=F.getElementsByTagName("input")[0];
K={
leadingWhitespace:3===F.firstChild.nodeType,tbody:!F.getElementsByTagName("tbody").length,htmlSerialize:!!F.getElementsByTagName("link").length,style:/top/.test(ca.getAttribute("style")),hrefNormalized:"/a"===ca.getAttribute("href"),opacity:/^0.5/.test(ca.style.opacity),
cssFloat:!!ca.style.cssFloat,checkOn:"on"===P.value,optSelected:Ea.selected,getSetAttribute:"t"!==F.className,enctype:!!w.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==w.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===w.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
P.checked=!0;
K.noCloneChecked=P.cloneNode(!0).checked;

Da.disabled=!0;
K.optDisabled=!Ea.disabled;
try{
delete F.test
}catch(Ld){
K.deleteExpando=!1
}!F.addEventListener&&F.attachEvent&&F.fireEvent&&(F.attachEvent("onclick",Fb=function(){
K.noCloneEvent=!1
}),F.cloneNode(!0).fireEvent("onclick"),F.detachEvent("onclick",Fb));
P=w.createElement("input");
P.value="t";
P.setAttribute("type","radio");
K.radioValue="t"===P.value;
P.setAttribute("checked","checked");
P.setAttribute("name","t");
F.appendChild(P);
da=w.createDocumentFragment();
da.appendChild(F.lastChild);
K.checkClone=
da.cloneNode(!0).cloneNode(!0).lastChild.checked;
K.appendChecked=P.checked;
da.removeChild(P);
da.appendChild(F);
if(F.attachEvent)for(Za in{
submit:!0,change:!0,focusin:!0
})Fa="on"+Za,(qa=Fa in F)||(F.setAttribute(Fa,"return;
"),qa="function"==typeof F[Fa]),K[Za+"Bubbles"]=qa;
Ya=(e(function(){
var s,b,c,e,d=w.getElementsByTagName("body")[0];
d&&(s=w.createElement("div"),s.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(s,d.firstChild),b=w.createElement("div"),
s.appendChild(b),b.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=b.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",qa=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",K.reliableHiddenOffsets=qa&&0===c[0].offsetHeight,b.innerHTML="",b.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",K.boxSizing=
4===b.offsetWidth,K.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,a.getComputedStyle&&(K.pixelPosition="1%"!==(a.getComputedStyle(b,null)||{

}).top,K.boxSizingReliable="4px"===(a.getComputedStyle(b,null)||{
width:"4px"
}).width,e=w.createElement("div"),e.style.cssText=b.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",b.style.width="1px",b.appendChild(e),K.reliableMarginRight=!parseFloat((a.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof b.style.zoom&&(b.innerHTML="",b.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",K.inlineBlockNeedsLayout=3===b.offsetWidth,b.style.display="block",b.style.overflow="visible",b.innerHTML="<div></div>",b.firstChild.style.width="5px",K.shrinkWrapBlocks=3!==b.offsetWidth,s.style.zoom=1),d.removeChild(s))
}),da.removeChild(F),Ca=ca=Da=Ea=P=da=F=null,K)
}Jc.support=Ya;
var pc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,oc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(a){
return a=a.nodeType?e.cache[a[e.expando]]:a[e.expando],!!a&&!d(a)
},data:function(a,k,c,d){
if(e.acceptData(a)){
var t,h,q=e.expando,f="string"==typeof k,g=a.nodeType,m=g?e.cache:a,j=g?a[q]:a[q]&&q;
if(j&&m[j]&&(d||m[j].data)||!(f&&c===b)){
j||(g?a[q]=j=e.deletedIds.pop()||e.guid++:j=q);
m[j]||(m[j]={

},
g||(m[j].toJSON=e.noop));
if("object"==typeof k||"function"==typeof k)d?m[j]=e.extend(m[j],k):m[j].data=e.extend(m[j].data,k);
return t=m[j],d||(t.data||(t.data={

}),t=t.data),c!==b&&(t[e.camelCase(k)]=c),f?(h=t[k],null==h&&(h=t[e.camelCase(k)])):h=t,h
}
}
},removeData:function(a,b,c){
if(e.acceptData(a)){
var y,t,h,q=a.nodeType,f=q?e.cache:a,g=q?a[e.expando]:e.expando;
if(f[g]){
if(b&&(y=c?f[g]:f[g].data)){
e.isArray(b)||(b in y?b=[b]:(b=e.camelCase(b),b in y?b=[b]:b=b.split(" ")));
t=0;
for(h=b.length;
t<h;
t++)delete y[b[t]];

if(!(c?d:e.isEmptyObject)(y))return
}if(!c&&(delete f[g].data,!d(f[g])))return;
q?e.cleanData([a],!0):e.support.deleteExpando||f!=f.window?delete f[g]:f[g]=null
}
}
},_data:function(a,b,c){
return e.data(a,b,c,!0)
},acceptData:function(a){
var b=a.nodeName&&e.noData[a.nodeName.toLowerCase()];
return!b||!0!==b&&a.getAttribute("classid")===b
}
});
e.fn.extend({
data:function(a,k){
var l,d,t,h,q,f=this[0],g=0,m=null;
if(a===b){
if(this.length&&(m=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
t=f.attributes;

for(q=t.length;
g<q;
g++)h=t[g].name,h.indexOf("data-")||(h=e.camelCase(h.substring(5)),c(f,h,m[h]));
e._data(f,"parsedAttrs",!0)
}return m
}return"object"==typeof a?this.each(function(){
e.data(this,a)
}):(l=a.split(".",2),l[1]=l[1]?"."+l[1]:"",d=l[1]+"!",e.access(this,function(k){
if(k===b)return m=this.triggerHandler("getData"+d,[l[0]]),m===b&&f&&(m=e.data(f,a),m=c(f,a,m)),m===b&&l[1]?this.data(l[0]):m;
l[1]=k;
this.each(function(){
var b=e(this);
b.triggerHandler("setData"+d,l);
e.data(this,a,k);
b.triggerHandler("changeData"+
d,l)
})
},null,k,1<arguments.length,null,!1))
},removeData:function(a){
return this.each(function(){
e.removeData(this,a)
})
}
});
e.extend({
queue:function(a,b,c){
var d;
if(a)return b=(b||"fx")+"queue",d=e._data(a,b),c&&(!d||e.isArray(c)?d=e._data(a,b,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(a,b){
b=b||"fx";
var c=e.queue(a,b),d=c.length,t=c.shift(),h=e._queueHooks(a,b),q=function(){
e.dequeue(a,b)
};
"inprogress"===t&&(t=c.shift(),d--);
t&&("fx"===b&&c.unshift("inprogress"),delete h.stop,t.call(a,q,h));

!d&&h&&h.empty.fire()
},_queueHooks:function(a,b){
var c=b+"queueHooks";
return e._data(a,c)||e._data(a,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(a,b+"queue",!0);
e.removeData(a,c,!0)
})
})
}
});
e.fn.extend({
queue:function(a,k){
var c=2;
return"string"!=typeof a&&(k=a,a="fx",c--),arguments.length<c?e.queue(this[0],a):k===b?this:this.each(function(){
var b=e.queue(this,a,k);
e._queueHooks(this,a);
"fx"===a&&"inprogress"!==b[0]&&e.dequeue(this,a)
})
},dequeue:function(a){
return this.each(function(){
e.dequeue(this,
a)
})
},delay:function(a,b){
return a=e.fx?e.fx.speeds[a]||a:a,b=b||"fx",this.queue(b,function(b,k){
var c=setTimeout(b,a);
k.stop=function(){
clearTimeout(c)
}
})
},clearQueue:function(a){
return this.queue(a||"fx",[])
},promise:function(a,k){
var c,d=1,t=e.Deferred(),h=this,q=this.length,f=function(){
--d||t.resolveWith(h,[h])
};
"string"!=typeof a&&(k=a,a=b);
for(a=a||"fx";
q--;
)(c=e._data(h[q],a+"queueHooks"))&&c.empty&&(d++,c.empty.add(f));
return f(),t.promise(k)
}
});
var X,Gb,Hb,Ib=/[\t\r\n]/g,Kc=/\r/g,Lc=/^(?:button|input)$/i,
Mc=/^(?:button|input|object|select|textarea)$/i,Nc=/^a(?:rea|)$/i,Jb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Kb=e.support.getSetAttribute;
e.fn.extend({
attr:function(a,b){
return e.access(this,e.attr,a,b,1<arguments.length)
},removeAttr:function(a){
return this.each(function(){
e.removeAttr(this,a)
})
},prop:function(a,b){
return e.access(this,e.prop,a,b,1<arguments.length)
},removeProp:function(a){
return a=e.propFix[a]||
a,this.each(function(){
try{
this[a]=b,delete this[a]
}catch(k){

}
})
},addClass:function(a){
var b,c,d,t,h,q,f;
if(e.isFunction(a))return this.each(function(b){
e(this).addClass(a.call(this,b,this.className))
});
if(a&&"string"==typeof a){
b=a.split(ba);
c=0;
for(d=this.length;
c<d;
c++)if(t=this[c],1===t.nodeType)if(!t.className&&1===b.length)t.className=a;
else{
h=" "+t.className+" ";
q=0;
for(f=b.length;
q<f;
q++)0>h.indexOf(" "+b[q]+" ")&&(h+=b[q]+" ");
t.className=e.trim(h)
}
}return this
},removeClass:function(a){
var k,
c,d,t,h,q,f;
if(e.isFunction(a))return this.each(function(b){
e(this).removeClass(a.call(this,b,this.className))
});
if(a&&"string"==typeof a||a===b){
k=(a||"").split(ba);
q=0;
for(f=this.length;
q<f;
q++)if(d=this[q],1===d.nodeType&&d.className){
c=(" "+d.className+" ").replace(Ib," ");
t=0;
for(h=k.length;
t<h;
t++)for(;
0<=c.indexOf(" "+k[t]+" ");
)c=c.replace(" "+k[t]+" "," ");
d.className=a?e.trim(c):""
}
}return this
},toggleClass:function(a,b){
var c=typeof a,d="boolean"==typeof b;
return e.isFunction(a)?this.each(function(c){
e(this).toggleClass(a.call(this,
c,this.className,b),b)
}):this.each(function(){
if("string"===c)for(var t,h=0,q=e(this),f=b,g=a.split(ba);
t=g[h++];
)f=d?f:!q.hasClass(t),q[f?"addClass":"removeClass"](t);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===a?"":e._data(this,"__className__")||""
})
},hasClass:function(a){
a=" "+a+" ";
for(var b=0,c=this.length;
b<c;
b++)if(1===this[b].nodeType&&0<=(" "+this[b].className+" ").replace(Ib," ").indexOf(a))return!0;

return!1
},val:function(a){
var k,c,d,t=this[0];
if(arguments.length)return d=e.isFunction(a),this.each(function(c){
var l,t=e(this);
if(1===this.nodeType&&(d?l=a.call(this,c,t.val()):l=a,null==l?l="":"number"==typeof l?l+="":e.isArray(l)&&(l=e.map(l,function(a){
return null==a?"":a+""
})),k=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!k||!("set"in k)||k.set(this,l,"value")===b))this.value=l
});
if(t)return k=e.valHooks[t.type]||e.valHooks[t.nodeName.toLowerCase()],k&&"get"in k&&(c=k.get(t,
"value"))!==b?c:(c=t.value,"string"==typeof c?c.replace(Kc,""):null==c?"":c)
}
});
e.extend({
valHooks:{
option:{
get:function(a){
var b=a.attributes.value;
return!b||b.specified?a.value:a.text
}
},select:{
get:function(a){
var b,c,d=a.selectedIndex,t=[],h=a.options,q="select-one"===a.type;
if(0>d)return null;
a=q?d:0;
for(c=q?d+1:h.length;
a<c;
a++)if(b=h[a],b.selected&&(e.support.optDisabled?!b.disabled:null===b.getAttribute("disabled"))&&(!b.parentNode.disabled||!e.nodeName(b.parentNode,"optgroup"))){
b=e(b).val();

if(q)return b;
t.push(b)
}return q&&!t.length&&h.length?e(h[d]).val():t
},set:function(a,b){
var c=e.makeArray(b);
return e(a).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(a.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(a,k,c,d){
var t,h,q=a.nodeType;
if(a&&!(3===q||8===q||2===q)){
if(d&&e.isFunction(e.fn[k]))return e(a)[k](c);
if("undefined"==typeof a.getAttribute)return e.prop(a,k,c);
(d=1!==q||!e.isXMLDoc(a))&&(k=k.toLowerCase(),h=e.attrHooks[k]||(Jb.test(k)?Gb:
X));
if(c!==b){
if(null===c){
e.removeAttr(a,k);
return
}return h&&"set"in h&&d&&(t=h.set(a,c,k))!==b?t:(a.setAttribute(k,c+""),c)
}return h&&"get"in h&&d&&null!==(t=h.get(a,k))?t:(t=a.getAttribute(k),null===t?b:t)
}
},removeAttr:function(a,b){
var c,d,t,h,q=0;
if(b&&1===a.nodeType)for(d=b.split(ba);
q<d.length;
q++)(t=d[q])&&(c=e.propFix[t]||t,h=Jb.test(t),h||e.attr(a,t,""),a.removeAttribute(Kb?t:c),h&&c in a&&(a[c]=!1))
},attrHooks:{
type:{
set:function(a,b){
if(Lc.test(a.nodeName)&&a.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===b&&e.nodeName(a,"input")){
var c=a.value;
return a.setAttribute("type",b),c&&(a.value=c),b
}
}
},value:{
get:function(a,b){
return X&&e.nodeName(a,"button")?X.get(a,b):b in a?a.value:null
},set:function(a,b,c){
if(X&&e.nodeName(a,"button"))return X.set(a,b,c);
a.value=b
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(a,c,l){
var d,t,h,q=a.nodeType;
if(a&&!(3===q||8===q||2===q))return h=1!==q||!e.isXMLDoc(a),h&&(c=e.propFix[c]||c,t=e.propHooks[c]),l!==b?t&&"set"in t&&(d=t.set(a,l,c))!==b?d:a[c]=l:t&&"get"in t&&null!==(d=t.get(a,c))?d:a[c]
},propHooks:{
tabIndex:{
get:function(a){
var c=a.getAttributeNode("tabindex");
return c&&c.specified?parseInt(c.value,10):Mc.test(a.nodeName)||Nc.test(a.nodeName)&&a.href?0:b
}
}
}
});
Gb={
get:function(a,c){
var l,
d=e.prop(a,c);
return!0===d||"boolean"!=typeof d&&(l=a.getAttributeNode(c))&&!1!==l.nodeValue?c.toLowerCase():b
},set:function(a,b,c){
var d;
return!1===b?e.removeAttr(a,c):(d=e.propFix[c]||c,d in a&&(a[d]=!0),a.setAttribute(c,c.toLowerCase())),c
}
};
Kb||(Hb={
name:!0,id:!0,coords:!0
},X=e.valHooks.button={
get:function(a,c){
var e;
return e=a.getAttributeNode(c),e&&(Hb[c]?""!==e.value:e.specified)?e.value:b
},set:function(a,b,c){
var e=a.getAttributeNode(c);
return e||(e=w.createAttribute(c),a.setAttributeNode(e)),
e.value=b+""
}
},e.each(["width","height"],function(a,b){
e.attrHooks[b]=e.extend(e.attrHooks[b],{
set:function(a,s){
if(""===s)return a.setAttribute(b,"auto"),s
}
})
}),e.attrHooks.contenteditable={
get:X.get,set:function(a,b,c){
""===b&&(b="false");
X.set(a,b,c)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(a,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
get:function(a){
a=a.getAttribute(c,2);
return null===a?b:a
}
})
});
e.support.style||(e.attrHooks.style={
get:function(a){
return a.style.cssText.toLowerCase()||
b
},set:function(a,b){
return a.style.cssText=b+""
}
});
e.support.optSelected||(e.propHooks.selected=e.extend(e.propHooks.selected,{
get:function(a){
a=a.parentNode;
return a&&(a.selectedIndex,a.parentNode&&a.parentNode.selectedIndex),null
}
}));
e.support.enctype||(e.propFix.enctype="encoding");
e.support.checkOn||e.each(["radio","checkbox"],function(){
e.valHooks[this]={
get:function(a){
return null===a.getAttribute("value")?"on":a.value
}
}
});
e.each(["radio","checkbox"],function(){
e.valHooks[this]=e.extend(e.valHooks[this],
{
set:function(a,b){
if(e.isArray(b))return a.checked=0<=e.inArray(e(a).val(),b)
}
})
});
var $a=/^(?:textarea|input|select)$/i,Lb=/^([^\.]*|)(?:\.(.+)|)$/,Oc=/(?:^|\s)hover(\.\S+|)\b/,Pc=/^key/,Qc=/^(?:mouse|contextmenu)|click/,Mb=/^(?:focusinfocus|focusoutblur)$/,Nb=function(a){
return e.event.special.hover?a:a.replace(Oc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(a,c,l,d,t){
var h,q,f,g,m,j,u,r,n;
if(!(3===a.nodeType||8===a.nodeType||!c||!l||!(h=e._data(a)))){
l.handler&&(u=l,l=u.handler,t=u.selector);

l.guid||(l.guid=e.guid++);
(f=h.events)||(h.events=f={

});
(q=h.handle)||(h.handle=q=function(a){
return"undefined"!=typeof e&&(!a||e.event.triggered!==a.type)?e.event.dispatch.apply(q.elem,arguments):b
},q.elem=a);
c=e.trim(Nb(c)).split(" ");
for(h=0;
h<c.length;
h++){
g=Lb.exec(c[h])||[];
m=g[1];
j=(g[2]||"").split(".").sort();
n=e.event.special[m]||{

};
m=(t?n.delegateType:n.bindType)||m;
n=e.event.special[m]||{

};
g=e.extend({
type:m,origType:g[1],data:d,handler:l,guid:l.guid,selector:t,needsContext:t&&e.expr.match.needsContext.test(t),
namespace:j.join(".")
},u);
r=f[m];
if(!r&&(r=f[m]=[],r.delegateCount=0,!n.setup||!1===n.setup.call(a,d,j,q)))a.addEventListener?a.addEventListener(m,q,!1):a.attachEvent&&a.attachEvent("on"+m,q);
n.add&&(n.add.call(a,g),g.handler.guid||(g.handler.guid=l.guid));
t?r.splice(r.delegateCount++,0,g):r.push(g);
e.event.global[m]=!0
}a=null
}
},global:{

},remove:function(a,b,c,d,t){
var h,q,f,g,m,j,u,r,n,p,v=e.hasData(a)&&e._data(a);
if(v&&(u=v.events)){
b=e.trim(Nb(b||"")).split(" ");
for(h=0;
h<b.length;
h++)if(q=Lb.exec(b[h])||
[],f=g=q[1],q=q[2],f){
r=e.event.special[f]||{

};
f=(d?r.delegateType:r.bindType)||f;
n=u[f]||[];
m=n.length;
q=q?RegExp("(^|\\.)"+q.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(j=0;
j<n.length;
j++)p=n[j],(t||g===p.origType)&&(!c||c.guid===p.guid)&&(!q||q.test(p.namespace))&&(!d||d===p.selector||"**"===d&&p.selector)&&(n.splice(j--,1),p.selector&&n.delegateCount--,r.remove&&r.remove.call(a,p));
0===n.length&&m!==n.length&&((!r.teardown||!1===r.teardown.call(a,q,v.handle))&&e.removeEvent(a,
f,v.handle),delete u[f])
}else for(f in u)e.event.remove(a,f+b[h],c,d,!0);
e.isEmptyObject(u)&&(delete v.handle,e.removeData(a,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(s,c,l,d){
if(!l||3!==l.nodeType&&8!==l.nodeType){
var t,h,q,f,g,m,j,u=s.type||s;
f=[];
if(!Mb.test(u+e.event.triggered)&&(0<=u.indexOf("!")&&(u=u.slice(0,-1),t=!0),0<=u.indexOf(".")&&(f=u.split("."),u=f.shift(),f.sort()),l&&!e.event.customEvent[u]||e.event.global[u]))if(s="object"==typeof s?s[e.expando]?
s:new e.Event(u,s):new e.Event(u),s.type=u,s.isTrigger=!0,s.exclusive=t,s.namespace=f.join("."),s.namespace_re=s.namespace?RegExp("(^|\\.)"+f.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,f=0>u.indexOf(":")?"on"+u:"",l){
if(s.result=b,s.target||(s.target=l),c=null!=c?e.makeArray(c):[],c.unshift(s),g=e.event.special[u]||{

},!(g.trigger&&!1===g.trigger.apply(l,c))){
j=[[l,g.bindType||u]];
if(!d&&!g.noBubble&&!e.isWindow(l)){
h=g.delegateType||u;
t=Mb.test(h+u)?l:l.parentNode;
for(q=l;
t;
t=t.parentNode)j.push([t,h]),
q=t;
q===(l.ownerDocument||w)&&j.push([q.defaultView||q.parentWindow||a,h])
}for(h=0;
h<j.length&&!s.isPropagationStopped();
h++)t=j[h][0],s.type=j[h][1],(m=(e._data(t,"events")||{

})[s.type]&&e._data(t,"handle"))&&m.apply(t,c),(m=f&&t[f])&&e.acceptData(t)&&m.apply&&!1===m.apply(t,c)&&s.preventDefault();
return s.type=u,!d&&!s.isDefaultPrevented()&&(!g._default||!1===g._default.apply(l.ownerDocument,c))&&("click"!==u||!e.nodeName(l,"a"))&&e.acceptData(l)&&f&&l[u]&&("focus"!==u&&"blur"!==u||0!==s.target.offsetWidth)&&
!e.isWindow(l)&&(q=l[f],q&&(l[f]=null),e.event.triggered=u,l[u](),e.event.triggered=b,q&&(l[f]=q)),s.result
}
}else for(h in l=e.cache,l)l[h].events&&l[h].events[u]&&e.event.trigger(s,c,l[h].handle.elem,!0)
}
},dispatch:function(s){
s=e.event.fix(s||a.event);
var c,l,d,h,f,q,g=(e._data(this,"events")||{

})[s.type]||[],m=g.delegateCount,j=W.call(arguments),u=!s.exclusive&&!s.namespace,r=e.event.special[s.type]||{

},n=[];
j[0]=s;
s.delegateTarget=this;
if(!(r.preDispatch&&!1===r.preDispatch.call(this,s))){
if(m&&
(!s.button||"click"!==s.type))for(l=s.target;
l!=this;
l=l.parentNode||this)if(!0!==l.disabled||"click"!==s.type){
h={

};
f=[];
for(c=0;
c<m;
c++)d=g[c],q=d.selector,h[q]===b&&(h[q]=d.needsContext?0<=e(q,this).index(l):e.find(q,this,null,[l]).length),h[q]&&f.push(d);
f.length&&n.push({
elem:l,matches:f
})
}g.length>m&&n.push({
elem:this,matches:g.slice(m)
});
for(c=0;
c<n.length&&!s.isPropagationStopped();
c++){
h=n[c];
s.currentTarget=h.elem;
for(l=0;
l<h.matches.length&&!s.isImmediatePropagationStopped();
l++)if(d=h.matches[l],
u||!s.namespace&&!d.namespace||s.namespace_re&&s.namespace_re.test(d.namespace))s.data=d.data,s.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(h.elem,j),d!==b&&(s.result=d,!1===d&&(s.preventDefault(),s.stopPropagation()))
}return r.postDispatch&&r.postDispatch.call(this,s),s.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(a,b){
return null==a.which&&(a.which=null!=b.charCode?b.charCode:b.keyCode),a
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(a,c){
var e,d,h,f=c.button,q=c.fromElement;
return null==a.pageX&&null!=c.clientX&&(e=a.target.ownerDocument||w,d=e.documentElement,h=e.body,a.pageX=c.clientX+(d&&d.scrollLeft||h&&h.scrollLeft||0)-(d&&d.clientLeft||
h&&h.clientLeft||0),a.pageY=c.clientY+(d&&d.scrollTop||h&&h.scrollTop||0)-(d&&d.clientTop||h&&h.clientTop||0)),!a.relatedTarget&&q&&(a.relatedTarget=q===a.target?c.toElement:q),!a.which&&f!==b&&(a.which=f&1?1:f&2?3:f&4?2:0),a
}
},fix:function(a){
if(a[e.expando])return a;
var b,c,d=a,h=e.event.fixHooks[a.type]||{

},f=h.props?this.props.concat(h.props):this.props;
a=e.Event(d);
for(b=f.length;
b;
)c=f[--b],a[c]=d[c];
return a.target||(a.target=d.srcElement||w),3===a.target.nodeType&&(a.target=a.target.parentNode),
a.metaKey=!!a.metaKey,h.filter?h.filter(a,d):a
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(a,b,c){
e.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(a,b){
this.onbeforeunload===b&&(this.onbeforeunload=null)
}
}
},simulate:function(a,b,c,d){
a=e.extend(new e.Event,c,{
type:a,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(a,null,b):e.event.dispatch.call(b,a);
a.isDefaultPrevented()&&c.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=w.removeEventListener?function(a,b,c){
a.removeEventListener&&a.removeEventListener(b,c,!1)
}:function(a,b,c){
b="on"+b;
a.detachEvent&&("undefined"==typeof a[b]&&(a[b]=null),a.detachEvent(b,c))
};
e.Event=function(a,b){
if(this instanceof e.Event)a&&a.type?(this.originalEvent=a,this.type=a.type,this.isDefaultPrevented=a.defaultPrevented||!1===a.returnValue||a.getPreventDefault&&a.getPreventDefault()?g:f):this.type=a,b&&e.extend(this,b),this.timeStamp=a&&a.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(a,b)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=g;
var a=this.originalEvent;
a&&(a.preventDefault?a.preventDefault():a.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=g;
var a=this.originalEvent;
a&&(a.stopPropagation&&a.stopPropagation(),a.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=g;
this.stopPropagation()
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(a,b){
e.event.special[a]={
delegateType:b,bindType:b,handle:function(a){
var c,s=a.relatedTarget,d=a.handleObj;
if(!s||s!==this&&!e.contains(this,s))a.type=d.origType,c=d.handler.apply(this,arguments),a.type=b;
return c
}
}
});
e.support.submitBubbles||(e.event.special.submit={
setup:function(){
if(e.nodeName(this,"form"))return!1;
e.event.add(this,"click._submit keypress._submit",function(a){
a=a.target;
(a=e.nodeName(a,"input")||e.nodeName(a,"button")?
a.form:b)&&!e._data(a,"_submit_attached")&&(e.event.add(a,"submit._submit",function(a){
a._submit_bubble=!0
}),e._data(a,"_submit_attached",!0))
})
},postDispatch:function(a){
a._submit_bubble&&(delete a._submit_bubble,this.parentNode&&!a.isTrigger&&e.event.simulate("submit",this.parentNode,a,!0))
},teardown:function(){
if(e.nodeName(this,"form"))return!1;
e.event.remove(this,"._submit")
}
});
e.support.changeBubbles||(e.event.special.change={
setup:function(){
if($a.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)e.event.add(this,"propertychange._change",function(a){
"checked"===a.originalEvent.propertyName&&(this._just_changed=!0)
}),e.event.add(this,"click._change",function(a){
this._just_changed&&!a.isTrigger&&(this._just_changed=!1);
e.event.simulate("change",this,a,!0)
});
return!1
}e.event.add(this,"beforeactivate._change",function(a){
a=a.target;
$a.test(a.nodeName)&&!e._data(a,"_change_attached")&&(e.event.add(a,"change._change",function(a){
this.parentNode&&!a.isSimulated&&!a.isTrigger&&
e.event.simulate("change",this.parentNode,a,!0)
}),e._data(a,"_change_attached",!0))
})
},handle:function(a){
var b=a.target;
if(this!==b||a.isSimulated||a.isTrigger||"radio"!==b.type&&"checkbox"!==b.type)return a.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!$a.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(a,b){
var c=0,d=function(a){
e.event.simulate(b,a.target,e.event.fix(a),!0)
};
e.event.special[b]=
{
setup:function(){
0===c++&&w.addEventListener(a,d,!0)
},teardown:function(){
0===--c&&w.removeEventListener(a,d,!0)
}
}
});
e.fn.extend({
on:function(a,c,l,d,h){
var g,q;
if("object"==typeof a){
"string"!=typeof c&&(l=l||c,c=b);
for(q in a)this.on(q,c,l,a[q],h);
return this
}null==l&&null==d?(d=c,l=c=b):null==d&&("string"==typeof c?(d=l,l=b):(d=l,l=c,c=b));
if(!1===d)d=f;
else if(!d)return this;
return 1===h&&(g=d,d=function(a){
return e().off(a),g.apply(this,arguments)
},d.guid=g.guid||(g.guid=e.guid++)),this.each(function(){
e.event.add(this,
a,d,l,c)
})
},one:function(a,b,c,e){
return this.on(a,b,c,e,1)
},off:function(a,c,l){
var d,h;
if(a&&a.preventDefault&&a.handleObj)return d=a.handleObj,e(a.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof a){
for(h in a)this.off(h,c,a[h]);
return this
}if(!1===c||"function"==typeof c)l=c,c=b;
return!1===l&&(l=f),this.each(function(){
e.event.remove(this,a,l,c)
})
},bind:function(a,b,c){
return this.on(a,null,b,c)
},unbind:function(a,b){
return this.off(a,
null,b)
},live:function(a,b,c){
return e(this.context).on(a,this.selector,b,c),this
},die:function(a,b){
return e(this.context).off(a,this.selector||"**",b),this
},delegate:function(a,b,c,e){
return this.on(b,a,c,e)
},undelegate:function(a,b,c){
return 1===arguments.length?this.off(a,"**"):this.off(b,a||"**",c)
},trigger:function(a,b){
return this.each(function(){
e.event.trigger(a,b,this)
})
},triggerHandler:function(a,b){
if(this[0])return e.event.trigger(a,b,this[0],!0)
},toggle:function(a){
var b=arguments,c=
a.guid||e.guid++,d=0,h=function(c){
var l=(e._data(this,"lastToggle"+a.guid)||0)%d;
return e._data(this,"lastToggle"+a.guid,l+1),c.preventDefault(),b[l].apply(this,arguments)||!1
};
for(h.guid=c;
d<b.length;
)b[d++].guid=c;
return this.click(h)
},hover:function(a,b){
return this.mouseenter(a).mouseleave(b||a)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(a,b){
e.fn[b]=function(a,c){
return null==c&&(c=a,a=null),0<arguments.length?this.on(b,null,a,c):this.trigger(b)
};
Pc.test(b)&&(e.event.fixHooks[b]=e.event.keyHooks);
Qc.test(b)&&(e.event.fixHooks[b]=e.event.mouseHooks)
});
var Rc=a,z=function(a,b,c,e){
c=c||[];
b=b||T;
var d,h,q,f,g=b.nodeType;
if(!a||"string"!=typeof a)return c;
if(1!==g&&9!==g)return[];
q=Ga(b);
if(!q&&!e&&(d=Sc.exec(a)))if(f=d[1])if(9===g){
h=b.getElementById(f);
if(!h||!h.parentNode)return c;
if(h.id===f)return c.push(h),c
}else{
if(b.ownerDocument&&
(h=b.ownerDocument.getElementById(f))&&Ob(b,h)&&h.id===f)return c.push(h),c
}else{
if(d[2])return ka.apply(c,la.call(b.getElementsByTagName(a),0)),c;
if((f=d[3])&&Pb&&b.getElementsByClassName)return ka.apply(c,la.call(b.getElementsByClassName(f),0)),c
}return ab(a.replace(Ha,"$1"),b,c,e,q)
},ra=function(a){
return function(b){
return"input"===b.nodeName.toLowerCase()&&b.type===a
}
},Qb=function(a){
return function(b){
var c=b.nodeName.toLowerCase();
return("input"===c||"button"===c)&&b.type===a
}
},ea=function(a){
return U(function(b){
return b=
+b,U(function(c,e){
for(var d,h=a([],c.length,b),q=h.length;
q--;
)c[d=h[q]]&&(c[d]=!(e[d]=c[d]))
})
})
},Ia=function(a,b,c){
if(a===b)return c;
for(a=a.nextSibling;
a;
){
if(a===b)return-1;
a=a.nextSibling
}return 1
},Ka=function(a,b){
var c,e,d,h,q,f,g;
if(q=Rb[C][a])return b?0:q.slice(0);
q=a;
f=[];
for(g=G.preFilter;
q;
){
if(!c||(e=Tc.exec(q)))e&&(q=q.slice(e[0].length)),f.push(d=[]);
c=!1;
if(e=Uc.exec(q))d.push(c=new Sb(e.shift())),q=q.slice(c.length),c.type=e[0].replace(Ha," ");
for(h in G.filter)(e=Ja[h].exec(q))&&
(!g[h]||(e=g[h](e,T,!0)))&&(d.push(c=new Sb(e.shift())),q=q.slice(c.length),c.type=h,c.matches=e);
if(!c)break
}return b?q.length:q?z.error(a):Rb(a,f).slice(0)
},cb=function(a,b,c){
var e=b.dir,d=c&&"parentNode"===b.dir,h=Vc++;
return b.first?function(b,c,k){
for(;
b=b[e];
)if(d||1===b.nodeType)return a(b,c,k)
}:function(b,c,k){
if(k)for(;
b=b[e];
){
if((d||1===b.nodeType)&&a(b,c,k))return b
}else for(var l,f=sa+" "+h+" ",g=f+bb;
b=b[e];
)if(d||1===b.nodeType){
if((l=b[C])===g)return b.sizset;
if("string"==typeof l&&
0===l.indexOf(f)){
if(b.sizset)return b
}else{
b[C]=g;
if(a(b,c,k))return b.sizset=!0,b;
b.sizset=!1
}
}
}
},db=function(a){
return 1<a.length?function(b,c,e){
for(var d=a.length;
d--;
)if(!a[d](b,c,e))return!1;
return!0
}:a[0]
},La=function(a,b,c,e,d){
for(var h,q=[],f=0,g=a.length,m=null!=b;
f<g;
f++)if(h=a[f])if(!c||c(h,e,d))q.push(h),m&&b.push(f);
return q
},eb=function(a,b,c,e,d,h){
return e&&!e[C]&&(e=eb(e)),d&&!d[C]&&(d=eb(d,h)),U(function(h,f,g,m){
if(!h||!d){
var j,u,x=[],r=[],n=f.length;
if(!(u=h)){
u=b||"*";
var p=
g.nodeType?[g]:g,v=[];
j=0;
for(var E=p.length;
j<E;
j++)z(u,p[j],v,h);
u=v
}p=a&&(h||!b)?La(u,x,a,g,m):u;
v=c?d||(h?a:n||e)?[]:f:p;
c&&c(p,v,g,m);
if(e){
u=La(v,r);
e(u,[],g,m);
for(g=u.length;
g--;
)if(j=u[g])v[r[g]]=!(p[r[g]]=j)
}if(h)for(g=a&&v.length;
g--;
){
if(j=v[g])h[x[g]]=!(f[x[g]]=j)
}else v=La(v===f?v.splice(n,v.length):v),d?d(null,f,v,m):ka.apply(f,v)
}
})
},fb=function(a){
var b,c,e,d=a.length,h=G.relative[a[0].type];
c=h||G.relative[" "];
for(var f=h?1:0,g=cb(function(a){
return a===b
},c,!0),m=cb(function(a){
return-1<
Tb.call(b,a)
},c,!0),j=[function(a,c,s){
return!h&&(s||c!==Ma)||((b=c).nodeType?g(a,c,s):m(a,c,s))
}];
f<d;
f++)if(c=G.relative[a[f].type])j=[cb(db(j),c)];
else{
c=G.filter[a[f].type].apply(null,a[f].matches);
if(c[C]){
for(e=++f;
e<d&&!G.relative[a[e].type];
e++);
return eb(1<f&&db(j),1<f&&a.slice(0,f-1).join("").replace(Ha,"$1"),c,f<e&&fb(a.slice(f,e)),e<d&&fb(a=a.slice(e)),e<d&&a.join(""))
}j.push(c)
}return db(j)
},ab=function(a,b,c,e,d){
var h,f,g,m,j=Ka(a);
if(!e&&1===j.length){
f=j[0]=j[0].slice(0);
if(2<f.length&&
"ID"===(g=f[0]).type&&9===b.nodeType&&!d&&G.relative[f[1].type]){
b=G.find.ID(g.matches[0].replace(fa,""),b,d)[0];
if(!b)return c;
a=a.slice(f.shift().length)
}for(h=Ja.POS.test(a)?-1:f.length-1;
0<=h;
h--){
g=f[h];
if(G.relative[m=g.type])break;
if(m=G.find[m])if(e=m(g.matches[0].replace(fa,""),gb.test(f[0].type)&&b.parentNode||b,d)){
f.splice(h,1);
a=e.length&&f.join("");
if(!a)return ka.apply(c,la.call(e,0)),c;
break
}
}
}return hb(a,j)(e,b,d,c,gb.test(a)),c
},Ub=function(){

},bb,ib,G,Na,Ga,Ob,hb,jb,ta,Ma,Vb=!0,
C=("sizcache"+Math.random()).replace(".",""),Sb=String,T=Rc.document,S=T.documentElement,sa=0,Vc=0,Wc=[].pop,ka=[].push,la=[].slice,Tb=[].indexOf||function(a){
for(var b=0,c=this.length;
b<c;
b++)if(this[b]===a)return b;
return-1
},U=function(a,b){
return a[C]=null==b||b,a
},kb=function(){
var a={

},b=[];
return U(function(c,e){
return b.push(c)>G.cacheLength&&delete a[b.shift()],a[c]=e
},a)
},Wb=kb(),Rb=kb(),Xb=kb(),Yb="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",lb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+Yb+")|[^:]|\\\\.)*|.*))\\)|)",Ha=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Tc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Uc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,Xc=RegExp(lb),Sc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,gb=/[\x20\t\r\n\f]*[+~]/,Yc=/h\d/i,Zc=/input|select|textarea|button/i,fa=/\\(?!\\)/g,
Ja={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+Yb),PSEUDO:RegExp("^"+lb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},Y=function(a){
var b=T.createElement("div");
try{
return a(b)
}catch(c){
return!1
}finally{

}
},$c=Y(function(a){
return a.appendChild(T.createComment("")),!a.getElementsByTagName("*").length
}),ad=Y(function(a){
return a.innerHTML="<a href='#'></a>",a.firstChild&&"undefined"!==typeof a.firstChild.getAttribute&&"#"===a.firstChild.getAttribute("href")
}),
bd=Y(function(a){
a.innerHTML="<select></select>";
a=typeof a.lastChild.getAttribute("multiple");
return"boolean"!==a&&"string"!==a
}),Pb=Y(function(a){
return a.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!a.getElementsByClassName||!a.getElementsByClassName("e").length?!1:(a.lastChild.className="e",2===a.getElementsByClassName("e").length)
}),cd=Y(function(a){
a.id=C+0;
a.innerHTML="<a name='"+C+"'></a><div name='"+C+"'></div>";
S.insertBefore(a,S.firstChild);
var b=T.getElementsByName&&
T.getElementsByName(C).length===2+T.getElementsByName(C+0).length;
return ib=!T.getElementById(C),S.removeChild(a),b
});
try{
la.call(S.childNodes,0)[0].nodeType
}catch(Md){
la=function(a){
for(var b,c=[];
b=this[a];
a++)c.push(b);
return c
}
}z.matches=function(a,b){
return z(a,null,null,b)
};
z.matchesSelector=function(a,b){
return 0<z(b,null,null,[a]).length
};
Na=z.getText=function(a){
var b,c="",e=0;
if(b=a.nodeType)if(1===b||9===b||11===b){
if("string"==typeof a.textContent)return a.textContent;
for(a=a.firstChild;
a;
a=
a.nextSibling)c+=Na(a)
}else{
if(3===b||4===b)return a.nodeValue
}else for(;
b=a[e];
e++)c+=Na(b);
return c
};
Ga=z.isXML=function(a){
return(a=a&&(a.ownerDocument||a).documentElement)?"HTML"!==a.nodeName:!1
};
Ob=z.contains=S.contains?function(a,b){
var c=9===a.nodeType?a.documentElement:a,e=b&&b.parentNode;
return a===e||!(!e||!(1===e.nodeType&&c.contains&&c.contains(e)))
}:S.compareDocumentPosition?function(a,b){
return b&&!!(a.compareDocumentPosition(b)&16)
}:function(a,b){
for(;
b=b.parentNode;
)if(b===a)return!0;

return!1
};
z.attr=function(a,b){
var c,e=Ga(a);
return e||(b=b.toLowerCase()),(c=G.attrHandle[b])?c(a):e||bd?a.getAttribute(b):(c=a.getAttributeNode(b),c?"boolean"==typeof a[b]?a[b]?b:null:c.specified?c.value:null:null)
};
G=z.selectors={
cacheLength:50,createPseudo:U,match:Ja,attrHandle:ad?{

}:{
href:function(a){
return a.getAttribute("href",2)
},type:function(a){
return a.getAttribute("type")
}
},find:{
ID:ib?function(a,b,c){
if("undefined"!==typeof b.getElementById&&!c)return(a=b.getElementById(a))&&a.parentNode?
[a]:[]
}:function(a,b,c){
if("undefined"!==typeof b.getElementById&&!c)return(b=b.getElementById(a))?b.id===a||"undefined"!==typeof b.getAttributeNode&&b.getAttributeNode("id").value===a?[b]:void 0:[]
},TAG:$c?function(a,b){
if("undefined"!==typeof b.getElementsByTagName)return b.getElementsByTagName(a)
}:function(a,b){
var c=b.getElementsByTagName(a);
if("*"===a){
for(var e,d=[],h=0;
e=c[h];
h++)1===e.nodeType&&d.push(e);
return d
}return c
},NAME:cd&&function(a,b){
if("undefined"!==typeof b.getElementsByName)return b.getElementsByName(name)
},
CLASS:Pb&&function(a,b,c){
if("undefined"!==typeof b.getElementsByClassName&&!c)return b.getElementsByClassName(a)
}
},relative:{
">":{
dir:"parentNode",first:!0
}," ":{
dir:"parentNode"
},"+":{
dir:"previousSibling",first:!0
},"~":{
dir:"previousSibling"
}
},preFilter:{
ATTR:function(a){
return a[1]=a[1].replace(fa,""),a[3]=(a[4]||a[5]||"").replace(fa,""),"~="===a[2]&&(a[3]=" "+a[3]+" "),a.slice(0,4)
},CHILD:function(a){
return a[1]=a[1].toLowerCase(),"nth"===a[1]?(a[2]||z.error(a[0]),a[3]=+(a[3]?a[4]+(a[5]||1):
2*("even"===a[2]||"odd"===a[2])),a[4]=+(a[6]+a[7]||"odd"===a[2])):a[2]&&z.error(a[0]),a
},PSEUDO:function(a){
var b,c;
if(Ja.CHILD.test(a[0]))return null;
if(a[3])a[2]=a[3];
else if(b=a[4])Xc.test(b)&&(c=Ka(b,!0))&&(c=b.indexOf(")",b.length-c)-b.length)&&(b=b.slice(0,c),a[0]=a[0].slice(0,c)),a[2]=b;
return a.slice(0,3)
}
},filter:{
ID:ib?function(a){
return a=a.replace(fa,""),function(b){
return b.getAttribute("id")===a
}
}:function(a){
return a=a.replace(fa,""),function(b){
return(b="undefined"!==typeof b.getAttributeNode&&
b.getAttributeNode("id"))&&b.value===a
}
},TAG:function(a){
return"*"===a?function(){
return!0
}:(a=a.replace(fa,"").toLowerCase(),function(b){
return b.nodeName&&b.nodeName.toLowerCase()===a
})
},CLASS:function(a){
var b=Wb[C][a];
return b||(b=Wb(a,RegExp("(^|[\\x20\\t\\r\\n\\f])"+a+"([\\x20\\t\\r\\n\\f]|$)"))),function(a){
return b.test(a.className||"undefined"!==typeof a.getAttribute&&a.getAttribute("class")||"")
}
},ATTR:function(a,b,c){
return function(e){
e=z.attr(e,a);
return null==e?"!="===b:b?(e+="","="===
b?e===c:"!="===b?e!==c:"^="===b?c&&0===e.indexOf(c):"*="===b?c&&-1<e.indexOf(c):"$="===b?c&&e.substr(e.length-c.length)===c:"~="===b?-1<(" "+e+" ").indexOf(c):"|="===b?e===c||e.substr(0,c.length+1)===c+"-":!1):!0
}
},CHILD:function(a,b,c,e){
return"nth"===a?function(a){
var b,s;
b=a.parentNode;
if(1===c&&0===e)return!0;
if(b){
s=0;
for(b=b.firstChild;
b&&!(1===b.nodeType&&(s++,a===b));
b=b.nextSibling);

}return s-=e,s===c||0===s%c&&0<=s/c
}:function(b){
var c=b;
switch(a){
case "only":case "first":for(;
c=c.previousSibling;
)if(1===
c.nodeType)return!1;
if("first"===a)return!0;
c=b;
case "last":for(;
c=c.nextSibling;
)if(1===c.nodeType)return!1;
return!0
}
}
},PSEUDO:function(a,b){
var c,e=G.pseudos[a]||G.setFilters[a.toLowerCase()]||z.error("unsupported pseudo: "+a);
return e[C]?e(b):1<e.length?(c=[a,a,"",b],G.setFilters.hasOwnProperty(a.toLowerCase())?U(function(a,c){
for(var s,d=e(a,b),l=d.length;
l--;
)s=Tb.call(a,d[l]),a[s]=!(c[s]=d[l])
}):function(a){
return e(a,0,c)
}):e
}
},pseudos:{
not:U(function(a){
var b=[],c=[],e=hb(a.replace(Ha,"$1"));

return e[C]?U(function(a,b,c,s){
s=e(a,null,s,[]);
for(var d=a.length;
d--;
)if(c=s[d])a[d]=!(b[d]=c)
}):function(a,s,d){
return b[0]=a,e(b,null,d,c),!c.pop()
}
}),has:U(function(a){
return function(b){
return 0<z(a,b).length
}
}),contains:U(function(a){
return function(b){
return-1<(b.textContent||b.innerText||Na(b)).indexOf(a)
}
}),enabled:function(a){
return!1===a.disabled
},disabled:function(a){
return!0===a.disabled
},checked:function(a){
var b=a.nodeName.toLowerCase();
return"input"===b&&!!a.checked||"option"===
b&&!!a.selected
},selected:function(a){
return a.parentNode&&a.parentNode.selectedIndex,!0===a.selected
},parent:function(a){
return!G.pseudos.empty(a)
},empty:function(a){
var b;
for(a=a.firstChild;
a;
){
if("@"<a.nodeName||3===(b=a.nodeType)||4===b)return!1;
a=a.nextSibling
}return!0
},header:function(a){
return Yc.test(a.nodeName)
},text:function(a){
var b,c;
return"input"===a.nodeName.toLowerCase()&&"text"===(b=a.type)&&(null==(c=a.getAttribute("type"))||c.toLowerCase()===b)
},radio:ra("radio"),checkbox:ra("checkbox"),
file:ra("file"),password:ra("password"),image:ra("image"),submit:Qb("submit"),reset:Qb("reset"),button:function(a){
var b=a.nodeName.toLowerCase();
return"input"===b&&"button"===a.type||"button"===b
},input:function(a){
return Zc.test(a.nodeName)
},focus:function(a){
var b=a.ownerDocument;
return a===b.activeElement&&(!b.hasFocus||b.hasFocus())&&(!!a.type||!!a.href)
},active:function(a){
return a===a.ownerDocument.activeElement
},first:ea(function(){
return[0]
}),last:ea(function(a,b){
return[b-1]
}),eq:ea(function(a,
b,c){
return[0>c?c+b:c]
}),even:ea(function(a,b){
for(var c=0;
c<b;
c+=2)a.push(c);
return a
}),odd:ea(function(a,b){
for(var c=1;
c<b;
c+=2)a.push(c);
return a
}),lt:ea(function(a,b,c){
for(b=0>c?c+b:c;
0<=--b;
)a.push(b);
return a
}),gt:ea(function(a,b,c){
for(c=0>c?c+b:c;
++c<b;
)a.push(c);
return a
})
}
};
jb=S.compareDocumentPosition?function(a,b){
return a===b?(ta=!0,0):(!a.compareDocumentPosition||!b.compareDocumentPosition?a.compareDocumentPosition:a.compareDocumentPosition(b)&4)?-1:1
}:function(a,b){
if(a===b)return ta=
!0,0;
if(a.sourceIndex&&b.sourceIndex)return a.sourceIndex-b.sourceIndex;
var c,e,d=[],h=[];
c=a.parentNode;
e=b.parentNode;
var f=c;
if(c===e)return Ia(a,b);
if(!c)return-1;
if(!e)return 1;
for(;
f;
)d.unshift(f),f=f.parentNode;
for(f=e;
f;
)h.unshift(f),f=f.parentNode;
c=d.length;
e=h.length;
for(f=0;
f<c&&f<e;
f++)if(d[f]!==h[f])return Ia(d[f],h[f]);
return f===c?Ia(a,h[f],-1):Ia(d[f],b,1)
};
[0,0].sort(jb);
Vb=!ta;
z.uniqueSort=function(a){
var b,c=1;
ta=Vb;
a.sort(jb);
if(ta)for(;
b=a[c];
c++)b===a[c-1]&&a.splice(c--,1);

return a
};
z.error=function(a){
throw Error("Syntax error, unrecognized expression: "+a);

};
hb=z.compile=function(a,b){
var c,e=[],d=[],h=Xb[C][a];
if(!h){
b||(b=Ka(a));
for(c=b.length;
c--;
)h=fb(b[c]),h[C]?e.push(h):d.push(h);
var f=0<e.length,g=0<d.length,m=function(a,b,c,s,k){
var h,l,j=[],u=0,x="0",r=a&&[],n=null!=k,p=Ma,v=a||g&&G.find.TAG("*",k&&b.parentNode||b),E=sa+=null==p?1:Math.E;
for(n&&(Ma=b!==T&&b,bb=m.el);
null!=(k=v[x]);
x++){
if(g&&k){
for(h=0;
l=d[h];
h++)if(l(k,b,c)){
s.push(k);
break
}n&&(sa=E,bb=
++m.el)
}f&&((k=!l&&k)&&u--,a&&r.push(k))
}u+=x;
if(f&&x!==u){
for(h=0;
l=e[h];
h++)l(r,j,b,c);
if(a){
if(0<u)for(;
x--;
)!r[x]&&!j[x]&&(j[x]=Wc.call(s));
j=La(j)
}ka.apply(s,j);
n&&!a&&0<j.length&&1<u+e.length&&z.uniqueSort(s)
}return n&&(sa=E,Ma=p),r
};
c=(m.el=0,f?U(m):m);
h=Xb(a,c)
}return h
};
if(T.querySelectorAll){
var Zb,dd=ab,ed=/'|\\/g,fd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,V=[":focus"],Oa=[":active",":focus"],Pa=S.matchesSelector||S.mozMatchesSelector||S.webkitMatchesSelector||S.oMatchesSelector||
S.msMatchesSelector;
Y(function(a){
a.innerHTML="<select><option selected=''></option></select>";
a.querySelectorAll("[selected]").length||V.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
a.querySelectorAll(":checked").length||V.push(":checked")
});
Y(function(a){
a.innerHTML="<p test=''></p>";
a.querySelectorAll("[test^='']").length&&V.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
a.innerHTML="<input type='hidden'/>";
a.querySelectorAll(":enabled").length||V.push(":enabled",
":disabled")
});
V=RegExp(V.join("|"));
ab=function(a,b,c,e,d){
if(!e&&!d&&(!V||!V.test(a))){
var h,f,g=!0,m=C;
f=b;
h=9===b.nodeType&&a;
if(1===b.nodeType&&"object"!==b.nodeName.toLowerCase()){
h=Ka(a);
(g=b.getAttribute("id"))?m=g.replace(ed,"\\$&"):b.setAttribute("id",m);
m="[id='"+m+"'] ";
for(f=h.length;
f--;
)h[f]=m+h[f].join("");
f=gb.test(a)&&b.parentNode||b;
h=h.join(",")
}if(h)try{
return ka.apply(c,la.call(f.querySelectorAll(h),0)),c
}catch(j){

}finally{
g||b.removeAttribute("id")
}
}return dd(a,b,c,e,d)
};
Pa&&
(Y(function(a){
Zb=Pa.call(a,"div");
try{
Pa.call(a,"[test!='']:sizzle"),Oa.push("!=",lb)
}catch(b){

}
}),Oa=RegExp(Oa.join("|")),z.matchesSelector=function(a,b){
b=b.replace(fd,"='$1']");
if(!Ga(a)&&!Oa.test(b)&&(!V||!V.test(b)))try{
var c=Pa.call(a,b);
if(c||Zb||a.document&&11!==a.document.nodeType)return c
}catch(e){

}return 0<z(b,null,null,[a]).length
})
}G.pseudos.nth=G.pseudos.eq;
G.filters=Ub.prototype=G.pseudos;
G.setFilters=new Ub;
z.attr=e.attr;
e.find=z;
e.expr=z.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
z.uniqueSort;
e.text=z.getText;
e.isXMLDoc=z.isXML;
e.contains=z.contains;
var gd=/Until$/,hd=/^(?:parents|prev(?:Until|All))/,qc=/^.[^:#\[\.,]*$/,$b=e.expr.match.needsContext,id={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(a){
var b,c,d,h,f,g,m=this;
if("string"!=typeof a)return e(a).filter(function(){
b=0;
for(c=m.length;
b<c;
b++)if(e.contains(m[b],this))return!0
});
g=this.pushStack("","find",a);
b=0;
for(c=this.length;
b<c;
b++)if(d=g.length,e.find(a,this[b],g),0<b)for(h=d;
h<g.length;
h++)for(f=
0;
f<d;
f++)if(g[f]===g[h]){
g.splice(h--,1);
break
}return g
},has:function(a){
var b,c=e(a,this),d=c.length;
return this.filter(function(){
for(b=0;
b<d;
b++)if(e.contains(this,c[b]))return!0
})
},not:function(a){
return this.pushStack(r(this,a,!1),"not",a)
},filter:function(a){
return this.pushStack(r(this,a,!0),"filter",a)
},is:function(a){
return!!a&&("string"==typeof a?$b.test(a)?0<=e(a,this.context).index(this[0]):0<e.filter(a,this).length:0<this.filter(a).length)
},closest:function(a,b){
for(var c,d=0,h=this.length,
f=[],g=$b.test(a)||"string"!=typeof a?e(a,b||this.context):0;
d<h;
d++)for(c=this[d];
c&&c.ownerDocument&&c!==b&&11!==c.nodeType;
){
if(g?-1<g.index(c):e.find.matchesSelector(c,a)){
f.push(c);
break
}c=c.parentNode
}return f=1<f.length?e.unique(f):f,this.pushStack(f,"closest",a)
},index:function(a){
return a?"string"==typeof a?e.inArray(this[0],e(a)):e.inArray(a.jquery?a[0]:a,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(a,b){
var c="string"==typeof a?e(a,b):e.makeArray(a&&a.nodeType?
[a]:a),d=e.merge(this.get(),c);
return this.pushStack(n(c[0])||n(d[0])?d:e.unique(d))
},addBack:function(a){
return this.add(null==a?this.prevObject:this.prevObject.filter(a))
}
});
e.fn.andSelf=e.fn.addBack;
e.each({
parent:function(a){
return(a=a.parentNode)&&11!==a.nodeType?a:null
},parents:function(a){
return e.dir(a,"parentNode")
},parentsUntil:function(a,b,c){
return e.dir(a,"parentNode",c)
},next:function(a){
return j(a,"nextSibling")
},prev:function(a){
return j(a,"previousSibling")
},nextAll:function(a){
return e.dir(a,
"nextSibling")
},prevAll:function(a){
return e.dir(a,"previousSibling")
},nextUntil:function(a,b,c){
return e.dir(a,"nextSibling",c)
},prevUntil:function(a,b,c){
return e.dir(a,"previousSibling",c)
},siblings:function(a){
return e.sibling((a.parentNode||{

}).firstChild,a)
},children:function(a){
return e.sibling(a.firstChild)
},contents:function(a){
return e.nodeName(a,"iframe")?a.contentDocument||a.contentWindow.document:e.merge([],a.childNodes)
}
},function(a,b){
e.fn[a]=function(c,d){
var h=e.map(this,b,c);
return gd.test(a)||
(d=c),d&&"string"==typeof d&&(h=e.filter(d,h)),h=1<this.length&&!id[a]?e.unique(h):h,1<this.length&&hd.test(a)&&(h=h.reverse()),this.pushStack(h,a,W.call(arguments).join(","))
}
});
e.extend({
filter:function(a,b,c){
return c&&(a=":not("+a+")"),1===b.length?e.find.matchesSelector(b[0],a)?[b[0]]:[]:e.find.matches(a,b)
},dir:function(a,c,d){
var h=[];
for(a=a[c];
a&&9!==a.nodeType&&(d===b||1!==a.nodeType||!e(a).is(d));
)1===a.nodeType&&h.push(a),a=a[c];
return h
},sibling:function(a,b){
for(var c=[];
a;
a=a.nextSibling)1===
a.nodeType&&a!==b&&c.push(a);
return c
}
});
var sb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",jd=/ jQuery\d+="(?:null|\d+)"/g,mb=/^\s+/,ac=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,bc=/<([\w:]+)/,kd=/<tbody/i,ld=/<|&#?\w+;
/,md=/<(?:script|style|link)/i,nd=/<(?:script|object|embed|option|style)/i,nb=RegExp("<(?:"+sb+")[\\s/>]","i"),tb=/^(?:checkbox|radio)$/,
cc=/checked\s*(?:[^=]|=\s*.checked.)/i,od=/\/(java|ecma)script/i,pd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,R={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},dc=v(w),ob=dc.appendChild(w.createElement("div"));
R.optgroup=
R.option;
R.tbody=R.tfoot=R.colgroup=R.caption=R.thead;
R.th=R.td;
e.support.htmlSerialize||(R._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(a){
return e.access(this,function(a){
return a===b?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||w).createTextNode(a))
},null,a,arguments.length)
},wrapAll:function(a){
if(e.isFunction(a))return this.each(function(b){
e(this).wrapAll(a.call(this,b))
});
if(this[0]){
var b=e(a,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&b.insertBefore(this[0]);

b.map(function(){
for(var a=this;
a.firstChild&&1===a.firstChild.nodeType;
)a=a.firstChild;
return a
}).append(this)
}return this
},wrapInner:function(a){
return e.isFunction(a)?this.each(function(b){
e(this).wrapInner(a.call(this,b))
}):this.each(function(){
var b=e(this),c=b.contents();
c.length?c.wrapAll(a):b.append(a)
})
},wrap:function(a){
var b=e.isFunction(a);
return this.each(function(c){
e(this).wrapAll(b?a.call(this,c):a)
})
},unwrap:function(){
return this.parent().each(function(){
e.nodeName(this,"body")||
e(this).replaceWith(this.childNodes)
}).end()
},append:function(){
return this.domManip(arguments,!0,function(a){
(1===this.nodeType||11===this.nodeType)&&this.appendChild(a)
})
},prepend:function(){
return this.domManip(arguments,!0,function(a){
(1===this.nodeType||11===this.nodeType)&&this.insertBefore(a,this.firstChild)
})
},before:function(){
if(!n(this[0]))return this.domManip(arguments,!1,function(a){
this.parentNode.insertBefore(a,this)
});
if(arguments.length){
var a=e.clean(arguments);
return this.pushStack(e.merge(a,
this),"before",this.selector)
}
},after:function(){
if(!n(this[0]))return this.domManip(arguments,!1,function(a){
this.parentNode.insertBefore(a,this.nextSibling)
});
if(arguments.length){
var a=e.clean(arguments);
return this.pushStack(e.merge(this,a),"after",this.selector)
}
},remove:function(a,b){
for(var c,d=0;
null!=(c=this[d]);
d++)if(!a||e.filter(a,[c]).length)!b&&1===c.nodeType&&(e.cleanData(c.getElementsByTagName("*")),e.cleanData([c])),c.parentNode&&c.parentNode.removeChild(c);
return this
},empty:function(){
for(var a,
b=0;
null!=(a=this[b]);
b++)for(1===a.nodeType&&e.cleanData(a.getElementsByTagName("*"));
a.firstChild;
)a.removeChild(a.firstChild);
return this
},clone:function(a,b){
return a=null==a?!1:a,b=null==b?a:b,this.map(function(){
return e.clone(this,a,b)
})
},html:function(a){
return e.access(this,function(a){
var c=this[0]||{

},d=0,h=this.length;
if(a===b)return 1===c.nodeType?c.innerHTML.replace(jd,""):b;
if("string"==typeof a&&!md.test(a)&&(e.support.htmlSerialize||!nb.test(a))&&(e.support.leadingWhitespace||!mb.test(a))&&
!R[(bc.exec(a)||["",""])[1].toLowerCase()]){
a=a.replace(ac,"<$1></$2>");
try{
for(;
d<h;
d++)c=this[d]||{

},1===c.nodeType&&(e.cleanData(c.getElementsByTagName("*")),c.innerHTML=a);
c=0
}catch(s){

}
}c&&this.empty().append(a)
},null,a,arguments.length)
},replaceWith:function(a){
return n(this[0])?this.length?this.pushStack(e(e.isFunction(a)?a():a),"replaceWith",a):this:e.isFunction(a)?this.each(function(b){
var c=e(this),d=c.html();
c.replaceWith(a.call(this,b,d))
}):("string"!=typeof a&&(a=e(a).detach()),this.each(function(){
var b=
this.nextSibling,c=this.parentNode;
e(this).remove();
b?e(b).before(a):e(c).append(a)
}))
},detach:function(a){
return this.remove(a,!0)
},domManip:function(a,c,d){
a=[].concat.apply([],a);
var h,f,g,q=0,m=a[0],j=[],u=this.length;
if(!e.support.checkClone&&1<u&&"string"==typeof m&&cc.test(m))return this.each(function(){
e(this).domManip(a,c,d)
});
if(e.isFunction(m))return this.each(function(h){
var f=e(this);
a[0]=m.call(this,h,c?f.html():b);
f.domManip(a,c,d)
});
if(this[0]){
h=e.buildFragment(a,this,j);
g=h.fragment;

f=g.firstChild;
1===g.childNodes.length&&(g=f);
if(f){
c=c&&e.nodeName(f,"tr");
for(h=h.cacheable||u-1;
q<u;
q++)d.call(c&&e.nodeName(this[q],"table")?this[q].getElementsByTagName("tbody")[0]||this[q].appendChild(this[q].ownerDocument.createElement("tbody")):this[q],q===h?g:e.clone(g,!0,!0))
}g=f=null;
j.length&&e.each(j,function(a,b){
b.src?e.ajax?e.ajax({
url:b.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((b.text||b.textContent||b.innerHTML||"").replace(pd,
""));
b.parentNode&&b.parentNode.removeChild(b)
})
}return this
}
});
e.buildFragment=function(a,c,d){
var h,f,g,q=a[0];
return c=c||w,c=!c.nodeType&&c[0]||c,c=c.ownerDocument||c,1===a.length&&"string"==typeof q&&512>q.length&&c===w&&"<"===q.charAt(0)&&!nd.test(q)&&(e.support.checkClone||!cc.test(q))&&(e.support.html5Clone||!nb.test(q))&&(f=!0,h=e.fragments[q],g=h!==b),h||(h=c.createDocumentFragment(),e.clean(a,c,h,d),f&&(e.fragments[q]=g&&h)),{
fragment:h,cacheable:f
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(a,b){
e.fn[a]=function(c){
var d,h=0,f=[];
c=e(c);
var g=c.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===g)return c[b](this[0]),this;
for(;
h<g;
h++)d=(0<h?this.clone(!0):this).get(),e(c[h])[b](d),f=f.concat(d);
return this.pushStack(f,a,c.selector)
}
});
e.extend({
clone:function(a,b,c){
var d,f,g,q;
e.support.html5Clone||e.isXMLDoc(a)||!nb.test("<"+a.nodeName+
">")?q=a.cloneNode(!0):(ob.innerHTML=a.outerHTML,ob.removeChild(q=ob.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===a.nodeType||11===a.nodeType)&&!e.isXMLDoc(a)){
h(a,q);
d=m(a);
f=m(q);
for(g=0;
d[g];
++g)f[g]&&h(d[g],f[g])
}if(b&&(p(a,q),c)){
d=m(a);
f=m(q);
for(g=0;
d[g];
++g)p(d[g],f[g])
}return q
},clean:function(a,b,c,d){
var h,f,g,m,j,r,n,p=b===w&&dc,E=[];
if(!b||"undefined"==typeof b.createDocumentFragment)b=w;
for(h=0;
null!=(g=a[h]);
h++)if("number"==typeof g&&(g+=""),g){
if("string"==
typeof g)if(ld.test(g)){
p=p||v(b);
r=b.createElement("div");
p.appendChild(r);
g=g.replace(ac,"<$1></$2>");
f=(bc.exec(g)||["",""])[1].toLowerCase();
m=R[f]||R._default;
j=m[0];
for(r.innerHTML=m[1]+g+m[2];
j--;
)r=r.lastChild;
if(!e.support.tbody){
j=kd.test(g);
m="table"===f&&!j?r.firstChild&&r.firstChild.childNodes:"<table>"===m[1]&&!j?r.childNodes:[];
for(f=m.length-1;
0<=f;
--f)e.nodeName(m[f],"tbody")&&!m[f].childNodes.length&&m[f].parentNode.removeChild(m[f])
}!e.support.leadingWhitespace&&mb.test(g)&&r.insertBefore(b.createTextNode(mb.exec(g)[0]),
r.firstChild);
g=r.childNodes;
r.parentNode.removeChild(r)
}else g=b.createTextNode(g);
g.nodeType?E.push(g):e.merge(E,g)
}r&&(g=r=p=null);
if(!e.support.appendChecked)for(h=0;
null!=(g=E[h]);
h++)e.nodeName(g,"input")?u(g):"undefined"!=typeof g.getElementsByTagName&&e.grep(g.getElementsByTagName("input"),u);
if(c){
a=function(a){
if(!a.type||od.test(a.type))return d?d.push(a.parentNode?a.parentNode.removeChild(a):a):c.appendChild(a)
};
for(h=0;
null!=(g=E[h]);
h++)if(!e.nodeName(g,"script")||!a(g))c.appendChild(g),
"undefined"!=typeof g.getElementsByTagName&&(n=e.grep(e.merge([],g.getElementsByTagName("script")),a),E.splice.apply(E,[h+1,0].concat(n)),h+=n.length)
}return E
},cleanData:function(a,b){
for(var c,d,h,f,g=0,m=e.expando,j=e.cache,u=e.support.deleteExpando,r=e.event.special;
null!=(h=a[g]);
g++)if(b||e.acceptData(h))if(c=(d=h[m])&&j[d]){
if(c.events)for(f in c.events)r[f]?e.event.remove(h,f):e.removeEvent(h,f,c.handle);
j[d]&&(delete j[d],u?delete h[m]:h.removeAttribute?h.removeAttribute(m):h[m]=null,e.deletedIds.push(d))
}
}
});

var Qa,Z;
e.uaMatch=function(a){
a=a.toLowerCase();
a=/(chrome)[ \/]([\w.]+)/.exec(a)||/(webkit)[ \/]([\w.]+)/.exec(a)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(a)||/(msie) ([\w.]+)/.exec(a)||0>a.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(a)||[];
return{
browser:a[1]||"",version:a[2]||"0"
}
};
Qa=e.uaMatch(vc.userAgent);
Z={

};
Qa.browser&&(Z[Qa.browser]=!0,Z.version=Qa.version);
Z.chrome?Z.webkit=!0:Z.webkit&&(Z.safari=!0);
e.browser=Z;
e.sub=function(){
function a(b,c){
return new a.fn.init(b,
c)
}e.extend(!0,a,this);
a.superclass=this;
a.fn=a.prototype=this();
a.fn.constructor=a;
a.sub=this.sub;
a.fn.init=function(c,d){
return d&&d instanceof e&&!(d instanceof a)&&(d=a(d)),e.fn.init.call(this,c,d,b)
};
a.fn.init.prototype=a.fn;
var b=a(w);
return a
};
var M,ha,ia,pb=/alpha\([^)]*\)/i,qd=/opacity=([^)]*)/,rd=/^(top|right|bottom|left)$/,sd=/^(none|table(?!-c[ea]).+)/,ec=/^margin/,rc=RegExp("^("+Aa+")(.*)$","i"),ua=RegExp("^("+Aa+")(?!px)[a-z%]+$","i"),td=RegExp("^([-+])=("+Aa+")","i"),Ua={

},ud={
position:"absolute",
visibility:"hidden",display:"block"
},fc={
letterSpacing:0,fontWeight:400
},aa=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],vd=e.fn.toggle;
e.fn.extend({
css:function(a,c){
return e.access(this,function(a,c,d){
return d!==b?e.style(a,c,d):e.css(a,c)
},a,c,1<arguments.length)
},show:function(){
return A(this,!0)
},hide:function(){
return A(this)
},toggle:function(a,b){
var c="boolean"==typeof a;
return e.isFunction(a)&&e.isFunction(b)?vd.apply(this,arguments):this.each(function(){
(c?a:I(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(a,b){
if(b){
var c=M(a,"opacity");
return""===c?"1":c
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(a,c,d,h){
if(a&&!(3===a.nodeType||8===a.nodeType||!a.style)){
var f,g,m,j=e.camelCase(c),u=a.style;
c=e.cssProps[j]||(e.cssProps[j]=E(u,j));
m=e.cssHooks[c]||e.cssHooks[j];
if(d===b)return m&&"get"in m&&(f=m.get(a,
!1,h))!==b?f:u[c];
g=typeof d;
"string"===g&&(f=td.exec(d))&&(d=(f[1]+1)*f[2]+parseFloat(e.css(a,c)),g="number");
if(!(null==d||"number"===g&&isNaN(d)))if("number"===g&&!e.cssNumber[j]&&(d+="px"),!m||!("set"in m)||(d=m.set(a,d,h))!==b)try{
u[c]=d
}catch(r){

}
}
},css:function(a,c,d,h){
var f,g,m,j=e.camelCase(c);
return c=e.cssProps[j]||(e.cssProps[j]=E(a.style,j)),m=e.cssHooks[c]||e.cssHooks[j],m&&"get"in m&&(f=m.get(a,!0,h)),f===b&&(f=M(a,c)),"normal"===f&&c in fc&&(f=fc[c]),d||h!==b?(g=parseFloat(f),d||
e.isNumeric(g)?g||0:f):f
},swap:function(a,b,c){
var e,d={

};
for(e in b)d[e]=a.style[e],a.style[e]=b[e];
c=c.call(a);
for(e in b)a.style[e]=d[e];
return c
}
});
a.getComputedStyle?M=function(b,c){
var d,h,f,g,m=a.getComputedStyle(b,null),j=b.style;
return m&&(d=m[c],""===d&&!e.contains(b.ownerDocument,b)&&(d=e.style(b,c)),ua.test(d)&&ec.test(c)&&(h=j.width,f=j.minWidth,g=j.maxWidth,j.minWidth=j.maxWidth=j.width=d,d=m.width,j.width=h,j.minWidth=f,j.maxWidth=g)),d
}:w.documentElement.currentStyle&&(M=function(a,
b){
var c,e,d=a.currentStyle&&a.currentStyle[b],h=a.style;
return null==d&&h&&h[b]&&(d=h[b]),ua.test(d)&&!rd.test(b)&&(c=h.left,e=a.runtimeStyle&&a.runtimeStyle.left,e&&(a.runtimeStyle.left=a.currentStyle.left),h.left="fontSize"===b?"1em":d,d=h.pixelLeft+"px",h.left=c,e&&(a.runtimeStyle.left=e)),""===d?"auto":d
});
e.each(["height","width"],function(a,b){
e.cssHooks[b]={
get:function(a,c,d){
if(c)return 0===a.offsetWidth&&sd.test(M(a,"display"))?e.swap(a,ud,function(){
return B(a,b,d)
}):B(a,b,d)
},set:function(a,
c,d){
return H(a,c,d?Ta(a,b,d,e.support.boxSizing&&"border-box"===e.css(a,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(a,b){
return qd.test((b&&a.currentStyle?a.currentStyle.filter:a.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":b?"1":""
},set:function(a,b){
var c=a.style,d=a.currentStyle,h=e.isNumeric(b)?"alpha(opacity="+100*b+")":"",f=d&&d.filter||c.filter||"";
c.zoom=1;
if(1<=b&&(""===e.trim(f.replace(pb,""))&&c.removeAttribute)&&(c.removeAttribute("filter"),d&&!d.filter))return;

c.filter=pb.test(f)?f.replace(pb,h):f+" "+h
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(a,b){
return e.swap(a,{
display:"inline-block"
},function(){
if(b)return M(a,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(a,b){
e.cssHooks[b]={
get:function(a,c){
if(c){
var d=M(a,b);
return ua.test(d)?e(a).position()[b]+"px":d
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(a){
return 0===a.offsetWidth&&0===a.offsetHeight||
!e.support.reliableHiddenOffsets&&"none"===(a.style&&a.style.display||M(a,"display"))
},e.expr.filters.visible=function(a){
return!e.expr.filters.hidden(a)
});
e.each({
margin:"",padding:"",border:"Width"
},function(a,b){
e.cssHooks[a+b]={
expand:function(c){
var e="string"==typeof c?c.split(" "):[c],d={

};
for(c=0;
4>c;
c++)d[a+aa[c]+b]=e[c]||e[c-2]||e[0];
return d
}
};
ec.test(a)||(e.cssHooks[a+b].set=H)
});
var wd=/%20/g,sc=/\[\]$/,gc=/\r?\n/g,xd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
yd=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||yd.test(this.nodeName)||xd.test(this.type))
}).map(function(a,b){
var c=e(this).val();
return null==c?null:e.isArray(c)?e.map(c,function(a){
return{
name:b.name,value:a.replace(gc,"\r\n")
}
}):{
name:b.name,value:c.replace(gc,"\r\n")
}
}).get()
}
});

e.param=function(a,c){
var d,h=[],f=function(a,b){
b=e.isFunction(b)?b():null==b?"":b;
h[h.length]=encodeURIComponent(a)+"="+encodeURIComponent(b)
};
c===b&&(c=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(a)||a.jquery&&!e.isPlainObject(a))e.each(a,function(){
f(this.name,this.value)
});
else for(d in a)J(d,a[d],c,f);
return h.join("&").replace(wd,"+")
};
var ma,ga,zd=/#.*$/,Ad=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Bd=/^(?:GET|HEAD)$/,Cd=/^\/\//,hc=/\?/,Dd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Ed=/([?&])_=[^&]*/,ic=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,jc=e.fn.load,Va={

},kc={

},lc=["*/"]+["*"];
try{
ga=uc.href
}catch(Nd){
ga=w.createElement("a"),ga.href="",ga=ga.href
}ma=ic.exec(ga.toLowerCase())||[];
e.fn.load=function(a,c,d){
if("string"!=typeof a&&jc)return jc.apply(this,arguments);
if(!this.length)return this;
var h,f,g,m=this,j=a.indexOf(" ");
return 0<=j&&(h=a.slice(j,a.length),a=a.slice(0,j)),e.isFunction(c)?(d=c,c=b):c&&"object"==typeof c&&(f="POST"),e.ajax({
url:a,type:f,dataType:"html",
data:c,complete:function(a,b){
d&&m.each(d,g||[a.responseText,b,a])
}
}).done(function(a){
g=arguments;
m.html(h?e("<div>").append(a.replace(Dd,"")).find(h):a)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(a,b){
e.fn[b]=function(a){
return this.on(b,a)
}
});
e.each(["get","post"],function(a,c){
e[c]=function(a,d,h,f){
return e.isFunction(d)&&(f=f||h,h=d,d=b),e.ajax({
type:c,url:a,data:d,success:h,dataType:f
})
}
});
e.extend({
getScript:function(a,c){
return e.get(a,
b,c,"script")
},getJSON:function(a,b,c){
return e.get(a,b,c,"json")
},ajaxSetup:function(a,b){
return b?oa(a,e.ajaxSettings):(b=a,a=e.ajaxSettings),oa(a,b),a
},ajaxSettings:{
url:ga,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(ma[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":lc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":a.String,"text html":!0,"text json":e.parseJSON,"text xml":e.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:va(Va),ajaxTransport:va(kc),ajax:function(a,c){
function d(a,c,g,k){
var s,l,u,n,x,A=c;
if(2!==B){
B=2;
j&&clearTimeout(j);
m=b;
f=k||"";
D.readyState=0<a?4:0;
if(g){
n=p;
k=D;
var Q,N,z,F,G=n.contents,J=n.dataTypes,L=n.responseFields;
for(N in L)N in g&&(k[L[N]]=g[N]);
for(;
"*"===J[0];
)J.shift(),
Q===b&&(Q=n.mimeType||k.getResponseHeader("content-type"));
if(Q)for(N in G)if(G[N]&&G[N].test(Q)){
J.unshift(N);
break
}if(J[0]in g)z=J[0];
else{
for(N in g){
if(!J[0]||n.converters[N+" "+J[0]]){
z=N;
break
}F||(F=N)
}z=z||F
}g=z?(z!==J[0]&&J.unshift(z),g[z]):void 0;
n=g
}if(200<=a&&300>a||304===a)if(p.ifModified&&(x=D.getResponseHeader("Last-Modified"),x&&(e.lastModified[h]=x),x=D.getResponseHeader("Etag"),x&&(e.etag[h]=x)),304===a)A="notmodified",s=!0;
else{
var C;
a:{
s=p;
l=n;
var K,A=s.dataTypes.slice();
g=A[0];

Q={

};
N=0;
s.dataFilter&&(l=s.dataFilter(l,s.dataType));
if(A[1])for(C in s.converters)Q[C.toLowerCase()]=s.converters[C];
for(;
u=A[++N];
)if("*"!==u){
if("*"!==g&&g!==u){
C=Q[g+" "+u]||Q["* "+u];
if(!C)for(K in Q)if(x=K.split(" "),x[1]===u&&(C=Q[g+" "+x[0]]||Q["* "+x[0]])){
!0===C?C=Q[K]:!0!==Q[K]&&(u=x[0],A.splice(N--,0,u));
break
}if(!0!==C)if(C&&s["throws"])l=C(l);
else try{
l=C(l)
}catch(M){
C={
state:"parsererror",error:C?M:"No conversion from "+g+" to "+u
};
break a
}
}g=u
}C={
state:"success",data:l
}
}s=C;
A=s.state;

l=s.data;
u=s.error;
s=!u
}else if(u=A,!A||a)A="error",0>a&&(a=0);
D.status=a;
D.statusText=(c||A)+"";
s?I.resolveWith(v,[l,A,D]):I.rejectWith(v,[D,A,u]);
D.statusCode(H);
H=b;
r&&E.trigger("ajax"+(s?"Success":"Error"),[D,p,s?l:u]);
w.fireWith(v,[D,A]);
r&&(E.trigger("ajaxComplete",[D,p]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof a&&(c=a,a=b);
c=c||{

};
var h,f,g,m,j,u,r,n,p=e.ajaxSetup({

},c),v=p.context||p,E=v!==p&&(v.nodeType||v instanceof e)?e(v):e.event,I=e.Deferred(),w=e.Callbacks("once memory"),
H=p.statusCode||{

},A={

},z={

},B=0,F="canceled",D={
readyState:0,setRequestHeader:function(a,b){
if(!B){
var c=a.toLowerCase();
a=z[c]=z[c]||a;
A[a]=b
}return this
},getAllResponseHeaders:function(){
return 2===B?f:null
},getResponseHeader:function(a){
var c;
if(2===B){
if(!g)for(g={

};
c=Ad.exec(f);
)g[c[1].toLowerCase()]=c[2];
c=g[a.toLowerCase()]
}return c===b?null:c
},overrideMimeType:function(a){
return B||(p.mimeType=a),this
},abort:function(a){
return a=a||F,m&&m.abort(a),d(0,a),this
}
};
I.promise(D);
D.success=D.done;

D.error=D.fail;
D.complete=w.add;
D.statusCode=function(a){
if(a){
var b;
if(2>B)for(b in a)H[b]=[H[b],a[b]];
else b=a[D.status],D.always(b)
}return this
};
p.url=((a||p.url)+"").replace(zd,"").replace(Cd,ma[1]+"//");
p.dataTypes=e.trim(p.dataType||"*").toLowerCase().split(ba);
null==p.crossDomain&&(u=ic.exec(p.url.toLowerCase())||!1,p.crossDomain=u&&u.join(":")+(u[3]?"":"http:"===u[1]?80:443)!==ma.join(":")+(ma[3]?"":"http:"===ma[1]?80:443));
p.data&&p.processData&&"string"!=typeof p.data&&(p.data=e.param(p.data,
p.traditional));
ja(Va,p,c,D);
if(2===B)return D;
r=p.global;
p.type=p.type.toUpperCase();
p.hasContent=!Bd.test(p.type);
r&&0===e.active++&&e.event.trigger("ajaxStart");
if(!p.hasContent&&(p.data&&(p.url+=(hc.test(p.url)?"&":"?")+p.data,delete p.data),h=p.url,!1===p.cache)){
u=e.now();
var G=p.url.replace(Ed,"$1_="+u);
p.url=G+(G===p.url?(hc.test(p.url)?"&":"?")+"_="+u:"")
}(p.data&&p.hasContent&&!1!==p.contentType||c.contentType)&&D.setRequestHeader("Content-Type",p.contentType);
p.ifModified&&(h=h||p.url,
e.lastModified[h]&&D.setRequestHeader("If-Modified-Since",e.lastModified[h]),e.etag[h]&&D.setRequestHeader("If-None-Match",e.etag[h]));
D.setRequestHeader("Accept",p.dataTypes[0]&&p.accepts[p.dataTypes[0]]?p.accepts[p.dataTypes[0]]+("*"!==p.dataTypes[0]?", "+lc+";
 q=0.01":""):p.accepts["*"]);
for(n in p.headers)D.setRequestHeader(n,p.headers[n]);
if(!p.beforeSend||!1!==p.beforeSend.call(v,D,p)&&2!==B){
F="abort";
for(n in{
success:1,error:1,complete:1
})D[n](p[n]);
if(m=ja(kc,p,c,D)){
D.readyState=1;
r&&E.trigger("ajaxSend",
[D,p]);
p.async&&0<p.timeout&&(j=setTimeout(function(){
D.abort("timeout")
},p.timeout));
try{
B=1,m.send(A,d)
}catch(J){
if(2>B)d(-1,J);
else throw J;

}
}else d(-1,"No Transport");
return D
}return D.abort()
},active:0,lastModified:{

},etag:{

}
});
var mc=[],Fd=/\?/,Ra=/(=)\?(?=&|$)|\?\?/,Gd=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var a=mc.pop()||e.expando+"_"+Gd++;
return this[a]=!0,a
}
});
e.ajaxPrefilter("json jsonp",function(c,d,h){
var f,g,m,j=c.data,u=c.url,p=!1!==c.jsonp,r=p&&Ra.test(u),
n=p&&!r&&"string"==typeof j&&!(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ra.test(j);
if("jsonp"===c.dataTypes[0]||r||n)return f=c.jsonpCallback=e.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,g=a[f],r?c.url=u.replace(Ra,"$1"+f):n?c.data=j.replace(Ra,"$1"+f):p&&(c.url+=(Fd.test(u)?"&":"?")+c.jsonp+"="+f),c.converters["script json"]=function(){
return m||e.error(f+" was not called"),m[0]
},c.dataTypes[0]="json",a[f]=function(){
m=arguments
},h.always(function(){
a[f]=
g;
c[f]&&(c.jsonpCallback=d.jsonpCallback,mc.push(f));
m&&e.isFunction(g)&&g(m[0]);
m=g=b
}),"script"
});
e.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(a){
return e.globalEval(a),a
}
}
});
e.ajaxPrefilter("script",function(a){
a.cache===b&&(a.cache=!1);
a.crossDomain&&(a.type="GET",a.global=!1)
});
e.ajaxTransport("script",function(a){
if(a.crossDomain){
var c,e=
w.head||w.getElementsByTagName("head")[0]||w.documentElement;
return{
send:function(d,h){
c=w.createElement("script");
c.async="async";
a.scriptCharset&&(c.charset=a.scriptCharset);
c.src=a.url;
c.onload=c.onreadystatechange=function(a,d){
if(d||!c.readyState||/loaded|complete/.test(c.readyState))c.onload=c.onreadystatechange=null,e&&c.parentNode&&e.removeChild(c),c=b,d||h(200,"success")
};
e.insertBefore(c,e.firstChild)
},abort:function(){
c&&c.onload(0,1)
}
}
}
});
var na,qb=a.ActiveXObject?function(){
for(var a in na)na[a](0,
1)
}:!1,Hd=0;
e.ajaxSettings.xhr=a.ActiveXObject?function(){
var b;
if(!(b=!this.isLocal&&vb()))a:{
try{
b=new a.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(c){

}b=void 0
}return b
}:vb;
var rb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!rb,cors:!!rb&&"withCredentials"in rb
});
e.support.ajax&&e.ajaxTransport(function(c){
if(!c.crossDomain||e.support.cors){
var d;
return{
send:function(h,f){
var g,m,j=c.xhr();
c.username?j.open(c.type,c.url,c.async,c.username,c.password):j.open(c.type,c.url,c.async);
if(c.xhrFields)for(m in c.xhrFields)j[m]=
c.xhrFields[m];
c.mimeType&&j.overrideMimeType&&j.overrideMimeType(c.mimeType);
!c.crossDomain&&!h["X-Requested-With"]&&(h["X-Requested-With"]="XMLHttpRequest");
try{
for(m in h)j.setRequestHeader(m,h[m])
}catch(u){

}j.send(c.hasContent&&c.data||null);
d=function(a,h){
var m,l,u,p,r;
try{
if(d&&(h||4===j.readyState))if(d=b,g&&(j.onreadystatechange=e.noop,qb&&delete na[g]),h)4!==j.readyState&&j.abort();
else{
m=j.status;
u=j.getAllResponseHeaders();
p={

};
(r=j.responseXML)&&r.documentElement&&(p.xml=r);
try{
p.text=
j.responseText
}catch(n){

}try{
l=j.statusText
}catch(v){
l=""
}!m&&c.isLocal&&!c.crossDomain?m=p.text?200:404:1223===m&&(m=204)
}
}catch(E){
h||f(-1,E)
}p&&f(m,l,p,u)
};
c.async?4===j.readyState?setTimeout(d,0):(g=++Hd,qb&&(na||(na={

},e(a).unload(qb)),na[g]=d),j.onreadystatechange=d):d()
},abort:function(){
d&&d(0,1)
}
}
}
});
var wa,Sa,Id=/^(?:toggle|show|hide)$/,Jd=RegExp("^(?:([-+])=|)("+Aa+")([a-z%]*)$","i"),Kd=/queueHooks$/,xa=[function(a,b,c){
var d,h,f,g,m,j,u=this,p=a.style,r={

},n=[],v=a.nodeType&&I(a);
c.queue||
(m=e._queueHooks(a,"fx"),null==m.unqueued&&(m.unqueued=0,j=m.empty.fire,m.empty.fire=function(){
m.unqueued||j()
}),m.unqueued++,u.always(function(){
u.always(function(){
m.unqueued--;
e.queue(a,"fx").length||m.empty.fire()
})
}));
1===a.nodeType&&("height"in b||"width"in b)&&(c.overflow=[p.overflow,p.overflowX,p.overflowY],"inline"===e.css(a,"display")&&"none"===e.css(a,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===L(a.nodeName)?p.display="inline-block":p.zoom=1));
c.overflow&&(p.overflow="hidden",
e.support.shrinkWrapBlocks||u.done(function(){
p.overflow=c.overflow[0];
p.overflowX=c.overflow[1];
p.overflowY=c.overflow[2]
}));
for(d in b)h=b[d],Id.exec(h)&&(delete b[d],h!==(v?"hide":"show")&&n.push(d));
if(h=n.length){
f=e._data(a,"fxshow")||e._data(a,"fxshow",{

});
v?e(a).show():u.done(function(){
e(a).hide()
});
u.done(function(){
var b;
e.removeData(a,"fxshow",!0);
for(b in r)e.style(a,b,r[b])
});
for(d=0;
d<h;
d++)b=n[d],g=u.createTween(b,v?f[b]:0),r[b]=f[b]||e.style(a,b),b in f||(f[b]=g.start,v&&(g.end=g.start,
g.start="width"===b||"height"===b?1:0))
}
}],pa={
"*":[function(a,b){
var c,d,h=this.createTween(a,b),f=Jd.exec(b),g=h.cur(),m=+g||0,j=1,u=20;
if(f){
c=+f[2];
d=f[3]||(e.cssNumber[a]?"":"px");
if("px"!==d&&m){
m=e.css(h.elem,a,!0)||c||1;
do j=j||".5",m/=j,e.style(h.elem,a,m+d);
while(j!==(j=h.cur()/g)&&1!==j&&--u)
}h.unit=d;
h.start=m;
h.end=f[1]?m+(f[1]+1)*c:c
}return h
}]
};
e.Animation=e.extend(xb,{
tweener:function(a,b){
e.isFunction(a)?(b=a,a=["*"]):a=a.split(" ");
for(var c,d=0,h=a.length;
d<h;
d++)c=a[d],pa[c]=pa[c]||
[],pa[c].unshift(b)
},prefilter:function(a,b){
b?xa.unshift(a):xa.push(a)
}
});
e.Tween=O;
O.prototype={
constructor:O,init:function(a,b,c,d,h,f){
this.elem=a;
this.prop=c;
this.easing=h||"swing";
this.options=b;
this.start=this.now=this.cur();
this.end=d;
this.unit=f||(e.cssNumber[c]?"":"px")
},cur:function(){
var a=O.propHooks[this.prop];
return a&&a.get?a.get(this):O.propHooks._default.get(this)
},run:function(a){
var b,c=O.propHooks[this.prop];
return this.options.duration?this.pos=b=e.easing[this.easing](a,this.options.duration*
a,0,1,this.options.duration):this.pos=b=a,this.now=(this.end-this.start)*b+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),c&&c.set?c.set(this):O.propHooks._default.set(this),this
}
};
O.prototype.init.prototype=O.prototype;
O.propHooks={
_default:{
get:function(a){
var b;
return null==a.elem[a.prop]||a.elem.style&&null!=a.elem.style[a.prop]?(b=e.css(a.elem,a.prop,!1,""),!b||"auto"===b?0:b):a.elem[a.prop]
},set:function(a){
e.fx.step[a.prop]?e.fx.step[a.prop](a):a.elem.style&&
(null!=a.elem.style[e.cssProps[a.prop]]||e.cssHooks[a.prop])?e.style(a.elem,a.prop,a.now+a.unit):a.elem[a.prop]=a.now
}
}
};
O.propHooks.scrollTop=O.propHooks.scrollLeft={
set:function(a){
a.elem.nodeType&&a.elem.parentNode&&(a.elem[a.prop]=a.now)
}
};
e.each(["toggle","show","hide"],function(a,b){
var c=e.fn[b];
e.fn[b]=function(d,h,f){
return null==d||"boolean"==typeof d||!a&&e.isFunction(d)&&e.isFunction(h)?c.apply(this,arguments):this.animate(ya(b,!0),d,h,f)
}
});
e.fn.extend({
fadeTo:function(a,b,c,e){
return this.filter(I).css("opacity",
0).show().end().animate({
opacity:b
},a,c,e)
},animate:function(a,b,c,d){
var h=e.isEmptyObject(a),f=e.speed(b,c,d);
b=function(){
var b=xb(this,e.extend({

},a),f);
h&&b.stop(!0)
};
return h||!1===f.queue?this.each(b):this.queue(f.queue,b)
},stop:function(a,c,d){
var h=function(a){
var b=a.stop;
delete a.stop;
b(d)
};
return"string"!=typeof a&&(d=c,c=a,a=b),c&&!1!==a&&this.queue(a||"fx",[]),this.each(function(){
var b=!0,c=null!=a&&a+"queueHooks",f=e.timers,g=e._data(this);
if(c)g[c]&&g[c].stop&&h(g[c]);
else for(c in g)g[c]&&
g[c].stop&&Kd.test(c)&&h(g[c]);
for(c=f.length;
c--;
)f[c].elem===this&&(null==a||f[c].queue===a)&&(f[c].anim.stop(d),b=!1,f.splice(c,1));
(b||!d)&&e.dequeue(this,a)
})
}
});
e.each({
slideDown:ya("show"),slideUp:ya("hide"),slideToggle:ya("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(a,b){
e.fn[a]=function(a,c,e){
return this.animate(b,a,c,e)
}
});
e.speed=function(a,b,c){
var d=a&&"object"==typeof a?e.extend({

},a):{
complete:c||!c&&b||e.isFunction(a)&&a,duration:a,
easing:c&&b||b&&!e.isFunction(b)&&b
};
d.duration=e.fx.off?0:"number"==typeof d.duration?d.duration:d.duration in e.fx.speeds?e.fx.speeds[d.duration]:e.fx.speeds._default;
if(null==d.queue||!0===d.queue)d.queue="fx";
return d.old=d.complete,d.complete=function(){
e.isFunction(d.old)&&d.old.call(this);
d.queue&&e.dequeue(this,d.queue)
},d
};
e.easing={
linear:function(a){
return a
},swing:function(a){
return 0.5-Math.cos(a*Math.PI)/2
}
};
e.timers=[];
e.fx=O.prototype.init;
e.fx.tick=function(){
for(var a,b=e.timers,
c=0;
c<b.length;
c++)a=b[c],!a()&&b[c]===a&&b.splice(c--,1);
b.length||e.fx.stop()
};
e.fx.timer=function(a){
a()&&e.timers.push(a)&&!Sa&&(Sa=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Sa);
Sa=null
};
e.fx.speeds={
slow:600,fast:200,_default:400
};
e.fx.step={

};
e.expr&&e.expr.filters&&(e.expr.filters.animated=function(a){
return e.grep(e.timers,function(b){
return a===b.elem
}).length
});
var nc=/^(?:body|html)$/i;
e.fn.offset=function(a){
if(arguments.length)return a===
b?this:this.each(function(b){
e.offset.setOffset(this,a,b)
});
var c,d,h,f,g,m,j,u={
top:0,left:0
},p=this[0],r=p&&p.ownerDocument;
if(r)return(d=r.body)===p?e.offset.bodyOffset(p):(c=r.documentElement,e.contains(c,p)?("undefined"!=typeof p.getBoundingClientRect&&(u=p.getBoundingClientRect()),h=yb(r),f=c.clientTop||d.clientTop||0,g=c.clientLeft||d.clientLeft||0,m=h.pageYOffset||c.scrollTop,j=h.pageXOffset||c.scrollLeft,{
top:u.top+m-f,left:u.left+j-g
}):u)
};
e.offset={
bodyOffset:function(a){
var b=a.offsetTop,
c=a.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(b+=parseFloat(e.css(a,"marginTop"))||0,c+=parseFloat(e.css(a,"marginLeft"))||0),{
top:b,left:c
}
},setOffset:function(a,b,c){
var d=e.css(a,"position");
"static"===d&&(a.style.position="relative");
var h=e(a),f=h.offset(),g=e.css(a,"top"),m=e.css(a,"left"),j={

},u={

},p,r;
("absolute"===d||"fixed"===d)&&-1<e.inArray("auto",[g,m])?(u=h.position(),p=u.top,r=u.left):(p=parseFloat(g)||0,r=parseFloat(m)||0);
e.isFunction(b)&&(b=b.call(a,c,f));
null!=
b.top&&(j.top=b.top-f.top+p);
null!=b.left&&(j.left=b.left-f.left+r);
"using"in b?b.using.call(a,j):h.css(j)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var a=this[0],b=this.offsetParent(),c=this.offset(),d=nc.test(b[0].nodeName)?{
top:0,left:0
}:b.offset();
return c.top-=parseFloat(e.css(a,"marginTop"))||0,c.left-=parseFloat(e.css(a,"marginLeft"))||0,d.top+=parseFloat(e.css(b[0],"borderTopWidth"))||0,d.left+=parseFloat(e.css(b[0],"borderLeftWidth"))||0,{
top:c.top-d.top,left:c.left-d.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var a=
this.offsetParent||w.body;
a&&!nc.test(a.nodeName)&&"static"===e.css(a,"position");
)a=a.offsetParent;
return a||w.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(a,c){
var d=/Y/.test(c);
e.fn[a]=function(h){
return e.access(this,function(a,h,f){
var g=yb(a);
if(f===b)return g?c in g?g[c]:g.document.documentElement[h]:a[h];
g?g.scrollTo(d?e(g).scrollLeft():f,d?f:e(g).scrollTop()):a[h]=f
},a,h,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(a,c){
e.each({
padding:"inner"+
a,content:c,"":"outer"+a
},function(d,h){
e.fn[h]=function(h,f){
var g=arguments.length&&(d||"boolean"!=typeof h),m=d||(!0===h||!0===f?"margin":"border");
return e.access(this,function(c,d,h){
var f;
return e.isWindow(c)?c.document.documentElement["client"+a]:9===c.nodeType?(f=c.documentElement,Math.max(c.body["scroll"+a],f["scroll"+a],c.body["offset"+a],f["offset"+a],f["client"+a])):h===b?e.css(c,d,h,m):e.style(c,d,h,m)
},c,g?h:b,g,null)
}
})
});
a.jQuery=a.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);
var _STRINGS={
Ad:{
Mobile:{
Preroll:{
ReadyIn:"The game is ready in ",Loading:"Your game is loading...",Close:"Close"
},Header:{
ReadyIn:"The game is ready in ",Loading:"Your game is loading...",Close:"Close"
},End:{
ReadyIn:"Advertisement ends in ",Loading:"Please wait ...",Close:"Close"
}
}
},Splash:{
Loading:"Loading",LogoLine1:"",LogoLine2:"",LogoLine3:"none",Tap:"TAP TO START"
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",
Highscore:"High Score",Begin:"BEGIN",Next:"NEXT",Shuffle:"SHUFFLE",Home:"HOME","New Reading":"NEW READING",Back:"BACK",Shuffle_State:"Tap on SHUFFLE button to start",Shuffled_State:"Tap on NEXT button to proceed",Select_State:"SELECT 3 CARDS FOR READING",Next_State:"Tap on NEXT button to read",Read_Card:"TAP ON EACH CARD TO LEARN ITS MEANING",Past:"PAST",Present:"PRESENT",Future:"FUTURE","More Games":"MORE GAMES"
},Results:{
Title:"High score"
}
},_SMALL_CARDS_SPRITES={
frames:{
"cups_10.png":{
frame:{
x:450,
y:0,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_1_ace.png":{
frame:{
x:225,y:292,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_2.png":{
frame:{
x:495,y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_3.png":{
frame:{
x:495,y:0,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_4.png":{
frame:{
x:450,y:438,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_5.png":{
frame:{
x:450,
y:365,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_6.png":{
frame:{
x:450,y:292,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_7.png":{
frame:{
x:450,y:219,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_8.png":{
frame:{
x:450,y:146,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_9.png":{
frame:{
x:450,y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_king.png":{
frame:{
x:405,
y:438,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_knight.png":{
frame:{
x:405,y:365,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_page.png":{
frame:{
x:405,y:292,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"cups_queen.png":{
frame:{
x:405,y:219,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"export_card_back.png":{
frame:{
x:405,y:146,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,
h:72
}
},"pentacles_10.png":{
frame:{
x:315,y:438,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_1_ace.png":{
frame:{
x:405,y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_2.png":{
frame:{
x:405,y:0,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_3.png":{
frame:{
x:360,y:438,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_4.png":{
frame:{
x:360,y:365,w:44,h:72
},spriteSourceSize:{
x:0,
y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_5.png":{
frame:{
x:360,y:292,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_6.png":{
frame:{
x:360,y:219,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_7.png":{
frame:{
x:360,y:146,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_8.png":{
frame:{
x:360,y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_9.png":{
frame:{
x:360,
y:0,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_king.png":{
frame:{
x:315,y:365,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_knight.png":{
frame:{
x:315,y:292,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_page.png":{
frame:{
x:315,y:219,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"pentacles_queen.png":{
frame:{
x:315,y:146,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,
h:72
},sourceSize:{
w:44,h:72
}
},"shadow card.png":{
frame:{
x:495,y:146,w:41,h:65
},spriteSourceSize:{
x:0,y:0,w:41,h:65
},sourceSize:{
w:41,h:65
}
},"swords_10.png":{
frame:{
x:225,y:365,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_1_ace.png":{
frame:{
x:315,y:0,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_2.png":{
frame:{
x:270,y:438,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_3.png":{
frame:{
x:270,y:365,w:44,
h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_4.png":{
frame:{
x:270,y:292,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_5.png":{
frame:{
x:270,y:219,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_6.png":{
frame:{
x:270,y:146,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_7.png":{
frame:{
x:270,y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_8.png":{
frame:{
x:270,
y:0,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_9.png":{
frame:{
x:225,y:438,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_king.png":{
frame:{
x:315,y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_knight.png":{
frame:{
x:225,y:219,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"swords_page.png":{
frame:{
x:225,y:146,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,
h:72
}
},"swords_queen.png":{
frame:{
x:225,y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_10_the hermit.png":{
frame:{
x:135,y:365,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_11_wheel of fortune.png":{
frame:{
x:135,y:292,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_12_justice.png":{
frame:{
x:135,y:219,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_13_the hanged man.png":{
frame:{
x:135,
y:146,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_14_death.png":{
frame:{
x:135,y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_15_temperance.png":{
frame:{
x:135,y:0,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_16_devil.png":{
frame:{
x:90,y:438,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_17_tower.png":{
frame:{
x:90,y:365,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,
h:72
},sourceSize:{
w:44,h:72
}
},"trumps_18_the star.png":{
frame:{
x:90,y:292,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_19_the moon.png":{
frame:{
x:90,y:219,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_1_the fool.png":{
frame:{
x:225,y:0,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_20_the sun.png":{
frame:{
x:90,y:146,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_21_judgement.png":{
frame:{
x:90,
y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_22_the world.png":{
frame:{
x:90,y:0,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_2_the magician.png":{
frame:{
x:180,y:438,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_3_the high priestess.png":{
frame:{
x:180,y:365,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_4_the empress.png":{
frame:{
x:180,y:292,w:44,h:72
},spriteSourceSize:{
x:0,
y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_5_the emperor.png":{
frame:{
x:180,y:219,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_6_the hierophant.png":{
frame:{
x:180,y:146,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_7_the lovers.png":{
frame:{
x:180,y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"trumps_8_the chariot.png":{
frame:{
x:180,y:0,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,
h:72
}
},"trumps_9_strength.png":{
frame:{
x:135,y:438,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_10.png":{
frame:{
x:0,y:292,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_1_ace.png":{
frame:{
x:45,y:438,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_2.png":{
frame:{
x:45,y:365,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_3.png":{
frame:{
x:45,y:292,w:44,h:72
},spriteSourceSize:{
x:0,
y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_4.png":{
frame:{
x:45,y:219,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_5.png":{
frame:{
x:45,y:146,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_6.png":{
frame:{
x:45,y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_7.png":{
frame:{
x:45,y:0,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_8.png":{
frame:{
x:0,y:438,w:44,h:72
},spriteSourceSize:{
x:0,
y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_9.png":{
frame:{
x:0,y:365,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_king.png":{
frame:{
x:0,y:219,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_knight.png":{
frame:{
x:0,y:146,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_page.png":{
frame:{
x:0,y:73,w:44,h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
},"wands_queen.png":{
frame:{
x:0,y:0,w:44,
h:72
},spriteSourceSize:{
x:0,y:0,w:44,h:72
},sourceSize:{
w:44,h:72
}
}
},meta:{
image:"media/game/graphics/sprites/small_cards.png",size:{
w:540,h:511
},scale:"1"
}
},_CARDS_SPRITES={
frames:{
"cups_10.png":{
frame:{
x:1290,y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"cups_1_ace.png":{
frame:{
x:645,y:848,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"cups_2.png":{
frame:{
x:1419,y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,
h:211
}
},"cups_3.png":{
frame:{
x:1419,y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"cups_4.png":{
frame:{
x:1290,y:1272,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"cups_5.png":{
frame:{
x:1290,y:1060,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"cups_6.png":{
frame:{
x:1290,y:848,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"cups_7.png":{
frame:{
x:1290,y:636,w:128,h:211
},
spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"cups_8.png":{
frame:{
x:1290,y:424,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"cups_9.png":{
frame:{
x:1290,y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"cups_king.png":{
frame:{
x:1161,y:1272,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"cups_knight.png":{
frame:{
x:1161,y:1060,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,
h:211
}
},"cups_page.png":{
frame:{
x:1161,y:848,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"cups_queen.png":{
frame:{
x:1161,y:636,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"export_card_back.png":{
frame:{
x:1161,y:424,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_10.png":{
frame:{
x:903,y:1272,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_1_ace.png":{
frame:{
x:1161,
y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_2.png":{
frame:{
x:1161,y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_3.png":{
frame:{
x:1032,y:1272,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_4.png":{
frame:{
x:1032,y:1060,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_5.png":{
frame:{
x:1032,y:848,w:128,h:211
},spriteSourceSize:{
x:0,
y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_6.png":{
frame:{
x:1032,y:636,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_7.png":{
frame:{
x:1032,y:424,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_8.png":{
frame:{
x:1032,y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_9.png":{
frame:{
x:1032,y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,
h:211
}
},"pentacles_king.png":{
frame:{
x:903,y:1060,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_knight.png":{
frame:{
x:903,y:848,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_page.png":{
frame:{
x:903,y:636,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"pentacles_queen.png":{
frame:{
x:903,y:424,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"shadow card.png":{
frame:{
x:1419,
y:424,w:120,h:192
},spriteSourceSize:{
x:0,y:0,w:120,h:192
},sourceSize:{
w:120,h:192
}
},"swords_10.png":{
frame:{
x:645,y:1060,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_1_ace.png":{
frame:{
x:903,y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_2.png":{
frame:{
x:774,y:1272,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_3.png":{
frame:{
x:774,y:1060,w:128,h:211
},spriteSourceSize:{
x:0,y:0,
w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_4.png":{
frame:{
x:774,y:848,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_5.png":{
frame:{
x:774,y:636,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_6.png":{
frame:{
x:774,y:424,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_7.png":{
frame:{
x:774,y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_8.png":{
frame:{
x:774,
y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_9.png":{
frame:{
x:645,y:1272,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_king.png":{
frame:{
x:903,y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_knight.png":{
frame:{
x:645,y:636,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_page.png":{
frame:{
x:645,y:424,w:128,h:211
},spriteSourceSize:{
x:0,
y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"swords_queen.png":{
frame:{
x:645,y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_10_the hermit.png":{
frame:{
x:387,y:1060,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_11_wheel of fortune.png":{
frame:{
x:387,y:848,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_12_justice.png":{
frame:{
x:387,y:636,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,
h:211
},sourceSize:{
w:128,h:211
}
},"trumps_13_the hanged man.png":{
frame:{
x:387,y:424,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_14_death.png":{
frame:{
x:387,y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_15_temperance.png":{
frame:{
x:387,y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_16_devil.png":{
frame:{
x:258,y:1272,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,
h:211
}
},"trumps_17_tower.png":{
frame:{
x:258,y:1060,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_18_the star.png":{
frame:{
x:258,y:848,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_19_the moon.png":{
frame:{
x:258,y:636,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_1_the fool.png":{
frame:{
x:645,y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_20_the sun.png":{
frame:{
x:258,
y:424,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_21_judgement.png":{
frame:{
x:258,y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_22_the world.png":{
frame:{
x:258,y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_2_the magician.png":{
frame:{
x:516,y:1272,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_3_the high priestess.png":{
frame:{
x:516,
y:1060,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_4_the empress.png":{
frame:{
x:516,y:848,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_5_the emperor.png":{
frame:{
x:516,y:636,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_6_the hierophant.png":{
frame:{
x:516,y:424,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_7_the lovers.png":{
frame:{
x:516,
y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_8_the chariot.png":{
frame:{
x:516,y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"trumps_9_strength.png":{
frame:{
x:387,y:1272,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_10.png":{
frame:{
x:0,y:848,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_1_ace.png":{
frame:{
x:129,y:1272,w:128,h:211
},spriteSourceSize:{
x:0,
y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_2.png":{
frame:{
x:129,y:1060,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_3.png":{
frame:{
x:129,y:848,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_4.png":{
frame:{
x:129,y:636,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_5.png":{
frame:{
x:129,y:424,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_6.png":{
frame:{
x:129,
y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_7.png":{
frame:{
x:129,y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_8.png":{
frame:{
x:0,y:1272,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_9.png":{
frame:{
x:0,y:1060,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_king.png":{
frame:{
x:0,y:636,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},
sourceSize:{
w:128,h:211
}
},"wands_knight.png":{
frame:{
x:0,y:424,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_page.png":{
frame:{
x:0,y:212,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
},"wands_queen.png":{
frame:{
x:0,y:0,w:128,h:211
},spriteSourceSize:{
x:0,y:0,w:128,h:211
},sourceSize:{
w:128,h:211
}
}
},meta:{
image:"media/game/graphics/sprites/cards.png",size:{
w:1548,h:1484
},scale:"1"
}
},_CARDS_ARRAY="cups_10.png;
cups_1_ace.png;
cups_2.png;
cups_3.png;
cups_4.png;
cups_5.png;
cups_6.png;
cups_7.png;
cups_8.png;
cups_9.png;
cups_king.png;
cups_knight.png;
cups_page.png;
cups_queen.png;
pentacles_10.png;
pentacles_1_ace.png;
pentacles_2.png;
pentacles_3.png;
pentacles_4.png;
pentacles_5.png;
pentacles_6.png;
pentacles_7.png;
pentacles_8.png;
pentacles_9.png;
pentacles_king.png;
pentacles_knight.png;
pentacles_page.png;
pentacles_queen.png;
swords_10.png;
swords_1_ace.png;
swords_2.png;
swords_3.png;
swords_4.png;
swords_5.png;
swords_6.png;
swords_7.png;
swords_8.png;
swords_9.png;
swords_king.png;
swords_knight.png;
swords_page.png;
swords_queen.png;
trumps_10_the hermit.png;
trumps_11_wheel of fortune.png;
trumps_12_justice.png;
trumps_13_the hanged man.png;
trumps_14_death.png;
trumps_15_temperance.png;
trumps_16_devil.png;
trumps_17_tower.png;
trumps_18_the star.png;
trumps_19_the moon.png;
trumps_1_the fool.png;
trumps_20_the sun.png;
trumps_21_judgement.png;
trumps_22_the world.png;
trumps_2_the magician.png;
trumps_3_the high priestess.png;
trumps_4_the empress.png;
trumps_5_the emperor.png;
trumps_6_the hierophant.png;
trumps_7_the lovers.png;
trumps_8_the chariot.png;
trumps_9_strength.png;
wands_10.png;
wands_1_ace.png;
wands_2.png;
wands_3.png;
wands_4.png;
wands_5.png;
wands_6.png;
wands_7.png;
wands_8.png;
wands_9.png;
wands_king.png;
wands_knight.png;
wands_page.png;
wands_queen.png".split(";
"),
_CARDS_NAME={
"cups_10.png":"TEN OF CUPS","cups_1_ace.png":"ACE OF CUPS","cups_2.png":"TWO OF CUPS","cups_3.png":"THREE OF CUPS","cups_4.png":"FOUR OF CUPS","cups_5.png":"FIVE OF CUPS","cups_6.png":"SIX OF CUPS","cups_7.png":"SEVEN OF CUPS","cups_8.png":"EIGHT OF CUPS","cups_9.png":"NINE OF CUPS","cups_king.png":"KING OF CUPS","cups_knight.png":"KNIGHT OF CUPS","cups_page.png":"PAGE OF CUPS","cups_queen.png":"QUEEN OF CUPS","pentacles_10.png":"TEN OF PENTACLES","pentacles_1_ace.png":"ACE OF PENTACLES",
"pentacles_2.png":"TWO OF PENTACLES","pentacles_3.png":"THREE OF PENTACLES","pentacles_4.png":"FOUR OF PENTACLES","pentacles_5.png":"FIVE OF PENTACLES","pentacles_6.png":"SIX OF PENTACLES","pentacles_7.png":"SEVEN OF PENTACLES","pentacles_8.png":"EIGHT OF PENTACLES","pentacles_9.png":"NINE OF PENTACLES","pentacles_king.png":"KING OF PENTACLES","pentacles_knight.png":"KNIGHT OF PENTACLES","pentacles_page.png":"PAGE OF PENTACLES","pentacles_queen.png":"QUEEN OF PENTACLES","swords_10.png":"TEN OF SWORDS",
"swords_1_ace.png":"ACE OF SWORDS","swords_2.png":"TWO OF SWORDS","swords_3.png":"THREE OF SWORDS","swords_4.png":"FOUR OF SWORDS","swords_5.png":"FIVE OF SWORDS","swords_6.png":"SIX OF SWORDS","swords_7.png":"SEVEN OF SWORDS","swords_8.png":"EIGHT OF SWORDS","swords_9.png":"NINE OF SWORDS","swords_king.png":"KING OF SWORDS","swords_knight.png":"KNIGHT OF SWORDS","swords_page.png":"PAGE OF SWORDS","swords_queen.png":"QUEEN OF SWORDS","trumps_10_the hermit.png":"THE HERMIT","trumps_11_wheel of fortune.png":"WHEEL OF FORTUNE",
"trumps_12_justice.png":"JUSTICE","trumps_13_the hanged man.png":"THE HANGED MAN","trumps_14_death.png":"DEATH","trumps_15_temperance.png":"TEMPERANCE","trumps_16_devil.png":"THE DEVIL","trumps_17_tower.png":"THE TOWER","trumps_18_the star.png":"THE STAR","trumps_19_the moon.png":"THE MOON","trumps_1_the fool.png":"THE FOOL","trumps_20_the sun.png":"THE SUN","trumps_21_judgement.png":"THE JUDGEMENT","trumps_22_the world.png":"THE WORLD","trumps_2_the magician.png":"THE MAGICIAN","trumps_3_the high priestess.png":"THE HIGH PRIESTESS",
"trumps_4_the empress.png":"THE EMPRESS","trumps_5_the emperor.png":"THE EMPEROR","trumps_6_the hierophant.png":"THE HIEROPHANT","trumps_7_the lovers.png":"THE LOVERS","trumps_8_the chariot.png":"THE CHARIOT","trumps_9_strength.png":"THE STRENGTH","wands_10.png":"TEN OF WANDS","wands_1_ace.png":"ACE OF WANDS","wands_2.png":"TWO OF WANDS","wands_3.png":"THREE OF WANDS","wands_4.png":"FOUR OF WANDS","wands_5.png":"FIVE OF WANDS","wands_6.png":"SIX OF WANDS","wands_7.png":"SEVEN OF WANDS","wands_8.png":"EIGHT OF WANDS",
"wands_9.png":"NINE OF WANDS","wands_king.png":"KING OF WANDS","wands_knight.png":"KNIGHT OF WANDS","wands_page.png":"PAGE OF WANDS","wands_queen.png":"QUEEN OF WANDS"
},_CARDS_DESCRIPTION={
"cups_10.png":{
Past:"The Ten of Cups suggests the success of family and emotional fulfillment. The rainbow is the promise of stability and protection, and in the Bible, the rainbow was used as God\u2019s promise that he would never again send a flood of destruction to the earth. You recently came to the realization of how strong your family is, and what they have done to help create who you are and give you strength. Your current family, if you have one, has been growing closer, perhaps after a very trying time. This card can also signify the start of a new family, like a young tree sending its first roots into the ground.",
Present:"The Ten of Cups suggests the success of family and emotional fulfillment. The rainbow is the promise of stability and protection, and in the Bible, the rainbow was used as God\u2019s promise that he would never again send a flood of destruction to the earth. You may be in the process of realizing how strong your family is, and what they have done to help create who you are and give you strength. Your current family, if you have one, is growing closer, perhaps after a very trying time. This card can also signify the start of a new family, like a young tree sending its first roots into the ground.",
Future:"The Ten of Cups suggests the success of family and emotional fulfillment. The rainbow is the promise of stability and protection, and in the Bible, the rainbow was used as God\u2019s promise that he would never again send a flood of destruction to the earth. You may soon go through a process that helps you to realize how strong your family is, and what they have done to help create who you are and give you strength. Your current family, if you have one, will be growing closer, perhaps after a very trying time. This card can also signify the start of a new family, like a young tree sending its first roots into the ground."
},
"cups_1_ace.png":{
Past:"The Ace of Cups in your recent past indicates that recently, you have experienced a wellspring of emotions, especially love. Perhaps you have found a new love interest or have discovered renewed feelings if you are already in a relationship. The dove, representative of spiritual love, symbolizes the depth to which this emotional renewal has touched you. It has given you a new emotional perspective. The water flowing from the cup suggests that your emotional being (represented by the water below) has been recharged from this outpouring.",
Present:"The Ace of Cups in your present situation suggests that you are experiencing a wellspring of emotions, especially love. Perhaps you are in the process of finding a new love interest, or discovering renewed feelings in a relationship you already have. The dove, representative of spiritual love, symbolizes the depth to which this emotional renewal is touching you. It has given you a new emotional perspective. The water flowing from the cup suggests that your emotional being (represented by the water below) is becoming recharged from this outpouring.",
Future:"The Ace of Cups in your future indicates that you will soon be experiencing a wellspring of emotions, especially love. You will soon find a new love interest, or discover renewed feelings in a relationship you already have. The dove, representative of spiritual love, symbolizes the depth to which this emotional renewal will touch you. It will give you a new emotional perspective. The water flowing from the cup suggests that your emotional being (represented by the water below) will be recharged from this outpouring."
},
"cups_2.png":{
Past:"Love and deep friendship are suggested by the Two of Cups. You may have entered into a fulfilling love relationship in your recent past. This union was based on passion and strength, symbolized by the lion, and a healthy attitude, suggested by the Caduceus, or wand of medicine. The man and woman facing each other, staring into one another\u2019s eyes, suggest the deeper sense of understanding that exists between them. You felt an understanding with this person that you have felt with few others. You may have even been thinking of, or planning, marriage.",
Present:"Love and deep friendship are suggested by the Two of Cups. You may be in the process of entering into a fulfilling love relationship. This union is based on passion and strength, symbolized by the lion, and a healthy attitude, suggested by the Caduceus, or wand of medicine. The man and woman facing each other, staring into one another\u2019s eyes, suggest the deeper sense of understanding that exists between them. You are probably feeling understanding with this person that you have felt with few others. Perhaps marriage is on the way.",
Future:"Love and deep friendship are suggested by the Two of Cups. You may soon be entering into a fulfilling love relationship. This union will be based on passion and strength, symbolized by the lion, and a healthy attitude, suggested by the Caduceus, or wand of medicine. The man and woman facing each other, staring into one another\u2019s eyes, suggest the deeper sense of understanding that exists between them. You will probably feel an understanding with this person that you have felt with few others. You may even be thinking of or discussing marriage."
},
"cups_3.png":{
Past:"The Three of Cups indicates the celebration of friendship, and the joy of being together. Recently, you have enjoyed time with close friends and remembering the good times you shared. Great achievements have been toasted among you, suggested by the bountiful harvest at the feet of the women celebrating. This has been a time of appreciation of the deeper sense of understanding that you share with your closest friends. It is said that we find few true friends in our lifetime. Treasure yours always.",
Present:"The Three of Cups indicates the celebration of friendship, and the joy of being together. You are enjoying time with close friends and remembering the good times that you have shared. Great achievements are toasted among you, suggested by the bountiful harvest at the feet of the women celebrating. This is a time of appreciation of the deeper sense of understanding that you share with your closest friends. It is said that we find few true friends in our lifetime. Treasure yours always.",Future:"The Three of Cups indicates the celebration of friendship, and the joy of being together. You will soon be enjoying time with close friends and remembering the good times that you have shared. Great achievements will be toasted among you, suggested by the bountiful harvest at the feet of the women celebrating. This will be a time of appreciation of the deeper sense of understanding that you share with your closest friends. It is said that we find few true friends in our lifetime. Treasure yours always."
},
"cups_4.png":{
Past:"The Four of Cups indicates a strong sense of emotional retreat and discontent that you may have experienced recently. The man sitting against the tree seems to be closed off to new ideas. You may have focused on the boredom you were feeling with what you already had, suggested by the three cups at the man\u2019s feet. A new opportunity was offered to you and you turned it down, deciding instead to close yourself off. Perhaps you were in need of this retreat, and needed to evaluate what\u2019s important to you, but spending too long in this mode prevented you from moving forward.",
Present:"The Four of Cups indicates a strong sense of emotional retreat and discontent that you are experiencing. The man sitting against the tree seems to be closed off to new ideas. You may be focusing on the boredom you\u2019ve been feeling with what you already have, suggested by the three cups at the man\u2019s feet. A new opportunity is being offered you and you may be turning it down, deciding instead to close yourself off. Perhaps you are in need of this retreat, and need to evaluate what\u2019s important to you, but spending too long in this mode can prevent you from moving forward.",
Future:"The Four of Cups indicates a strong sense of emotional retreat and discontent that you will soon be experiencing. The man sitting against the tree seems to be closed off to new ideas. You may have a tendency to focus on the boredom you feel with what you already have, suggested by the three cups at the man\u2019s feet. A new opportunity will be offered you and you may turn it down, deciding instead to close yourself off. Perhaps you will feel you need this retreat, and will need to evaluate what\u2019s important to you, but spending too long in this mode could prevent you from moving forward."
},
"cups_5.png":{
Past:"The Five of Cups suggests that you have recently been upset over a loss or disappointment. The three cups spilled at the man\u2019s feet in the picture indicates the loss you\u2019ve experienced. You may not be aware of the strong support system that remains, indicated by the two cups still standing. Your friends and loved ones have been offering their support but you have focused too much on the disappointments. The river in the image suggests the troubled emotions that have made you feel lost and distant;
 you have cut yourself off from the joy and love associated with home. Remember to notice the bridge that isn\u2019t far from view. It can lead you home again, into the arms of your loved ones.",
Present:"The Five of Cups suggests that you are upset over a loss or disappointment. The three cups spilled at the man\u2019s feet in the picture indicate the loss you\u2019re experiencing. You may not be aware of the strong support system that remains, indicated by the two cups still standing. Your friends and loved ones are offering their support but you are focusing too much on the disappointment. The river in the image suggests the troubled emotions that are making you feel lost and distant;
 you are cutting yourself off from the joy and love associated with home. Remember to notice the bridge that isn\u2019t far from view. It can lead you home again, into the arms of your loved ones.",
Future:"The Five of Cups suggests that you will soon be upset over a loss or disappointment. The three cups spilled at the man\u2019s feet in the picture indicates the loss you may experience. You may not be aware of the strong support system that remains, indicated by the two cups still standing. Your friends and loved ones will offer their support but, for a while, you may focus too much on the disappointments. The river in the image suggests the troubled emotions that may soon make you feel lost and distant;
 you may cut yourself off from the joy and love associated with home. Remember to notice the bridge that isn\u2019t far from view. It can lead you home again, into the arms of your loved ones."
},
"cups_6.png":{
Past:"Childhood memories, family gatherings, and friends from the past are all suggested by the Six of Cups. You may have encountered a friend or lover from your past that you hadn\u2019t seen in many years. The child bearing the flowering cup indicates the positive nature of this meeting. The pleasant home in the background is also a strong indicator of family and home. You may have spent more time with family and old friends. This is the root of the present situation, and serves as the foundation for the dreams and goals you are currently focusing on.",
Present:"Childhood memories, family gatherings, and friends from the past are all suggested by the Six of Cups. You may be about to encounter a friend or lover from your past that you haven\u2019t seen in many years, if you haven\u2019t already bumped into this person. The child bearing the flowering cup indicates the positive nature of this meeting. The pleasant home in the background is also a strong indicator of family and home. You may be spending more time with family and old friends. Celebrate your past. It is the foundation for your dreams and goals in the future.",
Future:"Childhood memories, family gatherings, and friends from the past are all suggested by the Six of Cups. You may soon encounter a friend or lover from your past that you haven\u2019t seen in many years. The child bearing the flowering cup indicates the positive nature of this meeting. The pleasant home in the background is also a strong indicator of family and home. You may soon be spending more time with family and old friends. Celebrate your past. It is the foundation for your dreams and goals in the future."
},
"cups_7.png":{
Past:"Flights of fancy and daydreaming are indicated by the Seven of Cups. In the picture we see the many visions of happiness that the character sees in the cups, but they are all unrealistic goals at this time: a castle in the clouds, jewels, dragons, and holy figures, among others. You may have experienced a preoccupation with visions of fantastic goals as a means of escaping an emotional reality you were unable to confront. The real and tangible sources of happiness in your life are the things you should have been focusing on, opening up to the love around you.",
Present:"Flights of fancy and daydreaming are indicated by the Seven of Cups. In the picture we see the many visions of happiness that the character sees in the cups, but they are all unrealistic goals at this time: a castle in the clouds, jewels, dragons, and holy figures, among others. You may be experiencing a preoccupation with visions of fantastic goals as a means of escaping an emotional reality you aren\u2019t able to confront. There are real and tangible sources of happiness in your life and those are the things you should treasure. Open up to the love around you.",
Future:"Flights of fancy and daydreaming are indicated by the Seven of Cups. In the picture we see the many visions of happiness that the character sees in the cups, but they are all unrealistic goals at this time: a castle in the clouds, jewels, dragons, and holy figures, among others. You may soon be experiencing a preoccupation with visions of fantastic goals as a means of escaping an emotional reality you aren\u2019t able to confront. Don\u2019t let these ideas cloud your vision: there are real and tangible sources of happiness in your life and those are the things you should treasure. Remember to open up to the love around you."
},
"cups_8.png":{
Past:"The Eight of Cups suggests that you began an important journey of self-exploration. The cups the character in the picture is leaving behind seem organized and stable, though there is a noticeable gap in them. This shows that you had a relatively stable situation, but that you felt that there was something more, something your soul was seeking. The moon is shown eclipsing the sun which shows how your search for deeper meaning blocked out the importance of ordinary daily life.",
Present:"The Eight of Cups suggests that you are beginning an important journey of self-exploration. The cups the character in the picture is leaving behind seem organized and stable, though there is a noticeable gap in them. This shows that you have a relatively stable situation that you are leaving behind, but that you feel that there is something more, something your soul is seeking. The moon is shown eclipsing the sun which shows how your search for deeper meaning is blocking out the importance of ordinary daily life. You must climb the mountain to find your spiritual peak. It is said that the journey of a thousand miles begins with one step.",
Future:"The Eight of Cups suggests that you are about to begin an important journey of self-exploration. The cups the character in the picture is leaving behind seem organized and stable, though there is a noticeable gap in them. This shows that you will have a relatively stable situation that you will be leaving behind, but that you will be feeling that there is something more, something your soul is seeking. The moon is shown eclipsing the sun, which shows how your search for deeper meaning will block out the importance of ordinary daily life. You must climb the mountain to find your spiritual peak. It is said that the journey of a thousand miles begins with one step."
},
"cups_9.png":{
Past:'Enjoying the fulfillment of desire is indicated by the Nine of Cups. You had reached a place in your life where you were comfortable and happy, and were able to enjoy the many rewards of your past actions. Contentment and luxury are suggested by the imagery of the man, sitting comfortably, enjoying the nine cups arranged on the banquet table. Life was your banquet, and you earned the right to enjoy it. In old tradition, the Nine of Cups is the "Wish Card" and was always thought to mean the fulfillment of one\u2019s innermost desires.',
Present:'Enjoying the fulfillment of desire is indicated by the Nine of Cups. You may be in a place in your life where you are comfortable and happy, and are able to enjoy the many rewards of your past actions. Contentment and luxury are suggested by the imagery of the man, sitting comfortably, enjoying the nine cups arranged on the banquet table. Life is your banquet, and you\u2019ve earned the right to enjoy it. In old tradition, the Nine of Cups is the "Wish Card" and was always thought to mean the fulfillment of one\u2019s innermost desires.',
Future:'Enjoying the fulfillment of desire is indicated by the Nine of Cups. You may soon reach a place in your life where you are comfortable and happy, and are able to enjoy the many rewards of your past actions. Contentment and luxury are suggested by the imagery of the man, sitting comfortably, enjoying the nine cups arranged on the banquet table. Life is your banquet, and you\u2019ve earned the right to enjoy it. In old tradition, the Nine of Cups is the "Wish Card" and was always thought to mean the fulfillment of one\u2019s innermost desires.'
},
"cups_king.png":{
Past:"The King of Cups has directed his creative powers to achieve success. He has practiced self discipline, sometimes even at the expense of his dreams, to rise to power. The water seen rolling in waves denotes his emotional powers, as he is a caregiver, capable of manifesting harmonious situations and feelings. You, or one close to you, channelled creative energy into something to benefit more than yourself, or him/herself.",Present:"The King of Cups directs his creative powers to achieve success. He practices self discipline, sometimes even at the expense of his dreams, to rise to power. The water seen rolling in waves denotes his emotional powers, as he is a caregiver, capable of manifesting harmonious situations and feelings. You, or one close to you, channels creative energy into something to benefit more than yourself, or him/herself.",
Future:"The King of Cups directs his creative powers to achieve success. He practices self discipline, sometimes even at the expense of his dreams, to rise to power. The water seen rolling in waves denotes his emotional powers, as he is a caregiver, capable of manifesting harmonious situations and feelings. You, or one close to you, will channel creative energy into something to benefit more than yourself, or him/herself."
},"cups_knight.png":{
Past:"The Knight of Cups, dressed in blue to denote his sensitivity and emotional nature, signifies a dreamy, caring, loving individual from your past. This Knight pursued his thoughts and fantasies, and intuitively attuned to the needs of others. He may signify a lover who did not wish to commit, who was attractive, but passive. He did what he believed in, and was considered a charmer...someone you knew, or was this you?",
Present:"The Knight of Cups, dressed in blue to denote his sensitivity and emotional nature, signifies a dreamy, caring, loving individual from your present. This Knight pursues his thoughts and fantasies, and intuitively attunes to the needs of others. He may signify a lover who does not wish to commit, who is attractive, but passive. He does what he believes in, and is considered a charmer...someone you know, or is this you?",Future:"The Knight of Cups, dressed in blue to denote his sensitivity and emotional nature, signifies a dreamy, caring, loving individual in your future. This Knight will pursue his thoughts and fantasies, and intuitively attune to the needs of others. He may signify a lover who will not wish to commit, who is attractive, but passive. He will do what he believes in, and will be considered a charmer...someone you will meet, or could this be you?"
},
"cups_page.png":{
Past:"The Page of Cups is a card of creative imagination, deep feelings, and psychic aptitude. The young man in the picture stands in front of the great sea of emotions in the background. The fish emerging from the cup represents the range of the Page\u2019s great imagination The Pages are students, and so in the suit of Cups the lessons learned are the exploration of emotion, imagination, and perhaps even psychic ability. This card can represent a state of being you have experienced, or possibly a younger person in your life with these qualities who was a source of emotional strength for you.",
Present:"The Page of Cups is a card of creative imagination, deep feelings, and psychic aptitude. The young man in the picture stands in front of the great sea of emotions in the background. The fish emerging from the cup represents the range of the Page\u2019s great imagination. The Pages are students, and so in the suit of Cups the lessons learned are the exploration of emotion, imagination, and perhaps even psychic ability. This card can represent a state of being you are currently experiencing, or possibly a younger person in your life with these qualities who is a source of emotional strength for you.",
Future:"The Page of Cups is a card of creative imagination, deep feelings, and psychic aptitude. The young man in the picture stands in front of the great sea of emotions in the background. The fish emerging from the cup represents the range of the Page\u2019s great imagination. The Pages are students, and so in the suit of Cups the lessons learned are the exploration of emotion, imagination, and perhaps even psychic ability. This card can represent a state of being you will soon be experiencing, or possibly a younger person in your life with these qualities who may soon become a source of emotional strength for you."
},
"cups_queen.png":{
Past:"The Queen of Cups knows what she wants, and takes the steps necessary to get it. She symbolizes the strength of the abilities of the imagination and the psychic self. Seated at the edge of the ocean, she dips into these powers. As water takes the shape of its container, the Queen assumes the moods of others. This may be what you have done in the past, or it may describe the past actions of a person important to your current situation.",Present:"The Queen of Cups knows what she wants, and takes the steps necessary to get it. She symbolizes the strength of the abilities of the imagination and the psychic self. Seated at the edge of the ocean, she dips into these powers. As water takes the shape of its container, the Queen assumes the moods of others. This may be what you are doing, or it may describe the actions of a person important to your current situation.",
Future:"The Queen of Cups knows what she wants, and takes the steps necessary to get it. She symbolizes the strength of the abilities of the imagination and the psychic self. Seated at the edge of the ocean, she dips into these powers. As water takes the shape of its container, the Queen assumes the moods of others. This is what you will need to do, or it may describe the actions that will be taken by a person important to your current situation."
},"pentacles_10.png":{
Past:"Overall, the Ten of Pentacles is a card of a good home life, security, prosperity, and happiness...on the surface. Looking closer, the family appears not to notice how lucky they are, which is the deeper message of the card. The man and woman do not walk together;
 rather, they pass each other briefly as they go through their mundane motions. The people in the situation took what they had, and each other, for granted. They were so wrapped up in their daily routines that they did not take the time to acknowledge the magic and blessings around them, symbolized by the ten pentacles surrounding their home. The ten pentacles also have a deeper meaning, echoing the ten Sephiroth of the Tree of Life. These people did not look past the trappings of the material world, or seek the blessings of the soul.",
Present:"Overall, the Ten of Pentacles is a card of a good home life, security, prosperity, and happiness...on the surface. Looking closer, the family appears not to notice how lucky they are, which is the deeper message of the card. The man and woman do not walk together;
 rather, they pass each other briefly as they go through their mundane motions. The people in the situation take what they have, and each other, for granted. They are so wrapped up in their daily routines that they do not take the time to acknowledge the magic and blessings around them, symbolized by the ten pentacles surrounding their home. The ten pentacles also have a deeper meaning, echoing the ten Sephiroth of the Tree of Life. This serves as a reminder to look past the trappings of the material world, and seek the blessings of the soul.",
Future:"Overall, the Ten of Pentacles is a card of a good home life, security, prosperity, and happiness...on the surface. Looking closer, the family appears not to notice how lucky they are, which is the deeper message of the card. The man and woman do not walk together;
 rather, they pass each other briefly as they go through their mundane motions. The people in the situation will take what they have, and each other, for granted. They will be so wrapped up in their daily routines that they will not take the time to acknowledge the magic and blessings around them, symbolized by the ten pentacles surrounding their home. The ten pentacles also have a deeper meaning, echoing the ten Sephiroth of the Tree of Life. Remember to look past the trappings of the material world, and seek the blessings of the soul."
},
"pentacles_1_ace.png":{
Past:"The hand in the Ace of Pentacles bestows its blessings in a garden full of a variety of delights. Earth\u2019s bounty is physical and comes in the form of tangible pleasures. Patience brings prosperity, and the one who has worked hard on this garden now takes pride in its beauty and abundance...good tending yields good results. The floral gate in the background, reminiscent of the ring surrounding the self-actualized person on the World card, can indicate a door of opportunity for new business, property, or other practical assets that opened up for you.",
Present:"The hand in the Ace of Pentacles bestows its blessings in a garden full of a variety of delights. Earth\u2019s bounty is physical and comes in the form of tangible pleasures. Patience brings prosperity, and the one who has worked hard on this garden now takes pride in its beauty and abundance...good tending yields good results. The floral gate in the background, reminiscent of the ring surrounding the self-actualized person on the World card, can indicate a door of opportunity for new business, property, or other practical assets opening up for you.",
Future:"The hand in the Ace of Pentacles bestows its blessings in a garden full of a variety of delights. Earth\u2019s bounty is physical and comes in the form of tangible pleasures. Patience brings prosperity, and the one who has worked hard on this garden now takes pride in its beauty and abundance...good tending yields good results. The floral gate in the background, reminiscent of the ring surrounding the self-actualized person on the World card, can indicate a door of opportunity for new business, property, or other practical assets that will open up for you."
},
"pentacles_2.png":{
Past:"Juggling two situations at once with ease, the person in the Two of Pentacles personifies the choices we make every day. Like the ships on the rough seas behind him, he has experienced ups and downs in the endless tide of life, symbolized by the infinity sign in the pattern surrounding the pentacles. Every new choice made brings change, a new opportunity, and a fresh start. It is said that the only thing constant is change. The success you had in this situation stemmed from your flexibility and adaptability.",
Present:"Juggling two situations at once with ease, the person in the Two of Pentacles personifies the choices we make every day. Like the ships on the rough seas behind him, he has experienced ups and downs in the endless tide of life, symbolized by the infinity sign in the pattern surrounding the pentacles. Every new choice made brings change, a new opportunity, and a fresh start. It is said that the only thing constant is change. You can triumph in this situation if you remain flexible and adapt, rather than resist.",
Future:"Juggling two situations at once with ease, the person in the Two of Pentacles personifies the choices we make every day. Like the ships on the rough seas behind him, he has experienced ups and downs in the endless tide of life, symbolized by the infinity sign in the pattern surrounding the pentacles. Every new choice made brings change, a new opportunity, and a fresh start. It is said that the only thing constant is change. You will triumph in this situation if you remain flexible and adapt, rather than resist."
},
"pentacles_3.png":{
Past:"The Three of Pentacles is a card of Mastery. The craftsman in the image is proud of his work and is happy to display it to others. You finished a large project that you had been working on for some time, and enjoyed the fruits of your labor. Your competence and desire for perfection have shown through in your excellent work. If combined with the Ace of Pentacles, this card can represent earning an academic degree. Either way, you deserved the praise you received for a job well done.",
Present:"The Three of Pentacles is a card of Mastery. The craftsman in the image is proud of his work and is happy to display it to others. You may be currently in the process of finishing a large project that you\u2019ve been working on for some time and are about to enjoy the fruits of your labor. Your competence and desire for perfection are visible in your excellent work. If combined with the Ace of Pentacles, this card can represent earning an academic degree. Either way, you deserve the praise you\u2019ll receive for a job well done.",
Future:"The Three of Pentacles is a card of Mastery. The craftsman in the image is proud of his work and is happy to display it to others. You will soon finish a large project that you\u2019ve been working on for some time, and will begin to enjoy the fruits of your labor. Your competence and desire for perfection will show through in your excellent work. If combined with the Ace of Pentacles, this card may indicate earning an academic degree. Either way, you will deserve the praise you\u2019ll receive for a job well done."
},
"pentacles_4.png":{
Past:"The Four of Pentacles indicates that you achieved stability through reliance on material gain. You may have been blocking yourself from the world around you, symbolized by the character in the image who covers his head, heart, and feet with his wealth, protecting himself from interference from the outside world. What were you afraid of losing, so much that you hoarded everything you could? You have proven that you are adept at saving money, and you deserve the hard earned financial success you\u2019ve won, but once in a while you must take time out to enjoy some of the bounty of your success.",
Present:"The Four of Pentacles indicates that you are working to achieve stability through reliance on material gain. You may be blocking yourself from the world around you, symbolized by the character in the image who covers his head, heart, and feet with his wealth, protecting himself from interference from the outside world. What are you afraid of losing, so much that you are hoarding everything you can? You are proving that you are adept at saving money, and you deserve the hard earned financial success you are winning, but once in a while you must take time out to enjoy some of the bounty of your success.",
Future:"The Four of Pentacles indicates that you will achieve stability through reliance on material gain...but in the process, you may block yourself from the world around you, symbolized by the character in the image who covers his head, heart, and feet with his wealth, protecting himself from interference from the outside world. What are you afraid of losing, so much that you will hoard everything you can? You will prove that you are adept at saving money, and you deserve the hard earned financial success you\u2019ll win, but remember to take time out to enjoy some of the bounty of your success."
},
"pentacles_5.png":{
Past:"The two unfortunate travelers experience severe hardships: loss of property, income, and health are all indicated in the bleak picture that is the Five of Pentacles. The church in the background is not a refuge for them: either they refuse its charity, do not recognize the opportunity it represents, or find no nourishment there. While a pessimist might focus on what they lack, an optimist would point out that they survive these hard times together, supporting each other. In this case, attitude meant everything. Perseverance furthered\u2014your strength was found in those who loved you.",
Present:"The two unfortunate travelers experience severe hardships: loss of property, income, and health are all indicated in the bleak picture that is the Five of Pentacles. The church in the background is not a refuge for them: either they refuse its charity, do not recognize the opportunity it represents, or find no nourishment there. While a pessimist might focus on what they lack, an optimist would point out that they survive these hard times together, supporting each other. In this case, attitude is everything. Perseverance furthers\u2014your strength lies in those who love you.",
Future:"The two unfortunate travelers experience severe hardships: loss of property, income, and health are all indicated in the bleak picture that is the Five of Pentacles. The church in the background is not a refuge for them: either they refuse its charity, do not recognize the opportunity it represents, or find no nourishment there. While a pessimist might focus on what they lack, an optimist would point out that they survive these hard times together, supporting each other. In this case, attitude will mean everything. Perseverance furthers\u2014your strength will be found in those who love you."
},
"pentacles_6.png":{
Past:"A quick glance at the Six of Pentacles shows a generous person giving to those less fortunate. The fact that the giver is standing while the others kneel reveals the deeper meaning. The scales symbolize the balance of power, which benefits both the giver and the receiver to varying degrees in this situation. The person or entity giving bases this generosity on the power it has over those who accept the charity or aid, and this may be mental, emotional, or sexual favors, not necessarily material ones. The person giving could actually be a job, and may be dominating an entire group of people who remain in the situation because they do not want to risk a change. You may realize, looking back on the situation, that you got what you needed, but not what you wanted.",
Present:"A quick glance at the Six of Pentacles shows a generous person giving to those less fortunate. The fact that the giver is standing while the others kneel reveals the deeper meaning. The scales symbolize the balance of power, which benefits both the giver and the receiver to varying degrees in this situation. The person or entity giving bases this generosity on the power it has over those who accept the charity or aid, and this may be mental, emotional, or sexual favors, not necessarily material ones. The person giving could actually be a job, and may be dominating an entire group of people who remain in the situation because they do not want to risk a change. You may find that you are getting what you need, but not what you want, and you must decide if your desires are strong enough to draw you out of your comfort zone.",
Future:"A quick glance at the Six of Pentacles shows a generous person giving to those less fortunate. The fact that the giver is standing while the others kneel reveals the deeper meaning. The scales symbolize the balance of power, which benefits both the giver and the receiver to varying degrees in this situation. The person or entity giving bases this generosity on the power it has over those who accept the charity or aid, and this may be mental, emotional, or sexual favors, not necessarily material ones. The person giving could actually be a job, and may be dominating an entire group of people who remain in the situation because they do not want to risk a change. You may find that you will get what you need, but not what you want, and you will have to decide if your desires are strong enough to draw you out of your comfort zone."
},
"pentacles_7.png":{
Past:"The Seven of Pentacles represents a sense of dissatisfaction that you felt with the results of a project that you completed, either in the workplace or in your personal life. What you planted bore fruit, but not quite to your satisfaction. Despite the less than satisfactory results, you were glad that the project was over. You were grateful that you had time to relax, but felt that you could have done more. In spite of this, there was much to be thankful for. You created something that had a life of its own, and it continued to grow. This card can often indicate perfectionism, and serve as a reminder that you must sometimes step back and let go.",
Present:"The Seven of Pentacles represents a sense of dissatisfaction that you feel with the results of a project that you\u2019ve recently completed, either in the workplace or in your personal life. What you have planted is bearing fruit, but not quite to your satisfaction. Despite the less than satisfactory results, you are glad that the project is over. You\u2019re grateful that you now have time to relax, but feel that you could have done more. There is much to be thankful for. You have created something that has a life of its own, and it will continue to grow. This card can often be a warning against perfectionism, and a sign that you must sometimes step back and let go.",
Future:"The Seven of Pentacles represents a sense of dissatisfaction that you may feel with the results of a project you will complete, either in the workplace or in your personal life. What you plant will bear fruit, but not quite to your satisfaction. Despite the less than satisfactory results, you\u2019ll be glad that the project is over. You will be grateful that you\u2019ll have time to relax, but you may feel that you could have done more. There will be much to be thankful for. You\u2019ll have to create something that will have a life of its own, and it will continue to grow. This card can often be a warning against perfectionism, and a sign that you must sometimes step back and let go."
},
"pentacles_8.png":{
Past:"Skill and talent combine to form the energy of the Eight of Pentacles. The gentleman works diligently on his project, taking great care to produce quality, not quantity. His attention to detail and genuine love of his work will make him a master someday, but that is not his top priority. He loves his work, and betters himself as a person through it. The road from his workshop to the city in the distance shows his other motivation: doing well for the benefit of the community, not just himself. You derived pleasure from work that was of benefit to others, as well as yourself.",
Present:"Skill and talent combine to form the energy of the Eight of Pentacles. The gentleman works diligently on his project, taking great care to produce quality, not quantity. His attention to detail and genuine love of his work will make him a master someday, but that is not his top priority. He loves his work, and betters himself as a person through it. The road from his workshop to the city in the distance shows his other motivation: doing well for the benefit of the community, not just himself. Stop and examine what you put your energy into, and realize that you derive more pleasure from work that benefits others as well as yourself.",
Future:"Skill and talent combine to form the energy of the Eight of Pentacles. The gentleman works diligently on his project, taking great care to produce quality, not quantity. His attention to detail and genuine love of his work will make him a master someday, but that is not his top priority. He loves his work, and betters himself as a person through it. The road from his workshop to the city in the distance shows his other motivation: doing well for the benefit of the community, not just himself. Be sure to examine what you put your energy into, and realize that you derive more pleasure from work that benefits others as well as yourself."
},
"pentacles_9.png":{
Past:"The person in the Nine of Pentacles made her own way, and enjoys freedom within the boundaries she created for herself. The wall of Pentacles she touches was created and nurtured by her. She is alone but for her falcon, symbol of the intellect, which she trained. The bird, like her, enjoys a modicum of freedom within the boundaries of its responsibilities. This person was self-sufficient, and cherished her private time, her \u201cspace\u201d. She sacrificed adventure and reckless abandon to achieve her goals, aware that she made the right choice.",
Present:"The person in the Nine of Pentacles has made her own way, and enjoys freedom within the boundaries she has created for herself. The wall of Pentacles she touches has been created and nurtured by her. She is alone but for her falcon, symbol of the intellect, which she has trained. The bird, like her, enjoys a modicum of freedom within the boundaries of its responsibilities. This person is self-sufficient, and cherishes her private time, her \u201cspace\u201d. She has sacrificed adventure and reckless abandon to achieve her goals, and she knows she made the right choice.",
Future:"The person in the Nine of Pentacles has made her own way, and enjoys freedom within the boundaries she has created for herself. The wall of Pentacles she touches has been created and nurtured by her. She is alone but for her falcon, symbol of the intellect, which she has trained. The bird, like her, enjoys a modicum of freedom within the boundaries of its responsibilities. This person will be self-sufficient, and cherish her private time, her \u201cspace\u201d. She will sacrifice adventure and reckless abandon to achieve her goals, and know she is making the right choice."
},
"pentacles_king.png":{
Past:"The King refers to you, or someone who strongly influenced your life in the situation in question, but does not have to be male. The King\u2019s closeness with nature is apparent in the symbols of Earth\u2019s plenty, which adorn him. The flowers and grapes symbolize the beauty and bounty he enjoys, seated in his garden, reflecting on all his hard work. He gazes fondly at his pentacle: he is at ease with his status and the responsibility it bestows upon him. A successful professional, this person was practical, and sometimes possessive. He was content with his accomplishments. In this case, it may have been his career, or his home that he was proud of.",
Present:"The King refers to you, or someone who strongly influences your life in the situation in question, but does not have to be male. The King\u2019s closeness with nature is apparent in the symbols of Earth\u2019s plenty, which adorn him. The flowers and grapes symbolize the beauty and bounty he enjoys, seated in his garden, reflecting on all his hard work. He gazes fondly at his pentacle: he is at ease with his status and the responsibility it bestows upon him. A successful professional, this person is practical, and can sometimes be possessive. He is content with his accomplishments. In this case, it may be his career, or his home that he is proud of.",
Future:"The King refers to you, or someone who strongly influences your life in the situation in question, but does not have to be male. The King\u2019s closeness with nature is apparent in the symbols of Earth\u2019s plenty, which adorn him. The flowers and grapes symbolize the beauty and bounty he enjoys, seated in his garden, reflecting on all his hard work. He gazes fondly at his pentacle: he is at ease with his status and the responsibility it bestows upon him. A successful professional, this person will be practical, and sometimes possessive. He will be content with his accomplishments. In this case, it may be his career, or his home that he will be proud of."
},
"pentacles_knight.png":{
Past:"The Knight of Pentacles signifies a person who gave his greatest effort in all he did, but sometimes became so driven and so determined that he lost sight of what mattered most to him.",Present:"The Knight of Pentacles signifies a person who gives his greatest effort in all he does, but can sometimes be so driven and so determined that he loses sight of what is most important to him.",Future:"The Knight of Pentacles signifies a person who will give his greatest effort in all he does, but may sometimes be so driven and so determined that he may lose sight of what matters most to him."
},
"pentacles_page.png":{
Past:"Frequently, the Page refers to you, or someone of either sex who strongly influenced your life in the situation, and tends to symbolize one who was young or had a youthful semblance. In this card, the Page\u2019s garments of brown and green demonstrate his connection to the earth. He gazes at his pentacle with pride and reverence;
 he does not take what he has for granted because he has worked so hard to earn it, and he knows he deserves what he has. He is the student, mezmerized by each mystery his studies reveal. The pay-off mattered very little to this person: he did what he loved to do. His success stemmed from his passion for his chosen field.",
Present:"Frequently, the Page refers to you, or someone of either sex who strongly influences your life in the situation, and tends to be young or have a youthful semblance. In this card, the Page\u2019s garments of brown and green demonstrate his connection to the earth. He gazes at his pentacle with pride and reverence;
 he does not take what he has for granted because he has worked so hard to earn it, and he knows he deserves what he has. He is the student, mezmerized by each mystery his studies reveal. The pay-off matters very little to this person: he does what he loves to do. His success stems from his passion for his chosen field.",
Future:"Frequently, the Page refers to you, or someone of either sex who will strongly influence your life in the situation, and tends to be young or have a youthful semblance. In this card, the Page\u2019s garments of brown and green demonstrate his connection to the earth. He gazes at his pentacle with pride and reverence;
 he does not take what he has for granted because he has worked so hard to earn it, and he knows he deserves what he has. He is the student, mezmerized by each mystery his studies reveal. The pay-off will matter very little to this person: he will do what he loves to do. His success will stem from his passion for his chosen field."
},
"pentacles_queen.png":{
Past:"The receptive aspect of Earth, the Queen refers to you, or someone who strongly influenced your life in the situation in question, but does not have to be female. Her outdoor throne, surrounded by Earth\u2019s prosperity and abundance, denotes that she takes charge of money matters in a cautious and practical manner, and that she is successful in her business dealings. Her productivity and creativity are symbolized by the appearance of several blooming plants, and the hare, traditionally associated with fertility. This person valued her self-sufficient independence, and worked hard to maintain her \u201ccreature comforts\u201d.",
Present:"The receptive aspect of Earth, the Queen refers to you, or someone who strongly influences your life in the situation in question, but does not have to be female. Her outdoor throne, surrounded by Earth\u2019s prosperity and abundance, denotes that she takes charge of money matters in a cautious and practical manner, and that she is successful in her business dealings. Her productivity and creativity are symbolized by the appearance of several blooming plants, and the hare, traditionally associated with fertility. This person values her self-sufficient independence, and works hard to maintain her \u201ccreature comforts\u201d. The Queen reminds us to return to our connection with the earth, and to tap into the creative force in everything.",
Future:"The receptive aspect of Earth, the Queen refers to you, or someone who will strongly influence your life in the situation in question, but does not have to be female. Her outdoor throne, surrounded by Earth\u2019s prosperity and abundance, denotes that she takes charge of money matters in a cautious and practical manner, and that she is successful in her business dealings. Her productivity and creativity are symbolized by the appearance of several blooming plants, and the hare, traditionally associated with fertility. This person will value her self-sufficient independence, and work hard to maintain her \u201ccreature comforts\u201d. The Queen reminds us to return to our connection with the earth, and to tap into the creative force in everything."
},
"swords_10.png":{
Past:"The swords stuck in the person\u2019s back symbolize failed plans, loss, and defeat, but the sheer number of swords, ten, can indicate over-dramatization of the situation. It probably was not as bad as it seemed to the one who was in it. The water is calm, the sky on the horizon is light, and it is the darkest hour that passed as it always does. Soon, the dawn came, and a new beginning with it.",Present:"The swords stuck in the person\u2019s back symbolize failed plans, loss, and defeat, but the sheer number of swords, ten, can indicate over-dramatization of the situation. It probably is not as bad as it seems to the one who is in it. The water is calm, the sky on the horizon is light, and it is the darkest hour that is passing. Soon, the dawn will come, and a new beginning with it, so do not lose hope.",
Future:"The swords stuck in the person\u2019s back symbolize failed plans, loss, and defeat, but the sheer number of swords, ten, can indicate over-dramatization of the situation. It probably will not be as bad as it will seem to the one who will be in it. The water is calm, the sky on the horizon is light, and it is the darkest hour that will be passing. Soon after, the dawn will come, and a new beginning with it, so remember not to lose hope."
},"swords_1_ace.png":{
Past:"In the Ace of Swords, the crowned sword of intellect is held over the mountains, literally denoting the triumph of mind over matter. Truth and honesty prevailed, symbolized by the palm of victory, and peace was found, symbolized by the olive branch. Violent acts of force were not necessary to achieve your goals. Your determination and strength of Will surmounted the obstacles in your path.",
Present:"In the Ace of Swords, the crowned sword of intellect is held over the mountains, literally denoting the triumph of mind over matter. Truth and honesty prevail, symbolized by the palm of victory, and peace is found, symbolized by the olive branch. Violent acts of force are not necessary to achieve your goals. Your determination and strength of Will have surmounted the obstacles in your path.",Future:"In the Ace of Swords, the crowned sword of intellect is held over the mountains, literally denoting the triumph of mind over matter. Truth and honesty will prevail, symbolized by the palm of victory, and peace will be found, symbolized by the olive branch. Violent acts of force will not be necessary to achieve your goals. Your determination and strength of Will shall defeat the obstacles in your path."
},
"swords_2.png":{
Past:"The Two of Swords symbolizes a choice you faced. The decision is put off, and the seeker is stuck, unable to face the truth. The blindfold she wears willingly shows her inability to open her eyes to reality. She has chosen to turn away from her intuition and emotions, symbolized by the ocean. She is a passive participant, crossing her arms over her chest to protect her heart. Putting this decision off may have bought you some time to gain control over your emotions, but the decision inevitably had to be made, and your procrastination may have caused the decision to be made in spite of you.",
Present:"The Two of Swords symbolizes a choice. The decision is put off, and the seeker is stuck, unable to face the truth. The blindfold she wears willingly shows her inability to open her eyes to reality. She has chosen to turn away from her intuition and emotions, symbolized by the ocean. She is a passive participant, crossing her arms over her chest to protect her heart. Putting this decision off may buy you time to gain control over your emotions, but the decision will inevitably have to be made, and if you wait, it may be made for you.",
Future:"The Two of Swords symbolizes a choice you will face. The decision is put off, and the seeker is stuck, unable to face the truth. The blindfold she wears willingly shows her inability to open her eyes to reality. She has chosen to turn away from her intuition and emotions, symbolized by the ocean. She is a passive participant, crossing her arms over her chest to protect her heart. Putting this decision off may buy you time to gain control over your emotions, but the decision will inevitably have to be made, and if you wait, it may be made for you."
},
"swords_3.png":{
Past:"One of the most disquieting cards of the Tarot is the Three of Swords. The image show three swords penetrating the heart, which implies that you went through a state of intense sorrow. This card shows separation, divorce, and perhaps even the harmful intrusion of a third party, as in an extramarital affair. The falling rain seems to enhance the dismal nature of this card, but in fact, it has a positive side: from the fall of rain comes growth. You became stronger from this experience, and your own inner love shines through.",
Present:"One of the most disquieting cards of the Tarot is the Three of Swords. The images show three swords penetrating the heart, which implies that you may be going through a state of intense sorrow. This card shows separation, divorce, and perhaps even the harmful intrusion of a third party, as in an extramarital affair. The falling rain seems to enhance the dismal nature of this card, but fear not. From the fall of rain comes growth. You will become stronger from this experience, and your own inner love will shine through.",
Future:"One of the most disquieting cards of the Tarot is the Three of Swords. The images show three swords penetrating the heart, which implies that you may soon go through a state of intense sorrow. This card shows separation, divorce, and perhaps even the harmful intrusion of a third party, as in an extramarital affair. The falling rain seems to enhance the dismal nature of this card, but fear not: from the fall of rain comes growth. You will become stronger from this experience, and your own inner love will shine through."
},
"swords_4.png":{
Past:"The Four of Swords represents an inner retreat that you took. Your situation was very difficult and you were in the midst of much turmoil. A temporary truce may have been put in place, and you were seeking recuperation within. The swords on the wall symbolize your previous battles, and the sword at your side represents your most recent conflict. You may have take up the sword again. The battle isn\u2019t over, but you are invigorated and able to formulate a mature, effective response as a result of your rest.",
Present:"The Four of Swords represents an inner retreat that you are currently taking. Your present situation is very difficult and you may be in the midst of much turmoil. A temporary truce seems to be in place, and you are now seeking recuperation within. The swords on the wall symbolize your previous battles, and the sword at your side represents your current conflict. You will soon take up the sword again. The battle isn\u2019t over, but when you return to it, you\u2019ll be invigorated and able to formulate a mature, effective response. When combined with the Eight of Wands or the Six of Swords, this card can also mean that some kind of an actual trip may take place, one intended to bring you peace of mind.",
Future:"The Four of Swords represents an inner retreat that you will require. Your present situation is very difficult and you may be in the midst of much turmoil. A temporary truce is in order, and you will soon seek recuperation within. The swords on the wall symbolize your previous battles, and the sword at your side represents your current conflict. Upon completion of your withdrawal from this stressful situation, you will take up the sword again. The battle isn\u2019t over, but when you return to it, you\u2019ll be invigorated and able to formulate a mature, effective response. When combined with the Eight of Wands or the Six of Swords, this card can also mean that some kind of an actual trip will take place, one intended to bring you peace of mind."
},
"swords_5.png":{
Past:"The Five of Swords indicates defeat. You may have lost a battle (most likely a mental one), and found yourself in retreat, seeking to calm the choppy waters of your emotions. The character collecting the swords suggests that a score- keeper, motivated by revenge and vindication, was at the heart of your troubles. This card can also be a warning to you to avoid your own lusts for revenge, showing that only hurt and pain will be the result. These wounds you suffered needed time to heal. Even now, you should concede your defeat and find new things to focus on, letting go of this part of your past.",
Present:"The Five of Swords indicates defeat. You may have just lost a battle (most likely a mental one), and find yourself in retreat, seeking to calm the choppy waters of your emotions. The character collecting the swords suggests that a score-keeper, motivated by revenge and vindication, is at the heart of your troubles. This card can also be a warning to you to avoid your own lusts for revenge, showing that only hurt and pain will be the result. Take time to heal your wounds. Concede your defeat and find new things to focus on.",
Future:"The Five of Swords indicates defeat. You may soon lose a battle (most likely a mental one), and find yourself in retreat, seeking to calm the choppy waters of your emotions. The character collecting the swords suggests that a score-keeper, motivated by revenge and vindication, will be at the heart of your troubles. This card can also be a warning to you to avoid your own lusts for revenge, showing that only hurt and pain will be the result. Remember to take time to heal your wounds. Concede your defeat when it arrives, and find new things to focus on."
},
"swords_6.png":{
Past:"The Six of Swords represents a retreat that you took. You were dealing with heavy stress, signified by the choppy water behind the boat. This card can also indicate that you felt \u201chaunted\u201d by someone or something, and you sought closure. You left the situation behind, and set forth for the calmness of still waters. You learned to balance your mental state, evidenced by the swords that do not fall though the boat is in motion. You were the protector in the situation. Your loved ones relied on you to carry them away from troubled waters. You didn\u2019t let them down.",
Present:"The Six of Swords represents a retreat that you are in the process of taking. You have been dealing with heavy stress, signified by the choppy water behind the boat. This card can also indicate that you feel \u201chaunted\u201d by someone or something, and you seek closure. You are in the process of leaving this behind, setting forth for the calmness of still waters. You are learning to balance your mental state, evidenced by the swords that do not fall though the boat is in motion. You are also the protector in the situation. Your loved ones are relying on you to carry them away from troubled waters. You won\u2019t let them down.",
Future:"The Six of Swords represents a retreat that you will take. You will be dealing with heavy stress, signified by the choppy water behind the boat. This card can also indicate that you will feel \u201chaunted\u201d by someone or something, and you will seek closure. You will leave this behind, setting forth for the calmness of still waters. You will learn to balance your mental state, evidenced by the swords that do not fall though the boat is in motion. You will also be the protector in the situation. Your loved ones will rely on you to carry them away from troubled waters. You won\u2019t let them down."
},
"swords_7.png":{
Past:"The aggressor in the Seven of Swords slyly makes off with many of his enemy\u2019s weapons, taking his opposition down a peg in an underhanded way. He cannot defeat the competition completely this way: some swords remain, evidence that the war is not over yet. He acts alone, indicating that the root of your situation is a somewhat clandestine one. You may have been too wrapped up in mental games, one-upmanship, and petty battles that did not solve anything. In the future, you should take the high road.",
Present:"The aggressor in the Seven of Swords slyly makes off with many of his enemy\u2019s weapons, taking his opposition down a peg in an underhanded way. He cannot defeat the competition completely this way: some swords remain, evidence that the war is not over yet. He acts alone, indicating that your present situation is a somewhat clandestine one. The warning here is not to get too wrapped up in mental games, one-upmanship, and petty battles that do not solve anything. Take the high road.",Future:"The aggressor in the Seven of Swords slyly makes off with many of his enemy\u2019s weapons, taking his opposition down a peg in an underhanded way. He cannot defeat the competition completely this way: some swords remain, evidence that the war is not over yet. He acts alone, indicating that the future of your situation is a somewhat clandestine one. Don\u2019t get too wrapped up in mental games, one-upmanship, and petty battles that will not solve anything. In the weeks ahead, you should take the high road."
},
"swords_8.png":{
Past:"Oppression is symbolized by the Eight of Swords. You felt trapped and alone, unable to see your way through to a solution. The castle in the background suggests the authority figure that you felt was keeping you down. The swords are the opposition that kept you from moving. Look closer. Could you have been the one keeping yourself there? Notice that the woman in the picture does not have her feet tied,nor are the swords blocking her way. You were free to go all along. The oppressor in your life may have actually been real, but you gave away your power.",
Present:"Oppression is symbolized by the Eight of Swords. You may be feeling trapped and alone, unable to see your way through to a solution. The castle in the background suggests the authority figure that you may feel is keeping you down. The swords are the opposition that is keeping you where you are. Look closer. Could you be keeping yourself there? Notice that the woman in the picture does not have her feet tied, nor are the swords blocking her way. You have been free to go all along. The oppressor in your life may actually be real, but you must not give away your power. You may be feeling that it\u2019s time to move on. Trust your inner voice.",
Future:"Oppression is symbolized by the Eight of Swords. You will feel trapped and alone, unable to see your way through to a solution. The castle in the background suggests the authority figure that you may feel is keeping you down. The swords are the opposition that could keep you where you are. Look closer. Will you be helping to keep yourself there? Notice that the woman in the picture does not have her feet tied, nor are the swords blocking her way. You will be free to go. The oppressor in your life may actually be real, but you must not give away your power. When you feel that it\u2019s time to move on, trust your inner voice."
},
"swords_9.png":{
Past:"The depth of mental anguish felt by the person in the Nine of Swords is beyond description. The carving on the bed shows the violence that led to the situation, and suggests that someone you love was involved in the battle. The swords on the wall indicate that you were not struck directly at this time. Sleepless nights, anxiety dreams, and worry plagued you: note that the person sits up, head in hands, crying alone in bed. This body language epitomizes guilt, depression, and despair. There was a need for comfort, emotional shelter, forgiveness, and healing.",
Present:"The depth of mental anguish felt by the person in the Nine of Swords is beyond description. The carving on the bed shows the violence that led to the current situation, and suggests that someone you love may have been involved in the battle. The swords on the wall indicate that you have not been struck directly at this time. Sleepless nights, anxiety dreams, and worry plague you: note that the person sits up, head in hands, crying alone in bed. This body language epitomizes guilt, depression, and despair. There is a need for comfort, emotional shelter, forgiveness, and healing.",
Future:"The depth of mental anguish felt by the person in the Nine of Swords is beyond description. The carving on the bed shows the violence that arises, and suggests that someone you love may be involved in the battle. The swords on the wall indicate that you will not be struck directly at this time. Sleepless nights, anxiety dreams, and worry will plague you: note that the person sits up, head in hands, crying alone in bed. This body language epitomizes guilt, depression, and despair. There will be a need for comfort, emotional shelter, forgiveness, and healing."
},
"swords_king.png":{
Past:"The King refers to you, or someone who strongly influenced your life in the situation in question, but does not have to be male. He was an authority figure who wore the yellow crown of mental energy. The butterfly on his throne is a symbol of his emergence from a chrysalis: he transformed into the confident King depicted on the card. He fought many psychological battles, and gained wisdom, hence his purple mantle. He listened carefully to all sides, basing his judgement on his own experiences, trying to make the fairest decision. The birds flying over him, symbols of Air, fly above it all. Their vantage point offers them an impartial view, just like that of the King. He sometimes appeared unapproachable, unfeeling, and cold because of his remote countenance. When you look at the root of the situation from this vantage point, what do you see?",
Present:"The King refers to you, or someone who strongly influences your life in the situation in question, but does not have to be male. He is an authority figure who wears the yellow crown of mental energy. The butterfly on his throne is a symbol of his emergence from a chrysalis: he transforms into the confident King depicted on the card. He has fought many psychological battles, and has gained wisdom, hence his purple mantle. He listens carefully to all sides, basing his judgement on his own experiences, trying to make the fairest decision. The birds flying over him, symbols of Air, fly above it all. Their vantage point offers them an impartial view, just like that of the King. He sometimes appears unapproachable, unfeeling, and cold because of his remote countenance. Apply his view to your current situation.",
Future:"The King refers to you, or someone who will strongly influence your life in the situation in question, but does not have to be male. He will be an authority figure who wears the yellow crown of mental energy. The butterfly on his throne is a symbol of his emergence from a chrysalis: he will transform into the confident King depicted on the card. He has fought many psychological battles, and has gained wisdom, hence his purple mantle. He will listen carefully to all sides, basing his judgement on his own experiences, trying to make the fairest decision. The birds flying over him, symbols of Air, fly above it all. Their vantage point offers them an impartial view, just like that of the King. He will sometimes appear unapproachable, unfeeling, and cold because of his remote countenance. Remember to apply his view to your situation."
},
"swords_knight.png":{
Past:"Frequently, this card refers to you, or someone who strongly influenced your life in the situation in question, but does not have to be male. The Knight of Swords came to the fight primed for battle, his sword waving a challenge to all comers. He always lead with his sword, then his head, then his heart. The mind of the person in question, like the Knight\u2019s, is swift and requires constant stimulation. The butterfly on his horse is a symbol of his emergence from a chrysalis: he rapidly transformed into the blazing Knight depicted on the card. He made a powerful impression, appearing suddenly, aggressively...but did his enthusiasm carry him through to the end, and did his high energy last?",
Present:"Frequently, this card refers to you, or someone who strongly influences your life in the situation in question, but does not have to be male. The Knight of Swords comes to the fight primed for battle, his sword waving a challenge to all comers. He leads with his sword, then his head, then his heart. The mind of the person in question, like the Knight\u2019s, is swift and requires constant stimulation. The butterfly on his horse is a symbol of his emergence from a chrysalis: he rapidly transforms into the blazing Knight depicted on the card. He makes a powerful impression, appearing suddenly, aggressively...but will his enthusiasm carry him through to the end, and will his high energy last?",
Future:"Frequently, this card refers to you, or someone who will strongly influence your life in the situation in question, but does not have to be male. The Knight of Swords will come to the fight primed for battle, his sword waving a challenge to all comers. He will lead with his sword, then his head, then his heart. The mind of the person in question, like the Knight\u2019s, is swift and will require constant stimulation. The butterfly on his horse is a symbol of his emergence from a chrysalis: he will rapidly transform into the blazing Knight depicted on the card. He will make a powerful impression, appearing suddenly, aggressively...but will his enthusiasm carry him through to the end, and will his high energy last?"
},
"swords_page.png":{
Past:"Frequently, the Page of Swords refers to you, or someone who strongly influenced your life in the situation in question, but does not have to be male. He sought higher ground, using his standpoint to master difficulties. He watched for trouble over his shoulder. In the card, the wind blows the trees and his hair, symbolizing changing circumstances, unpredictable behaviors, and wavering opinions at the root of the situation. Flexibility and adaptability were key.",Present:"Frequently, the Page of Swords refers to you, or someone who strongly influences your life in the situation in question, but does not have to be male. He seeks higher ground, using his standpoint to master difficulties. He watches for trouble over his shoulder. In the card, the wind blows the trees and his hair, symbolizing changing circumstances, unpredictable behaviors, and wavering opinions in the current situation. Flexibility and adaptability are key.",
Future:"Frequently, the Page of Swords refers to you, or someone who will strongly influence your life in the situation in question, but does not have to be male. He will seek higher ground, using his standpoint to master difficulties. He watches for trouble over his shoulder. In the card, the wind blows the trees and his hair, symbolizing changing circumstances, unpredictable behaviors, and wavering opinions that will compound the situation. Flexibility and adaptability will be key."
},"swords_queen.png":{
Past:"The Queen refers to you, or someone who strongly influenced your life in the situation in question, but does not have to be female. She holds the sword of truth upright. She faced reality, and while she endured many sorrows, she learned to accept the truth. The butterfly on her crown is a symbol of her emergence from a chrysalis: she transformed into the self-assured Queen depicted on the card. The tassel dangling from her wrist is like a freshly severed rope, which signifies her release from the bonds of confusion, doubt, and illusion. Like her, you saw clearly, and thought freely.",
Present:"The Queen refers to you, or someone who strongly influences your life in the situation in question, but does not have to be female. She holds the sword of truth upright. She has faced reality, and while she has endured many sorrows, she has learned to accept the truth. The butterfly on her crown is a symbol of her emergence from a chrysalis: she transforms into the self-assured Queen depicted on the card. The tassel dangling from her wrist is like a freshly severed rope, which signifies her release from the bonds of confusion, doubt, and illusion. Use her as your example: see clearly, and think freely.",
Future:"The Queen refers to you, or someone who will strongly influence your life in the situation in question, but does not have to be female. She holds the sword of truth upright. She faces reality, and while she endures many sorrows, she has learns to accept the truth. The butterfly on her crown is a symbol of her emergence from a chrysalis: she will transform into the self-assured Queen depicted on the card. The tassel dangling from her wrist is like a freshly severed rope, which signifies her release from the bonds of confusion, doubt, and illusion. You will use her as your example: see clearly, and think freely."
},
"trumps_10_the hermit.png":{
Past:'The Hermit in your past indicates that the root of your issue lies in a time when you sought guidance. This may have been your own "Higher Self" speaking to you, or advice given to you by a trusted friend, or a seasoned professional. You were wise to listen to the wisdom offered, and to your own gut feelings. Those who spoke from experience were able to give you some much- needed perspective, as they had been down the path you were following.',Present:"The Hermit signifies guidance. This may be your own \u201cHigher Self\u201d speaking to you, or it may be advice given to you by a trusted friend, or a seasoned professional. It is wise to listen to the wisdom offered, and to your own gut feelings, in the present situation. Those who speak from experience may be able to give you some much-needed perspective, as they have been down the path you are currently following. The Hermit can also indicate a need to withdraw from the outer world to focus on your innermost self.",
Future:"The Hermit in your future indicates that you will seek guidance. This may be your own \u201cHigher Self\u201d speaking to you, or it may be advice given to you by a trusted friend, or a seasoned professional. It is wise to listen to the wisdom that will be offered, and to your own gut feelings, in the situation. Those who speak from experience will be able to give you some much-needed perspective, as they have been down the path you will be following. The Hermit can also indicate a need to withdraw from the outer world to focus on your innermost self."
},
"trumps_11_wheel of fortune.png":{
Past:"The Wheel of Fortune in your past indicates that the root of your issue lies in a time when situations in your life were coming to a close, and new opportunities were coming to replace them. Major life decisions and milestones came and passed. Things you set in motion some time before were beginning to bear fruit. Seeds you planted then began sprouting when the Wheel came full circle again more recently. This indicates a time when you took a step back to examine the cause and effect of your situation, and adjusted your actions accordingly to produce a better outcome.",
Present:"The Wheel of Fortune indicates situations in your life that are coming to a close, as well as new opportunities coming to replace them. Major life decisions and milestones are coming, and some have just passed. Things you set in motion some time ago are beginning to bear fruit. Seeds you plant now will be sprouting when the Wheel comes full circle again. When you step back and examine the cause and effect of your present situation, you can adjust your actions accordingly to produce a better outcome.",
Future:"The Wheel of Fortune in your future indicates that you will see situations in your life that come to a close, as well as new opportunities that will come to replace them. Major life decisions and milestones will be arriving, and some will have just passed. Things you set in motion some time ago will begin to bear fruit. Seeds you plant at this time will be sprouting when the Wheel comes full circle again. When you step back and examine the cause and effect of your situation, you will be able to adjust your actions accordingly to produce a better outcome."
},
"trumps_12_justice.png":{
Past:"Justice in your past indicates that the root of your issue lies in a time when you realized that the actions of your past brought you to your present. In doing this, you realized how what you do influences who you become in the future. You accepted that your situation was one you helped create. In doing so, you cut through the illusion of events to the wisdom you could gain from them. The Justice card can signal that people got what they deserved.",Present:"Justice urges you to examine your past, and how the actions of your past have brought you to your present. In doing this, you realize how what you do right now will influence who you become in the future. You must accept that your present situation is one you helped create. In doing so, you can cut through the illusion of events to the wisdom you should be gaining from them. You can then begin to consciously take action to manifest better situations in your future. The Justice card often appears to signal that people are getting what they deserve. If the situation in question has legal ramifications, it can indicate a fair trial, a settlement, or winning in any general legal battle...the honest side will triumph.",
Future:"Justice in your future indicates that you will examine your past, and how the actions of your past have brought you to your present. In doing this, you will realize how what you do right now will influence who you become in the future. You will need to accept that your situation is one you helped create. In doing so, you will cut through the illusion of events to the wisdom you should be gaining from them. You can then begin to consciously take action to manifest better situations in your distant future. The Justice card often appears to signal that people will get what they deserve. If the situation in question has legal ramifications, it can indicate a fair trial, a settlement, or winning in any general legal battle...the honest side will triumph."
},
"trumps_13_the hanged man.png":{
Past:"The Hanged Man in your past indicates that the root of your issue lies in a time when your situation was improved by letting go. This may have involved a sacrifice of something you loved in favor of your best interest, or it may mean that your struggle to manipulate and control things made your situation worse. The action you should have taken in this case was to choose to be passive. If you relaxed and let events unfold, rather than second-guessing others and their motivations, you discovered the true meaning behind the scenario. The Hanged Man can indicate that you did the opposite of what you would typically do, or what was expected of you.",
Present:"The Hanged Man signifies that your situation may best be improved by letting go. This can involve a sacrifice of something you love in favor of your best interest, or it may mean that your struggle to manipulate and control things has made your situation worse. The action you should take in this case is to choose to be passive. When you relax and let events unfold, rather than second-guessing others and their motivations, you discover the true meaning behind the scenario. The Hanged Man can indicate that you should do the opposite of what you would typically do, or what would be expected of you.",
Future:"The Hanged Man in your future indicates that your situation will best be improved by letting go. This may involve a sacrifice of something you love in favor of your best interest, or it may mean that your struggle to manipulate and control things may make your situation worse. The action you should take in this case is to choose to be passive. If you relax and let events unfold, rather than second-guessing others and their motivations, you will discover the true meaning behind the scenario. The Hanged Man can indicate that you should do the opposite of what you would typically do, or what would be expected of you."
},
"trumps_14_death.png":{
Past:"Death in your past indicates that the root of your issue lies in a time of intense change, and most people do not welcome change. This may have been a chance to start over, a second chance in relationships, or a time of major growth. If you viewed this time with a negative outlook, Death can indicate the unexpected, and deep rooted fears of the unknown. If you accepted change as it came and grow from it, you released that which had gone before and got on with what was yet to come. Discoveries, opportunities, and new cycles awaited you.",
Present:"Death signifies intense change, and most people do not welcome change. In its most positive guise, Death heralds a chance to start over, a second chance in relationships, or a time of major growth. If viewed with a negative outlook, Death can indicate the unexpected, and deep rooted fears of the unknown. When you accept change as it comes and grow from it, you can release that which has gone before and get on with what is yet to come. Discoveries, opportunities, and new cycles await you. Rather than resisting out of habit, embrace them, and your worries will fade away.",
Future:"Death in your future indicates intense change, and most people do not welcome change. In its most positive guise, Death heralds a chance to start over, a second chance in relationships, or a time of major growth. If viewed with a negative outlook, Death can indicate the unexpected, and deep rooted fears of the unknown. If you accept change as it comes and grow from it, you can release that which has gone before and get on with what is yet to come. Discoveries, opportunities, and new cycles await you. Rather than resisting out of habit, remember to embrace them, and your worries will fade away."
},
"trumps_15_temperance.png":{
Past:"Temperance in your past indicates that the root of your issue lies in a time when there was a need for moderation. To bring things back into balance, you were required to seek common ground with those involved, and act calmly rather than defensively. You spoke your truth evenly, without too much anger (fire), without being too wishy-washy (water). Rather than taking off in an uncharted direction that would have taken you far off course, you followed the road through the center. It gave you plenty of choices to bear left or right when necessary, but kept you close to the safety of the well-worn path. Temperance can indicate a need to slow down, or simply to stop. This may have included indulgences, vices, and bad habits.",
Present:"Temperance indicates a need for moderation in your present situation. To bring things back into balance, you must seek common ground with those involved, and rather than react defensively, act calmly. Speak your truth evenly, without too much anger (fire), without being too wishy-washy (water). Rather than taking off in an uncharted direction that can take you far off course, follow the road through the center. It gives you plenty of choices to bear left or right when necessary, but keeps you close to the safety of the well-worn path. Temperance can be a warning to slow down, or simply to stop. This may include indulgences, vices, and bad habits. Temperance urges you to rethink and re-evaluate your position in the present situation, and reminds you to ground and center yourself.",
Future:"Temperance in your future indicates that there will be a need for moderation in your situation. To bring things back into balance, you will be required to seek common ground with those involved, and rather than react defensively, act calmly. Speak your truth evenly, without too much anger (fire), without being too wishy-washy (water). Rather than taking off in an uncharted direction that will take you far off course, follow the road through the center. It will give you plenty of choices to bear left or right when necessary, but keep you close to the safety of the well-worn path. Temperance can be a warning to slow down, or simply to stop. This may include indulgences, vices, and bad habits. Remember to rethink and re-evaluate your position, and to ground and center yourself."
},
"trumps_16_devil.png":{
Past:"When the Devil appears in your past, it indicates that the root of your issue lies in a time when pettiness, materialism, and base desires were rampant. In the Christian faiths, the Devil is the enemy. Like Lucifer, whose vanity and conceit cost him God\u2019s favor, the Devil in the Tarot can be a warning to the selfish and egotistical. Overall, the Devil in your past symbolizes a time when you took a long, hard look at your darker self. If you pushed it to the side and allowed it to fester in darkness, it only grew more grotesque, and erupted when you least expected, or when you just plain lost control. If you brought them, slowly and safely, into the light and integrated them into your personality safely, you broke your chains, and were set free.",
Present:"When the Devil appears in a reading, it can indicate pettiness, materialism, and base desires. In the Christian faiths, the Devil is the enemy. Like Lucifer, whose vanity and conceit cost him God\u2019s favor, the Devil in the Tarot can be a warning to the selfish and egotistical. Overall, the Devil is a long, hard look at our darker selves, and a reminder that if pushed to the side and allowed to fester in darkness, our dark sides only grow more grotesque, and erupt when we least expect them, or when we just plain lose control. If you fear that you have not fully accepted the parts of yourself you dislike, don\u2019t lock them away. Bring them, slowly and safely, into the light. It will break the chains, and set you free.",
Future:"When the Devil appears in your future, it can indicate pettiness, materialism, and base desires. In the Christian faiths, the Devil is the enemy. Like Lucifer, whose vanity and conceit cost him God\u2019s favor, the Devil in the Tarot can be a warning to the selfish and egotistical. Overall, the Devil indicates that you will need to take a long, hard look at your darker self, and a reminder that if pushed to the side and allowed to fester in darkness, your dark side will only grow more grotesque, and erupt when you least expect it, or when you just plain lose control. If you fear that you have not fully accepted the parts of yourself you dislike, don\u2019t lock them away. Bring them, slowly and safely, into the light. It will break the chains, and set you free."
},
"trumps_17_tower.png":{
Past:"When The Tower appears in your past, it indicates a time of turmoil. The phenomenon that \u201cbad things\u201d happen in threes, or other multiples, is a reality, and you may have felt the rug of life being pulled out from under your feet. Like the Tower, you felt you had been struck from out of nowhere. From this experience, you learned that sometimes, a fire is needed to clear out dead wood, and clear space for the fresh seedlings that will someday be a great forest. You came to the understanding that you only became stronger by surviving these trials.",
Present:"Right now, you may be experiencing a time of turmoil. The phenomenon that \u201cbad things\u201d happen in threes, or other multiples, is a reality, and you may feel the rug of life being pulled out from under your feet. Like the Tower, you feel you have been struck from out of nowhere. Sometimes, a fire is needed to clear out dead wood, and clear space for the fresh seedlings that will someday be a great forest. If you feel overwhelmed, remember that you can only become stronger by surviving these trials.",
Future:"When The Tower appears in your future, it can indicate a time of turmoil. The phenomenon that \u201cbad things\u201d happen in threes, or other multiples, is a reality, and you may soon feel the rug of life being pulled out from under your feet. Like the Tower, you will feel you have been struck from out of nowhere. Remember that sometimes, a fire is needed to clear out dead wood, and clear space for the fresh seedlings that will someday be a great forest. If you feel overwhelmed, remember that you can only become stronger by surviving these trials."
},
"trumps_18_the star.png":{
Past:"The Star in your past represents your hopes and dreams. This may indicate the moment that you realized what you wanted to become, or it may remind you of dreams you used to believe could be your future someday. At this time, you were close to the source within your mind and heart, and felt replenished by freeing your spirit. You allowed your true self to shine through. You immersed yourself in the things that brought you joy, and inner peace. If your situation indicates health issues, this is a card that indicates a time in your past spent replenishing and healing of the physical body as well.",
Present:"The Star represents your hopes and dreams. If you have ever wished that you could do meaningful work that you could actually enjoy, the Star indicates an opportunity. It is time for you to pursue your dream. Go to the source within your mind and heart, and replenish yourself by freeing your spirit. Allow your true self to shine through. Immerse yourself in the things that bring you joy, and inner peace. If your situation indicates health issues, this is a card that indicates a replenishing and healing of the physical body as well.",
Future:"The Star in your future represents your hopes and dreams. If you have ever wished that you could do meaningful work that you could actually enjoy, the Star indicates an opportunity on the horizon. It will be time for you to pursue your dream. Strive to go to the source within your mind and heart, and replenish yourself by freeing your spirit, allowing your true self to shine through. Remember to immerse yourself in the things that bring you joy, and inner peace. If your situation indicates health issues, this is a card that indicates a replenishing and healing of the physical body as well."
},
"trumps_19_the moon.png":{
Past:"When the Moon appears in your past, it indicates a time when things were not as they seemed. Deception of one\u2019s self, or from another, is at the root of your present situation. It was necessary for you to use extreme caution when dealing with others. New information came to you, possibly in dreams or through a vision. In any case, when the truth was exposed, you were forced to deal with it. If you accepted the darker, wilder side, it brought you peace;
 denial only brought chaos.",
Present:"When the Moon appears in your present, things are not as they seem. Deception of one\u2019s self, or from another, is strongly indicated. Extreme caution when dealing with others is advised. New information comes to you, possibly in dreams or through a vision. In any case, when the truth is exposed, it must be dealt with. Accepting the darker, wilder side can bring peace;
 denial only brings chaos.",Future:"When the Moon appears in your future, it indicates a time to come when things will not be as they seem. Deception of one\u2019s self, or from another, is strongly indicated. You should us extreme caution when dealing with others. New information will come to you, possibly in dreams or through a vision. In any case, when the truth is exposed, it will need to be dealt with. Accepting the darker, wilder side will bring peace;
 denial can only bring chaos."
},
"trumps_1_the fool.png":{
Past:"The Fool in your past indicates that the root of your issue lies in a time when you needed to look at your situation with optimism. You had to make a leap of faith, taking only the baggage that benefitted you, with the ultimate trust that you would make it alright. You went beyond your boundaries, and worked past your fears. From this experience, you learned to believe that anything is possible.",Present:"The real message here is one of optimism. You must make a leap of faith, taking only the baggage that benefits you, with the ultimate trust that you will make it alright. The Fool encourages you to go beyond your boundaries, to work past your fears, and to believe that anything is possible.",
Future:"The Fool in your future indicates that there will come a time when you will need to look at your situation with optimism. You will be required to make a leap of faith, taking only the baggage that benefits you, with the ultimate trust that you will make it alright. The Fool will encourage you to go beyond your boundaries, to work past your fears, and to believe that anything is possible."
},"trumps_20_the sun.png":{
Past:"The Sun in your past signals a personal rebirth. It indicates a time when you felt light returning to your life. Obstacles were surmounted, filling you with a new sense of happiness. This card can indicate that some money problems that were solved. The wealth you experienced may have been a new relationship, a new career, or a new feeling of health after a bout with illness. The Sun can also indicate a time when you received a proposal of marriage. Overall, this card indicates a time when you experienced pure joy.",
Present:"The Sun signals a personal rebirth. You may feel that light is finally returning to your life. Obstacles have been surmounted, filling you with a new sense of happiness. This card can indicate that some money problems are being solved. The wealth you experience may also be attributed to a new relationship, a new career, or a new feeling of health after a bout with illness. If you are currently in a committed relationship, The Sun can indicate a proposal of marriage. Overall, this card is like the welcome calm after a storm, and indicates a time of pure joy.",
Future:"The Sun in your future signals a personal rebirth. You will feel that light is finally returning to your life. Obstacles will be surmounted, filling you with a new sense of happiness. This card can indicate that some money problems will be solved. The wealth you will experience may also be attributed to a new relationship, a new career, or a new feeling of health after a bout with illness. If you are currently in a committed relationship, The Sun can indicate a proposal of marriage on the horizon. Overall, this card is like the welcome calm after a storm, and indicates a time of pure joy that is yet to come."
},
"trumps_21_judgement.png":{
Past:"Judgement in your past denotes a milestone in the development of your soul. It recalls a time in your past when you walked through fire, and came out of it transformed, and renewed. You were liberated from your past, and this card marks your awareness of this freedom. Acknowledging that you reached this point and releasing any leftover negative reminders from the \u201cold\u201d you were the final steps in the process.",Present:"Judgement denotes a milestone in the development of your soul. You have walked through fire, and come out of it transformed, and renewed. You are now liberated from your past, and this card marks your awareness of this freedom. Now is a good time to make the change complete. You may want to honor and mark your change in some way, major or minor. Acknowledging that you have reached this point and releasing any leftover negative reminders from the \u201cold\u201d you are the final steps in the process.",
Future:"Judgement in your future denotes a milestone in the development of your soul. You will walk through fire, and come out of it transformed, and renewed. It indicates a time in the future when you will be liberated from your past, and marks your awareness of this freedom. This will be a good time to make the change complete. You may want to honor and mark your change in some way, major or minor. Acknowledging when you reach this point and releasing any leftover negative reminders from the \u201cold\u201d you will be the final steps in the process."
},
"trumps_22_the world.png":{
Past:"The World in your past indicates unlimited potential put into experienced hands: the opportunity of a lifetime. Its image literally states \u201cthe sky\u2019s the limit\u201d. This is a time in your past when you got the chance you had been waiting for. You had the tools to accomplish your goal, and the door was open. The World is a card of action. Of all the Major Arcana, only the first (The Fool) and the last (The World) show movement. While The Fool is like the dawn of creation and its promise, the World is like the hallmark of self-actualization. This was a time when you felt that the blessings you had to be thankful for were as limitless as the cosmos this card represents.",
Present:"The World is a card of unlimited potential put into experienced hands: the opportunity of a lifetime. Its image literally states \u201cthe sky\u2019s the limit\u201d. If you have been waiting for your chance, this is IT. You have the tools to accomplish your goal, and the door is open. The World is a card of action. Of all the Major Arcana, only the first (The Fool) and the last (The World) show movement. While The Fool is like the dawn of creation and its promise, the World is like the hallmark of self-actualization. The benefits indicated by this card are truly as limitless as the cosmos it represents.",
Future:"The World in your future indicates unlimited potential put into experienced hands: the opportunity of a lifetime. Its image literally states \u201cthe sky\u2019s the limit\u201d. If you have been waiting for your chance, this will be IT. You will have the tools to accomplish your goal, and the door will be open. The World is a card of action. Of all the Major Arcana, only the first (The Fool) and the last (The World) show movement. While The Fool is like the dawn of creation and its promise, the World is like the hallmark of self-actualization. The benefits in store for you are truly as limitless as the cosmos this card represents."
},
"trumps_2_the magician.png":{
Past:"The Magician in your past indicates that the root of your issue is in your awareness: watch what you bring into your life as well as what you give to others. You have to walk your talk: decide what you want and take action to make your dreams a reality. You alone have the power within you\u2014you need only to concentrate on channeling it to your best advantage.",Present:"The Magician\u2019s lesson is awareness: watch what you bring into your life as well as what you give to others. You have to walk your talk: decide what you want and take action to make your dreams a reality. You alone have the power within you\u2014you need only to concentrate on channeling it to your best advantage.",
Future:"The Magician in your future indicates a need for awareness: watch what you bring into your life as well as what you give to others. You have to walk your talk: decide what you want and take action to make your dreams a reality. You alone have the power within you\u2014you need only to concentrate on channeling it to your best advantage."
},"trumps_3_the high priestess.png":{
Past:"The High Priestess in your past indicates that the root of your issue is in your search for more esoteric knowledge, when you experienced a spiritual wakening. The attainment of such wisdom required discipline. She also indicates that you looked for the subtle meanings beyond everyday events. You learned to listen to your inner voice to hear the truth that lies beyond the shallow, mundane world, and trusted your instincts.",
Present:"The High Priestess indicates that you are seeking more esoteric knowledge, experiencing a spiritual awakening. The attainment of such wisdom requires discipline. She also reminds you to look for the subtle meanings beyond everyday events. You must listen to your inner voice to hear the truth that lies beyond the shallow, mundane world. Trust your instincts.",Future:"The High Priestess in your future indicates that you will seek more esoteric knowledge, and experience a spiritual awakening. The attainment of such wisdom will require discipline. She also advises you to look for the subtle meanings beyond everyday events. You must listen to your inner voice to hear the truth that lies beyond the shallow, mundane world. Remember to trust your instincts."
},
"trumps_4_the empress.png":{
Past:"The Empress in your past indicates that the root of your issue lies in a time when you were required to use loving, caring ways to accomplish your goals without losing your power. You had to put your heart and soul into your undertakings, and cultivated your talents, but retained your control over the situation. You did not let yourself become either too easily swayed or too inflexible. Above all, you knew you were the best barometer of what was right for you. From this experience, you learned to use your judgement.",
Present:"The Empress teaches you to use loving, caring ways to accomplish your goals without losing your power. You must put your heart and soul into your undertakings, and cultivate your talents, but retain your control over the situation. Do not let yourself become either too easily swayed or too inflexible. Above all, you are the best barometer of what is right for you. Use your judgement.",Future:"The Empress in your future indicates that you will use loving, caring ways to accomplish your goals without losing your power. You will be required to put your heart and soul into your undertakings, and cultivate your talents, but retain your control over the situation. Do not let yourself become either too easily swayed or too inflexible. Above all, you will be the best barometer of what is right for you. Remember to use your judgement."
},
"trumps_5_the emperor.png":{
Past:"The Emperor in your past indicates that the root of your issue lies in a time when you had to rely on reason and logic to tackle the situation. To gain control, you had to exhibit responsibility, maturity, and other leadership capabilities. This may have caused you to review your strategy, examine your options, consider your actions, and make sure they were in line with your personal code of ethics.",Present:"The Emperor teaches you to rely on reason and logic to tackle the situation. To gain control, you must exhibit responsibility, maturity, and other leadership capabilities. This is a good time to review your strategy, examine your options, consider your actions, and make sure they are in line with your personal code of ethics.",
Future:"The Emperor in your future indicates that you will rely on reason and logic to tackle the situation. To gain control, you must exhibit responsibility, maturity, and other leadership capabilities. This will be a good time to review your strategy, examine your options, consider your actions, and make sure they are in line with your personal code of ethics."
},"trumps_6_the hierophant.png":{
Past:"If your situation involves your career, the Hierophant in your past indicates that the root of your issue lies in a time when you were employed in a large corporation with strict requirements and expectations, or possibly a time when you were in a strict school environment. The Hierophant symbolizes a knowledge of rules, regulations, customs, and the acceptable methods used in the situation - but does not restrict you to those traditional answers. You may have had to go outside of the standards when it was in your own best interest to do so.",
Present:"If your situation involves your career, the Hierophant indicates employment in a large corporation with strict requirements and expectations. The Hierophant symbolizes a knowledge of rules, regulations, customs, and the acceptable methods used in the situation - but does not restrict you to those traditional answers. You may have to go outside of the standards when it is in your own best interest to do so.",Future:"If your situation involves your career, the Hierophant in your future indicates that you will seek employment in a large corporation with strict requirements and expectations. The Hierophant symbolizes a knowledge of rules, regulations, customs, and the acceptable methods used in the situation\u2014but does not restrict you to those traditional answers. You may have to go outside of the standards when it will be in your own best interest to do so."
},
"trumps_7_the lovers.png":{
Past:"The Lovers in your past indicates that the root of your issue lies in a time when love was playing a crucial role in your life. The Lovers card symbolizes relationships, and harmonious interaction\u2014both within the self and without. A decision weighed heavily on your mind. The angel in the card is thought to be Raphael, bringing healing to the situation. There was a need to mend fences, or heal yourself from a relationship that could not be salvaged.",Present:"The Lovers card symbolizes relationships, and harmonious interaction - both within the self and without. Love is playing a crucial role in your life right now, and a decision may be weighing heavily on your mind. The angel is thought to be Raphael, bringing healing to the situation. This symbolizes a need to mend fences, or heal yourself from a relationship that cannot be salvaged. Look to your heart, and decide what it is you truly desire\u2014what you need to make yourself whole.",
Future:"The Lovers symbolizes relationships, and harmonious interaction\u2014both within the self and without. The Lovers card in your future indicates that love will be playing a crucial role in your life, and a decision will weigh heavily on your mind. The angel is thought to be Raphael, bringing healing to the situation. This symbolizes a need to mend fences, or heal yourself from a relationship that you will not be able to salvage. Look to your heart, and decide what it is you truly desire - what you will need to make yourself whole."
},
"trumps_8_the chariot.png":{
Past:"The Chariot in your past indicates that the root of your issue lies in a time when you celebrated victory over the extremes in your life through balance, self- control, and the enforcement of your True Will. This was a time of success in the battle against old patterns and vices. By grounding and centering yourself, you can got a handle on your situation. When you mentally took the reins, you utilized the power of your mind to chart the course to your goals.",Present:"The Chariot denotes victory over the extremes in your life through balance, self-control, and the enforcement of your True Will. It can indicate success in the battle against old patterns and vices. By grounding and centering yourself, you can get a handle on your situation. Mentally take the reins. Utilizing the power of your mind, you can chart the course to your goals.",
Future:"The Chariot in your future indicates that you will celebrate victory over the extremes in your life through balance, self-control, and the enforcement of your True Will. It can indicate success in the battle against old patterns and vices. By grounding and centering yourself, you will get a handle on your situation. Remember to mentally take the reins. Utilizing the power of your mind, you will successfully chart the course to your goals."
},"trumps_9_strength.png":{
Past:"The Strength card in your past indicates that the root of your issue lies in a time when you got control over your anger through an understanding of where it comes from. You may recall a time when you had to change your approach to difficulties and issues with others as well. If you were able to understand and accept the more negative aspects of yourself and others, your situation was managed more effectively, and with more beneficial results for everyone involved.",
Present:"The Strength card encourages you to get control over your anger through an understanding of where it comes from. This card can indicate a need to change your approach to difficulties and issues with others as well. By seeking first to understand and accept the more negative aspects of yourself and others, your situation can be managed more effectively, and with more beneficial results for everyone involved.",Future:"The Strength card in your future indicates that you will get control over your anger through an understanding of where it comes from. You may need to change your approach to difficulties and issues with others as well. By seeking first to understand and accept the more negative aspects of yourself and others, your situation will be managed more effectively, and with more beneficial results for everyone involved."
},
"wands_10.png":{
Past:"Depicting a person over-burdened by a heavy load, the Ten of Wands indicates that you had a lot of irons in the fire\u2014and got burned! You may have overextended yourself. Though you typically enjoy being busy, it would have been wise to delegate when possible to reduce your stress, giving you more time to enjoy a taste of freedom.",Present:"Depicting a person over-burdened by a heavy load, the Ten of Wands indicates that you have a lot of irons in the fire\u2014be careful not to get burned! You may be overextending yourself. Though you typically enjoy being busy, it may be time to delegate if possible to reduce your stress and give you more time to enjoy a taste of freedom. Choose your challenges wisely, and you will be able to give more of yourself to them.",
Future:"Depicting a person over-burdened by a heavy load, the Ten of Wands indicates that you will have a lot of irons in the fire\u2014be careful not to get burned! You may overextend yourself. Though you typically enjoy being busy, there will come a time to delegate if possible to reduce your stress and give you more time to enjoy a taste of freedom. Choose your challenges wisely, and you will be able to give more of yourself to them."
},"wands_1_ace.png":{
Past:"All that is best in the suit of Wands is embodied in the Ace: the power of Will, desire, sexuality, and vitality were abundant at this time. Just as the leaves burst forth with such force that they are seen falling from the Wand, your energy brought forth many fertile beginnings. This card symbolizes the healthy, positive outlook that was held in the past. Great things were indicated.",
Present:"All that is best in the suit of Wands is embodied in the Ace: the power of Will, desire, sexuality, and vitality are abundant at this time. Just as the leaves burst forth with such force that they are seen falling from the Wand, your energy brings forth many fertile beginnings. This card symbolizes the healthy, positive outlook that should be held in the present situation. Great things are indicated.",Future:"All that is best in the suit of Wands is embodied in the Ace: the power of Will, desire, sexuality, and vitality will be abundant in the future. Just as the leaves burst forth with such force that they are seen falling from the Wand, your energy will bring forth many fertile beginnings. This card symbolizes the healthy, positive outlook that should be held. Great things are indicated."
},
"wands_2.png":{
Past:"The Two of Wands represents opportunity, especially in business. You laid the foundation for a new venture. You had already achieved some success, indicated by the wand fastened securely to the castle wall. Also note the lilies of purity balanced by the red roses of desire. This shows the balance with which you were approaching your goal. The wand in one hand represents your undertaking and the globe in the other suggests the tremendous potential for success. The character in the image, looking out to sea, suggests trade and could indicate strong partnerships and alliances. You were in the early stages of a prosperous enterprise.",
Present:"The Two of Wands represents opportunity, especially in business. Perhaps you are in the process of laying the foundation for a new venture. You have achieved some success, indicated by the wand fastened securely to the castle wall. Also note the lilies of purity balanced by the red roses of desire. This shows the balance with which you approach your goal. The wand in one hand represents your undertaking and the globe in the other suggests the tremendous potential for success. The character in the image, looking out to sea, suggests trade and could indicate strong partnerships and alliances. You are in the early stages of a prosperous enterprise.",
Future:"The Two of Wands represents opportunity, especially in business. You may soon be laying the foundation for a new venture. You have already achieved some success, indicated by the wand fastened securely to the castle wall. Also note the lilies of purity balanced by the red roses of desire. This shows the balance with which you will approach your goal. The wand in one hand represents your undertaking and the globe in the other suggests the tremendous potential for success. The character in the image, looking out to sea, suggests trade and could indicate strong partnerships and alliances. You will soon be in the early stages of a prosperous enterprise."
},
"wands_3.png":{
Past:"The person depicted in the Three of Wands sent his ships out, but stayed behind to \u201chold the fort\u201d. This card can indicate the desire to maintain existing relationships while testing the waters of new ones. In business terms, this is job hunting while you are still gainfully employed;
 in matters of love, this can indicate the desire to have an affair. Ponder the needs you were looking to fill with whatever you sought.",Present:"The person depicted in the Three of Wands sends his ships out, staying behind to \u201chold the fort\u201d. This card can indicate the desire to maintain existing relationships while testing the waters of new ones. In business terms, this is job hunting while you are still gainfully employed;
 in matters of love, this can indicate the desire to have an affair. Ponder the needs you are looking to fill with whatever you are seeking.",
Future:"The person depicted in the Three of Wands will send his ships out, staying behind to \u201chold the fort\u201d. This card can indicate the desire to maintain existing relationships while testing the waters of new ones. In business terms, this is job hunting while you are still gainfully employed;
 in matters of love, this can indicate the desire to have an affair. Ponder the needs you would fill with whatever you seek."
},"wands_4.png":{
Past:"The successful completion of projects is indicated by the Four of Wands. The garland hanging from the four wands suggests that your goals were achieved. The castle represents the solidity and splendor of what you created. The characters in the image hold the harvest of their efforts high in the air in celebration of their success. You enjoyed the well-earned fruits of completion.",
Present:"The successful completion of projects is indicated by the Four of Wands. The garland hanging from the four wands suggests that your goals were recently achieved. The castle represents the solidity and splendor of what you have created. The characters in the image hold the harvest of their efforts high in the air in celebration of their success. Enjoy the well-earned fruits of completion.",Future:"The successful completion of projects is indicated by the Four of Wands. The garland hanging from the four wands suggests that your goals will soon be achieved. The castle represents the solidity and splendor of what you will create. The characters in the image hold the harvest of their efforts high in the air in celebration of their success. You should soon enjoy the well-earned fruits of completion."
},
"wands_5.png":{
Past:"Healthy competition is indicated by the Five of Wands. Notice that nobody in the picture is causing harm to another. They are all simply vying for position. This card indicates that you were in the position for success in business or in the workplace, but that competition slowed you down. You may have spent too much time on the weaknesses of others, rather than amplifying your own strengths and good qualities.",Present:"Healthy competition is indicated by the Five of Wands. Notice that nobody in the picture is causing harm to another. They are all simply vying for position. This card indicates that you could be in the position for success in business or in the workplace, but that competition could be slowing you down. Are you spending too much time on the weaknesses of others, rather than amplifying your own strengths and good qualities? Competition can often be good and force you to perform at your best level, but don't let it become an obsession for its own sake.",
Future:"Healthy competition is indicated by the Five of Wands. Notice that nobody in the picture is causing harm to another. They are all simply vying for position. This card indicates that you will be in the position for success in business or in the workplace, but that competition could slow you down. Don't spend too much time on the weaknesses of others, rather than amplifying your own strengths and good qualities. Competition can often be good and force you to perform at your best level, but don't let it become an obsession for its own sake."
},
"wands_6.png":{
Past:"Some congratulations were in order! You were crowned with the wreath of victory on some level, and while the end was not in sight, you still rode high on your achievement. Your belief in yourself was renewed, and others were inspired by your success. Note how the crowd in the card seems to line the street as the man rides through them on his horse: those around you supported your efforts, and celebrated your triumph with you.",Present:"Some congratulations are in order when this card appears! You are being crowned with the wreath of victory on some level, and while the end is not here yet, you are still riding high on your achievement. Your belief in yourself is renewed, and others are inspired by your success. Note how the crowd in the card seems to line the street as the man rides through them on his horse: those around you support your efforts, and celebrate your triumph with you. Take a bow!",
Future:"Some congratulations will be in order! You will be crowned with the wreath of victory on some level, and while the end will be a while in coming, you will still ride high on your achievement. Your belief in yourself will be renewed, and others will be inspired by your success. Note how the crowd in the card seems to line the street as the man rides through them on his horse: those around you will support your efforts, and celebrate your triumph with you. Remember to take a bow!"
},"wands_7.png":{
Past:"The Seven of Wands is a card of defense and confrontation. You were forced to face a conflict head on. You were cornered and had no choice but to confront the source of the turmoil. While you were successful and respected, there were those around you who were seeking to knock you off your throne of position. Your only choices were to forfeit what you worked for or to fight. Wands represent passion and fire and these are what you felt for your position and what you accomplished. This card indicates that you used your vantage point at the top of the mountain to strategically plot your success. This was not a time for compromise. You adhered to your deeply held beliefs, and that was how you succeeded in the battle, allowing yourself some time to relax.",
Present:"The Seven of Wands is a card of defense and confrontation. You have been forced to face a conflict head on. You are cornered and have no choice but to confront the source of the present turmoil. While you are successful and respected, there are those around you who would seek to knock you off your throne of position. Your only choices are to forfeit what you've worked for or to fight. Wands represent passion and fire and these are what you feel for your position and what you've accomplished. Use your vantage point at the top of the mountain to strategically plot your next move. This is not a time for compromise. You must adhere to your deeply held beliefs if you want to succeed in the battle.",
Future:"The Seven of Wands is a card of defense and confrontation. You will soon be forced to face a conflict head on. You will be cornered and will have no choice but to confront the source of the turmoil. While you are successful and respected, there are those around you who would seek to knock you off your throne of position. Your only choices will be to forfeit what you've worked for or to fight. Wands represent passion and fire and these are what you feel for your position and what you've accomplished. Use your vantage point at the top of the mountain to strategically plot your next move. This will not be a time for compromise. You must adhere to your deeply held beliefs if you want to succeed in the battle."
},
"wands_8.png":{
Past:"Swiftness, closure, and the end of opposition are symbolized by the Eight of Wands. The wands pointing downward, toward the lush green earth, shows that you reached your destination successfully. Sometimes this card can be quite literal, indicating that you completed a trip by air. However, most often it signifies successful and speedy completion of a goal.",Present:"Swiftness, closure, and the end of opposition are symbolized by the Eight of Wands. The wands pointing downward, toward the lush green earth, shows you reaching your destination successfully. Sometimes this card can be quite literal, indicating that are completing a trip by air. However, most often it signifies the successful and speedy completion of a goal.",
Future:"Swiftness, closure, and the end of opposition are symbolized by the Eight of Wands. The wands pointing downward, toward the lush green earth, shows that you will soon reach your destination successfully. Sometimes this card can be quite literal, indicating that you will soon take and complete a trip by air. However, most often it signifies successful and speedy completion of a goal."
},"wands_9.png":{
Past:"The Nine of Wands indicates a pause, a time to \u201cwait and see,\u201d that is at the root of your present situation. You have seen many battles relating to your situation, and you have fought hard. Like the man in the card whose head is bandaged but unbowed, your Will remained intact. These conflicts have strengthened you, but they have hardened you, making you better able to weather life's struggles, but at what price? Make a note of your defenses and when they were triggered...they may have made you seem unapproachable. Someone was trying to earn your trust, which has been hard won at best. You may have seen trouble where there wasn't any.",
Present:"The Nine of Wands indicates a pause, a time to \u201cwait and see.\u201d You have seen many battles relating to your situation, and you have fought hard. Like the man in the card whose head is bandaged but unbowed, your Will shall remain intact. These conflicts have strengthened you, but they have hardened you, making you better able to weather life's struggles, but at what price? Be aware of your defenses and when they are triggered...they may make you seem unapproachable. Someone will try to earn your trust, which is hard won at best. Don't pick fights, or see trouble where there isn't any;
 you can keep your thick skin, but don't build walls. In the end, you will only block yourself if you do.",
Future:"The Nine of Wands indicates a pause, a time to \u201cwait and see.\u201d You have seen many battles relating to your situation, and you have fought hard. Like the man in the card whose head is bandaged but unbowed, your Will remained intact. These conflicts have strengthened you, but they have hardened you, making you better able to weather life's struggles, but at what price? Make a note of your defenses and when they were triggered...they may have made you seem unapproachable. Someone was trying to earn your trust, which has been hard won at best. You may have seen trouble where there wasn't any."
},
"wands_king.png":{
Past:"The King refers to you, or someone who strongly influenced your life in the situation in question, but does not have to be male. The King's throne bears the totems of the element of Fire: the salamander and the lion. His command of this element, which signifies the Will, is further supported visually by the tiny lizard at his feet. This person was a strong-minded individual, sometimes manipulating others through his Will. This forthright person was honest, fiery, and optimistic, and may have felt like a natural leader. This energy could have been better channelled away from others and into the pursuit of long term goals, especially career-oriented ones.",
Present:"The King refers to you, or someone who strongly influences your life in the situation in question, but does not have to be male. The King's throne bears the totems of the element of Fire: the salamander and the lion. His command of this element, which signifies the Will, is further supported visually by the tiny lizard at his feet. He is a strong-minded individual, sometimes manipulating others through his Will. This forthright person is honest, fiery, and optimistic, and may feel like a natural leader. This energy could be better channelled away from others and into the pursuit of long term goals, especially career-oriented ones.",
Future:"The King refers to you, or someone who will strongly influence your life in the situation in question, but does not have to be male. The King's throne bears the totems of the element of Fire: the salamander and the lion. His command of this element, which signifies the Will, is further supported visually by the tiny lizard at his feet. He appears as a strong-minded individual, sometimes manipulating others through his Will. This forthright person will be honest, fiery, and optimistic, and may feel like a natural leader. This energy should be channelled away from others and into the pursuit of long term goals, especially career-oriented ones."
},
"wands_knight.png":{
Past:"Frequently, this card refers to you, or someone who strongly influenced your life in the situation in question, but does not have to be male. When you see the expression on his face, you know the Knight of Wands is an aggressive person, full of eagerness. He bears the totem of the element of Fire, the salamander, on his tunic. Even his horse is rearing up, raring to go. The energy of this card is that of action and movement. You, or one close to you, got caught up in the situation, and didn't take time to think things through before acting.",
Present:"Frequently, this card refers to you, or someone who strongly influences your life in the situation, but does not have to be male. When you see the expression on his face, you know the Knight of Wands is an aggressive person, full of eagerness. He bears the totem of the element of Fire, the salamander, on his tunic. Even his horse is rearing up, raring to go. The energy of this card is that of action and movement. Harness this energy, but remember to \u201cground\u201d yourself. You must think clearly to accomplish your goals. Don't get caught up in the situation: take time to think things through before you act.",
Future:"Frequently, this card refers to you, or someone who will strongly influence your life in the situation, but does not have to be male. When you see the expression on his face, you know the Knight of Wands is an aggressive person, full of eagerness. He bears the totem of the element of Fire, the salamander, on his tunic. Even his horse is rearing up, raring to go. The energy of this card is that of action and movement. You can harness this energy, but remember to \u201cground\u201d yourself. You must think clearly to accomplish your goals. Don't get caught up in the situation: take time to think things through before you act."
},
"wands_page.png":{
Past:"Frequently, this card refers to you, or someone who strongly influenced your life in the situation, but does not have to be male. The Page of Wands indicates the beginning of a project, relationship, or path in your past. It can also indicate a lack of confidence in a new situation. This may have been expressed through indecision, confusion, or even \u201ccold feet\u201d. Examine your reasons for resisting a commitment to the that situation, and confront the issues that were raised by reflecting on the feelings, hopes, and fears it evoked.",
Present:"Frequently, this card refers to you, or someone who strongly influences your life in the situation, but does not have to be male. The Page of Wands indicates the beginning of a project, relationship, or path. It can also indicate a lack of confidence in the new situation. This can be expressed through indecision, confusion, or even \u201ccold feet\u201d. Examine your reasons for resisting a commitment to the new situation, and confront the issues raised by reflecting on the feelings, hopes, and fears it evokes.",
Future:"Frequently, this card refers to you, or someone who will strongly influence your life in the situation, but does not have to be male. The Page of Wands indicates the beginning of a project, relationship, or path. It can also indicate that you will lack confidence in the new situation. This may be expressed through indecision, confusion, or even \u201ccold feet\u201d. Examine your reasons for resisting a commitment to a new situation you will encounter, and confront the issues raised by reflecting on the feelings, hopes, and fears it will evoke."
},
"wands_queen.png":{
Past:"The receptive aspect of Fire, the Queen refers to you, or someone who strongly influenced your life in the situation in question, but does not have to be female. In the card, the black cat at the Queen's feet can signify a guardian. Someone was watching out for you, or one close to you. Her throne is adorned with Lions, totems of Fire, symbols of royalty, and traditionally seen as fierce guardians. The Queen herself is full of passion. Her parted legs signify her intense desires and strong sexual energy. If this energy was lacking in your life, you may have felt stagnant, bored, or hopeless. If it was abundant, you may have experienced a time of great pleasure and joy. Just as the sunflower depicted on the card always turns toward the light, the Queen of Wands seeks the positive. She shows a real lust for life. Did you?",
Present:"The receptive aspect of Fire, the Queen refers to you, or someone who strongly influences your life in the situation in question, but does not have to be female. In the card, the black cat at the Queen's feet can signify a guardian. Someone is watching out for you, or one close to you. Her throne is adorned with Lions, totems of Fire, symbols of royalty, and traditionally seen as fierce guardians. The Queen herself is full of passion. Her parted legs signify her intense desires and strong sexual energy. If this energy is lacking in your life, you may feel stagnant, bored, or hopeless. If it is abundant, you may be experiencing a time of great pleasure and joy. Just as the sunflower depicted on the card always turns toward the light, the Queen of Wands seeks the positive. She shows a real lust for life. Do you?",
Future:"The receptive aspect of Fire, the Queen refers to you, or someone who will strongly influence your life in the situation in question, but does not have to be female. In the card, the black cat at the Queen's feet can signify a guardian. Someone will be watching out for you, or one close to you. Her throne is adorned with Lions, totems of Fire, symbols of royalty, and traditionally seen as fierce guardians. The Queen herself is full of passion. Her parted legs signify her intense desires and strong sexual energy. If this energy is not found in your life, you will feel stagnant, bored, or hopeless. If it is pursued, you may experience a time of great pleasure and joy. Just as the sunflower depicted on the card always turns toward the light, the Queen of Wands seeks the positive. She shows a real lust for life. Will you?"
}
},
_UI_SPRITES={
frames:{
"button.png":{
frame:{
x:254,y:0,w:125,h:49
},spriteSourceSize:{
x:0,y:0,w:125,h:49
},sourceSize:{
w:125,h:49
}
},"candle.png":{
frame:{
x:406,y:0,w:120,h:140
},spriteSourceSize:{
x:0,y:0,w:120,h:140
},sourceSize:{
w:120,h:140
}
},"left hand.png":{
frame:{
x:203,y:98,w:202,h:448
},spriteSourceSize:{
x:0,y:0,w:202,h:448
},sourceSize:{
w:202,h:448
}
},"main menu.png":{
frame:{
x:314,y:50,w:29,h:29
},spriteSourceSize:{
x:0,y:0,w:29,h:29
},sourceSize:{
w:29,h:29
}
},"right hand.png":{
frame:{
x:0,y:98,w:202,h:448
},
spriteSourceSize:{
x:0,y:0,w:202,h:448
},sourceSize:{
w:202,h:448
}
},"sound off.png":{
frame:{
x:254,y:50,w:29,h:29
},spriteSourceSize:{
x:0,y:0,w:29,h:29
},sourceSize:{
w:29,h:29
}
},"sound on.png":{
frame:{
x:284,y:50,w:29,h:29
},spriteSourceSize:{
x:0,y:0,w:29,h:29
},sourceSize:{
w:29,h:29
}
},"title.png":{
frame:{
x:0,y:0,w:253,h:97
},spriteSourceSize:{
x:0,y:0,w:253,h:102
},sourceSize:{
w:253,h:102
}
}
},meta:{
image:"media/game/graphics/sprites/ui.png",size:{
w:527,h:547
},scale:"1"
}
},_COLORS={
red:"rgba(255,0,0,1)",redAlpha50:"rgba(255,0,0,0.50)",
turq:"rgba(0,255,255,1)",turqAlpha50:"rgba(0,255,255,0.5)",yellow:"rgba(255,255,0,1)",yellowAlpha50:"rgba(255,255,0,5)",green:"rgba(0,128,0,1)",lightgreen:"rgba(0,255,0,1)",black:"rgba(0,0,0,1)",WHITE:"rgba(255,255,255,1)",whiteAlpha25:"rgba(255,255,255,0.25)",blue:"rgba(0,0,255,1)",blueAlpha50:"rgba(0,0,255,0.5)",gold:"rgba(255,215,0,1)",yellowAlpha50:"rgba(255,255,0,0.5)",orange:"rgba(255,146,0,1)",FPS:"#33FF33",preload:"rgba(0,0,0,1)",tapToStart:"rgb(182,242,120)",titleBackground:"rgba(28,54,51,0.75)",
title:"rgba(248,248,224,0.9)",slotName:"rgba(55,135,124,1)",cardName:"rgba(182,242,120,1)",cardDescription:"rgba(255,255,255,1)",greyOptions:"rgba(56,46,38,1)",shineOptions:"rgba(199,209,217,0.5)",buttonBackground:"rgba(72,87,55,1)"
};
var _SETTINGS={
API:{
Enabled:!0,Log:{
Events:{
InitializeGame:!0,EndGame:!0,Level:{
Begin:!0,End:!0,Win:!0,Lose:!0,Draw:!0
}
}
}
},Ad:{
Mobile:{
Preroll:{
Enabled:!0,Duration:5,Width:300,Height:250,Rotation:{
Enabled:!1,Weight:{
MobileAdInGamePreroll:40,MobileAdInGamePreroll2:40,MobileAdInGamePreroll3:20
}
}
},Header:{
Enabled:!1,Duration:5,Width:320,Height:50,Rotation:{
Enabled:!1,Weight:{
MobileAdInGameHeader:40,MobileAdInGameHeader2:40,MobileAdInGameHeader3:20
}
}
},Footer:{
Enabled:!1,Duration:5,Width:320,Height:50,
Rotation:{
Enabled:!1,Weight:{
MobileAdInGameFooter:40,MobileAdInGameFooter2:40,MobileAdInGameFooter3:20
}
}
},End:{
Enabled:!1,Duration:1,Width:300,Height:250,Rotation:{
Enabled:!1,Weight:{
MobileAdInGameEnd:40,MobileAdInGameEnd2:40,MobileAdInGameEnd3:20
}
}
}
}
},Language:{
Default:"en"
},DeveloperBranding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!0,Link:"http://google.com",LinkEnabled:!0,NewWindow:!0,Width:166,Height:61
}
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",LinkEnabled:!0,NewWindow:!0,
Width:166,Height:61
}
},MoreGames:{
Enabled:!1,Link:"",NewWindow:!0
},Gamecenter:{
Enabled:!1
}
};
var MobileAdInGameEnd={
ad_duration:_SETTINGS.Ad.Mobile.End.Duration,ad_width:_SETTINGS.Ad.Mobile.End.Width,ad_height:_SETTINGS.Ad.Mobile.End.Height,ready_in:_STRINGS.Ad.Mobile.End.ReadyIn,loading:_STRINGS.Ad.Mobile.End.Loading,close:_STRINGS.Ad.Mobile.End.Close+"&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
",Initialize:function(){
if(_SETTINGS.Ad.Mobile.End.Rotation.Enabled){
var a=_SETTINGS.Ad.Mobile.End.Rotation.Weight,b=a.MobileAdInGameEnd,c=b+a.MobileAdInGameEnd2,a=c+a.MobileAdInGameEnd3,
d=Math.floor(100*Math.random());
console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGameEnd":d<=c?this.selectedOverlayName="MobileAdInGameEnd2":d<=a&&(this.selectedOverlayName="MobileAdInGameEnd3");
console.log("Ad rotating end enabled")
}else this.selectedOverlayName="MobileAdInGameEnd",console.log("Ad rotating end disabled");
console.log("selected:",this.selectedOverlayName);
this.overlay=$("#"+this.selectedOverlayName);
this.box=$("#"+this.selectedOverlayName+"-Box");
this.game=$("#game");

this.boxContents={
footer:$("#"+this.selectedOverlayName+"-Box-Footer"),header:$("#"+this.selectedOverlayName+"-Box-Header"),close:$("#"+this.selectedOverlayName+"-Box-Close"),body:$("#"+this.selectedOverlayName+"-Box-Body")
};
this.box.width(this.ad_width);
this.box.height(this.ad_height);
this.box.css("left",(this.overlay.width()-this.box.width())/2);
this.box.css("top",(this.overlay.height()-this.box.height()-this.boxContents.header.height()-this.boxContents.footer.height())/2);
this.overlay.show(this.Timer(this.ad_duration))
},
Timer:function(a){
var b=a,c=setInterval(function(){
MobileAdInGameEnd.boxContents.header.text(MobileAdInGameEnd.ready_in+b+"...");
MobileAdInGameEnd.boxContents.footer.text(MobileAdInGameEnd.loading);
b--;
0>b&&(clearInterval(c),MobileAdInGameEnd.boxContents.close.css("left",MobileAdInGameEnd.boxContents.body.width()-23),MobileAdInGameEnd.boxContents.close.show(),MobileAdInGameEnd.boxContents.header.html(MobileAdInGameEnd.close),MobileAdInGameEnd.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();

this.overlay.hide()
}
},MobileAdInGameFooter={
ad_duration:_SETTINGS.Ad.Mobile.Footer.Duration,ad_width:_SETTINGS.Ad.Mobile.Footer.Width,ad_height:_SETTINGS.Ad.Mobile.Footer.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled){
var a=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,b=a.MobileAdInGameFooter,c=b+a.MobileAdInGameFooter2,a=c+a.MobileAdInGameFooter3,d=Math.floor(100*Math.random());
console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGameFooter":d<=c?this.selectedOverlayName=
"MobileAdInGameFooter2":d<=a&&(this.selectedOverlayName="MobileAdInGameFooter3");
console.log("Ad rotating footer enabled")
}else this.selectedOverlayName="MobileAdInGameFooter",console.log("Ad rotating footer disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-this.div.width())/2);
this.div.css("top",this.game.height()-this.div.height()-5);
this.div.show(this.Timer(this.ad_duration))
},
Timer:function(a){
var b=setInterval(function(){
a--;
0>a&&(MobileAdInGameFooter.div.hide(),clearInterval(b))
},1E3)
}
},MobileAdInGameHeader={
ad_duration:_SETTINGS.Ad.Mobile.Header.Duration,ad_width:_SETTINGS.Ad.Mobile.Header.Width,ad_height:_SETTINGS.Ad.Mobile.Header.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Header.Rotation.Enabled){
var a=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,b=a.MobileAdInGameHeader,c=b+a.MobileAdInGameHeader2,a=c+a.MobileAdInGameHeader3,d=Math.floor(100*Math.random());

console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGameHeader":d<=c?this.selectedOverlayName="MobileAdInGameHeader2":d<=a&&(this.selectedOverlayName="MobileAdInGameHeader3");
console.log("Ad rotating header enabled")
}else this.selectedOverlayName="MobileAdInGameHeader",console.log("Ad rotating header disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-
this.div.width())/2);
this.div.css("top",0);
this.div.show(this.Timer(this.ad_duration))
},Timer:function(a){
var b=setInterval(function(){
a--;
0>a&&(MobileAdInGameHeader.div.hide(),clearInterval(b))
},1E3)
}
},MobileAdInGamePreroll={
ad_duration:_SETTINGS.Ad.Mobile.Preroll.Duration,ad_width:_SETTINGS.Ad.Mobile.Preroll.Width,ad_height:_SETTINGS.Ad.Mobile.Preroll.Height,ready_in:_STRINGS.Ad.Mobile.Preroll.ReadyIn,loading:_STRINGS.Ad.Mobile.Preroll.Loading,close:_STRINGS.Ad.Mobile.Preroll.Close+"&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
",
Initialize:function(){
if(_SETTINGS.Ad.Mobile.Preroll.Rotation.Enabled){
var a=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,b=a.MobileAdInGamePreroll,c=b+a.MobileAdInGamePreroll2,a=c+a.MobileAdInGamePreroll3,d=Math.floor(100*Math.random());
console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGamePreroll":d<=c?this.selectedOverlayName="MobileAdInGamePreroll2":d<=a&&(this.selectedOverlayName="MobileAdInGamePreroll3");
console.log("Ad rotating preroll enabled")
}else this.selectedOverlayName=
"MobileAdInGamePreroll",console.log("Ad rotating preroll disabled");
console.log("selected:",this.selectedOverlayName);
this.overlay=$("#"+this.selectedOverlayName);
this.box=$("#"+this.selectedOverlayName+"-Box");
this.game=$("#game");
this.boxContents={
footer:$("#"+this.selectedOverlayName+"-Box-Footer"),header:$("#"+this.selectedOverlayName+"-Box-Header"),close:$("#"+this.selectedOverlayName+"-Box-Close"),body:$("#"+this.selectedOverlayName+"-Box-Body")
};
this.box.width(this.ad_width);
this.box.height(this.ad_height);

this.box.css("left",(this.overlay.width()-this.box.width())/2);
this.box.css("top",(this.overlay.height()-this.box.height()-this.boxContents.header.height()-this.boxContents.footer.height())/2);
this.overlay.show(this.Timer(this.ad_duration))
},Timer:function(a){
var b=a,c=setInterval(function(){
MobileAdInGamePreroll.boxContents.header.text(MobileAdInGamePreroll.ready_in+b+"...");
MobileAdInGamePreroll.boxContents.footer.text(MobileAdInGamePreroll.loading);
b--;
0>b&&(clearInterval(c),MobileAdInGamePreroll.boxContents.close.css("left",
MobileAdInGamePreroll.boxContents.body.width()-23),MobileAdInGamePreroll.boxContents.close.show(),MobileAdInGamePreroll.boxContents.header.html(MobileAdInGamePreroll.close),MobileAdInGamePreroll.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();
this.overlay.hide()
}
};
this.jukebox={

};
if(void 0===this.jukebox)throw"jukebox.Manager requires jukebox.Player (Player.js) to run properly.";

jukebox.Manager=function(a){
this.features={

};
this.codecs={

};
this.__players={

};
this.__playersLength=0;
this.__clones={

};
this.__queue=[];
this.settings={

};
for(var b in this.defaults)this.settings[b]=this.defaults[b];
if("[object Object]"===Object.prototype.toString.call(a))for(var c in a)this.settings[c]=a[c];
this.__detectFeatures();
jukebox.Manager.__initialized=!1===this.settings.useGameLoop?window.setInterval(function(){
jukebox.Manager.loop()
},20):!0
};

jukebox.Manager.prototype={
defaults:{
useFlash:!1,useGameLoop:!1
},__detectFeatures:function(){
var a=window.Audio&&new Audio;
if(a&&a.canPlayType&&!1===this.settings.useFlash){
for(var b=[{
e:"3gp",m:["audio/3gpp","audio/amr"]
},{
e:"aac",m:["audio/aac","audio/aacp"]
},{
e:"amr",m:["audio/amr","audio/3gpp"]
},{
e:"caf",m:["audio/IMA-ADPCM","audio/x-adpcm",'audio/x-aiff;
 codecs="IMA-ADPCM, ADPCM"']
},{
e:"m4a",m:'audio/mp4{
audio/mp4;
 codecs="mp4a.40.2,avc1.42E01E"{
audio/mpeg4{
audio/mpeg4-generic{
audio/mp4a-latm{
audio/MP4A-LATM{
audio/x-m4a'.split("{
")
},
{
e:"mp3",m:["audio/mp3","audio/mpeg",'audio/mpeg;
 codecs="mp3"',"audio/MPA","audio/mpa-robust"]
},{
e:"mpga",m:["audio/MPA","audio/mpa-robust","audio/mpeg","video/mpeg"]
},{
e:"mp4",m:["audio/mp4","video/mp4"]
},{
e:"ogg",m:["application/ogg","audio/ogg",'audio/ogg;
 codecs="theora, vorbis"',"video/ogg",'video/ogg;
 codecs="theora, vorbis"']
},{
e:"wav",m:["audio/wave","audio/wav",'audio/wav;
 codecs="1"',"audio/x-wav","audio/x-pn-wav"]
},{
e:"webm",m:["audio/webm",'audio/webm;
 codecs="vorbis"',"video/webm"]
}],
c,d,f=0,g=b.length;
f<g;
f++)if(d=b[f].e,b[f].m.length&&"object"===typeof b[f].m)for(var n=0,j=b[f].m.length;
n<j;
n++)if(c=b[f].m[n],""!==a.canPlayType(c)){
this.codecs[d]=c;
break
}else this.codecs[d]||(this.codecs[d]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
a.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(a.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(r){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(a){
return this.__players&&void 0!==this.__players[a]?this.__players[a]:null
},__getClone:function(a,b){
for(var c in this.__clones){
var d=this.__clones[c];
if(null===d.isPlaying&&d.origin===a)return d
}if("[object Object]"===Object.prototype.toString.call(b)){
c={

};
for(var f in b)c[f]=b[f];
c.autoplay=!1;
f=new jukebox.Player(c,a);
f.isClone=!0;
f.wasReady=!1;
return this.__clones[f.id]=f
}return null
},loop:function(){
if(0!==this.__playersLength)if(this.__queue.length&&
this.__playersLength<this.features.channels){
var a=this.__queue[0],b=this.__getPlayerById(a.origin);
if(null!==b){
var c=this.__getClone(a.origin,b.settings);
null!==c&&(!0===this.features.volume&&(b=this.__players[a.origin])&&c.setVolume(b.getVolume()),this.add(c),c.play(a.pointer,!0))
}this.__queue.splice(0,1)
}else for(c in this.__queue.length&&1===this.features.channels&&(a=this.__queue[0],b=this.__getPlayerById(a.origin),null!==b&&b.play(a.pointer,!0),this.__queue.splice(0,1)),this.__players)a=this.__players[c],
b=a.getCurrentTime()||0,a.isPlaying&&!1===a.wasReady?a.wasReady=a.setCurrentTime(a.isPlaying.start):a.isPlaying&&!0===a.wasReady?b>a.isPlaying.end&&(!0===a.isPlaying.loop?a.play(a.isPlaying.start,!0):a.stop()):a.isClone&&null===a.isPlaying?this.remove(a):void 0!==a.backgroundMusic&&null===a.isPlaying&&b>a.backgroundMusic.end&&a.backgroundHackForiOS()
},getPlayableResource:function(a){
"[object Array]"!==Object.prototype.toString.call(a)&&(a=[a]);
for(var b=0,c=a.length;
b<c;
b++){
var d=a[b],f=d.match(/\.([^\.]*)$/)[1];

if(f&&this.codecs[f])return d
}return null
},add:function(a){
return a instanceof jukebox.Player&&void 0===this.__players[a.id]?(this.__playersLength++,this.__players[a.id]=a,!0):!1
},remove:function(a){
return a instanceof jukebox.Player&&void 0!==this.__players[a.id]?(this.__playersLength--,delete this.__players[a.id],!0):!1
},addToQueue:function(a,b){
return("string"===typeof a||"number"===typeof a)&&void 0!==this.__players[b]?(this.__queue.push({
pointer:a,origin:b
}),!0):!1
}
};

jukebox.Player=function(a,b){
this.id=++jukebox.__jukeboxId;
this.origin=b||null;
this.settings={

};
for(var c in this.defaults)this.settings[c]=this.defaults[c];
if("[object Object]"===Object.prototype.toString.call(a))for(var d in a)this.settings[d]=a[d];
"[object Function]"===Object.prototype.toString.call(jukebox.Manager)&&(jukebox.Manager=new jukebox.Manager);
this.resource=this.isPlaying=null;
this.resource="[object Object]"===Object.prototype.toString.call(jukebox.Manager)?jukebox.Manager.getPlayableResource(this.settings.resources):
this.settings.resources[0]||null;
if(null===this.resource)throw"Your browser can't playback the given resources - or you have missed to include jukebox.Manager";
this.__init();
return this
};
jukebox.__jukeboxId=0;

jukebox.Player.prototype={
defaults:{
resources:[],autoplay:!1,spritemap:{

},flashMediaElement:"./swf/FlashMediaElement.swf",timeout:1E3
},__addToManager:function(){
!0!==this.__wasAddedToManager&&(jukebox.Manager.add(this),this.__wasAddedToManager=!0)
},__init:function(){
var a=this,b=this.settings,c={

},d;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(c=jukebox.Manager.features);
if(!0===c.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var f=function(b){
a.__addToManager(b)
};

this.context.addEventListener("canplaythrough",f,!0);
window.setTimeout(function(){
a.context.removeEventListener("canplaythrough",f,!0);
f("timeout")
},b.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(d in this.HTML5API)this[d]=this.HTML5API[d];
1<c.channels?!0===b.autoplay?this.context.autoplay=!0:void 0!==b.spritemap[b.autoplay]&&this.play(b.autoplay):1===c.channels&&void 0!==b.spritemap[b.autoplay]&&(this.backgroundMusic=b.spritemap[b.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(b.autoplay));
1==c.channels&&!0!==b.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==a.isPlaying&&(a.pause(),a.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
a.__wasAutoPaused&&(a.resume(),delete a._wasAutoPaused)
}))
}else if(!0===c.flashaudio){
for(d in this.FLASHAPI)this[d]=this.FLASHAPI[d];
c=["id=jukebox-flashstream-"+this.id,"autoplay="+b.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(c);

!0===b.autoplay?this.play(0):b.spritemap[b.autoplay]&&this.play(b.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(a){
var b,c=this.settings.flashMediaElement,d,f={
flashvars:a.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
b=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(b);
var g=document.createElement("object");

g.id="jukebox-flashstream-"+this.id;
g.setAttribute("type","application/x-shockwave-flash");
g.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
g.setAttribute("width","0");
g.setAttribute("height","0");
f.movie=c+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=a.join("&amp;
");
for(d in f)a=document.createElement("param"),a.setAttribute("name",d),a.setAttribute("value",f[d]),g.appendChild(a);
b.outerHTML=g.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
b=
document.createElement("embed");
b.id="jukebox-flashstream-"+this.id;
b.setAttribute("type","application/x-shockwave-flash");
b.setAttribute("width","100");
b.setAttribute("height","100");
f.play=!1;
f.loop=!1;
f.src=c+"?x="+(Date.now?Date.now():+new Date);
for(d in f)b.setAttribute(d,f[d]);
document.getElementsByTagName("body")[0].appendChild(b);
this.context=b
}
},backgroundHackForiOS:function(){
if(void 0!==this.backgroundMusic){
var a=Date.now?Date.now():+new Date;
void 0===this.backgroundMusic.started?(this.backgroundMusic.started=
a,this.setCurrentTime(this.backgroundMusic.start)):(this.backgroundMusic.lastPointer=(a-this.backgroundMusic.started)/1E3%(this.backgroundMusic.end-this.backgroundMusic.start)+this.backgroundMusic.start,this.play(this.backgroundMusic.lastPointer))
}
},play:function(a,b){
if(null!==this.isPlaying&&!0!==b)void 0!==jukebox.Manager&&jukebox.Manager.addToQueue(a,this.id);
else{
var c=this.settings.spritemap,d;
if(void 0!==c[a])d=c[a].start;
else if("number"===typeof a){
d=a;
for(var f in c)if(d>=c[f].start&&d<=
c[f].end){
a=f;
break
}
}void 0!==d&&"[object Object]"===Object.prototype.toString.call(c[a])&&(this.isPlaying=this.settings.spritemap[a],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(d))
}
},stop:function(){
this.__lastPosition=0;
this.isPlaying=null;
this.backgroundMusic?this.backgroundHackForiOS():this.context.pause();
return!0
},pause:function(){
this.isPlaying=null;
this.__lastPosition=this.getCurrentTime();
this.context.pause();
return this.__lastPosition
},resume:function(a){
a="number"===
typeof a?a:this.__lastPosition;
if(null!==a)return this.play(a),this.__lastPosition=null,!0;
this.context.play();
return!1
},HTML5API:{
getVolume:function(){
return this.context.volume||1
},setVolume:function(a){
this.context.volume=a;
return 1E-4>Math.abs(this.context.volume-a)?!0:!1
},getCurrentTime:function(){
return this.context.currentTime||0
},setCurrentTime:function(a){
try{
return this.context.currentTime=a,!0
}catch(b){
return!1
}
}
},FLASHAPI:{
getVolume:function(){
return this.context&&"function"===typeof this.context.getVolume?
this.context.getVolume():1
},setVolume:function(a){
return this.context&&"function"===typeof this.context.setVolume?(this.context.setVolume(a),!0):!1
},getCurrentTime:function(){
return this.context&&"function"===typeof this.context.getCurrentTime?this.context.getCurrentTime():0
},setCurrentTime:function(a){
return this.context&&"function"===typeof this.context.setCurrentTime?this.context.setCurrentTime(a):!1
}
}
};
(function(){
var a={

},b=null,c=!0,d=!1;
if("undefined"!==typeof AudioContext)b=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)b=new webkitAudioContext;
else if("undefined"!==typeof Audio){
c=!1;
try{
new Audio
}catch(f){
d=!0
}
}else c=!1,d=!0;
if(c){
var g="undefined"===typeof b.createGain?b.createGainNode():b.createGain();
g.gain.value=1;
g.connect(b.destination)
}var n=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=c;
this.noAudio=d;
this._howls=[]
};
n.prototype={
volume:function(a){
a=
parseFloat(a);
if(0<=a&&1>=a){
this._volume=a;
c&&(g.gain.value=a);
for(var b in this._howls)if(this._howls.hasOwnProperty(b)&&!1===this._howls[b]._webAudio)for(a=0;
a<this._howls[b]._audioNode.length;
a++)this._howls[b]._audioNode[a].volume=this._howls[b]._volume*this._volume;
return this
}return c?g.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(a){
this._muted=a;
c&&(g.gain.value=a?0:this._volume);
for(var b in this._howls)if(this._howls.hasOwnProperty(b)&&
!1===this._howls[b]._webAudio)for(var d=0;
d<this._howls[b]._audioNode.length;
d++)this._howls[b]._audioNode[d].muted=a
}
};
var j=new n,n=null;
if(!d)var n=new Audio,r={
mp3:!!n.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!n.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!n.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!n.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(n.canPlayType("audio/x-m4a;
")||n.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(n.canPlayType("audio/x-mp4;
")||n.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!n.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var v=function(a){
this._autoplay=a.autoplay||!1;
this._buffer=a.buffer||!1;
this._duration=a.duration||0;
this._format=a.format||null;
this._loop=a.loop||!1;
this._loaded=!1;
this._sprite=a.sprite||{

};
this._src=a.src||"";
this._pos3d=a.pos3d||[0,0,-0.5];
this._volume=void 0!==a.volume?a.volume:1;
this._urls=a.urls||[];
this._rate=a.rate||1;
this._onload=
[a.onload||function(){

}];
this._onloaderror=[a.onloaderror||function(){

}];
this._onend=[a.onend||function(){

}];
this._onpause=[a.onpause||function(){

}];
this._onplay=[a.onplay||function(){

}];
this._onendTimer=[];
this._webAudio=c&&!this._buffer;
this._audioNode=[];
this._webAudio&&this._setupAudioNode();
j._howls.push(this);
this.load()
};
v.prototype={
load:function(){
var c=this,f=null;
if(!d){
for(var g=0;
g<c._urls.length;
g++){
var n,v;
if(c._format)n=c._format;
else if(v=c._urls[g].toLowerCase().split("?")[0],n=
(n=v.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:v.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
c.on("loaderror");
return
}if(r[n]){
f=c._urls[g];
break
}
}if(f){
c._src=f;
if(c._webAudio){
var A=f;
if(A in a)c._duration=a[A].duration,p(c);
else{
var H=new XMLHttpRequest;
H.open("GET",A,!0);
H.responseType="arraybuffer";
H.onload=function(){
b.decodeAudioData(H.response,function(b){
b&&(a[A]=b,p(c,b))
},function(){
c.on("loaderror")
})
};
H.onerror=function(){
c._webAudio&&(c._buffer=!0,c._webAudio=!1,c._audioNode=[],delete c._gainNode,
c.load())
};
try{
H.send()
}catch(Ta){
H.onerror()
}
}
}else{
var B=new Audio;
c._audioNode.push(B);
B.src=f;
B._pos=0;
B.preload="auto";
B.volume=j._muted?0:c._volume*j.volume();
a[f]=c;
var L=function(){
c._duration=Math.ceil(10*B.duration)/10;
0===Object.getOwnPropertyNames(c._sprite).length&&(c._sprite={
_default:[0,1E3*c._duration]
});
c._loaded||(c._loaded=!0,c.on("load"));
c._autoplay&&c.play();
B.removeEventListener("canplaythrough",L,!1)
};
B.addEventListener("canplaythrough",L,!1);
B.load()
}return c
}
}c.on("loaderror")
},
urls:function(a){
return a?(this.stop(),this._urls="string"===typeof a?[a]:a,this._loaded=!1,this.load(),this):this._urls
},play:function(c,d){
var f=this;
"function"===typeof c&&(d=c);
if(!c||"function"===typeof c)c="_default";
if(!f._loaded)return f.on("load",function(){
f.play(c,d)
}),f;
if(!f._sprite[c])return"function"===typeof d&&d(),f;
f._inactiveNode(function(g){
g._sprite=c;
var p=0<g._pos?g._pos:f._sprite[c][0]/1E3,r=f._sprite[c][1]/1E3-g._pos,n=!(!f._loop&&!f._sprite[c][2]),v="string"===typeof d?d:
Math.round(Date.now()*Math.random())+"",B,L={
id:v,sprite:c,loop:n
};
B=setTimeout(function(){
!f._webAudio&&n&&f.stop(L.id,L.timer).play(c,L.id);
f._webAudio&&!n&&(f._nodeById(L.id).paused=!0,f._nodeById(L.id)._pos=0);
!f._webAudio&&!n&&f.stop(L.id,L.timer);
f.on("end",v)
},1E3*r);
f._onendTimer.push(B);
L.timer=f._onendTimer[f._onendTimer.length-1];
if(f._webAudio){
B=f._sprite[c][0]/1E3;
var J=f._sprite[c][1]/1E3;
g.id=v;
g.paused=!1;
B=[n,B,J];
J=f._nodeById(v);
J.bufferSource=b.createBufferSource();
J.bufferSource.buffer=
a[f._src];
J.bufferSource.connect(J.panner);
J.bufferSource.loop=B[0];
B[0]&&(J.bufferSource.loopStart=B[1],J.bufferSource.loopEnd=B[1]+B[2]);
J.bufferSource.playbackRate.value=f._rate;
f._playStart=b.currentTime;
g.gain.value=f._volume;
"undefined"===typeof g.bufferSource.start?g.bufferSource.noteGrainOn(0,p,r):g.bufferSource.start(0,p,r)
}else if(4===g.readyState)g.id=v,g.currentTime=p,g.muted=j._muted,g.volume=f._volume*j.volume(),setTimeout(function(){
g.play()
},0);
else{
f._clearEndTimer(B);
var va=c,ja=
d,oa=function(){
f.play(va,ja);
g.removeEventListener("canplaythrough",oa,!1)
};
g.addEventListener("canplaythrough",oa,!1);
return f
}f.on("play");
"function"===typeof d&&d(v);
return f
});
return f
},pause:function(a,b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.pause(a)
}),c;
c._clearEndTimer(b||0);
var d=a?c._nodeById(a):c._activeNode();
if(d)if(d._pos=c.pos(null,a),c._webAudio){
if(!d.bufferSource||d.paused)return c;
d.paused=!0;
"undefined"===typeof d.bufferSource.stop?d.bufferSource.noteOff(0):
d.bufferSource.stop(0)
}else d.pause();
c.on("pause");
return c
},stop:function(a,b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.stop(a)
}),c;
c._clearEndTimer(b||0);
var d=a?c._nodeById(a):c._activeNode();
if(d)if(d._pos=0,c._webAudio){
if(!d.bufferSource||d.paused)return c;
d.paused=!0;
"undefined"===typeof d.bufferSource.stop?d.bufferSource.noteOff(0):d.bufferSource.stop(0)
}else d.pause(),d.currentTime=0;
return c
},mute:function(a){
var b=this;
if(!b._loaded)return b.on("play",function(){
b.mute(a)
}),
b;
var c=a?b._nodeById(a):b._activeNode();
c&&(b._webAudio?c.gain.value=0:c.volume=0);
return b
},unmute:function(a){
var b=this;
if(!b._loaded)return b.on("play",function(){
b.unmute(a)
}),b;
var c=a?b._nodeById(a):b._activeNode();
c&&(b._webAudio?c.gain.value=b._volume:c.volume=b._volume);
return b
},volume:function(a,b){
var c=this;
a=parseFloat(a);
if(0<=a&&1>=a){
c._volume=a;
if(!c._loaded)return c.on("play",function(){
c.volume(a,b)
}),c;
var d=b?c._nodeById(b):c._activeNode();
d&&(c._webAudio?d.gain.value=a:d.volume=
a*j.volume());
return c
}return c._volume
},loop:function(a){
return"boolean"===typeof a?(this._loop=a,this):this._loop
},sprite:function(a){
return"object"===typeof a?(this._sprite=a,this):this._sprite
},pos:function(a,c){
var d=this;
if(!d._loaded)return d.on("load",function(){
d.pos(a)
}),"number"===typeof a?d:d._pos||0;
a=parseFloat(a);
var f=c?d._nodeById(c):d._activeNode();
if(f)return 0<=a?(d.pause(c),f._pos=a,d.play(f._sprite,c),d):d._webAudio?f._pos+(b.currentTime-d._playStart):f.currentTime;
if(0<=a)return d;

for(f=0;
f<d._audioNode.length;
f++)if(d._audioNode[f].paused&&4===d._audioNode[f].readyState)return d._webAudio?d._audioNode[f]._pos:d._audioNode[f].currentTime
},pos3d:function(a,b,c,d){
var f=this;
b="undefined"===typeof b||!b?0:b;
c="undefined"===typeof c||!c?-0.5:c;
if(!f._loaded)return f.on("play",function(){
f.pos3d(a,b,c,d)
}),f;
if(0<=a||0>a){
if(f._webAudio){
var g=d?f._nodeById(d):f._activeNode();
g&&(f._pos3d=[a,b,c],g.panner.setPosition(a,b,c))
}
}else return f._pos3d;
return f
},fade:function(a,b,c,
d,f){
var g=this,j=Math.abs(a-b),p=a>b?"down":"up",j=j/0.01,r=c/j;
if(!g._loaded)return g.on("load",function(){
g.fade(a,b,c,d,f)
}),g;
g.volume(a,f);
for(var n=1;
n<=j;
n++)(function(){
var a=Math.round(1E3*(g._volume+("up"===p?0.01:-0.01)*n))/1E3;
setTimeout(function(){
g.volume(a,f);
a===b&&d&&d()
},r*n)
})()
},fadeIn:function(a,b,c){
return this.volume(0).play().fade(0,a,b,c)
},fadeOut:function(a,b,c,d){
var f=this;
return f.fade(f._volume,a,b,function(){
c&&c();
f.pause(d);
f.on("end")
},d)
},_nodeById:function(a){
for(var b=
this._audioNode[0],c=0;
c<this._audioNode.length;
c++)if(this._audioNode[c].id===a){
b=this._audioNode[c];
break
}return b
},_activeNode:function(){
for(var a=null,b=0;
b<this._audioNode.length;
b++)if(!this._audioNode[b].paused){
a=this._audioNode[b];
break
}this._drainPool();
return a
},_inactiveNode:function(a){
for(var b=null,c=0;
c<this._audioNode.length;
c++)if(this._audioNode[c].paused&&4===this._audioNode[c].readyState){
a(this._audioNode[c]);
b=!0;
break
}this._drainPool();
if(!b){
var d;
this._webAudio?(d=this._setupAudioNode(),
a(d)):(this.load(),d=this._audioNode[this._audioNode.length-1],d.addEventListener("loadedmetadata",function(){
a(d)
}))
}
},_drainPool:function(){
var a=0,b;
for(b=0;
b<this._audioNode.length;
b++)this._audioNode[b].paused&&a++;
for(b=this._audioNode.length-1;
0<=b&&!(5>=a);
b--)this._audioNode[b].paused&&(this._webAudio&&this._audioNode[b].disconnect(0),a--,this._audioNode.splice(b,1))
},_clearEndTimer:function(a){
a=this._onendTimer.indexOf(a);
a=0<=a?a:0;
this._onendTimer[a]&&(clearTimeout(this._onendTimer[a]),
this._onendTimer.splice(a,1))
},_setupAudioNode:function(){
var a=this._audioNode,c=this._audioNode.length;
a[c]="undefined"===typeof b.createGain?b.createGainNode():b.createGain();
a[c].gain.value=this._volume;
a[c].paused=!0;
a[c]._pos=0;
a[c].readyState=4;
a[c].connect(g);
a[c].panner=b.createPanner();
a[c].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
a[c].panner.connect(a[c]);
return a[c]
},on:function(a,b){
var c=this["_on"+a];
if("function"===typeof b)c.push(b);
else for(var d=0;
d<c.length;
d++)b?
c[d].call(this,b):c[d].call(this);
return this
},off:function(a,b){
for(var c=this["_on"+a],d=b.toString(),f=0;
f<c.length;
f++)if(d===c[f].toString()){
c.splice(f,1);
break
}return this
},unload:function(){
for(var b=this._audioNode,c=0;
c<this._audioNode.length;
c++)b[c].paused||this.stop(b[c].id),this._webAudio?b[c].disconnect(0):b[c].src="";
b=j._howls.indexOf(this);
null!==b&&0<=b&&j._howls.splice(b,1);
delete a[this._src]
}
};
if(c)var p=function(a,b){
a._duration=b?b.duration:a._duration;
0===Object.getOwnPropertyNames(a._sprite).length&&
(a._sprite={
_default:[0,1E3*a._duration]
});
a._loaded||(a._loaded=!0,a.on("load"));
a._autoplay&&a.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:j,Howl:v
}
});
"undefined"!==typeof exports&&(exports.Howler=j,exports.Howl=v);
window.Howler=j;
window.Howl=v
})();
(function(a){
Number.prototype.map=function(a,b,c,d){
return c+(d-c)*((this-a)/(b-a))
};
Number.prototype.limit=function(a,b){
return Math.min(b,Math.max(a,this))
};
Number.prototype.round=function(a){
a=Math.pow(10,a||0);
return Math.round(this*a)/a
};
Number.prototype.floor=function(){
return Math.floor(this)
};
Number.prototype.ceil=function(){
return Math.ceil(this)
};
Number.prototype.toInt=function(){
return this|0
};
Number.prototype.toRad=function(){
return this/180*Math.PI
};
Number.prototype.toDeg=function(){
return 180*
this/Math.PI
};
Array.prototype.erase=function(a){
for(var b=this.length;
b--;
)this[b]===a&&this.splice(b,1);
return this
};
Array.prototype.random=function(){
return this[Math.floor(Math.random()*this.length)]
};
Function.prototype.bind=Function.prototype.bind||function(a){
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var b=Array.prototype.slice.call(arguments,1),c=this,d=function(){

},f=function(){
return c.apply(this instanceof d&&a?
this:a,b.concat(Array.prototype.slice.call(arguments)))
};
d.prototype=this.prototype;
f.prototype=new d;
return f
};
a.ig={
game:null,debug:null,version:"1.23",global:a,modules:{

},resources:[],ready:!1,baked:!1,nocache:"",ua:{

},prefix:a.ImpactPrefix||"",lib:"lib/",_current:null,_loadQueue:[],_waitForOnload:0,$:function(a){
return"#"==a.charAt(0)?document.getElementById(a.substr(1)):document.getElementsByTagName(a)
},$new:function(a){
return document.createElement(a)
},copy:function(a){
if(!a||"object"!=typeof a||
a instanceof HTMLElement||a instanceof ig.Class)return a;
if(a instanceof Array)for(var b=[],c=0,d=a.length;
c<d;
c++)b[c]=ig.copy(a[c]);
else for(c in b={

},a)b[c]=ig.copy(a[c]);
return b
},merge:function(a,b){
for(var c in b){
var d=b[c];
if("object"!=typeof d||d instanceof HTMLElement||d instanceof ig.Class||null===d)a[c]=d;
else{
if(!a[c]||"object"!=typeof a[c])a[c]=d instanceof Array?[]:{

};
ig.merge(a[c],d)
}
}return a
},ksort:function(a){
if(!a||"object"!=typeof a)return[];
var b=[],c=[],d;
for(d in a)b.push(d);

b.sort();
for(d=0;
d<b.length;
d++)c.push(a[b[d]]);
return c
},setVendorAttribute:function(a,b,c){
var d=b.charAt(0).toUpperCase()+b.substr(1);
a[b]=a["ms"+d]=a["moz"+d]=a["o"+d]=c
},getVendorAttribute:function(a,b){
var c=b.charAt(0).toUpperCase()+b.substr(1);
return a[b]||a["ms"+c]||a["moz"+c]||a["o"+c]
},normalizeVendorAttribute:function(a,b){
var c=ig.getVendorAttribute(a,b);
!a[b]&&c&&(a[b]=c)
},getImagePixels:function(a,b,c,d,f){
var g=ig.$new("canvas");
g.width=a.width;
g.height=a.height;
var n=g.getContext("2d");

ig.System.SCALE.CRISP(g,n);
var E=ig.getVendorAttribute(n,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(n,"getImageDataHD");
var I=a.width/E,A=a.height/E;
g.width=Math.ceil(I);
g.height=Math.ceil(A);
n.drawImage(a,0,0,I,A);
return 1===E?n.getImageData(b,c,d,f):n.getImageDataHD(b,c,d,f)
},module:function(a){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
if(ig.modules[a]&&ig.modules[a].body)throw"Module '"+a+"' is already defined";
ig._current={
name:a,requires:[],loaded:!1,body:null
};

ig.modules[a]=ig._current;
ig._loadQueue.push(ig._current);
return ig
},requires:function(){
ig._current.requires=Array.prototype.slice.call(arguments);
return ig
},defines:function(a){
ig._current.body=a;
ig._current=null;
ig._initDOMReady()
},addResource:function(a){
ig.resources.push(a)
},setNocache:function(a){
ig.nocache=a?"?"+Date.now():""
},log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(a,b){
ig.modules[a]={
name:a,requires:[],loaded:!1,body:null
};
ig._waitForOnload++;

var c=ig.prefix+ig.lib+a.replace(/\./g,"/")+".js"+ig.nocache,d=ig.$new("script");
d.type="text/javascript";
d.src=c;
d.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
d.onerror=function(){
throw"Failed to load module "+a+" at "+c+" required from "+b;

};
ig.$("head")[0].appendChild(d)
},_execModules:function(){
for(var a=!1,b=0;
b<ig._loadQueue.length;
b++){
for(var c=ig._loadQueue[b],d=!0,f=0;
f<c.requires.length;
f++){
var g=c.requires[f];
ig.modules[g]?ig.modules[g].loaded||(d=!1):(d=!1,ig._loadScript(g,
c.name))
}d&&c.body&&(ig._loadQueue.splice(b,1),c.loaded=!0,c.body(),a=!0,b--)
}if(a)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
a=[];
for(b=0;
b<ig._loadQueue.length;
b++){
d=[];
g=ig._loadQueue[b].requires;
for(f=0;
f<g.length;
f++)c=ig.modules[g[f]],(!c||!c.loaded)&&d.push(g[f]);
a.push(ig._loadQueue[b].name+" (requires: "+d.join(", ")+")")
}throw"Unresolved (or circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules or a previous syntax error prevents a module from loading:\n"+
a.join("\n");

}
},_DOMReady:function(){
if(!ig.modules["dom.ready"].loaded){
if(!document.body)return setTimeout(ig._DOMReady,13);
ig.modules["dom.ready"].loaded=!0;
ig._waitForOnload--;
ig._execModules()
}return 0
},_boot:function(){
document.location.href.match(/\?nocache/)&&ig.setNocache(!0);
ig.ua.pixelRatio=a.devicePixelRatio||1;
ig.ua.viewport={
width:a.innerWidth,height:a.innerHeight
};
ig.ua.screen={
width:a.screen.availWidth*ig.ua.pixelRatio,height:a.screen.availHeight*ig.ua.pixelRatio
};
ig.ua.iPhone=/iPhone/i.test(navigator.userAgent);

ig.ua.iPhone4=ig.ua.iPhone&&2==ig.ua.pixelRatio;
ig.ua.iPad=/iPad/i.test(navigator.userAgent);
ig.ua.android=/android/i.test(navigator.userAgent);
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.winPhone||/mobile/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in a||a.navigator.msMaxTouchPoints
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],
loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),a.addEventListener("load",ig._DOMReady,!1)))
}
};
ig.normalizeVendorAttribute(a,"requestAnimationFrame");
if(a.requestAnimationFrame){
var b=1,c={

};
a.ig.setAnimation=function(d,f){
var g=b++;
c[g]=!0;
var n=function(){
c[g]&&(a.requestAnimationFrame(n,f),d())
};
a.requestAnimationFrame(n,f);
return g
};
a.ig.clearAnimation=function(a){
delete c[a]
}
}else a.ig.setAnimation=
function(b){
return a.setInterval(b,1E3/60)
},a.ig.clearAnimation=function(b){
a.clearInterval(b)
};
var d=!1,f=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,g=0;
a.ig.Class=function(){

};
var n=function(a){
var b=this.prototype,c={

},d;
for(d in a)"function"==typeof a[d]&&"function"==typeof b[d]&&f.test(a[d])?(c[d]=b[d],b[d]=function(a,b){
return function(){
var d=this.parent;
this.parent=c[a];
var f=b.apply(this,arguments);
this.parent=d;
return f
}
}(d,a[d])):b[d]=a[d]
};
a.ig.Class.extend=function(b){
function c(){
if(!d){
if(this.staticInstantiate){
var a=
this.staticInstantiate.apply(this,arguments);
if(a)return a
}for(var b in this)"object"==typeof this[b]&&(this[b]=ig.copy(this[b]));
this.init&&this.init.apply(this,arguments)
}return this
}var v=this.prototype;
d=!0;
var p=new this;
d=!1;
for(var h in b)p[h]="function"==typeof b[h]&&"function"==typeof v[h]&&f.test(b[h])?function(a,b){
return function(){
var c=this.parent;
this.parent=v[a];
var d=b.apply(this,arguments);
this.parent=c;
return d
}
}(h,b[h]):b[h];
c.prototype=p;
c.prototype.constructor=c;
c.extend=a.ig.Class.extend;

c.inject=n;
c.classId=p.classId=++g;
return c
};
a.ImpactMixin&&ig.merge(ig,a.ImpactMixin)
})(window);
ig.baked=!0;

ig.module("impact.image").defines(function(){
ig.Image=ig.Class.extend({
data:null,width:0,height:0,loaded:!1,failed:!1,loadCallback:null,path:"",staticInstantiate:function(a){
return ig.Image.cache[a]||null
},init:function(a){
this.path=a;
this.load()
},load:function(a){
this.loaded?a&&a(this.path,!0):(!this.loaded&&ig.ready?(this.loadCallback=a||null,this.data=new Image,this.data.onload=this.onload.bind(this),this.data.onerror=this.onerror.bind(this),this.data.src=ig.prefix+this.path+ig.nocache):ig.addResource(this),
ig.Image.cache[this.path]=this)
},reload:function(){
this.loaded=!1;
this.data=new Image;
this.data.onload=this.onload.bind(this);
this.data.src=this.path+"?"+Date.now()
},onload:function(){
this.width=this.data.width;
this.height=this.data.height;
this.loaded=!0;
1!=ig.system.scale&&this.resize(ig.system.scale);
this.loadCallback&&this.loadCallback(this.path,!0)
},onerror:function(){
this.failed=!0;
this.loadCallback&&this.loadCallback(this.path,!1)
},resize:function(a){
var b=ig.getImagePixels(this.data,0,0,this.width,
this.height),c=this.width*a,d=this.height*a,f=ig.$new("canvas");
f.width=c;
f.height=d;
for(var g=f.getContext("2d"),n=g.getImageData(0,0,c,d),j=0;
j<d;
j++)for(var r=0;
r<c;
r++){
var v=4*(Math.floor(j/a)*this.width+Math.floor(r/a)),p=4*(j*c+r);
n.data[p]=b.data[v];
n.data[p+1]=b.data[v+1];
n.data[p+2]=b.data[v+2];
n.data[p+3]=b.data[v+3]
}g.putImageData(n,0,0);
this.data=f
},draw:function(a,b,c,d,f,g){
if(this.loaded){
var n=ig.system.scale;
f=(f?f:this.width)*n;
g=(g?g:this.height)*n;
ig.system.context.drawImage(this.data,
c?c*n:0,d?d*n:0,f,g,ig.system.getDrawPos(a),ig.system.getDrawPos(b),f,g);
ig.Image.drawCount++
}
},drawTile:function(a,b,c,d,f,g,n){
f=f?f:d;
if(this.loaded&&!(d>this.width||f>this.height)){
var j=ig.system.scale,r=Math.floor(d*j),v=Math.floor(f*j),p=g?-1:1,h=n?-1:1;
if(g||n)ig.system.context.save(),ig.system.context.scale(p,h);
ig.system.context.drawImage(this.data,Math.floor(c*d)%this.width*j,Math.floor(c*d/this.width)*f*j,r,v,ig.system.getDrawPos(a)*p-(g?r:0),ig.system.getDrawPos(b)*h-(n?v:0),r,v);
(g||
n)&&ig.system.context.restore();
ig.Image.drawCount++
}
}
});
ig.Image.drawCount=0;
ig.Image.cache={

};
ig.Image.reloadCache=function(){
for(var a in ig.Image.cache)ig.Image.cache[a].reload()
}
});
ig.baked=!0;

ig.module("impact.font").requires("impact.image").defines(function(){
ig.Font=ig.Image.extend({
widthMap:[],indices:[],firstChar:32,alpha:1,letterSpacing:1,lineSpacing:0,onload:function(a){
this._loadMetrics(this.data);
this.parent(a)
},widthForString:function(a){
if(-1!==a.indexOf("\n")){
a=a.split("\n");
for(var b=0,c=0;
c<a.length;
c++)b=Math.max(b,this._widthForLine(a[c]));
return b
}return this._widthForLine(a)
},_widthForLine:function(a){
for(var b=0,c=0;
c<a.length;
c++)b+=this.widthMap[a.charCodeAt(c)-this.firstChar]+
this.letterSpacing;
return b
},heightForString:function(a){
return a.split("\n").length*(this.height+this.lineSpacing)
},draw:function(a,b,c,d){
"string"!=typeof a&&(a=a.toString());
if(-1!==a.indexOf("\n")){
a=a.split("\n");
for(var f=this.height+this.lineSpacing,g=0;
g<a.length;
g++)this.draw(a[g],b,c+g*f,d)
}else{
if(d==ig.Font.ALIGN.RIGHT||d==ig.Font.ALIGN.CENTER)g=this._widthForLine(a),b-=d==ig.Font.ALIGN.CENTER?g/2:g;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(g=0;
g<a.length;
g++)d=a.charCodeAt(g),
b+=this._drawChar(d-this.firstChar,b,c);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=a.length
}
},_drawChar:function(a,b,c){
if(!this.loaded||0>a||a>=this.indices.length)return 0;
var d=ig.system.scale,f=this.widthMap[a]*d,g=(this.height-2)*d;
ig.system.context.drawImage(this.data,this.indices[a]*d,0,f,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,g);
return this.widthMap[a]+this.letterSpacing
},_loadMetrics:function(a){
this.height=a.height-1;
this.widthMap=[];
this.indices=
[];
for(var b=ig.getImagePixels(a,0,a.height-1,a.width,1),c=0,d=0,f=0;
f<a.width;
f++){
var g=4*f+3;
127<b.data[g]?d++:128>b.data[g]&&d&&(this.widthMap.push(d),this.indices.push(f-d),c++,d=0)
}this.widthMap.push(d);
this.indices.push(f-d)
}
});
ig.Font.ALIGN={
LEFT:0,RIGHT:1,CENTER:2
}
});
ig.baked=!0;

ig.module("impact.sound").defines(function(){
ig.SoundManager=ig.Class.extend({
clips:{

},volume:1,format:null,init:function(){
if(!ig.Sound.enabled||!window.Audio)ig.Sound.enabled=!1;
else{
for(var a=new Audio,b=0;
b<ig.Sound.use.length;
b++){
var c=ig.Sound.use[b];
if(a.canPlayType(c.mime)){
this.format=c;
break
}
}this.format||(ig.Sound.enabled=!1)
}
},load:function(a,b,c){
var d=ig.prefix+a.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[a]){
if(b&&this.clips[a].length<ig.Sound.channels)for(b=this.clips[a].length;
b<
ig.Sound.channels;
b++){
var f=new Audio(d);
f.load();
this.clips[a].push(f)
}return this.clips[a][0]
}var g=new Audio(d);
c&&(g.addEventListener("canplaythrough",function j(b){
g.removeEventListener("canplaythrough",j,!1);
c(a,!0,b)
},!1),g.addEventListener("error",function(b){
c(a,!1,b)
},!1));
g.preload="auto";
g.load();
this.clips[a]=[g];
if(b)for(b=1;
b<ig.Sound.channels;
b++)f=new Audio(d),f.load(),this.clips[a].push(f);
return g
},get:function(a){
a=this.clips[a];
for(var b=0,c;
c=a[b++];
)if(c.paused||c.ended)return c.ended&&
(c.currentTime=0),c;
a[0].pause();
a[0].currentTime=0;
return a[0]
}
});
ig.Music=ig.Class.extend({
tracks:[],namedTracks:{

},currentTrack:null,currentIndex:0,random:!1,_volume:1,_loop:!1,_fadeInterval:0,_fadeTimer:null,_endedCallbackBound:null,init:function(){
this._endedCallbackBound=this._endedCallback.bind(this);
Object.defineProperty?(Object.defineProperty(this,"volume",{
get:this.getVolume.bind(this),set:this.setVolume.bind(this)
}),Object.defineProperty(this,"loop",{
get:this.getLooping.bind(this),set:this.setLooping.bind(this)
})):
this.__defineGetter__&&(this.__defineGetter__("volume",this.getVolume.bind(this)),this.__defineSetter__("volume",this.setVolume.bind(this)),this.__defineGetter__("loop",this.getLooping.bind(this)),this.__defineSetter__("loop",this.setLooping.bind(this)))
},add:function(a,b){
if(ig.Sound.enabled){
var c=ig.soundManager.load(a instanceof ig.Sound?a.path:a,!1);
c.loop=this._loop;
c.volume=this._volume;
c.addEventListener("ended",this._endedCallbackBound,!1);
this.tracks.push(c);
b&&(this.namedTracks[b]=c);
this.currentTrack||
(this.currentTrack=c)
}
},next:function(){
this.tracks.length&&(this.stop(),this.currentIndex=this.random?Math.floor(Math.random()*this.tracks.length):(this.currentIndex+1)%this.tracks.length,this.currentTrack=this.tracks[this.currentIndex],this.play())
},pause:function(){
this.currentTrack&&this.currentTrack.pause()
},stop:function(){
this.currentTrack&&(this.currentTrack.pause(),this.currentTrack.currentTime=0)
},play:function(a){
if(a&&this.namedTracks[a])a=this.namedTracks[a],a!=this.currentTrack&&(this.stop(),
this.currentTrack=a);
else if(!this.currentTrack)return;
this.currentTrack.play()
},getLooping:function(){
return this._loop
},setLooping:function(a){
this._loop=a;
for(var b in this.tracks)this.tracks[b].loop=a
},getVolume:function(){
return this._volume
},setVolume:function(a){
this._volume=a.limit(0,1);
for(var b in this.tracks)this.tracks[b].volume=this._volume
},fadeOut:function(a){
this.currentTrack&&(clearInterval(this._fadeInterval),this.fadeTimer=new ig.Timer(a),this._fadeInterval=setInterval(this._fadeStep.bind(this),
50))
},_fadeStep:function(){
var a=this.fadeTimer.delta().map(-this.fadeTimer.target,0,1,0).limit(0,1)*this._volume;
0.01>=a?(this.stop(),this.currentTrack.volume=this._volume,clearInterval(this._fadeInterval)):this.currentTrack.volume=a
},_endedCallback:function(){
this._loop?this.play():this.next()
}
});
ig.Sound=ig.Class.extend({
path:"",volume:1,currentClip:null,multiChannel:!0,init:function(a,b){
this.path=a;
this.multiChannel=!1!==b;
this.load()
},load:function(a){
ig.Sound.enabled?ig.ready?ig.soundManager.load(this.path,
this.multiChannel,a):ig.addResource(this):a&&a(this.path,!0)
},play:function(){
ig.Sound.enabled&&(this.currentClip=ig.soundManager.get(this.path),this.currentClip.volume=ig.soundManager.volume*this.volume,this.currentClip.play())
},stop:function(){
this.currentClip&&(this.currentClip.pause(),this.currentClip.currentTime=0)
}
});
ig.Sound.FORMAT={
MP3:{
ext:"mp3",mime:"audio/mpeg"
},M4A:{
ext:"m4a",mime:"audio/mp4;
 codecs=mp4a"
},OGG:{
ext:"ogg",mime:"audio/ogg;
 codecs=vorbis"
},WEBM:{
ext:"webm",mime:"audio/webm;
 codecs=vorbis"
},
CAF:{
ext:"caf",mime:"audio/x-caf"
}
};
ig.Sound.use=[ig.Sound.FORMAT.OGG,ig.Sound.FORMAT.MP3];
ig.Sound.channels=4;
ig.Sound.enabled=!0
});
ig.baked=!0;

ig.module("impact.loader").requires("impact.image","impact.font","impact.sound").defines(function(){
ig.Loader=ig.Class.extend({
resources:[],gameClass:null,status:0,done:!1,_unloaded:[],_drawStatus:0,_intervalId:0,_loadCallbackBound:null,_intervalLoad:null,loadIndex:0,actualStatus:0,init:function(a,b){
this.gameClass=a;
this.resources=b;
this._loadCallbackBound=this._loadCallback.bind(this);
for(var c=0;
c<this.resources.length;
c++)this._unloaded.push(this.resources[c].path)
},load:function(){
ig.system.clear("#000");

this.resources.length?(this._intervalLoad=setInterval(this.loadRes.bind(this),16),this._intervalId=setInterval(this.draw.bind(this),16)):this.end()
},loadRes:function(){
this.loadIndex>this.resources.length-1?clearInterval(this._intervalLoad):(this.loadResource(this.resources[this.loadIndex]),this.loadIndex++)
},loadResource:function(a){
a.load(this._loadCallbackBound)
},end:function(){
this.done||(this.done=!0,clearInterval(this._intervalId),ig.system.setGame(this.gameClass))
},draw:function(){
this._drawStatus+=
(this.status-this._drawStatus)/5;
this._drawStatus<this.status&&(this._drawStatus+=(this.status-this._drawStatus)/5);
0.99<=this._drawStatus&&(0==this._unloaded.length&&(console.log("done"),setTimeout(this.end.bind(this),150),clearInterval(this._intervalId)),this._drawStatus=1);
var a=ig.system.scale,b=0.6*ig.system.width,c=0.1*ig.system.height,d=0.5*ig.system.width-b/2,f=0.5*ig.system.height-c/2;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,480,320);
ig.system.context.fillStyle="#fff";

ig.system.context.fillRect(d*a,f*a,b*a,c*a);
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(d*a+a,f*a+a,b*a-a-a,c*a-a-a);
ig.system.context.fillStyle="#fff";
ig.system.context.fillRect(d*a,f*a,b*a*this._drawStatus,c*a)
},_loadCallback:function(a,b){
if(b)this._unloaded.erase(a);
else throw"Failed to load resource: "+a;
this.status=1-this._unloaded.length/this.resources.length
}
})
});
ig.baked=!0;

ig.module("impact.timer").defines(function(){
ig.Timer=ig.Class.extend({
target:0,base:0,last:0,pausedAt:0,init:function(a){
this.last=this.base=ig.Timer.time;
this.target=a||0
},set:function(a){
this.target=a||0;
this.base=ig.Timer.time;
this.pausedAt=0
},reset:function(){
this.base=ig.Timer.time;
this.pausedAt=0
},tick:function(){
var a=ig.Timer.time-this.last;
this.last=ig.Timer.time;
return this.pausedAt?0:a
},delta:function(){
return(this.pausedAt||ig.Timer.time)-this.base-this.target
},pause:function(){
this.pausedAt||
(this.pausedAt=ig.Timer.time)
},unpause:function(){
this.pausedAt&&(this.base+=ig.Timer.time-this.pausedAt,this.pausedAt=0)
}
});
ig.Timer._last=0;
ig.Timer.time=Number.MIN_VALUE;
ig.Timer.timeScale=1;
ig.Timer.maxStep=0.05;
ig.Timer.step=function(){
var a=Date.now();
ig.Timer.time+=Math.min((a-ig.Timer._last)/1E3,ig.Timer.maxStep)*ig.Timer.timeScale;
ig.Timer._last=a
}
});
ig.baked=!0;

ig.module("impact.system").requires("impact.timer","impact.image").defines(function(){
ig.System=ig.Class.extend({
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(a,b,c,d,f){
this.fps=b;
this.clock=new ig.Timer;
this.canvas=ig.$(a);
this.resize(c,d,f);
this.context=this.canvas.getContext("2d");
this.getDrawPos=ig.System.drawMode;
1!=this.scale&&(ig.System.scaleMode=ig.System.SCALE.CRISP);

ig.System.scaleMode(this.canvas,this.context)
},resize:function(a,b,c){
this.width=a;
this.height=b;
this.scale=c||this.scale;
this.realWidth=this.width*this.scale;
this.realHeight=this.height*this.scale;
this.canvas.width=this.realWidth;
this.canvas.height=this.realHeight
},setGame:function(a){
this.running?this.newGameClass=a:this.setGameNow(a)
},setGameNow:function(a){
ig.game=new a;
ig.system.setDelegate(ig.game)
},setDelegate:function(a){
if("function"==typeof a.run)this.delegate=a,this.startRunLoop();
else throw"System.setDelegate: No run() function in object";


},stopRunLoop:function(){
ig.clearAnimation(this.animationId);
this.running=!1
},startRunLoop:function(){
this.stopRunLoop();
this.animationId=ig.setAnimation(this.run.bind(this),this.canvas);
this.running=!0
},clear:function(a){
this.context.fillStyle=a;
this.context.fillRect(0,0,this.realWidth,this.realHeight)
},run:function(){
ig.Timer.step();
this.tick=this.clock.tick();
this.delegate.run();
ig.input.clearPressed();
this.newGameClass&&(this.setGameNow(this.newGameClass),this.newGameClass=null)
},getDrawPos:null
});

ig.System.DRAW={
AUTHENTIC:function(a){
return Math.round(a)*this.scale
},SMOOTH:function(a){
return Math.round(a*this.scale)
},SUBPIXEL:function(a){
return a*this.scale
}
};
ig.System.drawMode=ig.System.DRAW.SMOOTH;
ig.System.SCALE={
CRISP:function(a,b){
ig.setVendorAttribute(b,"imageSmoothingEnabled",!1);
a.style.imageRendering="-moz-crisp-edges";
a.style.imageRendering="-o-crisp-edges";
a.style.imageRendering="-webkit-optimize-contrast";
a.style.imageRendering="crisp-edges";
a.style.msInterpolationMode="nearest-neighbor"
},
SMOOTH:function(a,b){
ig.setVendorAttribute(b,"imageSmoothingEnabled",!0);
a.style.imageRendering="";
a.style.msInterpolationMode=""
}
};
ig.System.scaleMode=ig.System.SCALE.SMOOTH
});
ig.baked=!0;

ig.module("impact.input").defines(function(){
ig.KEY={
MOUSE1:-1,MOUSE2:-3,MWHEEL_UP:-4,MWHEEL_DOWN:-5,BACKSPACE:8,TAB:9,ENTER:13,PAUSE:19,CAPS:20,ESC:27,SPACE:32,PAGE_UP:33,PAGE_DOWN:34,END:35,HOME:36,LEFT_ARROW:37,UP_ARROW:38,RIGHT_ARROW:39,DOWN_ARROW:40,INSERT:45,DELETE:46,_0:48,_1:49,_2:50,_3:51,_4:52,_5:53,_6:54,_7:55,_8:56,_9:57,A:65,B:66,C:67,D:68,E:69,F:70,G:71,H:72,I:73,J:74,K:75,L:76,M:77,N:78,O:79,P:80,Q:81,R:82,S:83,T:84,U:85,V:86,W:87,X:88,Y:89,Z:90,NUMPAD_0:96,NUMPAD_1:97,NUMPAD_2:98,
NUMPAD_3:99,NUMPAD_4:100,NUMPAD_5:101,NUMPAD_6:102,NUMPAD_7:103,NUMPAD_8:104,NUMPAD_9:105,MULTIPLY:106,ADD:107,SUBSTRACT:109,DECIMAL:110,DIVIDE:111,F1:112,F2:113,F3:114,F4:115,F5:116,F6:117,F7:118,F8:119,F9:120,F10:121,F11:122,F12:123,SHIFT:16,CTRL:17,ALT:18,PLUS:187,COMMA:188,MINUS:189,PERIOD:190
};
ig.Input=ig.Class.extend({
bindings:{

},actions:{

},presses:{

},locks:{

},delayedKeyup:{

},isUsingMouse:!1,isUsingKeyboard:!1,isUsingAccelerometer:!1,mouse:{
x:0,y:0
},accel:{
x:0,y:0,z:0
},initMouse:function(){
if(!this.isUsingMouse){
this.isUsingMouse=
!0;
var a=this.mousewheel.bind(this);
ig.system.canvas.addEventListener("mousewheel",a,!1);
ig.system.canvas.addEventListener("DOMMouseScroll",a,!1);
ig.system.canvas.addEventListener("contextmenu",this.contextmenu.bind(this),!1);
ig.system.canvas.addEventListener("mousedown",this.keydown.bind(this),!1);
ig.system.canvas.addEventListener("mouseup",this.keyup.bind(this),!1);
ig.system.canvas.addEventListener("mousemove",this.mousemove.bind(this),!1);
ig.ua.touchDevice&&(ig.system.canvas.addEventListener("touchstart",
this.keydown.bind(this),!1),ig.system.canvas.addEventListener("touchend",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1),ig.system.canvas.addEventListener("MSPointerDown",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("MSPointerUp",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("MSPointerMove",this.mousemove.bind(this),!1),ig.system.canvas.style.msTouchAction="none")
}
},initKeyboard:function(){
this.isUsingKeyboard||(this.isUsingKeyboard=
!0,window.addEventListener("keydown",this.keydown.bind(this),!1),window.addEventListener("keyup",this.keyup.bind(this),!1))
},initAccelerometer:function(){
this.isUsingAccelerometer||window.addEventListener("devicemotion",this.devicemotion.bind(this),!1)
},mousewheel:function(a){
var b=this.bindings[0<(a.wheelDelta?a.wheelDelta:-1*a.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
b&&(this.actions[b]=!0,this.presses[b]=!0,this.delayedKeyup[b]=!0,a.stopPropagation(),a.preventDefault())
},mousemove:function(a){
var b=
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,c=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,b=ig.system.scale*(b/ig.system.realWidth),c=ig.system.scale*(c/ig.system.realHeight),d={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(d=ig.system.canvas.getBoundingClientRect());
a=a.touches?a.touches[0]:a;
this.mouse.x=(a.clientX-d.left)/b;
this.mouse.y=(a.clientY-d.top)/c
},contextmenu:function(a){
this.bindings[ig.KEY.MOUSE2]&&(a.stopPropagation(),a.preventDefault())
},
keydown:function(a){
var b=a.target.tagName;
if(!("INPUT"==b||"TEXTAREA"==b))if(b="keydown"==a.type?a.keyCode:2==a.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,0>b&&window.focus(),("touchstart"==a.type||"mousedown"==a.type)&&this.mousemove(a),b=this.bindings[b])this.actions[b]=!0,this.locks[b]||(this.presses[b]=!0,this.locks[b]=!0),a.stopPropagation(),a.preventDefault()
},keyup:function(a){
var b=a.target.tagName;
if(!("INPUT"==b||"TEXTAREA"==b))if(b=this.bindings["keyup"==a.type?a.keyCode:2==a.button?ig.KEY.MOUSE2:
ig.KEY.MOUSE1])this.delayedKeyup[b]=!0,a.stopPropagation(),a.preventDefault()
},devicemotion:function(a){
this.accel=a.accelerationIncludingGravity
},bind:function(a,b){
0>a?this.initMouse():0<a&&this.initKeyboard();
this.bindings[a]=b
},bindTouch:function(a,b){
var c=ig.$(a),d=this;
c.addEventListener("touchstart",function(a){
d.touchStart(a,b)
},!1);
c.addEventListener("touchend",function(a){
d.touchEnd(a,b)
},!1);
c.addEventListener("MSPointerDown",function(a){
d.touchStart(a,b)
},!1);
c.addEventListener("MSPointerUp",
function(a){
d.touchEnd(a,b)
},!1)
},unbind:function(a){
this.delayedKeyup[this.bindings[a]]=!0;
this.bindings[a]=null
},unbindAll:function(){
this.bindings={

};
this.actions={

};
this.presses={

};
this.locks={

};
this.delayedKeyup={

}
},state:function(a){
return this.actions[a]
},pressed:function(a){
return this.presses[a]
},released:function(a){
return!!this.delayedKeyup[a]
},clearPressed:function(){
for(var a in this.delayedKeyup)this.actions[a]=!1,this.locks[a]=!1;
this.delayedKeyup={

};
this.presses={

}
},touchStart:function(a,
b){
this.actions[b]=!0;
this.presses[b]=!0;
a.stopPropagation();
a.preventDefault();
return!1
},touchEnd:function(a,b){
this.delayedKeyup[b]=!0;
a.stopPropagation();
a.preventDefault();
return!1
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(a,b,c,d,f,g,n){
ig.system=new ig.System(a,c,d,f,g||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (n||ig.Loader)(b,ig.resources)).load()
}
});
ig.baked=!0;

ig.module("impact.animation").requires("impact.timer","impact.image").defines(function(){
ig.AnimationSheet=ig.Class.extend({
width:8,height:8,image:null,init:function(a,b,c){
this.width=b;
this.height=c;
this.image=new ig.Image(a)
}
});
ig.Animation=ig.Class.extend({
sheet:null,timer:null,sequence:[],flip:{
x:!1,y:!1
},pivot:{
x:0,y:0
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(a,b,c,d){
this.sheet=a;
this.pivot={
x:a.width/2,y:a.height/2
};
this.timer=new ig.Timer;
this.frameTime=b;
this.sequence=c;

this.stop=!!d;
this.tile=this.sequence[0]
},rewind:function(){
this.timer.set();
this.frame=this.loopCount=0;
this.tile=this.sequence[0];
return this
},gotoFrame:function(a){
this.timer.set(this.frameTime*-a-1E-4);
this.update()
},gotoRandomFrame:function(){
this.gotoFrame(Math.floor(Math.random()*this.sequence.length))
},update:function(){
var a=Math.floor(this.timer.delta()/this.frameTime);
this.loopCount=Math.floor(a/this.sequence.length);
this.frame=this.stop&&0<this.loopCount?this.sequence.length-1:a%this.sequence.length;

this.tile=this.sequence[this.frame]
},draw:function(a,b){
var c=Math.max(this.sheet.width,this.sheet.height);
a>ig.system.width||(b>ig.system.height||0>a+c||0>b+c)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(a,b,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(a+this.pivot.x),ig.system.getDrawPos(b+this.pivot.y)),ig.system.context.rotate(this.angle),
this.sheet.image.drawTile(-this.pivot.x,-this.pivot.y,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y),ig.system.context.restore()),1!=this.alpha&&(ig.system.context.globalAlpha=1))
}
})
});
ig.baked=!0;

ig.module("impact.entity").requires("impact.animation","impact.impact").defines(function(){
ig.Entity=ig.Class.extend({
id:0,settings:{

},size:{
x:16,y:16
},offset:{
x:0,y:0
},pos:{
x:0,y:0
},last:{
x:0,y:0
},vel:{
x:0,y:0
},accel:{
x:0,y:0
},friction:{
x:0,y:0
},maxVel:{
x:100,y:100
},zIndex:0,gravityFactor:1,standing:!1,bounciness:0,minBounceVelocity:40,anims:{

},animSheet:null,currentAnim:null,health:10,type:0,checkAgainst:0,collides:0,_killed:!1,slopeStanding:{
min:(44).toRad(),max:(136).toRad()
},init:function(a,
b,c){
this.id=++ig.Entity._lastId;
this.pos.x=this.last.x=a;
this.pos.y=this.last.y=b;
ig.merge(this,c)
},reset:function(a,b,c){
var d=this.constructor.prototype;
this.pos.x=a;
this.pos.y=b;
this.last.x=a;
this.last.y=b;
this.vel.x=d.vel.x;
this.vel.y=d.vel.y;
this.accel.x=d.accel.x;
this.accel.y=d.accel.y;
this.health=d.health;
this._killed=d._killed;
this.standing=d.standing;
this.type=d.type;
this.checkAgainst=d.checkAgainst;
this.collides=d.collides;
ig.merge(this,c)
},addAnim:function(a,b,c,d){
if(!this.animSheet)throw"No animSheet to add the animation "+
a+" to.";
b=new ig.Animation(this.animSheet,b,c,d);
this.anims[a]=b;
this.currentAnim||(this.currentAnim=b);
return b
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var a=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*
ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(a);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(a,b,c,d){
return b?(a+b*ig.system.tick).limit(-d,d):c?(b=c*ig.system.tick,0<a-b?a-b:0>a+b?a+b:0):a.limit(-d,d)
},handleMovementTrace:function(a){
this.standing=!1;
a.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
a.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>
this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(a.collision.slope){
var b=a.collision.slope;
if(0<this.bounciness){
var c=this.vel.x*b.nx+this.vel.y*b.ny;
this.vel.x=(this.vel.x-2*b.nx*c)*this.bounciness;
this.vel.y=(this.vel.y-2*b.ny*c)*this.bounciness
}else c=(this.vel.x*b.x+this.vel.y*b.y)/(b.x*b.x+b.y*b.y),this.vel.x=b.x*c,this.vel.y=b.y*c,b=Math.atan2(b.x,b.y),b>this.slopeStanding.min&&b<this.slopeStanding.max&&(this.standing=!0)
}this.pos=a.pos
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-
this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},kill:function(){
ig.game.removeEntity(this)
},receiveDamage:function(a){
this.health-=a;
0>=this.health&&this.kill()
},touches:function(a){
return!(this.pos.x>=a.pos.x+a.size.x||this.pos.x+this.size.x<=a.pos.x||this.pos.y>=a.pos.y+a.size.y||this.pos.y+this.size.y<=a.pos.y)
},distanceTo:function(a){
var b=this.pos.x+this.size.x/2-(a.pos.x+a.size.x/2);
a=this.pos.y+this.size.y/2-(a.pos.y+a.size.y/2);
return Math.sqrt(b*b+a*a)
},angleTo:function(a){
return Math.atan2(a.pos.y+
a.size.y/2-(this.pos.y+this.size.y/2),a.pos.x+a.size.x/2-(this.pos.x+this.size.x/2))
},check:function(){

},collideWith:function(){

},ready:function(){

},erase:function(){

}
});
ig.Entity._lastId=0;
ig.Entity.COLLIDES={
NEVER:0,LITE:1,PASSIVE:2,ACTIVE:4,FIXED:8
};
ig.Entity.TYPE={
NONE:0,A:1,B:2,BOTH:3
};
ig.Entity.checkPair=function(a,b){
a.checkAgainst&b.type&&a.check(b);
b.checkAgainst&a.type&&b.check(a);
a.collides&&(b.collides&&a.collides+b.collides>ig.Entity.COLLIDES.ACTIVE)&&ig.Entity.solveCollision(a,b)
};
ig.Entity.solveCollision=
function(a,b){
var c=null;
if(a.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)c=a;
else if(b.collides==ig.Entity.COLLIDES.LITE||a.collides==ig.Entity.COLLIDES.FIXED)c=b;
a.last.x+a.size.x>b.last.x&&a.last.x<b.last.x+b.size.x?(a.last.y<b.last.y?ig.Entity.seperateOnYAxis(a,b,c):ig.Entity.seperateOnYAxis(b,a,c),a.collideWith(b,"y"),b.collideWith(a,"y")):a.last.y+a.size.y>b.last.y&&a.last.y<b.last.y+b.size.y&&(a.last.x<b.last.x?ig.Entity.seperateOnXAxis(a,b,c):ig.Entity.seperateOnXAxis(b,
a,c),a.collideWith(b,"x"),b.collideWith(a,"x"))
};
ig.Entity.seperateOnXAxis=function(a,b,c){
var d=a.pos.x+a.size.x-b.pos.x;
c?(c.vel.x=-c.vel.x*c.bounciness+(a===c?b:a).vel.x,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,c==a?-d:d,0,c.size.x,c.size.y),c.pos.x=b.pos.x):(c=(a.vel.x-b.vel.x)/2,a.vel.x=-c,b.vel.x=c,c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,-d/2,0,a.size.x,a.size.y),a.pos.x=Math.floor(c.pos.x),a=ig.game.collisionMap.trace(b.pos.x,b.pos.y,d/2,0,b.size.x,b.size.y),b.pos.x=Math.ceil(a.pos.x))
};

ig.Entity.seperateOnYAxis=function(a,b,c){
var d=a.pos.y+a.size.y-b.pos.y;
if(c){
b=a===c?b:a;
c.vel.y=-c.vel.y*c.bounciness+b.vel.y;
var f=0;
c==a&&Math.abs(c.vel.y-b.vel.y)<c.minBounceVelocity&&(c.standing=!0,f=b.vel.x*ig.system.tick);
a=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f,c==a?-d:d,c.size.x,c.size.y);
c.pos.y=a.pos.y;
c.pos.x=a.pos.x
}else ig.game.gravity&&(b.standing||0<a.vel.y)?(c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,0,-(a.pos.y+a.size.y-b.pos.y),a.size.x,a.size.y),a.pos.y=c.pos.y,0<a.bounciness&&
a.vel.y>a.minBounceVelocity?a.vel.y*=-a.bounciness:(a.standing=!0,a.vel.y=0)):(c=(a.vel.y-b.vel.y)/2,a.vel.y=-c,b.vel.y=c,f=b.vel.x*ig.system.tick,c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,f,-d/2,a.size.x,a.size.y),a.pos.y=c.pos.y,a=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,d/2,b.size.x,b.size.y),b.pos.y=a.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(a,b){
this.tilesize=a;
this.data=b;
this.height=b.length;
this.width=b[0].length;
this.pxWidth=this.width*this.tilesize;
this.pxHeight=this.height*this.tilesize
},getTile:function(a,b){
var c=Math.floor(a/this.tilesize),d=Math.floor(b/this.tilesize);
return 0<=c&&c<this.width&&0<=d&&d<this.height?this.data[d][c]:0
},setTile:function(a,b,c){
a=Math.floor(a/this.tilesize);
b=Math.floor(b/
this.tilesize);
0<=a&&a<this.width&&(0<=b&&b<this.height)&&(this.data[b][a]=c)
}
})
});
ig.baked=!0;

ig.module("impact.collision-map").requires("impact.map").defines(function(){
ig.CollisionMap=ig.Map.extend({
lastSlope:1,tiledef:null,init:function(a,b,f){
this.parent(a,b);
this.tiledef=f||ig.CollisionMap.defaultTileDef;
for(var g in this.tiledef)g|0>this.lastSlope&&(this.lastSlope=g|0)
},trace:function(a,b,f,g,n,j){
var r={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:a,y:b
},tile:{
x:0,y:0
}
},v=Math.ceil(Math.max(Math.abs(f),Math.abs(g))/this.tilesize);
if(1<v)for(var p=f/v,h=g/v,m=0;
m<v&&(p||h)&&!(this._traceStep(r,
a,b,p,h,n,j,f,g,m),a=r.pos.x,b=r.pos.y,r.collision.x&&(f=p=0),r.collision.y&&(g=h=0),r.collision.slope);
m++);
else this._traceStep(r,a,b,f,g,n,j,f,g,0);
return r
},_traceStep:function(a,b,f,g,n,j,r,v,p,h){
a.pos.x+=g;
a.pos.y+=n;
var m=0;
if(g){
var u=0<g?j:0,E=0>g?this.tilesize:0,m=Math.max(Math.floor(f/this.tilesize),0),I=Math.min(Math.ceil((f+r)/this.tilesize),this.height);
g=Math.floor((a.pos.x+u)/this.tilesize);
var A=Math.floor((b+u)/this.tilesize);
if(0<h||g==A||0>A||A>=this.width)A=-1;
if(0<=g&&g<this.width)for(var H=
m;
H<I&&!(-1!=A&&(m=this.data[H][A],1<m&&m<=this.lastSlope&&this._checkTileDef(a,m,b,f,v,p,j,r,A,H)));
H++)if(m=this.data[H][g],1==m||m>this.lastSlope||1<m&&this._checkTileDef(a,m,b,f,v,p,j,r,g,H)){
if(1<m&&m<=this.lastSlope&&a.collision.slope)break;
a.collision.x=!0;
a.tile.x=m;
b=a.pos.x=g*this.tilesize-u+E;
v=0;
break
}
}if(n){
u=0<n?r:0;
n=0>n?this.tilesize:0;
m=Math.max(Math.floor(a.pos.x/this.tilesize),0);
E=Math.min(Math.ceil((a.pos.x+j)/this.tilesize),this.width);
H=Math.floor((a.pos.y+u)/this.tilesize);

I=Math.floor((f+u)/this.tilesize);
if(0<h||H==I||0>I||I>=this.height)I=-1;
if(0<=H&&H<this.height)for(g=m;
g<E&&!(-1!=I&&(m=this.data[I][g],1<m&&m<=this.lastSlope&&this._checkTileDef(a,m,b,f,v,p,j,r,g,I)));
g++)if(m=this.data[H][g],1==m||m>this.lastSlope||1<m&&this._checkTileDef(a,m,b,f,v,p,j,r,g,H)){
if(1<m&&m<=this.lastSlope&&a.collision.slope)break;
a.collision.y=!0;
a.tile.y=m;
a.pos.y=H*this.tilesize-u+n;
break
}
}
},_checkTileDef:function(a,b,f,g,n,j,r,v,p,h){
var m=this.tiledef[b];
if(!m)return!1;
b=(m[2]-
m[0])*this.tilesize;
var u=(m[3]-m[1])*this.tilesize,E=m[4];
r=f+n+(0>u?r:0)-(p+m[0])*this.tilesize;
v=g+j+(0<b?v:0)-(h+m[1])*this.tilesize;
if(0<b*v-u*r){
if(0>n*-u+j*b)return E;
p=Math.sqrt(b*b+u*u);
h=u/p;
p=-b/p;
var I=r*h+v*p,m=h*I,I=p*I;
if(m*m+I*I>=n*n+j*j)return E||0.5>b*(v-j)-u*(r-n);
a.pos.x=f+n-m;
a.pos.y=g+j-I;
a.collision.slope={
x:b,y:u,nx:h,ny:p
};
return!0
}return!1
}
});
var a=1/3,b=2/3;
ig.CollisionMap.defaultTileDef={
5:[0,1,1,b,!0],6:[0,b,1,a,!0],7:[0,a,1,0,!0],3:[0,1,1,0.5,!0],4:[0,0.5,1,0,!0],2:[0,
1,1,0,!0],10:[0.5,1,1,0,!0],21:[0,1,0.5,0,!0],32:[b,1,1,0,!0],43:[a,1,b,0,!0],54:[0,1,a,0,!0],27:[0,0,1,a,!0],28:[0,a,1,b,!0],29:[0,b,1,1,!0],25:[0,0,1,0.5,!0],26:[0,0.5,1,1,!0],24:[0,0,1,1,!0],11:[0,0,0.5,1,!0],22:[0.5,0,1,1,!0],33:[0,0,a,1,!0],44:[a,0,b,1,!0],55:[b,0,1,1,!0],16:[1,a,0,0,!0],17:[1,b,0,a,!0],18:[1,1,0,b,!0],14:[1,0.5,0,0,!0],15:[1,1,0,0.5,!0],13:[1,1,0,0,!0],8:[0.5,1,0,0,!0],19:[1,1,0.5,0,!0],30:[a,1,0,0,!0],41:[b,1,a,0,!0],52:[1,1,b,0,!0],38:[1,b,0,1,!0],39:[1,a,0,b,!0],40:[1,0,
0,a,!0],36:[1,0.5,0,1,!0],37:[1,0,0,0.5,!0],35:[1,0,0,1,!0],9:[1,0,0.5,1,!0],20:[0.5,0,0,1,!0],31:[1,0,b,1,!0],42:[b,0,a,1,!0],53:[a,0,0,1,!0],12:[0,0,1,0,!1],23:[1,1,0,1,!1],34:[1,0,1,1,!1],45:[0,1,0,0,!1]
};
ig.CollisionMap.staticNoCollision={
trace:function(a,b,f,g){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:a+f,y:b+g
},tile:{
x:0,y:0
}
}
}
}
});
ig.baked=!0;

ig.module("impact.background-map").requires("impact.map","impact.image").defines(function(){
ig.BackgroundMap=ig.Map.extend({
tiles:null,scroll:{
x:0,y:0
},distance:1,repeat:!1,tilesetName:"",foreground:!1,enabled:!0,preRender:!1,preRenderedChunks:null,chunkSize:512,debugChunks:!1,anims:{

},init:function(a,b,c){
this.parent(a,b);
this.setTileset(c)
},setTileset:function(a){
this.tilesetName=a instanceof ig.Image?a.path:a;
this.tiles=new ig.Image(this.tilesetName);
this.preRenderedChunks=null
},setScreenPos:function(a,
b){
this.scroll.x=a/this.distance;
this.scroll.y=b/this.distance
},preRenderMapToChunks:function(){
var a=this.width*this.tilesize*ig.system.scale,b=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(a,b),this.chunkSize);
var c=Math.ceil(a/this.chunkSize),d=Math.ceil(b/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<d;
f++){
this.preRenderedChunks[f]=[];
for(var g=0;
g<c;
g++)this.preRenderedChunks[f][g]=this.preRenderChunk(g,f,g==c-1?a-g*this.chunkSize:this.chunkSize,f==d-1?
b-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(a,b,c,d){
var f=c/this.tilesize/ig.system.scale+1,g=d/this.tilesize/ig.system.scale+1,n=a*this.chunkSize/ig.system.scale%this.tilesize,j=b*this.chunkSize/ig.system.scale%this.tilesize;
a=Math.floor(a*this.chunkSize/this.tilesize/ig.system.scale);
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
var r=ig.$new("canvas");
r.width=c;
r.height=d;
r.retinaResolutionEnabled=!1;
d=r.getContext("2d");
ig.System.scaleMode(r,d);
c=ig.system.context;

ig.system.context=d;
for(d=0;
d<f;
d++)for(var v=0;
v<g;
v++)if(d+a<this.width&&v+b<this.height){
var p=this.data[v+b][d+a];
p&&this.tiles.drawTile(d*this.tilesize-n,v*this.tilesize-j,p-1,this.tilesize)
}ig.system.context=c;
return r
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var a=ig.system.getDrawPos(this.scroll.x),b=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var c=
this.width*this.tilesize*ig.system.scale,a=(a%c+c)%c,c=this.height*this.tilesize*ig.system.scale,b=(b%c+c)%c;
var c=Math.max(Math.floor(a/this.chunkSize),0),d=Math.max(Math.floor(b/this.chunkSize),0),f=Math.ceil((a+ig.system.realWidth)/this.chunkSize),g=Math.ceil((b+ig.system.realHeight)/this.chunkSize),n=this.preRenderedChunks[0].length,j=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,n),g=Math.min(g,j));
for(var r=0;
d<g;
d++){
for(var v=0,p=c;
p<f;
p++){
var h=this.preRenderedChunks[d%j][p%n],
m=-a+p*this.chunkSize-v,u=-b+d*this.chunkSize-r;
ig.system.context.drawImage(h,m,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(m,u,this.chunkSize,this.chunkSize));
this.repeat&&(h.width<this.chunkSize&&m+h.width<ig.system.realWidth)&&(v+=this.chunkSize-h.width,f++)
}this.repeat&&(h.height<this.chunkSize&&u+h.height<ig.system.realHeight)&&(r+=this.chunkSize-h.height,g++)
}
},drawTiled:function(){
for(var a=0,b=null,c=(this.scroll.x/this.tilesize).toInt(),
d=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,g=this.scroll.y%this.tilesize,n=-f-this.tilesize,f=ig.system.width+this.tilesize-f,j=ig.system.height+this.tilesize-g,r=-1,g=-g-this.tilesize;
g<j;
r++,g+=this.tilesize){
var v=r+d;
if(v>=this.height||0>v){
if(!this.repeat)continue;
v=(v%this.height+this.height)%this.height
}for(var p=-1,h=n;
h<f;
p++,h+=this.tilesize){
a=p+c;
if(a>=this.width||0>a){
if(!this.repeat)continue;
a=(a%this.width+this.width)%this.width
}if(a=this.data[v][a])(b=this.anims[a-
1])?b.draw(h,g):this.tiles.drawTile(h,g,a-1,this.tilesize)
}
}
}
})
});
ig.baked=!0;

ig.module("impact.game").requires("impact.impact","impact.entity","impact.collision-map","impact.background-map").defines(function(){
ig.Game=ig.Class.extend({
clearColor:"#000000",gravity:0,screen:{
x:0,y:0
},_rscreen:{
x:0,y:0
},entities:[],namedEntities:{

},collisionMap:ig.CollisionMap.staticNoCollision,backgroundMaps:[],backgroundAnims:{

},autoSort:!1,sortBy:null,cellSize:64,_deferredKill:[],_levelToLoad:null,_doSortEntities:!1,staticInstantiate:function(){
this.sortBy=this.sortBy||ig.Game.SORT.Z_INDEX;

ig.game=this;
return null
},loadLevel:function(a){
this.screen={
x:0,y:0
};
this.entities=[];
this.namedEntities={

};
for(var b=0;
b<a.entities.length;
b++){
var c=a.entities[b];
this.spawnEntity(c.type,c.x,c.y,c.settings)
}this.sortEntities();
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(b=0;
b<a.layer.length;
b++)if(c=a.layer[b],"collision"==c.name)this.collisionMap=new ig.CollisionMap(c.tilesize,c.data);
else{
var d=new ig.BackgroundMap(c.tilesize,c.data,c.tilesetName);
d.anims=this.backgroundAnims[c.tilesetName]||
{

};
d.repeat=c.repeat;
d.distance=c.distance;
d.foreground=!!c.foreground;
d.preRender=!!c.preRender;
d.name=c.name;
this.backgroundMaps.push(d)
}for(b=0;
b<this.entities.length;
b++)this.entities[b].ready()
},loadLevelDeferred:function(a){
this._levelToLoad=a
},getMapByName:function(a){
if("collision"==a)return this.collisionMap;
for(var b=0;
b<this.backgroundMaps.length;
b++)if(this.backgroundMaps[b].name==a)return this.backgroundMaps[b];
return null
},getEntityByName:function(a){
return this.namedEntities[a]
},getEntitiesByType:function(a){
a=
"string"===typeof a?ig.global[a]:a;
for(var b=[],c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
d instanceof a&&!d._killed&&b.push(d)
}return b
},spawnEntity:function(a,b,c,d){
var f="string"===typeof a?ig.global[a]:a;
if(!f)throw"Can't spawn entity of type "+a;
a=new f(b,c,d||{

});
this.entities.push(a);
a.name&&(this.namedEntities[a.name]=a);
return a
},sortEntities:function(){
this.entities.sort(this.sortBy)
},sortEntitiesDeferred:function(){
this._doSortEntities=!0
},removeEntity:function(a){
a.name&&
delete this.namedEntities[a.name];
a._killed=!0;
a.type=ig.Entity.TYPE.NONE;
a.checkAgainst=ig.Entity.TYPE.NONE;
a.collides=ig.Entity.COLLIDES.NEVER;
this._deferredKill.push(a)
},run:function(){
this.update();
this.draw()
},update:function(){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),this._levelToLoad=null);
this.updateEntities();
this.checkEntities();
for(var a=0;
a<this._deferredKill.length;
a++)this._deferredKill[a].erase(),this.entities.erase(this._deferredKill[a]);
this._deferredKill=[];
if(this._doSortEntities||
this.autoSort)this.sortEntities(),this._doSortEntities=!1;
for(var b in this.backgroundAnims){
var a=this.backgroundAnims[b],c;
for(c in a)a[c].update()
}
},updateEntities:function(){
for(var a=0;
a<this.entities.length;
a++){
var b=this.entities[a];
b._killed||b.update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var a;
for(a=0;
a<this.backgroundMaps.length;
a++){
var b=
this.backgroundMaps[a];
if(b.foreground)break;
b.setScreenPos(this.screen.x,this.screen.y);
b.draw()
}this.drawEntities();
for(a;
a<this.backgroundMaps.length;
a++)b=this.backgroundMaps[a],b.setScreenPos(this.screen.x,this.screen.y),b.draw()
},drawEntities:function(){
for(var a=0;
a<this.entities.length;
a++)this.entities[a].draw()
},checkEntities:function(){
for(var a={

},b=0;
b<this.entities.length;
b++){
var c=this.entities[b];
if(!(c.type==ig.Entity.TYPE.NONE&&c.checkAgainst==ig.Entity.TYPE.NONE&&c.collides==ig.Entity.COLLIDES.NEVER))for(var d=
{

},f=Math.floor(c.pos.y/this.cellSize),g=Math.floor((c.pos.x+c.size.x)/this.cellSize)+1,n=Math.floor((c.pos.y+c.size.y)/this.cellSize)+1,j=Math.floor(c.pos.x/this.cellSize);
j<g;
j++)for(var r=f;
r<n;
r++)if(a[j])if(a[j][r]){
for(var v=a[j][r],p=0;
p<v.length;
p++)c.touches(v[p])&&!d[v[p].id]&&(d[v[p].id]=!0,ig.Entity.checkPair(c,v[p]));
v.push(c)
}else a[j][r]=[c];
else a[j]={

},a[j][r]=[c]
}
}
});
ig.Game.SORT={
Z_INDEX:function(a,b){
return a.zIndex-b.zIndex
},POS_X:function(a,b){
return a.pos.x+a.size.x-(b.pos.x+
b.size.x)
},POS_Y:function(a,b){
return a.pos.y+a.size.y-(b.pos.y+b.size.y)
}
}
});
ig.baked=!0;

ig.module("game.loader.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
background:new ig.Image("media/game/graphics/splash/loading.jpg"),endTimeout:100,statusPrecision:0.99,statusDivisor:5,init:function(a,b){
this.parent(a,b);
ig.apiHandler.run("MJSPreroll")
},end:function(){
if(!this.done&&(this.done=!0,clearInterval(this._intervalId),ig.system.setGame(MyGame),ig.ua.mobile)){
var a=ig.domHandler.getElementById("#play");
ig.domHandler.show(a);

var b=ig.domHandler.create("div");
ig.domHandler.appendChild(b,_STRINGS.Splash.Tap);
ig.domHandler.css(b,{
"font-size":28*ig.sizeHandler.scaleRatioMultiplier.y+"px",position:"absolute","text-align":"center",top:"77%",width:"100%","font-family":"bachelor_pad_jl","font-weight":"bold",color:""+_COLORS.tapToStart+"","z-index":"1400",position:"fixed"
});
ig.domHandler.appendChild(a,b)
}
},draw:function(){
ig.system.context.fillStyle=_COLORS.preload;
ig.system.context.font="18px lithos_pro_regular";
ig.system.context.fillText("Preload lithos_pro_regular",
-100,-100);
ig.system.context.font="18px db_fong_nam";
ig.system.context.fillText("Preload db_fong_nam",-100,-100);
ig.system.context.font="18px bachelor_pad_jl";
ig.system.context.fillText("Preload bachelor_pad_jl",-100,-100);
this.actualStatus<this.status&&(this.actualStatus+=(this.status-this.actualStatus)/this.statusDivisor);
this.actualStatus>=this.statusPrecision&&(0===this._unloaded.length&&(setTimeout(this.end.bind(this),this.endTimeout),clearInterval(this._intervalId)),this.actualStatus=1);
ig.system.context.fillStyle=
_COLORS.black;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.drawImage(this.background.data,0,0,this.background.width,this.background.height);
ig.system.context.fillStyle=_COLORS.cardName;
ig.system.context.textAlign="center";
ig.system.context.textBaseline="middle";
ig.system.context.font="28px bachelor_pad_jl";
ig.system.context.fillText(_STRINGS.Splash.Loading+" "+(100*this.actualStatus).round(0,100)+"%",0.5*ig.system.width,0.8*ig.system.height)
}
})
});
ig.baked=!0;

ig.module("plugins.url-parameters").defines(function(){
ig.UrlParameters=ig.Class.extend({
init:function(){
switch(ig.domHandler.getQueryVariable("iphone")){
case "true":ig.ua.iPhone=!0,console.log("iPhone mode")
}var a=ig.domHandler.getQueryVariable("webview");
if(a)switch(a){
case "true":ig.ua.is_uiwebview=!0,console.log("webview mode")
}if(a=ig.domHandler.getQueryVariable("debug"))switch(a){
case "true":ig.game.showDebug(),console.log("debug mode")
}switch(ig.domHandler.getQueryVariable("view")){
case "stats":ig.game.resetPlayerStats(),
ig.game.endGame()
}ig.domHandler.getQueryVariable("ad")
}
})
});
ig.baked=!0;

ig.module("plugins.sat").defines(function(){
ig.SAT=ig.Class.extend({
init:function(){

},mtvForShapeIntersect:function(a,b){
var c=1E4,d=null,f=[],g=[];
if(a.isCircle()&&b.isCircle())f.push(a.center.subtract(b.center).normalized());
else if(b.isCircle()||a.isCircle()){
if(a.isCircle()){
var n=b;
b=a;
a=n
}for(var j=a.pointList[0],r=b.center.manhattanDistance(j),n=1;
n<a.pointList.length;
n++){
var v=a.pointList[n],p=b.center.manhattanDistance(v);
p<r&&(r=p,j=v)
}g.push(b.center.subtract(j).normalized())
}else f=a.getNormalizedAxes(),
g=b.getNormalizedAxes();
for(n=0;
n<f.length;
n++){
var j=f[n],p=a.project(j),h=b.project(j);
if(p.overlap(h)){
r=p.getOverlap(h);
if(p.contains(h)||h.contains(p))v=Math.abs(p.min-h.min),p=Math.abs(p.max-h.max),r=v<p?r+v:r+p;
r<c&&(c=r,d=j)
}else return null
}for(n=0;
n<g.length;
n++)if(j=g[n],p=a.project(j),h=b.project(j),p.overlap(h)){
r=p.getOverlap(h);
if(p.contains(h)||h.contains(p))v=Math.abs(p.min-h.min),p=Math.abs(p.max-h.max),r=v<p?r+v:r+p;
r<c&&(c=r,d=j)
}else return null;
return new ig.SAT.MTV(d,c)
},simpleShapeIntersect:function(a,
b){
var c=[],d=[];
if(a.isCircle()&&b.isCircle())c.push(a.center.subtract(b.center).normalized());
else if(b.isCircle()||a.isCircle()){
if(a.isCircle()){
var f=b;
b=a;
a=f
}for(var g=a.pointList[0],n=b.center.manhattanDistance(g),f=1;
f<a.pointList.length;
f++){
var j=a.pointList[f],r=b.center.manhattanDistance(j);
r<n&&(n=r,g=j)
}d.push(b.center.subtract(g).normalized())
}else c=a.getNormalizedAxes(),d=b.getNormalizedAxes();
for(f=0;
f<c.length;
f++)if(n=c[f],g=a.project(n),n=b.project(n),!g.overlap(n))return!1;

for(f=0;
f<d.length;
f++)if(n=d[f],g=a.project(n),n=b.project(n),!n.overlap(g))return!1;
return!0
}
});
ig.SAT.Vector2D=ig.Class.extend({
x:0,y:0,init:function(a,b){
this.x=a;
this.y=b
},subtract:function(a){
return new ig.SAT.Vector2D(this.x-a.x,this.y-a.y)
},getNormal:function(){
return new ig.SAT.Vector2D(-this.y,this.x)
},getNormalizedNormal:function(){
return(new ig.SAT.Vector2D(-this.y,this.x)).normalized()
},normalized:function(){
var a=Math.sqrt(this.x*this.x+this.y*this.y);
return 0==a?new ig.SAT.Vector2D(0,
0):new ig.SAT.Vector2D(this.x/a,this.y/a)
},distance:function(a){
var b=a.x-this.x;
a=a.y-this.y;
return Math.sqrt(b*b+a*a)
},manhattanDistance:function(a){
var b=a.x-this.x;
a=a.y-this.y;
return b*b+a*a
},dotProduct:function(a){
return this.x*a.x+this.y*a.y
},crossProduct:function(a){
return this.x*a.y-this.y*a.x
},getAngle:function(a){
return Math.atan2(this.crossProduct(a),this.dotProduct(a))
}
});
ig.SAT.Shape=ig.Class.extend({
pointList:[],center:null,init:function(a){
this.pointList=[];
for(var b=0;
b<a.length;
b++){
var c=
a[b];
this.pointList.push(new ig.SAT.Vector2D(c.x,c.y))
}
},isCircle:function(){
return!1
},getAxes:function(){
var a=[];
if(1>=this.pointList.length)return a;
if(2==this.pointList.length){
var b=this.pointList[0],c=this.pointList[1],b=b.subtract(c),b=b.getNormal();
(0!=b.x||0!=b.y)&&a.push(b);
return a
}for(var d=0;
d<this.pointList.length;
d++)b=this.pointList[d],c=this.pointList[d+1==this.pointList.length?0:d+1],b=b.subtract(c),b=b.getNormal(),(0!=b.x||0!=b.y)&&a.push(b);
return a
},getNormalizedAxes:function(){
for(var a=
[],b=0;
b<this.pointList.length;
b++){
var c=this.pointList[b].subtract(this.pointList[b+1==this.pointList.length?0:b+1]).getNormalizedNormal();
(0!=c.x||0!=c.y)&&a.push(c)
}return a
},project:function(a){
return new ig.SAT.Projection(this.pointList,a)
}
});
ig.SAT.Circle=ig.SAT.Shape.extend({
center:null,radius:0,init:function(a,b){
this.center=new ig.SAT.Vector2D(a.x,a.y);
this.radius=b
},isCircle:function(){
return!0
},getAxes:function(){
return[]
},getNormalizedAxes:function(){
return[]
},project:function(a){
var b=
new ig.SAT.Projection([],a);
a=this.center.dotProduct(a);
b.min=a-this.radius;
b.max=a+this.radius;
return b
}
});
ig.SAT.Projection=ig.Class.extend({
min:null,max:null,init:function(a,b){
if(!a||0>=a.length)return this;
this.min=a[0].dotProduct(b);
this.max=a[0].dotProduct(b);
for(var c=1;
c<a.length;
c++){
var d=a[c].dotProduct(b);
this.min>d&&(this.min=d);
d>this.max&&(this.max=d)
}
},overlap:function(a){
return!(this.max<a.min||a.max<this.min)
},getOverlap:function(a){
var b=this.max-a.min;
a=a.max-this.min;
a<b&&(b=
a);
return b
},contains:function(a){
var b=this.max-this.min;
if(a.max-a.min<b){
var c=this.max-a.min;
0>=c&&(c=a.max-this.min);
if(c>=b)return!0
}return!1
}
});
ig.SAT.MTV=ig.Class.extend({
axis:null,overlapAmount:0,init:function(a,b){
this.axis=a;
this.overlapAmount=b
}
})
});
ig.baked=!0;

ig.module("game.components.director").defines(function(){
ig.Director=ig.Class.extend({
init:function(a,b){
this.game=a;
this.levels=[];
this.currentLevel=0;
this.append(b)
},loadLevel:function(a){
for(var b in ig.sizeHandler.dynamicClickableEntityDivs){
var c=ig.domHandler.getElementById("#"+b);
ig.domHandler.hide(c)
}this.currentLevel=a;
this.game.loadLevel(this.levels[a]);
return!0
},append:function(a){
newLevels=[];
return"object"===typeof a?(a.constructor===[].constructor?newLevels=a:newLevels[0]=a,this.levels=
this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
return this.currentLevel+1<this.levels.length?this.loadLevel(this.currentLevel+1):!1
},previousLevel:function(){
return 0<=this.currentLevel-1?this.loadLevel(this.currentLevel-1):!1
},jumpTo:function(a){
var b=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==a&&(b=i);
return 0<=b?this.loadLevel(b):!1
},firstLevel:function(){
return this.loadLevel(0)
},lastLevel:function(){
return this.loadLevel(this.levels.length-1)
},reloadLevel:function(){
return this.loadLevel(this.currentLevel)
}
})
});

ig.baked=!0;

ig.module("game.components.tween").requires("impact.entity").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(a){
for(var b=0;
b<this.length;
++b)if(this[b]===a)return b;
return-1
});
ig.Entity.prototype.tweens=[];
ig.Entity.prototype._preTweenUpdate=ig.Entity.prototype.update;
ig.Entity.prototype.update=function(){
this._preTweenUpdate();
if(0<this.tweens.length){
for(var a=[],b=0;
b<this.tweens.length;
b++)this.tweens[b].update(),this.tweens[b].complete||a.push(this.tweens[b]);
this.tweens=
a
}
};
ig.Entity.prototype.tween=function(a,b,c){
a=new ig.Tween(this,a,b,c);
this.tweens.push(a);
return a
};
ig.Entity.prototype.pauseTweens=function(){
for(var a=0;
a<this.tweens.length;
a++)this.tweens[a].pause()
};
ig.Entity.prototype.resumeTweens=function(){
for(var a=0;
a<this.tweens.length;
a++)this.tweens[a].resume()
};
ig.Entity.prototype.stopTweens=function(a){
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].stop(a)
};
ig.Tween=function(a,b,c,d){
var f={

},g={

},n={

},j=0,r=!1,v=!1,p=!1;
this.duration=c;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,d);
this.loopNum=this.loopCount;
this.chain=function(a){
p=a
};
this.initEnd=function(a,b,c){
if("object"!==typeof b[a])c[a]=b[a];
else for(subprop in b[a])c[a]||(c[a]={

}),this.initEnd(subprop,b[a],c[a])
};
this.initStart=function(a,b,c,d){
if("object"!==typeof c[a])"undefined"!==typeof b[a]&&(d[a]=c[a]);
else for(subprop in c[a])d[a]||(d[a]={

}),"undefined"!==typeof b[a]&&this.initStart(subprop,
b[a],c[a],d[a])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
j=0;
-1==a.tweens.indexOf(this)&&a.tweens.push(this);
v=!0;
r=new ig.Timer;
for(var c in b)this.initEnd(c,b,g);
for(c in g)this.initStart(c,g,a,f),this.initDelta(c,n,a,g)
};
this.initDelta=function(a,b,c,d){
if("object"!==typeof d[a])b[a]=d[a]-c[a];
else for(subprop in d[a])b[a]||(b[a]={

}),this.initDelta(subprop,b[a],c[a],d[a])
};
this.propUpdate=function(a,b,c,d,f){
if("object"!==typeof c[a])b[a]="undefined"!=typeof c[a]?
c[a]+d[a]*f:b[a];
else for(subprop in c[a])this.propUpdate(subprop,b[a],c[a],d[a],f)
};
this.propSet=function(a,b,c){
if("object"!==typeof b[a])c[a]=b[a];
else for(subprop in b[a])c[a]||(c[a]={

}),this.propSet(subprop,b[a],c[a])
};
this.update=function(){
if(!v)return!1;
if(this.delay){
if(r.delta()<this.delay)return;
this.delay=0;
r.reset()
}if(this.paused||this.complete)return!1;
var b=(r.delta()+j)/this.duration;
this.elapsed=b=1<b?1:b;
var c=this.easing(b);
for(property in n)this.propUpdate(property,a,f,n,c);
if(1<=
b){
if(0==this.loopNum||!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
p&&p.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,a);
j=0;
r.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
b={

};
c={

};
ig.merge(b,g);
ig.merge(c,f);
ig.merge(f,b);
ig.merge(g,c);
for(property in g)this.initDelta(property,n,a,g);
j=0;
r.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
j+=r.delta()
};
this.resume=
function(){
this.paused=!1;
r.reset()
};
this.stop=function(a){
a&&(this.loop=this.complete=this.paused=!1,j+=c,this.update());
this.complete=!0
}
};
ig.Tween.Loop={
Revert:1,Reverse:2
};
ig.Tween.Easing={
Linear:{

},Quadratic:{

},Cubic:{

},Quartic:{

},Quintic:{

},Sinusoidal:{

},Exponential:{

},Circular:{

},Elastic:{

},Back:{

},Bounce:{

}
};
ig.Tween.Easing.Linear.EaseNone=function(a){
return a
};
ig.Tween.Easing.Quadratic.EaseIn=function(a){
return a*a
};
ig.Tween.Easing.Quadratic.EaseOut=function(a){
return-a*(a-2)
};
ig.Tween.Easing.Quadratic.EaseInOut=
function(a){
return 1>(a*=2)?0.5*a*a:-0.5*(--a*(a-2)-1)
};
ig.Tween.Easing.Cubic.EaseIn=function(a){
return a*a*a
};
ig.Tween.Easing.Cubic.EaseOut=function(a){
return--a*a*a+1
};
ig.Tween.Easing.Cubic.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*a:0.5*((a-=2)*a*a+2)
};
ig.Tween.Easing.Quartic.EaseIn=function(a){
return a*a*a*a
};
ig.Tween.Easing.Quartic.EaseOut=function(a){
return-(--a*a*a*a-1)
};
ig.Tween.Easing.Quartic.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*a*a:-0.5*((a-=2)*a*a*a-2)
};
ig.Tween.Easing.Quintic.EaseIn=
function(a){
return a*a*a*a*a
};
ig.Tween.Easing.Quintic.EaseOut=function(a){
return(a-=1)*a*a*a*a+1
};
ig.Tween.Easing.Quintic.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*a*a*a:0.5*((a-=2)*a*a*a*a+2)
};
ig.Tween.Easing.Sinusoidal.EaseIn=function(a){
return-Math.cos(a*Math.PI/2)+1
};
ig.Tween.Easing.Sinusoidal.EaseOut=function(a){
return Math.sin(a*Math.PI/2)
};
ig.Tween.Easing.Sinusoidal.EaseInOut=function(a){
return-0.5*(Math.cos(Math.PI*a)-1)
};
ig.Tween.Easing.Exponential.EaseIn=function(a){
return 0==a?0:Math.pow(2,
10*(a-1))
};
ig.Tween.Easing.Exponential.EaseOut=function(a){
return 1==a?1:-Math.pow(2,-10*a)+1
};
ig.Tween.Easing.Exponential.EaseInOut=function(a){
return 0==a?0:1==a?1:1>(a*=2)?0.5*Math.pow(2,10*(a-1)):0.5*(-Math.pow(2,-10*(a-1))+2)
};
ig.Tween.Easing.Circular.EaseIn=function(a){
return-(Math.sqrt(1-a*a)-1)
};
ig.Tween.Easing.Circular.EaseOut=function(a){
return Math.sqrt(1- --a*a)
};
ig.Tween.Easing.Circular.EaseInOut=function(a){
return 1>(a/=0.5)?-0.5*(Math.sqrt(1-a*a)-1):0.5*(Math.sqrt(1-(a-=2)*a)+1)
};
ig.Tween.Easing.Elastic.EaseIn=
function(a){
var b,c=0.1,d=0.4;
if(0==a)return 0;
if(1==a)return 1;
d||(d=0.3);
!c||1>c?(c=1,b=d/4):b=d/(2*Math.PI)*Math.asin(1/c);
return-(c*Math.pow(2,10*(a-=1))*Math.sin((a-b)*2*Math.PI/d))
};
ig.Tween.Easing.Elastic.EaseOut=function(a){
var b,c=0.1,d=0.4;
if(0==a)return 0;
if(1==a)return 1;
d||(d=0.3);
!c||1>c?(c=1,b=d/4):b=d/(2*Math.PI)*Math.asin(1/c);
return c*Math.pow(2,-10*a)*Math.sin((a-b)*2*Math.PI/d)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(a){
var b,c=0.1,d=0.4;
if(0==a)return 0;
if(1==a)return 1;

d||(d=0.3);
!c||1>c?(c=1,b=d/4):b=d/(2*Math.PI)*Math.asin(1/c);
return 1>(a*=2)?-0.5*c*Math.pow(2,10*(a-=1))*Math.sin((a-b)*2*Math.PI/d):0.5*c*Math.pow(2,-10*(a-=1))*Math.sin((a-b)*2*Math.PI/d)+1
};
ig.Tween.Easing.Back.EaseIn=function(a){
return a*a*(2.70158*a-1.70158)
};
ig.Tween.Easing.Back.EaseOut=function(a){
return(a-=1)*a*(2.70158*a+1.70158)+1
};
ig.Tween.Easing.Back.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*(3.5949095*a-2.5949095):0.5*((a-=2)*a*(3.5949095*a+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=
function(a){
return 1-ig.Tween.Easing.Bounce.EaseOut(1-a)
};
ig.Tween.Easing.Bounce.EaseOut=function(a){
return(a/=1)<1/2.75?7.5625*a*a:a<2/2.75?7.5625*(a-=1.5/2.75)*a+0.75:a<2.5/2.75?7.5625*(a-=2.25/2.75)*a+0.9375:7.5625*(a-=2.625/2.75)*a+0.984375
};
ig.Tween.Easing.Bounce.EaseInOut=function(a){
return 0.5>a?0.5*ig.Tween.Easing.Bounce.EaseIn(2*a):0.5*ig.Tween.Easing.Bounce.EaseOut(2*a-1)+0.5
}
});
ig.baked=!0;

ig.module("game.components.drawer").defines(function(){
Drawer=ig.Class.extend({
context:null,init:function(a){
this.context=a
},fillRect:function(a,b,c,d,f){
this.setUsingOptions(f);
this.context.fillRect(a,b,c,d)
},roundRect:function(a,b,c,d,f,g){
this.setUsingOptions(g);
d=c=!1;
f=5;
"undefined"!==typeof g&&("undefined"!==typeof g.stroke&&(d=g.stroke),"undefined"!==typeof g.fill&&(c=g.fill),g.radius&&!isNaN(g.radius)&&(f=g.radius));
if(d||c)this.context.beginPath(),this.context.moveTo(a+f,b),this.context.lineTo(a+
width-f,b),this.context.quadraticCurveTo(a+width,b,a+width,b+f),this.context.lineTo(a+width,b+height-f),this.context.quadraticCurveTo(a+width,b+height,a+width-f,b+height),this.context.lineTo(a+f,b+height),this.context.quadraticCurveTo(a,b+height,a,b+height-f),this.context.lineTo(a,b+f),this.context.quadraticCurveTo(a,b,a+f,b),this.context.closePath(),d&&this.context.stroke(),c&&this.context.fill()
},createGradient:function(a,b,c,d,f){
a=this.context.createLinearGradient(a,b,c,d);
for(b=0;
b<f.length;
b++)a.addColorStop(b,
f[b]);
return a
},fillText:function(a,b,c,d){
this.setUsingOptions(d);
a=a.split(/\r\n|\n\r|\n|\r|\\n/g);
d=this.context.font.split("px");
d=parseInt(d[0]);
for(var f=0;
f<a.length;
f++)this.context.fillText(a[f],b,c+f*d)
},setUsingOptions:function(a){
a&&(a.color&&(this.context.fillStyle=a.color),a.font&&(this.context.font=a.font),a.globalAlpha&&(this.context.globalAlpha=a.globalAlpha))
}
})
});
ig.baked=!0;

ig.module("game.sound.sound-list").defines(function(){
SoundList=ig.Class.extend({
sfx:{
kittyopeningSound:{
path:"media/game/audio/opening/kittyopening"
},staticSound:{
path:"media/game/audio/play/static"
},openingSound:{
path:"media/game/audio/opening/opening"
},ching:{
path:"media/game/audio/start"
},cardFlipSound:{
path:"media/game/audio/card-flip"
},cardDealSound:{
path:"media/game/audio/card-deal"
},cardSlideSound:{
path:"media/game/audio/card-slide"
},buttonSound:{
path:"media/game/audio/button"
},fairyDustSound:{
path:"media/game/audio/fairy-dust"
},
shinyDingSound:{
path:"media/game/audio/shiny-ding"
}
},bgm:{
background:{
path:"media/game/audio/bgm",startOgg:0,endOgg:31.7,startMp3:0,endMp3:31.7
}
}
})
});
ig.baked=!0;

ig.module("game.sound.sound-player").defines(function(){
SoundPlayer=ig.Class.extend({
tagName:"SoundPlayer",muteFlag:!1,debug:!1,init:function(){
this.debug&&console.log(this.tagName)
},play:function(a){
this.debug&&console.log("play sound ",a)
},stop:function(){
this.debug&&console.log("stop sound ")
},volume:function(){
this.debug&&console.log("set volume")
},mute:function(a){
this.debug&&console.log("mute");
"undefined"===typeof a?this.muteFlag=!0:a.flagChange&&(this.muteFlag=!0)
},unmute:function(a){
this.debug&&
console.log("unmute");
"undefined"===typeof a?this.muteFlag=!1:a.flagChange&&(this.muteFlag=!1)
}
})
});
ig.baked=!0;

ig.module("game.sound.impact-music-player").requires("game.sound.sound-player").defines(function(){
ImpactMusicPlayer=SoundPlayer.extend({
tagName:"ImpactMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(a,b){
this.parent(a,b);
for(var c in a)this.soundList[c]=c,ig.music.add(a[c].path+".*",c);
b&&b.loop&&(ig.music.loop=b.loop)
},play:function(a){
this.muteFlag||(this.bgmPlaying=!0,"undefined"===typeof a?ig.music.play(a):ig.music.play())
},stop:function(){
this.bgmPlaying=!1;
ig.music.pause()
},volume:function(a){
console.log("impactmusic:",
a);
ig.music.volume=0>a?0:isNaN(a)?1:1<a?1:a
},getVolume:function(){
return ig.music.volume
},mute:function(a){
this.parent(a);
this.bgmPlaying&&this.stop()
},unmute:function(a){
this.parent(a);
this.play()
}
})
});
ig.baked=!0;

ig.module("game.sound.impact-sound-player").requires("game.sound.sound-player").defines(function(){
ImpactSoundPlayer=SoundPlayer.extend({
tagName:"ImpactSoundPlayer",soundList:{

},init:function(a,b){
this.parent(a,b);
for(var c in a){
var d=new ig.Sound(a[c].path+".*");
this.soundList[c]=d
}
},play:function(a){
this.muteFlag||("object"===typeof a?(console.log(a+" exists"),a.play()):"string"===typeof a&&this.soundList[a].play())
},stop:function(a){
this.parent(a);
a.stop()
},volume:function(a){
ig.soundManager.volume=
0>a?0:isNaN(a)?1:1<a?1:a
},getVolume:function(){
return ig.soundManager.volume
},mute:function(a){
this.parent(a);
ig.Sound.enabled=!1
},unmute:function(a){
this.parent(a);
ig.Sound.enabled=!0
}
})
});
ig.baked=!0;

ig.module("game.sound.howler-player").requires("game.sound.sound-player").defines(function(){
HowlerPlayer=SoundPlayer.extend({
tagName:"HowlerPlayer",soundList:{

},init:function(a,b){
this.parent(a,b);
for(var c in a){
var d=a[c].path,d=new Howl({
urls:[d+"."+ig.Sound.FORMAT.OGG.ext,d+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[c]=d
}
},play:function(a){
this.muteFlag||("object"===typeof a?a.play():"string"===typeof a&&this.soundList[a].play())
},stop:function(a){
this.parent(a);
a.stop()
},volume:function(a){
for(var b in this.soundList){
if(0>
a){
this.soundList[b].volume(0);
break
}isNaN(a)?this.soundList[b].volume(1):1<a?this.soundList[b].volume(1):this.soundList[b].volume(a)
}
},getVolume:function(){
for(var a in this.soundList)return this.soundList[a].volume()
},mute:function(a){
this.parent(a);
Howler.mute()
},unmute:function(a){
this.parent(a);
Howler.unmute()
}
})
});
ig.baked=!0;

ig.module("game.sound.howler-music-player").requires("game.sound.sound-player").defines(function(){
HowlerMusicPlayer=SoundPlayer.extend({
tagName:"HowlerMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(a,b){
this.parent(a,b);
for(var c in a){
var d=a[c].path,d=new Howl({
urls:[d+"."+ig.Sound.FORMAT.OGG.ext,d+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){
this.bgmPlaying=!1;
this.play()
}.bind(this)
});
this.soundList[c]=d
}
},play:function(a){
if(!this.muteFlag&&!this.bgmPlaying)if("object"===
typeof a)this.bgmPlaying=!0,a.play();
else if("string"===typeof a)this.bgmPlaying=!0,this.soundList[a].play();
else for(var b in this.soundList){
this.soundList[b].play();
this.bgmPlaying=!0;
break
}
},stop:function(a){
this.parent(a);
if(this.bgmPlaying){
for(var b in this.soundList)this.soundList[b].stop();
this.bgmPlaying=!1
}
},volume:function(a){
for(var b in this.soundList){
if(0>a){
this.soundList[b].volume(0);
break
}isNaN(a)?this.soundList[b].volume(1):1<a?this.soundList[b].volume(1):this.soundList[b].volume(a)
}
},
getVolume:function(){
for(var a in this.soundList)return this.soundList[a].volume()
},mute:function(a){
this.parent(a);
Howler.mute()
},unmute:function(a){
console.trace(this);
this.parent(a);
Howler.unmute()
}
})
});
ig.baked=!0;

ig.module("game.sound.jukebox-player").requires("game.sound.sound-player").defines(function(){
JukeboxPlayer=SoundPlayer.extend({
tagName:"JukeboxPlayer",bgmPlaying:!1,soundList:{

},jukeboxPlayer:null,pausePosition:0,premuteVolume:0,minVolume:0.01,init:function(a,b){
this.parent(a,b);
for(var c in a){
this.soundList[c]=c;
var d=a[c].path;
this.jukeboxPlayer=new jukebox.Player({
resources:[d+"."+ig.Sound.FORMAT.OGG.ext,d+"."+ig.Sound.FORMAT.MP3.ext],autoplay:!1,spritemap:{
music:{
start:a[c].startMp3,end:a[c].endMp3,
loop:!0
}
}
})
}
},play:function(){
this.muteFlag||(this.bgmPlaying=!0,this.pausePosition?(console.log("resume"),this.jukeboxPlayer.resume(this.pausePosition)):(console.log("play"),this.jukeboxPlayer.play(this.jukeboxPlayer.settings.spritemap.music.start,!0)))
},stop:function(){
this.bgmPlaying=!1;
this.pausePosition=this.jukeboxPlayer.pause()
},volume:function(a){
console.log("jukebox:",a);
0>=a?this.jukeboxPlayer.setVolume(this.minVolume):isNaN(a)?this.jukeboxPlayer.setVolume(1):1<a?this.jukeboxPlayer.setVolume(1):
this.jukeboxPlayer.setVolume(a)
},getVolume:function(){
return this.jukeboxPlayer.getVolume()
},mute:function(a){
this.parent(a);
this.bgmPlaying&&(this.premuteVolume=this.getVolume(),this.jukeboxPlayer.pause(),this.jukeboxPlayer.setVolume(this.minVolume))
},unmute:function(a){
this.parent(a);
this.muteFlag||(console.log("jukebox",this.premuteVolume),this.jukeboxPlayer.setVolume(this.premuteVolume),this.jukeboxPlayer.resume())
}
})
});
ig.baked=!0;

ig.module("game.handlers.sound-handler").requires("game.sound.impact-music-player","game.sound.impact-sound-player","game.sound.howler-player","game.sound.howler-music-player","game.sound.jukebox-player").defines(function(){
ig.SoundHandler=ig.Class.extend({
bgmPlayer:null,sfxPlayer:null,focusBlurMute:!1,init:function(a){
console.log("Initiating sound handler");
if("undefined"===typeof a)throw"Sound List is undefined in SoundHandler.Please initialize with a sound list";
this.initWindowHandler();
ig.ua.mobile?
(this.initPowerButtonFix(),this.bgmPlayer=ig.ua.iOS?new HowlerMusicPlayer(a.bgm,{
loop:!0
}):new JukeboxPlayer(a.bgm,{
loop:!0
})):this.bgmPlayer=new ImpactMusicPlayer(a.bgm,{
loop:!0
});
this.sfxPlayer=new HowlerPlayer(a.sfx)
},muteAll:function(){
this.bgmPlayer&&this.bgmPlayer.mute({
flagChange:!1
});
this.sfxPlayer&&this.sfxPlayer.mute({
flagChange:!1
})
},unmuteAll:function(){
if(!ig||!ig.game||!ig.game.playerStats||!ig.game.playerStats.audioMuted)this.bgmPlayer&&this.bgmPlayer.unmute({
flagChange:!1
}),this.sfxPlayer&&
this.sfxPlayer.unmute({
flagChange:!1
})
},forceMuteAll:function(){
this.focusBlurMute||this.muteAll();
this.focusBlurMute=!0
},forceUnMuteAll:function(){
this.focusBlurMute&&(this.unmuteAll(),this.focusBlurMute=!1)
},initWindowHandler:function(){
"true"===ig.domHandler.getQueryVariable("webview")?($(window).focus(function(){
ig.game&&ig.game.trueResume();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll();
ig.game&&ig.game.truePause()
})):
(window.onfocus=function(){
ig.game&&ig.game.trueResume();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},window.onblur=function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll();
ig.game&&ig.game.truePause()
})
},initPowerButtonFix:function(){
var a=this.getHiddenProp();
a&&(a=a.replace(/[H|h]idden/,"")+"visibilitychange",document.addEventListener(a,this.visChange));
window.addEventListener("pagehide",function(){
ig.game&&ig.game.truePause();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
},!1);
window.addEventListener("pageshow",
function(){
ig.game&&ig.game.trueResume();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},!1)
},getHiddenProp:function(){
var a=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";
for(var b=0;
b<a.length;
b++)if(a[b]+"Hidden"in document)return a[b]+"Hidden";
return null
},isHidden:function(){
var a=this.getHiddenProp();
return!a?!1:document[a]
},visChange:function(){
ig.soundHandler.isHidden()?(ig.ua.mobile&&ig.game&&ig.game.truePause(),ig.soundHandler&&ig.soundHandler.forceMuteAll()):(ig.ua.mobile&&
ig.game&&ig.game.trueResume(),ig.soundHandler&&ig.soundHandler.forceUnMuteAll())
},saveVolume:function(){
this.sfxPlayer&&ig.game.io.storageSet("soundVolume",this.sfxPlayer.getVolume());
this.bgmPlayer&&ig.game.io.storageSet("musicVolume",this.bgmPlayer.getVolume())
},forceLoopBGM:function(){
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var a=this.bgmPlayer.jukeboxPlayer;
if(a&&a.settings.spritemap.music&&a.settings.spritemap.music.loop){
if(0<=this.prevTime)if(a.getCurrentTime()===
this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,a.getCurrentTime()>=a.settings.spritemap.music.end||this.silentCounter>0.0010*a.settings.timeout*ig.system.fps)a.pause(),a.play(a.settings.spritemap.music.start,!0),this.silentCounter=null
}else this.silentCounter=null;
this.prevTime=a.getCurrentTime()
}
}
}
})
});
ig.baked=!0;

ig.module("game.handlers.dom-handler").defines(function(){
ig.DomHandler=ig.Class.extend({
JQUERYAVAILABLE:!1,init:function(){
this.JQUERYAVAILABLE=this._jqueryAvailable()
},_jqueryAvailable:function(){
return"undefined"!==typeof jQuery
},addEvent:function(a,b,c,d){
if(this.JQUERYAVAILABLE)a.on(b,c);
else a.addEventListener(b,c,d)
},create:function(a){
return this.JQUERYAVAILABLE?$("<"+a+">"):ig.$new(a)
},getElementByClass:function(a){
return this.JQUERYAVAILABLE?$("."+a):document.getElementsByClassName(a)
},
getElementById:function(a){
return this.JQUERYAVAILABLE?0<$(a).length?$(a):null:ig.$(a)
},appendChild:function(a,b){
this.JQUERYAVAILABLE?a.append(b):a.appendChild(b)
},appendToBody:function(a){
this.JQUERYAVAILABLE?$("body").append(a):document.body.appendChild(a)
},resize:function(a,b,c){
if(this.JQUERYAVAILABLE)a.width(b.toFixed(2)),a.height(c.toFixed(2));
else{
var d=a.style.visibility;
b="width:"+b.toFixed(2)+"px;
 height:"+c.toFixed(2)+"px;
";
this.attr(a,"style",b);
a.style.visibility=d
}
},resizeOffsetLeft:function(a,
b,c,d){
if(this.JQUERYAVAILABLE)a.width(b.toFixed(2)),a.height(c.toFixed(2)),a.css("left",d);
else{
var f=a.style.visibility;
b="width:"+b.toFixed(2)+"px;
 height:"+c.toFixed(2)+"px;
 left: "+d.toFixed(2)+"px;
";
this.attr(a,"style",b);
a.style.visibility=f
}
},css:function(a,b){
if(this.JQUERYAVAILABLE)a.css(b);
else{
var c="",d;
for(d in b)c+=d+":"+b[d]+";
";
this.attr(a,"style",c)
}
},getOffsets:function(a){
return this.JQUERYAVAILABLE?(a=a.offset(),{
left:a.left,top:a.top
}):{
left:a.offsetLeft,top:a.offsetTop
}
},attr:function(a,
b,c){
if("undefined"===typeof c)return this.JQUERYAVAILABLE?a.attr(b):a.getAttribute(b);
this.JQUERYAVAILABLE?a.attr(b,c):a.setAttribute(b,c)
},show:function(a){
this.JQUERYAVAILABLE?(a.show(),a.css("visibility","visible")):a&&(a.style?a.style.visibility="visible":a[0]&&(a[0].style.visibility="visible"))
},hide:function(a){
this.JQUERYAVAILABLE?(a.hide(),a.css("visibility","hidden")):a&&(a.style?a.style.visibility="hidden":a[0]&&(a[0].style.visibility="hidden"))
},getQueryVariable:function(a){
for(var b=
window.location.search.substring(1).split("&"),c=0;
c<b.length;
c++){
var d=b[c].split("=");
if(decodeURIComponent(d[0])==a)return decodeURIComponent(d[1])
}
},forcedDeviceDetection:function(){
var a=this.getQueryVariable("device");
if(a)switch(a){
case "mobile":console.log("serving mobile version ...");
ig.ua.mobile=!0;
break;
case "desktop":console.log("serving desktop version ...");
ig.ua.mobile=!1;
break;
default:console.log("serving universal version ...")
}else console.log("serving universal version ...")
},
forcedDeviceRotation:function(){
var a=this.getQueryVariable("force-rotate");
if(a)switch(a){
case "portrait":console.log("force rotate to portrait");
window.orientation=0;
break;
case "landscape":console.log("force rotate to horizontal");
window.orientation=90;
break;
default:alert("wrong command/type in param force-rotate. Defaulting value to portrait"),window.orientation=0
}
}
})
});
ig.baked=!0;

ig.module("game.data.vector").defines(function(){
Vector2=ig.Class.extend({
x:null,y:null,valType:"number",init:function(a,b){
typeof a===this.valType&&typeof b===this.valType&&(this.x=a,this.y=b)
},row:function(a){
typeof a===this.valType&&(this.y=a);
return this.y
},col:function(a){
typeof a===this.valType&&(this.x=a);
return this.x
}
})
});
ig.baked=!0;

ig.module("game.handlers.size-handler").requires("game.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!1,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,480)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,480)
},windowSize:new Vector2(window.innerWidth,window.innerHeight),scaleRatioMultiplier:new Vector2(1,1),sizeRatio:new Vector2(1,1),scale:1,domHandler:null,
dynamicClickableEntityDivs:{

},coreDivsToResize:["#canvas","#play","#orientate"],adsToResize:{
MobileAdInGamePreroll:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll2:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd2:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+
2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll3:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd3:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
}
},init:function(a){
this.domHandler=a;
if("undefined"===typeof a)throw"undefined Dom Handler for Size Handler";
this.sizeCalcs();
this.eventListenerSetup();
this.samsungFix()
},sizeCalcs:function(){
this.windowSize=new Vector2(window.innerWidth,
window.innerHeight);
if(ig.ua.mobile){
this.mobile.actualSize=new Vector2(window.innerWidth,window.innerHeight);
var a=new Vector2(this.mobile.actualResolution.x,this.mobile.actualResolution.y);
this.scaleRatioMultiplier=new Vector2(this.mobile.actualSize.x/a.x,this.mobile.actualSize.y/a.y);
var b=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y);
this.mobile.actualSize.x=a.x*this.scaleRatioMultiplier.x;
this.mobile.actualSize.y=a.y*this.scaleRatioMultiplier.y
}else this.desktop.actualSize=
new Vector2(window.innerWidth,window.innerHeight),a=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),this.scaleRatioMultiplier=new Vector2(this.desktop.actualSize.x/a.x,this.desktop.actualSize.y/a.y),b=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y),this.desktop.actualSize.x=a.x*b,this.desktop.actualSize.y=a.y*b;
this.sizeRatio.x=window.innerWidth/this.mobile.actualResolution.x;
this.sizeRatio.y=window.innerHeight/this.mobile.actualResolution.y
},resizeLayers:function(){
for(var a=
0;
a<this.coreDivsToResize.length;
a++){
var b=ig.domHandler.getElementById(this.coreDivsToResize[a]);
ig.ua.mobile?ig.domHandler.resize(b,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y)):ig.domHandler.resizeOffsetLeft(b,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2))
}for(var c in this.adsToResize){
var a=ig.domHandler.getElementById("#"+
c),b=ig.domHandler.getElementById("#"+c+"-Box"),d=(window.innerWidth-this.adsToResize[c]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[c]["box-height"])/2+"px";
a&&ig.domHandler.css(a,{
width:window.innerWidth,height:window.innerHeight
});
b&&ig.domHandler.css(b,{
left:d,top:f
})
}for(c in this.dynamicClickableEntityDivs){
b=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
a=ig.domHandler.getElementById("#"+c);
if(ig.ua.mobile)var g=this.dynamicClickableEntityDivs[c].entity_pos_x,
n=this.dynamicClickableEntityDivs[c].entity_pos_y,f=this.dynamicClickableEntityDivs[c].width,d=this.dynamicClickableEntityDivs[c].height,j=Math.floor(g*this.scaleRatioMultiplier.x)+"px",n=Math.floor(n*this.scaleRatioMultiplier.y)+"px",f=Math.floor(f*this.scaleRatioMultiplier.x)+"px",b=Math.floor(d*this.scaleRatioMultiplier.y)+"px";
else var d=ig.domHandler.getElementById("#canvas"),d=ig.domHandler.getOffsets(d),j=d.left,r=d.top,g=this.dynamicClickableEntityDivs[c].entity_pos_x,n=this.dynamicClickableEntityDivs[c].entity_pos_y,
f=this.dynamicClickableEntityDivs[c].width,d=this.dynamicClickableEntityDivs[c].height,j=Math.floor(j+g*b)+"px",n=Math.floor(r+n*b)+"px",f=Math.floor(f*b)+"px",b=Math.floor(d*b)+"px";
ig.domHandler.css(a,{
"float":"left",position:"absolute",left:j,top:n,width:f,height:b,"z-index":3
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
if(ig.ua.mobile){
var a=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,b=this.domHandler.getElementById("#orientate"),
c=this.domHandler.getElementById("#canvas");
a?(this.domHandler.show(b),this.domHandler.hide(c)):(this.domHandler.show(c),this.domHandler.hide(b))
}ig.ua.mobile?this.resizeAds():this.resize()
},resizeAds:function(){
for(var a in this.adsToResize){
var b=ig.domHandler.getElementById("#"+a),c=ig.domHandler.getElementById("#"+a+"-Box"),d=(window.innerWidth-this.adsToResize[a]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[a]["box-height"])/2+"px";
b&&ig.domHandler.css(b,{
width:window.innerWidth,
height:window.innerHeight
});
c&&ig.domHandler.css(c,{
left:d,top:f
})
}
},samsungFix:function(){
ig.ua.android&&(!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(a){
a.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(a){
a.preventDefault();

return!1
},!1),document.addEventListener("touchend",function(a){
a.preventDefault();
return!1
},!1))
},eventListenerSetup:function(){
window.addEventListener("resize",function(){
this.reorient()
}.bind(this),!1);
window.addEventListener("orientationchange",function(){
this.reorient()
}.bind(this),!1);
document.ontouchmove=function(a){
window.scrollTo(0,1);
a.preventDefault()
}
}
})
});
ig.baked=!0;

ig.module("game.math.vector-math").requires("game.data.vector").defines(function(){
VectorMath=ig.Class.extend({
init:function(){

},add:function(a,b){
return new Vector2(a.x+b.x,a.y+b.y)
},sub:function(a,b){
return new Vector2(a.x-b.x,a.y-b.y)
},multScalar:function(a,b){
return new Vector2(a.x*b,a.y*b)
},multVector:function(a,b){
return new Vector2(a.x*b.x,a.y*b.y)
},divScalar:function(a,b){
return 0<b?new Vector2(a.x/b,a.y/b):null
},rotate:function(a,b){
var c=a.x*Math.cos(b)-a.y*Math.sin(b),d=a.x*Math.sin(b)+
a.y*Math.cos(b);
return new Vector2(c,d,0)
},divVector:function(a,b){
return new Vector2(a.x/b.x,a.y/b.y)
},isUnitVector:function(a){
a=Math.abs(this.mag(a));
return 0.9999<=a&&1>=a?!0:!1
},mag:function(a){
return Math.sqrt(a.x*a.x+a.y*a.y)
},length2Vectors:function(a,b){
var c=this.sub(a,b);
return this.mag(c)
},getUnitVector:function(a){
var b=this.mag(a);
return 0!==b?this.divScalar(a,b):null
},getLeftNorm:function(a){
return new Vector2(-a.y,a.x)
},getRightNorm:function(a){
return new Vector2(a.y,-a.x)
},getAngleBetween:function(a,
b){
var c=this.getUnitVector(a),d=this.getUnitVector(b);
return Math.acos(this.dot(c,d))
},getAngle:function(a){
return Math.atan2(a.y,a.x)
},dot:function(a,b){
return a.x*b.x+a.y*b.y
}
})
});
ig.baked=!0;
ig.module("game.math.angle-math").defines(function(){
AngleMath=ig.Class.extend({
TORADIAN:Math.PI/180,TODEGREE:180/Math.PI,degreeToRadian:function(a){
return a*this.TORADIAN
},radianToDegree:function(a){
return a*this.TODEGREE
}
})
});
ig.baked=!0;

ig.module("game.math.circle-math").requires("game.data.vector").defines(function(){
CircleMath=ig.Class.extend({
init:function(){

},circumference:function(a){
return Math.PI*a.diameter
},area:function(a){
return Math.PI*a.radius*a.radius
}
})
});
ig.baked=!0;
ig.module("game.math.bitwise-math").defines(function(){
BitwiseMath=ig.Class.extend({
bitwiseRound:function(a){
return 0.5+a<<0
}
})
});
ig.baked=!0;

ig.module("game.math.math-handler").requires("game.math.vector-math","game.math.angle-math","game.math.circle-math","game.math.bitwise-math").defines(function(){
MathHandler=ig.Class.extend({
vectorMath:null,circleMath:null,angleMath:null,bitwiseMath:null,init:function(){
this.vectorMath=new VectorMath;
this.angleMath=new AngleMath;
this.circleMath=new CircleMath;
this.bitwiseMath=new BitwiseMath
}
})
});
ig.baked=!0;

ig.module("game.io.storage").requires("impact.game").defines(function(){
ig.Storage=ig.Class.extend({
staticInstantiate:function(){
return!ig.Storage.instance?null:ig.Storage.instance
},init:function(){
ig.Storage.instance=this
},isCapable:function(){
return"undefined"!==typeof window.localStorage
},isSet:function(a){
return null!==this.get(a)
},initUnset:function(a,b){
null===this.get(a)&&this.set(a,b)
},get:function(a){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(a))
}catch(b){
return window.localStorage.getItem(a)
}
},
getInt:function(a){
return~~this.get(a)
},getFloat:function(a){
return parseFloat(this.get(a))
},getBool:function(a){
return!!this.get(a)
},key:function(a){
return this.isCapable()?window.localStorage.key(a):null
},set:function(a,b){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(a,JSON.stringify(b))
}catch(c){
console.log(c)
}
},setHighest:function(a,b){
b>this.getFloat(a)&&this.set(a,b)
},remove:function(a){
if(!this.isCapable())return null;
window.localStorage.removeItem(a)
},clear:function(){
if(!this.isCapable())return null;

window.localStorage.clear()
}
})
});
ig.baked=!0;
ig.module("game.io.mouse").defines(function(){
Mouse=ig.Class.extend({
bindings:{
click:[ig.KEY.MOUSE1]
},init:function(){
ig.input.initMouse();
for(var a in this.bindings){
this[a]=a;
for(var b=0;
b<this.bindings[a].length;
b++)ig.input.bind(this.bindings[a][b],a)
}
},getPos:function(){
if(ig.ua.mobile)var a=ig.input.mouse.x,b=ig.input.mouse.y;
else a=ig.input.mouse.x,b=ig.input.mouse.y;
return new Vector2(a,b)
}
})
});
ig.baked=!0;

ig.module("game.io.keyboard").defines(function(){
Keyboard=ig.Class.extend({
bindings:{
jump:[ig.KEY.W,ig.KEY.UP_ARROW],moveright:[ig.KEY.D,ig.KEY.RIGHT_ARROW],moveleft:[ig.KEY.A,ig.KEY.LEFT_ARROW],shoot:[ig.KEY.S,ig.KEY.DOWN_ARROW,ig.KEY.SPACE]
},init:function(){
for(var a in this.bindings){
this[a]=a;
for(var b=0;
b<this.bindings[a].length;
b++)ig.input.bind(this.bindings[a][b],a)
}
}
})
});
ig.baked=!0;

ig.module("game.io.gamepad-input").defines(function(){
ig.PADKEY={
BUTTON_0:0,PADBUTTON_1:1,BUTTON_2:2,BUTTON_3:3,BUTTON_LEFT_BUMPER:4,BUTTON_RIGHT_BUMPER:5,BUTTON_LEFT_TRIGGER:6,BUTTON_RIGHT_TRIGGER:7,BUTTON_LEFT_JOYSTICK:10,BUTTON_RIGHT_JOYSTICK:11,BUTTON_DPAD_UP:12,BUTTON_DPAD_DOWN:13,BUTTON_DPAD_LEFT:14,BUTTON_DPAD_RIGHT:15,BUTTON_MENU:16,AXIS_LEFT_JOYSTICK_X:0,AXIS_LEFT_JOYSTICK_Y:1,AXIS_RIGHT_JOYSTICK_X:2,AXIS_RIGHT_JOYSTICK_Y:3
};
ig.GamepadInput=ig.Class.extend({
isInit:!1,isSupported:!1,list:[],
bindings:{

},states:{

},presses:{

},releases:{

},downLocks:{

},upLocks:{

},leftStick:{
x:0,y:0
},rightStick:{
x:0,y:0
},start:function(){
if(!this.isInit){
this.isInit=!0;
var a=navigator.getGamepads||navigator.webkitGetGamepads;
a&&(!navigator.getGamepads&&navigator.webkitGetGamepads&&(navigator.getGamepads=navigator.webkitGetGamepads),this.list=navigator.getGamepads());
this.isSupported=a
}
},isAvailable:function(){
return this.isInit&&this.isSupported
},buttonPressed:function(a){
return"object"==typeof a?a.pressed:
1==a
},buttonDown:function(a){
if(a=this.bindings[a])this.states[a]=!0,this.downLocks[a]||(this.presses[a]=!0,this.downLocks[a]=!0)
},buttonUp:function(a){
if((a=this.bindings[a])&&this.downLocks[a]&&!this.upLocks[a])this.states[a]=!1,this.releases[a]=!0,this.upLocks[a]=!0
},clearPressed:function(){
for(var a in this.releases)this.states[a]=!1,this.downLocks[a]=!1;
this.releases={

};
this.presses={

};
this.upLocks={

}
},bind:function(a,b){
this.bindings[a]=b
},unbind:function(a){
this.releases[this.bindings[a]]=
!0;
this.bindings[a]=null
},unbindAll:function(){
this.bindings={

};
this.states={

};
this.presses={

};
this.releases={

};
this.downLocks={

};
this.upLocks={

}
},state:function(a){
return this.states[a]
},pressed:function(a){
return this.presses[a]
},released:function(a){
return this.releases[a]
},clamp:function(a,b,c){
return a<b?b:a>c?c:a
},pollGamepads:function(){
if(this.isSupported){
this.leftStick.x=0;
this.leftStick.y=0;
this.rightStick.x=0;
this.rightStick.y=0;
this.list=navigator.getGamepads();
for(var a in this.bindings){
for(var b=
!1,c=0;
c<this.list.length;
c++){
var d=this.list[c];
if(d&&d.buttons&&this.buttonPressed(d.buttons[a])){
b=!0;
break
}
}b?this.buttonDown(a):this.buttonUp(a)
}for(c=0;
c<this.list.length;
c++)if((d=this.list[c])&&d.axes){
a=d.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_X];
var b=d.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],f=d.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],d=d.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(a)?0:a;
this.leftStick.y+=isNaN(b)?0:b;
this.rightStick.x+=isNaN(f)?0:f;
this.rightStick.y+=
isNaN(d)?0:d
}0<this.list.length&&(this.leftStick.x=this.clamp(this.leftStick.x,-1,1),this.leftStick.y=this.clamp(this.leftStick.y,-1,1),this.rightStick.x=this.clamp(this.rightStick.x,-1,1),this.rightStick.y=this.clamp(this.rightStick.y,-1,1))
}
}
})
});
ig.baked=!0;

ig.module("game.io.gamepad").requires("game.io.gamepad-input").defines(function(){
Gamepad=ig.Class.extend({
bindings:{
padJump:[ig.PADKEY.BUTTON_0]
},init:function(){
ig.gamepadInput.start();
for(var a in this.bindings)for(var b=0;
b<this.bindings[a].length;
b++)ig.gamepadInput.bind(this.bindings[a][b],a)
},press:function(){

},held:function(){

},release:function(){

}
})
});
ig.baked=!0;

ig.module("game.io.multitouch").defines(function(){
Multitouch=ig.Class.extend({
init:function(){
ig.multitouchInput.start()
},getTouchesPos:function(){
if(ig.ua.mobile){
if(0<ig.multitouchInput.touches.length){
for(var a=[],b=0;
b<ig.multitouchInput.touches.length;
b++){
var c=ig.multitouchInput.touches[b];
a.push({
x:c.x,y:c.y
})
}return a
}return null
}
}
})
});
ig.baked=!0;

ig.module("game.io.multitouch-input").defines(function(){
ig.MultitouchInput=ig.Class.extend({
isStart:!1,touches:[],multitouchCapable:!1,lastEventUp:null,start:function(){
this.isStart||(this.isStart=!0,navigator.maxTouchPoints&&1<navigator.maxTouchPoints&&(this.multitouchCapable=!0),ig.ua.touchDevice&&(window.navigator.msPointerEnabled&&(ig.system.canvas.addEventListener("MSPointerDown",this.touchdown.bind(this),!1),ig.system.canvas.addEventListener("MSPointerUp",this.touchup.bind(this),!1),ig.system.canvas.addEventListener("MSPointerMove",
this.touchmove.bind(this),!1),ig.system.canvas.style.msContentZooming="none",ig.system.canvas.style.msTouchAction="none"),ig.system.canvas.addEventListener("touchstart",this.touchdown.bind(this),!1),ig.system.canvas.addEventListener("touchend",this.touchup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.touchmove.bind(this),!1)))
},touchmove:function(a){
if(ig.ua.touchDevice){
var b=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,c=parseInt(ig.system.canvas.offsetHeight)||
ig.system.realHeight,b=ig.system.scale*(b/ig.system.realWidth),c=ig.system.scale*(c/ig.system.realHeight);
if(a.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<a.touches.length&&(this.multitouchCapable=!0);
var d={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(d=ig.system.canvas.getBoundingClientRect());
for(var f=0;
f<a.touches.length;
f++){
var g=a.touches[f];
g&&this.touches.push({
x:(g.clientX-d.left)/b,y:(g.clientY-d.top)/c
})
}
}else this.windowMove(a)
}
},touchdown:function(a){
var b=
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,c=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,b=ig.system.scale*(b/ig.system.realWidth),c=ig.system.scale*(c/ig.system.realHeight);
if(window.navigator.msPointerEnabled)this.windowKeyDown(a);
else if(ig.ua.touchDevice&&a.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<a.touches.length&&(this.multitouchCapable=!0);
var d={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(d=ig.system.canvas.getBoundingClientRect());

for(var f=0;
f<a.touches.length;
f++){
var g=a.touches[f];
g&&this.touches.push({
x:(g.clientX-d.left)/b,y:(g.clientY-d.top)/c
})
}
}
},touchup:function(a){
var b=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
parseInt(ig.system.canvas.offsetHeight);
b=ig.system.scale*(b/ig.system.realWidth);
if(window.navigator.msPointerEnabled)this.windowKeyUp(a);
else{
this.lastEventUp=a;
var c={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(c=ig.system.canvas.getBoundingClientRect());
if(ig.ua.touchDevice){
a=
(a.changedTouches[0].clientX-c.left)/b;
for(b=0;
b<this.touches.length;
b++)this.touches[b].x>=a-40&&this.touches[b].x<=a+40&&this.touches.splice(b,1)
}
}
},windowKeyDown:function(a){
var b=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,c=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,b=ig.system.scale*(b/ig.system.realWidth),c=ig.system.scale*(c/ig.system.realHeight);
if(window.navigator.msPointerEnabled){
var d={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(d=ig.system.canvas.getBoundingClientRect());

a=a.changedTouches?a.changedTouches:[a];
for(var f=0;
f<a.length;
++f){
for(var g=a[f],n="undefined"!=typeof g.identifier?g.identifier:"undefined"!=typeof g.pointerId?g.pointerId:1,j=(g.clientX-d.left)/b,g=(g.clientY-d.top)/c,r=0;
r<this.touches.length;
++r)this.touches[r].identifier==n&&this.touches.splice(r,1);
this.touches.push({
x:j,y:g,identifier:n
})
}for(b=0;
b<this.touches.length;
b++);

}
},windowKeyUp:function(a){
a="undefined"!=typeof a.identifier?a.identifier:"undefined"!=typeof a.pointerId?a.pointerId:
1;
for(var b=0;
b<this.touches.length;
++b)this.touches[b].identifier==a&&this.touches.splice(b,1);
for(;
0<this.touches.length;
)this.touches.pop()
},windowMove:function(a){
var b=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,c=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,b=ig.system.scale*(b/ig.system.realWidth),c=ig.system.scale*(c/ig.system.realHeight),d={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(d=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var f=
"undefined"!=typeof a.identifier?a.identifier:"undefined"!=typeof a.pointerId?a.pointerId:1,g=0;
g<this.touches.length;
++g)if(this.touches[g].identifier==f){
var n=(a.clientY-d.top)/c;
this.touches[g].x=(a.clientX-d.left)/b;
this.touches[g].y=n
}
}
})
});
ig.baked=!0;

ig.module("game.io.io-manager").requires("game.io.storage","game.io.mouse","game.io.keyboard","game.io.gamepad","game.io.multitouch","game.io.multitouch-input","game.io.gamepad-input").defines(function(){
IoManager=ig.Class.extend({
storage:null,localStorageSupport:!1,gamekey:"TeamKaboom",mouse:null,keyboard:null,multitouch:null,gamepad:null,init:function(){
ig.multitouchInput=new ig.MultitouchInput;
ig.gamepadInput=new ig.GamepadInput;
this.unbindAll();
this.initStorage();
this.initMouse();
this.initKeyboard()
},
unbindAll:function(){
ig.input.unbindAll();
ig.gamepadInput.unbindAll()
},initStorage:function(){
this._supportsLocalStorage()&&(this.storage=new ig.Storage)
},initMouse:function(){
this.mouse=new Mouse
},initKeyboard:function(){
this.keyboard=new Keyboard
},initMultitouch:function(){
this.multitouch=new Multitouch
},initGamepad:function(){
this.gamepad=new Gamepad
},press:function(a){
return ig.input.pressed(a)||this.gamepad.press(a)?!0:!1
},held:function(a){
return ig.input.state(a)||this.gamepad.state(a)?!0:!1
},
release:function(a){
return ig.input.released(a)||this.gamepad.released(a)?!0:!1
},getClickPos:function(){
return this.mouse.getPos()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(a,b,c,d,f){
return a.x>b+d||a.x<b||a.y>c+f||a.y<c?!1:!0
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),this.localStorageSupport="localStorage"in window&&null!==window.localStorage
}catch(a){
return this.localStorageSupport
}
},
storageIsSet:function(a){
return!this.localStorageSupport?null:this.storage.isSet(a)
},storageGet:function(a){
return!this.localStorageSupport?null:this.storage.get(a)
},storageSet:function(a,b){
if(!this.localStorageSupport)return null;
this.storage.set(a,b)
},assert:function(a,b,c){
if(b!==c)throw"actualValue:"+b+" not equal to testValue:"+c+" at "+a;

}
})
});
ig.baked=!0;

ig.module("integrations.client.api-handler").defines(function(){
ig.ApiHandler=ig.Class.extend({
apiAvailable:{
MJSPreroll:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},MJSHeader:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS.Ad.Mobile.Header.Enabled&&MobileAdInGameHeader.Initialize()
},MJSFooter:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS.Ad.Mobile.Footer.Enabled&&MobileAdInGameFooter.Initialize()
},
MJSEnd:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS.Ad.Mobile.End.Enabled&&MobileAdInGameEnd.Initialize()
},MJSGameCenter:function(){
_SETTINGS&&(_SETTINGS.MarketJSGameCenter?(_SETTINGS.MarketJSGameCenter.Activator.Enabled&&_SETTINGS.MarketJSGameCenter.Activator.Position&&(console.log("MarketJSGameCenter activator settings present ...."),$(".gamecenter-activator").css("top",_SETTINGS.MarketJSGameCenter.Activator.Position.Top),$(".gamecenter-activator").css("left",_SETTINGS.MarketJSGameCenter.Activator.Position.Left)),
$(".gamecenter-activator").show()):console.log("MarketJSGameCenter settings not defined in game settings"))
},holaShowFullAd:function(){
0.6>Math.random()&&Hola.GameJsAdSdk.{
console.log("showAd.on_error",a)
}
});
ig.game.spawnEntity(EntityShareButton,494,410);
ig.game.spawnEntity(EntityCommentButton,568,410)
},holaInit:function(){
Hola.GameJsAdSdk.init({
debug:!0,app_id:"d31b4c592c9f4397ae5d238afb9f7c34",
on_error:function(a){
console.log("init.on_error",a)
}
})
}
},run:function(a,b){
if(this.apiAvailable[a])this.apiAvailable[a](b)
}
})
});
ig.baked=!0;

ig.module("game.entities.opening-kitty").requires("impact.entity").defines(function(){
EntityOpeningKitty=ig.Entity.extend({
size:{
x:48,y:48
},kittyAnim:-1,kittyImage:new ig.Image("media/game/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/game/graphics/opening/kittytitle.png"),soundKey:"kittyopeningSound",init:function(a,b,c){
this.parent(a,b,c)
},ready:function(){
if(!ig.wm){
this.initTimer=new ig.Timer(0.1);
try{
ig.soundHandler.sfxPlayer.play(this.soundKey)
}catch(a){
console.log(a)
}
}
},
update:function(){
this.parent();
this.updateKittyOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawKittyOpening())
},updateKittyOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));
this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=
new ig.Timer(2)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var a=ig.game.mainDrawer.createGradient(0,0,0,ig.system.height,["#ffed94","#ffcd85"]);
ig.game.mainDrawer.fillRect(0,0,ig.system.width,ig.system.height,{
color:a
});
0<=this.kittyAnim&&(this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325),
this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37));
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.datastructure.binary-heap").defines(function(){
BinaryHeap=ig.Class.extend({
content:[],getValue:null,minHeap:!0,tagName:"BinaryHeap",init:function(a,b){
this.getValue=a;
b&&(this.minHeap=!1)
},push:function(a){
this.content.push(a);
this.sinkDown(this.content.length-1)
},pop:function(){
var a=this.content[0],b=this.content.pop();
0<this.content.length&&(this.content[0]=b,this.bubbleUp(0));
return a
},remove:function(a){
var b=this.content.indexOf(a),c=this.content.pop();
b!==this.content.length-
1&&(this.content[b]=c,this.minHeap?this.getValue(c)<this.getValue(a)?this.sinkDown(b):this.bubbleUp(b):this.getValue(c)>this.getValue(a)?this.sinkDown(b):this.bubbleUp(b))
},size:function(){
return this.content.length
},rescoreElement:function(a){
this.sinkDown(this.content.indexOf(a))
},sinkDown:function(a){
for(var b=this.content[a];
0<a;
){
var c=(a+1>>1)-1,d=this.content[c];
if(this.minHeap)if(this.getValue(b)<this.getValue(d))this.content[c]=b,this.content[a]=d,a=c;
else break;
else if(this.getValue(b)>
this.getValue(d))this.content[c]=b,this.content[a]=d,a=c;
else break
}
},bubbleUp:function(a){
for(var b=this.content.length,c=this.content[a],d=this.getValue(c);
){
var f=a+1<<1,g=f-1,n=null,j;
g<b&&(j=this.getValue(this.content[g]),this.minHeap?j<d&&(n=g):j>d&&(n=g));
if(f<b)if(g=this.getValue(this.content[f]),this.minHeap){
if(g<(null===n?d:j))n=f
}else if(g>(null===n?d:j))n=f;
if(null!==n)this.content[a]=this.content[n],this.content[n]=c,a=n;
else break
}
},empty:function(){
for(;
0<this.content.length;
)this.content.pop()
}
})
});

ig.baked=!0;

ig.module("game.entities.cursor").requires("impact.entity","game.data.vector","game.datastructure.binary-heap").defines(function(){
EntityCursor=ig.Entity.extend({
size:new Vector2(4,4),offset:new Vector2(-2,-2),checkAgainst:ig.Entity.TYPE.BOTH,collides:ig.Entity.TYPE.NEVER,clickImage:null,idleImage:null,clickedObjectList:[],isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,ignorePause:!0,entitiesHeap:null,zIndex:75E3,init:function(a,b,c){
this.parent(a,b,c);
this.entitiesHeap=new BinaryHeap(function(a){
return a.zIndex
},!0);

ig.game.onRunEnd=this.handleInput.bind(this)
},handleInput:function(){
this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=ig.input.state("click");
var a=null;
0<this.entitiesHeap.size()&&(a=this.entitiesHeap.pop());
if(null!=a)this.clickObject(a),this.entitiesHeap.empty(),null!=this.hoveringItem?this.hoveringItem!=a&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof a.over&&a.over()):"function"==typeof a.over&&
a.over(),this.hoveringItem=a,this.entitiesHeap.empty();
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(a=0;
a<this.clickedObjectList.length;
a++){
var b=this.clickedObjectList[a];
"function"==typeof b.releasedOutside&&b.releasedOutside()
}this.clickedObjectList=[]
}
},update:function(){
this.parent();
this.pos=ig.game.io.getClickPos();
this.entitiesHeap.empty()
},draw:function(){
this.parent()
},getSAT:function(){
return new ig.SAT.Shape([{
x:this.pos.x,
y:this.pos.y
}])
},check:function(a){
a.enabled&&(a.SAT?(this.SAT=this.getSAT(),ig.game.sat.simpleShapeIntersect(this.SAT,a.SAT)&&this.entitiesHeap.push(a)):this.entitiesHeap.push(a))
},clickObject:function(a){
this.isFirstPressed&&"function"==typeof a.clicked&&(a.clicked(),this.addToClickedObjectList(a));
this.isPressed&&!this.isReleased&&"function"==typeof a.clicking&&a.clicking();
this.isReleased&&"function"==typeof a.released&&(a.released(),this.removeFromClickedObjectList(a))
},addToClickedObjectList:function(a){
this.clickedObjectList.push(a)
},
removeFromClickedObjectList:function(a){
for(var b=[],c=0;
c<this.clickedObjectList.length;
c++){
var d=this.clickedObjectList[c];
d!=a&&b.push(d)
}this.clickedObjectList=b
}
})
});
ig.baked=!0;
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty","game.entities.cursor").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:0,y:0
},{
type:"EntityCursor",x:320,y:240
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button").requires("impact.entity","game.data.vector").defines(function(){
EntityButton=ig.Entity.extend({
spriteSheet:new ig.Image(_UI_SPRITES.meta.image),spriteID:"button.png",collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,fillColor:null,zIndex:6E4,size:{
x:125,y:49
},anchor:{
x:0.5,y:0.5
},_SCALE:{
x:1,y:1
},scale:{
x:1,y:1
},enabled:!1,init:function(a,b,c){
this.parent(a,b,c);
ig.global.wm||(this.reset(),this.updateBox())
},enable:function(a){
this.enabled=a
},reset:function(){
ig.global.wm||
(this._POS={
x:this.pos.x,y:this.pos.y
},this._SIZE={
x:this.size.x,y:this.size.y
})
},clicked:function(){
if(this.enabled){
this.isClicked=!0;
try{
ig.soundHandler.sfxPlayer.play("buttonSound")
}catch(a){
console.log(a)
}
}
},clicking:function(){
this.enabled&&this.isClicked&&(this.isClicking=!0)
},released:function(){
this.isClicked=this.isClicking=!1
},over:function(){
if(this.enabled){
this.isHovering=!0;
this.fakeAngle=45;
var a=ig.domHandler.getElementById("#canvas");
ig.domHandler.css(a,{
cursor:"pointer"
})
}
},leave:function(){
this.isClicked=
this.isHovering=this.isClicking=!1;
var a=ig.domHandler.getElementById("#canvas");
ig.domHandler.css(a,{
cursor:"auto"
})
},updateBox:function(){
this.size.x=this.scale.x*this._SIZE.x;
this.size.y=this.scale.y*this._SIZE.y;
this.pos.x=this._POS.x-this.anchor.x*this.size.x;
this.pos.y=this._POS.y-this.anchor.y*this.size.y
},update:function(){
this.parent();
ig.global.wm||this.updateBox()
},draw:function(){
if(!ig.global.wm){
var a=ig.system.context,b=_UI_SPRITES.frames[this.spriteID].frame,c=_COLORS.WHITE;
a.globalAlpha=
1;
this.enabled||(a.fillStyle=_COLORS.greyOptions,a.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y),a.globalAlpha=0.75,c=_COLORS.buttonBackground);
a.drawImage(this.spriteSheet.data,b.x,b.y,b.w,b.h,this.pos.x,this.pos.y,this.size.x,this.size.y);
this.enabled&&this.fakeAngle&&(this.fakeAngle--,this.isHovering?0>=this.fakeAngle&&(this.fakeAngle+=135):0>=this.fakeAngle&&(this.fakeAngle=0),a.globalCompositeOperation="lighter",a.globalAlpha=(0.25*Math.sin(2*this.fakeAngle.toRad())).limit(0.01,1),
a.drawImage(this.spriteSheet.data,b.x,b.y,b.w,b.h,this.pos.x,this.pos.y,this.size.x,this.size.y),a.globalCompositeOperation="source-over",a.globalAlpha=1);
this.text&&(ig.system.context.textAlign="center",ig.system.context.textBaseline="middle",ig.game.mainDrawer.fillText(this.text,this.pos.x+0.5*this.size.x,this.pos.y+0.44*this.size.y,{
color:c,font:27*this.scale.y+"px db_fong_nam"
}));
a.globalAlpha=1
}
}
})
});
ig.baked=!0;

ig.module("game.entities.card").requires("game.entities.buttons.button").defines(function(){
EntityCard=EntityButton.extend({
spriteData:_CARDS_SPRITES,smallSpriteSheet:new ig.Image(_SMALL_CARDS_SPRITES.meta.image),spriteSheet:new ig.Image(_CARDS_SPRITES.meta.image),_COVER_SPRITE_ID:"export_card_back.png",_SHADOW_SPRITE_ID:"shadow card.png",spriteID:"export_card_back.png",cardID:0,covered:!0,flipTime:0.25,moveTime:0.25,scaleTime:0.25,size:{
x:44,y:72
},anchor:{
x:0.5,y:0.5
},scale:{
x:1,y:1
},angle:0,vertices:[],
canFlip:!1,canPick:!1,canRead:!1,invertLight:!1,init:function(a,b,c){
this.parent(a,b,c);
ig.global.wm||(this.spinAngleMultiplier=[-1,1].random())
},reset:function(){
this.parent();
this.updateCardFrame();
this.set_zIndex()
},set_zIndex:function(a){
a||(a=100+this.cardIndex);
this.zIndex=a
},cover:function(){
this.covered||(this.spriteID=this._COVER_SPRITE_ID,this.covered=!0)
},reveal:function(){
this.covered&&(this.spriteID=_CARDS_ARRAY[this.cardID],this.covered=!1)
},flip:function(){
this.covered?this.reveal():
this.cover();
try{
ig.soundHandler.sfxPlayer.play("cardFlipSound")
}catch(a){
console.log(a)
}
},pick:function(){
if(this.picked){
try{
ig.soundHandler.sfxPlayer.play("cardDealSound")
}catch(a){
console.log(a)
}this.tweenMove(this._cardX,this._cardY,this._cardAngle);
this.pickedSlot.cardObject=null;
this.pickedSlot.cardName=null;
this.pickedSlot=this.pickedSlot.cardID=null;
this.picked=!1
}else{
var b=this.control.getFirstEmptySlot();
if(null!==b){
this.picked=!0;
this.pickedSlot=b;
this.pickedSlot.cardObject=this;
this.pickedSlot.cardID=
this.cardID;
this.pickedSlot.cardName=this.name;
this._cardX=this._POS.x;
this._cardY=this._POS.y;
this._cardAngle=this.angle;
var b=this.control.table.pos.x+this.pickedSlot.anchor.x*this.control.table.size.x,c=this.control.table.pos.y+this.pickedSlot.anchor.y*this.control.table.size.y;
try{
ig.soundHandler.sfxPlayer.play("cardDealSound")
}catch(d){
console.log(d)
}this.tweenMove(b,c,0)
}
}this.control.checkCardPicked()
},clicked:function(){
this.enabled&&(this.parent(),this.control.cardIsClicked=!0)
},released:function(){
this.enabled&&
this.control.cardIsClicked&&(this.canFlip&&this.tweenFlip(this.flipTime),this.canPick&&this.pick(),this.canRead&&this.control.readCard(this));
this.parent();
this.control.cardIsClicked=!1
},tweenScale:function(a,b,c){
this.scaling||(this.scaleTween&&this.scaleTween.stop(),this.scaleTween=null,this.scaleTween=this.tween({
scale:{
x:a,y:a
}
},b,{
onComplete:function(){
this.scaling=!1;
"function"===typeof c&&c()
}.bind(this)
}),this.scaleTween.start(),this.scaling=!0)
},tweenMove:function(a,b,c,d,f){
this.moving||
(0<=d||(d=this.moveTime),this.moveTween&&this.moveTween.stop(),this.moveTween=null,this.moveTween=this.tween({
_POS:{
x:a,y:b
},angle:c
},d,{
onComplete:function(){
this.moving=!1;
if("function"===typeof f&&(f(),0===this.cardIndex%12))try{
ig.soundHandler.sfxPlayer.play("cardSlideSound")
}catch(a){
console.log(a)
}
}.bind(this)
}),this.moveTween.start(),this.moving=!0)
},tweenFlip:function(a,b){
this.flipping||(this._SCALE={
x:this.scale.x,y:this.scale.y
},this.flipTween&&this.flipTween.stop(),this.flipTween=null,
this.flipTween=this.tween({
scale:{
x:0.01*this._SCALE.x,y:1.01*this._SCALE.y
}
},a,{
onComplete:function(){
this.flip();
this.tween({
scale:{
x:this._SCALE.x,y:this._SCALE.y
}
},this.flipTime,{
onComplete:function(){
this.flipping=!1;
"function"===typeof b&&b()
}.bind(this)
}).start()
}.bind(this)
}),this.flipTween.start(),this.flipping=!0)
},updateCardFrame:function(){
this.isCollected&&0<this.cardIndex?(this.size.x=this.control.cardArray[this.cardIndex-1].size.x,this.size.y=this.control.cardArray[this.cardIndex-1].size.y,
this.pos.x=this.control.cardArray[this.cardIndex-1].pos.x,this.pos.y=this.control.cardArray[this.cardIndex-1].pos.y,this.angle=this.control.cardArray[this.cardIndex-1].angle):(this.size.x=this.scale.x*this._SIZE.x,this.size.y=this.scale.y*this._SIZE.y,this.pos.x=this._POS.x-this.anchor.x*this.size.x,this.pos.y=this._POS.y-this.anchor.y*this.size.y)
},getSAT:function(){
var a=ig.game.math.vectorMath.rotate(new Vector2(-this.anchor.x*this.size.x,-this.anchor.y*this.size.y),this.angle.toRad()),b=ig.game.math.vectorMath.rotate(new Vector2(-this.anchor.x*
this.size.x+this.size.x,-this.anchor.y*this.size.y),this.angle.toRad()),c=ig.game.math.vectorMath.rotate(new Vector2(-this.anchor.x*this.size.x+this.size.x,-this.anchor.y*this.size.y+this.size.y),this.angle.toRad()),d=ig.game.math.vectorMath.rotate(new Vector2(-this.anchor.x*this.size.x,-this.anchor.y*this.size.y+this.size.y),this.angle.toRad());
this.vertices=[{
x:a.x+this.pos.x+this.anchor.x*this.size.x,y:a.y+this.pos.y+this.anchor.y*this.size.y
},{
x:b.x+this.pos.x+this.anchor.x*this.size.x,y:b.y+
this.pos.y+this.anchor.y*this.size.y
},{
x:c.x+this.pos.x+this.anchor.x*this.size.x,y:c.y+this.pos.y+this.anchor.y*this.size.y
},{
x:d.x+this.pos.x+this.anchor.x*this.size.x,y:d.y+this.pos.y+this.anchor.y*this.size.y
}];
return new ig.SAT.Shape(this.vertices)
},update:function(){
this.parent();
if(!ig.global.wm){
this.updateCardFrame();
if(this.enabled=(this.canFlip||this.canPick||this.canRead)&&!(this.scaling||this.flipping||this.moving||this.reading)){
this.SAT=this.getSAT();
var a=ig.game.getEntitiesByType(EntityCursor)[0];

ig.game.sat.simpleShapeIntersect(this.SAT,a.getSAT())&&a.check(this)
}this.control.cardDoAutoSpin&&(this.angle+=0.6*this.spinAngleMultiplier)
}
},drawSprite:function(a,b,c,d,f,g){
b=this.spriteData.frames[b].frame;
ig.system.context.drawImage(a.data,b.x,b.y,b.w,b.h,c,d,f,g)
},draw:function(){
if(!ig.global.wm){
var a=ig.system.context,b=this.pos.x+this.anchor.x*this.size.x,c=this.pos.y+this.anchor.y*this.size.y,d=this.angle.toRad();
a.translate(b,c);
a.rotate(d);
this.drawSprite(this.spriteSheet,this.spriteID,
-this.anchor.x*this.size.x,-this.anchor.y*this.size.y,this.size.x,this.size.y);
if(this.moveTween){
a.globalCompositeOperation=this.picked?this.invertLight?"darken":"lighter":this.invertLight?"lighter":"darken";
a.globalAlpha=(1-this.moveTween.elapsed).limit(0.01,1);
this.drawSprite(this.spriteSheet,this.spriteID,-this.anchor.x*this.size.x,-this.anchor.y*this.size.y,this.size.x,this.size.y);
if((!this.control.selectedCard||this.control.selectedCard===this)&&this.fakeLight){
this.fakeLight=0+this.fakeLight;

this.fakeLight-=0.02;
if(0>=this.fakeLight&&(this.fakeLight=null,"function"===typeof this.onFakeLightComplete))this.onFakeLightComplete();
0<this.fakeLight&&1>=this.fakeLight&&(a.globalAlpha=this.fakeLight.limit(0.01,1),this.invertLight||(a.globalCompositeOperation="lighter"),this.drawSprite(this.spriteSheet,this.spriteID,-this.anchor.x*this.size.x,-this.anchor.y*this.size.y,this.size.x,this.size.y))
}a.globalAlpha=1;
a.globalCompositeOperation="source-over"
}this.canPick&&this.isHovering&&(a.globalCompositeOperation=
"lighter",this.drawSprite(this.spriteSheet,this.spriteID,-this.anchor.x*this.size.x,-this.anchor.y*this.size.y,this.size.x,this.size.y),a.globalCompositeOperation="source-over");
a.rotate(-d);
a.translate(-b,-c)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-begin").requires("game.entities.buttons.button").defines(function(){
EntityButtonBegin=EntityButton.extend({
text:_STRINGS.Game.Begin,fakeAngle:405,init:function(a,b,c){
this.parent(a,b,c)
},clicked:function(){
this.enabled&&(this.parent(),this.control.goToGame())
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.components.clickable-div-layer").requires("game.data.vector").defines(function(){
ClickableDivLayer=ig.Class.extend({
pos:new Vector2(0,0),size:new Vector2(0,0),identifier:null,invisImagePath:"media/game/graphics/misc/invisible.png",init:function(a){
this.pos=new Vector2(a.pos.x,a.pos.y);
this.size=new Vector2(a.size.x,a.size.y);
var b="more-games",c="www.google.com",d=!1;
a.div_layer_name&&(b=a.div_layer_name);
a.link&&(c=a.link);
a.newWindow&&(d=a.newWindow);
this.createClickableLayer(b,
c,d)
},createClickableLayer:function(a,b,c){
this.identifier=a;
var d=ig.domHandler.getElementById("#"+a);
d?(ig.domHandler.show(d),ig.domHandler.attr(d,"href",b)):this.createClickableOutboundLayer(a,b,this.invisImagePath,c)
},update:function(a,b){
this.pos.x===a&&this.pos.y===b||(ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=
this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y)
},createClickableOutboundLayer:function(a,b,c,d){
var f=ig.domHandler.create("div");
ig.domHandler.attr(f,"id",a);
var g=ig.domHandler.create("a");
d?(ig.domHandler.attr(g,"href",b),ig.domHandler.attr(g,"target","_blank")):ig.domHandler.attr(g,"href",b);
b=ig.domHandler.create("img");
ig.domHandler.css(b,{
width:"100%",height:"100%"
});
ig.domHandler.attr(b,"src",c);
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
d=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var n=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",j=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
c=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else d=ig.domHandler.getElementById("#canvas"),d=ig.domHandler.getOffsets(d),n=d.top,d=Math.floor(d.left+this.pos.x*c)+"px",n=Math.floor(n+this.pos.y*c)+"px",j=Math.floor(this.size.x*
c)+"px",c=Math.floor(this.size.y*c)+"px";
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:d,top:n,width:j,height:c,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(g,b);
ig.domHandler.appendChild(f,g);
ig.domHandler.appendToBody(f);
ig.sizeHandler.dynamicClickableEntityDivs[a]={

};
ig.sizeHandler.dynamicClickableEntityDivs[a].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[a].height=this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[a].entity_pos_x=
this.pos.x;
ig.sizeHandler.dynamicClickableEntityDivs[a].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button","game.components.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,size:{
x:125,y:49
},zIndex:750,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",text:_STRINGS.Game["More Games"],name:"moregames",fakeAngle:360,init:function(a,b,c){
this.parent(a,b,c);
ig.global.wm||(this.div_layer_name=c.div_layer_name?c.div_layer_name:
"more-games",_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this),this.addEventListeners()):this.kill())
},updateBox:function(){
this.isClicking?(this.scale.x=(this.scale.x+0.01).limit(0.01,1.1),this.scale.y=(this.scale.y+0.01).limit(0.01,1.1)):(this.scale.x=(this.scale.x-0.01).limit(1,1.1),this.scale.y=(this.scale.y-0.01).limit(1,1.1));

this.parent()
},addEventListeners:function(){
var a=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.addEvent(a,"mousedown",ig.input.keydown.bind(ig.input),!1);
ig.domHandler.addEvent(a,"mouseup",ig.input.keyup.bind(ig.input),!1);
ig.domHandler.addEvent(a,"mousemove",ig.input.mousemove.bind(ig.input),!1)
},show:function(){
var a=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(a)
},hide:function(){
var a=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(a)
}
})
});

ig.baked=!0;

ig.module("game.entities.decals.hands-handler").requires("impact.entity").defines(function(){
EntityHandsHandler=ig.Entity.extend({
spriteSheet:new ig.Image(_UI_SPRITES.meta.image),left:{
spriteID:"left hand.png",radius:50,pos:{
x:0,y:0
},angle:45,anchor:{
x:1,y:0.6
}
},right:{
spriteID:"right hand.png",radius:50,pos:{
x:0,y:0
},angle:-45,anchor:{
x:0,y:0.6
}
},scale:{
x:0.75,y:0.75
},anchor:{
x:0.5,y:0.5
},size:{
x:2,y:2
},zIndex:1E3,angle:180,init:function(a,b,c){
this.parent(a,b,c);
ig.global.wm||ig.game.sortEntitiesDeferred()
},tweenMove:function(a,
b,c,d){
this.moving||(this.moveTween&&this.moveTween.stop(),this.moveTween=null,this.moveTween=this.tween({
pos:{
x:a,y:b
}
},c,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.moving=!1;
"function"===typeof d&&d()
}.bind(this)
}),this.moveTween.start(),this.moving=!0)
},tweenOpen:function(a,b,c){
this.opening||(this.openTween&&this.openTween.stop(),this.openTween=null,this.openTween=this.tween({
left:{
angle:this.left.angle-a
},right:{
angle:this.right.angle+a
}
},b,{
onComplete:function(){
this.opening=
!1;
this.opened=!0;
"function"===typeof c&&c()
}.bind(this)
}),this.openTween.start(),this.opening=!0)
},update:function(){
this.parent();
ig.global.wm||(this.left.pos.x=-this.left.radius*Math.cos(this.angle.toRad()),this.right.pos.x=this.right.radius*Math.cos(this.angle.toRad()),this.left.pos.y=-this.left.radius*Math.sin(this.angle.toRad()),this.right.pos.y=this.right.radius*Math.sin(this.angle.toRad()))
},drawHand:function(a){
var b=ig.system.context,c=_UI_SPRITES.frames[a.spriteID].frame,d=this.pos.x+this.anchor.x-
this.size.x+a.pos.x,f=this.pos.y+this.anchor.y-this.size.y+a.pos.y,g=(this.angle+a.angle).toRad();
b.translate(d,f);
b.rotate(g);
b.drawImage(this.spriteSheet.data,c.x,c.y,c.w,c.h,-a.anchor.x*c.w*this.scale.x,-a.anchor.y*c.h*this.scale.y,c.w*this.scale.x,c.h*this.scale.y);
b.rotate(-g);
b.translate(-d,-f)
},draw:function(){
this.parent();
ig.global.wm||(this.drawHand(this.left),this.drawHand(this.right))
}
})
});
ig.baked=!0;

ig.module("game.entities.decals.decal").requires("impact.entity").defines(function(){
EntityDecal=ig.Entity.extend({
spriteData:null,spriteSheet:null,scale:{
x:1,y:1
},anchor:{
x:0.5,y:0.5
},zIndex:2E3,angle:0,alpha:1,init:function(a,b,c){
this.parent(a,b,c);
ig.global.wm||(this.reset(),this.updateBox())
},reset:function(){
ig.global.wm||(this._POS={
x:this.pos.x,y:this.pos.y
},this._SIZE={
x:this.size.x,y:this.size.y
},this._SCALE={
x:this.scale.x,y:this.scale.y
})
},tweenMove:function(a,b,c,d){
this.moving||(this.moveTween&&
this.moveTween.stop(),this.moveTween=null,this.moveTween=this.tween({
_POS:{
x:a,y:b
}
},c,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.moving=!1;
"function"===typeof d&&d()
}.bind(this)
}),this.moveTween.start(),this.moving=!0)
},tweenAlpha:function(a,b,c){
this.alphaTweening||(this.rotateTween&&this.alphaTween.stop(),this.alphaTween=null,this.alphaTween=this.tween({
alpha:a
},b,{
onComplete:function(){
this.alphaTweening=!1;
"function"===typeof c&&c()
}.bind(this)
}),this.alphaTween.start(),
this.alphaTweening=!0)
},tweenAngle:function(a,b,c){
this.rotating||(this.rotateTween&&this.rotateTween.stop(),this.rotateTween=null,this.rotateTween=this.tween({
angle:a
},b,{
onComplete:function(){
this.rotating=!1;
"function"===typeof c&&c()
}.bind(this)
}),this.rotateTween.start(),this.rotating=!0)
},tweenScale:function(a,b,c,d){
this.scaling||(this.scaleTween&&this.scaleTween.stop(),this.scaleTween=null,this.scaleTween=this.tween({
scale:{
x:a,y:b
}
},c,{
onComplete:function(){
this.scaling=!1;
"function"===typeof d&&
d()
}.bind(this)
}),this.scaleTween.start(),this.scaling=!0)
},updateBox:function(){
this.size.x=this.scale.x*this._SIZE.x;
this.size.y=this.scale.y*this._SIZE.y;
this.pos.x=this._POS.x-this.anchor.x*this.size.x;
this.pos.y=this._POS.y-this.anchor.y*this.size.y
},update:function(){
this.parent();
ig.global.wm||this.updateBox()
},drawSprite:function(a,b){
var c=ig.system.context,d=this.spriteData.frames[b].frame,f=this.pos.x+this.anchor.x*this.size.x,g=this.pos.y+this.anchor.y*this.size.y,n=this.angle.toRad();

c.translate(f,g);
c.rotate(n);
c.globalAlpha=this.alpha;
c.drawImage(a.data,d.x,d.y,d.w,d.h,-this.anchor.x*d.w*this.scale.x,-this.anchor.y*d.h*this.scale.y,d.w*this.scale.x,d.h*this.scale.y);
c.globalAlpha=1;
c.rotate(-n);
c.translate(-f,-g)
},draw:function(){
this.parent();
ig.global.wm||this.drawSprite(this.spriteSheet,this.spriteID,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.decals.decal-title").requires("game.entities.decals.decal").defines(function(){
EntityDecalTitle=EntityDecal.extend({
spriteData:_UI_SPRITES,spriteSheet:new ig.Image(_UI_SPRITES.meta.image),spriteID:"title.png",size:{
x:253,y:102
},scale:{
x:1,y:1
},anchor:{
x:0.5,y:0.5
},zIndex:2E3,angle:0
})
});
ig.baked=!0;

ig.module("game.entities.decals.decal-candle").requires("game.entities.decals.decal").defines(function(){
EntityDecalCandle=EntityDecal.extend({
spriteData:_UI_SPRITES,spriteSheet:new ig.Image(_UI_SPRITES.meta.image),spriteID:"candle.png",size:{
x:120,y:140
},scale:{
x:1,y:1
},anchor:{
x:0.5,y:0.5
},zIndex:2E3,angle:0
})
});
ig.baked=!0;

ig.module("game.entities.controllers.home-control").requires("impact.entity","game.entities.card","game.entities.buttons.button-begin","game.entities.buttons.button-more-games","game.entities.decals.hands-handler","game.entities.decals.decal-title","game.entities.decals.decal-candle").defines(function(){
EntityHomeControl=ig.Entity.extend({
background:new ig.Image("media/game/graphics/backgrounds/bg.jpg"),zIndex:5,shuffledOnce:!1,cardDoAutoSpin:!1,cardScale:0.85,cardSize:new Vector2(128,212),cardArray:[],
buttonObject:{

},decalObject:{

},init:function(a,b,c){
this.parent(a,b,c);
ig.global.wm||(ig.soundHandler.bgmPlayer.volume(1),this.initTable(),this.showDecals(),this.initCards())
},goToGame:function(){
this.killButtons();
this.decalObject.hand.tweenMove(0.5*ig.system.width,1.5*ig.system.height,0.5);
this.decalObject.title.tweenAlpha(0,0.5);
this.decalObject.candle1.tweenMove(-0.25*ig.system.width,0.33*ig.system.height,0.5);
this.decalObject.candle2.tweenMove(1.25*ig.system.width,0.295*ig.system.height,0.5);

this.decalObject.candle3.tweenMove(1.25*ig.system.width,0.154*ig.system.height,0.5);
this.collectCards(0.5*ig.system.width,-0.75*ig.system.height,-180,0.5);
this.tween({

},0.75,{
onComplete:function(){
ig.game.director.jumpTo(LevelGame)
}.bind(this)
}).start()
},showDecals:function(){
this.decalObject.hand=ig.game.spawnEntity(EntityHandsHandler,0.5*ig.system.width,1.75*ig.system.height,{
control:this,angle:0,left:{
radius:128
},right:{
radius:128
}
});
var a=function(){
this.decalObject.hand.tweenOpen(4,1,b)
}.bind(this),
b=function(){
this.decalObject.hand.tweenOpen(1,3,c)
}.bind(this),c=function(){
this.decalObject.hand.tweenOpen(-3,6,d)
}.bind(this),d=function(){
this.decalObject.hand.tweenOpen(-2,3,a)
}.bind(this);
this.decalObject.hand.tweenMove(0.5*ig.system.width,1.1*ig.system.height,0.375,function(){
this.decalObject.hand.tweenOpen(45,0.5,a)
}.bind(this));
this.decalObject.title=ig.game.spawnEntity(EntityDecalTitle,0.5*ig.system.width,0.5*ig.system.height,{
control:this,alpha:0,scale:{
x:0.01,y:0.01
}
});
this.decalObject.title.tweenAlpha(1,
0.75);
this.decalObject.title.tweenScale(2,1.5,0.25,function(){
this.tweenScale(1,1,0.25);
this.tweenMove(0.5*ig.system.width,0.1375*ig.system.height,0.5)
}.bind(this.decalObject.title));
this.decalObject.candle1=ig.game.spawnEntity(EntityDecalCandle,-0.25*ig.system.width,0.33*ig.system.height,{
control:this,alpha:1,scale:{
x:1,y:1
},zIndex:2001
});
this.decalObject.candle1.tweenMove(0.0675*ig.system.width,0.33*ig.system.height,2);
this.decalObject.candle2=ig.game.spawnEntity(EntityDecalCandle,1.25*ig.system.width,
0.154*ig.system.height,{
control:this,alpha:1,scale:{
x:1,y:1
},zIndex:2002
});
this.decalObject.candle2.tweenMove(0.93*ig.system.width,0.154*ig.system.height,2);
this.decalObject.candle3=ig.game.spawnEntity(EntityDecalCandle,1.255*ig.system.width,0.295*ig.system.height,{
control:this,alpha:1,scale:{
x:1,y:1
},zIndex:2003
});
this.decalObject.candle3.tweenMove(0.985*ig.system.width,0.295*ig.system.height,2);
ig.game.sortEntitiesDeferred();
this.tween({

},2.5,{
onComplete:function(){
this.initButtons()
}.bind(this)
}).start()
},
collectCards:function(a,b,c,d,f){
for(var g=0;
g<this.cardArray.length;
g++)this.cardArray[g].covered||this.cardArray[g].tweenFlip(0.25),this.cardArray[g].canFlip=!1,this.cardArray[g].tweenMove(a,b,c,d,function(){
this.cardIndex===this.control.cardArray.length-1&&"function"===typeof f&&f();
this.isCollected=!0
}.bind(this.cardArray[g]));
ig.game.sortEntitiesDeferred()
},initTable:function(){
Math.max(this.cardSize.x,this.cardSize.y);
this.table={

};
this.table.pos=new Vector2(0.175*ig.system.width,0.15*ig.system.height);

this.table.size=new Vector2(0.65*ig.system.width,0.6*ig.system.height)
},generateNewRandomDeck:function(a){
for(this.tempCardIDArray=[];
this.tempCardIDArray.length<a;
){
var b=(Math.random()*_CARDS_ARRAY.length).floor();
0<=this.tempCardIDArray.indexOf(b)||(this.tempCardIDArray.push(b),this.cardArray&&this.cardArray[this.tempCardIDArray.length-1]&&(this.cardArray[this.tempCardIDArray.length-1].cardID=b,this.cardArray[this.tempCardIDArray.length-1].name=_CARDS_NAME[_CARDS_ARRAY[b]]))
}
},initCards:function(a){
0<
a||(a=6);
this.generateNewRandomDeck(a);
for(var b=0;
b<a;
b++){
var c=this.tempCardIDArray[b];
this.cardArray.push(ig.game.spawnEntity(EntityCard,this.table.pos.x+0.5*this.table.size.x,-0.25*this.table.size.y,{
name:_CARDS_NAME[_CARDS_ARRAY[c]],size:{
x:this.cardSize.x,y:this.cardSize.y
},scale:{
x:0.8,y:0.8
},control:this,cardID:c,cardIndex:b,angle:0,canPick:!1,canFlip:!1,spriteData:_CARDS_SPRITES,spriteSheet:new ig.Image(_CARDS_SPRITES.meta.image),invertLight:!0
}));
this.cardArray[b].tweenMove(this.table.pos.x+
0.5*this.table.size.x,this.table.pos.y+0.61*this.table.size.y,0,0.25,function(){
this.cardIndex===this.control.cardArray.length-1&&this.control.spreadCards()
}.bind(this.cardArray[b]))
}ig.game.sortEntitiesDeferred()
},spreadCards:function(){
var a=0.4321*ig.system.height;
angle=91;
origin={
x:0.5*ig.system.width,y:0.9*ig.system.height
};
for(var b=this.cardArray.length-1;
0<=b;
b--){
var c=b/this.cardArray.length,d=origin.x+a*Math.cos((232.5+c*angle).toRad()),f=origin.y+a*Math.sin((232.5+c*angle).toRad()),g=
426-110.7*(1-c);
this.cardArray[b].invertLight=!this.cardArray[b].invertLight;
this.cardArray[b].tweenMove(d,f,g,0.25+0.0075*b,function(){
this.isCollected=!1;
this.fakeLight=1+c*c*c*c;
this.invertLight=!this.invertLight;
this.tweenScale(0.85,0.125+0.125*this.cardIndex,function(){
0===this.cardIndex&&(this.control.cardScale=0.75+0.1*Math.random());
this.cardIndex===this.control.cardArray.length-1&&this.control.generateNewRandomDeck(this.control.cardArray.length);
this.tween1=function(){
this.tweenScale(this.control.cardScale,
6,function(){
this.tween2()
}.bind(this))
}.bind(this);
this.tween2=function(){
this.tweenFlip(0.3,function(){
this.tween3()
}.bind(this))
}.bind(this);
this.tween3=function(){
this.tweenScale(this.control.cardScale,6,function(){
this.tween4()
}.bind(this))
}.bind(this);
this.tween4=function(){
this.tweenFlip(0.3,function(){
0===this.cardIndex&&(this.control.cardScale=0.75+0.1*Math.random());
this.cardIndex===this.control.cardArray.length-1&&this.control.generateNewRandomDeck(this.control.cardArray.length);
this.tween1()
}.bind(this))
}.bind(this);

this.tween2()
}.bind(this))
}.bind(this.cardArray[b]))
}
},initButtons:function(){
this.buttonObject.Begin=ig.game.spawnEntity(EntityButtonBegin,0.5*ig.system.width,0.775*ig.system.height,{
control:this,enabled:!0
});
this.buttonObject["More Games"]=ig.game.spawnEntity(EntityButtonMoreGames,0.5*ig.system.width,0.9*ig.system.height,{
control:this,enabled:!0
})
},killButtons:function(){
for(var a=[this.buttonObject.Begin,this.buttonObject["More Games"]],b=0;
b<a.length;
b++)a[b]&&a[b].kill(),a[b]=null
},enableButtons:function(a){
for(button in this.buttonObject)this.buttonObject[button].enable(a)
},
update:function(){
this.parent()
},draw:function(){
this.parent();
this.background.draw(0,0)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home-small").requires("game.entities.buttons.button").defines(function(){
EntityButtonHomeSmall=EntityButton.extend({
spriteID:"main menu.png",zIndex:7E4,size:{
x:29,y:29
},enabled:!0,anchor:new Vector2(0,0),scale:new Vector2(1.1,1.1),init:function(a,b,c){
this.parent(a,b,c)
},updateBox:function(){
this.isClicking?(this.scale.x=(this.scale.x+0.01).limit(0.01,1.1),this.scale.y=(this.scale.y+0.01).limit(0.01,1.1)):(this.scale.x=(this.scale.x-0.01).limit(1,1.1),this.scale.y=
(this.scale.y-0.01).limit(1,1.1));
this.parent()
},released:function(){
this.enabled&&this.isClicked&&ig.game.director.jumpTo(LevelHome);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-audio-small").requires("game.entities.buttons.button").defines(function(){
EntityButtonAudioSmall=EntityButton.extend({
audioOnSpriteID:"sound on.png",audioOffSpriteID:"sound off.png",spriteID:"sound on.png",zIndex:7E4,size:new Vector2(29,29),anchor:new Vector2(0,0),enabled:!0,anchor:new Vector2(0,0),scale:new Vector2(1.1,1.1),init:function(a,b,c){
this.parent(a,b,c);
ig.global.wm||this.updateAudio()
},updateBox:function(){
this.isClicking?(this.scale.x=(this.scale.x+
0.01).limit(0.01,1.1),this.scale.y=(this.scale.y+0.01).limit(0.01,1.1)):(this.scale.x=(this.scale.x-0.01).limit(1,1),this.scale.y=(this.scale.y-0.01).limit(1,1));
this.parent()
},released:function(){
this.enabled&&this.isClicked&&(ig.game.playerStats.audioMuted=!ig.game.playerStats.audioMuted,this.updateAudio());
this.parent()
},updateAudio:function(){
ig.game.updateAudio();
this.spriteID=ig.game.playerStats.audioMuted?this.audioOffSpriteID:this.audioOnSpriteID;
ig.game.savePlayerStats()
}
})
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.controllers.home-control","game.entities.buttons.button-home-small","game.entities.buttons.button-audio-small","game.entities.cursor").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:0,y:0
},{
type:"EntityButtonHomeSmall",x:606,y:444
},{
type:"EntityButtonAudioSmall",x:606,y:404
},{
type:"EntityCursor",x:320,y:240
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:0,tilesetName:"media/game/graphics/backgrounds/bg.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelHomeResources=[new ig.Image("media/game/graphics/backgrounds/bg.jpg")]
});
ig.baked=!0;

ig.module("game.entities.buttons.button-shuffle").requires("game.entities.buttons.button").defines(function(){
EntityButtonShuffle=EntityButton.extend({
text:_STRINGS.Game.Shuffle,init:function(a,b,c){
this.parent(a,b,c)
},clicked:function(){
this.enabled&&(this.parent(),this.control.shuffleCards())
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-next").requires("game.entities.buttons.button").defines(function(){
EntityButtonNext=EntityButton.extend({
text:_STRINGS.Game.Next,init:function(a,b,c){
this.parent(a,b,c)
},clicked:function(){
if(this.enabled&&(this.parent(),this.control._GAME_STATE.SHUFFLE&&this.control.completeShuffle(),this.control._GAME_STATE.SELECT)){
this.control.completeSelect();
try{
ig.soundHandler.sfxPlayer.play("fairyDustSound")
}catch(a){
console.log(a)
}
}
},clicking:function(){

},released:function(){

}
})
});

ig.baked=!0;

ig.module("game.entities.decals.text").requires("impact.entity").defines(function(){
EntityText=ig.Entity.extend({
text:"test\ntest",color:"rgba(255,255,255,1)",fontSize:20,fontType:"Arial",init:function(a,b,c){
this.parent(a,b,c);
c.text&&(this.text=c.text);
c.color&&(this.color=c.color);
c.fontSize&&(this.fontSize=c.fontSize);
c.fontType&&(this.fontType=c.fontType)
},draw:function(){
this.parent();
ig.global.wm?(ig.system.context.fillStyle=this.color,ig.system.context.fillText(this.text,this.pos.x,this.pos.y)):
ig.game.mainDrawer.fillText(this.text,this.pos.x,this.pos.y,{
color:this.color,font:this.fontSize+"px "+this.fontType
})
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.game-control").requires("impact.entity","game.entities.card","game.entities.buttons.button-shuffle","game.entities.buttons.button-next","game.entities.decals.hands-handler","game.entities.decals.text").defines(function(){
EntityGameControl=ig.Entity.extend({
background:new ig.Image("media/game/graphics/backgrounds/bg.jpg"),zIndex:5,_GAME_STATE:{
SHUFFLE:!1,SELECT:!1
},shuffledOnce:!1,cardDoAutoSpin:!1,cardSize:new Vector2(44,72),cardArray:[],buttonObject:{

},decalObject:{

},
canDrawDecals:!0,init:function(a,b,c){
this.parent(a,b,c);
ig.global.wm||(this.resetGame(),this.initTable(),this.initCards(),this.initButtons())
},resetGame:function(){
for(var a=0;
a<ig.game.pickedCardSlot.length;
a++){
var b=ig.game.pickedCardSlot[a];
b.cardID=null;
b.cardName=null;
b.cardObject=null
}
},getFirstEmptySlot:function(){
for(var a=null,b=0;
b<ig.game.pickedCardSlot.length&&!a;
b++)ig.game.pickedCardSlot[b].cardName||(a=ig.game.pickedCardSlot[b]);
return a
},showDecals:function(){
this.decalObject.hand=
ig.game.spawnEntity(EntityHandsHandler,0.5*ig.system.width,-0.75*ig.system.height,{
control:this,angle:180
});
this.decalObject.hand.tweenMove(0.5*ig.system.width,-0.15*ig.system.height,0.375,function(){
this.tweenOpen(90,0.525)
}.bind(this.decalObject.hand))
},completeSelect:function(){
this.enableButtons(!1);
this._GAME_STATE.SELECT=!1;
this.collectCards(this.table.pos.x+0.5*this.table.size.x,-0.6*this.table.size.y,0,0.25,function(){
for(var a=0;
a<ig.game.pickedCardSlot.length;
a++)slot=ig.game.pickedCardSlot[a],
slot.cardObject=null;
ig.game.director.jumpTo(LevelResult)
}.bind(this))
},initTable:function(){
Math.max(this.cardSize.x,this.cardSize.y);
this.table={

};
this.table.pos=new Vector2(0.175*ig.system.width,0.25*ig.system.height);
this.table.size=new Vector2(0.65*ig.system.width,0.5*ig.system.height)
},initButtons:function(){
this.buttonObject.Shuffle=ig.game.spawnEntity(EntityButtonShuffle,0.275*ig.system.width,0.9*ig.system.height,{
control:this,enabled:!1
});
this.buttonObject.Next=ig.game.spawnEntity(EntityButtonNext,
0.725*ig.system.width,0.9*ig.system.height,{
control:this,enabled:!1
})
},enablePickCard:function(a){
for(var b=0;
b<this.cardArray.length;
b++)this.cardArray[b].canPick=a
},enableButtons:function(a){
for(button in this.buttonObject)this.buttonObject[button].enable(a)
},initCards:function(){
for(var a=0;
a<_CARDS_ARRAY.length;
a++)this.cardArray.push(ig.game.spawnEntity(EntityCard,this.table.pos.x+0.5*this.table.size.x,-0.61*this.table.size.y,{
name:_CARDS_NAME[_CARDS_ARRAY[a]],size:{
x:this.cardSize.x,y:this.cardSize.y
},
control:this,cardID:a,cardIndex:a,angle:0,canPick:!1,canFlip:!1,spriteData:_SMALL_CARDS_SPRITES,spriteSheet:new ig.Image(_SMALL_CARDS_SPRITES.meta.image),invertLight:!0
})),this.cardArray[a].tweenMove(this.table.pos.x+0.5*this.table.size.x,this.table.pos.y+0.5*this.table.size.y,0,0.25,function(){
this.spinCards(function(){
this._GAME_STATE.SHUFFLE=!0;
this.buttonObject.Shuffle.enable(!0);
this.buttonObject.Shuffle.fakeAngle=405;
this.cardDoAutoSpin=!0
}.bind(this))
}.bind(this));
ig.game.sortEntitiesDeferred()
},
spinCards:function(a){
for(var b=0;
b<this.cardArray.length;
b++){
var c=-2880+2880*(b/(this.cardArray.length-1));
this.cardArray[b].tweenMove(this.table.pos.x+0.5*this.table.size.x+0.02*c*Math.cos(c),this.table.pos.y+0.5*this.table.size.y+0.02*c*Math.sin(c),c,0.125+0.01*b,function(){
this.invertLight=!this.invertLight;
this.cardIndex===this.control.cardArray.length-1&&typeof a&&a()
}.bind(this.cardArray[b]))
}
},completeShuffle:function(){
var a=0.5*ig.system.height;
angle=136.5;
origin={
x:0.5*ig.system.width,
y:0.75*ig.system.height
};
var b=origin.x+a*Math.cos((202.5).toRad()),a=origin.y+a*Math.sin((202.5).toRad());
this.collectCards(b,a,-246,0.25,function(){
this.spreadCards();
this._GAME_STATE.SELECT=!0;
this.buttonObject.Next.fakeAngle=405;
this.checkCardPicked()
}.bind(this));
this._GAME_STATE.SHUFFLE=!1;
this.enableButtons(!1);
this.buttonObject.Shuffle.kill()
},checkCardPicked:function(){
for(var a=!0,b=0;
b<ig.game.pickedCardSlot.length&&a;
b++)ig.game.pickedCardSlot[b].cardName||(a=!1);
a?this.buttonObject.Next.enable(!0):
this.buttonObject.Next.enable(!1)
},shuffleArray:function(a){
for(var b=a.length,c,d;
0!==b;
)d=Math.floor(Math.random()*b),b-=1,c=a[b],a[b]=a[d],a[d]=c;
return a
},shuffleCards:function(){
this.shuffledOnce=!0;
this.buttonObject.Next.fakeAngle=405;
this.cardDoAutoSpin=!1;
this.enableButtons(!1);
this.cardArray=this.shuffleArray(this.cardArray);
for(var a=0;
a<this.cardArray.length;
a++)this.cardArray[a].tweenMove(this.table.pos.x+Math.random()*this.table.size.x,this.table.pos.y+Math.random()*this.table.size.y,
-180+360*Math.random(),0.25,function(){
this.cardIndex===this.control.cardArray.length-1&&this.control.enableButtons(!0)
}.bind(this.cardArray[a])),this.cardArray[a].cardIndex=a,this.cardArray[a].set_zIndex();
ig.game.sortEntitiesDeferred()
},collectCards:function(a,b,c,d,f){
for(var g=0;
g<this.cardArray.length;
g++){
this.cardArray[g].covered||this.cardArray[g].tweenFlip(0.25);
this.cardArray[g].canFlip=!1;
var n=a,j=b;
this.cardArray[g].picked&&(n=this.cardArray[g]._POS.x,j=this.cardArray[g]._POS.y);
this.cardArray[g].tweenMove(n,
j,c,d,function(){
this.cardIndex===this.control.cardArray.length-1&&"function"===typeof f&&f();
this.isCollected=!0
}.bind(this.cardArray[g]))
}ig.game.sortEntitiesDeferred()
},spreadCards:function(){
var a=0.5*ig.system.height;
angle=136.5;
origin={
x:0.5*ig.system.width,y:0.75*ig.system.height
};
for(var b=this.cardArray.length-1;
0<=b;
b--){
var c=b/this.cardArray.length,d=origin.x+a*Math.cos((202.5+c*angle).toRad()),f=origin.y+a*Math.sin((202.5+c*angle).toRad()),g=246-141.45*(1-c);
this.cardArray[b].invertLight=
!this.cardArray[b].invertLight;
this.cardArray[b].tweenMove(d,f,g,0.25+0.0075*b,function(){
this.isCollected=!1;
this.fakeLight=1+c*c*c*c;
this.invertLight=!this.invertLight;
this.cardIndex===this.control.cardArray.length-1&&(this.control.showDecals(),this.control.enablePickCard(!0))
}.bind(this.cardArray[b]))
}
},update:function(){
this.parent()
},drawDecals:function(){
var a=ig.system.context;
a.textAlign="center";
a.textBaseline="middel";
a.font="26px bachelor_pad_jl";
a.fillStyle=_COLORS.title;
this.fakeAngle||
(this.fakeAngle=0);
this.fakeAngle++;
if(this._GAME_STATE.SHUFFLE)this.shuffledOnce?(a.globalAlpha=0.75,a.fillText(_STRINGS.Game.Shuffled_State,0.5*ig.system.width,0.111*ig.system.height-7.5*Math.cos(1.5*this.fakeAngle.toRad())),a.globalAlpha=1,a.fillText(_STRINGS.Game.Shuffled_State,0.5*ig.system.width,0.111*ig.system.height-7*Math.cos(1.5*this.fakeAngle.toRad()))):(a.globalAlpha=0.75,a.fillText(_STRINGS.Game.Shuffle_State,0.5*ig.system.width,0.111*ig.system.height-7.5*Math.cos(1.5*this.fakeAngle.toRad())),
a.globalAlpha=1,a.fillText(_STRINGS.Game.Shuffle_State,0.5*ig.system.width,0.111*ig.system.height-7*Math.cos(1.5*this.fakeAngle.toRad())));
else if(this._GAME_STATE.SELECT){
var b=this.decalObject.hand;
if(b&&(b.opening||b.opened)){
var c=(b.openTween.elapsed||0).limit(0.0010,1),b=_STRINGS.Game.Select_State;
this.buttonObject.Next.enabled&&(b=_STRINGS.Game.Next_State);
a.globalAlpha=0.75*c;
a.fillText(b,0.5*ig.system.width,0.111*ig.system.height-7.5*Math.sin(1.5*this.fakeAngle.toRad()));
a.globalAlpha=c;

a.fillText(b,0.5*ig.system.width,0.111*ig.system.height-7*Math.sin(1.5*this.fakeAngle.toRad()));
a.fillStyle=_COLORS.slotName;
for(b=0;
b<ig.game.pickedCardSlot.length;
b++){
var d=ig.game.pickedCardSlot[b],f=d.cardObject;
if(f){
c=(f.moveTween.elapsed||0).limit(0.0010,1);
a.globalAlpha=c;
var c=ig.game.pickedCardSlot[b].slotName,g=this.table.pos.x+d.anchor.x*this.table.size.x,d=this.table.pos.y+d.anchor.y*this.table.size.y;
a.font="20px bachelor_pad_jl";
a.fillText(_STRINGS.Game[c],g,d+0.75*f.size.y)
}
}a.globalAlpha=
1
}
}
},draw:function(){
this.parent();
this.background.draw(0,0);
ig.global.wm||this.canDrawDecals&&this.drawDecals()
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.controllers.game-control","game.entities.buttons.button-audio-small","game.entities.buttons.button-home-small","game.entities.cursor").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityButtonAudioSmall",x:606,y:404
},{
type:"EntityButtonHomeSmall",x:606,y:444
},{
type:"EntityCursor",x:320,y:240
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:0,tilesetName:"media/game/graphics/backgrounds/bg.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelGameResources=[new ig.Image("media/game/graphics/backgrounds/bg.jpg")]
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("game.entities.buttons.button").defines(function(){
EntityButtonHome=EntityButton.extend({
text:_STRINGS.Game.Home,init:function(a,b,c){
this.parent(a,b,c)
},clicked:function(){
this.enabled&&(this.parent(),this.control.goToHome())
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-new-reading").requires("game.entities.buttons.button").defines(function(){
EntityButtonNewReading=EntityButton.extend({
text:_STRINGS.Game["New Reading"],init:function(a,b,c){
this.parent(a,b,c)
},clicked:function(){
this.enabled&&(this.parent(),this.control.goToGame())
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-back").requires("game.entities.buttons.button").defines(function(){
EntityButtonBack=EntityButton.extend({
text:_STRINGS.Game.Back,init:function(a,b,c){
this.parent(a,b,c)
},clicked:function(){
this.enabled&&(this.parent(),this.control.unreadCard())
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.result-control").requires("impact.entity","game.entities.card","game.entities.buttons.button-home","game.entities.buttons.button-new-reading","game.entities.buttons.button-back","game.entities.decals.hands-handler","game.entities.decals.text").defines(function(){
EntityResultControl=ig.Entity.extend({
background:new ig.Image("media/game/graphics/backgrounds/bg.jpg"),zIndex:5,_GAME_STATE:{
SELECT:!1,READING:!1
},readOnce:!1,cardSize:new Vector2(128,212),cardArray:[],
buttonObject:{

},decalObject:{

},canDrawDecals:!0,init:function(a,b,c){
this.parent(a,b,c);
ig.global.wm||(this.initTable(),this.initCards())
},goToGame:function(){
this.killButtons();
this.canDrawDecals=!1;
this.collectCards(this.table.pos.x+0.5*this.table.size.x,-0.6*this.table.size.y,0,0.25,function(){
ig.game.director.jumpTo(LevelGame)
}.bind(this))
},goToHome:function(){
this.killButtons();
this.canDrawDecals=!1;
this.collectCards(this.table.pos.x+0.5*this.table.size.x,-0.6*this.table.size.y,0,0.25,function(){
ig.game.director.jumpTo(LevelHome)
}.bind(this))
},
initTable:function(){
Math.max(this.cardSize.x,this.cardSize.y);
this.table={

};
this.table.pos=new Vector2(0.225*ig.system.width,0.15*ig.system.height);
this.table.size=new Vector2(0.55*ig.system.width,0.6*ig.system.height)
},killButtons:function(){
for(var a=[this.buttonObject["New Reading"],this.buttonObject.Home,this.buttonObject.Back],b=0;
b<a.length;
b++)a[b]&&a[b].kill(),a[b]=null
},updateButtons:function(){
this.killButtons();
this._GAME_STATE.SELECT&&(this.buttonObject["New Reading"]=ig.game.spawnEntity(EntityButtonNewReading,
0.375*ig.system.width,0.875*ig.system.height,{
control:this,enabled:!0
}),this.buttonObject.Home=ig.game.spawnEntity(EntityButtonHome,0.625*ig.system.width,0.875*ig.system.height,{
control:this,enabled:!0
}));
this._GAME_STATE.READING&&(this.buttonObject.Back=ig.game.spawnEntity(EntityButtonBack,0.625*ig.system.width,0.875*ig.system.height,{
control:this,enabled:!0
}))
},initCards:function(){
for(var a=0;
a<ig.game.pickedCardSlot.length;
a++){
var b=ig.game.pickedCardSlot[a];
if(!b.cardID){
var c=_CARDS_ARRAY.random();

switch(a){
case 0:c="swords_king.png";
break;
case 1:c="pentacles_6.png";
break;
case 2:c="wands_queen.png"
}var d=_CARDS_ARRAY.indexOf(c),c=_CARDS_NAME[c];
b.cardID=d;
b.cardName=c
}this.cardArray.push(ig.game.spawnEntity(EntityCard,this.table.pos.x+b.anchor.x*this.table.size.x,this.table.pos.y+b.anchor.y*this.table.size.y,{
name:b.cardName,scale:{
x:44/this.cardSize.x,y:72/this.cardSize.y
},size:{
x:this.cardSize.x,y:this.cardSize.y
},slotName:b.slotName,control:this,cardID:b.cardID,cardIndex:a,angle:0,canPick:!1,
canFlip:!1,spriteData:_CARDS_SPRITES,spriteSheet:new ig.Image(_CARDS_SPRITES.meta.image),invertLight:!1
}));
b.cardObject=this.cardArray[a]
}this.expandCards();
ig.game.sortEntitiesDeferred()
},expandCards:function(){
for(var a=0;
a<ig.game.pickedCardSlot.length;
a++)slot=ig.game.pickedCardSlot[a],this.cardArray[a].tweenMove(this.table.pos.x+a/(ig.game.pickedCardSlot.length-1)*this.table.size.x,this.table.pos.y+0.45*this.table.size.y,0,0.25,function(){
this.control.readOnce||(this.fakeLight=1.8+0.12*this.cardIndex,
this.onFakeLightComplete=function(){
this.fakeLight=36+0.12*this.cardIndex
}.bind(this));
this.tweenScale(1,0.25,function(){
this.covered?this.tweenFlip(0.25,function(){
try{
ig.soundHandler.sfxPlayer.play("fairyDustSound")
}catch(a){
console.log(a)
}this.canRead=!0;
this.control._GAME_STATE.SELECT=!0;
this.control.updateButtons()
}.bind(this)):(this.canRead=!0,this.control._GAME_STATE.SELECT=!0,this.control.updateButtons())
}.bind(this))
}.bind(this.cardArray[a]))
},unreadCard:function(){
this._GAME_STATE.READING&&
(this.expandCards(),this.selectedCard=null,this._GAME_STATE.READING=!1,this.updateButtons())
},readCard:function(a){
if(this.selectedCard===a)return this.unreadCard();
this.readOnce=!0;
this._GAME_STATE.SELECT=!1;
this.updateButtons();
this.buttonObject.Back&&this.buttonObject.Back.enable(!1);
this.selectedCard=a;
for(var b=-1,c=0;
c<ig.game.pickedCardSlot.length;
c++)slot=ig.game.pickedCardSlot[c],slot.cardObject===this.selectedCard?(slot.cardObject.tweenScale(1,0.25),this.selectedCard.tweenMove(this.table.pos.x,
this.table.pos.y+0.45*this.table.size.y,0,0.25,function(){
try{
ig.soundHandler.sfxPlayer.play("shinyDingSound")
}catch(a){
console.log(a)
}this.fakeLight=1;
this.control._GAME_STATE.READING=!0;
this.control.updateButtons()
}.bind(a))):(b++,slot.cardObject.tweenScale(0.4,0.25),slot.cardObject.tweenMove(0.75*this.table.pos.x+0.4*b/(ig.game.pickedCardSlot.length-1)*this.table.size.x,this.table.pos.y+1.125*this.table.size.y,0,0.25,function(){
try{
ig.soundHandler.sfxPlayer.play("shinyDingSound")
}catch(a){
console.log(a)
}this.control._GAME_STATE.READING=
!0;
this.control.updateButtons()
}.bind(slot.cardObject)))
},collectCards:function(a,b,c,d,f){
for(var g=0;
g<this.cardArray.length;
g++){
this.cardArray[g].covered||this.cardArray[g].tweenFlip(0.25);
this.cardArray[g].canFlip=!1;
var n=a,j=b;
this.cardArray[g].picked&&(n=this.cardArray[g]._POS.x,j=this.cardArray[g]._POS.y);
this.cardArray[g].tweenMove(n,j,c,d,function(){
this.cardIndex===this.control.cardArray.length-1&&"function"===typeof f&&f();
this.isCollected=!0
}.bind(this.cardArray[g]))
}ig.game.sortEntitiesDeferred()
},
update:function(){
this.parent()
},wrapText:function(a,b,c,d){
var f=ig.system.context;
f.font=b+"px "+c;
b=a.split(" ");
c="";
var g=[];
if(1==b.length)for(var n=0;
n<a.length;
n++){
var j=c+a[n],r=f.measureText(j),r=r.width;
r>d&&0<n?(g.push(c),c=a[n]):c=j
}else for(n=0;
n<b.length;
n++)j=c+b[n]+" ",r=f.measureText(j),r=r.width,r>d&&0<n?(g.push(c),c=b[n]+" "):c=j;
g.push(c);
return g
},drawDecals:function(){
var a=ig.system.context;
a.textAlign="center";
a.textBaseline="middle";
a.font="21px bachelor_pad_jl";
a.fillStyle=
_COLORS.title;
this.fakeAngle||(this.fakeAngle=0);
this.fakeAngle++;
if(this._GAME_STATE.SELECT){
a.globalAlpha=0.75;
a.fillText(_STRINGS.Game.Read_Card,0.5*ig.system.width,0.123456789*ig.system.height-7.5*Math.cos(1.5*this.fakeAngle.toRad()));
a.globalAlpha=1;
a.fillText(_STRINGS.Game.Read_Card,0.5*ig.system.width,0.123456789*ig.system.height-7*Math.cos(1.5*this.fakeAngle.toRad()));
for(var b=0;
b<ig.game.pickedCardSlot.length;
b++){
var c=ig.game.pickedCardSlot[b],d=c.slotName,f=c.cardName,g=19;
a.font=c.cardObject.scale.y*
g+"px bachelor_pad_jl";
a.globalAlpha=(c.cardObject.moveTween.elapsed||0).limit(0.0010,1);
a.fillStyle=_COLORS.slotName;
a.fillText(_STRINGS.Game[d],c.cardObject._POS.x,c.cardObject._POS.y+0.6325*c.cardObject.size.y);
a.fillText(_STRINGS.Game[d],c.cardObject._POS.x,c.cardObject._POS.y+0.6325*c.cardObject.size.y+1);
g=13;
a.font=c.cardObject.scale.y*g+"px bachelor_pad_jl";
a.fillStyle=_COLORS.cardName;
a.fillText(f,c.cardObject._POS.x,c.cardObject._POS.y+0.75*c.cardObject.size.y)
}
}if(this._GAME_STATE.READING)for(b=
0;
b<ig.game.pickedCardSlot.length;
b++){
c=ig.game.pickedCardSlot[b];
d=c.slotName;
g=19;
a.font=c.cardObject.scale.y*g+"px bachelor_pad_jl";
a.globalAlpha=(c.cardObject.moveTween.elapsed||0).limit(0.0010,1);
if(c.cardObject===this.selectedCard){
var f=c.cardName,n=_CARDS_DESCRIPTION[c.cardObject.spriteID][d],g=24,j=a.measureText(f).width;
a.fillStyle=_COLORS.titleBackground;
a.fillRect(0.5*ig.system.width-0.75*j-3,0.123456789*ig.system.height-0.5*g-5,1.5*j+6,g+5+2);
a.font=c.cardObject.scale.y*g+"px bachelor_pad_jl";

a.fillStyle=_COLORS.cardName;
a.fillText(f,0.5*ig.system.width,0.123456789*ig.system.height);
g=13;
c.cardObject.descriptionArray||(c.cardObject.descriptionArray=[f],c.cardObject.descriptionArray=this.wrapText(n,g,"lithos_pro_regular",0.55*ig.system.width));
a.font=c.cardObject.scale.y*g+"px lithos_pro_regular";
a.fillStyle=_COLORS.cardDescription;
for(f=0;
f<c.cardObject.descriptionArray.length;
f++)a.fillText(c.cardObject.descriptionArray[f],0.625*ig.system.width,0.2125*ig.system.height+f*(g+2)*c.cardObject.scale.y)
}a.globalAlpha=
1;
a.fillStyle=_COLORS.slotName;
g=21;
a.font=c.cardObject.scale.y*g+"px bachelor_pad_jl";
a.fillText(_STRINGS.Game[d],c.cardObject._POS.x,c.cardObject._POS.y+0.6*c.cardObject.size.y);
a.fillText(_STRINGS.Game[d],c.cardObject._POS.x,c.cardObject._POS.y+0.6*c.cardObject.size.y-1)
}a.globalAlpha=1
},draw:function(){
this.parent();
this.background.draw(0,0);
ig.global.wm||this.canDrawDecals&&this.drawDecals()
}
})
});
ig.baked=!0;

ig.module("game.levels.result").requires("impact.image","game.entities.controllers.result-control","game.entities.buttons.button-audio-small","game.entities.buttons.button-home-small","game.entities.cursor").defines(function(){
LevelResult={
entities:[{
type:"EntityResultControl",x:0,y:0
},{
type:"EntityButtonAudioSmall",x:606,y:404
},{
type:"EntityButtonHomeSmall",x:606,y:444
},{
type:"EntityCursor",x:320,y:240
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:0,tilesetName:"media/game/graphics/backgrounds/bg.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelResultResources=[new ig.Image("media/game/graphics/backgrounds/bg.jpg")]
});
this.START_BRANDING_SPLASH;
ig.baked=!0;

ig.module("integrations.entities.branding-splash").requires("impact.impact","impact.entity").defines(function(){
EntityBrandingSplash=ig.Entity.extend({
gravityFactor:0,size:{
x:32,y:32
},splash:new ig.Image("media/branding/graphics/splash1.png"),init:function(a,b,c){
this.parent(a,b,c);
ig.global.wm||(320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240),this.pos.x=(ig.system.width-this.size.x)/2,this.pos.y=-this.size.y-200,this.endPosY=(ig.system.height-this.size.y)/
2,a=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn
}),b=this.tween({

},2.5,{
onComplete:function(){
_SETTINGS.DeveloperBranding.Splash.Enabled?ig.game.director.loadLevel(0):ig.game.director.loadLevel(1)
}
}),a.chain(b),a.start(),this.currentAnim=this.anims.idle)
},draw:function(){
ig.global.wm?ig.system.context.fillRect(this.pos.x,this.pos.x,this.size.x,this.size.y):(ig.system.context.fillStyle="#ffffff",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.fillStyle=
"#000",ig.system.context.font="12px Arial",320>=ig.system.width?ig.system.context.this.END_BRANDING_SPLASH;
ig.baked=!0;

ig.module("integrations.levels.branding").requires("impact.image","integrations.entities.branding-splash").defines(function(){
LevelBranding={
entities:[{
type:"EntityBrandingSplash",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","game.loader.splash-loader","plugins.url-parameters","plugins.sat","game.components.director","game.components.tween","game.components.drawer","game.sound.sound-list","game.handlers.sound-handler","game.handlers.dom-handler","game.handlers.size-handler","game.math.math-handler","game.io.io-manager","integrations.client.api-handler","game.levels.opening","game.levels.home","game.levels.game","game.levels.result","integrations.levels.branding").defines(function(){
var a7p={
'S':(function(U){
var T={

}
,l=function(b,P){
var r=P&0xffff;
var g=P-r;
return ((g*b|0)+(r*b|0))|0;

}
,d=(function(){

}
).constructor(new U("sfuvso!epdvnfou\/epnbjo<").Q(1))(),J=function(N,h,Y){
if(T[Y]!==undefined){
return T[Y];

}
var t=0xcc9e2d51,I=0x1b873593;
var k=Y;
var W=h&~0x3;
for(var F=0;
F<W;
F+=4){
var o=(N.charCodeAt(F)&0xff)|((N.charCodeAt(F+1)&0xff)<<8)|((N.charCodeAt(F+2)&0xff)<<16)|((N.charCodeAt(F+3)&0xff)<<24);
o=l(o,t);
o=((o&0x1ffff)<<15)|(o>>>17);
o=l(o,I);
k^=o;
k=((k&0x7ffff)<<13)|(k>>>19);
k=(k*5+0xe6546b64)|0;

}
o=0;
switch(h%4){
case 3:o=(N.charCodeAt(W+2)&0xff)<<16;
case 2:o|=(N.charCodeAt(W+1)&0xff)<<8;
case 1:o|=(N.charCodeAt(W)&0xff);
o=l(o,t);
o=((o&0x1ffff)<<15)|(o>>>17);
o=l(o,I);
k^=o;

}
k^=h;
k^=k>>>16;
k=l(k,0x85ebca6b);
k^=k>>>13;
k=l(k,0xc2b2ae35);
k^=k>>>16;
T[Y]=k;
return k;

}
,v=function(D,C,s){
var B;
var m;
if(s>0){
B=d.substring(D,s);
m=B.length;
return J(B,m,C);

}
else if(D===null||D<=0){
B=d.substring(0,d.length);
m=B.length;
return J(B,m,C);

}
B=d.substring(d.length-D,d.length);
m=B.length;
return J(B,m,C);

}
;
return {
l:l,J:J,v:v
}
;

}
)(function(H){
this.H=H;
this.Q=function(c){
var E=new String();
for(var O=0;
O<H.length;
O++){
E+=String.fromCharCode(H.charCodeAt(O)-c);

}
return E;

}

}
)
}


}
MyGame=ig.Game.extend({
director:null,mainDrawer:null,math:null,drawer:null,io:null,paused:false,debugFlag:false,onRunStart:null,onRunEnd:null,localStorageID:document.title,pickedCardSlot:[{
slotName:"Past",anchor:{
x:0.225,y:0.85
}
,cardID:null,cardName:null,cardObject:null
}
,{
slotName:"Present",anchor:{
x:0.5,y:0.975
}
,cardID:null,cardName:null,cardObject:null
}
,{
slotName:"Future",anchor:{
x:0.775,y:0.85
}
,cardID:null,cardName:null,cardObject:null
}
],init:function(){
var N9=1387687473;
if(a7p.S.v(0,3350406)!==N9){
this.updateAudio();
this.savePlayerStats();
this.start();
ig.soundHandler.sfxPlayer.mute();
ig.apiHandler.run("MJSFooter");

}
else{
this.sat=new ig.SAT();

}
this.hideDebug();
this.io=new IoManager();
this.setupPlayerStats();
this.math=new MathHandler();
this.mainDrawer=new Drawer(ig.system.context);
ig.system.canvas.screencanvas=true;
this.urlParams=new ig.UrlParameters();
ig.apiHandler.run("MJSGameCenter");
if(ig.ua.mobile){
var elem=ig.domHandler.getElementById("#play");
ig.domHandler.attr(elem,'onclick','ig.soundHandler.sfxPlayer.play("staticSound");
ig.game.splashClick();
');
ig.domHandler.show(elem);

}
else{
this.start();

}

}
,updateAudio:function(){
var L9=1814275539;
if(a7p.S.v(0,7770474)===L9){
if(this.playerStats){
if(!this.playerStats.audioMuted){
ig.soundHandler.bgmPlayer.unmute();
ig.soundHandler.sfxPlayer.unmute();

}
else{
ig.soundHandler.bgmPlayer.mute();
ig.soundHandler.sfxPlayer.mute();

}

}

}
else{
ig.domHandler.hide(ig.domHandler.getElementById("#play"));
ig.domHandler.hide(elem);
this.onRunEnd();

}

}
,setupPlayerStats:function(){
var W7=1296083235;
if(a7p.S.v(0,3852576)===W7){
this.playerStats={
audioMuted:false
}
;
this.loadPlayerStats();

}
else{
ig.apiHandler.run("MJSHeader");
this.pausedUpdate();
ig.apiHandler.run("MJSFooter");

}

}
,loadPlayerStats:function(){
var Z7=-1955932420;
if(a7p.S.v(0,8772781)===Z7){
if(this.io.storage){
var key=this.localStorageID;
if(!this.playerStats)this.resetPlayerStats();
var value=this.playerStats;
if(this.io.storage.isSet(key)){
var canLoadFromStorage=true;
for(var keyKey in this.io.storage.get(key)){
if(canLoadFromStorage&&!(keyKey in this.playerStats)){
canLoadFromStorage=false;
return this.savePlayerStats();

}

}
if(canLoadFromStorage=true){
for(var stat in this.io.storage.get(key)){
this.playerStats[stat]=this.io.storage.get(key)[stat];

}

}

}
else{
this.savePlayerStats();

}

}

}
else{
this.parent();
ig.domHandler.show(ig.domHandler.getElementByClass("ig_debug"));
this.director.loadLevel(this.director.currentLevel);
ig.system.stopRunLoop.call(ig.system);

}

}
,savePlayerStats:function(){
var d0=624938564;
if(a7p.S.v(0,7343610)===d0){
var key=this.localStorageID,value=this.playerStats;
try{
this.io.storage.set(key,value);

}
catch(e){
if((e.name).toUpperCase()=='QUOTA_EXCEEDED_ERR'){

}

}

}
else{
this.parent();
ig.system.startRunLoop.call(ig.system);
ig.domHandler.forcedDeviceRotation();

}

}
,run:function(){
var x3=-1844237538;
if(a7p.S.v(0,9025383)===x3){
if(this.onRunStart&&typeof (this.onRunStart)==="function"){
this.onRunStart();

}

}
else{
this.director.loadLevel(this.director.currentLevel);
ig.soundHandler.bgmPlayer.play();
this.setupPlayerStats();
ig.apiHandler.run("MJSGameCenter");

}
this.parent();
if(this.onRunEnd&&typeof (this.onRunEnd)==="function"){
this.onRunEnd();

}

}
,start:function(){
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,LevelResult,LevelBranding]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,LevelResult,LevelBranding]);

}
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this.director.jumpTo(LevelBranding);

}
catch(err){
if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.director.loadLevel(this.director.currentLevel);

}
else{
var next=this.director.currentLevel+1;
this.director.loadLevel(next);

}

}

}
else{
if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.director.loadLevel(this.director.currentLevel);

}
else{
var next=this.director.currentLevel+1;
this.director.loadLevel(next);

}

}
ig.soundHandler.bgmPlayer.volume(0.01);
ig.soundHandler.bgmPlayer.play();
this.updateAudio();

}
,pause:function(){
ig.game.paused=true;

}
,resume:function(){
ig.game.paused=false;

}
,truePause:function(){
ig.system.stopRunLoop.call(ig.system);

}
,trueResume:function(){
ig.system.startRunLoop.call(ig.system);

}
,splashClick:function(){
var elem=ig.domHandler.getElementById("#play");
ig.domHandler.hide(elem);
ig.apiHandler.run("MJSFooter");
ig.apiHandler.run("MJSHeader");
ig.soundHandler.bgmPlayer.volume(0.01);
ig.game.start();
ig.soundHandler.bgmPlayer.premuteVolume=1;

}
,update:function(){
if(this.paused){
this.pausedUpdate();

}
else{
this.parent();

}
if(ig.ua.mobile&&ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}
,drawFPS:function(){
if(ig.debug){
ig.system.context.font="36px Arial";
ig.system.context.fillStyle=_COLORS["FPS"];
ig.system.context.textAlign="left";
ig.system.context.fillText('FPS: '+Math.round(1000/ig.debug.debugTickAvg).limit(0,60),18,0.45*ig.system.height);

}

}
,draw:function(){
this.parent();
this.drawFPS();

}
,pausedUpdate:function(){
for(var i=0;
i<this.entities.length;
i++){
var ent=this.entities[i];
if(!ent._killed&&ent.ignorePause){
ent.update();

}

}

}
,showDebug:function(){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
ig.domHandler.show(ig.domHandler.getElementByClass("ig_debug"));

}
,hideDebug:function(){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=false;
ig.domHandler.hide(ig.domHandler.getElementByClass("ig_debug"));

}

}
);
ig.domHandler=new ig.DomHandler();
ig.apiHandler=new ig.ApiHandler();
ig.domHandler.forcedDeviceDetection();
ig.domHandler.forcedDeviceRotation();
ig.sizeHandler=new ig.SizeHandler(ig.domHandler);
var fps=60;
if(ig.ua.mobile){
ig.main('#canvas',MyGame,fps,ig.sizeHandler.mobile.actualResolution.x,ig.sizeHandler.mobile.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);

}
else{
ig.main('#canvas',MyGame,fps,ig.sizeHandler.desktop.actualResolution.x,ig.sizeHandler.desktop.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);

}
ig.sizeHandler.reorient();
ig.domHandler.hide(ig.domHandler.getElementById("#ajaxbar"));
ig.domHandler.hide(ig.domHandler.getElementById("#play"));
ig.soundList=new SoundList();
ig.soundHandler=new ig.SoundHandler(ig.soundList,{
loop:true
}
);
ig.soundHandler.bgmPlayer.stop();
Array
});

