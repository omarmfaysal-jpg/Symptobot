const chat = document.getElementById("chat");
const input = document.getElementById("userInput");
const confidenceBar = document.getElementById("confidenceBar");

// Symptom-response mapping
const symptomResponses = [
  {
    keywords: ["fever", "cough", "sore throat", "cold"],
    responses: [
      "Possible causes: cold, flu, or mild infection.",
      "Tips: Rest, drink fluids, eat light meals, monitor your temperature."
    ]
  },
  {
    keywords: ["headache", "migraine", "pain"],
    responses: [
      "Possible causes: stress, dehydration, eye strain.",
      "Tips: Drink water, rest your eyes, take breaks from screens."
    ]
  },
  {
    keywords: ["stomach", "nausea", "vomit", "diarrhea"],
    responses: [
      "Possible causes: mild stomach upset or food reaction.",
      "Tips: Eat light foods, stay hydrated, rest."
    ]
  },
  {
    keywords: ["tired", "fatigue", "sleepy"],
    responses: [
      "Possible causes: lack of sleep or overwork.",
      "Tips: Sleep well, take short breaks, maintain a healthy routine."
    ]
  },
  {
    keywords: ["back pain", "muscle", "ache"],
    responses: [
      "Possible causes: muscle strain or posture issues.",
      "Tips: Stretch gently, rest, maintain good posture."
    ]
  }
];

const defaultResponses = [
  "Hmm, I need more info. Try describing your symptoms in detail."
];

// Highlight keywords in the response
function highlightKeywords(text, keywords) {
  let highlighted = text;
  for(const kw of keywords) {
    const regex = new RegExp(`\\b(${kw})\\b`, "gi");
    highlighted = highlighted.replace(regex, `<span class="highlight">$1</span>`);
  }
  return highlighted;
}

function addBubble(text, type, keywords=[]) {
  const div = document.createElement("div");
  div.className = `bubble ${type}`;
  
  if(type === "ai") {
    const img = document.createElement("img");
    img.src = "https://i.imgur.com/3fJ1P5n.png"; // doctor avatar
    img.alt = "Doctor";
    div.appendChild(img);

    const textDiv = document.createElement("div");
    textDiv.innerHTML = highlightKeywords(text, keywords);
    div.appendChild(textDiv);
    typeText(textDiv, text, keywords);
  } else {
    div.textContent = text;
  }

  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

// Typing animation
function typeText(element, text, keywords=[]) {
  let i = 0;
  const strippedText = text.replace(/<[^>]+>/g, "");
  element.textContent = "";
  const interval = setInterval(() => {
    element.textContent += strippedText[i];
    i++;
    if(i >= strippedText.length) {
      element.innerHTML = highlightKeywords(text, keywords);
      clearInterval(interval);
    }
  }, 15);
}

function sendMessage() {
  const message = input.value.trim().toLowerCase();
  if(!message) return;

  addBubble(input.value, "user");
  input.value = "";

  confidenceBar.style.width = Math.floor(Math.random() * 40 + 40) + "%";
  addBubble("🧠 Thinking...", "ai");

  setTimeout(() => {
    chat.lastChild.remove();

    let found = false;
    for(const s of symptomResponses) {
      for(const kw of s.keywords) {
        if(message.includes(kw)) {
          s.responses.forEach(resp => addBubble(resp, "ai", s.keywords));
          found = true;
          break;
        }
      }
      if(found) break;
    }

    if(!found) addBubble(defaultResponses[0], "ai");

  }, 1200);
}

// Voice input
function startVoice() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-US";
  recognition.start();
  recognition.onresult = e => {
    input.value = e.results[0][0].transcript;
  };
}

// Dark/light mode
document.getElementById("toggleMode").onclick = () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
};
