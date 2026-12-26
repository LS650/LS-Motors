'use strict';

// Contenido comercial conservado de lsmotors.ec. Confirmar su vigencia al publicar.
const commonServices = [
  'Cambio de aceite 5W30 o 10W30',
  '1 galón de aceite + 1 filtro de aceite metálico',
  'Filtro de aire de motor',
  'Filtro de cabina',
  'ABC de frenos',
  'Revisión de puntos de seguridad',
  'Rotación de neumáticos'
];
const engineServices = ['ABC de motor', 'Limpieza de inyectores', 'Cambio de microfiltros'];
const fluidServices = ['Reemplazo de bujías', 'Cambio de líquido refrigerante', 'Cambio de líquido de frenos', 'Cambio de aceite de caja manual'];
const plans = [
  {id:'essential',name:'LS Essential',category:'Esencial',price:'99.99',description:'Mantenimiento esencial para el motor, los frenos y los puntos básicos de seguridad de tu auto.',services:[...commonServices,'Limpieza de cuerpo de aceleración']},
  {id:'plus',name:'LS Plus Frenos',category:'Frenos',price:'149.99',description:'Mantenimiento preventivo con atención adicional a los discos y las pastillas delanteras.',services:[...commonServices,'Limpieza de cuerpo de aceleración','Rectificado de discos delanteros','Cambio de pastillas delanteras']},
  {id:'pro',name:'LS Pro Motor & Frenos',category:'Motor',price:'139.99',description:'Un combo enfocado en el mantenimiento del motor, la inyección y el sistema de frenos.',services:[...commonServices,...engineServices]},
  {id:'performance',name:'LS Performance',category:'Motor y frenos',price:'199.99',description:'Mantenimiento de motor e inyección, reemplazo de bujías y servicio adicional en los frenos delanteros.',services:[...commonServices,...engineServices,'Reemplazo de bujías','Rectificado de discos delanteros','Cambio de pastillas delanteras']},
  {id:'premium',name:'LS Premium Integral',category:'Integral',price:'264.99',description:'Cuidado de motor y frenos con cambio de bujías y fluidos, incluida la caja manual.',services:[...commonServices,...engineServices,...fluidServices]},
  {id:'elite',name:'LS Elite Full Service',category:'Integral',price:'314.99',description:'El combo más completo de LS MOTORS: motor, frenos, fluidos y limpieza del sistema catalítico.',services:[...commonServices,...engineServices,...fluidServices,'Limpieza y descarbonización catalítica']}
];
const products = [
  {name:'Aceite Ravenol',image:'ravenol-oficial.webp',featured:true,description:'Ahora trabajamos con Ravenol. Consulta el lubricante y la especificación para tu vehículo.'},
  {name:'Aceite Mannol',image:'aceite_mannol.png',description:'Lubricantes para el mantenimiento del motor. Consulta la especificación para tu auto.'},
  {name:'Aceite Wolver',image:'wolver-oficial.jpg',description:'Opciones de lubricación para diferentes aplicaciones y necesidades de mantenimiento.'},
  {name:'Aceite Liqui Moly',image:'liquimoly-oficial.png',description:'Lubricantes para el cuidado del motor. Te orientamos sobre su aplicación.'},
  {name:'Filtros de aceite y aire',image:'filtros_alto_rendimiento.jpg',description:'Filtros para el mantenimiento. Consulta disponibilidad según marca y modelo.'},
  {name:'Aditivos',image:'aditivos.png',description:'Consulta los tratamientos disponibles para el mantenimiento de tu vehículo.'},
  {name:'Refrigerantes',image:'refrigerantes.png',description:'Fluidos para el sistema de refrigeración. Verifica la compatibilidad con un asesor.'},
  {name:'Componentes de freno',image:'pastillas_discos_freno.png',description:'Pastillas, zapatas y discos. Consulta la referencia que necesita tu auto.'},
  {name:'Limpiaparabrisas',image:'limpiaparabrisas.jpg',description:'Plumillas y opciones de recambio para cuidar la visibilidad al conducir.'},
  {name:'Aceites de transmisión',image:'aceites_transmision.png',description:'Fluidos para cajas manuales y automáticas según la aplicación del vehículo.'},
  {name:'Iluminación',image:'iluminacion-bosch-oficial.jpg',description:'Consulta focos y opciones de iluminación compatibles con tu auto.'}
];

function whatsappUrl(message,business='lsmotors') {
  const phone=business==='govals'?'593989565619':'593963014177';
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

const selector = document.getElementById('planes-selector');
plans.forEach((plan,index) => {
  const label = document.createElement('label');
  label.className = 'plan-option';
  label.innerHTML = `<input type="radio" name="combo" value="${plan.id}" ${index===0?'checked':''} aria-controls="plan-nombre plan-incluye"><div class="plan-option-content"><span>${plan.category.toUpperCase()}</span><h3>${plan.name}</h3><p>Desde <strong>$${plan.price}</strong></p></div>`;
  label.querySelector('input').addEventListener('change',()=>selectPlan(plan));
  selector.append(label);
});

function selectPlan(plan) {
  document.getElementById('plan-nombre').textContent = plan.name;
  document.getElementById('plan-categoria').textContent = plan.category;
  document.getElementById('plan-descripcion').textContent = plan.description;
  document.getElementById('plan-precio').textContent = `$${plan.price}`;
  const included = document.getElementById('plan-incluye');
  included.replaceChildren(...plan.services.map(service=>{
    const item = document.createElement('li');
    item.textContent = service;
    return item;
  }));
  document.getElementById('plan-consultar').href = whatsappUrl(`Hola, quiero consultar el combo ${plan.name}, publicado desde $${plan.price}. Me gustaría confirmar la aplicación para mi vehículo, las condiciones y el precio final.`);
  document.getElementById('plan-anuncio').textContent = `${plan.name}: ${plan.services.length} inclusiones. Desde $${plan.price}.`;
}
selectPlan(plans[0]);

// Comparación explícita: los combos integrales no se presentan como acumulativos.
const comparisonTable = document.getElementById('comparacion-tabla');
const comparisonHead = document.createElement('thead');
comparisonHead.innerHTML = `<tr><th scope="col">Servicios incluidos</th>${plans.map(plan=>`<th scope="col">${plan.name}<strong>Desde $${plan.price}</strong></th>`).join('')}</tr>`;
comparisonTable.append(comparisonHead);
const comparisonBody = document.createElement('tbody');
const serviceList = [...new Set(plans.flatMap(plan=>plan.services))];
serviceList.forEach(service=>{
  const row = document.createElement('tr');
  const heading = document.createElement('th');
  heading.scope = 'row';
  heading.textContent = service;
  row.append(heading);
  plans.forEach(plan=>{
    const cell = document.createElement('td');
    const included = plan.services.includes(service);
    cell.className = included?'included':'not-included';
    cell.textContent = included?'Sí':'No';
    row.append(cell);
  });
  comparisonBody.append(row);
});
comparisonTable.append(comparisonBody);
const comparisonFoot = document.createElement('tfoot');
comparisonFoot.innerHTML = '<tr><td colspan="7">Aplican términos y condiciones. Confirma compatibilidad, disponibilidad y valor final con un asesor de LS MOTORS.</td></tr>';
comparisonTable.append(comparisonFoot);
const compareDialog = document.getElementById('comparacion');
document.getElementById('comparar-planes').addEventListener('click',()=>compareDialog.showModal());
document.getElementById('cerrar-comparacion').addEventListener('click',()=>compareDialog.close());
compareDialog.addEventListener('click',event=>{
  if (event.target!==compareDialog) return;
  const bounds = compareDialog.getBoundingClientRect();
  if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)compareDialog.close();
});

const productGrid = document.getElementById('productos-grid');
products.forEach((product,index)=>{
  const article = document.createElement('article');
  article.className = 'product-card';
  article.hidden = index>=4;
  article.dataset.extra = String(index>=4);
  const image = document.createElement('img');
  image.src = `img/${product.image}`;
  image.alt = product.name;
  image.loading = 'lazy';
  image.width = 240;
  image.height = 170;
  const heading = document.createElement('h3');
  heading.textContent = product.name;
  const text = document.createElement('p');
  text.textContent = product.description;
  const link = document.createElement('a');
  link.className = 'text-link';
  link.textContent = 'Consultar producto';
  link.href = whatsappUrl(`Hola, me gustaría consultar ${product.name}. Quiero confirmar la compatibilidad con mi vehículo, la disponibilidad y el precio.`);
  link.target = '_blank';
  link.rel = 'noopener';
  link.setAttribute('aria-label',`Consultar ${product.name} por WhatsApp`);
  article.append(image,heading,text,link);
  if(product.featured){
    article.classList.add('product-card-featured');
    const badge=document.createElement('span');
    badge.className='product-badge';
    badge.textContent='Ahora en LS MOTORS';
    article.insertBefore(badge,heading);
  }
  productGrid.append(article);
});
document.getElementById('ver-productos').addEventListener('click',event=>{
  const button = event.currentTarget;
  const expanded = button.getAttribute('aria-expanded')!=='true';
  productGrid.querySelectorAll('[data-extra="true"]').forEach(card=>{card.hidden=!expanded;});
  button.setAttribute('aria-expanded',String(expanded));
  button.textContent = expanded?'Mostrar menos productos':'Ver todos los productos';
  if(!expanded)productGrid.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
});

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navegacion');
function closeMenu() {
  navigation.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded','false');
  menuToggle.setAttribute('aria-label','Abrir menú');
}
menuToggle.addEventListener('click',()=>{
  const open = menuToggle.getAttribute('aria-expanded')!=='true';
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
  navigation.classList.toggle('is-open',open);
});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener('click',event=>{
  if(!event.target.closest('.header'))closeMenu();
});
window.matchMedia('(min-width: 1001px)').addEventListener('change',event=>{if(event.matches)closeMenu();});

if('IntersectionObserver' in window){
  const navLinks = Array.from(navigation.querySelectorAll('a:not(.button)'));
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      navLinks.forEach(link=>{
        const active = link.hash===`#${entry.target.id}`;
        link.classList.toggle('active',active);
        if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
      });
    });
  },{rootMargin:'-15% 0px -60% 0px',threshold:0});
  document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));
}

const dateInput = document.getElementById('cita-fecha');
const today = new Date();
const todayDate = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
dateInput.min = todayDate;
document.getElementById('anio-actual').textContent = String(today.getFullYear());
const serviceSelect = document.getElementById('cita-servicio');
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{
  serviceSelect.value=link.dataset.service;
  document.getElementById('solicitud-preview').hidden=true;
}));
const appointmentForm = document.getElementById('cita-form');
appointmentForm.querySelectorAll('input[required]').forEach(input=>{
  input.addEventListener('input',()=>input.setCustomValidity(''));
});
appointmentForm.addEventListener('input',()=>{document.getElementById('solicitud-preview').hidden=true;});
appointmentForm.addEventListener('submit',event=>{
  event.preventDefault();
  appointmentForm.querySelectorAll('input[required]').forEach(input=>{
    input.setCustomValidity(input.value.trim()?'':'Completa este campo con un nombre o vehículo válido.');
  });
  if(!appointmentForm.reportValidity())return;
  const data = new FormData(appointmentForm);
  const forGovals = String(data.get('servicio')).startsWith('GOVALS FILMS:');
  const message = [
    forGovals?'Hola, quiero solicitar un servicio de GOVALS FILMS.':'Hola, quiero solicitar una cita en LS MOTORS.',
    '',
    `Nombre: ${String(data.get('nombre')).trim()}`,
    `Vehículo: ${String(data.get('vehiculo')).trim()}`,
    `Servicio: ${data.get('servicio')}`,
  ];
  if(data.get('fecha')){
    const [year,month,day] = String(data.get('fecha')).split('-');
    message.push(`Fecha preferida: ${day}/${month}/${year}`);
  }
  const detail = String(data.get('detalle')||'').trim();
  if(detail)message.push(`Información adicional: ${detail}`);
  message.push('','Quedo pendiente de confirmar disponibilidad, fecha y horario con un asesor.');
  const text = message.join('\n');
  document.getElementById('solicitud-texto').textContent=text;
  document.getElementById('solicitud-whatsapp').href=whatsappUrl(text,forGovals?'govals':'lsmotors');
  document.getElementById('solicitud-destino').textContent=forGovals?'Tu consulta se abrirá con GOVALS FILMS: 098 956 5619.':'Tu consulta se abrirá con LS MOTORS: 096 301 4177.';
  const preview = document.getElementById('solicitud-preview');
  preview.hidden=false;
  preview.focus({preventScroll:true});
  preview.scrollIntoView({block:'nearest',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
});
