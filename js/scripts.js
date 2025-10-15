        // 🎯 ELEMENTOS DA TELA
        const homeScreen = document.getElementById('homeScreen');
        const optionsScreen = document.getElementById('optionsScreen');
        const loginButton = document.getElementById('loginButton');

        // 🔄 FUNÇÃO PARA TELA DE OPÇÕES
        loginButton.addEventListener('click', function() {
            // Efeito de loading
            const originalText = loginButton.innerHTML;
            loginButton.innerHTML = '<span class="loading"></span> Acessando...';
            loginButton.disabled = true;
            
            setTimeout(() => {
                homeScreen.classList.add('hidden');
                optionsScreen.classList.remove('hidden');
                loginButton.innerHTML = originalText;
                loginButton.disabled = false;
            }, 800);
        });

        // ↩️ VOLTAR À TELA INICIAL
        function goBack() {
            optionsScreen.classList.add('hidden');
            homeScreen.classList.remove('hidden');
        }

        // 🏠 VOLTAR AO SITE PRINCIPAL
        function goToMainSite() {
            window.location.href = 'index.html';
        }

        // 📊 REDIRECIONAMENTO GRAFANA
        function redirectToGrafana() {
            const button = event.target.closest('button');
            const originalText = button.innerHTML;
            button.innerHTML = '<span class="loading"></span> Conectando...';
            button.disabled = true;
            
            setTimeout(() => {
                window.open('http://grafana.infrawatch.com.br:3000/', '_blank');
                button.innerHTML = originalText;
                button.disabled = false;
            }, 1000);
        }

        // 💼 REDIRECIONAMENTO ZOHO
        function redirectToZoho() {
            const button = event.target.closest('button');
            const originalText = button.innerHTML;
            button.innerHTML = '<span class="loading"></span> Conectando...';
            button.disabled = true;
            
            setTimeout(() => {
                window.open('https://desk.zoho.com/', '_blank');
                button.innerHTML = originalText;
                button.disabled = false;
            }, 1000);
        }

        // ⌨️ TECLA ESC PARA VOLTAR
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                goBack();
            }
        });