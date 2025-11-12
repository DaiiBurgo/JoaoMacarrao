// Função para alternar a visibilidade da seção do menu // entradas, pratos principais, sobremesas, bebidas etc.
function toggleSection(header) {
  const section = header.closest('.menu-section');
  section.classList.toggle('active');
}
