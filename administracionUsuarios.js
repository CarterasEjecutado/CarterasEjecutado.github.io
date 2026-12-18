
//V1 
//
 const direccionUsuarios="https://script.google.com/macros/s/AKfycbyc-hYSXKTjRN_I9lLpPHFzmsRo40ypzObsD1MvNvLwLjoHFpkAXXeodvCG-CqPacmEeA/exec"



document.getElementById("registrarUsuario")
    .addEventListener("click", async function () {

        const passwordAdmin =
            document.getElementById("passwordAdmin");

        const usuarioNuevo =
            document.getElementById("usuarioNuevo");

        const passwordNuevo =
            document.getElementById("passwordNuevo");

        const areaNueva =
            document.getElementById("areaNueva");

        if (
            !passwordAdmin.value ||
            !usuarioNuevo.value.trim() ||
            !passwordNuevo.value ||
            !areaNueva.value
        ) {
            alert("Completa todos los campos");
            return;
        }

        if (passwordNuevo.value !== passwordNuevo.value.trim()) {
            alert("La contraseña no debe tener espacios en los extremos");
            return;
        }

        if (!confirm("¿Deseas registrar al nuevo usuario?")) {
            return;
        }

        this.disabled = true;

        try {

            const res = await fetch(direccionUsuarios, {

                method: "POST",

                body: JSON.stringify({

                    action: "registrarUsuario",

                    usuario: "Admin",

                    folio: passwordAdmin.value,

                    usuarioNuevo: usuarioNuevo.value.trim(),

                    passwordNuevo: passwordNuevo.value,

                    areaNueva: areaNueva.value

                })

            });

            if (!res.ok) {
                throw new Error("Error de comunicación");
            }

            const resultado = await res.json();

            if (!resultado.success) {
                throw new Error(
                    resultado.message || "No se pudo registrar"
                );
            }

            alert(resultado.message);

            usuarioNuevo.value = "";
            areaNueva.value = "";

        } catch (error) {

            alert(error.message);

        } finally {

            passwordAdmin.value = "";
            passwordNuevo.value = "";

            this.disabled = false;

        }

    });
