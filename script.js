const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const results = document.getElementById("results");
const errorMessage = document.getElementById("error-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const word = input.value.trim();
  if (!word) {
    errorMessage.textContent = "Please enter a word to search.";
    return;
  }

  fetchWord(word);
});

async function fetchWord(word) {
  results.innerHTML = "";
  errorMessage.textContent = "";

  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();
    displayWord(data[0]);
  } catch (error) {
    errorMessage.textContent =
      "No results found. Please check the spelling and try again.";
  }
}

function displayWord(data) {
  const title = document.createElement("h2");
  title.textContent = data.word;
  results.appendChild(title);

  // Pronunciation audio
  const phoneticWithAudio = data.phonetics?.find(p => p.audio);
  if (phoneticWithAudio) {
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.src = phoneticWithAudio.audio;
    results.appendChild(audio);
  } else {
    const noAudio = document.createElement("p");
    noAudio.textContent = "Pronunciation audio not available.";
    results.appendChild(noAudio);
  }

  // Meanings
  data.meanings.forEach((meaning) => {
    const part = document.createElement("p");
    part.className = "part-of-speech";
    part.textContent = meaning.partOfSpeech;
    results.appendChild(part);

    meaning.definitions.forEach((def) => {
      const definition = document.createElement("p");
      definition.className = "definition";
      definition.textContent = def.definition;
      results.appendChild(definition);

      if (def.example) {
        const example = document.createElement("p");
        example.textContent = `Example: ${def.example}`;
        results.appendChild(example);
      }

      if (def.synonyms && def.synonyms.length > 0) {
        const synonyms = document.createElement("p");
        synonyms.className = "synonyms";
        synonyms.textContent = `Synonyms: ${def.synonyms.join(", ")}`;
        results.appendChild(synonyms);
      }
    });
  });
}
