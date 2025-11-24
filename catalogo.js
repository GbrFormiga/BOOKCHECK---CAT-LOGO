document.addEventListener('DOMContentLoaded', () => {


    const catalogoContainer = document.getElementById('categorias-container');
    const modal = document.getElementById('modal-livro');
    const fecharModal = document.querySelector('.fechar-modal');
    const detalhesLivroDiv = document.getElementById('detalhes-livro');

    //Agrupa Livros por Categoria
    const livrosPorCategoria = livros.reduce((acc, livro) => {
        if (!acc[livro.categoria]) {
            acc[livro.categoria] = [];
        }
        livro.preco = PRECO_ALUGUEL;
        acc[livro.categoria].push(livro);
        return acc;
    }, {});

   

    //Renderiza o Catálogo na Página
    function renderizarCatalogo() {
        catalogoContainer.innerHTML = '';
        
        for (const categoria in livrosPorCategoria) {
            const categoriaDiv = document.createElement('div');
            categoriaDiv.classList.add('categoria');
            
            categoriaDiv.innerHTML = `<h3>${categoria}</h3><div class="livros-lista"></div>`;
            
            const listaLivrosDiv = categoriaDiv.querySelector('.livros-lista');

            livrosPorCategoria[categoria].forEach(livro => {
               
                const statusText = livro.disponivel ? "Disponível" : "Indisponível";
                const statusClass = livro.disponivel ? "status-disponivel" : "status-indisponivel";
                
                const card = document.createElement('div');
                card.classList.add('livro-card');
                card.dataset.id = livro.id;
                
                card.innerHTML = `
                    <img src="${livro.imagem}" alt="Capa do livro ${livro.titulo}">
                    <h4>${livro.titulo}</h4>
                    <p>${livro.preco}</p>
                    <span class="${statusClass}">${statusText}</span> 
                `;
                
               
                card.addEventListener('click', () => abrirModal(livro));
                
                listaLivrosDiv.appendChild(card);
            });

            catalogoContainer.appendChild(categoriaDiv);
        }
    }

    //Função para Abrir o Modal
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


    //Função para Fechar o Modal
    fecharModal.addEventListener('click', () => {
        modal.style.display = "none";
    });

    // Fecha o modal se o usuário clicar fora dele
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

    // Inicia a renderização
    renderizarCatalogo();
});