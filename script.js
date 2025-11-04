// ฟองหัวใจลอยเวลาคลิก
document.addEventListener("click", (e) => {
  const heart = document.createElement("span");
  heart.textContent = "💖";
  heart.style.position = "absolute";
  heart.style.left = e.pageX + "px";
  heart.style.top = e.pageY + "px";
  heart.style.fontSize = "24px";
  heart.style.animation = "floatUp 1.5s ease-out forwards";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1500);
});

// แอนิเมชันหัวใจ
const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(-100px); opacity: 0; }
}`;
document.head.appendChild(style);

window.addEventListener("load", () => {
  console.log("💗 ยินดีต้อนรับเข้าสู่โลกของเก้ท 💗");
});
