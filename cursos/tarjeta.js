/* Tarjeta para el foreman: lo que el alumno ya termino, en ingles y con datos reales de su cuenta. No es licencia ni certificado. */
window.eaeTarjeta = function (d) {
  var M = {
    elec: ['Basic Electricity', ['Electrical theory and circuits', 'Jobsite safety', 'Hand tools and multimeter', 'Measuring and jobsite math', 'Wire, panel and grounding', 'Switches, receptacles and lights', 'Motors, solar, EV and low voltage', 'Troubleshooting, code and job skills']],
    emt: ['EMT Conduit Bending', ['EMT fundamentals', 'EMT materials and fittings', 'Bending workshop: 90 to saddles', 'Bending simulator', 'Corrections and installation']],
    planos: ['Residential Blueprint Reading', ['Drawings and symbols', 'Electrical basics and safety', 'Switches and lighting', 'Receptacles and protection', 'Panel, service and conduit', 'Low voltage', 'From drawing to inspection']]
  };
  var im = function (u) { return new Promise(function (r) { var i = new Image(); i.onload = function () { r(i); }; i.onerror = function () { r(null); }; i.src = u; }); };
  var K = ['elec', 'emt', 'planos'].filter(function (k) { return (d.hechos[k] || []).some(Boolean); });
  return Promise.all([document.fonts.load('400 60px Anton'), document.fonts.load('700 30px Montserrat'), document.fonts.load('500 30px Montserrat')].concat(K.map(function (k) { return im('admin/insignia-' + k + '.webp'); }))).then(function (R) {
    var I = {}; K.forEach(function (k, i) { I[k] = R[3 + i]; });
    var W = 1080, c = document.createElement('canvas'), x = c.getContext('2d'), F = function (p, s, f) { x.font = p + ' ' + s + 'px ' + (f || 'Montserrat, sans-serif'); }, alto = function (k) { return 104 + M[k][1].filter(function (_, i) { return d.hechos[k][i]; }).length * 52 + (d.fin[k] ? 52 : 0) + 30; };
    var H = 470 + K.reduce(function (a, k) { return a + alto(k); }, 0) + 190; c.width = W; c.height = H;
    x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.fillStyle = '#0f172a'; x.fillRect(0, 0, W, 200); x.fillStyle = '#facc15'; x.fillRect(0, 200, W, 10);
    x.beginPath(); if (x.roundRect) x.roundRect(60, 56, 88, 88, 20); else x.rect(60, 56, 88, 88); x.fill(); x.save(); x.translate(60, 56); x.scale(2.75, 2.75); x.fillStyle = '#0f172a'; x.fill(new Path2D('M18 4 8 18h7l-2 10 11-15h-7z')); x.restore();
    x.fillStyle = '#fff'; F(400, 50, 'Anton, sans-serif'); x.fillText('EL APRENDIZ ELÉCTRICO', 176, 104); x.fillStyle = '#facc15'; F(700, 28); x.fillText('ELECTRICAL TRAINING ACADEMY', 178, 146);
    x.fillStyle = '#475569'; F(700, 28); x.fillText('TRAINING RECORD', 60, 280);
    x.fillStyle = '#0f172a'; var z = 76; do { F(400, z, 'Anton, sans-serif'); z -= 4; } while (x.measureText(d.nombre).width > W - 120 && z > 34); x.fillText(d.nombre, 60, 366);
    x.fillStyle = '#475569'; F(500, 28); x.fillText('As of ' + new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), 60, 416);
    var y = 470;
    K.forEach(function (k) {
      x.strokeStyle = '#e2e8f0'; x.lineWidth = 3; x.beginPath(); x.moveTo(60, y); x.lineTo(W - 60, y); x.stroke();
      x.fillStyle = '#0f172a'; F(400, 42, 'Anton, sans-serif'); x.fillText(M[k][0], 60, y + 68); var n = M[k][1].length, q = d.hechos[k].filter(Boolean).length; F(700, 28); x.fillStyle = '#1e3a8a'; x.textAlign = 'right'; x.fillText(q + ' of ' + n + ' modules', d.fin[k] && I[k] ? W - 210 : W - 60, y + 66); x.textAlign = 'left';
      if (d.fin[k] && I[k]) x.drawImage(I[k], W - 190, y + 20, 130, 130);
      var t = y + 122; M[k][1].forEach(function (m, i) { if (!d.hechos[k][i]) return; x.strokeStyle = '#16a34a'; x.lineWidth = 6; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(64, t - 10); x.lineTo(74, t); x.lineTo(92, t - 22); x.stroke(); x.fillStyle = '#0f172a'; F(500, 30); x.fillText(m, 114, t); t += 52; });
      if (d.fin[k]) { x.fillStyle = '#15803d'; F(700, 30); x.fillText(d.cert[k] ? 'Final exam passed · Certificate issued' : 'Final exam passed', 114, t); }
      y += alto(k);
    });
    x.fillStyle = '#f1f5f9'; x.fillRect(0, H - 170, W, 170); x.fillStyle = '#334155'; F(500, 27); x.fillText('Online training completed by the student. This is not an electrical license.', 60, H - 104); x.fillStyle = '#0f172a'; F(700, 28); x.fillText('academia.elaprendizelectrico.com', 60, H - 56);
    return c;
  });
};
