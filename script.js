document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("newsletter-form").addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("form-message").textContent = "Teşekkürler! Bu demo formu henüz e-posta kaydetmiyor.";
});