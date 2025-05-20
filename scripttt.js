function changePhoto(thumbnail) {
    document.getElementById("mainPhoto").src = thumbnail.src;
    document.querySelectorAll(".thumbnails img").forEach(img => img.classList.remove("active"));
    thumbnail.classList.add("active");
  }

  function openModal() {
    document.getElementById("registerModal").style.display = "flex";
  }

  function closeModal() {
    document.getElementById("registerModal").style.display = "none";
  }

  // Закрытие по ESC или клику вне окна
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
  window.addEventListener("click", (e) => {
    const modal = document.getElementById("registerModal");
    if (e.target === modal) closeModal();
  });