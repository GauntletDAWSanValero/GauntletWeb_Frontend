document.addEventListener('DOMContentLoaded', () => {//espera a que el html termine de cargar para poder ejecutar el codigo
    const enlacesNav = document.querySelectorAll('.nav-menu a.nav-btn');//guarda aparte todos los enlaces
    const subpaginas = document.querySelectorAll('.subpage');//guarda aparte todas las subpaginas

    function actualizarPantallaSegunRuta() {
        let rutaActual = window.location.hash.replace('#', '').replace(/\//g, '').trim();//obtiene una ruta limpia

        if (!rutaActual) {//su la ruta de la URL no existe, se cambia a la subpagina lista
            rutaActual = 'lista';
        }

        enlacesNav.forEach(enlace => {//revisa todos los enlaces del menu de navegacion
            const enlacePath = enlace.getAttribute('data-path');//comprueba si la URL coincide con el data-path del boton
            if (enlacePath === rutaActual) {
                enlace.classList.add('active');//si coinciden, el estado del boton pasa de nav-btn a nav-btn active
            } else {
                enlace.classList.remove('active');//si no coinciden, el estado del boton pasa de nav-btn active a nav-btn, y en el caso de que ya estuviera en nav-btn, no sufrira ningun cambio
            }
        });

        // 4. Recorrer las secciones y mostrar únicamente la correcta
        subpaginas.forEach(pagina => {
            if (pagina.id === `view-${rutaActual}`) {//revisa si el ID de la seccion coincide con el formato 'view-'+nombre de la ruta actual
                pagina.classList.add('active'); //si coincide, los contenedores de esa subpagina se vuelven visibles;
            } else {
                pagina.classList.remove('active'); //si no coincide, los contenedores de esa seccion se vuelven invisibles;
            }
        });
    }

    window.addEventListener('hashchange', actualizarPantallaSegunRuta);//le dice al navegador que ejecute la funcion cada vez que la url cambie

    actualizarPantallaSegunRuta();//ejecuta la funcion al abrir la web para mostrar la pagina inicial correcta
});
