// Nossos dados (simulando um banco de dados)
const videoData = {
    series: [
        {
            titulo: "musica",
            temporadas: [
                {
                    titulo: "",
                    episodios: [
                        { titulo: "Episódio 1", link: "https://www.youtube.com/embed/qfFpCBaLyLs?" },
                        { titulo: "Episódio 2", link: "https://drive.google.com/file/d/VIDEO-ID-2/preview" }
                    ]
                },
                {
                    titulo: "Temporada 2",
                    episodios: [
                        { titulo: "Episódio 1", link: "https://drive.google.com/file/d/VIDEO-ID-3/preview" },
                        { titulo: "Episódio 2", link: "https://drive.google.com/file/d/VIDEO-ID-4/preview" }
                    ]
                }
            ]
        }
    ],
    filmes: [
        { titulo: "Aposta Maxima (2013)", link: "https://www.youtube.com/embed/aC88bb_eFPU?si=3SGMvvq3E8ID7nhk?autoplay=1" },
        { titulo: "Filme Exemplo 2", link: "https://www.facebook.com/plugins/video.php?" }
    ]
};

// Seleciona os elementos do HTML
const playerContainer = document.getElementById('video-player');
const seriesContainer = document.getElementById('series');
const filmesContainer = document.getElementById('filmes');
const tabLinks = document.querySelectorAll('.tab-link');

// Função para renderizar o player de vídeo
function renderVideo(videoLink) {
    playerContainer.innerHTML = `<iframe src="${videoLink}" allowfullscreen></iframe>`;
}

// Função para renderizar as séries
function renderSeries() {
    seriesContainer.innerHTML = ''; // Limpa o conteúdo
    videoData.series.forEach(serie => {
        const serieDiv = document.createElement('div');
        serieDiv.classList.add('series-item');
        serieDiv.innerHTML = `<h3 class="series-title">${serie.titulo}</h3>`;

        serie.temporadas.forEach(temporada => {
            const temporadaDiv = document.createElement('div');
            temporadaDiv.classList.add('season-list');
            temporadaDiv.innerHTML = `<p class="season-title">${temporada.titulo}</p>`;

            const episodiosUl = document.createElement('ul');
            temporada.episodios.forEach(episodio => {
                const episodioLi = document.createElement('li');
                episodioLi.classList.add('episode-item');
                episodioLi.textContent = episodio.titulo;
                episodioLi.addEventListener('click', () => renderVideo(episodio.link));
                episodiosUl.appendChild(episodioLi);
            });
            temporadaDiv.appendChild(episodiosUl);
            serieDiv.appendChild(temporadaDiv);
        });
        seriesContainer.appendChild(serieDiv);
    });
}

// Função para renderizar os filmes
function renderFilmes() {
    filmesContainer.innerHTML = ''; // Limpa o conteúdo
    videoData.filmes.forEach(filme => {
        const filmeDiv = document.createElement('div');
        filmeDiv.classList.add('movie-item');
        filmeDiv.innerHTML = `<h3 class="movie-title">${filme.titulo}</h3>`;
        filmeDiv.addEventListener('click', () => renderVideo(filme.link));
        filmesContainer.appendChild(filmeDiv);
    });
}

// Função para gerenciar a troca de abas
function switchTab(tabId) {
    const tabs = document.querySelectorAll('.tab-content');
    const links = document.querySelectorAll('.tab-link');

    tabs.forEach(tab => {
        tab.classList.add('hidden');
    });
    
    links.forEach(link => {
        link.classList.remove('active');
    });

    document.getElementById(tabId).classList.remove('hidden');
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
}

// Adiciona eventos de clique às abas
tabLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault(); // Impede o comportamento padrão do link
        const tabId = event.target.getAttribute('data-tab');
        switchTab(tabId);
    });
});

// Inicializa a página
document.addEventListener('DOMContentLoaded', () => {
    renderSeries();
    renderFilmes();
});