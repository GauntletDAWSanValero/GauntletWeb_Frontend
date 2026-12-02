document.addEventListener('DOMContentLoaded', () => {
    // Si frontend y backend se ejecutan en el mismo ordenador, localhost es correcto.
    // Cambia esta dirección si el backend está en otro equipo o puerto.
    const API_URL = 'http://localhost:8080';
    const enlacesNav = document.querySelectorAll('.nav-menu a.nav-btn');
    const subpaginas = document.querySelectorAll('.subpage');

    const lista = document.querySelector('#pokemon-list');
    const buscarForm = document.querySelector('#search-form');
    const buscarResultado = document.querySelector('#search-result');
    const crearForm = document.querySelector('#create-form');
    const editarForm = document.querySelector('#edit-form');
    const eliminarForm = document.querySelector('#delete-form');
    const status = document.querySelector('#api-status');

    async function api(path, options = {}) {
        const response = await fetch(`${API_URL}${path}`, {
            ...options,
            headers: {
                ...(options.body ? { 'Content-Type': 'application/json' } : {}),
                ...options.headers
            }
        });

        if (!response.ok) {
            let message = `Error HTTP ${response.status}`;
            try {
                const body = await response.json();
                message = body.error || body.message || message;
            } catch (_) {}
            throw new Error(message);
        }

        if (response.status === 204) return null;
        return response.json();
    }

    function mostrarEstado(mensaje, error = false) {
        if (!status) return;
        status.textContent = mensaje;
        status.classList.toggle('error', error);
    }

    function escapar(valor) {
        return String(valor ?? '').replace(/[&<>"']/g, caracter => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
        })[caracter]);
    }

    function normalizarPokemon(pokemon) {
        return {
            id: pokemon.pokemon_id,
            nombre: pokemon.nickname,
            nivel: pokemon.level,
            hp: pokemon.hp_iv,
            atk: pokemon.atk_iv,
            def: pokemon.def_iv,
            spa: pokemon.spa_iv,
            spd: pokemon.spd_iv,
            spe: pokemon.spe_iv
        };
    }

    function pintarPokemon(pokemon) {
        const p = normalizarPokemon(pokemon);
        return `<article class="pokemon-card">
            <div><h3>${escapar(p.nombre)}</h3><p>Nivel ${escapar(p.nivel)} · ID ${escapar(p.id)}</p></div>
            <p class="pokemon-ivs">IV: PS ${p.hp} · Atq ${p.atk} · Def ${p.def} · At. Esp. ${p.spa} · Def. Esp. ${p.spd} · Vel ${p.spe}</p>
        </article>`;
    }

    async function cargarPokedex() {
        lista.innerHTML = '<p>Cargando Pokémon…</p>';
        try {
            const pokedex = await api('/pokedex');
            lista.innerHTML = pokedex.length
                ? pokedex.map(pintarPokemon).join('')
                : '<p>No hay Pokémon registrados todavía.</p>';
            mostrarEstado(`Conectado al backend · ${pokedex.length} Pokémon`);
        } catch (error) {
            lista.innerHTML = `<p class="error">${escapar(error.message)}. Comprueba que el backend esté iniciado.</p>`;
            mostrarEstado('No se pudo conectar con el backend', true);
        }
    }

    function leerDatosFormulario(form) {
        const datos = Object.fromEntries(new FormData(form).entries());
        for (const campo of ['level', 'hp_iv', 'atk_iv', 'def_iv', 'spa_iv', 'spd_iv', 'spe_iv']) {
            if (datos[campo] !== undefined && datos[campo] !== '') datos[campo] = Number(datos[campo]);
        }
        return datos;
    }

    buscarForm.addEventListener('submit', async event => {
        event.preventDefault();
        const nombre = buscarForm.elements.pokemon.value.trim();
        if (!nombre) return;
        buscarResultado.textContent = 'Buscando…';
        try {
            const pokemon = await api(`/pokedex/${encodeURIComponent(nombre)}`);
            buscarResultado.innerHTML = pokemon ? pintarPokemon(pokemon) : '<p>No se encontró ese Pokémon.</p>';
        } catch (error) {
            buscarResultado.textContent = error.message;
        }
    });

    crearForm.addEventListener('submit', async event => {
        event.preventDefault();
        try {
            await api('/pokedex', { method: 'POST', body: JSON.stringify(leerDatosFormulario(crearForm)) });
            crearForm.reset();
            mostrarEstado('Pokémon añadido correctamente');
            await cargarPokedex();
        } catch (error) {
            mostrarEstado(error.message, true);
        }
    });

    editarForm.addEventListener('submit', async event => {
        event.preventDefault();
        const id = editarForm.elements.pokemon.value.trim();
        const datos = leerDatosFormulario(editarForm);
        delete datos.pokemon;
        Object.keys(datos).forEach(key => { if (datos[key] === '') delete datos[key]; });
        try {
            await api(`/pokedex/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(datos) });
            editarForm.reset();
            mostrarEstado('Pokémon actualizado correctamente');
            await cargarPokedex();
        } catch (error) {
            mostrarEstado(error.message, true);
        }
    });

    eliminarForm.addEventListener('submit', async event => {
        event.preventDefault();
        const id = eliminarForm.elements.pokemon.value.trim();
        if (!id || !confirm(`¿Seguro que quieres eliminar "${id}"?`)) return;
        try {
            await api(`/pokedex/${encodeURIComponent(id)}`, { method: 'DELETE' });
            eliminarForm.reset();
            mostrarEstado('Pokémon eliminado correctamente');
            await cargarPokedex();
        } catch (error) {
            mostrarEstado(error.message, true);
        }
    });

    function actualizarPantallaSegunRuta() {
        // La raíz (#/) es Home; las demás rutas son secciones internas.
        const rutaActual = window.location.hash.replace(/^#\/?/, '').split('/')[0] || 'home';
        const rutaValida = document.querySelector(`#view-${rutaActual}`) ? rutaActual : 'home';

        enlacesNav.forEach(enlace => {
            enlace.classList.toggle('active', enlace.dataset.path === rutaValida);
        });
        subpaginas.forEach(pagina => {
            pagina.classList.toggle('active', pagina.id === `view-${rutaValida}`);
        });
        if (rutaValida === 'lista') cargarPokedex();
    }

    async function comprobarConexion() {
        try {
            await api('/health');
            mostrarEstado('Backend conectado · http://localhost:8080');
        } catch (error) {
            mostrarEstado(`Backend no disponible: ${error.message}. Comprueba que esté iniciado en http://localhost:8080`, true);
        }
    }

    window.addEventListener('hashchange', actualizarPantallaSegunRuta);
    actualizarPantallaSegunRuta();
    comprobarConexion();
});
