/* ==========================================
   DADOS DINÂMICOS
========================================== */

const benefits = [

    {
        title: "Monitoramento",
        description:
        "Mapeamento rápido e detalhado das lavouras."
    },
    
    {
        title: "Redução de Custos",
        description:
        "Menor desperdício de insumos agrícolas."
    },
    
    {
        title: "Agricultura de Precisão",
        description:
        "Tomada de decisões baseada em dados."
    }
    
    ];
    
    const gallery = [
    
    {
        image:
        "https://images.unsplash.com/photo-1508614999368-9260051292e5",
        title:
        "Drone monitorando plantação"
    },
    
    {
        image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399",
        title:
        "Análise aérea da lavoura"
    },
    
    {
        image:
        "https://images.unsplash.com/photo-1500937386664-56d1dfef3854",
        title:
        "Tecnologia aplicada ao campo"
    }
    
    ];
    
    const faqData = [
    
    {
        question:
        "Os drones substituem inspeções humanas?",
    
        answer:
        "Não. Eles complementam e aceleram a coleta de informações."
    },
    
    {
        question:
        "Drones podem pulverizar defensivos?",
    
        answer:
        "Sim. Existem modelos específicos para pulverização agrícola."
    },
    
    {
        question:
        "Vale a pena para pequenas propriedades?",
    
        answer:
        "Sim. Dependendo da operação, o retorno pode ser bastante rápido."
    }
    
    ];
    
    /* ==========================================
       RENDER BENEFÍCIOS
    ========================================== */
    
    function renderBenefits(){
    
        const container =
        document.getElementById(
            "benefitsContainer"
        );
    
        benefits.forEach(item => {
    
            container.innerHTML += `
                <article class="card">
    
                    <h3>${item.title}</h3>
    
                    <p>${item.description}</p>
    
                </article>
            `;
        });
    }
    
    renderBenefits();
    
    /* ==========================================
       RENDER GALERIA
    ========================================== */
    
    function renderGallery(){
    
        const track =
        document.getElementById(
            "carouselTrack"
        );
    
        gallery.forEach((item,index)=>{
    
            track.innerHTML += `
    
            <article
                class="slide ${index===0 ? "active" : ""}">
    
                <img
                    src="${item.image}"
                    alt="${item.title}">
    
                <h3>${item.title}</h3>
    
            </article>
            `;
        });
    
    }
    
    renderGallery();
    
    /* ==========================================
       CARROSSEL
    ========================================== */
    
    let currentSlide = 0;
    
    function updateCarousel(){
    
        const slides =
        document.querySelectorAll(".slide");
    
        slides.forEach(slide =>
            slide.classList.remove("active")
        );
    
        slides[currentSlide]
            .classList.add("active");
    }
    
    document
    .querySelector(".next")
    .addEventListener("click",()=>{
    
        const slides =
        document.querySelectorAll(".slide");
    
        currentSlide++;
    
        if(currentSlide >= slides.length){
            currentSlide = 0;
        }
    
        updateCarousel();
    });
    
    document
    .querySelector(".prev")
    .addEventListener("click",()=>{
    
        const slides =
        document.querySelectorAll(".slide");
    
        currentSlide--;
    
        if(currentSlide < 0){
            currentSlide = slides.length - 1;
        }
    
        updateCarousel();
    });
    
    /* ==========================================
       FAQ
    ========================================== */
    
    function renderFAQ(){
    
        const container =
        document.getElementById(
            "faqContainer"
        );
    
        faqData.forEach(item=>{
    
            container.innerHTML += `
    
            <div class="accordion-item">
    
                <button
                    class="accordion-header">
    
                    ${item.question}
    
                </button>
    
                <div
                    class="accordion-content">
    
                    <p>${item.answer}</p>
    
                </div>
    
            </div>
    
            `;
        });
    
        initAccordion();
    }
    
    renderFAQ();
    
    function initAccordion(){
    
        const buttons =
        document.querySelectorAll(
            ".accordion-header"
        );
    
        buttons.forEach(button=>{
    
            button.addEventListener(
                "click",
                ()=>{
    
                const content =
                button.nextElementSibling;
    
                content.classList.toggle(
                    "active"
                );
    
            });
        });
    }
    
    /* ==========================================
       ALTO CONTRASTE
    ========================================== */
    
    document
    .getElementById(
        "contrastToggle"
    )
    .addEventListener(
        "click",
        ()=>{
    
        document.body.classList.toggle(
            "high-contrast"
        );
    
    });
    
    /* ==========================================
       TAMANHO DA FONTE
    ========================================== */
    
    let fontSize = 16;
    
    document
    .getElementById(
        "increaseFont"
    )
    .addEventListener(
        "click",
        ()=>{
    
        fontSize += 2;
    
        document.body.style.fontSize =
        fontSize + "px";
    
    });
    
    document
    .getElementById(
        "decreaseFont"
    )
    .addEventListener(
        "click",
        ()=>{
    
        fontSize -= 2;
    
        if(fontSize < 12)
            fontSize = 12;
    
        document.body.style.fontSize =
        fontSize + "px";
    
    });
    
    /* ==========================================
       SCROLL REVEAL
    ========================================== */
    
    const observer =
    new IntersectionObserver(
    
    (entries)=>{
    
        entries.forEach(entry=>{
    
            if(entry.isIntersecting){
    
                entry.target.classList.add(
                    "visible"
                );
            }
    
        });
    
    },
    {
        threshold:0.2
    });
    
    document
    .querySelectorAll(".reveal")
    .forEach(section=>{
    
        observer.observe(section);
    
    });