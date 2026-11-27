const formContato = document.getElementById("form-contato");
const retornoContato = document.getElementById("retorno-contato");

formContato.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome-contato").value.trim();
  const mensagem = document.getElementById("mensagem-contato").value.trim();

  retornoContato.classList.remove("hidden");
  retornoContato.innerHTML = `
    <p class="font-bold text-base mb-1">Mensagem preparada para envio!</p>
    <p><strong>Contato:</strong> ${nome}</p>
    <p><strong>Resumo:</strong> ${mensagem}</p>
    <p class="mt-2 text-emerald-300">Você também pode falar direto pelo LinkedIn em <strong>murilo-belli-6156b070</strong>.</p>
  `;
});
