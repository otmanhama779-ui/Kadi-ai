const form = document.querySelector("#chat-form");
const input = document.querySelector("#message");
const chat = document.querySelector("#chat");

function addMessage(text, role) {
  const welcome = chat.querySelector(".welcome");
  if (welcome) welcome.remove();

  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.textContent = text;
  chat.append(message);
  chat.scrollTop = chat.scrollHeight;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";
  input.style.height = "auto";

  window.setTimeout(() => {
    addMessage("تم استلام رسالتك. لإضافة رد ذكي حقيقي، نحتاج إلى ربط واجهة ذكاء صناعي وخدمة API.", "assistant");
  }, 350);
});

input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 140)}px`;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
