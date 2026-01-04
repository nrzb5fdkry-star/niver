// ============================================
// CONFIGURAÇÕES - FÁCIL DE PERSONALIZAR
// ============================================

// Data de desbloqueio (07/02/2026 à meia-noite)
const UNLOCK_DATE = new Date("2026-02-07T00:00:00")

// Mensagens diárias românticas
const DAILY_MESSAGES = [
  "Você é o sol que ilumina meus dias e a lua que tranquiliza minhas noites. Te amo infinitamente! 💕",
  "Cada batida do meu coração sussurra seu nome. Você é meu amor eterno. ❤️",
  "Não importa quantos dias faltem, meu amor por você só cresce a cada segundo. 💗",
  "Você é a razão do meu sorriso e a dona do meu coração. Te amo, meu amor! 💖",
  "Estou contando os segundos para te abraçar e te dar o seu presente especial. 🎁💕",
  "Meu coração bate mais forte quando penso em você. Mal posso esperar pelo seu dia! 💓",
  "Você é o meu presente mais precioso. Feliz contagem regressiva para o seu dia especial! 🎉❤️",
  "Cada dia que passa é um dia mais perto de celebrar você, meu amor. Te amo! 💝",
  "Você é a música mais linda que já tocou no meu coração. Contando os dias para te comemorar! 🎶💕",
  "Meu amor por você não cabe em palavras, mas transborda em cada pensamento. Te amo! 💞",
]

// ============================================
// LÓGICA PRINCIPAL
// ============================================

const waitingScreen = document.getElementById("waiting-screen")
const unlockedContent = document.getElementById("unlocked-content")
const dailyMessageEl = document.getElementById("daily-message")
const backgroundMusic = document.getElementById("background-music")

// Verificar se o conteúdo deve ser liberado
function checkUnlock() {
  const now = new Date()

  if (now >= UNLOCK_DATE) {
    // Liberar conteúdo
    waitingScreen.classList.add("hidden")
    unlockedContent.classList.remove("hidden")

    // Tentar tocar a música (pode ser bloqueado pelo navegador)
    backgroundMusic.play().catch((err) => {
      console.log("Autoplay bloqueado. Clique na página para ouvir a música.")
    })

    return true
  }

  return false
}

// Atualizar contagem regressiva
function updateCountdown() {
  const now = new Date()
  const difference = UNLOCK_DATE - now

  if (difference <= 0) {
    checkUnlock()
    return
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24))
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

  document.getElementById("days").textContent = String(days).padStart(2, "0")
  document.getElementById("hours").textContent = String(hours).padStart(2, "0")
}

// Obter mensagem diária baseada na quantidade de dias restantes
function getDailyMessage() {
  const now = new Date()
  const difference = UNLOCK_DATE - now
  const daysRemaining = Math.floor(difference / (1000 * 60 * 60 * 24))

  // Usar o número de dias como índice (invertido)
  const messageIndex = Math.min(daysRemaining, DAILY_MESSAGES.length - 1)

  // Se estiver perto da data, usar as últimas mensagens
  if (messageIndex < DAILY_MESSAGES.length) {
    return DAILY_MESSAGES[DAILY_MESSAGES.length - 1 - messageIndex] || DAILY_MESSAGES[DAILY_MESSAGES.length - 1]
  }

  // Se ainda faltarem muitos dias, repetir a última mensagem
  return DAILY_MESSAGES[DAILY_MESSAGES.length - 1]
}

// Atualizar mensagem diária
function updateDailyMessage() {
  if (dailyMessageEl) {
    dailyMessageEl.textContent = getDailyMessage()
  }
}

// ============================================
// CARROSSEL DE FOTOS
// ============================================

let currentSlide = 0
const images = document.querySelectorAll(".carousel-image")
const prevBtn = document.getElementById("prev-btn")
const nextBtn = document.getElementById("next-btn")
const dotsContainer = document.getElementById("carousel-dots")

// Criar dots do carrossel
function createDots() {
  if (!dotsContainer) return

  dotsContainer.innerHTML = ""

  images.forEach((_, index) => {
    const dot = document.createElement("div")
    dot.classList.add("dot")
    if (index === 0) dot.classList.add("active")
    dot.addEventListener("click", () => goToSlide(index))
    dotsContainer.appendChild(dot)
  })
}

// Ir para um slide específico
function goToSlide(index) {
  images.forEach((img) => img.classList.remove("active"))

  currentSlide = index
  images[currentSlide].classList.add("active")

  // Atualizar dots
  const dots = document.querySelectorAll(".dot")
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide)
  })
}

// Próximo slide
function nextSlide() {
  currentSlide = (currentSlide + 1) % images.length
  goToSlide(currentSlide)
}

// Slide anterior
function prevSlide() {
  currentSlide = (currentSlide - 1 + images.length) % images.length
  goToSlide(currentSlide)
}

// Event listeners do carrossel
if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", prevSlide)
  nextBtn.addEventListener("click", nextSlide)
}

// Navegação por teclado
document.addEventListener("keydown", (e) => {
  if (unlockedContent.classList.contains("hidden")) return

  if (e.key === "ArrowLeft") prevSlide()
  if (e.key === "ArrowRight") nextSlide()
})

// ============================================
// INICIALIZAÇÃO
// ============================================

function init() {
  // Verificar se deve desbloquear
  if (!checkUnlock()) {
    // Atualizar mensagem diária
    updateDailyMessage()

    // Atualizar contagem regressiva imediatamente
    updateCountdown()

    // Atualizar contagem regressiva a cada segundo
    setInterval(updateCountdown, 1000)

    // Atualizar mensagem diária a cada hora
    setInterval(updateDailyMessage, 1000 * 60 * 60)
  } else {
    createDots()
  }
}

// Permitir tocar música ao clicar na página (workaround para autoplay)
document.addEventListener(
  "click",
  () => {
    if (!unlockedContent.classList.contains("hidden") && backgroundMusic.paused) {
      backgroundMusic.play().catch((err) => console.log("Não foi possível tocar a música"))
    }
  },
  { once: true },
)

// Iniciar quando a página carregar
window.addEventListener("DOMContentLoaded", init)
