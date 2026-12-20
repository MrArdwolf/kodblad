const correctCode = "585064929918";

const inputs = document.querySelectorAll("form input");
const textUnder = document.querySelector(".text-under");
let hasBeenFilled = false;

const setInputClass = (input, index) => {
  input.classList.remove("correct", "incorrect");
  input.classList.add(input.value === correctCode[index] ? "correct" : "incorrect");
};

const updateInputClasses = (changedIndex) => {
  const values = Array.from(inputs, (input) => input.value);
  const enteredCode = values.join("");
  const isComplete = values.every((value) => value !== "");
  textUnder.classList.toggle("is-hidden", enteredCode !== correctCode);

  if (values.every((value) => value === "")) {
    hasBeenFilled = false;
    inputs.forEach((input) => input.classList.remove("correct", "incorrect"));
    return;
  }

  if (!hasBeenFilled && isComplete) {
    hasBeenFilled = true;
    inputs.forEach(setInputClass);
  } else if (hasBeenFilled && inputs[changedIndex].value !== "") {
    setInputClass(inputs[changedIndex], changedIndex);
  }
};

inputs.forEach((input, index) => {
  input.maxLength = 1;
  input.inputMode = "numeric";
  input.addEventListener("focus", () => input.select());

  input.addEventListener("input", (event) => {
    input.value = input.value.replace(/\D/g, "").slice(0, 1);
    updateInputClasses(index);

    if (event.inputType === "insertText" && /^\d$/.test(event.data || "")) {
      const nextInput = inputs[index + 1];
      if (nextInput) nextInput.focus();
    }
  });

  input.addEventListener("keydown", (event) => {
    const direction =
      event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "Enter"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;

    if (direction !== 0) {
      event.preventDefault();
      const nextInput = inputs[index + direction];
      if (nextInput) nextInput.focus();
    }

    if (event.key === "Backspace" && input.value === "" && index > 0) {
      event.preventDefault();
      inputs[index - 1].value = "";
      inputs[index - 1].focus();
      updateInputClasses(index - 1);
    }
  });
});