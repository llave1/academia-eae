/* nadie puede abrir esta pagina dentro de otra */
if(self!==top){document.documentElement.style.display='none';try{top.location=location.href}catch(e){}}
(function(){
'use strict';
var API='https://academia-eae-api.eae-aprendiz.workers.dev', SK='eaeAdmin1';
var MODS=[['centros','Electricidad básica'],['seguridad','Seguridad y OSHA'],['cinta','Cinta métrica'],['herramientas','Herramientas'],['materiales','Materiales'],['videos','Videoteca'],['doblado','Simulador de doblado'],['examen','Examen final'],['certificado','Certificado']];
var CUR=[['Electricidad (8 módulos)',['queselec','seguridad','herramientas','cinta','cables','aparatos','bajov','fallas']],['Doblado de EMT',['materiales','videos','doblado','emtmas','emtex']]];
var COL=['#2563eb','#db2777','#16a34a','#ea580c','#7c3aed','#0891b2','#ca8a04','#dc2626','#4f46e5'];
var DAY=864e5, S=null, D={st:[],prog:{},msjal:{},msjin:{},lista:{},mail:null}, V='inicio', FIL='todos', Q='';
var IC={"home": "M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10M10 19.5v-5h4v5", "users": "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.4-3.6 3-5.5 6.5-5.5s6.100 1.900 6.500 5.500M16 4.300a3.500 3.500 0 0 1 0 6.500M18 14.800c2 .7 3.200 2.400 3.500 5.200", "chat": "M4 5h16v11H9l-5 4V5Z", "brain": "M12 3v18M12 6C10 3 6 4 6 7.500 3.500 8.500 3 12 5 13.500 4 17 7 20 12 18.500M12 6c2-3 6-2 6 1.500 2.500 1 3 4.500 1 6 1 3.500-2 6.500-7 5", "bell": "M6 16V11a6 6 0 1 1 12 0v5l1.500 2h-15L6 16ZM10 20.500h4", "mega": "M4 10v4h3l9 4.500v-13L7 10H4ZM19 9.500c1 1.500 1 3.500 0 5M8 14.500V19h2.500", "gear": "M12 15.200a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400ZM12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M18.400 5.600l-1.800 1.800M7.400 16.600l-1.800 1.800", "key": "M8.500 15.500a4 4 0 1 1 3.400-6L20 9.500v3h-2v2.500h-3v-2.500h-3.100a4 4 0 0 1-3.400 3ZM8 11.500h.01", "sleep": "M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500Z", "plus": "M12 5v14M5 12h14", "clock": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.500V12l3 2", "cap": "M2.500 9.500 12 5l9.500 4.500L12 14 2.500 9.500ZM6.500 11.500V16c3 2.300 8 2.300 11 0v-4.500M21.500 9.500V15", "shield": "M12 3 4.500 6v5.500c0 4.500 3 8 7.500 9.500 4.500-1.500 7.500-5 7.500-9.500V6L12 3ZM8.800 12l2.200 2.200 4.300-4.400", "mail": "M3.500 6h17v12h-17V6ZM4 6.500l8 6.500 8-6.500", "edit": "M4 20h4L19.500 8.500l-4-4L4 16v4ZM13.500 6.500l4 4", "trash": "M5 7h14M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13M10.500 10.500v6M13.500 10.500v6", "ban": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM5.700 5.700l12.600 12.600", "ok": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 12.200l2.800 2.800L16 9.500", "phone": "M7 3.500h10v17H7v-17ZM11 17.500h2", "copy": "M8.500 8.500h11v11h-11v-11ZM15.500 8.500v-4h-11v11h4", "user": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.500 20.500c.6-4 3.500-6 7.500-6s6.900 2 7.500 6", "out": "M10 4.500H5v15h5M14 8l4 4-4 4M18 12H9.500", "link": "M10 14 20 4M14 4h6v6M18 14v6H4V6h6", "refresh": "M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4.500V9h4.500M4 13a8 8 0 0 0 14.500 3.500L20 15M20 19.500V15h-4.500"};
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
    var r=await Promise.all([api('/api/instructor/students'),api('/api/db/col?name=progress'),api('/api/db/col?name=msjal'),api('/api/db/col?name=msjin'),api('/api/db/doc?path=acceso/lista'),api('/api/instructor/mailcount')]);
    D.st=(r[0].students||[]);D.prog=colMap(r[1]);D.msjal=colMap(r[2]);D.msjin=colMap(r[3]);D.lista=(r[4]&&r[4].data)||{};D.mail=r[5]&&r[5].ok?r[5]:null;
  }catch(e){if(e.message!=='auth')$('#main').innerHTML='<p class="empty">No pudimos conectar. Toca ⟳ para intentar otra vez.</p>';return}
  badge();route();linaLoad().then(function(){if((location.hash||'').indexOf('#lina')===0)vLina();else if(V==='inicio'&&!location.hash.replace('#inicio',''))route()}).catch(function(){});
}
function stu(uid){return D.st.find(function(s){return s.uid===uid})}
function prog(s){return D.prog[s.uid]||{}}
function lastSeen(s){var p=prog(s);return Math.max(+p.lastSeen||0,+s.last_login||0,+p.updatedAt||0)}
function doneN(s){var d=prog(s).done||{};return MODS.filter(function(m){return d[m[0]]}).length}
function curMod(s){var d=prog(s).done||{};for(var i=0;i<MODS.length;i++)if(!d[MODS[i][0]])return i;return MODS.length}
function ini(n){return String(n||'?').trim().split(/\s+/).slice(0,2).map(function(w){return w[0]}).join('').toUpperCase()}
function col(s){var h=0,t=s.email||'';for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return COL[Math.abs(h)%COL.length]}
function ago(t){if(!t)return 'nunca';var d=Date.now()-t;if(d<36e5)return 'hace '+Math.max(1,Math.round(d/6e4))+' min';if(d<DAY)return 'hace '+Math.round(d/36e5)+' h';var n=Math.floor(d/DAY);return n===1?'ayer':'hace '+n+' días'}
function fdate(t){if(!t)return '—';var d=new Date(+t);return d.toLocaleDateString('es-US',{day:'2-digit',month:'2-digit',year:'numeric'})}
function fhour(t){return new Date(+t).toLocaleString('es-US',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}
function lastOf(doc){var m=doc&&doc.m;return m&&m.length?m[m.length-1]:null}
function unread(uid){var a=lastOf(D.msjal[uid]),b=lastOf(D.msjin[uid]);return !!a&&(!b||(+a.t>+b.t))}
function unreadN(){return Object.keys(D.msjal).filter(unread).length}
function badge(){var n=unreadN(),b=$('#nbm');b.textContent=n;b.classList.toggle('hide',!n)}
function status(s){if(!s.active)return ['Desactivado','tr'];if(!s.has_pw)return ['Sin contraseña','ta'];var l=lastSeen(s);if(Date.now()-(+s.created_at||0)<7*DAY)return ['Nuevo','tb'];if(!l||Date.now()-l>7*DAY)return ['Sin entrar','ta'];return ['Activo','tg']}
function head(t,sub,back){$('#tt').textContent=t;$('#ts').textContent=sub||'';$('#bk').classList.toggle('hide',!back);$('#tlg').classList.toggle('hide',!!back)}

function go(v,arg){V=v;location.hash=arg?v+'/'+arg:v}
window.addEventListener('hashchange',route);
$('#bk').onclick=function(){history.length>1?history.back():go(V.split('/')[0])};
$('#rf').onclick=function(){load()};
document.querySelectorAll('#nav button').forEach(function(b){b.onclick=function(){go(b.dataset.v)}});
function route(){
  var h=(location.hash||'#inicio').slice(1),p=h.split('/'),v=p[0]||'inicio';
  document.querySelectorAll('#nav button').forEach(function(b){b.classList.toggle('on',b.dataset.v===(v==='ficha'?'alumnos':v==='chat'?'mensajes':v))});
  var c=$('.cmp');if(c)c.remove();
  window.scrollTo(0,0);
  if(v==='alumnos')return vAlumnos();
  if(v==='ficha')return vFicha(decodeURIComponent(p[1]||''));
  if(v==='mensajes')return vMensajes();
  if(v==='chat')return vChat(decodeURIComponent(p[1]||''));
  if(v==='lina')return vLina();
  if(v==='avisos')return vAvisos();
  if(v==='ajustes')return vAjustes();
  return vInicio();
}

function vInicio(){
  var now=Date.now(),hoy=new Date();hoy.setHours(0,0,0,0);
  var act=D.st.filter(function(s){return s.active}),nue=D.st.filter(function(s){return now-(+s.created_at||0)<7*DAY});
  var hoyN=D.st.filter(function(s){return lastSeen(s)>=hoy.getTime()}),cert=D.st.filter(function(s){var d=prog(s).done||{};return d.examen||d.certificado});
  var sinpw=act.filter(function(s){return !s.has_pw}),dorm=act.filter(function(s){var l=lastSeen(s);return s.has_pw&&(!l||now-l>7*DAY)&&now-(+s.created_at||0)>=7*DAY}),un=unreadN();
  head('Administración',new Date().toLocaleDateString('es-US',{weekday:'long',day:'numeric',month:'long'}));
  var al='';
  if(un)al+=alert('b',I('chat'),un+(un===1?' mensaje nuevo':' mensajes nuevos'),'Alumnos esperando tu respuesta.','mensajes','Abrir');
  if(sinpw.length)al+=alert('a',I('key'),sinpw.length+(sinpw.length===1?' alumno sin contraseña':' alumnos sin contraseña'),'Aún no han creado su contraseña nueva.','alumnos?f=sinpw','Ver');
  if(dorm.length)al+=alert('r',I('sleep'),dorm.length+(dorm.length===1?' alumno sin entrar':' alumnos sin entrar')+' hace 7 días','Mándales un mensaje para animarlos.','alumnos?f=dorm','Ver');
  if(LN&&LN.pend.length)al+=alert('b',I('brain'),LN.pend.length+(LN.pend.length===1?' pregunta de Lina':' preguntas de Lina')+' sin respuesta en el curso','Si quieres, escríbele la respuesta.','lina','Ver');
  if(!al)al='<div class="card ordn">'+I('ok')+'<span>Todo en orden. No hay nada pendiente.</span></div>';
  if(pushState()==='off')al='<button class="card al" id="pcard"><span class="ic a">'+I('bell')+'</span><p><b>Activa los avisos</b><br>Entérate al momento de registros y mensajes.</p><span class="go">Activar ›</span></button>'+al;
  var days=[],t0=new Date();t0.setHours(0,0,0,0);for(var i=13;i>=0;i--){var a=t0.getTime()-i*DAY,b=a+DAY;days.push({d:new Date(a),n:D.st.filter(function(s){var c=+s.created_at||0;return c>=a&&c<b}).length,e:D.st.filter(function(s){var l=lastSeen(s);return l>=a&&l<b}).length})}
  var mx=Math.max.apply(null,days.map(function(x){return x.n}).concat([1]));
  var chart='<div class="card"><div style="font-size:13px;font-weight:800">Registros por día · últimos 14 días</div><div class="chart">'+days.map(function(x){return '<div>'+(x.n?'<b>'+x.n+'</b>':'')+'<i class="'+(x.n?'':'z')+'" style="height:'+Math.round(x.n/mx*80)+'%"></i><small>'+x.d.getDate()+'</small></div>'}).join('')+'</div></div>';
  var byM=MODS.map(function(m,i){return act.filter(function(s){return curMod(s)===i}).length});var fin=act.filter(function(s){return curMod(s)>=MODS.length}).length,mm=Math.max.apply(null,byM.concat([fin,1]));
  chart+='<div class="card"><div style="font-size:13px;font-weight:800;margin-bottom:4px">¿En qué módulo va cada alumno?</div>'+MODS.map(function(m,i){return '<div class="hb"><span>'+(i+1)+' · '+esc(m[1])+'</span><div><i style="width:'+Math.round(byM[i]/mm*100)+'%"></i></div><b>'+byM[i]+'</b></div>'}).join('')+(fin?'<div class="hb"><span>🎓 Terminaron</span><div><i style="width:'+Math.round(fin/mm*100)+'%"></i></div><b>'+fin+'</b></div>':'')+'</div>';
  var m=D.mail,mail=m?'<div class="card"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700"><span>'+m.sent+' de '+m.limit+' correos enviados hoy</span><span style="color:#16a34a">Gratis ✓</span></div><div class="meter"><i style="width:'+Math.min(100,m.sent)+'%"></i></div><div class="mut">Códigos de registro y de contraseña.</div></div>':'';
  var rec=D.st.slice().sort(function(a,b){return lastSeen(b)-lastSeen(a)}).slice(0,4).map(row).join('');
  $('#main').innerHTML='<div class="kpis">'+[['users',act.length,'Alumnos activos','y'],['plus','+'+nue.length,'Nuevos esta semana',''],['clock',hoyN.length,'Entraron hoy',''],['cap',cert.length,'Terminaron el curso','']].map(function(k){return '<div class="k '+k[3]+'">'+I(k[0])+'<b>'+k[1]+'</b><span>'+k[2]+'</span></div>'}).join('')+'</div>'+
    '<div class="cols"><section><h3>Necesitan tu atención</h3>'+al+'<h3>Actividad reciente</h3>'+(rec||'<p class="empty">Todavía no hay alumnos.</p>')+'</section><section><h3>Cómo va la academia</h3>'+chart+(mail?'<h3>Correos de hoy</h3>'+mail:'')+'</section></div>';
  bindRows();var pc=$('#pcard');if(pc)pc.onclick=function(){pushOn()};
  document.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){var g=b.dataset.go.split('?f=');if(g[1])FIL=g[1];go(g[0])}});
}
function alert(c,ic,t,s,to,btn){return '<button class="card al" data-go="'+to+'"><span class="ic '+c+'">'+ic+'</span><p><b>'+esc(t)+'</b><br>'+esc(s)+'</p><span class="go">'+btn+' ›</span></button>'}
function row(s){var st=status(s),n=doneN(s),c=curMod(s),l=lastSeen(s);
  var sub=n>=MODS.length?'🎓 Curso terminado':(s.has_pw||n?'Módulo '+Math.min(c+1,MODS.length)+' · '+ago(l):'Registrado '+ago(+s.created_at));
  return '<div class="strow"><button class="st" data-uid="'+esc(s.uid)+'"><span class="av" style="background:'+(s.active?col(s):'#94a3b8')+'">'+esc(ini(s.name))+'</span><span class="n"><b>'+esc(s.name||s.email)+'</b><small>'+esc(sub)+'</small><span class="bar"><i style="width:'+Math.round(n/MODS.length*100)+'%'+(s.active?'':';background:#94a3b8')+'"></i></span></span><span class="tag '+st[1]+'">'+st[0]+'</span></button><button class="stm" data-m="'+esc(s.uid)+'" aria-label="Opciones">⋯</button></div>'}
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
  var F=[['todos','Todos'],['nuevos','Nuevos'],['dorm','Sin entrar'],['sinpw','Sin contraseña'],['fin','Terminaron'],['off','Desactivados']];
  $('#main').innerHTML='<div id="bulk"></div><input class="srch" id="q" type="search" placeholder="Buscar por nombre, correo o teléfono" value="'+esc(Q)+'"><div class="chips">'+F.map(function(f){return '<button data-f="'+f[0]+'" class="'+(FIL===f[0]?'on':'')+'">'+f[1]+'</button>'}).join('')+'</div><div id="lst"></div>';
  function draw(){var now=Date.now(),q=Q.toLowerCase().replace(/\s+/g,' ').trim(),qd=q.replace(/\D/g,'');
    var L=D.st.filter(function(s){
      if(FIL==='nuevos'&&!(now-(+s.created_at||0)<7*DAY))return false;
      if(FIL==='dorm'){var l=lastSeen(s);if(!s.active||!(!l||now-l>7*DAY))return false}
      if(FIL==='sinpw'&&(s.has_pw||!s.active))return false;
      if(FIL==='fin'&&doneN(s)<MODS.length-1)return false;
      if(FIL==='off'&&s.active)return false;
      if(q){var t=((s.name||'')+' '+(s.email||'')).toLowerCase(),ph=String(s.phone||'').replace(/\D/g,'');if(t.indexOf(q)<0&&!(qd.length>=3&&ph.indexOf(qd)>=0))return false}
      return true});
    var S2=L.filter(function(s){return s.active});
    $('#lst').innerHTML=(S2.length&&(FIL!=='todos'||q)?'<button class="btn bd" id="blk" style="width:100%;margin-bottom:10px">'+I('mail')+'Escribir a '+(S2.length===1?'este alumno':'estos '+S2.length+' alumnos')+'</button>':'')+(L.length?L.map(row).join(''):'<p class="empty">No hay alumnos con ese filtro.</p>');bindRows();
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
  var p=prog(s),d=p.done||{},st=status(s),pl=p.plan||null;
  head('Ficha del alumno','Todo lo de una persona',1);
  var plan=pl&&(pl.mpd||pl.min)?((pl.mpd||pl.min)+' min · '+((pl.days&&pl.days.length)||pl.dpw||'?')+' días por semana'):'Sin plan';
  var cert=p.cert?('<span class="tag tg">🎓 '+esc(p.cert)+'</span> '+esc(fdate(p.certAt))):((d.examen?'Examen aprobado · falta la práctica':'Todavía no'));
  var mods=MODS.map(function(m,i){return '<i class="'+(d[m[0]]?'d':'')+'" title="'+esc(m[1])+'">'+(i+1)+'</i>'}).join('');
  var wa=waNum(s.phone);
  $('#main').innerHTML='<div class="card fh"><span class="av" style="background:'+(s.active?col(s):'#94a3b8')+'">'+esc(ini(s.name))+'</span><b>'+esc(s.name)+'</b><small>'+esc(s.email)+'</small><div style="margin-top:8px"><span class="tag '+st[1]+'">'+st[0]+'</span> <span class="tag '+(s.has_pw?'tg':'ta')+'">'+(s.has_pw?'Contraseña creada ✓':'Sin contraseña')+'</span></div></div>'+
   '<div class="card"><div class="rowi"><span>Teléfono</span><b>'+esc(s.phone||'—')+'</b></div><div class="rowi"><span>Se registró</span><b>'+fdate(s.created_at)+'</b></div><div class="rowi"><span>Cómo nos conoció</span><b>'+esc(s.referrer||'—')+'</b></div><div class="rowi"><span>Última vez</span><b>'+esc(ago(lastSeen(s)))+'</b></div><div class="rowi"><span>Puntos</span><b>'+(+p.xp||0)+' XP</b></div><div class="rowi"><span>Plan de estudio</span><b>'+esc(plan)+'</b></div><div class="rowi"><span>Certificado</span><b>'+cert+'</b></div>'+
   '<div class="sub">Curso completo: '+doneN(s)+' de '+MODS.length+' módulos</div><div class="mods">'+mods+'</div>'+CUR.map(function(c){var n=c[1].filter(function(k){return d[k]}).length;return '<div class="cur"><span>'+c[0]+'</span><div class="bar"><i style="width:'+Math.round(n/c[1].length*100)+'%"></i></div><b>'+n+'/'+c[1].length+'</b></div>'}).join('')+'</div>'+
   '<h3>Acciones</h3><div class="btns"><button class="btn by" id="ftmp">'+I('key')+'Contraseña temporal</button>'+(wa?'<a class="btn bg" target="_blank" rel="noopener" href="https://wa.me/'+wa+'">'+I('chat')+'WhatsApp</a>':'<button class="btn bl" disabled>Sin teléfono</button>')+
   '<button class="btn bl" id="fmsg">'+I('mail')+'Mensaje en la app</button><button class="btn bl" id="fedit">'+I('edit')+'Corregir datos</button>'+
   (p.cert?'<a class="btn bd" href="../#panel" style="grid-column:1/-1">'+I('cap')+'Abrir su certificado en la Oficina</a>':'')+
   (s.active?'<button class="btn br" id="fact" style="grid-column:1/-1">'+I('ban')+'Quitar acceso</button>':'<button class="btn bg" id="fact" style="grid-column:1/-1">'+I('ok')+'Devolver el acceso</button>')+'<button class="btn bx" id="fdel" style="grid-column:1/-1">'+I('trash')+'Eliminar alumno</button></div><div id="tmpout"></div>';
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
var LINA='https://lina-ia.eae-aprendiz.workers.dev/cerebro/admin',LN=null,LT='ban',LERR='';
function linaApi(b){return fetch(LINA,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+(S&&S.token||'')},body:JSON.stringify(b)}).then(function(r){return r.json()})}
async function linaLoad(){try{var j=await linaApi({op:'lista'});if(j.ok){['pend','banco','resp','l'].forEach(function(k){if(k==='pend'&&!Array.isArray(j[k]))j[k]=[]});LN=j;LERR=''}else LERR=j.error||'No pude abrir las preguntas de Lina.'}catch(e){LERR='No pude conectar con Lina. Toca ⟳.'}
  var n=LN?LN.pend.length:0,b=$('#nbl');b.textContent=n;b.classList.toggle('hide',!n)}
function vLina(){
  head('Lina','Todo automático · tú solo miras');
  if(!LN){$('#main').innerHTML='<p class="empty">'+esc(LERR||'Cargando…')+'</p>';return}
  var sv=LN.banco.filter(function(x){return !x.voz}),h=LN.hoy||{},pc=Math.min(100,Math.round((h.neu||0)/(h.techo||8000)*100));
  var T=[['ban','Lo que aprendió',LN.banco.length],['rev','Sin respuesta',LN.pend.length],['voz','Voz pendiente',sv.length],['fal','Fallos comunes','']];
  var o='<div class="card"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800"><span>Uso gratis de hoy</span><span style="color:#16a34a">'+(h.agotado?'Agotado por hoy':'$0 ✓')+'</span></div><div class="meter"><i style="width:'+pc+'%"></i></div><div class="mut">'+(h.neu||0)+' de '+(h.techo||8000)+' neuronas · '+(h.preguntas||0)+' preguntas nuevas · '+(h.fotos||0)+' fotos</div></div>'+
    '<div class="chips">'+T.map(function(t){return '<button data-lt="'+t[0]+'" class="'+(LT===t[0]?'on':'')+'">'+t[1]+(t[2]!==''?' ('+t[2]+')':'')+'</button>'}).join('')+'</div>';
  if(LT==='rev')o+=LN.pend.map(function(p){var v=p.veces>1?p.veces+' veces':'1 vez';
    return '<div class="card" data-id="'+p.id+'"><div class="lt"><span class="tag '+(p.propuesta?'tb':'tr')+'">'+(p.propuesta?(p.aviso?'Respuesta detenida':'Respuesta nueva'):(p.motivo==='agotado'?'Sin cuota ese día':'Sin respuesta'))+'</span><span class="tag tx">Preguntada '+v+'</span><span class="mut" style="font-size:12px">'+esc(ago(+p.ult))+'</span></div>'+
      '<div class="lq">'+esc(p.q)+'</div>'+(p.loc?'<div class="lf" style="margin:0 0 8px">📍 '+esc(p.loc)+'</div>':'')+
      (p.propuesta?'<div class="lp">'+esc(p.propuesta)+'</div><div class="lf">📖 Fuente: <b>'+esc(p.fuente||'no citó ninguna')+'</b></div>':'')+(p.aviso?'<div class="lw">⚠️ '+esc(p.aviso)+'</div>':'')+
      '<textarea class="ta '+(p.propuesta?'hide':'')+'" aria-label="Tu respuesta" placeholder="Escribe aquí la respuesta que dará Lina…" style="margin-top:8px">'+esc(p.propuesta)+'</textarea>'+
      '<div class="b3">'+(p.propuesta?'<button class="btn bg" data-a="ok">Aprobar</button><button class="btn by" data-a="ed">Corregir</button>':'<button class="btn bg" data-a="ok" style="grid-column:span 2">Guardar y aprobar</button>')+'<button class="btn br" data-a="no">Rechazar</button></div></div>'}).join('')||'<p class="empty">✅ No hay preguntas sin respuesta.</p>';
  else if(LT==='fal')o+=fallosHtml();
  else{var L=LT==='voz'?sv:LN.banco;
    if(LT==='voz')o+='<div class="card inst"><b>🎙️ Se graban solas</b><p style="font-size:13px;line-height:1.5;margin:6px 0 0">Tu computadora las graba con la voz Dora cada 15 minutos mientras esté prendida. Mientras tanto, Lina ya las responde con la voz del teléfono.</p></div>';
    o+=L.map(function(p){return '<div class="card" data-id="'+p.id+'"><div class="lt"><span class="tag '+(p.voz?'tg':'ta')+'">'+(p.voz?'🔊 Con voz Dora':'🎙️ Voz pendiente')+'</span><span class="tag '+(p.auto?'tb':'tx')+'">'+(p.auto?'Automática':'Tuya')+'</span><span class="mut" style="font-size:12px">'+(p.veces>1?p.veces+' veces':'1 vez')+' · '+esc(ago(+p.ts))+'</span></div><div class="lq">'+esc(p.q)+'</div><div class="lp">'+esc(p.respuesta)+'</div>'+(p.fuente?'<div class="lf">📖 '+esc(p.fuente)+'</div>':'')+'<textarea class="ta hide" aria-label="Tu respuesta" style="margin-top:8px">'+esc(p.respuesta)+'</textarea><div class="b3">'+(p.voz?'<button class="btn bl" data-a="oir" data-h="'+esc(p.voz)+'">▶ Escuchar</button>':'')+'<button class="btn by" data-a="eb">Corregir</button><button class="btn br" data-a="qu">Quitar</button></div></div>'}).join('')||'<p class="empty">'+(LT==='voz'?'✅ Todas ya tienen la voz Dora.':'Aquí aparece lo que Lina va aprendiendo.')+'</p>'}
  $('#main').innerHTML=o;
  document.querySelectorAll('[data-lt]').forEach(function(b){b.onclick=function(){LT=b.dataset.lt;vLina()}});
  document.querySelectorAll('.card[data-id] [data-a]').forEach(function(b){b.onclick=async function(){var c=b.closest('.card'),id=+c.dataset.id,a=b.dataset.a,t=$('textarea',c);
    if(a==='oir'){new Audio('../audio/lina/b/'+b.dataset.h+'.mp3').play();return}
    if((a==='ed'||a==='eb')&&t.classList.contains('hide')){t.classList.remove('hide');$('.lp',c).classList.add('hide');b.textContent=a==='eb'?'Guardar':'Cancelar';if(a==='ed')$('[data-a=ok]',c).textContent='Guardar y aprobar';t.focus();return}
    if(a==='ed'){vLina();return}
    if(a!=='no'&&a!=='qu'&&t.value.trim().length<3){toast('Escribe la respuesta primero');t.focus();return}
    c.querySelectorAll('button').forEach(function(x){x.disabled=true});
    try{var j=await linaApi(a==='no'||a==='qu'?{op:a==='no'?'rechazar':'quitar',id:id}:{op:a==='eb'?'editar':'aprobar',id:id,respuesta:t.value.trim()});if(!j.ok)throw new Error(j.error||'');
      toast(a==='no'||a==='qu'?'Listo. Lina no volverá a decirla.':'✅ Lina ya la sabe. La voz se graba sola.');var y=window.scrollY;await linaLoad();vLina();window.scrollTo(0,y)}
    catch(e){toast(e.message||'No se guardó. Intenta otra vez.');c.querySelectorAll('button').forEach(function(x){x.disabled=false})}}});
}
function fallosHtml(){var o={};D.st.forEach(function(s){var v={};(prog(s).fl||[]).forEach(function(f){var k=f[0]+'|'+f[1];if(v[k])return;v[k]=1;(o[k]=o[k]||{s:f[0],q:f[1],n:0}).n++})});
  var L=Object.keys(o).map(function(k){return o[k]}).sort(function(a,b){return b.n-a.n}).slice(0,40),nm={};MODS.forEach(function(m){nm[m[0]]=m[1]});
  return '<p class="mut" style="margin:2px 4px 10px">Lo que tus alumnos tienen pendiente de repasar. Se llena solo cuando ellos abren la app.</p>'+(L.map(function(x){return '<div class="card"><div class="lt"><span class="tag tr">'+x.n+(x.n===1?' alumno':' alumnos')+'</span><span class="tag tx">'+esc(nm[x.s]||x.s)+'</span></div><div class="lq" style="margin-bottom:0">'+esc(x.q)+'</div></div>'}).join('')||'<p class="empty">Todavía no hay fallos registrados.</p>')}
function vMensajes(){
  head('Mensajes','Lo que te escriben tus alumnos');
  var ids=Object.keys(D.msjal).concat(Object.keys(D.msjin)).filter(function(v,i,a){return a.indexOf(v)===i});
  var L=ids.map(function(id){var a=lastOf(D.msjal[id]),b=lastOf(D.msjin[id]),l=(!b||(a&&+a.t>+b.t))?a:b;return {id:id,l:l,from:l===a?'s':'i'}}).filter(function(x){return x.l}).sort(function(x,y){return +y.l.t-+x.l.t});
  var h=L.map(function(x){var s=stu(x.id)||{name:(D.prog[x.id]||{}).alias||'Alumno'},u=unread(x.id),t=x.l.x||(x.l.img?'📷 Foto':x.l.vid?'🎥 Video':'Archivo');
    return '<button class="msgi" data-id="'+esc(x.id)+'">'+(u?'<span class="dot"></span>':'<span style="width:10px"></span>')+'<span class="n"><b>'+esc(s.name||s.email)+'</b><p>'+(x.from==='i'?'Tú: ':'')+esc(t)+'</p></span><small>'+esc(ago(+x.l.t))+'</small></button>'}).join('');
  $('#main').innerHTML='<div class="card">'+(h||'<p class="empty">Todavía no hay mensajes.</p>')+'</div>';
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
  head('Avisos y clases','Lo que ven todos tus alumnos');
  var vv=D.lista.vivo||null,on=vv&&vv.on;
  var L=(D.lista.avisos||[]).filter(function(a){return a&&a.id}).slice().sort(function(a,b){return (b.at||0)-(a.at||0)});
  $('#main').innerHTML='<h3>Clase en vivo</h3><div class="card">'+(on?'<p style="margin:0 0 8px"><span class="tag tg">🔴 En vivo ahora</span> '+esc(vv.tema||'')+'</p><a class="btn bl" target="_blank" rel="noopener" href="'+esc(vv.url)+'">Entrar a la videollamada</a><button class="btn br" id="vvoff" style="width:100%;margin-top:8px">Terminar la clase en vivo</button>':
    '<label class="lb" for="vvt">Tema (opcional)</label><input class="in" id="vvt" maxlength="70" placeholder="Ej.: Doblado de tubería EMT"><label class="lb" for="vvu">Enlace (opcional; si lo dejas vacío se crea uno de Jitsi)</label><input class="in" id="vvu" inputmode="url" placeholder="https://…"><button class="btn by" id="vvon" style="width:100%">🎥 Empezar clase en vivo</button>')+'</div>'+
    '<h3>Publicar un aviso para todos</h3><div class="card"><label class="lb" for="avt">Título</label><input class="in" id="avt" maxlength="80" placeholder="Ej.: Mañana clase a las 7 p. m."><label class="lb" for="avm">Mensaje</label><textarea class="ta" id="avm" rows="3" maxlength="1200" placeholder="Escribe el aviso…"></textarea><label class="lb" for="avu">Enlace (opcional)</label><input class="in" id="avu" inputmode="url" placeholder="https://…"><button class="btn by" id="avp" style="width:100%">📢 Publicar aviso</button></div>'+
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
  head('Ajustes','Tu página de administración');
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent),inst=window.matchMedia&&matchMedia('(display-mode: standalone)').matches;
  $('#main').innerHTML='<h3>Seguridad</h3><div class="card" id="sg"><p class="mut">Revisando…</p></div><h3>Instalar en tu teléfono</h3><div class="card inst">'+(inst?'<p style="margin:0">✅ Ya la tienes instalada.</p>':ios?
    '<p style="margin:0 0 6px"><b>En iPhone (Safari):</b></p><p style="margin:0">1. Toca el botón <b>Compartir</b> (cuadrito con flecha).<br>2. Toca <b>«Agregar a inicio»</b>.<br>3. Toca <b>«Agregar»</b>. Aparece el ícono «EAE Admin».</p>':
    '<p style="margin:0 0 8px">Instálala como una app aparte, con su propio ícono.</p><button class="btn by" id="ins" style="width:100%">'+I('phone')+'Instalar «EAE Admin»</button><p class="mut" style="color:#94a3b8;margin:8px 0 0">Si no aparece el botón: menú ⋮ del navegador → «Instalar app» o «Agregar a la pantalla principal».</p>')+'</div>'+
    '<h3>Avisos en este teléfono</h3><div class="card">'+({on:'<p class="mut" style="margin:0">✅ Activados. Te llega un aviso cuando un alumno se registra o te escribe.</p>',denied:'<p class="mut" style="margin:0">Los avisos están bloqueados. Actívalos en los ajustes del teléfono para esta app.</p>',no:'<p class="mut" style="margin:0">'+(ios&&!inst?'Para recibir avisos en iPhone, primero instala la página (arriba) y ábrela desde su ícono.':'Este navegador no permite avisos.')+'</p>'}[pushState()]||'<p class="mut" style="margin:0 0 8px">Recibe un aviso cuando un alumno se registre o te escriba, aunque no tengas la página abierta.</p><button class="btn by" id="pon" style="width:100%">'+I('bell')+'Activar avisos</button>')+'</div>'+
    '<h3>Accesos</h3><div class="card"><a class="btn bl" href="../" style="margin-bottom:8px">'+I('link')+'Abrir la app de los alumnos</a><a class="btn bl" href="../#instructor">'+I('link')+'Oficina completa (dentro de la app)</a></div>'+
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
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__bip=e;if(V==='ajustes'||location.hash==='#ajustes')vAjustes()});
if('serviceWorker' in navigator)navigator.serviceWorker.register('../sw.js').catch(function(){});
setInterval(function(){if(S&&document.visibilityState==='visible'&&!/^#(chat|ficha)/.test(location.hash)&&!document.activeElement.matches('input,textarea'))load(true)},60000);
show();
})();
