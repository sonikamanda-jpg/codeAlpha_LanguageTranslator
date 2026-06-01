async function translateText() {
  const text = document.getElementById('inputText').value;
  const from = document.getElementById('fromLang').value;
  const to = document.getElementById('toLang').value;
  const output = document.getElementById('output');
  
  if (!text.trim()) {
    output.innerText = 'Please enter text!';
    return;
  }
  
  output.innerText = 'Translating...';
  
  try {
    const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`);
    const data = await res.json();
    output.innerText = data.responseData.translatedText || 'Translation failed';
  } catch (error) {
    output.innerText = 'Error! Check internet';
  }
}

function copyText() {
  const text = document.getElementById('output').innerText;
  navigator.clipboard.writeText(text);
  alert('Copied!');
}