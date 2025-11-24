document.addEventListener('DOMContentLoaded', () => {

    const searchInput = document.getElementById('searchInput');
    const catalogoContainer = document.getElementById('catalogo-unificado');
    
    const modal = document.getElementById('modal-livro');
    const fecharModal = document.querySelector('.fechar-modal');
    const detalhesLivroDiv = document.getElementById('detalhes-livro');

    function renderizarBusca(listaDeLivros) {
        catalogoContainer.innerHTML = '';

        if (listaDeLivros.length === 0) {
            catalogoContainer.innerHTML = '<div id="no-results">Nenhum livro encontrado. Tente outra palavra-chave.</div>';
            return;
        }

        listaDeLivros.forEach(livro => {
            const statusText = livro.disponivel ? "Disponível" : "Indisponível";
            const statusClass = livro.disponivel ? "status-disponivel" : "status-indisponivel";

            const card = document.createElement('div');
            card.classList.add('livro-card');
            card.dataset.id = livro.id;
            
            livro.preco = livro.preco || PRECO_ALUGUEL; 
            
            card.innerHTML = `
                <img src="${livro.imagem}" alt="Capa do livro ${livro.titulo}">
                <h4>${livro.titulo}</h4>
                <p>${livro.preco}</p>
                <span class="${statusClass}">${statusText}</span>
            `;
            
            card.addEventListener('click', () => abrirModal(livro));
            catalogoContainer.appendChild(card);
        });
    }

    function filtrarLivros() {
        const termoBusca = searchInput.value.toLowerCase().trim();

        if (!termoBusca) {
            renderizarBusca(livros);
            return;
        }

        const livrosFiltrados = livros.filter(livro => {
            return livro.titulo.toLowerCase().includes(termoBusca) ||
                   livro.categoria.toLowerCase().includes(termoBusca);
        });

        renderizarBusca(livrosFiltrados);
    }
    
    searchInput.addEventListener('input', filtrarLivros);

    function abrirModal(livro) {
        const statusText = livro.disponivel ? "Disponível" : "Indisponível";
        const statusClass = livro.disponivel ? "status-disponivel" : "status-indisponivel";

        detalhesLivroDiv.innerHTML = `
            <img src="${livro.imagem}" alt="Capa do livro ${livro.titulo}">
            <div class="info">
                <h3>${livro.titulo}</h3>
                <p><strong>Gênero:</strong> ${livro.categoria}</p>
                <p>${livro.sinopse}</p>
                <p class="price">Preço de Aluguel: ${livro.preco}</p>
                <span class="${statusClass}" style="font-size: 1.2em;">Status: ${statusText}</span>
            </div>
        `;
        modal.style.display = "block";
    }

    fecharModal.addEventListener('click', () => {
        modal.style.display = "none";
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

    renderizarBusca(livros);
});