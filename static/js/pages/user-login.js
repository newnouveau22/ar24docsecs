document.addEventListener("DOMContentLoaded", function() {
    // Fonctionnalité d'affichage/masquage du mot de passe
    const passwordToggle = document.getElementById('password-toggle');
    const passwordInput = document.getElementById('pwd_id');
    
    if (passwordToggle && passwordInput) {
        console.log('Bouton œil trouvé, fonctionnalité activée');
        
        passwordToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isPassword = passwordInput.type === 'password';
            console.log('Clic sur œil, type actuel:', passwordInput.type);
            
            if (isPassword) {
                // Afficher le mot de passe
                passwordInput.type = 'text';
                passwordToggle.classList.add('show-password');
                passwordToggle.setAttribute('aria-label', 'Masquer le mot de passe');
                console.log('Mot de passe affiché');
            } else {
                // Masquer le mot de passe
                passwordInput.type = 'password';
                passwordToggle.classList.remove('show-password');
                passwordToggle.setAttribute('aria-label', 'Afficher le mot de passe');
                console.log('Mot de passe masqué');
            }
        });
    } else {
        console.log('Éléments non trouvés:', { passwordToggle, passwordInput });
    }
}); 