const facts = [
  "Bananas are berries, but strawberries aren't.",
  "A group of flamingos is called a flamboyance.",
  "Octopuses have three hearts.",
  "Honey never spoils.",
  "The Eiffel Tower can be 15 cm taller during the summer."
];

document.getElementById('newFact').addEventListener('click', () => {
  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  document.getElementById('fact').textContent = randomFact;
});
