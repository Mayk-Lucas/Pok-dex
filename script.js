// A API de Pokémon
const API_BASE_URL = 'https://pokeapi.co/api/v2/';
const POKEMONS_PER_PAGE = 20;

// Elementos do DOM
const charactersContainer = document.getElementById('characters-container');
const loadingElement = document.getElementById('loading');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');
const generationSelect = document.getElementById('generation-select');

// Elementos do Modal
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeButton = document.querySelector('.close-button');

// Variáveis de estado para paginação local
let allPokemonsForCurrentGen = [];
let currentPage = 1;
let totalPages = 1;

// Função para exibir ou ocultar o estado de carregamento
const setLoading = (isLoading) => {
    loadingElement.style.display = isLoading ? 'block' : 'none';
    charactersContainer.style.display = isLoading ? 'none' : 'flex';
};

// Função para renderizar os cards dos Pokémons de uma página específica
const renderPokemons = (pokemons) => {
    charactersContainer.innerHTML = '';
    
    pokemons.forEach((pokemon) => {
        const card = document.createElement('div');
        card.classList.add('character-card');

        const imageUrl = pokemon.sprites.front_default;

        const typeBadges = document.createElement('div');
        typeBadges.classList.add('type-badges');

        pokemon.types.forEach(typeInfo => {
            const typeBadge = document.createElement('span');
            typeBadge.classList.add('type-badge', `type-${typeInfo.type.name}`);
            typeBadge.textContent = typeInfo.type.name.toUpperCase();
            typeBadges.appendChild(typeBadge);
        });

        card.innerHTML = `
            <img src="${imageUrl}" alt="${pokemon.name}" class="character-image">
            <div class="card-content">
                <h3 class="character-name">${pokemon.name.toUpperCase()}</h3>
                <div class="ranking">ID: <span>${pokemon.id}</span></div>
                <p class="details">Peso: ${pokemon.weight / 10} kg</p>
                <p class="details">Altura: ${pokemon.height * 10} cm</p>
            </div>
        `;
        
        card.querySelector('.card-content').appendChild(typeBadges);
        charactersContainer.appendChild(card);

        card.addEventListener('click', () => {
            showPokemonDetails(pokemon);
        });
    });
};

// Função para exibir os detalhes do Pokémon no modal
const showPokemonDetails = (pokemon) => {
    modalBody.innerHTML = `
        <h2>${pokemon.name.toUpperCase()}</h2>
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" class="modal-image">
        <p><strong>ID:</strong> ${pokemon.id}</p>
        <p><strong>Altura:</strong> ${pokemon.height * 10} cm</p>
        <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
        <p><strong>Habilidades:</strong> ${pokemon.abilities.map(a => a.ability.name).join(', ')}</p>
        <p><strong>Estatísticas Base:</strong></p>
        <ul>
            ${pokemon.stats.map(s => `<li><strong>${s.stat.name}:</strong> ${s.base_stat}</li>`).join('')}
        </ul>
    `;
    modal.style.display = 'block';
};

// Fechar o modal ao clicar no botão de fechar
closeButton.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Fechar o modal ao clicar fora dele
window.addEventListener('click', (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
});

// Função para buscar os dados de um Pokémon individual
const fetchPokemonData = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Erro ao buscar dados do Pokémon: ${response.status}`);
    }
    return await response.json();
};

// Função para buscar a lista de Pokémon de uma geração
const fetchPokemonsForGeneration = async (url) => {
    setLoading(true);
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }
        const data = await response.json();
        
        const pokemonPromises = data.pokemon_species.map(p => fetchPokemonData(p.url.replace('-species', '')));
        const pokemons = await Promise.all(pokemonPromises);
        
        pokemons.sort((a, b) => a.id - b.id);

        allPokemonsForCurrentGen = pokemons;
        currentPage = 1;
        totalPages = Math.ceil(allPokemonsForCurrentGen.length / POKEMONS_PER_PAGE);
        
        renderCurrentPage();

    } catch (error) {
        console.error('Ocorreu um erro ao buscar os Pokémon:', error);
        charactersContainer.innerHTML = `<p class="error-message">Ops! Ocorreu um erro ao carregar os Pokémon. Tente novamente mais tarde.</p>`;
    } finally {
        setLoading(false);
    }
};

// Função para renderizar a página atual a partir da lista completa
const renderCurrentPage = () => {
    const startIndex = (currentPage - 1) * POKEMONS_PER_PAGE;
    const endIndex = startIndex + POKEMONS_PER_PAGE;
    const pokemonsToRender = allPokemonsForCurrentGen.slice(startIndex, endIndex);

    renderPokemons(pokemonsToRender);
    updatePaginationButtons();
};

// Função para atualizar o estado dos botões de paginação
const updatePaginationButtons = () => {
    prevButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;
};

// Adiciona os event listeners aos botões
prevButton.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        renderCurrentPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

nextButton.addEventListener('click', () => {
    if (currentPage < totalPages) {
        currentPage++;
        renderCurrentPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// Função para buscar as gerações e preencher o seletor
const fetchGenerations = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}generation/`);
        const data = await response.json();
        
        data.results.forEach(generation => {
            const option = document.createElement('option');
            option.value = generation.url;
            option.textContent = generation.name.toUpperCase().replace('-', ' ');
            generationSelect.appendChild(option);
        });

        // Adiciona um listener para buscar os pokemons da geração selecionada
        generationSelect.addEventListener('change', (event) => {
            const selectedUrl = event.target.value;
            fetchPokemonsForGeneration(selectedUrl);
        });

        // Carrega a primeira geração por padrão
        if (data.results.length > 0) {
            fetchPokemonsForGeneration(data.results[0].url);
        }

    } catch (error) {
        console.error('Erro ao carregar as gerações:', error);
    }
};

// Inicia a aplicação buscando as gerações
document.addEventListener('DOMContentLoaded', () => {
    fetchGenerations();
});