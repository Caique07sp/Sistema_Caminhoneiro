// public/script.js

// URL base do seu backend (se estiver usando). Descomente e ajuste se for usar um backend.
// const BACKEND_URL = 'http://localhost:3000';

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Smooth Scroll (Rolagem Suave) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            // Garante que links como "#home" funcionem mesmo em outras páginas
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            } else { // Se for um link para outra página, redireciona normalmente
                window.location.href = targetId;
            }

            // Fecha o menu hambúrguer em mobile após clicar no link
            if (window.innerWidth <= 768) {
                const navMenu = document.querySelector('.nav-menu');
                const hamburger = document.querySelector('.hamburger-menu');
                if (navMenu && hamburger && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });

    // --- 2. Menu Hambúrguer (Responsividade) ---
    const hamburger = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // --- 3. Animação de Revelação ao Scroll (Intersection Observer) ---
    const revealElementsFadeUp = document.querySelectorAll('.reveal-fade-up');
    const revealElementsZoom = document.querySelectorAll('.reveal-zoom');
    const revealElementsScale = document.querySelectorAll('.reveal-scale');

    const observerOptions = {
        root: null, // Observa a viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% do elemento visível para ativar
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Desobserva após a animação
            }
        });
    }, observerOptions);

    revealElementsFadeUp.forEach(el => observer.observe(el));
    revealElementsZoom.forEach(el => observer.observe(el));
    revealElementsScale.forEach(el => observer.observe(el));

    // --- 4. Animação do Hero Content (garantir que rode uma vez ao carregar) ---
    const animatedHeroElements = document.querySelectorAll('.hero-content .animated-text, .hero-content .animated-btn');
    animatedHeroElements.forEach(el => {
        el.style.animation = 'none';
        void el.offsetWidth; // Trigger reflow
        el.style.animation = null;
    });

    // --- 5. Slider de Depoimentos ---
    const testimonialsContainer = document.querySelector('.testimonial-slider');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;

    if (testimonialsContainer && prevBtn && nextBtn) {
        const totalItems = testimonialsContainer.children.length;

        function updateSliderPosition() {
            if (testimonialsContainer.children.length === 0) return;

            const itemWidth = testimonialsContainer.querySelector('.testimonial-item').offsetWidth;
            testimonialsContainer.style.transform = `translateX(${-currentIndex * itemWidth}px)`;
        }

        nextBtn.addEventListener('click', () => {
            if (currentIndex < totalItems - 1) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateSliderPosition();
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = totalItems - 1;
            }
            updateSliderPosition();
        });

        window.addEventListener('resize', updateSliderPosition);
        updateSliderPosition(); // Inicializa o slider
    }


    // --- Funções para Pop-ups de Mensagem Personalizados ---
    const alertModal = document.getElementById('custom-alert-modal');
    const alertTitle = document.getElementById('custom-alert-title');
    const alertMessage = document.getElementById('custom-alert-message');
    const alertCloseBtn = alertModal ? alertModal.querySelector('.custom-modal-close') : null;
    const alertOkBtn = alertModal ? alertModal.querySelector('.custom-modal-btn') : null;

    const successModal = document.getElementById('custom-success-modal');
    const successTitle = document.getElementById('custom-success-title');
    const successMessage = document.getElementById('custom-success-message');
    const successCloseBtn = successModal ? successModal.querySelector('.custom-modal-close') : null;
    const successOkBtn = successModal ? successModal.querySelector('.custom-modal-btn') : null;

    function showCustomAlert(title, message) {
        if (!alertModal) return;
        alertTitle.textContent = title;
        alertMessage.textContent = message;
        alertModal.classList.add('show');
    }

    function hideCustomAlert() {
        if (!alertModal) return;
        alertModal.classList.remove('show');
    }

    function showCustomSuccess(title, message) {
        if (!successModal) return;
        successTitle.textContent = title;
        successMessage.textContent = message;
        successModal.classList.add('show');
    }

    function hideCustomSuccess() {
        if (!successModal) return;
        successModal.classList.remove('show');
    }

    // Adiciona event listeners para fechar os modais
    if (alertCloseBtn) alertCloseBtn.addEventListener('click', hideCustomAlert);
    if (alertOkBtn) alertOkBtn.addEventListener('click', hideCustomAlert);
    if (successCloseBtn) successCloseBtn.addEventListener('click', hideCustomSuccess);
    if (successOkBtn) successOkBtn.addEventListener('click', hideCustomSuccess);

    // Fecha os modais se clicar fora deles
    if (alertModal) alertModal.addEventListener('click', (e) => {
        if (e.target === alertModal) hideCustomAlert();
    });
    if (successModal) successModal.addEventListener('click', (e) => {
        if (e.target === successModal) hideCustomSuccess();
    });


    // --- 6. Submissão de Formulário de Depoimentos (se usar Backend, descomentar e ajustar) ---
    // Este bloco está comentado por padrão. Se você for usar um backend
    // (Node.js/Supabase/Firebase), precisará descomentá-lo e configurá-lo.
    // Se estiver usando Formspree, a configuração é direto no HTML e este JS é desnecessário.
    /*
    const testimonialForm = document.getElementById('testimonial-form');
    if (testimonialForm) {
        testimonialForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const nome = document.getElementById('depoimento-nome').value;
            const texto = document.getElementById('depoimento-texto').value;

            if (!nome || !texto) {
                showCustomAlert('Preencha os Campos!', 'Por favor, preencha seu nome e depoimento para enviar.');
                return;
            }

            try {
                // Exemplo de envio para um backend (Node.js/Supabase/Firebase)
                // const response = await fetch(`${BACKEND_URL}/api/depoimentos`, {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify({ nome, depoimento_texto: texto })
                // });
                // if (!response.ok) throw new Error('Erro ao enviar depoimento');
                // showCustomSuccess('Depoimento Enviado!', `Obrigado, ${nome}! Seu depoimento foi enviado e aparecerá em breve após moderação.`);
                // testimonialForm.reset();
                // loadTestimonials();

                // Apenas um alerta para demonstração sem backend:
                showCustomSuccess('Depoimento Enviado!', `Obrigado, ${nome}! Seu depoimento foi enviado e aparecerá em breve após moderação.`);
                testimonialForm.reset();

            } catch (error) {
                console.error('Erro ao enviar depoimento:', error);
                showCustomAlert('Erro no Envio!', 'Houve um erro ao enviar seu depoimento. Tente novamente mais tarde.');
            }
        });
    }
    */


    // --- 7. Sticky Header (Muda estilo ao rolar) ---
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }


    // --- 8. Lógica para o Formulário de Orçamento Interativo ---
    const orcamentoForm = document.getElementById('orcamentoForm');
    const formSteps = document.querySelectorAll('.form-step');
    const tipoServicoSelect = document.getElementById('tipoServico');
    const descricaoServicoTextarea = document.getElementById('descricaoServico');

    // Elementos da Etapa 2
    const tipoImovelSelect = document.getElementById('tipoImovel');
    const labelTipoImovel = document.getElementById('labelTipoImovel');

    // NOVOS ELEMENTOS DA ETAPA 2 PARA MUDANÇA RESIDENCIAL
    const tipoCasaSelect = document.getElementById('tipoCasa'); // Novo
    const labelTipoCasa = document.getElementById('labelTipoCasa'); // Novo
    const andarApartamentoInput = document.getElementById('andarApartamento');
    const labelAndar = document.getElementById('labelAndar');
    const temElevadorSelect = document.getElementById('temElevador'); // Novo
    const labelElevador = document.getElementById('labelElevador'); // Novo

    const itemMaiorTextarea = document.getElementById('itemMaior');
    const labelItemMaior = document.getElementById('labelItemMaior');

    // CAMPOS PARA MUDANÇA COMERCIAL E CARGAS (já existiam)
    const tipoComercioInput = document.getElementById('tipoComercio');
    const labelTipoComercio = document.getElementById('labelTipoComercio');

    const tipoCargaInput = document.getElementById('tipoCarga');
    const labelTipoCarga = document.getElementById('labelTipoCarga');

    let currentStepIndex = 0;

    function showStep(stepIndex) {
        formSteps.forEach((step, index) => {
            if (index === stepIndex) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
        currentStepIndex = stepIndex;
        if (orcamentoForm) {
            orcamentoForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Inicializa mostrando a primeira etapa (se o formulário existir)
    if (orcamentoForm) {
        showStep(currentStepIndex);
    }


    // FUNÇÃO PRINCIPAL: Reseta e ajusta os campos da Etapa 2 com base no tipo de serviço
    function resetAndAdjustStep2() {
        // --- 1. Esconde e Reseta TODOS os campos condicionais da Etapa 2 ---
        // Campos de Mudança Residencial
        if (labelTipoImovel) { labelTipoImovel.style.display = 'none'; tipoImovelSelect.style.display = 'none'; tipoImovelSelect.removeAttribute('required'); tipoImovelSelect.value = ''; }
        if (labelTipoCasa) { labelTipoCasa.style.display = 'none'; tipoCasaSelect.style.display = 'none'; tipoCasaSelect.removeAttribute('required'); tipoCasaSelect.value = ''; }
        if (labelAndar) { labelAndar.style.display = 'none'; andarApartamentoInput.style.display = 'none'; andarApartamentoInput.removeAttribute('required'); andarApartamentoInput.value = ''; }
        if (labelElevador) { labelElevador.style.display = 'none'; temElevadorSelect.style.display = 'none'; temElevadorSelect.removeAttribute('required'); temElevadorSelect.value = ''; }

        // Campos de Mudança Comercial
        if (labelTipoComercio) { labelTipoComercio.style.display = 'none'; tipoComercioInput.style.display = 'none'; tipoComercioInput.removeAttribute('required'); tipoComercioInput.value = ''; }

        // Campos de Carga
        if (labelTipoCarga) { labelTipoCarga.style.display = 'none'; tipoCargaInput.style.display = 'none'; tipoCargaInput.removeAttribute('required'); tipoCargaInput.value = ''; }

        // Campo de Item Grande / Detalhes (genérico, mas o label muda)
        if (labelItemMaior) { labelItemMaior.style.display = 'none'; itemMaiorTextarea.style.display = 'none'; itemMaiorTextarea.removeAttribute('required'); itemMaiorTextarea.value = ''; }


        // --- 2. Aplica a lógica condicional com base no TIPO DE SERVIÇO ---
        const tipoServico = tipoServicoSelect.value;

        if (tipoServico === 'Mudanca Residencial') {
            if (labelTipoImovel) { labelTipoImovel.style.display = 'block'; tipoImovelSelect.style.display = 'block'; tipoImovelSelect.setAttribute('required', 'true'); }

            if (labelItemMaior) {
                labelItemMaior.textContent = 'Possui algum item de grande porte? (Ex: piano, cofre)';
                labelItemMaior.style.display = 'block';
                itemMaiorTextarea.style.display = 'block';
            }
        } else if (tipoServico === 'Mudanca Comercial') {
            if (labelTipoComercio) {
                labelTipoComercio.style.display = 'block';
                tipoComercioInput.style.display = 'block';
                tipoComercioInput.setAttribute('required', 'true');
                tipoComercioInput.placeholder = 'Ex: Loja de roupas, Escritório, Galpão';
            }

            if (labelItemMaior) {
                labelItemMaior.textContent = 'Descreva os principais itens do comércio e detalhes do local:';
                labelItemMaior.style.display = 'block';
                itemMaiorTextarea.style.display = 'block';
                itemMaiorTextarea.setAttribute('required', 'true');
            }
        } else if (tipoServico === 'Transporte de Carga Seca' || tipoServico === 'Transporte de Carga Refrigerada') {
            if (labelTipoCarga) {
                labelTipoCarga.style.display = 'block';
                tipoCargaInput.style.display = 'block';
                tipoCargaInput.setAttribute('required', 'true');
                tipoCargaInput.placeholder = 'Ex: Pallets, Máquinas, Alimentos';
            }

            if (labelItemMaior) {
                labelItemMaior.textContent = 'Descreva dimensões (CxLxA), peso (kg) e embalagem da carga:';
                labelItemMaior.style.display = 'block';
                itemMaiorTextarea.style.display = 'block';
                itemMaiorTextarea.setAttribute('required', 'true');
            }
        } else if (tipoServico === 'Servico Especifico') {
            // Se for serviço específico, o campo de descrição da Etapa 1 já é obrigatório.
            // Aqui, o itemMaior pode ser usado para detalhes adicionais
            if (labelItemMaior) {
                labelItemMaior.textContent = 'Descreva quaisquer detalhes ou requisitos adicionais para este serviço:';
                labelItemMaior.style.display = 'block';
                itemMaiorTextarea.style.display = 'block';
            }
        }
    }


    // Lógica para mostrar/esconder campo de descrição de serviço (Etapa 1)
    if (tipoServicoSelect) {
        tipoServicoSelect.addEventListener('change', () => {
            if (tipoServicoSelect.value === 'Servico Especifico') {
                descricaoServicoTextarea.style.display = 'block';
                descricaoServicoTextarea.setAttribute('required', 'true');
            } else {
                descricaoServicoTextarea.style.display = 'none';
                descricaoServicoTextarea.removeAttribute('required');
                descricaoServicoTextarea.value = '';
            }
            resetAndAdjustStep2(); // Reajusta a Etapa 2 com base na nova seleção de serviço
        });
    }

    // Lógica condicional para campos dentro da Etapa 2 (Casa/Apartamento vs Térrea/Sobrado/Elevador)
    if (tipoImovelSelect) { // Garante que o elemento existe
        tipoImovelSelect.addEventListener('change', () => {
            // Reseta específicos de Casa/Apartamento antes de aplicar a nova lógica
            if (labelTipoCasa) { labelTipoCasa.style.display = 'none'; tipoCasaSelect.style.display = 'none'; tipoCasaSelect.removeAttribute('required'); tipoCasaSelect.value = ''; }
            if (labelAndar) { labelAndar.style.display = 'none'; andarApartamentoInput.style.display = 'none'; andarApartamentoInput.removeAttribute('required'); andarApartamentoInput.value = ''; }
            if (labelElevador) { labelElevador.style.display = 'none'; temElevadorSelect.style.display = 'none'; temElevadorSelect.removeAttribute('required'); temElevadorSelect.value = ''; }

            // Só exibe se for Mudança Residencial
            if (tipoServicoSelect.value === 'Mudanca Residencial') {
                if (tipoImovelSelect.value === 'Casa') {
                    if (labelTipoCasa) { labelTipoCasa.style.display = 'block'; tipoCasaSelect.style.display = 'block'; tipoCasaSelect.setAttribute('required', 'true'); }
                } else if (tipoImovelSelect.value === 'Apartamento') {
                    if (labelAndar) { labelAndar.style.display = 'block'; andarApartamentoInput.style.display = 'block'; andarApartamentoInput.setAttribute('required', 'true'); }
                    if (labelElevador) { labelElevador.style.display = 'block'; temElevadorSelect.style.display = 'block'; temElevadorSelect.setAttribute('required', 'true'); }
                }
            }
        });
    }

    // Lógica para avançar etapas ao clicar no botão "Próximo"
    document.querySelectorAll('.btn-next').forEach(button => {
        button.addEventListener('click', () => {
            const currentStepElement = formSteps[currentStepIndex];
            // Seleciona campos 'required' que estão VISÍVEIS
            const inputs = currentStepElement.querySelectorAll('input[required]:not([style*="display: none"]), select[required]:not([style*="display: none"]), textarea[required]:not([style*="display: none"])');
            let allFieldsFilled = true;

            inputs.forEach(input => {
                // Validação para campos text/number/email/date/textarea
                if (input.tagName !== 'SELECT' && !input.value.trim()) {
                    allFieldsFilled = false;
                    input.style.borderColor = 'red';
                }
                // Validação para selects (verifica se uma opção diferente de vazio foi selecionada)
                else if (input.tagName === 'SELECT' && !input.value) {
                    allFieldsFilled = false;
                    input.style.borderColor = 'red';
                }
                else {
                    input.style.borderColor = '#ddd';
                }
            });

            if (!allFieldsFilled) {
                showCustomAlert('Campos Obrigatórios!', 'Por favor, preencha todos os campos obrigatórios desta etapa para continuar.');
                return;
            }

            const nextStepId = button.dataset.next;
            const nextStepIndex = Array.from(formSteps).findIndex(step => step.id === nextStepId);
            if (nextStepIndex !== -1) {
                showStep(nextStepIndex);
            }
            // Chama a função de ajuste da etapa 2 se estiver indo para ela
            if (nextStepId === 'step2') {
                resetAndAdjustStep2(); // Garante que a etapa 2 se ajusta com a seleção da etapa 1
            }
        });
    });

    // Lógica para voltar etapas ao clicar no botão "Voltar"
    document.querySelectorAll('.btn-prev').forEach(button => {
        button.addEventListener('click', () => {
            const prevStepId = button.dataset.prev;
            const prevStepIndex = Array.from(formSteps).findIndex(step => step.id === prevStepId);
            if (prevStepIndex !== -1) {
                showStep(prevStepIndex);
            }
        });
    });


     // --- 9. Lógica para Enviar Orçamento para o WhatsApp ---
    if (orcamentoForm) { // Garante que o formulário de orçamento existe
        orcamentoForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Lembre-se de substituir este número pelo do caminhoneiro
            const telefoneCaminhoneiro = '5519988124357'; // Número de WhatsApp do caminhoneiro
            const nomeCliente = document.getElementById('nomeCliente').value.trim();

            let mensagem = `*SOLICITAÇÃO DE ORÇAMENTO*%0A`;
            mensagem += `------------------------------------%0A%0A`;
            mensagem += `*Cliente:* ${encodeURIComponent(nomeCliente)}%0A%0A`;

            // Mapeamento dos IDs dos campos para os nomes amigáveis no WhatsApp
            const campoMapOrdem = [
                { id: 'tipoServico', label: 'Tipo de Serviço' },
                { id: 'descricaoServico', label: 'Descrição Detalhada' },
                { id: 'tipoImovel', label: 'Tipo de Imóvel' },
                { id: 'tipoCasa', label: 'Tipo de Casa' },
                { id: 'andarApartamento', label: 'Andar do Apartamento' },
                { id: 'temElevador', label: 'Elevador no Apartamento' },
                { id: 'tipoComercio', label: 'Tipo de Comércio' },
                { id: 'tipoCarga', label: 'Tipo de Carga' },
                { id: 'itemMaior', label: 'Detalhes da Carga/Itens' },
                { id: 'origemDestino', label: 'Origem/Destino' },
                { id: 'dataPreferencia', label: 'Data Preferencial' },
                { id: 'formaPagamento', label: 'Forma de Pagamento' },
                { id: 'telefoneCliente', label: 'Telefone do Cliente' },
                { id: 'emailCliente', label: 'Email do Cliente' },
                { id: 'observacoes', label: 'Observações Adicionais' }
            ];

            campoMapOrdem.forEach(item => {
                const inputElement = document.getElementById(item.id);
                if (inputElement) {
                    let value = inputElement.value.trim();

                    let includeInMessage = false;
                    const isHiddenByStyle = inputElement.style.display === 'none';
                    const currentTipoServico = tipoServicoSelect.value;
                    const currentTipoImovel = tipoImovelSelect.value;

                    switch (item.id) {
                        case 'tipoServico':
                            includeInMessage = true;
                            break;
                        case 'descricaoServico':
                            includeInMessage = (currentTipoServico === 'Servico Especifico' && value !== '');
                            break;
                        case 'tipoImovel':
                            includeInMessage = (currentTipoServico === 'Mudanca Residencial' && value !== '');
                            break;
                        case 'tipoCasa':
                            includeInMessage = (currentTipoServico === 'Mudanca Residencial' && currentTipoImovel === 'Casa' && value !== '');
                            break;
                        case 'andarApartamento':
                            includeInMessage = (currentTipoServico === 'Mudanca Residencial' && currentTipoImovel === 'Apartamento' && value !== '');
                            break;
                        case 'temElevador':
                            includeInMessage = (currentTipoServico === 'Mudanca Residencial' && currentTipoImovel === 'Apartamento' && value !== '');
                            break;
                        case 'tipoComercio':
                            includeInMessage = (currentTipoServico === 'Mudanca Comercial' && value !== '');
                            break;
                        case 'tipoCarga':
                            includeInMessage = (['Transporte de Carga Seca', 'Transporte de Carga Refrigerada'].includes(currentTipoServico) && value !== '');
                            break;
                        case 'itemMaior':
                            if (value !== '') {
                                includeInMessage = (
                                    currentTipoServico === 'Mudanca Residencial' ||
                                    currentTipoServico === 'Mudanca Comercial' ||
                                    currentTipoServico === 'Transporte de Carga Seca' ||
                                    currentTipoServico === 'Transporte de Carga Refrigerada' ||
                                    currentTipoServico === 'Servico Especifico'
                                );
                            } else {
                                includeInMessage = false;
                            }
                            break;
                        case 'origemDestino':
                        case 'dataPreferencia':
                        case 'formaPagamento':
                        case 'telefoneCliente':
                        case 'emailCliente':
                            includeInMessage = (value !== '');
                            break;
                        case 'observacoes':
                            includeInMessage = (value !== '');
                            break;
                        case 'nomeCliente':
                            includeInMessage = false;
                            break;
                        default:
                            includeInMessage = false;
                    }

                    if (includeInMessage && !isHiddenByStyle) {
                        mensagem += `*${item.label}:* ${encodeURIComponent(value)}%0A%0A`;
                    }
                }
            });

            mensagem += `------------------------------------%0A`;
            mensagem += `_Entre em contato para finalizar o orçamento._`;

            const whatsappUrl = `https://wa.me/${telefoneCaminhoneiro}?text=${mensagem}`;
            window.open(whatsappUrl, '_blank'); // Abre a nova aba/app do WhatsApp

            // Opcional: Esconde o pop-up de sucesso ANTES do redirecionamento
            // hideCustomSuccess(); // Se você ativou os custom modals e quer ocultá-los

            // --- AQUI ESTÁ A MUDANÇA PRINCIPAL: REDIRECIONAMENTO ---
            // Usamos setTimeout para dar um breve momento para a janela/app do WhatsApp ser disparada
            setTimeout(() => {
                window.location.href = 'obrigado.html'; // Redireciona para a página de agradecimento
            }, 500); // 500 milissegundos (0.5 segundo) de atraso. Ajuste se necessário.

            // Não chame orcamentoForm.reset() ou showStep(0) aqui, pois a página será redirecionada
            // orcamentoForm.reset();
            // showStep(0);
        });
    }



    // --- Início: Configuração do CookieConsent (se você estiver usando) ---
    // Remova ou comente este bloco se não estiver usando o CookieConsent
    /*
    document.addEventListener('DOMContentLoaded', function() {
        if (typeof CookieConsent !== 'undefined') {
            CookieConsent.run({
                current_lang: 'pt',
                autoclear_cookies: true,
                page_scripts: true,

                gui_options: {
                    consent_modal: { layout: 'cloud', position: 'bottom right' },
                    preferences_modal: { layout: 'box', position: 'right', theme: 'dark' }
                },

                languages: {
                    'pt': {
                        consent_modal: {
                            title: 'Nós usamos cookies!',
                            description: 'Este site utiliza cookies para melhorar sua experiência de navegação e para fins de análise. Ao continuar, você concorda com o uso de cookies. Para saber mais ou personalizar, clique em "Gerenciar Cookies".',
                            primary_btn: { text: 'Aceitar Todos', role: 'accept_all' },
                            secondary_btn: { text: 'Gerenciar Cookies', role: 'settings' }
                        },
                        preferences_modal: {
                            title: 'Configurações de Cookies',
                            save_settings_btn: 'Salvar Preferências',
                            accept_necessary_btn: 'Aceitar Apenas Necessários',
                            close_btn_label: 'Fechar',
                            sections: [
                                { title: 'Uso de Cookies', description: 'Utilizamos cookies para garantir o funcionamento do site e para melhorar sua experiência.' },
                                { title: 'Cookies Essenciais <span class="cc-list-status"> (Sempre Ativos)</span>', description: 'Esses cookies são estritamente necessários para o funcionamento básico do site.', linkedCategory: 'necessary' },
                                { title: 'Cookies de Análise/Desempenho', description: 'Esses cookies nos ajudam a entender como os visitantes interagem com o site.', linkedCategory: 'analytics' },
                                { title: 'Mais Informações', description: 'Para mais detalhes sobre nossa política de privacidade, visite nossa <a class="cc-link" href="politica-privacidade.html">Política de Privacidade</a>.' }
                            ]
                        }
                    }
                },
                callbacks: {
                    onConsent: function(cookieconsent) {
                        console.log('Consentimento dado/atualizado:', cookieconsent.getUserPreferences());
                        if (cookieconsent.getUserPreferences().acceptedCategories.includes('analytics')) {
                            console.log('Cookies de Analytics aceitos. Carregando Google Analytics...');
                            // Coloque aqui o código real de inicialização do Google Analytics
                        }
                    }
                }
            });
        }
    });
    */
    // --- Fim: Configuração do CookieConsent ---

}); // Fim do DOMContentLoaded


// --- NOVO: Força a página a rolar para o topo quando TUDO é carregado ---
// Este evento 'load' garante que imagens, CSS, e todos os outros recursos
// foram processados antes de forçar o scroll para o topo,
// prevenindo que elementos que carregam depois "empurrem" a página.

window.addEventListener('load', () => {
    window.scrollTo(0, 0);
    console.log('Página rolada para o topo ao carregar completamente.');
});