const poem = [
  "죽는 날까지 하늘을 우러러",
  "한 점 부끄럼이 없기를",
  "잎새에 이는 바람에도",
  "나는 괴로워했다."
];

let index = 0;
let tags = [];
let evidence = [];

function renderLine() {
  document.getElementById("lineBox").innerText = poem[index];
}

function nextLine() {
  index = (index + 1) % poem.length;
  renderLine();
}

function addTag(tag) {
  if (!tags.includes(tag)) tags.push(tag);
  document.getElementById("tagBox").innerText = tags.join(", ");
}

function saveScene() {
  document.getElementById("sceneBox").innerText =
    document.getElementById("sceneInput").value;
}

function saveQuestion() {
  document.getElementById("questionBox").innerText =
    document.getElementById("questionInput").value;
  renderEvidence();
}

function renderEvidence() {
  const box = document.getElementById("evidenceBox");
  box.innerHTML = "";
  poem.forEach((line, i) => {
    const d = document.createElement("div");
    d.innerText = line;
    d.onclick = () => toggle(i, d);
    box.appendChild(d);
  });
}

function toggle(i, el) {
  if (evidence.includes(i)) {
    evidence = evidence.filter(x => x !== i);
    el.style.color = "black";
  } else {
    evidence.push(i);
    el.style.color = "red";
  }
}

function finish() {
  document.getElementById("finalBox").innerText =
    document.getElementById("finalReading").value;
}

renderLine();
