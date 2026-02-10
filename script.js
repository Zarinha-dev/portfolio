// Ano automático no rodapé
document.querySelector("#ano").textContent = new Date().getFullYear();

// Scroll reveal (anima ao aparecer na tela)
const items = document.querySelectorAll(".reveal");

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("show");
      io.unobserve(entry.target); // <- para de observar depois que mostrou
    });
  },
  { threshold: 0.12 }
);

items.forEach((el) => io.observe(el));


items.forEach((el) => io.observe(el));

// Formzinho fake (só pra treinar DOM)
const btnEnviar = document.querySelector("#btnEnviar");
const nome = document.querySelector("#nome");
const msg = document.querySelector("#msg");
const saida = document.querySelector("#saida");

btnEnviar.addEventListener("click", () => {
  const n = nome.value.trim();
  const m = msg.value.trim();

  if (!n || !m) {
    saida.textContent = "Preenche teu nome e a mensagem, pô 😅";
    return;
  }

  saida.textContent = `Fechado, ${n}! Sua mensagem foi registrada (ainda não envia de verdade).`;
  nome.value = "";
  msg.value = "";
});
