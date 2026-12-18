// Filtros de correspondencia. Cargar después de codigoCarga.js.
(() => {
    "use strict";

    function iniciarFiltrosRevision() {
        const tabla = document.querySelector("#principal .capturaDeDatos");
        if (!tabla || tabla.dataset.filtrosRevision === "true") return;

        const cuerpo = tabla.tBodies[0];
        const encabezados = Array.from(tabla.tHead?.rows[1]?.cells || []);
        if (!cuerpo || !encabezados.length) return;
        tabla.dataset.filtrosRevision = "true";

        const filtros = new Map();
        const botones = new Map();
        let menuActual = null;
        let botonActual = null;

        const filas = () => Array.from(cuerpo.rows)
            .filter(fila => !fila.classList.contains("ejemplo"));

        const normalizar = texto => String(texto ?? "")
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .toLocaleLowerCase("es").trim();

        function obtenerValorCelda(fila, indice) {
            const celda = fila.cells[indice];
            if (!celda) return "";

            // Anexos generales: comprobar la carpeta guardada, no el texto del drop.
            const urlCarpeta = celda.querySelector('[name^="urlCarpetaR"]');
            if (urlCarpeta) {
                return urlCarpeta.value.trim() || celda.querySelector("a[href]")
                    ? "Con carpeta" : "Sin carpeta";
            }

            // Archivos de respuesta: comprobar el enlace guardado, no el input file.
            if (celda.querySelector('input[type="file"]')) {
                return celda.querySelector("a.enlaceArchivoGuardado[href], a[href]")
                    ? "Con archivo" : "Sin archivo";
            }

            const campo = celda.querySelector("input, textarea, select");
            if (!campo) return celda.textContent.trim();
            if (campo.type === "checkbox") return campo.checked ? "Sí" : "No";
            if (campo.tagName === "SELECT") {
                return campo.value ? campo.selectedOptions[0]?.textContent.trim() || "" : "";
            }
            return String(campo.value ?? "").trim();
        }

        const barra = document.createElement("div");
        barra.className = "revision-barra-filtros";
        const contador = document.createElement("span");
        contador.setAttribute("aria-live", "polite");
        const limpiarTodos = document.createElement("button");
        limpiarTodos.type = "button";
        limpiarTodos.textContent = "Limpiar filtros";
        barra.append(contador, limpiarTodos);
        (tabla.closest(".tabla-scroll") || tabla).before(barra);

        function aplicarFiltros() {
            const registros = filas();
            let visibles = 0;
            registros.forEach(fila => {
                const mostrar = Array.from(filtros).every(([indice, valores]) =>
                    valores.has(obtenerValorCelda(fila, indice))
                );
                fila.classList.toggle("revision-fila-filtrada", !mostrar);
                if (mostrar) visibles++;
            });
            for (const [indice, boton] of botones) {
                const activo = filtros.has(indice);
                boton.classList.toggle("revision-filtro-activo", activo);
                boton.setAttribute("aria-pressed", String(activo));
            }
            contador.textContent = `${visibles} de ${registros.length} registros`;
            limpiarTodos.disabled = filtros.size === 0;
        }

        function cerrarMenu() {
            menuActual?.remove();
            botonActual?.setAttribute("aria-expanded", "false");
            menuActual = null;
            botonActual = null;
        }

        function abrirMenu(indice, boton, titulo) {
            const mismo = botonActual === boton;
            cerrarMenu();
            if (mismo) return;

            const valores = [...new Set(filas().map(fila =>
                obtenerValorCelda(fila, indice)
            ))].sort((a, b) => {
                if (a === "") return b === "" ? 0 : 1;
                if (b === "") return -1;
                return a.localeCompare(b, "es", { numeric: true });
            });

            const filtro = filtros.get(indice);
            const seleccionados = new Set(valores.filter(v => !filtro || filtro.has(v)));
            const menu = document.createElement("div");
            menu.className = "revision-menu-filtro";
            menu.setAttribute("role", "dialog");
            menu.setAttribute("aria-label", `Filtro de ${titulo}`);
            menu.innerHTML = `
                <strong class="revision-titulo-filtro"></strong>
                <input type="search" class="revision-buscar-filtro" placeholder="Buscar..." aria-label="Buscar valores">
                <label class="revision-seleccionar-todo">
                    <input type="checkbox"> Seleccionar todo
                </label>
                <div class="revision-lista-filtro"></div>
                <div class="revision-acciones-filtro">
                    <button type="button" class="revision-limpiar-columna">Limpiar</button>
                    <button type="button" class="revision-aplicar-filtro">Aplicar</button>
                </div>`;
            menu.querySelector(".revision-titulo-filtro").textContent = titulo;

            const lista = menu.querySelector(".revision-lista-filtro");
            const buscar = menu.querySelector(".revision-buscar-filtro");
            const todos = menu.querySelector(".revision-seleccionar-todo input");
            const opciones = [];

            function actualizarTodos() {
                todos.checked = valores.length > 0 && seleccionados.size === valores.length;
                todos.indeterminate = seleccionados.size > 0 && seleccionados.size < valores.length;
                todos.disabled = valores.length === 0;
            }

            for (const valor of valores) {
                const label = document.createElement("label");
                const check = document.createElement("input");
                const texto = valor === "" ? "(Vacíos)" : valor;
                label.className = "revision-item-filtro";
                check.type = "checkbox";
                check.checked = seleccionados.has(valor);
                label.append(check, document.createTextNode(texto));
                check.addEventListener("change", () => {
                    if (check.checked) seleccionados.add(valor);
                    else seleccionados.delete(valor);
                    actualizarTodos();
                });
                opciones.push({ label, check, valor, texto });
                lista.appendChild(label);
            }

            if (!valores.length) lista.textContent = "No hay registros.";

            actualizarTodos();

            todos.addEventListener("change", () => {
                seleccionados.clear();
                for (const opcion of opciones) {
                    opcion.check.checked = todos.checked;
                    if (todos.checked) seleccionados.add(opcion.valor);
                }
                actualizarTodos();
            });

            buscar.addEventListener("input", () => {
                const consulta = normalizar(buscar.value);
                for (const opcion of opciones) {
                    opcion.label.hidden = !normalizar(opcion.texto).includes(consulta);
                }
            });

            menu.querySelector(".revision-aplicar-filtro").addEventListener("click", () => {
                if (seleccionados.size === valores.length) filtros.delete(indice);
                else filtros.set(indice, new Set(seleccionados));
                aplicarFiltros();
                cerrarMenu();
                boton.focus({ preventScroll: true });
            });

            menu.querySelector(".revision-limpiar-columna").addEventListener("click", () => {
                filtros.delete(indice);
                aplicarFiltros();
                cerrarMenu();
                boton.focus({ preventScroll: true });
            });

            document.body.appendChild(menu);
            menuActual = menu;
            botonActual = boton;
            boton.setAttribute("aria-expanded", "true");

            // Fuera del contenedor con overflow para que el menú no quede cortado.
            const rect = boton.getBoundingClientRect();
            const ancho = menu.offsetWidth;
            const alto = menu.offsetHeight;
            const izquierda = Math.max(8, Math.min(rect.right - ancho, innerWidth - ancho - 8));
            const arriba = rect.bottom + 6 + alto <= innerHeight - 8
                ? rect.bottom + 6
                : Math.max(8, rect.top - alto - 6);
            menu.style.left = `${izquierda}px`;
            menu.style.top = `${arriba}px`;
            buscar.focus({ preventScroll: true });
        }

        encabezados.forEach((th, indice) => {
            const titulo = th.textContent.trim().replace(/\s+/g, " ");
            if (!titulo) return;
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "revision-boton-filtro";
            boton.textContent = "▾";
            boton.title = `Filtrar: ${titulo}`;
            boton.setAttribute("aria-label", `Filtrar: ${titulo}`);
            boton.setAttribute("aria-haspopup", "dialog");
            boton.setAttribute("aria-expanded", "false");
            boton.setAttribute("aria-pressed", "false");
            boton.addEventListener("click", () => abrirMenu(indice, boton, titulo));
            th.appendChild(boton);
            botones.set(indice, boton);
        });

        limpiarTodos.addEventListener("click", () => {
            filtros.clear();
            cerrarMenu();
            aplicarFiltros();
        });

        document.addEventListener("pointerdown", e => {
            if (menuActual && !menuActual.contains(e.target) && !botonActual.contains(e.target)) {
                cerrarMenu();
            }
        });

        document.addEventListener("keydown", e => {
            if (e.key === "Escape" && menuActual) {
                const boton = botonActual;
                cerrarMenu();
                boton?.focus({ preventScroll: true });
            }
        });

        window.addEventListener("resize", cerrarMenu);
        window.addEventListener("scroll", e => {
            if (menuActual && !menuActual.contains(e.target instanceof Node ? e.target : null)) cerrarMenu();
        }, true);

        // Se recalculan valores al editar; no se generan peticiones al servidor.
        cuerpo.addEventListener("change", aplicarFiltros);

        // restaurarTabla() reconstruye el tbody después del inicio de sesión.
        // En una nueva carga, los filtros antiguos no deben ocultar registros.
        const observador = new MutationObserver(cambios => {
            if (cambios.some(c => c.type === "childList" && c.target === cuerpo)) {
                filtros.clear();
                cerrarMenu();
                aplicarFiltros();
                return;
            }
            // Un enlace se añade después de que el servidor confirma un archivo.
            if (filtros.size && cambios.some(c =>
                c.type === "attributes" ||
                [...c.addedNodes, ...c.removedNodes].some(n =>
                    n.nodeType === 1 && (n.matches("a") || n.querySelector("a"))
                )
            )) aplicarFiltros();
        });
        observador.observe(cuerpo, {
            childList: true, subtree: true,
            attributes: true, attributeFilter: ["href"]
        });

        aplicarFiltros();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarFiltrosRevision, { once: true });
    } else {
        iniciarFiltrosRevision();
    }
})();
