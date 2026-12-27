/* nadie puede abrir esta pagina dentro de otra */
if(self!==top){document.documentElement.style.display='none';try{top.location=location.href}catch(e){}}
(function(){
'use strict';
var API='https://academia-eae-api.eae-aprendiz.workers.dev', SK='eaeAdmin1';
/* los dos cursos y sus modulos obligatorios, en orden */
var CUR=[['elec','Electricidad Básica',[['queselec','Electricidad y circuitos'],['seguridad','Seguridad en la obra'],['herramientas','Herramientas y multímetro'],['cinta','Medidas y matemáticas'],['cables','Cables, panel y ground'],['aparatos','Switches, receptacles y luces'],['bajov','Motores, solar, EV y bajo voltaje'],['fallas','Fallas, código y tu trabajo'],['examen','Examen final']]],['emt','Doblado de Tubo EMT',[['emtcon','Conceptos'],['materiales','Materiales'],['doblado','Simulador de doblado'],['emtmas','Corrige, calcula e instala'],['emtex','Examen de doblado']]]];
var COL=['#2563eb','#db2777','#16a34a','#ea580c','#7c3aed','#0891b2','#ca8a04','#dc2626','#4f46e5'];
var DAY=864e5, S=null, D={st:[],prog:{},msjal:{},msjin:{},lista:{},mail:null}, V='inicio', FIL='todos', Q='';
var IC={"go":"M9 5l7 7-7 7","more":"M5 12h.01M12 12h.01M19 12h.01","cam":"M4 8h3.500L9 5.500h6L16.500 8H20v11H4V8ZM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Z","down":"M12 4v11M7.5 11 12 15.500 16.500 11M5 19.500h14","home": "M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10M10 19.5v-5h4v5", "users": "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.4-3.6 3-5.5 6.5-5.5s6.100 1.900 6.500 5.500M16 4.300a3.500 3.500 0 0 1 0 6.500M18 14.800c2 .7 3.200 2.400 3.500 5.200", "chat": "M4 5h16v11H9l-5 4V5Z", "brain": "M12 3v18M12 6C10 3 6 4 6 7.500 3.500 8.500 3 12 5 13.500 4 17 7 20 12 18.500M12 6c2-3 6-2 6 1.500 2.500 1 3 4.500 1 6 1 3.500-2 6.500-7 5", "bell": "M6 16V11a6 6 0 1 1 12 0v5l1.500 2h-15L6 16ZM10 20.500h4", "mega": "M4 10v4h3l9 4.500v-13L7 10H4ZM19 9.500c1 1.500 1 3.500 0 5M8 14.500V19h2.500", "gear": "M12 15.200a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400ZM12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M18.400 5.600l-1.800 1.800M7.400 16.600l-1.800 1.800", "key": "M8.500 15.500a4 4 0 1 1 3.400-6L20 9.500v3h-2v2.500h-3v-2.500h-3.100a4 4 0 0 1-3.400 3ZM8 11.500h.01", "sleep": "M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500Z", "plus": "M12 5v14M5 12h14", "clock": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.500V12l3 2", "cap": "M2.500 9.500 12 5l9.500 4.500L12 14 2.500 9.500ZM6.500 11.500V16c3 2.300 8 2.300 11 0v-4.500M21.500 9.500V15", "shield": "M12 3 4.500 6v5.500c0 4.500 3 8 7.500 9.500 4.500-1.500 7.500-5 7.500-9.500V6L12 3ZM8.800 12l2.200 2.200 4.300-4.400", "mail": "M3.500 6h17v12h-17V6ZM4 6.500l8 6.500 8-6.500", "edit": "M4 20h4L19.500 8.500l-4-4L4 16v4ZM13.500 6.500l4 4", "trash": "M5 7h14M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13M10.500 10.500v6M13.500 10.500v6", "ban": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM5.700 5.700l12.600 12.600", "ok": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 12.200l2.800 2.800L16 9.500", "phone": "M7 3.500h10v17H7v-17ZM11 17.500h2", "copy": "M8.500 8.500h11v11h-11v-11ZM15.500 8.500v-4h-11v11h4", "user": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.500 20.500c.6-4 3.500-6 7.500-6s6.900 2 7.500 6", "out": "M10 4.500H5v15h5M14 8l4 4-4 4M18 12H9.500", "link": "M10 14 20 4M14 4h6v6M18 14v6H4V6h6", "refresh": "M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4.500V9h4.500M4 13a8 8 0 0 0 14.500 3.500L20 15M20 19.500V15h-4.500"};
function I(n){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(IC[n]||'')+'"/></svg>'}
function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function toast(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2600)}
try{S=JSON.parse(localStorage.getItem(SK)||'null')}catch(e){}
function api(p,o){o=o||{};var h={'Content-Type':'application/json'};if(S&&S.token)h.Authorization='Bearer '+S.token;
  return fetch(API+p,{method:o.method||'GET',headers:h,body:o.body!==undefined?JSON.stringify(o.body):undefined}).then(function(r){
    return r.json().catch(function(){return {}}).then(function(j){if(r.status===401&&S&&!(o.method==='POST'&&p==='/api/instructor/seguridad')){logout();throw new Error('auth')}return j})})}
function logout(){S=null;try{localStorage.removeItem(SK)}catch(e){}show()}
function show(){var ok=!!(S&&S.token);$('#lbg').classList.toggle('hide',ok);document.body.classList.toggle('in',ok);$('#app').classList.toggle('hide',!ok);$('#nav').classList.toggle('hide',!ok);if(ok){load()}else setTimeout(function(){try{$('#pin').focus()}catch(e){}},80)}
var EQ='eaeInstEquipo';
$('#lgo').onclick=async function(){var pin=$('#pin').value.trim(),e=$('#lerr'),eq='';e.textContent='';e.className='err';if(pin.length<4){e.textContent='Escribe tu PIN o tu contraseña.';return}
  try{eq=JSON.parse(localStorage.getItem(EQ)||'""')||''}catch(x){}
  this.disabled=true;this.textContent='Entrando…';try{var j=await api('/api/instructor/login',{method:'POST',body:{pin:pin,equipo:eq,codigo:$('#cod').value.trim()}});
   if(!j.ok){e.textContent=j.error||'No se pudo entrar.';if(j.code==='need_code'){e.className='err info';$('#codb').classList.remove('hide');$('#cod').value='';$('#cod').focus()}}
   else{S={token:j.token,at:Date.now()};localStorage.setItem(SK,JSON.stringify(S));if(j.equipo)localStorage.setItem(EQ,JSON.stringify(j.equipo));$('#pin').value='';$('#cod').value='';$('#codb').classList.add('hide');show()}}catch(x){e.textContent='No pudimos conectar. Revisa tu internet.'}this.disabled=false;this.textContent='Entrar'};
$('#ver').onclick=function(){var p=$('#pin'),t=p.type==='password';p.type=t?'text':'password';this.textContent=t?'Ocultar':'Ver'};
$('#cod').addEventListener('keydown',function(e){if(e.key==='Enter')$('#lgo').click()});
$('#pin').addEventListener('keydown',function(e){if(e.key==='Enter')$('#lgo').click()});

function colMap(j){var o={};(j&&j.docs||[]).forEach(function(d){o[d.id]=d.data||{}});return o}
async function load(quiet){
  if(!quiet)$('#main').innerHTML='<p class="empty">Cargando…</p>';
  try{
    var r=await Promise.all([api('/api/instructor/students'),api('/api/db/col?name=progress'),api('/api/db/col?name=msjal'),api('/api/db/col?name=msjin'),api('/api/db/doc?path=acceso/lista'),api('/api/instructor/mailcount'),api('/api/db/col?name=agenda')]);
    D.st=(r[0].students||[]);D.prog=colMap(r[1]);D.msjal=colMap(r[2]);D.msjin=colMap(r[3]);D.lista=(r[4]&&r[4].data)||{};D.mail=r[5]&&r[5].ok?r[5]:null;D.ag=colMap(r[6]);
  }catch(e){if(e.message!=='auth')$('#main').innerHTML='<p class="empty">No pudimos conectar. Toca ⟳ para intentar otra vez.</p>';return}
  badge();route();cLoad().then(function(){badge();if(/^#?(inicio)?$/.test(location.hash))vInicio()}).catch(function(){});linaLoad().then(function(){if((location.hash||'').indexOf('#lina')===0)vLina();else if(V==='inicio'&&!location.hash.replace('#inicio',''))route()}).catch(function(){});
}
function stu(uid){return D.st.find(function(s){return s.uid===uid})}
function prog(s){return D.prog[s.uid]||{}}
function lastSeen(s){var p=prog(s);return Math.max(+p.lastSeen||0,+s.last_login||0,+p.updatedAt||0)}
function pc(s,c){var d=prog(s).done||{};return c[2].filter(function(m){return d[m[0]]}).length}
/* el curso en el que mas ha avanzado */
function curso(s){var b=CUR[0],n=pc(s,b);CUR.forEach(function(c){var k=pc(s,c);if(k/c[2].length>n/b[2].length){b=c;n=k}});return {c:b,n:n,N:b[2].length}}
function paso(s){var d=prog(s).done||{},x=CT.ex[s.uid]||{};return !!(d.emtex||(x.elec&&x.elec.code)||(x.emt&&x.emt.code)||(d.examen&&d.fallas))}
function ini(n){return String(n||'?').trim().split(/\s+/).slice(0,2).map(function(w){return w[0]}).join('').toUpperCase()}
function col(s){var h=0,t=s.email||'';for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return COL[Math.abs(h)%COL.length]}
function ago(t){if(!t)return 'nunca';var d=Date.now()-t;if(d<36e5)return 'hace '+Math.max(1,Math.round(d/6e4))+' min';if(d<DAY)return 'hace '+Math.round(d/36e5)+' h';var n=Math.floor(d/DAY);return n===1?'ayer':'hace '+n+' días'}
function fdate(t){if(!t)return '—';var d=new Date(+t);return d.toLocaleDateString('es-US',{day:'2-digit',month:'2-digit',year:'numeric'})}
function fhour(t){return new Date(+t).toLocaleString('es-US',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}
function lastOf(doc){var m=doc&&doc.m;return m&&m.length?m[m.length-1]:null}
function unread(uid){var a=lastOf(D.msjal[uid]),b=lastOf(D.msjin[uid]);return !!a&&(!b||(+a.t>+b.t))}
function unreadN(){return Object.keys(D.msjal).filter(unread).length}
function num(q,n){var b=$(q);if(b){b.textContent=n;b.classList.toggle('hide',!n)}}
function badge(){num('#nbm',unreadN());num('#nbx',(LN?LN.pend.length:0)+clases().length);num('#nbc',CT.man?cFotos().length+cPend().filter(function(x){return x.ok}).length:0)}
function status(s){if(!s.active)return ['Desactivado','tr'];if(!s.has_pw)return ['Sin contraseña','ta'];var l=lastSeen(s);if(Date.now()-(+s.created_at||0)<7*DAY)return ['Nuevo','tb'];if(!l||Date.now()-l>7*DAY)return ['Sin entrar','ta'];return ['Activo','tg']}
function head(t,sub,back){$('#tt').textContent=t;$('#ts').textContent=sub||'';$('#bk').classList.toggle('hide',!back);document.title=t+' · Academia EAE'}

function go(v,arg){V=v;location.hash=arg?v+'/'+arg:v}
window.addEventListener('hashchange',route);
$('#bk').onclick=function(){var v=(location.hash||'').slice(1).split('/')[0];go({ficha:'alumnos',chat:'mensajes',certificados:'certificados',lina:'mas',avisos:'mas',ajustes:'mas',clases:'mas'}[v]||'inicio')};
$('#rf').onclick=function(){VT=0;nueva();load()};
var tgj=$('#tgj');if(tgj)tgj.onclick=function(){go('ajustes')};
document.querySelectorAll('#nav button').forEach(function(b){b.onclick=function(){go(b.dataset.v)}});
function route(){
  var h=(location.hash||'#inicio').slice(1),p=h.split('/'),v=p[0]||'inicio';
  document.querySelectorAll('#nav button').forEach(function(b){b.classList.toggle('on',b.dataset.v===(v==='ficha'?'alumnos':v==='chat'?'mensajes':v)||b.dataset.v==='mas'&&/^(lina|avisos|ajustes|clases)$/.test(v))});
  var c=$('.cmp');if(c)c.remove();
  window.scrollTo(0,0);
  if(v==='alumnos')return vAlumnos();
  if(v==='ficha')return vFicha(decodeURIComponent(p[1]||''));
  if(v==='mensajes')return vMensajes();
  if(v==='chat')return vChat(decodeURIComponent(p[1]||''));
  if(v==='lina')return vLina();
  if(v==='avisos')return vAvisos();
  if(v==='certificados')return p[1]&&p[1].indexOf('foto-')===0?vFoto(decodeURIComponent(p[1].slice(5))):p[1]?vCertUno(decodeURIComponent(p[1])):vCert();
  if(v==='mas')return vMas();
  if(v==='clases')return vClases();
  if(v==='ajustes')return vAjustes();
  return vInicio();
}

var RNG=7;try{RNG=+localStorage.getItem('eaeAdmRng')===30?30:7}catch(e){}
function ini_(n){return ini(n)}
function vInicio(){
  var now=Date.now(),hoy=new Date();hoy.setHours(0,0,0,0);var h0=new Date().getHours();
  var act=D.st.filter(function(s){return s.active}),nue=D.st.filter(function(s){return now-(+s.created_at||0)<7*DAY}),hoyN=D.st.filter(function(s){return lastSeen(s)>=hoy.getTime()}),fin=D.st.filter(paso);
  var sinpw=act.filter(function(s){return !s.has_pw}),dorm=act.filter(function(s){var l=lastSeen(s);return s.has_pw&&(!l||now-l>7*DAY)&&now-(+s.created_at||0)>=7*DAY}),un=unreadN(),fo=CT.man?cFotos().length:0,P=CT.man?cPend().filter(function(x){return x.ok}).length:0;
  head(h0<12?'Buenos días':h0<19?'Buenas tardes':'Buenas noches',new Date().toLocaleDateString('es-US',{weekday:'long',day:'numeric',month:'long'}).replace(/^./,function(c){return c.toUpperCase()}));
  var al='',pl=function(n,u,m){return n+' '+(n===1?u:m)};
  if(fo)al+=fila('y','cam',pl(fo,'práctica por revisar','prácticas por revisar'),'Mira las fotos y aprueba','certificados?t=firmar');
  if(P)al+=fila('y','cap',pl(P,'certificado por firmar','certificados por firmar'),'Ya aprobaron todo','certificados?t=firmar');
  var cl=clases().length;if(cl)al+=fila('g','users',pl(cl,'clase en vivo pedida','clases en vivo pedidas'),'Confirma el día y la hora','clases');
  if(un)al+=fila('b','chat',pl(un,'mensaje nuevo','mensajes nuevos'),'Esperan tu respuesta','mensajes');
  if(sinpw.length)al+=fila('a','key',pl(sinpw.length,'alumno sin contraseña','alumnos sin contraseña'),'No han terminado su registro','alumnos?f=sinpw');
  if(dorm.length)al+=fila('r','sleep',pl(dorm.length,'alumno sin entrar','alumnos sin entrar'),'Más de 7 días','alumnos?f=dorm');
  if(LN&&LN.pend.length)al+=fila('b','brain',pl(LN.pend.length,'pregunta sin respuesta','preguntas sin respuesta'),'Se las hicieron a Lina','lina');
  if(pushState()==='off')al+='<button class="li" id="pcard"><span class="ic a">'+I('bell')+'</span><span class="n"><b>Activa los avisos</b><small>Entérate al momento</small></span>'+I('go')+'</button>';
  var N=RNG,t0=hoy.getTime(),ini=t0-(N-1)*DAY,ant=ini-N*DAY,en=function(t,x,y){t=+t||0;return t>=x&&t<y},fin1=t0+DAY,days=[];
  for(var i=N-1;i>=0;i--){var x=t0-i*DAY;days.push({d:new Date(x),n:D.st.filter(function(s){return en(s.created_at,x,x+DAY)}).length})}
  var mx=Math.max.apply(null,days.map(function(x){return x.n}).concat([1]));
  var exF=[];Object.keys(CT.ex).forEach(function(u){['elec','emt'].forEach(function(k){var e=(CT.ex[u]||{})[k];if(e&&e.code)exF.push(+e.date||0)})});
  var ceF=Object.keys(CT.pub).map(function(c){var q=CT.pub[c]||{};return q.revoked?0:+q.issued||0}).filter(Boolean);
  var cta=function(L,x,y){return L.filter(function(t){return en(t,x,y)}).length},nv=D.st.map(function(s){return +s.created_at||0});
  var kp=function(t,n,p,to){var d=p==null?null:n-p;return '<button type="button" class="kp" data-go="'+to+'"><span>'+t+'</span><b>'+n+'</b>'+(d==null?'<em>&nbsp;</em>':'<em class="'+(d>0?'up':d<0?'dn':'')+'">'+(d>0?'+'+d+' que antes':d<0?d+' que antes':'Igual que antes')+'</em>')+'</button>'};
  var est=act.filter(function(s){return lastSeen(s)>=ini}).length,ini7=N<=7;
  /* el camino: cuantos llegan a cada paso y donde se quedan */
  var emp=act.filter(function(s){return CUR.some(function(c){return pc(s,c)>0})}),mit=act.filter(function(s){return CUR.some(function(c){return pc(s,c)>=c[2].length/2})}),apr=act.filter(paso),cer=act.filter(function(s){return ['elec','emt'].some(function(k){var e=(CT.ex[s.uid]||{})[k],q=e&&e.code&&CT.pub[e.code];return q&&!q.revoked&&q.issued})});
  var CA=[['Se registraron',act.length],['Terminaron un módulo',emp.length],['Van por la mitad',mit.length],['Aprobaron el examen',apr.length],['Tienen certificado',cer.length]],pe=-1,pd=0;for(i=1;i<CA.length;i++){var q0=CA[i-1][1]-CA[i][1];if(q0>pd){pd=q0;pe=i}}
  var cam=CA.map(function(x,i){var p=act.length?Math.round(x[1]/act.length*100):0;return '<div class="em'+(i===pe?' pe':'')+'"><div><span>'+x[0]+'</span><b>'+x[1]+'<small>'+p+'%</small></b></div><i style="width:'+Math.max(2,p)+'%"></i></div>'}).join('')+(pe>0?'<p class="emn">Donde más se quedan: antes de «'+CA[pe][0].toLowerCase()+'» ('+pl(pd,'alumno','alumnos')+').</p>':'');
  /* a quien conviene escribirle hoy */
  var ay=act.filter(function(s){var l=lastSeen(s),c=+s.created_at||0;return !paso(s)&&((l&&now-l>4*DAY)||(!l&&now-c>2*DAY))}).sort(function(a,b){var e=function(s){return CUR.reduce(function(m,c){return Math.max(m,pc(s,c)/c[2].length)},0)};return e(b)-e(a)}).slice(0,4);
  var ayH=ay.map(function(s){var k=curso(s),l=lastSeen(s),wa=waNum(s.phone),nom=String(s.name||'').split(' ')[0],tx='Hola '+nom+', soy Jesús, de la Academia El Aprendiz Eléctrico. ¿Cómo vas con el curso? Si algo no te queda claro, dime y te ayudo.';return '<div class="ayr"><button type="button" class="ayn" data-uid="'+esc(s.uid)+'"><span class="av" style="background:'+col(s)+'">'+esc(ini_(s.name))+'</span><span class="n"><b>'+esc(s.name||s.email)+'</b><small>'+(k.n?esc(k.c[1])+' · '+k.n+' de '+k.N:'Sin empezar')+' · '+(l?'entró '+esc(ago(l)):'nunca entró')+'</small></span></button>'+(wa?'<a class="ayw" target="_blank" rel="noopener" aria-label="Escribirle por WhatsApp a '+esc(nom)+'" href="https://wa.me/'+wa+'?text='+encodeURIComponent(tx)+'">'+I('phone')+'</a>':'<button type="button" class="ayw" aria-label="Mandarle un mensaje" data-cm="'+esc(s.uid)+'">'+I('chat')+'</button>')+'</div>'}).join('');
  var rec=D.st.slice().sort(function(a,b){return lastSeen(b)-lastSeen(a)}).slice(0,5).map(row).join('');
  var qk=function(ic,t,to){return '<button type="button" data-go="'+to+'"><span>'+I(ic)+'</span>'+t+'</button>'};
  $('#main').innerHTML='<section class="hero"><div class="ht"><div><span>Alumnos activos</span><b>'+act.length+'</b></div><div class="rng" role="group" aria-label="Periodo">'+[[7,'7 días'],[30,'30 días']].map(function(x){return '<button type="button" data-rng="'+x[0]+'" aria-pressed="'+(N===x[0])+'">'+x[1]+'</button>'}).join('')+'</div></div><p class="spt">Registros por día</p><div class="spark'+(ini7?'':' mes')+'" role="img" aria-label="Registros por día en los últimos '+N+' días">'+days.map(function(x,i){return '<span><i class="'+(x.n?'':'z')+'" style="height:calc((100% - 22px) * '+(x.n?(.18+x.n/mx*.82).toFixed(2):.06)+')"></i>'+(ini7?'<small>'+'DLMMJVS'[x.d.getDay()]+'</small>':i%7===1?'<small>'+x.d.getDate()+'</small>':'<small></small>')+'</span>'}).join('')+'</div></section>'+
   '<div class="kps">'+kp('Nuevos',cta(nv,ini,fin1),cta(nv,ant,ini),'alumnos?f=nuevos')+kp('Estudiaron',est,null,'alumnos?f=todos')+kp('Aprobaron examen',cta(exF,ini,fin1),cta(exF,ant,ini),'alumnos?f=fin')+kp('Certificados',cta(ceF,ini,fin1),cta(ceF,ant,ini),'certificados?t=emitidos')+'</div>'+
   '<div class="qks">'+qk('users','Alumnos','alumnos')+qk('mega','Avisar','avisos')+qk('cap','Certificar','certificados?t=crear')+qk('brain','Lina','lina')+'</div>'+
   '<div class="cols"><section><h3>Por hacer</h3><div class="list">'+(al||'<div class="li ok1"><span class="ic g">'+I('ok')+'</span><span class="n"><b>Todo al día</b><small>No tienes nada pendiente</small></span></div>')+'</div></section>'+
   '<section><h3>El camino de tus alumnos</h3><div class="card">'+cam+'</div></section></div>'+
   '<div class="cols">'+(ayH?'<section><h3>Escríbeles hoy</h3><div class="list ayl">'+ayH+'</div></section>':'')+
   '<section><h3>Avance por curso</h3><div class="card">'+CUR.map(function(c){var E=act.filter(function(s){return pc(s,c)>0}),t=E.length?Math.round(E.reduce(function(a,s){return a+pc(s,c)/c[2].length},0)/E.length*100):0,ap=act.filter(function(s){var x=(CT.ex[s.uid]||{})[c[0]];return x&&x.code}).length;return '<div class="cu"><div><b>'+c[1]+'</b><span>'+t+'%</span></div><div class="bar"><i style="width:'+t+'%"></i></div><small>'+pl(E.length,'alumno estudiando','alumnos estudiando')+' · '+pl(ap,'aprobó','aprobaron')+'</small></div>'}).join('')+'</div></section></div>'+
   '<h3>Actividad reciente</h3><div class="list">'+(rec||'<p class="empty">Todavía no hay alumnos.</p>')+'</div>';
  document.querySelectorAll('[data-rng]').forEach(function(b){b.onclick=function(){RNG=+b.dataset.rng;try{localStorage.setItem('eaeAdmRng',RNG)}catch(e){}vInicio()}});
  document.querySelectorAll('.ayn').forEach(function(b){b.onclick=function(){go('ficha',encodeURIComponent(b.dataset.uid))}});document.querySelectorAll('.ayl [data-cm]').forEach(function(b){b.onclick=function(){go('chat',encodeURIComponent(b.dataset.cm))}});
  bindRows();var pcd=$('#pcard');if(pcd)pcd.onclick=function(){pushOn()};bindGo()}
function bindGo(){document.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){var g=b.dataset.go.split('?');if(g[1]){var q=g[1].split('=');if(q[0]==='f')FIL=q[1];else CT.tab=q[1]}go(g[0])}})}
/* clases en vivo que piden los alumnos: pendientes hasta marcarlas como atendidas */
function clases(todas){return Object.keys(D.ag||{}).map(function(u){return {u:u,a:D.ag[u],s:stu(u)}}).filter(function(x){return x.s&&x.a&&x.a.at&&(todas||+x.a.at>(+x.a.vista||0))}).sort(function(p,q){return +q.a.at-+p.a.at})}
function vClases(){head('Clases pedidas','Práctica en vivo contigo',1);var L=clases(1),MD={p:'Presencial en Charlotte',v:'En línea por Zoom'};
  $('#main').innerHTML=L.map(function(x){var a=x.a,nu=+a.at>(+a.vista||0),wa=waNum(x.s.phone),nom=String(x.s.name||'').split(' ')[0],tx='Hola '+nom+', recibí tu solicitud de clase en vivo de la Academia El Aprendiz Eléctrico. ¿Te queda bien este día y hora?';return '<div class="card"><div class="cu"><div><b>'+esc(x.s.name)+'</b><span class="tag '+(nu?'ta':'tg')+'">'+(nu?'Nueva':'Atendida')+'</span></div></div><div class="rowi"><span>Cómo</span><b>'+esc(MD[a.modo]||'Sin escoger')+'</b></div><div class="rowi"><span>Estado</span><b>'+esc(a.estado||'—')+'</b></div><div class="rowi"><span>Días</span><b>'+esc((Array.isArray(a.dias)?a.dias:[]).join(', ')||'—')+'</b></div><div class="rowi"><span>Hora</span><b>'+esc(a.turno||'—')+'</b></div>'+(a.nota?'<div class="rowi"><span>Nota</span><b>'+esc(a.nota)+'</b></div>':'')+'<div class="rowi"><span>La pidió</span><b>'+esc(ago(+a.at))+'</b></div><div class="btns" style="margin-top:12px">'+(wa?'<a class="btn bg" target="_blank" rel="noopener" href="https://wa.me/'+wa+'?text='+encodeURIComponent(tx)+'">'+I('phone')+'WhatsApp</a>':'<button type="button" class="btn bl" data-cm="'+esc(x.u)+'">'+I('chat')+'Mensaje</button>')+(nu?'<button type="button" class="btn by" data-ca="'+esc(x.u)+'">'+I('ok')+'Atendida</button>':'<button type="button" class="btn bl" data-cf="'+esc(x.u)+'">'+I('user')+'Ver ficha</button>')+'</div></div>'}).join('')||'<div class="list"><p class="empty">Nadie ha pedido clase todavía.</p></div>';
  document.querySelectorAll('[data-cm]').forEach(function(b){b.onclick=function(){go('chat',encodeURIComponent(b.dataset.cm))}});document.querySelectorAll('[data-cf]').forEach(function(b){b.onclick=function(){go('ficha',encodeURIComponent(b.dataset.cf))}});
  document.querySelectorAll('[data-ca]').forEach(function(b){b.onclick=async function(){var u=b.dataset.ca;b.disabled=true;try{var v=Date.now();await dput(encodeURIComponent('agenda/'+u),Object.assign({},D.ag[u],{vista:v}));D.ag[u].vista=v;badge();vClases();toast('Marcada como atendida')}catch(e){b.disabled=false;toast('No se pudo guardar.')}}})}
function fila(c,ic,t,s,to,n){return '<button type="button" class="li" data-go="'+to+'"><span class="ic '+c+'">'+I(ic)+'</span><span class="n"><b>'+esc(t)+'</b><small>'+esc(s)+'</small></span>'+(n?'<i class="nn">'+n+'</i>':'')+I('go')+'</button>'}
/* lista de alumnos para Excel; las celdas que empiezan con = + - @ van con apostrofo para que Excel no las ejecute */
function bajaLista(){var c=function(v){v=String(v==null?'':v);if(/^[=+\-@\t]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'},f=function(t){t=+t||0;return t?new Date(t).toLocaleDateString('es-US'):''};
  var L=[['Nombre','Correo','Teléfono','Se registró','Última vez','Curso','Módulos','Examen','Activo']].concat(D.st.map(function(s){var k=curso(s);return [s.name,s.email,s.phone,f(s.created_at),f(lastSeen(s)),k.n?k.c[1]:'Sin empezar',k.n?k.n+' de '+k.N:'',paso(s)?'Aprobado':'',s.active?'Sí':'No']}));
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+L.map(function(r){return r.map(c).join(',')}).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='alumnos_'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000);toast('Lista descargada')}
function vMas(){head('Más','');$('#main').innerHTML='<div class="list"><button type="button" class="li" id="baja"><span class="ic b">'+I('down')+'</span><span class="n"><b>Descargar lista de alumnos</b><small>Se abre en Excel o Google Sheets</small></span>'+I('go')+'</button></div><div class="list" style="margin-top:12px">'+fila('b','brain','Lina','Preguntas, respuestas y voz','lina',LN&&LN.pend.length)+fila('g','users','Clases pedidas','Práctica en vivo contigo','clases',clases().length)+fila('y','mega','Avisos y clases','Publicar para todos','avisos')+fila('a','gear','Ajustes','Seguridad, avisos y correos','ajustes')+'</div><h3>Abrir</h3><div class="list"><a class="li" href="../"><span class="ic g">'+I('link')+'</span><span class="n"><b>App de los alumnos</b></span>'+I('go')+'</a><a class="li" href="../#instructor"><span class="ic g">'+I('link')+'</span><span class="n"><b>Oficina completa</b></span>'+I('go')+'</a></div>';$('#baja').onclick=bajaLista;bindGo()}
function row(s){var st=status(s),k=curso(s),l=lastSeen(s),sub=k.n?k.c[1]+' · '+k.n+' de '+k.N:'Sin empezar';
  return '<div class="strow"><button class="st" data-uid="'+esc(s.uid)+'"><span class="av" style="background:'+(s.active?col(s):'#94a3b8')+'">'+esc(ini(s.name))+'</span><span class="n"><b>'+esc(s.name||s.email)+'</b><small>'+esc(sub)+'</small><small class="l2">'+(st[0]==='Activo'?'':'<span class="tag '+st[1]+'">'+st[0]+'</span>')+(l?'Entró '+esc(ago(l)):'Registrado '+esc(ago(+s.created_at)))+'</small></span></button><button class="stm" data-m="'+esc(s.uid)+'" aria-label="Opciones de '+esc(s.name)+'">'+I('more')+'</button></div>'}
function bindRows(){document.querySelectorAll('.st[data-uid]').forEach(function(b){b.onclick=function(){go('ficha',encodeURIComponent(b.dataset.uid))}});document.querySelectorAll('.stm[data-m]').forEach(function(b){b.onclick=function(e){e.stopPropagation();stMenu(b.dataset.m)}})}
function stMenu(uid){var s=stu(uid);if(!s)return;var o=document.createElement('div');o.className='shb';
  o.innerHTML='<div class="sh"><b>'+esc(s.name||s.email)+'</b><small>'+esc(s.email)+'</small><button data-a="v">'+I('user')+'Ver ficha</button><button data-a="a">'+(s.active?I('ban')+'Desactivar acceso':I('ok')+'Reactivar acceso')+'</button><button data-a="d" class="del">'+I('trash')+'Eliminar alumno</button><button data-a="x">Cancelar</button></div>';
  document.body.appendChild(o);o.onclick=async function(e){var a=e.target.closest('button[data-a]');if(e.target===o||a&&a.dataset.a==='x'){o.remove();return}if(!a)return;var k=a.dataset.a;
    if(k==='v'){o.remove();go('ficha',encodeURIComponent(uid));return}
    if(k==='a'){var to=!s.active;if(!to&&!confirm('¿Quitarle el acceso a '+s.name+'?'))return;a.disabled=true;try{var j=await api('/api/instructor/student-active',{method:'POST',body:{email:s.email,active:to?1:0}});if(!j.ok){toast(j.error||'No se pudo cambiar.');a.disabled=false;return}}catch(er){toast('Sin conexión');a.disabled=false;return}s.active=to?1:0;o.remove();toast(to?'Acceso devuelto ✅':'Acceso quitado');route();return}
    if(k==='d'){await delStu(s);o.remove()}}}
async function delStu(s){var pr=String(s.name||s.email).trim().split(/\s+/)[0];if((prompt('Vas a eliminar para siempre a '+(s.name||s.email)+'. Se borran su cuenta, su avance y sus mensajes. No se puede deshacer.\n\nPara confirmar, escribe: '+pr)||'').trim().toLowerCase()!==pr.toLowerCase())return false;
  var j;try{j=await api('/api/instructor/student-delete',{method:'POST',body:{email:s.email}})}catch(e){toast('Sin conexión');return false}
  if(!j.ok){toast(j.error||'No se pudo eliminar.');return false}D.st=D.st.filter(function(x){return x.email!==s.email});toast('Alumno eliminado');if(V==='ficha')go('alumnos');else route();return true}

function vAlumnos(){
  var act=D.st.filter(function(s){return s.active}).length;
  head('Alumnos',act+' activos · '+(D.st.length-act)+' desactivados');
  var F=[['todos','Todos'],['nuevos','Nuevos'],['dorm','Sin entrar'],['sinpw','Sin contraseña'],['fin','Aprobaron'],['off','Desactivados']];
  $('#main').innerHTML='<div id="bulk"></div><input class="srch" id="q" type="search" placeholder="Buscar por nombre, correo o teléfono" value="'+esc(Q)+'"><div class="chips">'+F.map(function(f){return '<button data-f="'+f[0]+'" class="'+(FIL===f[0]?'on':'')+'">'+f[1]+'</button>'}).join('')+'</div><div id="lst"></div>';
  function draw(){var now=Date.now(),q=Q.toLowerCase().replace(/\s+/g,' ').trim(),qd=q.replace(/\D/g,'');
    var L=D.st.filter(function(s){
      if(FIL==='nuevos'&&!(now-(+s.created_at||0)<7*DAY))return false;
      if(FIL==='dorm'){var l=lastSeen(s);if(!s.active||!(!l||now-l>7*DAY))return false}
      if(FIL==='sinpw'&&(s.has_pw||!s.active))return false;
      if(FIL==='fin'&&!paso(s))return false;
      if(FIL==='off'&&s.active)return false;
      if(q){var t=((s.name||'')+' '+(s.email||'')).toLowerCase(),ph=String(s.phone||'').replace(/\D/g,'');if(t.indexOf(q)<0&&!(qd.length>=3&&ph.indexOf(qd)>=0))return false}
      return true});
    var S2=L.filter(function(s){return s.active});
    $('#lst').innerHTML=(S2.length&&(FIL!=='todos'||q)?'<button class="btn bd" id="blk" style="width:100%;margin-bottom:10px">'+I('mail')+'Escribir a '+(S2.length===1?'este alumno':'estos '+S2.length+' alumnos')+'</button>':'')+(L.length?'<div class="list">'+L.map(row).join('')+'</div>':'<p class="empty">No hay alumnos con ese filtro.</p>');bindRows();
    var bk=$('#blk');if(bk)bk.onclick=function(){bulkForm(S2)}}
  $('#q').oninput=function(){Q=this.value;draw()};
  document.querySelectorAll('.chips button').forEach(function(b){b.onclick=function(){FIL=b.dataset.f;document.querySelectorAll('.chips button').forEach(function(x){x.classList.toggle('on',x===b)});draw()}});
  draw();
}

function bulkForm(L){
  var el=$('#bulk');el.innerHTML='<div class="card"><b>Mensaje para '+L.length+(L.length===1?' alumno':' alumnos')+'</b><p class="mut" style="margin:4px 0 8px">'+esc(L.slice(0,6).map(function(s){return String(s.name||'').split(' ')[0]}).join(', ')+(L.length>6?' y '+(L.length-6)+' más':''))+'. Les llega a su chat de la app (y un aviso si los tienen activados). Escribe <b>{nombre}</b> y se cambia por el nombre de cada uno.</p><textarea class="ta" id="bx" rows="4" maxlength="1000">Hola {nombre}, ¿cómo vas con la academia? Te espero para seguir con tu módulo 💪</textarea><div class="btns"><button class="btn bl" id="bcx">Cancelar</button><button class="btn by" id="bok">Enviar a todos</button></div><p class="mut" id="bst"></p></div>';
  window.scrollTo(0,0);$('#bcx').onclick=function(){el.innerHTML=''};
  $('#bok').onclick=async function(){var x=$('#bx').value.trim();if(!x)return;if(!confirm('¿Enviar este mensaje a '+L.length+(L.length===1?' alumno':' alumnos')+'?'))return;this.disabled=true;var ok=0,bad=0;
    for(var i=0;i<L.length;i++){var s=L[i];$('#bst').textContent='Enviando '+(i+1)+' de '+L.length+'…';
      try{var path=encodeURIComponent('msjin/'+s.uid),g=await api('/api/db/doc?path='+path),cur=(g&&g.data&&g.data.m)||[],m={t:Date.now(),x:x.replace(/\{nombre\}/g,String(s.name||'').split(' ')[0]).slice(0,1000)},d={m:cur.concat([m]).slice(-100),at:m.t};
        var j=await api('/api/db/doc?path='+path,{method:'PUT',body:{data:d}});if(j.ok){ok++;D.msjin[s.uid]=d}else bad++}catch(e){bad++}}
    $('#bst').textContent='';el.innerHTML='<div class="card mut">✅ Enviado a '+ok+(ok===1?' alumno':' alumnos')+(bad?' · ❌ '+bad+' no se pudieron enviar':'')+'.</div>';badge()};
}
function waNum(p){var d=String(p||'').replace(/\D/g,'');if(d.length===10)d='1'+d;return d}
function vFicha(uid){
  var s=stu(uid);if(!s){head('Ficha','',1);$('#main').innerHTML='<p class="empty">No encontré a ese alumno.</p>';return}
  var p=prog(s),d=p.done||{},st=status(s),pl=p.plan||null,ex=CT.ex[uid]||{},pf=CT.pf[uid]||{};
  head(s.name||'Alumno',s.email,1);
  var plan=pl&&(pl.mpd||pl.min)?((pl.mpd||pl.min)+' min · '+((pl.days&&pl.days.length)||pl.dpw||'?')+' días por semana'):'Sin plan';
  var wa=waNum(s.phone);
  var PE={ok:['Aprobada','tg'],env:['Por revisar','ta'],rep:['Debe repetir','tr'],pre:['Subiendo fotos','tb']};
  $('#main').innerHTML='<div class="card fh"><span class="av" style="background:'+(s.active?col(s):'#94a3b8')+'">'+esc(ini(s.name))+'</span><span class="tag '+st[1]+'">'+st[0]+'</span><div class="qk">'+(wa?'<a target="_blank" rel="noopener" href="https://wa.me/'+wa+'">'+I('phone')+'<span>WhatsApp</span></a>':'')+'<button type="button" id="fmsg">'+I('chat')+'<span>Mensaje</span></button><button type="button" id="fedit">'+I('edit')+'<span>Corregir</span></button><button type="button" id="ftmp">'+I('key')+'<span>Contraseña</span></button></div></div><div id="tmpout"></div>'+
   '<div class="cols"><section><h3>Sus cursos</h3>'+CUR.map(function(c){var n=pc(s,c),e=ex[c[0]]||{},q=PE[(pf[c[0]]||{}).st];return '<div class="card cu"><div><b>'+c[1]+'</b><span>'+n+' de '+c[2].length+'</span></div><div class="bar"><i style="width:'+Math.round(n/c[2].length*100)+'%"></i></div><ul class="mm">'+c[2].map(function(m){return '<li class="'+(d[m[0]]?'d':'')+'">'+I(d[m[0]]?'ok':'clock')+esc(m[1])+'</li>'}).join('')+'</ul>'+(e.int?'<div class="rowi"><span>Examen</span><b>'+esc(cComo(e))+'</b></div>':'')+(q?'<div class="rowi"><span>Práctica</span><b class="tag '+q[1]+'">'+q[0]+'</b></div>':'')+(e.code?'<div class="rowi"><span>Código</span><b>'+esc(e.code)+'</b></div>':'')+'</div>'}).join('')+'</section><section>'+
   '<h3>Datos</h3><div class="card"><div class="rowi"><span>Correo</span><b>'+esc(s.email)+'</b></div><div class="rowi"><span>Teléfono</span><b>'+esc(s.phone||'—')+'</b></div><div class="rowi"><span>Se registró</span><b>'+fdate(s.created_at)+'</b></div><div class="rowi"><span>Última vez</span><b>'+esc(ago(lastSeen(s)))+'</b></div><div class="rowi"><span>Cómo nos conoció</span><b>'+esc(s.referrer||'—')+'</b></div><div class="rowi"><span>Plan de estudio</span><b>'+esc(plan)+'</b></div><div class="rowi"><span>Puntos</span><b>'+(+p.xp||0)+' XP</b></div></div>'+
   '<h3>Acceso</h3><div class="btns">'+
   (p.cert?'<a class="btn bd" href="#certificados/'+encodeURIComponent(p.cert)+'" style="grid-column:1/-1">'+I('cap')+'Abrir su certificado</a>':'')+
   (s.active?'<button class="btn br" id="fact" style="grid-column:1/-1">'+I('ban')+'Quitar acceso</button>':'<button class="btn bg" id="fact" style="grid-column:1/-1">'+I('ok')+'Devolver el acceso</button>')+'<button class="btn bx" id="fdel" style="grid-column:1/-1">'+I('trash')+'Eliminar alumno</button></div></section></div>';
  $('#fmsg').onclick=function(){go('chat',encodeURIComponent(uid))};
  $('#fedit').onclick=function(){
    $('#tmpout').innerHTML='<div class="card" style="margin-top:10px"><b>Corregir datos</b><p class="mut" style="margin:4px 0 10px">El nombre es el que sale en su certificado.</p><label class="lb" for="en">Nombre completo</label><input class="in" id="en" maxlength="60" value="'+esc(s.name)+'"><label class="lb" for="ep">Teléfono</label><input class="in" id="ep" type="tel" maxlength="25" value="'+esc(s.phone||'')+'"><label class="lb" for="ee">Correo (con el que entra)</label><input class="in" id="ee" type="email" autocapitalize="off" value="'+esc(s.email)+'"><div class="btns"><button class="btn bl" id="ecx">Cancelar</button><button class="btn by" id="eok">Guardar</button></div></div>';
    $('#tmpout').scrollIntoView({behavior:'smooth',block:'center'});
    $('#ecx').onclick=function(){$('#tmpout').innerHTML=''};
    $('#eok').onclick=async function(){var n=$('#en').value.replace(/\s+/g,' ').trim(),ph=$('#ep').value.trim(),em=$('#ee').value.trim().toLowerCase();
      if(n.length<3){toast('Escribe el nombre completo.');return}if(em!==s.email&&!confirm('¿Cambiar el correo a '+em+'? Desde ahora entrará con ese correo.'))return;
      this.disabled=true;var j;try{j=await api('/api/instructor/student-update',{method:'POST',body:{email:s.email,name:n,phone:ph,newEmail:em}})}catch(e){this.disabled=false;toast('Sin conexión');return}
      if(!j.ok){this.disabled=false;toast(j.error||'No se pudo guardar.');return}
      s.name=j.name;s.phone=j.phone;s.email=j.email;if(D.prog[uid]){D.prog[uid].alias=j.name;D.prog[uid].email=j.email}toast('Datos guardados ✅');vFicha(uid)};
  };
  $('#ftmp').onclick=async function(){
    if(!confirm('¿Crear una contraseña temporal para '+s.name+'? Su contraseña actual deja de servir y, al entrar, tendrá que crear una nueva.'))return;
    this.disabled=true;var j;try{j=await api('/api/instructor/temp-password',{method:'POST',body:{email:s.email}})}catch(e){this.disabled=false;toast('Sin conexión');return}this.disabled=false;
    if(!j.ok){toast(j.error||'No se pudo crear.');return}
    var pw=String(j.password||''),msg='Hola '+String(s.name||'').split(' ')[0]+', esta es tu contraseña temporal de la academia: '+pw+' . Entra en academia.elaprendizelectrico.com con tu correo ('+s.email+') y esta contraseña; la app te pedirá crear una nueva.';
    $('#tmpout').innerHTML='<div class="tmp"><div class="mut" style="color:#713f12">Contraseña temporal (solo se muestra ahora):</div><b>'+esc(pw)+'</b><div class="btns"><button class="btn bd" id="tcp">'+I('copy')+'Copiar mensaje</button>'+(wa?'<a class="btn bg" target="_blank" rel="noopener" href="https://wa.me/'+wa+'?text='+encodeURIComponent(msg)+'">'+I('chat')+'Enviar por WhatsApp</a>':'')+'</div></div>';
    $('#tcp').onclick=async function(){try{await navigator.clipboard.writeText(msg);this.textContent='✅ Copiado'}catch(e){this.textContent='Cópiala a mano'}};
    s.has_pw=0;try{$('#tmpout').scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}
  };
  $('#fdel').onclick=function(){delStu(s)};
  $('#fact').onclick=async function(){var to=!s.active;
    if(!to&&!confirm('¿Quitarle el acceso a '+s.name+'? No podrá entrar a la academia hasta que se lo devuelvas. Su avance se guarda.'))return;
    this.disabled=true;try{var j=await api('/api/instructor/student-active',{method:'POST',body:{email:s.email,active:to?1:0}});if(!j.ok){toast(j.error||'No se pudo cambiar.');this.disabled=false;return}}catch(e){toast('Sin conexión');this.disabled=false;return}
    s.active=to?1:0;toast(to?'Acceso devuelto ✅':'Acceso quitado');vFicha(uid)};
}

/* ---------- Lina: preguntas por aprobar, voz Dora pendiente y banco ---------- */
var LINA='https://lina-ia.eae-aprendiz.workers.dev/cerebro/admin',LN=null,LT='rev',LERR='';
function linaApi(b){return fetch(LINA,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+(S&&S.token||'')},body:JSON.stringify(b)}).then(function(r){return r.json()})}
async function linaLoad(){try{var j=await linaApi({op:'lista'});if(j.ok){['pend','banco','resp','l'].forEach(function(k){if(k==='pend'&&!Array.isArray(j[k]))j[k]=[]});LN=j;LERR=''}else LERR=j.error||'No pude abrir las preguntas de Lina.'}catch(e){LERR='No pude conectar con Lina. Toca ⟳.'}
  var n=LN?LN.pend.length:0;num('#nbl',n);badge()}
function vLina(){
  head('Lina','Tu tutora virtual',1);
  if(!LN){$('#main').innerHTML='<p class="empty">'+esc(LERR||'Cargando…')+'</p>';return}
  var VIEJA=1798397054617,h=LN.hoy||{},pc=Math.min(100,Math.round((h.neu||0)/(h.techo||8000)*100)),viva=LN.banco.filter(function(x){return !(+x.auto&&+x.ts<VIEJA)}),vie=LN.banco.filter(function(x){return +x.auto&&+x.ts<VIEJA});
  if(!/^(rev|ban|fal)$/.test(LT))LT='rev';
  var T=[['rev','Por contestar',LN.pend.length],['ban','Lo que sabe',viva.length],['fal','Fallos comunes','']];
  var fl=function(p,tag,cuerpo){return '<details class="card lnfila" data-id="'+p.id+'"><summary><span class="lnfq">'+esc(p.q)+'</span><span class="lnfm">'+tag+' · '+(p.veces>1?p.veces+' veces':'1 vez')+' · '+esc(ago(+(p.ult||p.ts)))+'</span></summary>'+cuerpo+'</details>'};
  var o='<div class="card lnuso"><div class="lnusot"><b>'+(h.agotado?'Uso de hoy agotado':'Uso gratis de hoy')+'</b><b>'+pc+'%</b></div><div class="meter"><i style="width:'+pc+'%"></i></div><div class="mut">'+(h.preguntas||0)+(h.preguntas===1?' pregunta':' preguntas')+' y '+(h.fotos||0)+(h.fotos===1?' foto':' fotos')+' hoy. Costo: $0</div></div>'+
    '<div class="chips">'+T.map(function(t){return '<button data-lt="'+t[0]+'" class="'+(LT===t[0]?'on':'')+'">'+t[1]+(t[2]!==''?' <span class="lnn">'+t[2]+'</span>':'')+'</button>'}).join('')+'</div>';
  var sab=function(p){return fl(p,+p.auto?'La aprendió sola':'La escribiste tú','<div class="lp">'+esc(p.respuesta)+'</div>'+(p.fuente?'<div class="lf">Fuente: '+esc(p.fuente)+'</div>':'')+'<textarea class="ta hide" aria-label="Tu respuesta" style="margin-top:8px">'+esc(p.respuesta)+'</textarea><div class="b3"><button class="btn by" data-a="eb">Corregir</button><button class="btn br" data-a="qu">Quitar</button></div>')};
  if(LT==='rev')o+='<p class="mut lnay">Preguntas que Lina no encontró en el curso. Escribe la respuesta una vez y ella la dará siempre, con su voz.</p>'+(LN.pend.map(function(p){
    return fl(p,p.propuesta?(p.fuente==='Conocimiento general'?'Contestó con conocimiento general':'Revisa su respuesta'):(p.motivo==='agotado'?'Sin cuota ese día':'Sin respuesta'),(p.loc?'<div class="lf">Estaba en: '+esc(p.loc)+'</div>':'')+
      (p.propuesta?'<div class="lp">'+esc(p.propuesta)+'</div>':'')+(p.aviso?'<div class="lw">'+esc(p.aviso)+'</div>':'')+
      '<textarea class="ta '+(p.propuesta?'hide':'')+'" aria-label="Tu respuesta" placeholder="Escribe la respuesta que dará Lina…" style="margin-top:8px">'+esc(p.propuesta)+'</textarea>'+
      '<div class="b3">'+(p.propuesta?'<button class="btn bg" data-a="ok">Aprobar</button><button class="btn by" data-a="ed">Corregir</button>':'<button class="btn bg" data-a="ok" style="grid-column:span 2">Guardar</button>')+'<button class="btn br" data-a="no">Descartar</button></div>')}).join('')||'<p class="empty">No hay preguntas por contestar.</p>');
  else if(LT==='fal')o+=fallosHtml();
  else o+=(viva.map(sab).join('')||'<p class="empty">Aquí aparece lo que Lina va aprendiendo.</p>')+(vie.length?'<details class="card lnvie"><summary><b>Respuestas viejas que ya no usa</b><span class="lnfm">'+vie.length+' guardadas por el cerebro anterior. Lina las ignora.</span></summary><div>'+vie.map(sab).join('')+'</div></details>':'');
  $('#main').innerHTML=o;
  document.querySelectorAll('[data-lt]').forEach(function(b){b.onclick=function(){LT=b.dataset.lt;vLina()}});
  document.querySelectorAll('.lnfila [data-a]').forEach(function(b){b.onclick=async function(){var c=b.closest('.lnfila'),id=+c.dataset.id,a=b.dataset.a,t=$('textarea',c);
    if((a==='ed'||a==='eb')&&t.classList.contains('hide')){t.classList.remove('hide');$('.lp',c).classList.add('hide');b.textContent=a==='eb'?'Guardar':'Cancelar';if(a==='ed')$('[data-a=ok]',c).textContent='Guardar y aprobar';t.focus();return}
    if(a==='ed'){vLina();return}
    if(a!=='no'&&a!=='qu'&&t.value.trim().length<3){toast('Escribe la respuesta primero');t.focus();return}
    c.querySelectorAll('button').forEach(function(x){x.disabled=true});
    try{var j=await linaApi(a==='no'||a==='qu'?{op:a==='no'?'rechazar':'quitar',id:id}:{op:a==='eb'?'editar':'aprobar',id:id,respuesta:t.value.trim()});if(!j.ok)throw new Error(j.error||'');
      toast(a==='no'||a==='qu'?'Listo. Lina no volverá a decirla.':'✅ Lina ya la sabe.');var y=window.scrollY;await linaLoad();vLina();window.scrollTo(0,y)}
    catch(e){toast(e.message||'No se guardó. Intenta otra vez.');c.querySelectorAll('button').forEach(function(x){x.disabled=false})}}});
}
function fallosHtml(){var o={};D.st.forEach(function(s){var v={};(prog(s).fl||[]).forEach(function(f){var k=f[0]+'|'+f[1];if(v[k])return;v[k]=1;(o[k]=o[k]||{s:f[0],q:f[1],n:0}).n++})});
  var L=Object.keys(o).map(function(k){return o[k]}).sort(function(a,b){return b.n-a.n}).slice(0,40),nm={};CUR.forEach(function(c){c[2].forEach(function(m){nm[m[0]]=m[1]})});
  return '<p class="mut" style="margin:2px 4px 10px">Lo que tus alumnos tienen pendiente de repasar. Se llena solo cuando ellos abren la app.</p>'+(L.map(function(x){return '<div class="card"><div class="lt"><span class="tag tr">'+x.n+(x.n===1?' alumno':' alumnos')+'</span><span class="tag tx">'+esc(nm[x.s]||x.s)+'</span></div><div class="lq" style="margin-bottom:0">'+esc(x.q)+'</div></div>'}).join('')||'<p class="empty">Todavía no hay fallos registrados.</p>')}
function vMensajes(){
  head('Mensajes','Lo que te escriben tus alumnos');
  var ids=Object.keys(D.msjal).concat(Object.keys(D.msjin)).filter(function(v,i,a){return a.indexOf(v)===i});
  var L=ids.map(function(id){var a=lastOf(D.msjal[id]),b=lastOf(D.msjin[id]),l=(!b||(a&&+a.t>+b.t))?a:b;return {id:id,l:l,from:l===a?'s':'i'}}).filter(function(x){return x.l}).sort(function(x,y){return +y.l.t-+x.l.t});
  var h=L.map(function(x){var s=stu(x.id)||{name:(D.prog[x.id]||{}).alias||'Alumno'},u=unread(x.id),t=x.l.x||(x.l.img?'📷 Foto':x.l.vid?'🎥 Video':'Archivo');
    return '<button class="msgi'+(u?' nu':'')+'" data-id="'+esc(x.id)+'"><span class="av" style="background:'+col(s)+'">'+esc(ini(s.name))+'</span><span class="n"><span class="mh"><b>'+esc(s.name||s.email)+'</b><small>'+esc(ago(+x.l.t))+'</small></span><p>'+(x.from==='i'?'Tú: ':'')+esc(t)+'</p></span>'+(u?'<span class="dot"></span>':'')+'</button>'}).join('');
  $('#main').innerHTML='<div class="list">'+(h||'<p class="empty">Todavía no hay mensajes.</p>')+'</div>';
  document.querySelectorAll('.msgi').forEach(function(b){b.onclick=function(){go('chat',encodeURIComponent(b.dataset.id))}});
}
function vChat(uid){
  var s=stu(uid)||{name:(D.prog[uid]||{}).alias||'Alumno'};
  head(s.name||'Alumno','Conversación',1);
  var A=((D.msjal[uid]||{}).m||[]).map(function(m){return {m:m,f:'s'}}),B=((D.msjin[uid]||{}).m||[]).map(function(m){return {m:m,f:'i'}});
  var all=A.concat(B).sort(function(a,b){return +a.m.t-+b.m.t});
  $('#main').innerHTML='<div class="chat">'+(all.map(function(x){var m=x.m,body='';
    if(m.img&&/^data:image\/|^https:\/\//.test(m.img))body+='<img src="'+esc(m.img)+'" alt="Foto">';
    if(m.x)body+=esc(m.x);if(!body)body='📎 Archivo';
    return '<div class="bb '+x.f+'">'+body+'<small>'+esc(fhour(m.t))+(m.mod?' · '+esc(m.mod):'')+'</small></div>'}).join('')||'<p class="empty">Escríbele el primer mensaje.</p>')+'</div>';
  var c=document.createElement('div');c.className='cmp';c.innerHTML='<div><textarea id="cx" maxlength="1000" placeholder="Escribe tu respuesta…"></textarea><button class="btn by" id="cs" style="padding:0 16px">Enviar</button></div>';document.body.appendChild(c);
  setTimeout(function(){window.scrollTo(0,document.body.scrollHeight)},50);
  $('#cs').onclick=async function(){var x=$('#cx').value.trim();if(!x)return;this.disabled=true;
    try{var g=await api('/api/db/doc?path='+encodeURIComponent('msjin/'+uid));var cur=(g&&g.data&&g.data.m)||[],m={t:Date.now(),x:x.slice(0,1000)},d={m:cur.concat([m]).slice(-100),at:m.t};
      var j=await api('/api/db/doc?path='+encodeURIComponent('msjin/'+uid),{method:'PUT',body:{data:d}});if(!j.ok)throw new Error(j.error);D.msjin[uid]=d;badge();vChat(uid);toast('Enviado ✅')}
    catch(e){toast('No se pudo enviar.');this.disabled=false}};
}

function avUrl(u){u=String(u||'').trim();return /^https:\/\/\S+$/.test(u)?u.slice(0,500):''}
async function saveLista(patch){var g=await api('/api/db/doc?path=acceso/lista');var d=(g&&g.data)||{};var nd=Object.assign({},d,patch,{updatedAt:Date.now()});var j=await api('/api/db/doc?path=acceso/lista',{method:'PUT',body:{data:nd}});if(!j.ok)throw new Error(j.error||'x');D.lista=nd}
function vAvisos(){
  head('Avisos y clases','Lo que ven todos tus alumnos',1);
  var vv=D.lista.vivo||null,on=vv&&vv.on;
  var L=(D.lista.avisos||[]).filter(function(a){return a&&a.id}).slice().sort(function(a,b){return (b.at||0)-(a.at||0)});
  $('#main').innerHTML='<h3>Clase en vivo</h3><div class="card">'+(on?'<p style="margin:0 0 8px"><span class="tag tg">🔴 En vivo ahora</span> '+esc(vv.tema||'')+'</p><a class="btn bl" target="_blank" rel="noopener" href="'+esc(vv.url)+'">Entrar a la videollamada</a><button class="btn br" id="vvoff" style="width:100%;margin-top:8px">Terminar la clase en vivo</button>':
    '<label class="lb" for="vvt">Tema (opcional)</label><input class="in" id="vvt" maxlength="70" placeholder="Ej.: Doblado de tubería EMT"><label class="lb" for="vvu">Enlace (opcional; si lo dejas vacío se crea uno de Jitsi)</label><input class="in" id="vvu" inputmode="url" placeholder="https://…"><button class="btn by" id="vvon" style="width:100%">'+I('cam')+'Empezar clase en vivo</button>')+'</div>'+
    '<h3>Publicar un aviso para todos</h3><div class="card"><label class="lb" for="avt">Título</label><input class="in" id="avt" maxlength="80" placeholder="Ej.: Mañana clase a las 7 p. m."><label class="lb" for="avm">Mensaje</label><textarea class="ta" id="avm" rows="3" maxlength="1200" placeholder="Escribe el aviso…"></textarea><label class="lb" for="avu">Enlace (opcional)</label><input class="in" id="avu" inputmode="url" placeholder="https://…"><button class="btn by" id="avp" style="width:100%">'+I('mega')+'Publicar aviso</button></div>'+
    '<h3>Avisos publicados ('+L.length+')</h3>'+(L.map(function(a){return '<div class="card"><b>'+esc(a.t)+'</b><div class="mut" style="margin:4px 0">'+esc(a.m||'')+'</div>'+(a.u?'<a href="'+esc(a.u)+'" target="_blank" rel="noopener" class="mut">'+esc(a.u)+'</a>':'')+'<div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px"><small class="mut">'+esc(fdate(a.at))+'</small><button class="btn br" data-del="'+esc(a.id)+'" style="padding:7px 12px">Borrar</button></div></div>'}).join('')||'<p class="empty">No hay avisos publicados.</p>');
  var vo=$('#vvon');if(vo)vo.onclick=async function(){var u=$('#vvu').value.trim(),t=$('#vvt').value.replace(/\s+/g,' ').trim().slice(0,70);if(u&&!avUrl(u)){toast('El enlace debe empezar con https://');return}
    if(!u)u='https://meet.jit.si/AcademiaEAE-'+Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);this.disabled=true;
    try{await saveLista({vivo:{on:true,url:u.slice(0,300),tema:t,at:Date.now()}});window.open(u,'_blank','noopener');vAvisos()}catch(e){toast('No se pudo guardar.');this.disabled=false}};
  var vf=$('#vvoff');if(vf)vf.onclick=async function(){if(!confirm('¿Terminar la clase en vivo?'))return;try{await saveLista({vivo:null});vAvisos()}catch(e){toast('No se pudo guardar.')}};
  $('#avp').onclick=async function(){var t=$('#avt').value.trim(),m=$('#avm').value.trim(),raw=$('#avu').value.trim(),u=avUrl(raw);
    if(!t&&!m){toast('Escribe un título o un mensaje.');return}if(raw&&!u){toast('El enlace debe empezar con https://');return}this.disabled=true;
    try{var g=await api('/api/db/doc?path=acceso/lista'),prev=((g&&g.data&&g.data.avisos)||[]);var a={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),t:t||'Aviso',m:m,u:u,at:Date.now()};
      await saveLista({avisos:[a].concat(prev).slice(0,60)});toast('Aviso publicado ✅');vAvisos()}catch(e){toast('No se pudo publicar.');this.disabled=false}};
  document.querySelectorAll('[data-del]').forEach(function(b){b.onclick=async function(){if(!confirm('¿Borrar este aviso? Tus alumnos dejarán de verlo.'))return;
    try{var g=await api('/api/db/doc?path=acceso/lista'),prev=((g&&g.data&&g.data.avisos)||[]);await saveLista({avisos:prev.filter(function(a){return a.id!==b.dataset.del})});vAvisos()}catch(e){toast('No se pudo borrar.')}}});
}

function u8(b){var p='='.repeat((4-b.length%4)%4),r=atob((b+p).replace(/-/g,'+').replace(/_/g,'/')),o=new Uint8Array(r.length);for(var i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return o}
function pushState(){if(!('Notification' in window)||!('serviceWorker' in navigator)||!('PushManager' in window))return 'no';if(Notification.permission==='denied')return 'denied';return (Notification.permission==='granted'&&localStorage.getItem('eaeAdminPush')==='1')?'on':'off'}
async function pushOn(btn){
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent),inst=window.matchMedia&&matchMedia('(display-mode: standalone)').matches;
  if(pushState()==='no'){toast(ios&&!inst?'Primero instala la página (Ajustes → Instalar) y ábrela desde su ícono.':'Este navegador no permite avisos.');return}
  if(btn)btn.disabled=true;
  try{var perm=await Notification.requestPermission();if(perm!=='granted'){toast('Avisos no permitidos. Puedes activarlos en los ajustes del teléfono.');if(btn)btn.disabled=false;return}
    var reg=await navigator.serviceWorker.register('../sw.js');reg=await navigator.serviceWorker.ready;
    var v=await api('/push/vapid');if(!v.ok)throw new Error(v.error);
    var sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(v.publicKey)});
    var j=await api('/push/sub',{method:'POST',body:{subscription:sub.toJSON(),app:'admin'}});if(!j.ok)throw new Error(j.error);
    localStorage.setItem('eaeAdminPush','1');toast('Avisos activados');try{await api('/push/test',{method:'POST',body:{endpoint:sub.endpoint}})}catch(e){}
  }catch(e){toast('No se pudieron activar los avisos.');}
  if(btn)btn.disabled=false;route();
}
function vAjustes(){
  head('Ajustes','',1);
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent),inst=window.matchMedia&&matchMedia('(display-mode: standalone)').matches;
  $('#main').innerHTML='<h3>Seguridad</h3><div class="card" id="sg"><p class="mut">Revisando…</p></div><h3>Instalar en tu teléfono</h3><div class="card inst">'+(inst?'<p style="margin:0">✅ Ya la tienes instalada.</p>':ios?
    '<p style="margin:0 0 6px"><b>En iPhone (Safari):</b></p><p style="margin:0">1. Toca el botón <b>Compartir</b> (cuadrito con flecha).<br>2. Toca <b>«Agregar a inicio»</b>.<br>3. Toca <b>«Agregar»</b>. Aparece el ícono «EAE Admin».</p>':
    '<p style="margin:0 0 8px">Instálala como una app aparte, con su propio ícono.</p><button class="btn by" id="ins" style="width:100%">'+I('phone')+'Instalar «EAE Admin»</button><p class="mut" style="color:#94a3b8;margin:8px 0 0">Si no aparece el botón: menú ⋮ del navegador → «Instalar app» o «Agregar a la pantalla principal».</p>')+'</div>'+
    '<h3>Avisos en este teléfono</h3><div class="card">'+({on:'<p class="mut" style="margin:0">✅ Activados. Te llega un aviso cuando un alumno se registra o te escribe.</p>',denied:'<p class="mut" style="margin:0">Los avisos están bloqueados. Actívalos en los ajustes del teléfono para esta app.</p>',no:'<p class="mut" style="margin:0">'+(ios&&!inst?'Para recibir avisos en iPhone, primero instala la página (arriba) y ábrela desde su ícono.':'Este navegador no permite avisos.')+'</p>'}[pushState()]||'<p class="mut" style="margin:0 0 8px">Recibe un aviso cuando un alumno se registre o te escriba, aunque no tengas la página abierta.</p><button class="btn by" id="pon" style="width:100%">'+I('bell')+'Activar avisos</button>')+'</div>'+
    (D.mail?'<h3>Correos</h3><div class="card mut">Hoy se han enviado <b>'+D.mail.sent+'</b> de <b>'+D.mail.limit+'</b> correos gratis (códigos de registro y de contraseña).</div>':'')+
    '<h3>Sesión</h3><div class="card"><button class="btn br" id="out" style="width:100%">'+I('out')+'Cerrar sesión en este equipo</button></div>';
  vSeg();
  var b=$('#ins');if(b){if(!window.__bip)b.classList.add('hide');b.onclick=async function(){if(!window.__bip)return;window.__bip.prompt();try{await window.__bip.userChoice}catch(e){}window.__bip=null;vAjustes()}}
  var po=$('#pon');if(po)po.onclick=function(){pushOn(po)};
  $('#out').onclick=function(){if(confirm('¿Cerrar sesión en este equipo?'))logout()};
}
async function vSeg(msg){var el=$('#sg');if(!el)return;var j;try{j=await api('/api/instructor/seguridad')}catch(e){j={}}if(!$('#sg'))return;if(!j.ok){el.innerHTML='<p class="mut">No pude revisar la seguridad ahora.</p>';return}
  function li(ok,t){return '<div class="sgl '+(ok?'si':'no')+'">'+I(ok?'ok':'shield')+'<span>'+t+'</span></div>'}
  el.innerHTML=li(j.fuerte,j.fuerte?'Tienes una contraseña fuerte.':'Todavía usas un <b>PIN corto</b>. Cámbialo por una contraseña fuerte.')+li(j.telegram,j.telegram?'En un equipo nuevo se pide un código que llega a <b>tu Telegram</b>.':'Falta Telegram para pedir código en equipos nuevos.')+
   '<details class="dt"><summary>Cambiar contraseña</summary><label class="lb" for="s1">PIN o contraseña de ahora</label><input class="in" id="s1" type="password" autocomplete="current-password" maxlength="100"><label class="lb" for="s2">Contraseña nueva (10 o más, con letras y números)</label><input class="in" id="s2" type="password" autocomplete="new-password" maxlength="100"><label class="lb" for="s3">Repítela</label><input class="in" id="s3" type="password" autocomplete="new-password" maxlength="100"><button class="btn by w" id="s4">Guardar contraseña</button></details>'+
   '<details class="dt"><summary>Cerrar las demás sesiones</summary><p class="mut">Úsalo si perdiste un teléfono o ves una entrada que no reconoces.</p><label class="lb" for="s5">PIN o contraseña de ahora</label><input class="in" id="s5" type="password" autocomplete="current-password" maxlength="100"><button class="btn br w" id="s6">Cerrar las demás sesiones</button></details>'+
   '<details class="dt"'+((j.log||[]).some(function(x){return /incorrecta/.test(x.que)&&Date.now()-x.t<DAY})?' open':'')+'><summary>¿Quién ha entrado?</summary>'+((j.log||[]).map(function(x){return '<div class="rowi"><span'+(/incorrecta/.test(x.que)?' class="mal"':'')+'>'+esc(x.que)+' · '+esc(x.eq)+(x.lugar?' · '+esc(x.lugar):'')+'</span><b>'+esc(fhour(x.t))+'</b></div>'}).join('')||'<p class="mut">Todavía no hay entradas guardadas.</p>')+'</details><p class="mut" id="s7" aria-live="polite">'+(msg||'')+'</p>';
  async function haz(b,btn){btn.disabled=true;$('#s7').textContent='Guardando…';var k;try{k=await api('/api/instructor/seguridad',{method:'POST',body:b})}catch(e){btn.disabled=false;$('#s7').textContent='No se pudo conectar.';return}
    if(!k.ok){btn.disabled=false;$('#s7').textContent=k.error||'No se pudo.';return}S={token:k.token,at:Date.now()};localStorage.setItem(SK,JSON.stringify(S));if(k.equipo)localStorage.setItem(EQ,JSON.stringify(k.equipo));vSeg('Listo. Las demás sesiones quedaron cerradas.')}
  $('#s4').onclick=function(){var a=$('#s1').value,n=$('#s2').value.trim(),m=$('#s7');if(!a){m.textContent='Escribe tu PIN o contraseña de ahora.';return}if(n.length<10||!/\d/.test(n)||!/[a-z]/i.test(n)){m.textContent='Usa 10 caracteres o más, con letras y números.';return}if(n!==$('#s3').value.trim()){m.textContent='Las dos contraseñas no son iguales.';return}haz({accion:'clave',actual:a,nueva:n},this)};
  $('#s6').onclick=function(){var a=$('#s5').value;if(!a){$('#s7').textContent='Escribe tu PIN o contraseña de ahora.';return}haz({accion:'cerrar',actual:a},this)};
}
/* ===== certificados e insignias: crear, firmar, descargar, enviar, verificar y anular ===== */
var CT={pf:{},man:null,pub:{},prac:{},ex:{},q:'',tab:''},GHV='https://verify.elaprendizelectrico.com/',OBH='https://badges.elaprendizelectrico.com',IV='.png?v=3',CNOM={elec:'Electricidad básica',emt:'Doblado de EMT','':'Curso anterior'},CEN={elec:'Basic Electricity',emt:'EMT Conduit Bending','':'Electrical Helper Fundamentals'},CHR={elec:23,emt:6,'':12},CMIN={elec:24,emt:12},CRUB=['d90','off','box','sad','s4','b2b','kick'],CFM={0:'',1:'Online coursework + in-person mentored practical',2:'Online coursework + live online mentored practical',3:'Online coursework + in-person & live online mentored practical'};
function hashS(t){var h=2166136261;for(var c of t){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function b64u(u){var s='';u.forEach(function(b){s+=String.fromCharCode(b)});return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function hx(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')}
async function dget(p){var j=await api('/api/db/doc?path='+p);if(!j||!j.ok)throw new Error((j&&j.error)||'No se pudo leer.');return j.data}
async function dput(p,d){var j=await api('/api/db/doc?path='+p,{method:'PUT',body:{data:d}});if(!j||!j.ok)throw new Error((j&&j.error)||'No se pudo guardar.')}
/* llave de firma: vive en este equipo, la misma de la Oficina; nunca sale de aqui */
function kio(modo,val){return new Promise(function(ok,no){var r=indexedDB.open('eae-firma',1);r.onupgradeneeded=function(){r.result.createObjectStore('k')};r.onerror=function(){no(r.error)};r.onsuccess=function(){var st=r.result.transaction('k',modo).objectStore('k'),q=val===undefined?st.get('sign'):st.put(val,'sign');q.onsuccess=function(){ok(q.result||null)};q.onerror=function(){no(q.error)}}})}
async function llave(){var k=await kio('readonly');if(!k){var p=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign']),j=await crypto.subtle.exportKey('jwk',p.publicKey),h=new Uint8Array(await crypto.subtle.digest('SHA-256',await crypto.subtle.exportKey('raw',p.publicKey)));k={priv:p.privateKey,x:j.x,y:j.y,kid:hx(h.slice(0,4)),at:Date.now()};await kio('readwrite',k)}
  var d=(await dget('acceso/llaves'))||{},ks=Object.assign({},d.keys||{});if(!ks[k.kid]){ks[k.kid]={x:k.x,y:k.y,at:k.at};await dput('acceso/llaves',{keys:ks,upd:Date.now()})}return k}
async function firma(k,a){var vd=b64u(new TextEncoder().encode(JSON.stringify(a)));return{vd:vd,sig:b64u(new Uint8Array(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},k.priv,new TextEncoder().encode(vd))))}}
async function huella(m){if(!m)return{};var rs=hx(crypto.getRandomValues(new Uint8Array(8)));return{rs:rs,rh:hx(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(m.trim().toLowerCase()+rs)))}}
function ymd(t){var d=new Date(t);return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function fmtN(ss){var m={};(ss||[]).forEach(function(s){m[s.m==='v'?'v':'p']=1});return m.v&&m.p?3:m.v?2:m.p?1:0}
async function cLoad(){var r=await Promise.all([dget('acceso/certs_manuales'),api('/api/db/col?name=certs'),api('/api/db/col?name=practicas'),api('/api/db/col?name=examres'),api('/api/db/col?name=pfoto')]);if(!r[1].ok||!r[2].ok||!r[3].ok||!r[4].ok)throw new Error('No se pudo leer.');CT.man=(r[0]&&Array.isArray(r[0].list))?r[0].list:[];CT.pub=colMap(r[1]);CT.prac=colMap(r[2]);CT.ex=colMap(r[3]);CT.pf=colMap(r[4])}
/* quien ya cumplio todo y solo le falta la firma */
/* como presento el examen: nota, tiempo, intentos y salidas de la pantalla */
function cComo(c){var m=Math.round((+c.seg||0)/60),L=['Nota '+(+c.s)+(c.n?' de '+(+c.n):'')];if(c.seg)L.push(c.seg<90?(+c.seg)+' segundos':m+' minutos');if(c.int)L.push(+c.int===1?'1 intento':(+c.int)+' intentos');if(c.sal)L.push('salió '+(+c.sal)+(+c.sal===1?' vez':' veces'));return L.join(' · ')}
/* practicas con fotos que esperan revision */
function cFotos(){var o=[];D.st.forEach(function(s){['elec','emt'].forEach(function(k){var e=(CT.pf[s.uid]||{})[k];if(e&&e.st==='env')o.push({s:s,k:k,at:+e.at||0})})});return o.sort(function(a,b){return a.at-b.at})}
function cPend(){var o=[];D.st.forEach(function(s){var p=prog(s),pr=CT.prac[s.uid]||{},X=CT.ex[s.uid]||{};/* nota y codigo del servidor, no del telefono */if(!s.active||!(p.cnOk||pr.name))return;['elec','emt'].forEach(function(k){var v=X[k],c=v&&{code:v.code,date:v.date,s:v.s,n:v.n,int:v.int,seg:v.seg,sal:v.sal,rev:v.rev};if(!c||!/^EAE-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c.code||'')||!(+c.s>=CMIN[k]))return;
  var d=CT.pub[c.code];if(d&&(d.revoked||d.sig||(d.uid&&d.uid!==s.uid)))return;o.push({s:s,k:k,c:c,pr:pr,ok:((CT.pf[s.uid]||{})[k]||{}).st==='ok'||k==='emt'&&CRUB.every(function(q){return (pr.rubric||{})[q]==='ok'}),st:((CT.pf[s.uid]||{})[k]||{}).st||'',n:String(pr.name||p.alias||s.name).slice(0,60)})})});return o}
function cTodos(){var o=[],ya={};(CT.man||[]).forEach(function(m){ya[m.code]=1;o.push({code:m.code,name:m.name,date:m.date,cu:m.cu||'',ph:+m.hours||0,fmt:CFM[+m.fmt||0]||'',vu:m.vd&&m.sig?GHV+'#'+m.vd+'.'+m.sig:'',man:m.id,mail:(String(m.note||'').match(/[^\s,;<>]+@[^\s,;<>]+\.[a-z]{2,}/i)||[])[0]||''})});
  Object.keys(CT.pub).forEach(function(k){var d=CT.pub[k];if(ya[k]||!d||!d.sig||d.revoked)return;var s=stu(d.uid);ya[k]=1;o.push({code:k,name:d.name||'',date:d.issued,cu:d.cu==='elec'||d.cu==='emt'?d.cu:'',ph:+d.ph||0,fmt:d.format||'',vu:GHV+'#'+d.vd+'.'+d.sig,tel:s&&s.phone,mail:s&&s.email,uid:d.uid})});
  D.st.forEach(function(s){var p=prog(s),pr=CT.prac[s.uid]||{};if(!p.cert||ya[p.cert]||!pr.ok||(CT.pub[p.cert]||{}).revoked)return;o.push({code:p.cert,name:pr.name||p.alias||s.name,date:pr.at,cu:'',ph:+pr.hours||0,fmt:CFM[fmtN(pr.sessions)],vu:pr.vd&&pr.sig?GHV+'#'+pr.vd+'.'+pr.sig:'',tel:s.phone,mail:s.email,uid:s.uid})});
  return o.sort(function(a,b){return (b.date||0)-(a.date||0)})}
var CFUE=null;function cFuentes(){if(!CFUE)CFUE=Promise.all([['CertCinzel','cinzel400',400,'normal'],['CertCinzel','cinzel600',600,'normal'],['CertSerif','cormorant500',500,'normal'],['CertSerif','cormorant700',700,'normal'],['CertSerif','cormorant500i',500,'italic'],['CertScript','greatvibes',400,'normal']].map(async function(f){var r=await fetch('../fuentes/'+f[1]+'.woff');if(!r.ok)throw 0;var u=new Uint8Array(await r.arrayBuffer()),s='';for(var i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return '@font-face{font-family:'+f[0]+';src:url(data:font/woff;base64,'+btoa(s)+") format('woff');font-weight:"+f[2]+';font-style:'+f[3]+'}'})).then(function(a){return a.join('')}).catch(function(e){CFUE=null;throw e});return CFUE}
async function cImg(c,w,tipo){var j=await api('/api/instructor/certsvg',{method:'POST',body:{name:c.name,info:{code:c.code,date:c.date,cu:c.cu||undefined,fmt:c.fmt,vu:c.vu,ph:c.ph}}});if(!j.ok)throw new Error(j.error||'x');var h=Math.round(w*850/1100),f=await cFuentes(),u=URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 850" width="'+w+'" height="'+h+'"><style>'+f+'</style>'+j.svg+'</svg>'],{type:'image/svg+xml'}));
  try{var im=new Image();await new Promise(function(ok,no){im.onload=ok;im.onerror=no;im.src=u});try{await im.decode()}catch(e){}var cv=document.createElement('canvas');cv.width=w;cv.height=h;var g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(im,0,0,w,h);await new Promise(function(r){setTimeout(r,150)});g.drawImage(im,0,0,w,h);return await new Promise(function(r){cv.toBlob(r,tipo||'image/png',.92)})}finally{URL.revokeObjectURL(u)}}
async function cPdf(c){var W=3300,H=2550,J=new Uint8Array(await (await cImg(c,W,'image/jpeg')).arrayBuffer()),enc=new TextEncoder(),P=[],O=[],n=0;function add(x){var b=typeof x==='string'?enc.encode(x):x;P.push(b);n+=b.length}function ob(i,f){O[i]=n;add(i+' 0 obj\n');f();add('\nendobj\n')}var cs='q 792 0 0 612 0 0 cm /Im0 Do Q';add('%PDF-1.4\n');
  ob(1,function(){add('<< /Type /Catalog /Pages 2 0 R >>')});ob(2,function(){add('<< /Type /Pages /Kids [3 0 R] /Count 1 >>')});ob(3,function(){add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>')});
  ob(4,function(){add('<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+J.length+' >>\nstream\n');add(J);add('\nendstream')});ob(5,function(){add('<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream')});ob(6,function(){add('<< /Title (Certificate of Completion) /Author (El Aprendiz Electrico Academy) >>')});
  var x=n;add('xref\n0 7\n0000000000 65535 f \n');for(var i=1;i<=6;i++)add(String(O[i]).padStart(10,'0')+' 00000 n \n');add('trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n'+x+'\n%%EOF');return new Blob(P,{type:'application/pdf'})}
/* en el telefono abre Compartir / Guardar; en la computadora descarga */
async function baja(b,nom){var f=new File([b],nom,{type:b.type});if(/iphone|ipad|ipod|android/i.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e&&e.name==='AbortError')return}}var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nom;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},30000)}
function cArch(n){return 'Certificate_'+String(n||'').normalize('NFD').replace(/[^\w ]/g,'').trim().replace(/\s+/g,'_')}
function cLi(c){var d=new Date(c.date||Date.now());return 'https://www.linkedin.com/profile/add?'+new URLSearchParams({startTask:'CERTIFICATION_NAME',name:CEN[c.cu||''],organizationName:'El Aprendiz Eléctrico Academy',issueYear:String(d.getFullYear()),issueMonth:String(d.getMonth()+1),certId:c.code,certUrl:c.vu||GHV})}
function cFecha(t){return t?new Date(+t).toLocaleDateString('es-US',{day:'numeric',month:'short',year:'numeric'}):'—'}
function cFila(c){return '<button type="button" class="st cfi" data-cc="'+esc(c.code)+'">'+(c.cu?'<img src="insignia-'+c.cu+'.webp" alt="" width="46" height="46">':'<span class="av" style="background:#0f172a">'+I('cap')+'</span>')+'<span class="n"><b>'+esc(c.name)+'</b><small>'+esc(CNOM[c.cu||''])+' · '+esc(cFecha(c.date))+'<br><span class="cod">'+esc(c.code)+'</span></small></span><span class="tag '+(c.vu?'tg':'ta')+'">'+(c.vu?'Firmado':'Sin firma')+'</span></button>'}
async function vCert(){head('Certificados','');if(!CT.man||!$('#ctb'))$('#main').innerHTML='<p class="empty">Cargando…</p>';
  try{await cLoad()}catch(e){if(e.message!=='auth'&&location.hash==='#certificados')$('#main').innerHTML='<p class="empty">No pudimos cargar los certificados. Toca actualizar para intentar otra vez.</p>';return}if(location.hash!=='#certificados')return;
  badge();var P1=cPend(),P0=P1.filter(function(x){return x.ok}),FP=P1.filter(function(x){return !x.ok&&x.st!=='env'}),FO=cFotos(),P=P0.filter(function(x){return !x.c.rev}),V=P0.filter(function(x){return x.c.rev}),h=new Date(),hoy=h.getFullYear()+'-'+String(h.getMonth()+1).padStart(2,'0')+'-'+String(h.getDate()).padStart(2,'0');
  var nf=FO.length+P.length+V.length;if(!CT.tab)CT.tab=nf?'firmar':'emitidos';
  var TB={firmar:function(){return ((FO.length?'<h3>Prácticas por revisar</h3><div class="card">'+FO.map(function(x){return '<div class="rowi"><span>'+esc(x.s.name)+'<br><small>'+CNOM[x.k]+' · '+esc(ago(x.at))+'</small></span><button type="button" class="btn by" data-pfo="'+esc(x.s.uid)+'/'+x.k+'">Ver fotos</button></div>'}).join('')+'</div>':'')+(P.length?'<h3>Listos para firmar</h3><div class="card">'+P.map(function(x){return '<div class="rowi"><span>'+esc(x.n)+'<br><small>'+CNOM[x.k]+'<br>'+esc(cComo(x.c))+'</small></span><b>'+esc(x.c.code)+'</b></div>'}).join('')+'<p class="mut">Ya aprobaron todo. Al firmar, su certificado y su insignia aparecen en su cuenta.</p><button type="button" class="btn by w" id="cfirm">'+I('ok')+'Firmar '+(P.length===1?'el certificado':'los '+P.length+' certificados')+'</button></div>':'')+
   (V.length?'<h3>Revisa antes de firmar</h3><div class="card">'+V.map(function(x,i){return '<div class="rowi"><span>'+esc(x.n)+'<br><small>'+CNOM[x.k]+'<br>'+esc(cComo(x.c))+'</small></span><button type="button" class="btn bl" data-rev="'+i+'">Firmar</button></div>'}).join('')+'<p class="mut">Contestó muy rápido o salió muchas veces de la pantalla. Eso no prueba nada: hazle dos o tres preguntas y decide tú.</p></div>':'')+
   (FP.length?'<h3>Aprobó el examen, falta la práctica</h3><div class="card">'+FP.map(function(x){return '<div class="rowi"><span>'+esc(x.n)+'<br><small>'+CNOM[x.k]+(x.st==='rep'?' · le pediste repetir':' · no ha enviado fotos')+'</small></span><button type="button" class="btn bl" data-pfc="'+esc(x.s.uid)+'/'+x.k+'">La hizo conmigo</button></div>'}).join('')+'</div>':''))||'<div class="list"><div class="li ok1"><span class="ic g">'+I('ok')+'</span><span class="n"><b>Todo al día</b><small>Aquí llegan las prácticas y los certificados por firmar</small></span></div></div>'},
   emitidos:function(){return '<input class="srch" id="cq" type="search" placeholder="Nombre o código para verificar" value="'+esc(CT.q)+'" aria-label="Buscar o verificar un certificado"><p class="mut" id="cnn" style="margin:10px 4px"></p><div id="cl"></div>'},
   crear:function(){return '<div class="card"><div class="cusel" role="radiogroup" aria-label="Curso">'+['elec','emt'].map(function(k,i){return '<label><input type="radio" name="ccu" value="'+k+'"'+(i?'':' checked')+'><span><img src="insignia-'+k+'.webp" alt="" width="96" height="96"><b>'+CNOM[k]+'</b></span></label>'}).join('')+'</div>'+
   '<label class="lb" for="cn">Nombre completo</label><input class="in" id="cn" maxlength="60" autocomplete="off" placeholder="Como debe salir en el certificado"><label class="lb" for="cm">Correo de la persona (para su insignia)</label><input class="in" id="cm" type="email" maxlength="100" autocapitalize="off" autocomplete="off" placeholder="nombre@correo.com"><div><label class="lb" for="cd">Fecha</label><input class="in" id="cd" type="date" value="'+hoy+'"></div><div><label class="lb" for="ch">Horas prácticas</label><input class="in" id="ch" type="number" min="0" max="200" step="0.5" value="0" inputmode="decimal"></div><label class="lb" for="cf">Cómo fue la práctica</label><select class="in" id="cf"><option value="0">Sin especificar</option><option value="1">Presencial</option><option value="2">En línea, en vivo</option><option value="3">Presencial y en línea</option></select><button type="button" class="btn by w" id="cgo">'+I('cap')+'Crear y firmar</button><p class="mut" id="cst" aria-live="polite"></p></div>'}};
  $('#main').innerHTML='<div class="seg" role="tablist">'+[['firmar','Por firmar'],['emitidos','Emitidos'],['crear','Crear']].map(function(t){return '<button type="button" role="tab" aria-selected="'+(CT.tab===t[0])+'" data-t="'+t[0]+'">'+t[1]+(t[0]==='firmar'&&nf?'<i>'+nf+'</i>':'')+'</button>'}).join('')+'</div><div id="ctb">'+TB[CT.tab]()+'</div>';
  document.querySelectorAll('.seg button').forEach(function(b){b.onclick=function(){CT.tab=b.dataset.t;vCert()}});
  function lista(){var T=cTodos(),q=CT.q.toLowerCase().trim(),L=T.filter(function(c){return !q||c.name.toLowerCase().indexOf(q)>=0||c.code.toLowerCase().indexOf(q)>=0});var kk=q.toUpperCase().replace(/\s/g,''),cod=/^EAE-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(kk),an=cod&&(CT.pub[kk]||{}).revoked;$('#cnn').textContent=q?(L.length===1?'1 resultado':L.length+' resultados'):(T.length===1?'1 certificado':T.length+' certificados');$('#cl').innerHTML=an?'<div class="card sgl no">'+I('ban')+'<span><b>Anulado.</b> Este certificado ya no es válido.</span></div>':L.length?'<div class="list">'+L.map(cFila).join('')+'</div>':cod?'<div class="card sgl no">'+I('ban')+'<span><b>No existe.</b> La academia no ha emitido ese código.</span></div>':'<div class="card mut">'+(q?'No encontré ninguno con eso.':'Todavía no has emitido certificados.')+'</div>';document.querySelectorAll('.cfi').forEach(function(b){b.onclick=function(){go('certificados',b.dataset.cc)}})}
  if($('#cq')){lista();$('#cq').oninput=function(){CT.q=this.value;lista()}}if($('#cgo'))$('#cgo').onclick=cCrea;if($('#cfirm'))$('#cfirm').onclick=function(){cFirma(P,this)};document.querySelectorAll('[data-pfo]').forEach(function(b){b.onclick=function(){go('certificados','foto-'+b.dataset.pfo.replace('/','-k-'))}});document.querySelectorAll('[data-pfc]').forEach(function(b){b.onclick=async function(){var q=b.dataset.pfc.split('/'),s=stu(q[0]);if(!confirm('¿Confirmas que '+(s?s.name:'este alumno')+' hizo la práctica de '+CNOM[q[1]]+' contigo y la aprobó?'))return;b.disabled=true;try{var j=await api('/api/practica',{method:'POST',body:{a:'conmigo',uid:q[0],k:q[1]}});if(!j.ok)throw new Error(j.error);toast('Práctica aprobada')}catch(e){toast(e.message||'No se pudo guardar.')}vCert()}});document.querySelectorAll('[data-rev]').forEach(function(b){b.onclick=function(){var x=V[+b.dataset.rev];if(confirm('¿Ya hablaste con '+x.n+' y confirmas que hizo su propio examen?'))cFirma([x],b)}});
}
/* que debe verse en cada foto (el mismo texto que lee el alumno) */
var PFQ={elec:[['Mide con la cinta','La medida se lee bien y coincide con lo que escribió.','¿Cuánto midió?'],['Receptacle en la mesa','Black al bronce, white al plateado, ground al verde. Ganchos hacia la derecha. Sin corriente.','¿A qué tornillo va el hot? (bronce)'],['Voltaje de una batería AA','Multímetro en DC, puntas en la batería, cerca de 1.5 V.','¿Cuántos voltios marcó?'],['Outlet tester','Enchufado, con la tapa puesta y las luces visibles.','¿Qué dice la tabla?']],emt:[['Doblez de 90°','La cinta parada al lado y el tubo a escuadra.','Altura que quería y la que le dio'],['Offset','Los dos lados planos y la cinta midiendo el offset.','Ángulo y medida'],['Dobladora en posición','Flecha en la marca y pie en el pedal.','Tamaño del tubo']]};
async function pfAviso(s,t){try{var path=encodeURIComponent('msjin/'+s.uid),g=await api('/api/db/doc?path='+path),cur=(g&&g.data&&g.data.m)||[],m={t:Date.now(),x:t.slice(0,1000)},d={m:cur.concat([m]).slice(-100),at:m.t},j=await api('/api/db/doc?path='+path,{method:'PUT',body:{data:d}});if(j.ok)D.msjin[s.uid]=d}catch(e){}}
async function vFoto(q){var c=q.lastIndexOf('-k-'),uid=q.slice(0,c),k=q.slice(c+3),s=stu(uid);head('Revisar práctica',CNOM[k]||'',1);if(!s||!PFQ[k]){$('#main').innerHTML='<p class="empty">No encontré esa práctica.</p>';return}$('#main').innerHTML='<p class="empty">Cargando fotos…</p>';
  var j;try{j=await api('/api/practica?uid='+encodeURIComponent(uid)+'&k='+k)}catch(e){if(e.message==='auth')return}if(!j||!j.ok){$('#main').innerHTML='<p class="empty">No pudimos cargar las fotos. Toca actualizar.</p>';return}
  var e=(j.p||{})[k]||{},F={},nom=esc(s.name);(j.fotos||[]).forEach(function(f){if(/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(f.data))F[f.n]=f.data});
  if(e.st!=='env'){$('#main').innerHTML='<div class="card"><b>'+nom+'</b><p class="mut">'+(e.st==='ok'?'Esta práctica ya está aprobada.':'No hay fotos por revisar. El alumno todavía las está preparando.')+'</p></div>';return}
  $('#main').innerHTML='<div class="card"><b>'+nom+'</b><p style="margin:6px 0 0">En cada foto debe salir un papel con su nombre y el código <b class="cod" style="font-size:18px">'+esc((j.p||{}).cod||'')+'</b></p></div><div class="pfg">'+PFQ[k].map(function(t,i){return '<div class="card"><b>'+(i+1)+'. '+t[0]+'</b><p class="mut" style="margin:4px 0 8px">'+t[1]+'</p>'+(F[i]?'<img src="'+F[i]+'" alt="Foto '+(i+1)+' de '+nom+'" style="width:100%;border-radius:12px;display:block">':'<p class="mut">No se pudo mostrar esta foto.</p>')+'<p style="margin:10px 0 0"><small class="mut">'+t[2]+'</small><br><b>'+esc((e.txt||[])[i]||'—')+'</b></p><label class="pfm"><input type="checkbox" value="'+i+'"> Debe repetir esta foto</label></div>'}).join('')+'</div><div class="card"><label class="lb" for="pfn">Qué debe corregir (solo si le pides repetir)</label><textarea class="in" style="width:100%;min-height:84px;resize:vertical" id="pfn" maxlength="300" rows="3" placeholder="Ej.: No se ve el código en el papel."></textarea><button type="button" class="btn by w" id="pfok">'+I('ok')+'Aprobar la práctica</button><button type="button" class="btn bl w" id="pfre" style="margin-top:10px">Pedir que repita</button><p class="mut" id="pfst" aria-live="polite"></p></div>';
  var manda=async function(b,msg){var B=[$('#pfok'),$('#pfre')];B.forEach(function(x){x.disabled=true});try{var r=await api('/api/practica',{method:'POST',body:Object.assign({uid:uid,k:k},b)});if(!r.ok)throw new Error(r.error);pfAviso(s,msg);toast(b.a==='aprueba'?'Práctica aprobada':'Le avisamos al alumno');go('certificados')}catch(x){B.forEach(function(y){y.disabled=false});$('#pfst').textContent=x.message==='auth'?'':x.message||'No se pudo guardar. Intenta otra vez.'}};
  $('#pfok').onclick=function(){if(document.querySelector('.pfm input:checked')){$('#pfst').textContent='Marcaste una foto para repetir. Quita la marca o toca "Pedir que repita".';return}if(confirm('¿Aprobar la práctica de '+s.name+'?\n\nSus fotos se borran.'))manda({a:'aprueba'},'✅ ¡Aprobé tu práctica de '+CNOM[k]+'! Con el examen aprobado, tu certificado aparece en la app cuando lo firme.')};
  $('#pfre').onclick=function(){var n=$('#pfn').value.trim(),m=[].map.call(document.querySelectorAll('.pfm input:checked'),function(x){return +x.value});if(n.length<3){$('#pfst').textContent='Escríbele qué debe corregir.';$('#pfn').focus();return}manda({a:'repite',nota:n,mal:m},'📷 Revisé tu práctica de '+CNOM[k]+'. Hay algo que corregir: '+n+'\n\nSube la foto otra vez en la página del examen.')}}
async function cCrea(){var b=$('#cgo'),st=$('#cst'),n=$('#cn').value.replace(/\s+/g,' ').trim(),m=$('#cm').value.trim().toLowerCase(),cu=(document.querySelector('input[name=ccu]:checked')||{}).value||'',hp=Math.max(0,Math.min(200,+$('#ch').value||0)),f=+$('#cf').value||0,d=($('#cd').value||'').split('-').map(Number),t=d[0]?new Date(d[0],d[1]-1,d[2],12).getTime():Date.now();
  if(n.length<3){st.textContent='Escribe el nombre completo.';$('#cn').focus();return}if(m&&!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(m)){st.textContent='Revisa el correo.';$('#cm').focus();return}
  if(!confirm('¿Crear el certificado de '+CNOM[cu]+' para '+n+'?'+(m?'':'\n\nSin correo no llevará insignia digital.')))return;b.disabled=true;st.textContent='Firmando…';
  try{await cLoad();var ya={},code,i=0;cTodos().forEach(function(c){ya[c.code]=1});do{var h=hashS('manual|'+n+'|'+t+'|'+Date.now()+'|'+(i++)+'|'+Math.random()).toString(36).toUpperCase().padStart(7,'0');code='EAE-'+h.slice(0,4)+'-'+h.slice(4,8).padEnd(4,'7')}while((ya[code]||CT.pub[code])&&i<50);
   var k=await llave(),a=[1,k.kid,code,n,CHR[cu]+hp,hp,ymd(t),f].concat(cu?[cu]:[]),s=await firma(k,a),r={id:'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:n,code:code,date:t,hours:hp,fmt:f,note:m,vd:s.vd,sig:s.sig,kid:k.kid,createdAt:Date.now()};if(cu)r.cu=cu;
   await dput('certs/'+code,Object.assign({name:n,course:CEN[cu],hours:CHR[cu]+hp,ph:hp,issued:t,folio:String(hashS(code)%900000+100000),format:CFM[f],man:1,vd:s.vd,sig:s.sig},cu?{cu:cu}:{},await huella(m)));await dput('acceso/certs_manuales',{list:CT.man.concat([r]),upd:Date.now()});toast('Certificado creado');go('certificados',code)
  }catch(e){if(e.message!=='auth'){b.disabled=false;st.textContent='No se pudo crear. Revisa tu internet y que este navegador deje guardar datos.'}}}
async function cFirma(P,b){b.disabled=true;var n=0;try{var k=await llave();for(var x of P){var ph=x.k==='emt'?(+x.pr.hours||(x.pr.sessions||[]).reduce(function(a,s){return a+(+s.h||0)},0)):0,f=x.k==='emt'?fmtN(x.pr.sessions):0,t=+new Date((x.k==='emt'&&x.pr.at)||x.c.date),s=await firma(k,[1,k.kid,x.c.code,x.n,CHR[x.k]+ph,ph,ymd(t),f,x.k,prog(x.s).np&&x.c.n?x.c.s+'/'+x.c.n:0,((CT.pf[x.s.uid]||{})[x.k]||{}).via==='fotos'?1:2]);await dput('certs/'+x.c.code,Object.assign({name:x.n,course:CEN[x.k],cu:x.k,hours:CHR[x.k]+ph,ph:ph,issued:t,folio:String(hashS(x.c.code)%900000+100000),format:CFM[f],uid:x.s.uid,vd:s.vd,sig:s.sig},await huella(x.s.email)));n++}toast(n===1?'Certificado firmado':n+' certificados firmados')}catch(e){toast('No se pudo firmar todo. Intenta otra vez.')}vCert()}
async function vCertUno(code){head('Certificado',code,1);$('#main').innerHTML='<p class="empty">Cargando…</p>';try{await cLoad()}catch(e){if(e.message!=='auth')$('#main').innerHTML='<p class="empty">No pudimos cargar. Toca actualizar.</p>';return}var c=cTodos().find(function(x){return x.code===code});if(!c){$('#main').innerHTML='<p class="empty">No encontré ese certificado. Puede que falte aprobar su práctica o que esté anulado.</p>';return}
  var ins=(CT.pub[code]||{}).rh,wa=waNum(c.tel),tx='Hola '+c.name+', aquí está tu certificado de El Aprendiz Eléctrico Academy.\nCurso: '+CNOM[c.cu||'']+'\nCódigo: '+c.code+'\nVerifícalo aquí: '+(c.vu||GHV)+(ins?'\nTu insignia: '+OBH+'/a/'+code+'.png':'');
  $('#main').innerHTML='<div class="cols"><section><div class="card cprev" id="cpv"><p class="empty">Dibujando el certificado…</p></div></section><section><div class="card"><div class="rowi"><span>Nombre</span><b>'+esc(c.name)+'</b></div><div class="rowi"><span>Curso</span><b>'+esc(CNOM[c.cu||''])+'</b></div><div class="rowi"><span>Fecha</span><b>'+esc(cFecha(c.date))+'</b></div><div class="rowi"><span>Horas</span><b>'+(CHR[c.cu||'']+c.ph)+(c.ph?' ('+c.ph+' prácticas)':'')+'</b></div>'+(c.mail?'<div class="rowi"><span>Correo</span><b>'+esc(c.mail)+'</b></div>':'')+'<div class="rowi"><span>Estado</span><b>'+(c.vu?'<span class="tag tg">Firmado y válido</span>':'<span class="tag ta">Sin firma</span>')+'</b></div></div>'+
   (ins?'<div class="card cinsg"><img src="'+OBH+'/'+(c.cu||'fund')+IV+'" alt="" width="96" height="96"><div><b>Su insignia digital</b><p class="mut">La imagen lleva adentro el enlace que comprueba que es suya.</p><a class="btn bl" target="_blank" rel="noopener" href="'+OBH+'/a/'+esc(code)+'.png">'+I('down')+'Descargar insignia</a></div></div>':'<div class="card mut">Sin insignia digital: se creó sin correo.</div>')+
   '<div class="btns"><button type="button" class="btn by" id="cb1">'+I('down')+'PDF para imprimir</button><button type="button" class="btn by" id="cb2">'+I('down')+'Imagen</button><a class="btn bg" target="_blank" rel="noopener" href="https://wa.me/'+(wa||'')+'?text='+encodeURIComponent(tx)+'">'+I('chat')+'WhatsApp</a><button type="button" class="btn bl" id="cb3">'+I('link')+'Copiar enlace</button>'+(c.vu?'<a class="btn bl" target="_blank" rel="noopener" href="'+esc(c.vu)+'">'+I('shield')+'Ver verificación</a>':'')+'<a class="btn bl" target="_blank" rel="noopener" href="'+esc(cLi(c))+'">'+I('link')+'LinkedIn</a>'+(c.uid?'<button type="button" class="btn bl" id="cb5" style="grid-column:1/-1">'+I('users')+'Ver ficha del alumno</button>':'')+(c.man?'<button type="button" class="btn br" id="cb4" style="grid-column:1/-1">'+I('ban')+'Anular certificado</button>':'')+'</div></section></div>';
  cImg(c,1400).then(function(b){var e=$('#cpv');if(!e)return;var im=new Image();im.alt='Certificado de '+c.name;im.src=URL.createObjectURL(b);e.replaceChildren(im)}).catch(function(){var e=$('#cpv');if(e)e.innerHTML='<p class="empty">No se pudo dibujar la vista previa.</p>'});
  async function haz(b,f){var h=b.innerHTML;b.disabled=true;b.textContent='Preparando…';try{await f()}catch(e){toast('No se pudo. Intenta otra vez.')}b.disabled=false;b.innerHTML=h}
  $('#cb1').onclick=function(){haz(this,async function(){await baja(await cPdf(c),cArch(c.name)+'.pdf')})};$('#cb2').onclick=function(){haz(this,async function(){await baja(await cImg(c,2200),cArch(c.name)+'.png')})};
  $('#cb3').onclick=async function(){try{await navigator.clipboard.writeText(c.vu||GHV);toast('Enlace copiado')}catch(e){prompt('Copia este enlace:',c.vu||GHV)}};var u=$('#cb5');if(u)u.onclick=function(){go('ficha',encodeURIComponent(c.uid))};
  var x=$('#cb4');if(x)x.onclick=async function(){if(!confirm('¿Anular el certificado de '+c.name+'?\n\nAl verificarlo saldrá como anulado. No se puede deshacer.'))return;x.disabled=true;try{await cLoad();await dput('certs/'+code,{revoked:true,at:Date.now()});await dput('acceso/certs_manuales',{list:CT.man.filter(function(m){return m.id!==c.man}),upd:Date.now()});toast('Certificado anulado');go('certificados')}catch(e){x.disabled=false;toast('No se pudo anular. Intenta otra vez.')}}}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__bip=e;if(V==='ajustes'||location.hash==='#ajustes')vAjustes()});
if('serviceWorker' in navigator)navigator.serviceWorker.register('../sw.js').catch(function(){});
/* se actualiza sola: al volver a la app o tocar actualizar mira si hay version nueva. No recarga si estas escribiendo algo */
var VE=(function(){var s=document.querySelector('script[src*="app.js?v="]'),m=s&&/v=(\d+)/.exec(s.src);return m?+m[1]:0})(),VT=0;
function nueva(){if(!VE||Date.now()-VT<20000)return;VT=Date.now();fetch(location.pathname,{cache:'no-store'}).then(function(r){return r.ok?r.text():''}).then(function(t){var m=/app\.js\?v=(\d+)/.exec(t);if(!m||+m[1]<=VE||sessionStorage.getItem('eaeV')===m[1])return;var esc1=[].some.call(document.querySelectorAll('#cn,#cm,#cx,#bx,#avt,#avm,#pfn,#pin,textarea.ta:not(.hide)'),function(e){return e.offsetParent&&e.value.trim()&&e.value!==e.defaultValue});if(esc1)return;sessionStorage.setItem('eaeV',m[1]);location.reload()}).catch(function(){})}
document.addEventListener('visibilitychange',function(){if(!document.hidden)nueva()});window.addEventListener('pageshow',nueva);setInterval(nueva,6e5);
setInterval(function(){if(S&&document.visibilityState==='visible'&&!/^#(chat|ficha|certificados)/.test(location.hash)&&!document.activeElement.matches('input,textarea'))load(true)},60000);
show();
})();
