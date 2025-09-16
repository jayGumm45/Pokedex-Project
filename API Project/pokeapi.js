(function() {
    'use strict';

    window.addEventListener('load', init);

    //universal boolean to prevent pokemon-view from displaying if an error is thrown during the website call
    let pokemonExists = true;

    function init() {
        const getPokemon = id('search-for');
        getPokemon.addEventListener('click', goGetPokemon);

        const goBack = id('to-search');
        goBack.addEventListener('click', toSearch);

        
    }

    //returns view to search
    function toSearch() {
        document.body.style.backgroundImage = 'url(images/search_background.png)';
        toggleView();
    }

    //grabs api URL
    function goGetPokemon() {
        const pokemonInput = id('pokemon-input');

        const url = `https://pokeapi.co/api/v2/pokemon/${pokemonInput.value}`;

        fetch(url)
            .then(statusCheck)
            .then((response) => response.json())
            .catch(pokemonError)
            .then(displayPokemon);

        
    }

    //switches view between search and pokemon view
    function toggleView() {
        id('search-view').classList.toggle('hidden');
        id('pokemon-view').classList.toggle('hidden');
        
    }

    /** grabs and displays pokemon information if pokemonExists is true, alerts user and does nothing if false
    * @param {object} response - json file given by the api
    */
    function displayPokemon(response) {
        
        if (!pokemonExists) {
            alert(`${id('pokemon-input').value} is not a Pokémon`);
            //default pokemonExists true until pokemonError
            pokemonExists = true;
            //function does nothing if it does not exist
            return;
        }

        const img = id('sprite');
        img.src = response.sprites.front_default;
        img.alt = `picture of ${response.name}`;

        const name = id('name');
        name.textContent = capFirstLetter(response.name);

        const dexNum = id('dex-num');
        dexNum.textContent = response.id;

        const type = id('type');
        //clears previous type
        type.innerHTML = '';
        for (let i=0; i<response.types.length; i++) {
            const typeIcon = document.createElement('p');

            typeIcon.textContent = response.types[i].type.name;
            typeIcon.style.backgroundColor = selectTypeColor(response.types[i].type.name);
            type.appendChild(typeIcon);
        }
        document.body.style.backgroundImage = `url(images/types/${response.types[0].type.name}_type_background.png)`;

        const height = id('height');
        height.textContent = `${toFeetInches(response.height)} (${toMeter(response.height)} m)`;

        const weight = id('weight');
        weight.textContent = `${toLbs(response.weight)} lbs (${toKg(response.weight)} kg)`;

        const abilities = id('abilities');
        //clears previous ability
        abilities.innerHTML = '';
        for (let i = 0; i<response.abilities.length; i++) {
            if (response.abilities[i].is_hidden) {
                const newAbil = document.createElement('li');
                newAbil.textContent = `H: ${capFirstLetter(response.abilities[i].ability.name)}`;
                abilities.appendChild(newAbil);
            } else {
                const newAbil = document.createElement('li');
                newAbil.textContent = `${i+1}. ${capFirstLetter(response.abilities[i].ability.name)}`;
                abilities.appendChild(newAbil);
            }
        }


        const statArray = response.stats;
        id('hp-label').textContent = `HP: ${statArray[0].base_stat}`;
        id('attack-label').textContent = `Attack: ${statArray[1].base_stat}`;
        id('defense-label').textContent = `Defense: ${statArray[2].base_stat}`;
        id('spattack-label').textContent = `Special Attack: ${statArray[3].base_stat}`;
        id('spdefense-label').textContent = `Special Defense: ${statArray[4].base_stat}`;
        id('speed-label').textContent = `Speed: ${statArray[5].base_stat}`;
        const statTotal = id('stat-total');
        statTotal.textContent = `Total: ${statArray[0].base_stat + statArray[1].base_stat + statArray[2].base_stat + statArray[3].base_stat + statArray[4].base_stat + statArray[5].base_stat}`;
        
        updateGraph(id('hp-graph'), statArray[0].base_stat);
        updateGraph(id('attack-graph'), statArray[1].base_stat);
        updateGraph(id('defense-graph'), statArray[2].base_stat);
        updateGraph(id('spattack-graph'), statArray[3].base_stat);
        updateGraph(id('spdefense-graph'), statArray[4].base_stat);
        updateGraph(id('speed-graph'), statArray[5].base_stat);

        toggleView();
    }

    /**sets type icon color to match type
    * @param {string} type - pokemon's type from data
    * @return {string} Color to match type
    */
    function selectTypeColor(type) {
        switch (type) {
            case 'normal':
                return '#aa9';
            case 'fire':
                return '#f42';
            case 'water':
                return '#39f';
            case 'grass':
                return '#7c5';
            case 'electric':
                return '#fc3';
            case 'ice':
                return '#6cf';
            case 'fighting':
                return '#b54';
            case 'poison':
                return '#a59';
            case 'ground':
                return '#db5';
            case 'flying':
                return '#89f';
            case 'psychic':
                return '#f59';
            case 'bug':
                return '#ab2';
            case 'rock':
                return '#ba6';
            case 'ghost':
                return '#66b';
            case 'dragon':
                return '#76e';
            case 'dark':
                return '#754';
            case 'steel':
                return '#aab';
            case 'fairy':
                return '#e9e';
        }
    }

    /**adjusts the graph based on stat value: length of bar is 2 times the stat and sets the bar color based on how large it is
     * @param {HTMLParagraphElement} graph - reference to the HTML element that will house the specific bar for the stat graph
     * @param {Number} value - value of stat to be put in graph 
     */
    function updateGraph(graph, value) {
        graph.style.width = `${2*value}px`;
        if (value>=150) {
            graph.style.backgroundColor = '#00c2b8'
        } else if (value>=120) {
            graph.style.backgroundColor = '#23cd5e';
        } else if (value>=90) {
            graph.style.backgroundColor = '#a0e515';
        } else if (value>=60) {
            graph.style.backgroundColor = '#ffdd57';
        } else {
            graph.style.backgroundColor = '#ff7f0f';
        }
    }

    /**weight is given in hectograms, changes to kilograms
     * @param {Number} value - weight in hectograms
     * @return {Number} weight in kilograms
    */
    function toKg(value) {
        return value/10;
    }

    /**weight is given in hectograms, changes to lbs
     * @param {Number} value - weight in hectograms
     * @return {Number} weight in lbs
    */
    function toLbs(value) {
        //hectogram to lbs conversion is about .22. Rounding for ease of visibility
        return value*.22;
    }

    /**height is given in decimeters, changes to meters
     * @param {Number} value - height in decimeters
     * @return {Number} height in meters 
    */
    function toMeter(value) {
        return value/10;
    }

    /**height is given in decimeters, changes to feet'inches"
     * @param {Number} value - height in decimeters
     * @return {String} height in feet'inches"
    */
    function toFeetInches(value) {
        //decimeter to inches conversion is about 3.937. Rounding for ease of visibility
        const totalInches = Math.round(value*3.937);
        const feet = Math.floor(totalInches/12);
        const inches = totalInches%12;
        return `${feet}\'${inches}"`;
    }

    /**helper function to capitilize first letter in string since most responses in data are all lowercase
     * @param {String} str - string of data
     * @return {String} string of data with capital first letter
    */
    function capFirstLetter(str) {
        return String(str).charAt(0).toUpperCase() + String(str).slice(1);
    }

    /** handles a website call if the website does not exists
     * @param {Error} error - error thrown if website call (pokemon input) does not exist
     * also sets pokemonExists to false to stop pokemon view from displaying for an invalid pokemon
    */
    function pokemonError(error) {
        console.log(error);
        //set to false because an error thrown means it does not exist
        pokemonExists = false;
    }

    /////////////////////////////////////////////////////////////////////
    // Helper functions
    /**
    * Helper function to return the response's result text if successful, otherwise
    * returns the rejected Promise result with an error status and corresponding text
    * @param {object} res - response to check for success/error

    * @return {object} - valid response if response was successful, otherwise rejected
    *                    Promise result
    */
    async function statusCheck(res) {
        if (!res.ok) {
            throw new Error(await res.text());
        }
        return res;
    }

    function id(id) {
        return document.getElementById(id);
    }

    function qs(selector) {
        return document.querySelector(selector);
    }

    function qsa(selector) {
        return document.querySelectorAll(selector);
    }
})();