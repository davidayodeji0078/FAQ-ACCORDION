const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
  question.addEventListener("click", () => {

    questions.forEach((item) => {
      const answer = item.nextElementSibling;
      const icon = item.querySelector("img");

      if (item !== question) {
        answer.classList.remove("show");
        icon.src = "assets/icon-plus.svg";
      }
    });

    const answer = question.nextElementSibling;
    const icon = question.querySelector("img");

    answer.classList.toggle("show");

    icon.src = answer.classList.contains("show")
      ? "assets/icon-minus.svg"
      : "assets/icon-plus.svg";
  });
});