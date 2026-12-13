/* Explicación de las capas del proyecto final (se muestra antes del árbol completo). Editada a mano. */
(() => {
  const caja = (capa, que, clases, color) =>
    `<div class="capa" style="--c:${color}"><b>${capa}</b><span>${que}</span><code>${clases}</code></div>`;
  const flecha = t => `<div class="capa-flecha">${t}</div>`;

  window.CAPAS = `
    <h3>¿Qué es una capa?</h3>
    <p>Es una carpeta con clases que tienen <b>un mismo tipo de trabajo</b>. Cada capa hace lo suyo y le pide el resto a otra. Piensa en una clínica: recepción atiende, el médico decide y el archivo guarda. Nadie hace los tres trabajos.</p>

    <h3>¿Por qué usar capas?</h3>
    <p>Todo podría ir en una sola clase con el menú, las reglas y el SQL mezclados. Funcionaría, pero cada cambio obligaría a revisar todo. Con capas:</p>
    <ul>
      <li><b>Encuentras las cosas:</b> si falla un mensaje, miras la vista; si falla una regla, el servicio; si falla el guardado, el DAO.</li>
      <li><b>Cambias una sin tocar las demás:</b> el proyecto puede guardar en memoria o en MySQL y las reglas de los servicios son las mismas.</li>
      <li><b>No repites reglas:</b> cualquier pantalla (consola, web o móvil) usaría los mismos servicios.</li>
      <li><b>Trabajan varias personas a la vez:</b> una hace el menú y otra la base de datos, si acuerdan las interfaces.</li>
    </ul>

    <h3>Cómo se conectan</h3>
    <div class="capas">
      ${caja("vista", "Habla con la persona: lee el teclado y muestra resultados.", "VistaConsola", "#1c7ed6")}
      ${flecha("▼ pide una acción")}
      ${caja("controlador", "Recibe la petición y decide a quién pasársela.", "ControladorMediSalud", "#7048e8")}
      ${flecha("▼ delega")}
      ${caja("service", "Aplica las reglas del negocio.", "ServicioCitas · ServicioPacientes · FachadaAgendamiento", "#e8590c")}
      ${flecha("▼ pide guardar o buscar")}
      ${caja("repository", "El contrato (interface): qué se puede guardar y buscar.", "RepositorioCitas · RepositorioPacientes", "#2f9e44")}
      ${flecha("▲ lo cumple (implements)")}
      ${caja("persistencia", "Cómo se guarda de verdad: aquí está el SQL.", "CitaDAO · PacienteDAO → MySQL", "#c2255c")}
    </div>
    <p><b>entity</b> (Paciente, Médico, Cita, Factura) son los datos que viajan entre las capas. Por eso casi todas la usan.</p>
    <p class="ayuda">Un atajo del código: la vista crea la estrategia de costo (general o especialista), que es de <code>service</code>, y se la pasa al controlador.</p>

    <h3>En qué se diferencian</h3>
    <div class="tabla-capas"><table>
      <thead><tr><th>Capa</th><th>Sí hace</th><th>No hace</th></tr></thead>
      <tbody>
        <tr><th>vista</th><td>Preguntar, leer, imprimir, mostrar errores.</td><td>No decide reglas ni escribe SQL.</td></tr>
        <tr><th>controlador</th><td>Coordinar una petición llamando a los servicios.</td><td>No lee el teclado ni imprime.</td></tr>
        <tr><th>service</th><td>Validar, calcular, buscar y cambiar estados.</td><td>No sabe si los datos van a MySQL o a memoria.</td></tr>
        <tr><th>repository</th><td>Declarar operaciones: <code>guardar</code>, <code>buscarPorCodigo</code>. Trae además versiones en memoria.</td><td>La interface no dice cómo ni dónde se guarda.</td></tr>
        <tr><th>persistencia</th><td>Cumplir el contrato con SQL (<code>jdbc</code>) o con archivos (<code>archivo</code>, que el programa final no usa).</td><td>No decide si una acción está permitida.</td></tr>
        <tr><th>entity</th><td>Guardar sus datos y cuidar sus propias reglas: una edad no puede ser negativa.</td><td>No sabe de menús ni de bases de datos.</td></tr>
      </tbody>
    </table></div>
    <p><b>Carpetas de apoyo:</b> <code>exception</code> (errores con nombre propio), <code>notificacion</code> (avisos en otro hilo) y <code>util</code> (el contador de avisos). <code>Principal</code> no es una capa: crea los objetos y los une.</p>

    <h3>La unión: por el constructor</h3>
    <p>Una capa no crea a la de abajo: <b>la recibe</b>. El servicio pide una interface y <code>Principal</code> decide qué clase real entregarle.</p>
    <pre>// ServicioPacientes solo conoce el contrato
public ServicioPacientes(RepositorioPacientes repositorioPacientes) { ... }

// Principal elige quién lo cumple y une las piezas
PacienteDAO pacienteDAO = new PacienteDAO();
ServicioPacientes servicioPacientes = new ServicioPacientes(pacienteDAO);</pre>
    <p class="ayuda">Esto es la <b>inversión de dependencias</b>: cambiar MySQL por memoria es cambiar lo que se entrega en <code>Principal</code>, no el servicio. En la Mejora 1, <code>PacienteDAO</code> pasa a recibir también su propio repositorio.</p>

    <h3>Un viaje completo: opción 3, «Agendar cita»</h3>
    <ol>
      <li><b>vista:</b> <code>VistaConsola</code> pide los códigos y la fecha.</li>
      <li><b>controlador:</b> <code>agendarCita</code> pasa la petición a la fachada.</li>
      <li><b>service:</b> <code>FachadaAgendamiento</code> busca paciente y médico, y <code>ServicioCitas</code> crea la cita.</li>
      <li><b>repository:</b> el servicio llama a <code>guardar(cita)</code> en <code>RepositorioCitas</code>.</li>
      <li><b>persistencia:</b> se ejecuta <code>CitaDAO.guardar</code>, que hace el <code>INSERT</code> en MySQL.</li>
      <li><b>de vuelta:</b> la cita sube hasta la vista, que la imprime. Si un código no existe, sube una excepción y la vista muestra el mensaje.</li>
    </ol>
    <p class="ayuda">La regla: las órdenes van hacia abajo y las respuestas vuelven hacia arriba. Un DAO nunca llama al menú.</p>

    <h3>El árbol</h3>`;

  window.CAPAS_MINI = `
    <h3>¿Qué es una capa y por qué usarla?</h3>
    <p>Es una carpeta con clases que hacen <b>un mismo tipo de trabajo</b>. Cada una hace lo suyo y le pide el resto a otra. Así encuentras rápido un error, cambias una parte (memoria por MySQL) sin tocar las demás y no repites reglas.</p>

    <h3>Cómo se conectan</h3>
    <div class="capas">
      ${caja("vista", "Habla con la persona: lee el teclado y muestra resultados.", "VistaConsola", "#1c7ed6")}
      ${flecha("▼ pide una acción")}
      ${caja("controlador", "Recibe la petición.", "ControladorTienda", "#7048e8")}
      ${flecha("▼ delega")}
      ${caja("service", "Aplica las reglas: CRUD y vender.", "ServicioProductos", "#e8590c")}
      ${flecha("▼ pide guardar o buscar")}
      ${caja("repository", "El contrato (interface).", "RepositorioProductos", "#2f9e44")}
      ${flecha("▲ lo cumplen (implements)")}
      ${caja("memoria o persistencia", "Cómo se guarda: en un Map o en MySQL.", "RepositorioProductosMemoria · ProductoDAO", "#c2255c")}
    </div>
    <p><b>entity</b> (<code>Producto</code>) es el dato que viaja entre las capas y <b>exception</b>, los errores con nombre propio.</p>

    <h3>En qué se diferencian</h3>
    <div class="tabla-capas"><table>
      <thead><tr><th>Capa</th><th>Sí hace</th><th>No hace</th></tr></thead>
      <tbody>
        <tr><th>vista</th><td>Preguntar, leer, imprimir, mostrar errores.</td><td>No decide reglas ni escribe SQL.</td></tr>
        <tr><th>controlador</th><td>Coordinar una petición.</td><td>No lee el teclado ni imprime.</td></tr>
        <tr><th>service</th><td>Validar, calcular, cambiar el stock.</td><td>No sabe si hay MySQL o memoria.</td></tr>
        <tr><th>repository</th><td>Declarar qué se puede guardar y buscar.</td><td>La interface no dice cómo.</td></tr>
        <tr><th>persistencia</th><td>Cumplir el contrato con SQL.</td><td>No decide si una venta está permitida.</td></tr>
        <tr><th>entity</th><td>Cuidar sus propios datos: el stock no es negativo.</td><td>No sabe de menús ni de bases de datos.</td></tr>
      </tbody>
    </table></div>

    <h3>La unión: por el constructor</h3>
    <p>Una capa no crea a la de abajo: <b>la recibe</b>. <code>Principal</code> decide quién cumple el contrato.</p>
    <pre>RepositorioProductos repositorio = new RepositorioProductosMemoria();  // paso 6
// RepositorioProductos repositorio = new ProductoDAO();              // paso 8: MySQL
ServicioProductos servicio = new ServicioProductos(repositorio);
ControladorTienda controlador = new ControladorTienda(servicio);
new VistaConsola(controlador).mostrarMenu();</pre>

    <h3>Un viaje completo: «Vender»</h3>
    <ol>
      <li><b>vista:</b> pide el código y la cantidad.</li>
      <li><b>controlador:</b> llama a <code>vender</code>.</li>
      <li><b>service:</b> busca el producto, comprueba el stock y lo descuenta.</li>
      <li><b>repository:</b> el servicio llama a <code>actualizar(producto)</code>.</li>
      <li><b>persistencia:</b> <code>ProductoDAO</code> hace el <code>UPDATE</code>.</li>
      <li><b>de vuelta:</b> el total sube hasta la vista. Si falta stock, sube una excepción y la vista muestra el mensaje.</li>
    </ol>

    <h3>El árbol</h3>`;
})();
