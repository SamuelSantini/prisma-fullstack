const form = document.getElementById("form");
const cards = document.getElementById("cards");
const btnExcluir = document.getElementById("btnExcluir");

function criarCard(registro) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.id = registro.id;
  card.innerHTML = `<strong>#${registro.id}</strong> - ${registro.nome}`;
  cards.prepend(card);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;

  const res = await fetch("/api/registros", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome }),
  });

  const data = await res.json();
  criarCard(data);
  form.reset();
});

btnExcluir.addEventListener("click", async () => {
  const res = await fetch("/api/registros/ultimo", { method: "DELETE" });
  const data = await res.json();
  if (data) {
    const card = cards.querySelector(`[data-id="${data.id}"]`);
    if (card) card.remove();
  }
});

fetch("/api/registros")
  .then((res) => res.json())
  .then((registros) => registros.forEach(criarCard));
