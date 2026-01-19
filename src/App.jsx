import { useState } from "react";

function App() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("hi");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

 const translateText = async () => {
  if (inputText.trim() === "") {
    setError("Please enter text to translate.");
    return;
  }

  setError("");
  setLoading(true);

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      inputText
    )}&langpair=${sourceLang}|${targetLang}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("API Error");
    }

    const data = await response.json();
    setTranslatedText(data.responseData.translatedText);
  } catch (err) {
    setError("Translation failed. Try again.");
  }

  setLoading(false);
};




  // 🔊 Text To Speech
  const speakText = () => {
    if (!translatedText) return;

    const speech = new SpeechSynthesisUtterance(translatedText);
    speech.lang = targetLang;
    window.speechSynthesis.speak(speech);
  };

  const copyText = () => {
    navigator.clipboard.writeText(translatedText);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg">

        <h2 className="text-2xl font-bold text-center mb-4">
          Language Translation Tool
        </h2>

        {/* Error Message UI */}
        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded mb-3 text-sm">
            {error}
          </div>
        )}

        <textarea
          className="w-full p-3 border rounded mb-4"
          placeholder="Enter text to translate"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        <div className="flex gap-2 mb-4">
          <select
            className="w-1/2 p-2 border rounded"
            value={sourceLang}
            onChange={(e) => setSourceLang(e.target.value)}
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="mr">Marathi</option>
            <option value="fr">French</option>
          </select>

          <select
            className="w-1/2 p-2 border rounded"
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
          >
            <option value="hi">Hindi</option>
            <option value="en">English</option>
            <option value="mr">Marathi</option>
            <option value="fr">French</option>
          </select>
        </div>

        <button
          onClick={translateText}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Translating..." : "Translate"}
        </button>

        <textarea
          className="w-full p-3 border rounded mt-4"
          placeholder="Translated text"
          value={translatedText}
          readOnly
        />

        {/* Action Buttons */}
        {translatedText && (
          <div className="flex gap-2 mt-3">
            <button
              onClick={copyText}
              className="w-1/2 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
            >
              Copy
            </button>

            <button
              onClick={speakText}
              className="w-1/2 bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition"
            >
              🔊 Speak
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
