const botaoBuscar = document.getElementById('btn-buscar');
const inputTitulo = document.getElementById('input-titulo');
const containerResultado = document.getElementById('resultado');

botaoBuscar.addEventListener('click', buscarLivro);

inputTitulo.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        buscarLivro();
    }
});

function buscarLivro() {
    const termoBusca = inputTitulo.value.trim();

    if (termoBusca === '') {
        containerResultado.innerHTML = '<p class="erro-mensagem">Por favor, digite o título de um livro.</p>';
        return;
    }

    containerResultado.innerHTML = '<p>Buscando informações...</p>';

    const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(termoBusca)}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao conectar com a API');
            }
            return response.json(); 
        })
        .then(data => {
            if (data.docs && data.docs.length > 0) {
                const livro = data.docs[0]; 

                const titulo = livro.title || 'Título indisponível';
                const autores = livro.author_name ? livro.author_name.join(', ') : 'Autor desconhecido';
                const ano = livro.first_publish_year || 'Ano não informado';
                
                const capaUrl = livro.cover_i 
                    ? `https://covers.openlibrary.org/b/id/${livro.cover_i}-M.jpg` 
                    : 'https://via.placeholder.com/150x220?text=Sem+Capa';

                containerResultado.innerHTML = `
                    <div class="card-livro">
                        <img src="${capaUrl}" alt="Capa do livro ${titulo}" class="capa-livro">
                        <div class="info-livro">
                            <h2>${titulo}</h2>
                            <p><strong>Autor(es):</strong> ${autores}</p>
                            <p><strong>Primeira Publicação:</strong> ${ano}</p>
                        </div>
                    </div>
                `;
            } else {
                containerResultado.innerHTML = '<p class="erro-mensagem">Livro não encontrado. Tente outro título!</p>';
            }
        })
        .catch(error => {
            console.error('Erro na requisição:', error);
            containerResultado.innerHTML = '<p class="erro-mensagem">Ocorreu um erro ao buscar os dados. Verifique sua conexão e tente novamente.</p>';
        });
}