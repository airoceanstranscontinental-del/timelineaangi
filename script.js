const lines = [
  "Not everyone who promises stays.",
  "Not everyone who stays needs recognition.",
  "Some people show up quietly, every time.",
  "They don’t ask questions. They don’t keep score.",
  "They just stand with you."
];

let index = 0;

function reveal() {
  const container = document.getElementById("content");

  if (index < lines.length) {
    const p = document.createElement("p");
    p.className = "reveal";
    p.textContent = lines[index];
    container.appendChild(p);
    index++;
  } else {
    const final = document.createElement("p");
    final.className = "reveal final";
    final.textContent = "This site exists because Aangi did.";
    container.appendChild(final);

    document.querySelector("button").style.display = "none";
  }
}
