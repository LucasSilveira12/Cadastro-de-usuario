// Function to handle form submission
function handleFormSubmit(event) {
    event.preventDefault(); // Prevent the default form submission behavior

    // Get form data
    const formData = new FormData(event.target);
    const nome = formData.get('nome');
    const idade = formData.get('idade');
    const email = formData.get('email');
    const senha = formData.get('senha');

    // Store data in localStorage to pass to Pagina2.html
    localStorage.setItem('cadastroNome', nome);
    localStorage.setItem('cadastroIdade', idade);
    localStorage.setItem('cadastroEmail', email);
    localStorage.setItem('cadastroSenha', senha);

    // Redirect to Pagina2.html
    window.location.href = 'Pagina2.html';
}

// Add event listener when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
});
