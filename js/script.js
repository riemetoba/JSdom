let title = document.getElementById("changingPart");
let inputAge = document.getElementById("inputAge");
let pressBtn = document.getElementById("pressBtn");
pressBtn.addEventListener("click", () => {
  console.log(inputAge.value);
  if (inputAge.value > 23 && inputAge.value <= 32) {
    title.innerText = "You are eligible for Govt Job.";
    title.style.color = 'green';
    let utterance = new SpeechSynthesisUtterance(
      "You are eligible for Govt Job."
    );
    speechSynthesis.speak(utterance);
    inputAge.value = "";
  } else {
    title.innerText = "Sorry, you are not eligible.";
    title.style.color = "red";
    let utterance = new SpeechSynthesisUtterance(
      "Sorry, you are not eligible."
    );
    speechSynthesis.speak(utterance);
    inputAge.value = "";
  }
});

// let utterance = new SpeechSynthesisUtterance("Hi Raisa and Tasin. You guys are so dirty.");
// speechSynthesis.speak(utterance);
