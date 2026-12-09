function confirmarEliminar() {
  if (confirm("Si pulsas confirmar el pokemon se eliminará para siempre (mucho tiempo)")) {
    document.getElementById('delete-form-feedback').textContent =
            '¡Pokémon borrado! (Vista de demostración: no se han borrado datos.)';
  }
}

function createPokemon() {
  document.getElementById('create-form').addEventListener('submit', function (event) {
                event.preventDefault();
                document.getElementById('pokemon-form-feedback').textContent =
                    '¡Pokémon preparado! (Vista de demostración: no se han guardado datos.)';
            });
}

function modifyPokemon() {
  document.getElementById('modify-form').addEventListener('submit', function (event) {
                event.preventDefault();
                document.getElementById('modify-form-feedback').textContent =
                    '¡Pokémon modificado! (Vista de demostración: no se han guardado datos.)';
            });
}
