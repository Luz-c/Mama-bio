// fonctionnalité pour le menu burger
const menuIcon = document.querySelector("#menu-icon")
const navbar = document.querySelector(".navbar")

if (menuIcon && navbar) {
  menuIcon.addEventListener("click", () => {
    navbar.classList.toggle("active")
    menuIcon.classList.toggle("bx-x")
  })

  // Fermer le menu lorsque l'on clique sur un lien
  const navLinks = document.querySelectorAll(".navbar a")
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("active")
      menuIcon.classList.remove("bx-x")
    })
  })

  // Fermer le menu lorsque l'on clique en dehors du menu
  document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target) && !menuIcon.contains(e.target)) {
      navbar.classList.remove("active")
      menuIcon.classList.remove("bx-x")
    }
  })
}

// Attendre que le DOM soit entièrement chargé
document.addEventListener("DOMContentLoaded", () => {
  // Importer la bibliothèque Swiper
  const Swiper = window.Swiper

  // Initialisation de Swiper pour la page d'accueil
  if (document.querySelector(".mySwiper")) {
    const swiper = new Swiper(".mySwiper", {
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      effect: "fade",
      fadeEffect: {
        crossFade: true,
      },
    })
  }

  // Initialisation de Swiper pour la page des produits
  if (document.querySelector(".products-swiper")) {
    const productsSwiper = new Swiper(".products-swiper", {
      loop: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".products-next",
        prevEl: ".products-prev",
      },
      pagination: {
        el: ".products-pagination",
        clickable: true,
      },
      slidesPerView: 1,
      spaceBetween: 20,
      centeredSlides: true,
      breakpoints: {
        480: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 30,
          centeredSlides: false,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 40,
          centeredSlides: false,
        },
        1200: {
          slidesPerView: 4,
          spaceBetween: 40,
          centeredSlides: false,
        },
      },
    })
  }
})

// Fonctionnalité de défilement fluide pour les ancres
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Gestion de la soumission du formulaire de contact
const contactForm = document.querySelector(".contact-form")
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    // Récupérer les données du formulaire
    const formData = new FormData(this)
    const nom = formData.get("nom")
    const email = formData.get("email")
    const sujet = formData.get("sujet")
    const message = formData.get("message")

    // Créer le message WhatsApp
    const whatsappMessage = `Bonjour Mama Bio,

Nom: ${nom}
Email: ${email}
Sujet: ${sujet}

Message:
${message}`

    // Encoder le message pour l'URL
    const encodedMessage = encodeURIComponent(whatsappMessage)

    // Ouvrir WhatsApp
    window.open(`https://wa.me/22966903409?text=${encodedMessage}`, "_blank")

    // Réinitialiser le formulaire
    this.reset()

    // Afficher le message de succès
    alert("Votre message a été préparé pour WhatsApp. Merci de votre intérêt !")
  })
}

// Ajouter une animation de chargement aux images
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img")

  images.forEach((img) => {
    img.addEventListener("load", function () {
      this.style.opacity = "1"
    })

    // Si l'image est déjà chargée
    if (img.complete) {
      img.style.opacity = "1"
    }
  })
})

// Observer pour les animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = "running"
      entry.target.classList.add("animate")
    }
  })
}, observerOptions)

// Observer les éléments pour les animations
document.querySelectorAll(".box, .service-card, .product-card, .customers-container .box").forEach((el) => {
  observer.observe(el)
})
