function exploreSystem(system) {
  // Highlight the selected card
  document.querySelectorAll('.card').forEach(card => {
    card.classList.remove('active');
  });

  const clickedCard = [...document.querySelectorAll('.card')]
    .find(card => card.innerText.includes(system));

  if (clickedCard) clickedCard.classList.add('active');

  // Example: redirect or show alert
  alert(`Exploring ${system}...`);
}