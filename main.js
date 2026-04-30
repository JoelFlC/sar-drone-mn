/* ─────────────────────────────
   TABS Y BOTONES
───────────────────────────── */
function switchScen(id, btn) {
  document.querySelectorAll('#scen-ideal, #scen-stress, #scen-malc').forEach(el => el.classList.remove('active'));
  document.getElementById('scen-' + id).classList.add('active');
  document.querySelectorAll('#scenTabs .stab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function switchMeth(id, btn) {
  document.querySelectorAll('#meth-ideal, #meth-stress, #meth-malc').forEach(el => el.classList.remove('active'));
  document.getElementById('meth-' + id).classList.add('active');
  document.querySelectorAll('#methTabs .stab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

/* ─────────────────────────────
   NAV ACTIVE ON SCROLL (Corregido)
───────────────────────────── */
const sections = ['modelado','metodos','analisis','visualizacion'];
const links = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let cur = 'modelado'; // Por defecto mantenemos activo el primero
  sections.forEach(id => {
    const el = document.getElementById(id);
    // Usamos un margen de 200px para que el menú cambie a tiempo al bajar
    if (el && window.scrollY >= el.offsetTop - 200) {
      cur = id;
    }
  });
  links.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
});

/* ─────────────────────────────
   CONVERGENCE CHART (Gráfico)
───────────────────────────── */
const convData = {
  ideal: {
    labels: Array.from({length:30},(_,i)=>i),
    datasets: [
      { label:'Jacobi', data: [10,5,3,2,1.5,1,0.8,0.6,0.5,0.4,0.35,0.28,0.22,0.18,0.15,0.12,0.1,0.08,0.07,0.055,0.045,0.036,0.029,0.023,0.018,0.015,0.012,0.009,0.008,0.0006], borderColor:'#378ADD', backgroundColor:'transparent', tension:.4, pointRadius:0, borderWidth:2 },
      { label:'Gauss-Seidel', data: [10,4,2,1,0.5,0.3,0.18,0.1,0.06,0.035,0.02,0.012,0.007,0.004,0.0024,0.0014,0.0008,null,null,null,null,null,null,null,null,null,null,null,null,null], borderColor:'#EF9F27', backgroundColor:'transparent', tension:.4, pointRadius:0, borderWidth:2 },
      { label:'SOR', data: [10,3,1.2,0.5,0.2,0.08,0.03,0.012,0.005,0.002,0.0008,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null], borderColor:'#ff6b35', backgroundColor:'transparent', tension:.4, pointRadius:0, borderWidth:2 },
      { label:'PCG', data: [10,0.8,0.001,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null], borderColor:'#00ff9d', backgroundColor:'transparent', tension:.4, pointRadius:3, borderWidth:2.5 }
    ]
  },
  stress: {
    labels: Array.from({length:45},(_,i)=>i),
    datasets: [
      { label:'Jacobi', data: [50,40,35,30,26,22,19,17,15,13,11.5,10,8.8,7.8,6.9,6.1,5.4,4.8,4.2,3.7,3.3,2.9,2.5,2.2,2,1.75,1.55,1.35,1.2,1.05,0.93,0.82,0.72,0.63,0.56,0.49,0.43,0.38,0.33,0.29,0.26,0.22,0.0009], borderColor:'#378ADD', backgroundColor:'transparent', tension:.4, pointRadius:0, borderWidth:2 },
      { label:'Gauss-Seidel', data: [50,35,25,18,13,9,6.5,4.6,3.3,2.4,1.7,1.2,0.85,0.6,0.43,0.3,0.21,0.15,0.1,0.072,0.051,0.036,0.025,0.0009], borderColor:'#EF9F27', backgroundColor:'transparent', tension:.4, pointRadius:0, borderWidth:2 },
      { label:'SOR', data: [50,28,16,9,5,2.8,1.6,0.9,0.5,0.28,0.16,0.09,0.05,0.028,0.016,0.009,0.005,0.0009], borderColor:'#ff6b35', backgroundColor:'transparent', tension:.4, pointRadius:0, borderWidth:2 },
      { label:'PCG', data: [50,12,2,0.3,0.0009,null], borderColor:'#00ff9d', backgroundColor:'transparent', tension:.4, pointRadius:3, borderWidth:2.5 }
    ]
  }
};

let convChart;
function buildConvChart() {
  const ctx = document.getElementById('convChart').getContext('2d');
  convChart = new Chart(ctx, {
    type:'line',
    data: convData.ideal,
    options:{
      responsive:true,
      scales:{
        x:{ grid:{color:'rgba(255,255,255,.05)'}, ticks:{color:'#3d6480',font:{family:'JetBrains Mono',size:11}}, title:{display:true,text:'Iteraciones',color:'#3d6480',font:{size:11}} },
        y:{ type:'logarithmic', grid:{color:'rgba(255,255,255,.05)'}, ticks:{color:'#3d6480',font:{family:'JetBrains Mono',size:11}}, title:{display:true,text:'Error ‖residuo‖',color:'#3d6480',font:{size:11}} }
      },
      plugins:{
        legend:{ labels:{color:'#7aa8c8',font:{family:'JetBrains Mono',size:11},boxWidth:20,padding:16} },
        tooltip:{ backgroundColor:'#0b1520', borderColor:'rgba(0,180,255,.2)', borderWidth:1, titleColor:'#e8f4ff', bodyColor:'#7aa8c8', bodyFont:{family:'JetBrains Mono',size:11} }
      }
    }
  });
}

function updateConvChart(id, btn) {
  if (!convChart) return;
  convChart.data = convData[id];
  convChart.update();
  document.querySelectorAll('#convTabs .stab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}
document.addEventListener('DOMContentLoaded', buildConvChart);

/* ─────────────────────────────
   THREE.JS 3D PLANES
───────────────────────────── */
const scenes3d = {
  ideal: {
    planes: [
      { normal: [4,1,1], d: 7,  color: 0x378ADD, opacity: 0.35 },
      { normal: [1,5,2], d: 16, color: 0xff6b35, opacity: 0.35 },
      { normal: [1,2,6], d: 19, color: 0x00ff9d, opacity: 0.35 }
    ],
    solution: [1, 2, 3]
  },
  stress: {
    planes: [
      { normal: [400,10,5],   d: 1230, color: 0x378ADD, opacity: 0.35 },
      { normal: [10,500,20],  d: 1050, color: 0xff6b35, opacity: 0.35 },
      { normal: [5,20,300],   d: 935,  color: 0x00ff9d, opacity: 0.35 }
    ],
    solution: [3, 2, 3]
  },
  malc: {
    planes: [
      { normal: [4,1,1],             d: 7,      color: 0x378ADD, opacity: 0.35 },
      { normal: [1,5,2],             d: 16.00,  color: 0xff6b35, opacity: 0.35 }, // ¡Aquí estaba el bug crítico (16,00)!
      { normal: [1.001,5.001,2.001], d: 16.01,  color: 0x00ff9d, opacity: 0.45 }
    ],
    solution: [1, 2, 3]
  }
};

let renderer, camera, scene3d, animId, autoRot = true;
let isDragging = false, prevMouse = {x:0,y:0};
let pivotGroup;

function init3d() {
  const canvas = document.getElementById('canvas3d');
  // Evitamos inicializar si no existe el canvas
  if (!canvas) return; 

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setClearColor(0x0b1520, 1);

  camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(6, 5, 8);
  camera.lookAt(0, 0, 0);

  buildScene('ideal');
  animate3d();

  canvas.addEventListener('mousedown', e => { 
    isDragging=true; 
    prevMouse={x:e.clientX,y:e.clientY}; 
    autoRot=false; 
    document.getElementById('rotBtn').textContent='Auto-rotar: OFF'; 
  });
  window.addEventListener('mouseup', () => isDragging=false);
  canvas.addEventListener('mousemove', e => {
    if (!isDragging || !pivotGroup) return;
    const dx = (e.clientX - prevMouse.x) * 0.01;
    const dy = (e.clientY - prevMouse.y) * 0.01;
    pivotGroup.rotation.y += dx;
    pivotGroup.rotation.x += dy;
    prevMouse = {x:e.clientX, y:e.clientY};
  });
}

function buildScene(key) {
  if (scene3d) {
    while(scene3d.children.length > 0) scene3d.remove(scene3d.children[0]);
  } else {
    scene3d = new THREE.Scene();
  }

  const ambient = new THREE.AmbientLight(0xffffff, 0.6);
  scene3d.add(ambient);
  const dir = new THREE.DirectionalLight(0x00b4ff, 0.8);
  dir.position.set(5,5,5);
  scene3d.add(dir);

  pivotGroup = new THREE.Group();
  scene3d.add(pivotGroup);

  const data = scenes3d[key];
  const sz = 4;

  data.planes.forEach(p => {
    const norm = new THREE.Vector3(...p.normal).normalize();
    const dist = p.d / new THREE.Vector3(...p.normal).length();
    const geo = new THREE.PlaneGeometry(sz*2, sz*2, 1, 1);
    const mat = new THREE.MeshPhongMaterial({
      color: p.color, side: THREE.DoubleSide,
      transparent: true, opacity: p.opacity
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.lookAt(norm);
    mesh.position.copy(norm.multiplyScalar(Math.min(dist, 2.5)));
    pivotGroup.add(mesh);

    const edgeGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(sz*2, sz*2));
    const edgeMat = new THREE.LineBasicMaterial({ color: p.color, opacity: 0.8, transparent: true });
    const edges = new THREE.LineSegments(edgeGeo, edgeMat);
    edges.lookAt(new THREE.Vector3(...p.normal).normalize());
    edges.position.copy(new THREE.Vector3(...p.normal).normalize().multiplyScalar(Math.min(p.d / new THREE.Vector3(...p.normal).length(), 2.5)));
    pivotGroup.add(edges);
  });

  const sol = data.solution;
  const cx = (sol[0]-2)*0.6, cy = (sol[1]-2)*0.6, cz = (sol[2]-3)*0.6;
  
  // Esfera central (La posición del dron)
  const sphereGeo = new THREE.SphereGeometry(0.12, 16, 16);
  const sphereMat = new THREE.MeshPhongMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.8 });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  sphere.position.set(cx, cy, cz);
  pivotGroup.add(sphere);

  const ringGeo = new THREE.RingGeometry(0.18, 0.24, 32);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent:true, opacity:0.5 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.set(cx, cy, cz);
  pivotGroup.add(ring);

  const axisHelper = new THREE.AxesHelper(2.5);
  pivotGroup.add(axisHelper);
  const gridHelper = new THREE.GridHelper(6, 10, 0x1a3040, 0x0d2030);
  pivotGroup.add(gridHelper);
}

function animate3d() {
  animId = requestAnimationFrame(animate3d);
  if (autoRot && pivotGroup) pivotGroup.rotation.y += 0.005;
  renderer.render(scene3d, camera);
}

function setScene3d(key, btn) {
  buildScene(key);
  document.querySelectorAll('.ctrl-btn').forEach(b => { 
    if(['btn3d-ideal','btn3d-stress','btn3d-malc'].includes(b.id)) b.classList.remove('active'); 
  });
  btn.classList.add('active');
}

function toggleRotate() {
  autoRot = !autoRot;
  document.getElementById('rotBtn').textContent = 'Auto-rotar: ' + (autoRot ? 'ON' : 'OFF');
}

window.addEventListener('load', init3d);

window.addEventListener('resize', () => {
  if (!renderer) return;
  const c = document.getElementById('canvas3d');
  renderer.setSize(c.clientWidth, c.clientHeight);
  camera.aspect = c.clientWidth / c.clientHeight;
  camera.updateProjectionMatrix();
});



/* ─────────────────────────────
   MOTOR MATEMÁTICO EN VIVO
───────────────────────────── */

// Carga rápida de los escenarios de prueba
function cargarDatosPrueba(tipo) {
  const data = {
    ideal: { A:[[4,1,1],[1,5,2],[1,2,6]], b:[7,16,19], w:1.1 },
    stress: { A:[[400,10,5],[10,500,20],[5,20,300]], b:[1230,1050,935], w:1.15 },
    malc: { A:[[4,1,1],[1,5,2],[1.001,5.001,2.001]], b:[7,16,16.01], w:0.5 }
  };
  let s = data[tipo];
  document.getElementById('a00').value = s.A[0][0]; document.getElementById('a01').value = s.A[0][1]; document.getElementById('a02').value = s.A[0][2];
  document.getElementById('a10').value = s.A[1][0]; document.getElementById('a11').value = s.A[1][1]; document.getElementById('a12').value = s.A[1][2];
  document.getElementById('a20').value = s.A[2][0]; document.getElementById('a21').value = s.A[2][1]; document.getElementById('a22').value = s.A[2][2];
  document.getElementById('b0').value = s.b[0]; document.getElementById('b1').value = s.b[1]; document.getElementById('b2').value = s.b[2];
  document.getElementById('omega').value = s.w;
}

// Variables globales para el 3D interactivo
let sceneDyn, cameraDyn, rendererDyn, pivotDyn, animDynId;

function ejecutarSimulacion() {
  // 1. Leer los inputs de la página
  let A = [
    [parseFloat(document.getElementById('a00').value), parseFloat(document.getElementById('a01').value), parseFloat(document.getElementById('a02').value)],
    [parseFloat(document.getElementById('a10').value), parseFloat(document.getElementById('a11').value), parseFloat(document.getElementById('a12').value)],
    [parseFloat(document.getElementById('a20').value), parseFloat(document.getElementById('a21').value), parseFloat(document.getElementById('a22').value)]
  ];
  let b = [
    parseFloat(document.getElementById('b0').value),
    parseFloat(document.getElementById('b1').value),
    parseFloat(document.getElementById('b2').value)
  ];
  let omega = parseFloat(document.getElementById('omega').value);
  
  const MAX_ITER = 500;
  const TOL = 1e-6;

  // 2. Ejecutar los 5 Algoritmos Reales
  let resLU = resolverLU(A, b);
  let resJac = resolverIterativo(A, b, 'jacobi', 1.0, MAX_ITER, TOL);
  let resGS = resolverIterativo(A, b, 'gauss-seidel', 1.0, MAX_ITER, TOL);
  let resSOR = resolverIterativo(A, b, 'sor', omega, MAX_ITER, TOL);
  let resPCG = resolverPCG(A, b, MAX_ITER, TOL);

  let resultados = [
    { nombre: 'Factorización LU', res: resLU },
    { nombre: 'Jacobi', res: resJac },
    { nombre: 'Gauss-Seidel', res: resGS },
    { nombre: `SOR (ω=${omega})`, res: resSOR },
    { nombre: 'Gradiente Conj. Precond.', res: resPCG }
  ];

  // 3. Evaluar quién es el ganador
  let ganador = null;
  let minIter = Infinity;
  resultados.forEach(r => {
    if(r.res.estado === 'ok' && r.nombre !== 'Factorización LU') {
      if(r.res.iter < minIter) { minIter = r.res.iter; ganador = r.nombre; }
    }
  });

  // 4. Llenar la Tabla
  let tbody = document.getElementById('tbody-resultados');
  tbody.innerHTML = '';
  resultados.forEach(r => {
    let tr = document.createElement('tr');
    if (r.nombre === ganador) tr.className = 'fila-ganadora';
    
    let isError = r.res.estado === 'diverge';
    let xTxt = isError ? '∞' : r.res.x[0].toFixed(4);
    let yTxt = isError ? '∞' : r.res.x[1].toFixed(4);
    let zTxt = isError ? '∞' : r.res.x[2].toFixed(4);
    
    tr.innerHTML = `
      <td class="method-col">${r.nombre} ${r.nombre === ganador ? '🏆' : ''}</td>
      <td style="color:${isError?'var(--danger)':'var(--text)'}">${xTxt}</td>
      <td style="color:${isError?'var(--danger)':'var(--text)'}">${yTxt}</td>
      <td style="color:${isError?'var(--danger)':'var(--text)'}">${zTxt}</td>
      <td>${r.res.iter}</td>
      <td>${isError ? '+∞' : r.res.error.toExponential(2)}</td>
      <td class="${isError?'conv-no':'conv-yes'}">${isError ? '✗ Falla' : '✓ Éxito'}</td>
    `;
    tbody.appendChild(tr);
  });

  // 5. Análisis Táctico Dinámico
  let divGanador = document.getElementById('metodo-ganador');
  let divTexto = document.getElementById('reporte-texto');
  
  if (ganador) {
    divGanador.style.display = 'block';
    divGanador.innerHTML = `<strong>Algoritmo Óptimo:</strong> ${ganador} (convergencia en ${minIter} iteraciones).`;
    
    // Usamos el mejor resultado para interpretar
    let bestX = resultados.find(r=>r.nombre===ganador).res.x;
    divTexto.innerHTML = `Triangulación exitosa. Las señales convergen. <br><br>
    <strong>Posición estimada del sobreviviente:</strong><br>
    • Este: ${bestX[0].toFixed(2)} m<br>
    • Norte: ${bestX[1].toFixed(2)} m<br>
    • Altitud: ${bestX[2].toFixed(2)} m<br><br>
    Desplegando equipo de rescate a las coordenadas.`;
  } else {
    divGanador.style.display = 'block';
    divGanador.className = 'info-box danger';
    divGanador.innerHTML = `<strong>ALERTA CRÍTICA:</strong> Ningún método iterativo logró converger.`;
    divTexto.innerHTML = `El sistema está severamente mal condicionado (hiperplanos paralelos). El dron está recibiendo señales solapadas o contradictorias. <br><br>LU forzó un resultado matemático, pero es altamente inestable y no se puede confiar para una misión SAR en los Andes.`;
  }

  // 6. Actualizar el render 3D dinámico
  let solRef = ganador ? resultados.find(r=>r.nombre===ganador).res.x : resLU.x;
  renderizar3DDinamico(A, b, solRef);
}

/* --- A. Factorización LU (Eliminación Gaussiana) --- */
function resolverLU(A, b) {
  let n = 3; let x = [0,0,0];
  let mat = [[A[0][0],A[0][1],A[0][2],b[0]], [A[1][0],A[1][1],A[1][2],b[1]], [A[2][0],A[2][1],A[2][2],b[2]]];
  // Pivoteo y eliminación
  for(let i=0; i<n; i++) {
    let maxEl = Math.abs(mat[i][i]), maxRow = i;
    for(let k=i+1; k<n; k++) { if(Math.abs(mat[k][i]) > maxEl) { maxEl = Math.abs(mat[k][i]); maxRow = k; } }
    let tmp = mat[maxRow]; mat[maxRow] = mat[i]; mat[i] = tmp; // Swap
    if (Math.abs(mat[i][i]) < 1e-12) return {x:[0,0,0], iter:'-', error:1, estado:'diverge'}; // Singular
    for(let k=i+1; k<n; k++) {
      let c = -mat[k][i]/mat[i][i];
      for(let j=i; j<n+1; j++) { if(i===j) mat[k][j]=0; else mat[k][j] += c * mat[i][j]; }
    }
  }
  // Sustitución hacia atrás
  for(let i=n-1; i>=0; i--) {
    x[i] = mat[i][n]/mat[i][i];
    for(let k=i-1; k>=0; k--) mat[k][n] -= mat[k][i] * x[i];
  }
  return {x: x, iter: 'Directo', error: 0, estado: 'ok'};
}

/* --- B. Jacobi, Gauss-Seidel y SOR --- */
function resolverIterativo(A, b, metodo, omega, max_iter, tol) {
  let x = [0,0,0], x_old = [0,0,0];
  for(let iter=1; iter<=max_iter; iter++) {
    for(let i=0; i<3; i++) {
      let sum = 0;
      for(let j=0; j<3; j++) {
        if(i !== j) {
           sum += A[i][j] * (metodo==='jacobi' ? x_old[j] : x[j]);
        }
      }
      let calc = (b[i] - sum) / A[i][i];
      x[i] = (1 - omega)*x_old[i] + omega*calc;
    }
    
    // Calcular error
    let maxError = 0;
    for(let i=0; i<3; i++) {
      let res = b[i] - (A[i][0]*x[0] + A[i][1]*x[1] + A[i][2]*x[2]);
      if(Math.abs(res) > maxError) maxError = Math.abs(res);
    }
    
    if (isNaN(maxError) || !isFinite(maxError) || maxError > 1e10) return {x:[0,0,0], iter:max_iter, error:Infinity, estado:'diverge'};
    if (maxError < tol) return {x: [...x], iter: iter, error: maxError, estado: 'ok'};
    x_old = [...x];
  }
  return {x: x, iter: max_iter, error: 999, estado: 'diverge'};
}

/* --- C. Gradiente Conjugado Precondicionado (PCG) --- */
function resolverPCG(A, b, max_iter, tol) {
  let x = [0,0,0];
  let r = [...b]; // r_0 = b - Ax_0 (con x_0 = 0)
  // Precondicionador diagonal M = diag(A)
  let M_inv = [1/A[0][0], 1/A[1][1], 1/A[2][2]];
  let z = [M_inv[0]*r[0], M_inv[1]*r[1], M_inv[2]*r[2]];
  let p = [...z];
  
  for(let iter=1; iter<=max_iter; iter++) {
    let Ap = [
      A[0][0]*p[0] + A[0][1]*p[1] + A[0][2]*p[2],
      A[1][0]*p[0] + A[1][1]*p[1] + A[1][2]*p[2],
      A[2][0]*p[0] + A[2][1]*p[1] + A[2][2]*p[2]
    ];
    let r_dot_z = r[0]*z[0] + r[1]*z[1] + r[2]*z[2];
    let p_dot_Ap = p[0]*Ap[0] + p[1]*Ap[1] + p[2]*Ap[2];
    if (p_dot_Ap === 0) break;
    
    let alpha = r_dot_z / p_dot_Ap;
    for(let i=0; i<3; i++) x[i] += alpha * p[i];
    for(let i=0; i<3; i++) r[i] -= alpha * Ap[i];
    
    let maxError = Math.max(Math.abs(r[0]), Math.abs(r[1]), Math.abs(r[2]));
    if(maxError < tol) return {x: x, iter: iter, error: maxError, estado: 'ok'};
    
    let z_new = [M_inv[0]*r[0], M_inv[1]*r[1], M_inv[2]*r[2]];
    let r_dot_z_new = r[0]*z_new[0] + r[1]*z_new[1] + r[2]*z_new[2];
    let beta = r_dot_z_new / r_dot_z;
    for(let i=0; i<3; i++) p[i] = z_new[i] + beta * p[i];
    z = [...z_new];
  }
  return {x: x, iter: max_iter, error: 999, estado: 'diverge'};
}

/* ─────────────────────────────
   3D DINÁMICO
───────────────────────────── */
function renderizar3DDinamico(A, b, solucionRef) {
  const canvas = document.getElementById('canvas3d-dyn');
  if(!canvas) return;
  if(!rendererDyn) {
    rendererDyn = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    rendererDyn.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererDyn.setSize(canvas.clientWidth, canvas.clientHeight);
    cameraDyn = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    cameraDyn.position.set(6, 5, 8);
    cameraDyn.lookAt(0,0,0);
  }
  sceneDyn = new THREE.Scene();
  sceneDyn.add(new THREE.AmbientLight(0xffffff, 0.6));
  let dir = new THREE.DirectionalLight(0x00b4ff, 0.8);
  dir.position.set(5,5,5);
  sceneDyn.add(dir);

  pivotDyn = new THREE.Group();
  sceneDyn.add(pivotDyn);

  // Escalar los planos para que entren en la cámara
  const maxB = Math.max(Math.abs(b[0]), Math.abs(b[1]), Math.abs(b[2]), 1);
  const colores = [0x378ADD, 0xff6b35, 0x00ff9d];
  
  for(let i=0; i<3; i++) {
    let norm = new THREE.Vector3(A[i][0], A[i][1], A[i][2]);
    let len = norm.length();
    norm.normalize();
    let dist = (b[i] / len) / (maxB*0.05); // Escalamiento de visualización

    let geo = new THREE.PlaneGeometry(8, 8);
    let mat = new THREE.MeshPhongMaterial({ color: colores[i], side: THREE.DoubleSide, transparent: true, opacity: 0.35 });
    let mesh = new THREE.Mesh(geo, mat);
    mesh.lookAt(norm);
    mesh.position.copy(norm.multiplyScalar(Math.min(dist, 4)));
    pivotDyn.add(mesh);
  }

  // Graficar el dron/sobreviviente
  let cx = (solucionRef[0] / maxB)*20, cy = (solucionRef[1] / maxB)*20, cz = (solucionRef[2] / maxB)*20;
  if(cx > -5 && cx < 5 && isFinite(cx)) {
    let sphere = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), new THREE.MeshPhongMaterial({ color: 0xffffff, emissive: 0xffffff }));
    sphere.position.set(cx, cy, cz);
    pivotDyn.add(sphere);
  }

  pivotDyn.add(new THREE.AxesHelper(3));
  pivotDyn.add(new THREE.GridHelper(8, 10, 0x1a3040, 0x0d2030));

  if(!animDynId) {
    const loop = () => { animDynId = requestAnimationFrame(loop); pivotDyn.rotation.y += 0.003; rendererDyn.render(sceneDyn, cameraDyn); };
    loop();
  }
}