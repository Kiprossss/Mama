import { useEffect, useState } from 'react';

export default function MothersDayApp() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setTimeout(() => {
        if (window.confirm('Хотите установить это приложение? ❤️')) {
          e.prompt();
        }
      }, 1000);
    });
  }, []);
const messages = [
    "Ты наше самое большое счастье ❤️",
    "Спасибо за твою бесконечную заботу 🌷",
    "Твоя любовь делает наш мир светлее ✨",
    "Нам очень повезло, что ты наша мама 💖",
    "Дом там, где есть ты 🏡",
    "Мы любим тебя всем сердцем ❤️",
    "Ты самый дорогой человек для нас 🌸",
    "Спасибо за всё, мама 💕"
];

function showMessage() {
    const msg = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById("randomMessage").innerHTML = msg;
}

function playMusic() {
    document.getElementById("bgMusic").play();
}

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 500);

function heartExplosion() {
    for(let i = 0; i < 40; i++) {
        setTimeout(createHeart, i * 100);
    }
}

const text = "Небольшой подарок, сделанный с любовью";
let i = 0;

function typeWriter() {
    if(i < text.length){
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 80);
    }
}

typeWriter();
