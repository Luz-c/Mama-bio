// Contact page specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
  // FAQ Accordion functionality
  const faqItems = document.querySelectorAll(".faq-item")

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question")

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active")

      // Close all FAQ items
      faqItems.forEach((faqItem) => {
        faqItem.classList.remove("active")
      })

      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add("active")
      }
    })
  })

  // Enhanced form handling
  const contactForm = document.getElementById("contactForm")

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault()

      // Get form data
      const formData = new FormData(this)
      const prenom = formData.get("prenom")
      const nom = formData.get("nom")
      const email = formData.get("email")
      const telephone = formData.get("telephone")
      const sujet = formData.get("sujet")
      const message = formData.get("message")

      // Create enhanced WhatsApp message
      const whatsappMessage = `🌿 *Nouveau message depuis le site Mama Bio*

👤 *Contact:*
• Nom: ${prenom} ${nom}
• Email: ${email}
${telephone ? `• Téléphone: ${telephone}` : ""}

📋 *Sujet:* ${sujet}

💬 *Message:*
${message}

---
Envoyé depuis mamabio.com`

      // Encode message for URL
      const encodedMessage = encodeURIComponent(whatsappMessage)

      // Show loading state
      const submitBtn = this.querySelector(".submit-btn")
      const originalText = submitBtn.innerHTML
      submitBtn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Envoi en cours...'
      submitBtn.disabled = true

      // Simulate processing time
      setTimeout(() => {
        // Open WhatsApp
        window.open(`https://wa.me/22966903409?text=${encodedMessage}`, "_blank")

        // Reset form
        this.reset()

        // Reset button
        submitBtn.innerHTML = originalText
        submitBtn.disabled = false

        // Show success message
        showNotification("Votre message a été préparé pour WhatsApp. Merci de votre intérêt !", "success")
      }, 1500)
    })
  }

  // Floating label animation for form inputs
  const formGroups = document.querySelectorAll(".form-group")

  formGroups.forEach((group) => {
    const input = group.querySelector("input, textarea")
    const label = group.querySelector("label")

    if (input && label) {
      // Check if input has value on page load
      if (input.value.trim() !== "") {
        label.classList.add("active")
      }

      input.addEventListener("focus", () => {
        label.classList.add("active")
      })

      input.addEventListener("blur", () => {
        if (input.value.trim() === "") {
          label.classList.remove("active")
        }
      })
    }
  })

  // Animate stats on scroll
  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -100px 0px",
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll(".stat-number")

        statNumbers.forEach((stat) => {
          const finalValue = stat.textContent
          const isNumber = !isNaN(Number.parseInt(finalValue))

          if (isNumber) {
            const target = Number.parseInt(finalValue)
            animateNumber(stat, 0, target, 2000)
          }
        })

        statsObserver.unobserve(entry.target)
      }
    })
  }, observerOptions)

  const heroStats = document.querySelector(".hero-stats")
  if (heroStats) {
    statsObserver.observe(heroStats)
  }

  // Animate method cards on scroll
  const methodCards = document.querySelectorAll(".method-card")
  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1"
            entry.target.style.transform = "translateY(0)"
          }, index * 200)
          cardObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.2 },
  )

  methodCards.forEach((card) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(50px)"
    card.style.transition = "all 0.6s ease"
    cardObserver.observe(card)
  })
})

// Utility functions
function animateNumber(element, start, end, duration) {
  const startTime = performance.now()

  function updateNumber(currentTime) {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)

    const current = Math.floor(start + (end - start) * easeOutQuart(progress))
    element.textContent = current + (element.textContent.includes("%") ? "%" : "")

    if (progress < 1) {
      requestAnimationFrame(updateNumber)
    } else {
      element.textContent = end + (element.textContent.includes("%") ? "%" : "")
    }
  }

  requestAnimationFrame(updateNumber)
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4)
}

function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.innerHTML = `
        <div class="notification-content">
            <i class="bx ${type === "success" ? "bx-check-circle" : "bx-info-circle"}"></i>
            <span>${message}</span>
        </div>
    `

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === "success" ? "var(--green-color)" : "var(--orange-color)"};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `

  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Remove after 5 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(400px)"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 5000)
}
