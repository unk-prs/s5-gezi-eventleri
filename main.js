/*
CHALLENGE 1:
Tüm <img> etiketlerine mouseenter ve mouseleave eventleri ekleyin.
- Mouse üzerine geldiğinde (mouseenter): ilgili resme "grayscale" class'ı ekleyin.
- Mouse çıktığında (mouseleave): "grayscale" class'ını kaldırın.
*/
const images = document.querySelectorAll("img");
images.forEach((img) => {
  img.addEventListener("mouseenter", () => {
    img.classList.add("grayscale");
  });
  img.addEventListener("mouseleave", () => {
    img.classList.remove("grayscale");
  });
});
/*
CHALLENGE 2:
Sayfa aktifken (herhangi bir yere tıklandığında), klavye dinlemeye başlasın.
- Klavyeden "1" tuşuna basılırsa <body> elementine "theme1" class'ı eklensin
- "2" → "theme2", "3" → "theme3" olarak eklensin
- "Escape" (Esc) tuşuna basılırsa body'deki tüm bu class'lar kaldırılsın
NOT: Klavye eventlerini document yerine **window** nesnesine ekleyin.
*/
const temalar = ["theme1", "theme2", "theme3"];
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.body.classList.remove(...temalar);
    return;
  }
  if (["1", "2", "3"].includes(event.key)) {
    document.body.classList.remove(...temalar);
    document.body.classList.add(`theme${event.key}`);
  }
});
/*
CHALLENGE 3:
<input id="full_name"> alanına yazı yazıldıkça:
- Girilen metni otomatik olarak BÜYÜK HARFE çevirin
- Metin 5 karakterden UZUNSA <button> elementini "enabled" yapın
- Aksi halde (5 veya daha az karakter) buton "disabled" olmalı
*/
const input = document.querySelector("#full_name");
const button = document.querySelector(".column-card button");
input.addEventListener("input", () => {
  input.value = input.value.toLocaleUpperCase("tr-TR");
  button.disabled = input.value.trim(" ").length <= 5;
});

/*
CHALLENGE 4:
Form submit edildiğinde (Kaydet butonuna basıldığında):
- Input alanındaki metni alıp, <p id="submitResult"> içerisine şu metni yazın:
  "{inputa_yazılan_metin} başarı ile kaydedildi."
- Input alanını temizleyin
- <button> tekrar disabled hale gelsin
*/
const result = document.querySelector("#submitResult");
button.addEventListener("click", (event) => {
  result.textContent = `${input.value} başarı ile kaydedildi.`;
  input.value = "";
  button.disabled = true;
});
