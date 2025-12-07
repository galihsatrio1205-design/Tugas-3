document.addEventListener("DOMContentLoaded", function () {

  /* ================================
     FOTO PROFIL INTERAKTIF
  ================================== */
  const foto = document.getElementById("fotoProfil");
  let rotasi = 0;

  foto.addEventListener("click", function () {
    rotasi += 20;
    foto.style.transform = `scale(1.1) rotate(${rotasi}deg)`;
    foto.style.transition = "0.4s";
  });

  foto.addEventListener("mouseleave", function () {
    foto.style.transform = "scale(1)";
  });


  /* ================================
     FAQ / Accordion Toggle
  ================================== */
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", function () {

      if (item.classList.contains("active")) {
        item.classList.remove("active");
        answer.classList.remove("show");
        return;
      }

      faqItems.forEach(i => {
        i.classList.remove("active");
        i.querySelector(".faq-answer").classList.remove("show");
      });

      item.classList.add("active");
      answer.classList.add("show");
    });
  });

});
