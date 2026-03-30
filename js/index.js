// Armazenar o perfil ativo no localStorage quando clicar
document.querySelectorAll('.profile').forEach(profile => {
    profile.addEventListener('click', (e) => {
        // Obter o link dentro do perfil
        const link = profile.querySelector('a');
        
        // Se houver um link, permitir navegação
        if (link && e.target.closest('a')) {
            // Extrair nome e imagem do perfil
            const profileName = profile.querySelector('figcaption').textContent;
            const profileImage = profile.querySelector('img').src;
            
            // Armazenar no localStorage com as chaves esperadas pelo catalogo
            localStorage.setItem('perfilAtivoNome', profileName);
            localStorage.setItem('perfilAtivoImagem', profileImage);
        }
    });
});