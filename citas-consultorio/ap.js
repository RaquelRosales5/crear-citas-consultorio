body {form = document.getElementById('form-cita');
  background: linear-gradient(120deg, #e0eafc, #cfdef3);
  font-family: 'Montserrat', Arial, sans-serif;dor');
  margin: 0; = document.getElementById('doctor');
  padding: 0;
}et citas = [];

.container {derCitas(filtro = '') {
  max-width: 540px; '';
  margin: 40px auto;as = citas.filter(cita =>
  background: #fff;oLowerCase().includes(filtro.toLowerCase()) ||
  border-radius: 16px;rCase().includes(filtro.toLowerCase())
  box-shadow: 0 8px 32px rgba(44, 62, 80, 0.15);
  padding: 32px 24px 16px 24px; 0) {
}   lista.innerHTML = '<li style="color:#888;text-align:center;">No hay citas agendadas.</li>';
    return;
header h1 {
  color: #1976d2;forEach((cita, idx) => {
  font-size: 2.2rem;ent.createElement('li');
  margin-bottom: 0;'cita-item';
  text-align: center;
}     <div class="cita-info">
        <strong>${cita.fecha} ${cita.hora}</strong><br>
.subtitle {iente: <b>${cita.paciente}</b><br>
  text-align: center;cita.doctor}</b><br>
  color: #555;: ${cita.motivo}
  margin-bottom: 24px;
  font-size: 1.1rem;ta-actions">
}       <button onclick="eliminarCita(${idx})">Eliminar</button>
      </div>
.form-section h2, .citas-section h2 {
  color: #1976d2;hild(li);
  margin-bottom: 12px;
  font-size: 1.3rem;
}
form.addEventListener('submit', function(e) {
.form-group {fault();
  margin-bottom: 14px;nt.getElementById('fecha').value;
  display: flex;ocument.getElementById('hora').value;
  flex-direction: column;nt.getElementById('paciente').value;
} const motivo = document.getElementById('motivo').value;
  const doctorValue = doctor.value;
label {
  font-weight: 600;a, hora, paciente, motivo, doctor: doctorValue });
  margin-bottom: 4px;r.value);
  color: #333;;
});

input[type="text"], input[type="date"], input[type="time"], select {
  padding: 8px;his.value);
  border-radius: 6px;
  border: 1px solid #b0bec5;
  font-size: 1rem;debe ser global para el onclick)
  background: #f7fafc;function(idx) {
  transition: border 0.2s;
} renderCitas(buscador.value);
};
input:focus, select:focus {
  border: 1.5px solid #1976d2;
  outline: none;}.btn-agendar {  background: #1976d2;  color: #fff;  border: none;  border-radius: 6px;  padding: 10px 0;  font-size: 1.1rem;  font-weight: bold;  cursor: pointer;  margin-top: 8px;  transition: background 0.2s;}.btn-agendar:hover {  background: #125ea7;}.citas-section {  margin-top: 32px;}#buscador {  width: 100%;  padding: 8px;  border-radius: 6px;  border: 1px solid #b0bec5;  margin-bottom: 18px;  font-size: 1rem;}ul#lista-citas {  list-style: none;  padding: 0;}.cita-item {  background: #f7fafc;  border-left: 5px solid #1976d2;  border-radius: 6px;  margin-bottom: 12px;  padding: 12px 16px;  display: flex;  justify-content: space-between;  align-items: center;  transition: box-shadow 0.2s;}.cita-item:hover {  box-shadow: 0 2px 8px rgba(44, 62, 80, 0.08);}.cita-info {  flex: 1;}.cita-actions button {  background: #e53935;  color: #fff;  border: none;  border-radius: 4px;  padding: 6px 10px;  margin-left: 8px;  cursor: pointer;  font-size: 0.95rem;  transition: background 0.2s;}.cita-actions button:hover {  background: #b71c1c;}footer {  text-align: center;  color: #888;  font-size: 0.95rem;  margin-top: 32px;}

const form = document.getElementById('form-cita');
const lista = document.getElementById('lista-citas');
const buscador = document.getElementById('buscador');
const doctor = document.getElementById('doctor');

let citas = [];

function renderCitas(filtro = '') {
  lista.innerHTML = '';
  const citasFiltradas = citas.filter(cita =>
    cita.paciente.toLowerCase().includes(filtro.toLowerCase()) ||
    cita.doctor.toLowerCase().includes(filtro.toLowerCase())
  );
  if (citasFiltradas.length === 0) {
    lista.innerHTML = '<li style="color:#888;text-align:center;">No hay citas agendadas.</li>';
    return;
  }
  citasFiltradas.forEach((cita, idx) => {
    const li = document.createElement('li');
    li.className = 'cita-item';
    li.innerHTML = `
      <div class="cita-info">
        <strong>${cita.fecha} ${cita.hora}</strong><br>
        Paciente: <b>${cita.paciente}</b><br>
        Doctor: <b>${cita.doctor}</b><br>
        Motivo: ${cita.motivo}
      </div>
      <div class="cita-actions">
        <button onclick="eliminarCita(${idx})">Eliminar</button>
      </div>
    `;
    lista.appendChild(li);
  });
}

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const fecha = document.getElementById('fecha').value;
  const hora = document.getElementById('hora').value;
  const paciente = document.getElementById('paciente').value;
  const motivo = document.getElementById('motivo').value;
  const doctorValue = doctor.value;

  citas.push({ fecha, hora, paciente, motivo, doctor: doctorValue });
  renderCitas(buscador.value);
  form.reset();
});

buscador.addEventListener('input', function() {
  renderCitas(this.value);
});

// Eliminar cita (debe ser global para el onclick)
window.eliminarCita = function(idx) {
  citas.splice(idx, 1);
  renderCitas(buscador.value);
};

// Inicializa la lista vacía
renderCitas();