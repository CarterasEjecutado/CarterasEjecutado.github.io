const form = document.getElementById("formRevision" );

 // const aviso = document.getElementById("aviso");   

let urlAnexosActuales={};
let nombresAnexosActuales = {};
let esCorreccion;
let data = null;
let sesion = null;

const camposGeneralesEditables = new Set([
    "folio",
    "fechaRecepcion",
    "tipoDocumento",
    "correspondencia",
    "fechaFolio",
    "remitente",
    "dirigidoA",
    "asunto",
    "fechaLimite",
    "fechaTurnado",
    "medioTurnado",
    "instruccion",
    "archivadoEn"
]);



//
//v1 
// const direccionEnlace="https://script.google.com/macros/s/AKfycbyc-hYSXKTjRN_I9lLpPHFzmsRo40ypzObsD1MvNvLwLjoHFpkAXXeodvCG-CqPacmEeA/exec";
   const direccionEnlace="https://script.google.com/macros/s/AKfycbyc-hYSXKTjRN_I9lLpPHFzmsRo40ypzObsD1MvNvLwLjoHFpkAXXeodvCG-CqPacmEeA/exec";


 const aviso = document.getElementById("aviso");

const tbody  = document.getElementById("tablaBody");


function obtenerNumeroFila() {

    const filas =
        document.querySelectorAll(
            "#tablaBody tr:not(.ejemplo)"
        );

    return filas.length + 1;
}

function agregarFila(numeroFila){

    const tbody = document.getElementById("tablaBody");
    const i = Number(numeroFila);
    if (!Number.isInteger(i) || i < 2) {
        throw new Error("Número de fila inválido: " + numeroFila);
    }

    
    
    const fila = document.createElement("tr");
    fila.dataset.filaHoja = i;


    fila.innerHTML = `
                           <td><input type="text" name="noTurnadoR${i}" id="noTurnadoR${i}" readonly data-original="noTurnado" data-fila="${i}"></td>                    
         
                           <td>
                           <input type="text" name="folioR${i}"  id="folioR${i}" readonly>
                             </td>
                        

                            <td>
                            <input type="date" name="fechaRecepcionR${i}" id="fechaRecepcionR${i}" readonly>
                            </td>
                           
                     <td>
                            <input type="text" name="tipoDocumentoR${i}" id="tipoDocumentoR${i}" readonly>
                     </td>
                     
                     

                     <td>
                                <textarea name="correspondenciaR${i}" id="correspondenciaR${i}" readonly></textarea>
                       </td>
                                      
                       <td>
                                      <input type="date" name="fechaFolioR${i}" id="fechaFolioR${i}" readonly>
                       </td>
                                      
                        <td>
                                      <textarea name="noOficioR${i}" id="noOficioR${i}" readonly></textarea>

                        </td>   
                      
                        <td>
                                    <textarea name="remitenteR${i}" id="remitenteR${i}" readonly></textarea>

                       </td>     

                        <td>
                             
                                   <textarea name="dirigidoAR${i}" id="dirigidoAR${i}" readonly></textarea>

                        </td>
                         
                        <td> 
                                <input
                                       name="nombreCarpetaR${i}"
                                       id="nombreCarpetaR${i}"
                                       class="input_tabla paso"
                                       aria-label="Nombre de la Carpeta"
                                       readonly
                                 >
                                <div class="contenedorArchivo">

                                

                                     <span 
                                             id="nombreaArchivoR${i}" 
                                             class="nombreArchivo"
                                             readonly
                                     ></span>
                


                                     <textarea
                                           id="urlCarpetaR${i}"
                                           name="urlCarpetaR${i}"
                                           class="auto-expand input_tabla paso"
                                           rows="1"
                                           readonly                
                                           style="resize:none;"
                                           aria-label="Url de la carpeta de Anexos"
                                     > </textarea>  

                                </div>
                                <div class="dropAnexosRevision"
                                            data-fila="${i}"
                                           hidden>
                                           Arrastra archivos o carpetas aquí 
                                </div>


                        </td>  
                                   


                    <td>

                         <textarea  name="asuntoR${i}" id="asuntoR${i}" readonly></textarea>
                    </td>
                     
                    
                    <td>
                             <input type="date"  name="fechaLimiteR${i}"  id="fechaLimiteR${i}" readonly>

                     </td>     
                     
                
                    <td >
                     <textarea 
                     readonly 
                     class=" "
                     name="turnadoAR${i}"
                     id="turnadoAR${i}"
                     readonly
                     ></textarea>
                    </td>



                      <td>
                                     <input type="date" name="fechaTurnadoR${i}" id="fechaTurnadoR${i}" readonly>

                      </td>

                    
                    
                        <td> 
                            <textarea class="label_table" type="text" name="medioTurnadoR${i}" id="medioTurnadoR${i}" readonly></textarea>
                       </td>     
                        <td>     
                                  <textarea name="instruccionR${i}" id="instruccionR${i}" readonly></textarea>
                        </td>     
                        <td>
                                     <textarea name="archivadoEnR${i}" id="archivadoEnR${i}" readonly></textarea>
                        </td>
                        
                        <td class="paso">
                        <input type="checkbox"  name="recepciondeAcuseA1R${i}" id="recepciondeAcuseA1R${i}">    
                        <input type="date"  name="FRecepciondeAcuseA1R${i}" id="FRecepciondeAcuseA1R${i}">
                        
                        </td>     
                           <td>
                                     <textarea name="estatusA1R${i}" id="estatusA1R${i}"></textarea>
                         </td>     
                           <td>
                                     <textarea name="observacionesA1R${i}" id="observacionesA1R${i}" ></textarea>
                          </td>     
                          <td>
                                     <input type="file" name="archivoRespuestaA1R${i}" id="archivoRespuestaA1R${i}">
                          </td>
                           
                          <td class="paso">
                        <input type="checkbox"  name="recepciondeAcuseA2R${i}" id="recepciondeAcuseA2R${i}">    
                        <input type="date"  name="FRecepciondeAcuseA2R${i}" id="FRecepciondeAcuseA2R${i}">
                        
                        </td>     

                           <td>
                                     <textarea name="estatusA2R${i}" id="estatusA2R${i}"></textarea>
                         </td>     
                        
                         <td>
                                     <textarea name="observacionesA2R${i}" id="observacionesA2R${i}" ></textarea>
                          </td>     
                          <td>
                                     <input type="file" name="archivoRespuestaA2R${i}" id="archivoRespuestaA2R${i}">
                          </td>






                          <td class ="paso">
                        <input type="checkbox"  name="recepciondeAcuseA3R${i}" id="recepciondeAcuseA3R${i}">    
                        <input type="date"  name="FRecepciondeAcuseA3R${i}" id="FRecepciondeAcuseA3R${i}">
                        
                        </td>     
                           <td>
                                     <textarea name="estatusA3R${i}" id="estatusA3R${i}"></textarea>
                         </td>     
                           <td>
                                     <textarea name="observacionesA3R${i}" id="observacionesA3R${i}" ></textarea>
                          </td>     
                          <td>
                                     <input type="file" name="archivoRespuestaA3R${i}" id="archivoRespuestaA3R${i}">
                          </td>


                          <td class ="paso">
                        <input type="checkbox"  name="recepciondeAcuseA4R${i}" id="recepciondeAcuseA4R${i}">    
                        <input type="date"  name="FRecepciondeAcuseA4R${i}" id="FRecepciondeAcuseA4R${i}">
                        
                        </td>     
                           <td>
                                     <textarea name="estatusA4R${i}" id="estatusA4R${i}"></textarea>
                         </td>     
                           <td>
                                     <textarea name="observacionesA4R${i}" id="observacionesA4R${i}" ></textarea>
                          </td>     
                          <td>
                                     <input type="file" name="archivoRespuestaA4R${i}" id="archivoRespuestaA4R${i}">
                          </td>




                          <td class ="paso">
                        <input type="checkbox"  name="recepciondeAcuseA5R${i}" id="recepciondeAcuseA5R${i}">    
                        <input type="date"  name="FRecepciondeAcuseA5R${i}" id="FRecepciondeAcuseA5R${i}">
                        
                        </td>     
                           <td>
                                     <textarea name="estatusA5R${i}" id="estatusA5R${i}"></textarea>
                         </td>     
                           <td>
                                     <textarea name="observacionesA5R${i}" id="observacionesA5R${i}" ></textarea>
                          </td>     
                          <td>
                                     <input type="file" name="archivoRespuestaA5R${i}" id="archivoRespuestaA5R${i}">
                          </td>

               
    `;

    tbody.appendChild(fila);

}
function setSelectValue(selectId, value) {
  const select = document.getElementById(selectId);
  if (!select) return;

  select.value = value;
  select.dispatchEvent(new Event("change"));
}





function convertirBaseAObjeto(registros) {

    const data = {
        __filas: []
    };

    const filasRegistradas = new Set();

    for (const registro of registros) {

        const numeroFila = Number(registro.filaHoja);

        if (!Number.isInteger(numeroFila) || numeroFila < 2) {
            throw new Error("Número de fila inválido");
        }

        if (filasRegistradas.has(numeroFila)) {
            throw new Error("Fila duplicada: " + numeroFila);
        }

        filasRegistradas.add(numeroFila);
        data.__filas.push(numeroFila);

        for (const [nombre, valor] of Object.entries(registro)) {

            if (nombre === "filaHoja") continue;

            data[`${nombre}R${numeroFila}`] = valor ?? "";

        }
    }

    data.__filas.sort((a, b) => a - b);

    return data;
}









document
    .getElementById("cargarArea")
    .addEventListener("click", cargarDatosPorFolio);
const areaInput = document
        .getElementById("area");
const areaEncabezado = document
        .getElementById("AreadeRecepcion");
        
function actualizarEncabezado() {

    const area =
        areaInput.options[areaInput.selectedIndex]?.textContent || "";

    
    areaEncabezado.textContent =area;
}



areaInput.addEventListener("change", actualizarEncabezado);
let temporizadorEspera=null;

function mostrarEstadoCarga(mensaje) {

    const toast =
        document.getElementById("estadoCarga");

    toast.textContent = mensaje;

    toast.classList.add("mostrar");

    let puntos = 0;

    clearInterval(temporizadorEspera);

    temporizadorEspera =
        setInterval(() => {

            puntos =
                (puntos + 1) % 4;

            toast.textContent =
                mensaje +
                ".".repeat(puntos);

        }, 500);
}

function terminarEstadoCarga(mensaje) {
    clearInterval(temporizadorEspera);
    temporizadorEspera = null;

    const toast = document.getElementById("estadoCarga");

    toast.classList.remove("mostrar");
               
}









function mostrarEnlaceArchivo(campo, url, nombre) {
    if (!campo) return;

    let enlace = campo.nextElementSibling;

    if (!enlace?.classList.contains("enlaceArchivoGuardado")) {
        enlace = document.createElement("a");
        enlace.className = "enlaceArchivoGuardado";
        enlace.style.display = "block";
        enlace.style.marginTop = "5px";
        campo.insertAdjacentElement("afterend", enlace);
    }

    if (!url || !/^https:\/\//i.test(url)) {
        enlace.remove();
        return;
    }

    enlace.href = url;
    enlace.textContent = nombre || "Ver archivo guardado";
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
}




function fechaParaInput(valor) {
    const texto = String(valor ?? "").trim();
    const iso = texto.match(/^(\d{4}-\d{2}-\d{2})(?:T|$)/);
    if (iso) return iso[1];
    const local = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    return local ? `${local[3]}-${local[2]}-${local[1]}` : "";
}

function restaurarTabla(data) {

    const tbody = document.getElementById("tablaBody");

    // 1. Limpiar las filas anteriores
    tbody.replaceChildren();

    // 2. Crear todas las filas necesarias
    for (const numeroFila of data.__filas) {
        agregarFila(numeroFila);
    }

    // 3. Cargar sus valores
    Object.keys(data).forEach(name => {

        if (name === "__filas") return;

        const campo = document.getElementById(name);

        if (!campo) return;
        /*
        if (campo.type === "date") {
            campo.value = fechaParaInput(data[name]);
        } else {
        */    
const valor = data[name];

if (campo.type === "checkbox") {

    campo.checked =
        valor === true ||
        valor === "true" ||
        valor === "on" ||
        valor === 1 ||
         valor === "1" ||
         String(valor).toLowerCase() === "true";

} else if (campo.type === "file") {

    // Los archivos no se restauran asignando .value
    return;

} else if (campo.type === "date") {

     campo.value = fechaParaInput(valor);

 } else if (campo.tagName === "TD") {

    campo.textContent = valor ?? "";

} else {

    campo.value = valor ?? "";

}
        //}

        

        
    });
   
    

    for (const i of data.__filas) {

                     // Archivo del registro normal
                     const nombreNormal = document.getElementById(`nombreaArchivoR${i}`);

                    const urlNormal = data[`urlCarpetaR${i}`];

                    if (nombreNormal) {
                                   nombreNormal.textContent = "";

                                   mostrarEnlaceArchivo(nombreNormal,urlNormal,data[`nombreaArchivoR${i}`] || "Abrir anexos");
                    }

                   // Archivos de respuesta de las cinco áreas
                   for (let a = 1; a <= 5; a++) {

                                  const input = document.getElementById(`archivoRespuestaA${a}R${i}`);

                                  mostrarEnlaceArchivo(input,data[`archivoRespuestaA${a}R${i}`],data[`nombreArchivoRespuestaA${a}R${i}`]|| "Ver archivo guardado");
                   }
}


}
const areasRespuesta = {
    1: "Direccion",
    2: "DivPlaneacion",
    3: "DivProyectos",
    4: "Sadministrativos",
    5: "Acuerdos"
};

//-----------------------------------------------listenner de respuestas-----------------------------------------

document.getElementById("tablaBody")
    .addEventListener("change", async function(event) {

        const campoHTML = event.target;

        const coincidencia = campoHTML.name?.match(
            /^(recepciondeAcuse|FRecepciondeAcuse|estatus|observaciones|archivoRespuesta)A([1-5])R(\d+)$/
        );

        if (!coincidencia) return;

        const nombreCampo = coincidencia[1];
        const numeroArea = Number(coincidencia[2]);
        const filaHoja = Number(coincidencia[3]);

        const area = areasRespuesta[numeroArea];

        const fila = campoHTML.closest("tr");

        if (
            !fila ||
            Number(fila.dataset.filaHoja) !== filaHoja
        ) return;

        const areaActual = sesion?.area;

        // Cada área modifica únicamente sus respuestas.
        // El administrador puede editar cualquiera.
        if (!sesion || (areaActual !== "Admin" && areaActual !== area)) {
            return;
        }

        const noOficio =
            document.getElementById(`noOficioR${filaHoja}`)?.value.trim();

        const noTurnado =
            document.getElementById(`noTurnadoR${filaHoja}`)?.value.trim();

        let valor;
//         const credenciales = sesion;

        try {
        if (campoHTML.type === "checkbox") {
            valor = campoHTML.checked;

        } else if (campoHTML.type === "file") {

            const archivo = campoHTML.files?.[0];

            if (!archivo) return;

            if (archivo.size > 3 * 1024 * 1024) {
                alert("El archivo no debe superar 3 MB.");
                return;
            }

            valor = await leerArchivoRespuesta(archivo);

        } else {
            valor = campoHTML.value;
        }

            campoHTML.disabled = true;
            const res = await fetch(direccionEnlace, {
                method: "POST",
                body: JSON.stringify({
                    action: "guardarCambioRespuesta",
                    filaHoja,
                    noOficio,
                    noTurnado,
                    //usuario: credenciales.usuario,
                    //folio: credenciales.folio,
                    area,
                    campo: nombreCampo,
                    valor
                })
            });

            if (!res.ok) {
                throw new Error(`Error HTTP ${res.status}`);
            }

            const respuesta = await res.json();

            if (respuesta.success !== true) {
                throw new Error(
                    respuesta.message ||
                    "No se pudo guardar el cambio"
                );
            }



             if (nombreCampo === "archivoRespuesta") {

                              mostrarEnlaceArchivo(
                              campoHTML,
                              respuesta.valor,
                              valor.nombre
             );

    campoHTML.value = "";
}



            console.log("Campo guardado:", campoHTML.name);

        } catch (error) {

            alert(
                `No se guardó ${campoHTML.name}: ${error.message}`
            );
        } finally {
            campoHTML.disabled = false;
        }
    });

function leerArchivoRespuesta(archivo) {

    return new Promise((resolve, reject) => {

        const lector = new FileReader();

        lector.onload = () => resolve({
            nombre: archivo.name,
            tipo: archivo.type || "application/octet-stream",
            contenido: String(lector.result).split(",")[1]
        });

        lector.onerror = () =>
            reject(new Error("No se pudo leer el archivo"));

        lector.readAsDataURL(archivo);
    });
}



//--------------------------------------------listenner de guardado de datos general---------------------------------------------------



document.getElementById("tablaBody")
    .addEventListener("change", async function(event) {

        const campoHTML = event.target;

        const coincidencia = campoHTML.name?.match(
            /^(.+)R(\d+)$/
        );

        if (!coincidencia) return;

        const campo = coincidencia[1];

        const filaHoja = Number(coincidencia[2]);

        if (!camposGeneralesEditables.has(campo)) return;

        if (sesion?.area !== "Admin") return;

        const noTurnado = document
            .getElementById(`noTurnadoR${filaHoja}`)
            .value;

        const noOficio = document
            .getElementById(`noOficioR${filaHoja}`)
            .value.trim();

        const valor = campoHTML.value;

        const valorAnterior = data[campoHTML.name] ?? "";

        campoHTML.disabled = true;

        try {

            const res = await fetch(direccionEnlace, {

                method: "POST",

                body: JSON.stringify({

                    action: "guardarCambioGeneral",

                    usuario: sesion.usuario,
                    folio: sesion.folio,

                    filaHoja,
                    noTurnado,
                    noOficio,
                    campo,
                    valor

                })

            });

            if (!res.ok) {
                throw new Error("Error de comunicación");
            }

            const resultado = await res.json();

            if (!resultado.success) {

                throw new Error(resultado.message);

            }

            data[campoHTML.name] = valor;

            console.log("Cambio general guardado:", campo);

        } catch (error) {

            campoHTML.value = valorAnterior;

            alert("No se guardó el cambio: " + error.message);

        } finally {

            campoHTML.disabled = false;

        }

    });


//------------------------------------------------------tamaño de la ventana(para los encabezados)-------------------------------------------------------

    function ajustarAlturaTabla() {

    const contenedor = document.querySelector(
        "#principal .tabla-scroll"
    );

    if (!contenedor || !contenedor.getClientRects().length) {
        return;
    }

    const posicion = contenedor
        .getBoundingClientRect().top;

    contenedor.style.setProperty(
        "--tabla-top",
        `${posicion}px`
    );

}


window.addEventListener("resize", ajustarAlturaTabla);







function mostrarColumnasPorArea(area) {

    const grupos = {
        Direccion: 1,
        DivPlaneacion: 2,
        DivProyectos: 3,
        Sadministrativos: 4,
        Acuerdos: 5
    };

    const esAdmin = area === "Admin";
    
    document.querySelectorAll(".dropAnexosRevision")
    .forEach(zona => {
        zona.hidden = !esAdmin;
    });


    const grupoVisible = grupos[area];

    const tabla = document.querySelector(
        ".capturaDeDatos"
    );

    const titulosGrupos = tabla.querySelectorAll(
        "thead tr:first-child th"
    );

    const encabezados = tabla.querySelectorAll(
        "thead tr:nth-child(2) th"
    );

    const filas = tabla.querySelectorAll(
        "tbody tr"
    );

    filas.forEach(fila => {

    fila.querySelectorAll("input, textarea").forEach(campo => {

        const nombre = campo.name.replace(/R\d+$/, "");

        if (camposGeneralesEditables.has(nombre)) {

            campo.readOnly = !esAdmin;

            }

         });

    });

    // Grupo 0: columnas generales (1 a 17)
    // Grupos 1 a 5: cuatro columnas por área
    for (let grupo = 1; grupo <= 5; grupo++) {

        const visible =
            esAdmin || grupo === grupoVisible;

        const titulo = titulosGrupos[grupo];

        if (titulo) {
            titulo.style.display = visible ? "" : "none";
            titulo.colSpan = 3;

            // Solo Admin ve nombres de áreas
            titulo.style.visibility =
                esAdmin ? "visible" : "hidden";
        }

        const inicio = 17 + (grupo - 1) * 4;

        for (let columna = inicio;
             columna < inicio + 4;
             columna++) {

            const encabezado = encabezados[columna];
/*
            if (encabezado) {
                encabezado.style.display =
                    visible ? "" : "none";

                // Solo Admin ve títulos de respuestas
                encabezado.style.visibility =
                    esAdmin ? "visible" : "hidden";
            }
*/
if (encabezado) {
                    encabezado.style.display = visible && columna !== inicio ? "" : "none";
                    encabezado.style.visibility = visible ? "visible" : "hidden";
}

        filas.forEach(fila => {

                const celda = fila.children[columna];

                if (celda) {
                    celda.style.display =
                        visible && columna !== inicio ? "" : "none";
                    celda.querySelectorAll("input, textarea, select").forEach(campo => {
                        campo.disabled = !visible;
                    });
                }

            });
        }
    }
}

//----------------------------zona de guardado de archivos arrastrados

tbody.addEventListener("dragover", e => {

    const zona = e.target.closest(".dropAnexosRevision");

    if (!zona || sesion?.usuario !== "Admin") return;

    e.preventDefault();

    zona.classList.add("arrastrando");
});

tbody.addEventListener("dragleave", e => {

    const zona = e.target.closest(".dropAnexosRevision");

    zona?.classList.remove("arrastrando");
});

tbody.addEventListener("drop", async e => {

    const zona = e.target.closest(".dropAnexosRevision");

    if (!zona) return;

    e.preventDefault();
    zona.classList.remove("arrastrando");

    if (sesion?.usuario !== "Admin") return;

    if (zona.dataset.cargando === "true") return;

    const filaHoja = Number(zona.dataset.fila);

    const noOficio = document
        .getElementById(`noOficioR${filaHoja}`).value.trim();

    const noTurnado = document
        .getElementById(`noTurnadoR${filaHoja}`).value.trim();

    // Recuperar los archivos antes de ejecutar operaciones asíncronas.
    const elementos = Array.from(e.dataTransfer.items)
        .filter(item => item.kind === "file")
        .map(item => ({
            entrada: item.webkitGetAsEntry?.(),
            archivo: item.getAsFile()
        }));

    const archivosAlternativos = Array.from(e.dataTransfer.files);

    zona.dataset.cargando = "true";

    let guardados = 0;

    try {

        const archivos = [];

        for (const elemento of elementos) {

            if (elemento.entrada) {

                archivos.push(
                    ...await recuperarArchivos(elemento.entrada)
                );

            } else if (elemento.archivo) {

                archivos.push({
                    archivo: elemento.archivo,
                    rutaRelativa: elemento.archivo.name
                });
            }
        }

        if (!elementos.length) {
            for (const archivo of archivosAlternativos) {
                archivos.push({
                    archivo,
                    rutaRelativa: archivo.name
                });
            }
        }

        if (!archivos.length) return;

        if (!confirm(`¿Agregar ${archivos.length} archivos al oficio ${noOficio}?`)) {
            return;
        }

        for (const elemento of archivos) {

            await agregarAnexoRevision(
                filaHoja,
                noOficio,
                noTurnado,
                elemento
            );

            guardados++;

            zona.textContent =
                `Guardados ${guardados} de ${archivos.length}`;
        }

        alert("Anexos agregados correctamente");

    } catch (error) {

        alert(`Archivos guardados: ${guardados}\n${error.message}`);

    } finally {

        delete zona.dataset.cargando;

        zona.textContent = "Arrastra archivos o carpetas aquí";
    }
});


async function recuperarArchivos(entrada, rutaPadre = "") {

    const ruta = rutaPadre
        ? `${rutaPadre}/${entrada.name}`
        : entrada.name;

    // PRIMER CASO: La entrada es un archivo
    if (entrada.isFile) {

        const archivo = await new Promise((resolve, reject) => {

            entrada.file(resolve, reject);

        });

        return [{
            archivo: archivo,
            rutaRelativa: ruta
        }];
    }

    // SEGUNDO CASO: La entrada es una carpeta
    if (entrada.isDirectory) {

        const lector = entrada.createReader();

        const archivosEncontrados = [];

        while (true) {

            const elementos = await new Promise((resolve, reject) => {

                lector.readEntries(resolve, reject);

            });

            if (elementos.length === 0) break;

            for (const elemento of elementos) {

                const archivos = await recuperarArchivos(
                    elemento,
                    ruta
                );

                archivosEncontrados.push(...archivos);
            }
        }

        return archivosEncontrados;
    }

    return [];
}





async function agregarAnexoRevision(
    filaHoja,
    noOficio,
    noTurnado,
    elemento
) {

    if (sesion?.usuario !== "Admin") {
        throw new Error("Operación no permitida");
    }

    if (elemento.archivo.size > 3 * 1024 * 1024) {
        throw new Error(
            `Archivo demasiado grande: ${elemento.archivo.name}`
        );
    }

    const archivo = await leerArchivoRespuesta(elemento.archivo);

    archivo.rutaRelativa = elemento.rutaRelativa;

    const res = await fetch(direccionEnlace, {
        method: "POST",

        body: JSON.stringify({
            action: "agregarAnexoRevision",
            usuario: sesion.usuario,
            folio: sesion.folio,
            filaHoja,
            noOficio,
            noTurnado,
            archivo
        })
    });

    if (!res.ok) {
        throw new Error("Error de conexión");
    }

    const json = await res.json();

    if (!json.success) {
        throw new Error(json.message);
    }

    document.getElementById(`urlCarpetaR${filaHoja}`).value =
        json.urlCarpeta;

    document.getElementById(`nombreCarpetaR${filaHoja}`).value =
        json.nombreCarpeta;

    mostrarEnlaceArchivo(
        document.getElementById(`nombreaArchivoR${filaHoja}`),
        json.urlCarpeta,
        "Abrir anexos"
    );

    if (data) {
        data[`urlCarpetaR${filaHoja}`] = json.urlCarpeta;
        data[`nombreCarpetaR${filaHoja}`] = json.nombreCarpeta;
    }
}



//--------------------------termina la carga de archivos











async function cargarDatosPorFolio() {
    const usuario = document.getElementById("usuarioInput").value.trim();
    const folio = document.getElementById("folioInput").value.trim();
    const boton = document.getElementById("cargarArea");
    const principal = document.getElementById("principal");
    const carga = document.getElementById("carga");

    if (!usuario || !folio) {
        alert("Ingrese usuario y contraseña.");
        return;
    }

    boton.disabled = true;
    sesion = null;
    mostrarEstadoCarga("Iniciando sesión");
    try {
        const res = await fetch(direccionEnlace, {
            method: "POST",
            body: JSON.stringify({action: "iniciodeSesion", usuario, folio})
        });
        if (!res.ok) throw new Error("Error HTTP " + res.status);
        const respuesta = await res.json();
        if (respuesta.success !== true) {
            throw new Error(respuesta.message || "No fue posible iniciar sesión");
        }
        if (!Array.isArray(respuesta.data)) {
            throw new Error("Apps Script no devolvió un arreglo de registros");
        }
        const area = respuesta.area || usuario;
        if (![...areaInput.options].some(opcion => opcion.value === area && area)) {
            throw new Error("Área no reconocida");
        }
        mostrarEstadoCarga("Cargando datos");
        const objetoCompleto = convertirBaseAObjeto(respuesta.data);
        restaurarTabla(objetoCompleto);
        setSelectValue("area", area);
        mostrarColumnasPorArea(area);
        data = objetoCompleto;
        sesion = {
                  usuario: usuario,
                  area: area,
                  folio: folio
                };
        document.getElementById("folioInput").value = "";
        carga.classList.add("paso");
        principal.classList.remove("paso")
        ajustarAlturaTabla();
        alert(`Se cargaron ${objetoCompleto.__filas.length} registros.`);
    } catch (error) {
        sesion = null;
        principal.classList.add("paso");
        carga.classList.remove("paso");
        console.error("Error de carga:", error);
        alert("Error al cargar: " + error.message);
    } finally {
        terminarEstadoCarga();
        boton.disabled = false;
    }
}

form.addEventListener("submit", event => event.preventDefault());
for (const id of ["usuarioInput", "folioInput"]) {
    document.getElementById(id).addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            if (!document.getElementById("cargarArea").disabled) cargarDatosPorFolio();
        }
    });
}

