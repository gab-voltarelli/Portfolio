        // Acervo de Projetos Artísticos dos Alunos
        const projects = [
            {
                title: "Ariana Grande- Revista",
                author: "Gabriel Voltarelli",
                category: "Diagramação e Figma",
                image: "img/ari.png",
                description: "Diagramação de página dupla com o tema 'Ariana Grande'. Apresenta uma composição equilibrada com o título 'ARIANA' em fonte serifada e 'GRANDE' em fonte sans-serif bold. O layout utiliza duas fotografias icônicas em preto e branco: um close-up com máscara de orelhas de coelho e colar de diamantes, e uma imagem de corpo inteiro no estilo 'Dangerous Woman'. Inclui texto biográfico (dummy text) e um microfone vintage, demonstrando o uso de grids simétricos e hierarquia tipográfica."
            },
            {
                title: "Carros- Revista",
                author: "Gabriel Voltarelli",
                category: "Diagramação e Figma",
                image: "img/carros.png",
                description: "Layout dinâmico de página inteira que combina sobreposição de recortes fotográficos, grid colunar e elementos de marcação em vermelho para criar leitura fluida e destacar os veículos principais. Projeto focado em hierarquia visual, uso de ícones e estruturação de texto para publicações impressas ou digitais."
            },
            {
                title: "Copa do Mundo- App",
                author: "Gabriel Voltarelli",
                category: "Protótipo e Figma",
                image: "img/copa.png",
                description: "O projeto contempla o fluxo completo do usuário (user flow), incluindo telas de login, home, e-commerce de uniformes, apostas esportivas, ranking, venda de ingressos, informações da Copa 2026 e rede de apoio. A identidade visual utiliza as cores canarinho (verde, amarelo e azul) com elementos gráficos temáticos do futebol brasileiro."
            },
            {
                title: "Glee Landing Page — Projeto de Captura de Dados e UI Design",
                author: "Gabriel Voltarelli",
                category: "Programação e Front-End",
                image: "img/glee.png",
                description: "Inspirada no universo da série Glee. O design traz a marca registrada do coral 'New Directions', utilizando uma paleta de cores vibrante em amarelo, azul e rosa choque. A interface conta com campos estilizados (Nome Artístico, E-mail McKinley High), placeholders com referências à série (como Rachel Berry) e um botão de ação (CTA) personalizado com a frase 'Don't Stop Believin'."
            },
            {
                title: "Kripta Tech- Logotipo",
                author: "Gabriel Voltarelli e Letícia Mendes",
                category: "Identidade Visual",
                image: "img/logo.png",
                description: "O símbolo traz um monograma estilizado da letra 'K', construído com formas geométricas de ângulos acentuados e sobreposições. O visual combina um gradiente moderno em tons de roxo e azul elétrico com elementos em preto e uma linha de órbita fluida, transmitindo inovação, tecnologia e dinamismo. A tipografia do nome é futurista e customizada, reforçando o posicionamento do setor de tecnologia."
            },
            {
                title: "Manual Antirracista- Cartilha",
                author: "Gabriel Voltarelli",
                category: "Diagramação e Illustrator",
                image: "img/manual.png",
                description: "Projeto gráfico focado em comunicação social e conscientização. A capa e o projeto visual combinam ilustração simbólica de diversidade, grafismos afro e hierarquia tipográfica marcante para estruturar um guia prático, acessível e visualmente dinâmico."
            },
            {
                title: "McDonald's- Cartaz Promocional",
                author: "Gabriel Voltarelli",
                category: "Composição Visual",
                image: "img/mc.png",
                description: "O projeto foca em apelo visual comercial através da composição de fotos de produto, contraste forte de cores primárias, tipografia expansiva e criação de selo promocional. Ideal para demonstrar técnicas de design focado em vendas, tratamento de imagem e branding para grandes marcas."
            },
            {
                title: "Polaris- Site",
                author: "Gabriel Voltarelli",
                category: "Prototipação e Front-End",
                image: "img/polaris.png",
                description: "Mapeamento do fluxo de telas do usuário para ambiente virtual de aprendizagem, englobando desde a área de login até vídeo-aulas, cronograma semanal e apresentação de professores. Projeto focado em usabilidade, organização de informações didáticas e identidade visual moderna em tons de azul."
            }
        ];

        // Seletores do DOM
        const galleryGrid = document.getElementById('gallery-grid');
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxTag = document.getElementById('lightbox-tag');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxAuthor = document.getElementById('lightbox-author');
        const lightboxDescription = document.getElementById('lightbox-description');
        const lightboxCounter = document.getElementById('lightbox-counter');

        const closeBtn = document.getElementById('close-btn');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');

        let currentIndex = 0;

        // Renderização dos Quadros na Galeria
        function renderGallery() {
            galleryGrid.innerHTML = '';
            projects.forEach((proj, index) => {
                const card = document.createElement('div');
                card.className = 'project-card';
                card.innerHTML = `
                    <div class="thumbnail-container">
                        <img src="${proj.image}" alt="${proj.title}" class="project-thumbnail" loading="lazy">
                    </div>
                    <div class="card-details">
                        <span class="card-tag">${proj.category}</span>
                        <h3 class="card-title">${proj.title}</h3>
                        <p class="card-author">Por ${proj.author}</p>
                    </div>
                `;
                card.addEventListener('click', () => openLightbox(index));
                galleryGrid.appendChild(card);
            });
        }

        // Atualização do Modal com dados da obra
        function updateLightboxContent(index) {
            const proj = projects[index];
            lightboxImg.src = proj.image;
            lightboxImg.alt = proj.title;
            lightboxTag.textContent = proj.category;
            lightboxTitle.textContent = proj.title;
            lightboxAuthor.textContent = `Obra concebida por ${proj.author}`;
            lightboxDescription.textContent = proj.description;
            
            // Contador formatado com dois dígitos no estilo curadoria de arte (ex: "03 / 08")
            const currentFormatted = String(index + 1).padStart(2, '0');
            const totalFormatted = String(projects.length).padStart(2, '0');
            lightboxCounter.textContent = `${currentFormatted} / ${totalFormatted}`;
        }

        function openLightbox(index) {
            currentIndex = index;
            updateLightboxContent(currentIndex);
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
        }

        function navigate(direction) {
            currentIndex += direction;
            if (currentIndex >= projects.length) currentIndex = 0;
            if (currentIndex < 0) currentIndex = projects.length - 1;
            updateLightboxContent(currentIndex);
        }

        // Listeners de Interação
        closeBtn.addEventListener('click', closeLightbox);
        prevBtn.addEventListener('click', () => navigate(-1));
        nextBtn.addEventListener('click', () => navigate(1));

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') navigate(1);
            if (e.key === 'ArrowLeft') navigate(-1);
        });

        // Inicializa a galeria
        renderGallery();