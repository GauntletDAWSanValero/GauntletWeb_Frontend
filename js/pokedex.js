function searchPokedexMocked(pokemonName) {
    var busqueda = eliminarVocales(pokemonName);
    document.getElementById("pokedex-search-body").innerHTML = getInnerHTMLByPokemonName(busqueda);

    document.getElementById("pokedex-search-results").classList.remove("hide");
    
}

function getInnerHTMLByPokemonName(pokemonName) {
    var innerHTML = '';
    switch (pokemonName.toLowerCase()) {
        case 'pdgy':
            innerHTML = `<tr>
                        <td>Pidgey</td>
                        <td><img src="https://play.pokemonshowdown.com/sprites/gen5/pidgey.png" alt="Pidgey"></td><td class="normal">Normal</td>
                        <td class="flying">Flying</td>
                        <td>40</td>
                        <td>45</td>
                        <td>40</td>
                        <td>35</td>
                        <td>35</td>
                        <td>56</td>
                        <td class="yes">Yes</td>
                        </tr>`
            break;

        case 'pdgtt':
            innerHTML = `<tr>
                        <td>Pidgeotto</td>
                        <td><img src="https://play.pokemonshowdown.com/sprites/gen5/pidgeotto.png" alt="Pidgeotto"></td>
                        <td class="normal">Normal</td>
                        <td class="flying">Flying</td>
                        <td>63</td>
                        <td>60</td>
                        <td>55</td>
                        <td>50</td>
                        <td>50</td>
                        <td>71</td>
                        <td class="yes">Yes</td>
                        </tr>`
            break;
        
        case 'snst':
            innerHTML = `<tr>
                        <td>Sinistea</td>
                        <td><img src="https://play.pokemonshowdown.com/sprites/gen5/sinistea.png" alt="Sinistea"></td>
                        <td class="ghost">Ghost</td>
                        <td></td>
                        <td>40</td>
                        <td>45</td>
                        <td>45</td>
                        <td>74</td>
                        <td>54</td>
                        <td>50</td>
                        <td class="no">No</td>
                        </tr>`
            break;
        
        case 'pnchm':
            innerHTML = `<tr>
                        <td>Pancham</td>
                        <td><img src="https://play.pokemonshowdown.com/sprites/gen5/pancham.png" alt="Pancham"></td>
                        <td class="fighting">Fighting</td>
                        <td class="dark">Dark</td>
                        <td>67</td>
                        <td>82</td>
                        <td>62</td>
                        <td>46</td>
                        <td>48</td>
                        <td>43</td>
                        <td class="yes">Yes</td>
                        </tr>`
            break;
        case 'ymsk':
            innerHTML = `<tr>
                        <td>Yamask-Galar</td>
                        <td><img src="https://play.pokemonshowdown.com/sprites/gen5/yamask-galar.png" alt="Yamask-Galar"></td>
                        <td class="ground">Ground</td>
                        <td class="ghost">Ghost</td>
                        <td>38</td>
                        <td>55</td>
                        <td>85</td>
                        <td>30</td>
                        <td>65</td>
                        <td>30</td>
                        <td class="no">No</td>
                        </tr>`
            break;
        
        case 'rkd':
            innerHTML = `<tr>
                        <td>Rookidee</td>
                            <td><img src="https://play.pokemonshowdown.com/sprites/gen5/rookidee.png" alt="Rookidee"></td>
                            <td class="flying">Flying</td>
                            <td></td>
                            <td>38</td>
                            <td>47</td>
                            <td>35</td>
                            <td>33</td>
                            <td>35</td>
                            <td>57</td>
                            <td class="yes">Yes</td>
                        </tr>`
            break;
        case 'crvsqr':
            innerHTML = `<tr>
                        <td>Corvisquire</td>
                        <td><img src="https://play.pokemonshowdown.com/sprites/gen5/corvisquire.png" alt="Corvisquire"></td>
                        <td class="flying">Flying</td>
                        <td></td>
                        <td>68</td>
                        <td>67</td>
                        <td>55</td>
                        <td>43</td>
                        <td>55</td>
                        <td>77</td>
                        <td class="yes">Yes</td>
                        </tr>`
            break;
        default:
            innerHTML = `<tr>
                        <td colspan="11">No se ha encontrado el Pokémon</td>
                        </tr>`;
    }

    return innerHTML;
}

function eliminarVocales(texto) {
    return texto.toLowerCase().replace(/[aeiou]/g, "");
}