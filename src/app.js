const form = document.querySelector("#chat-form");
const input = document.querySelector("#message");
const chat = document.querySelector("#chat");
const settingsButton = document.querySelector('[aria-label="الإعدادات"]');

settingsButton.addEventListener("click", () => {
  const current = localStorage.getItem("kadi_api_url") || "";
  const url = window.prompt("رابط خادم المحادثة (اتركه فارغًا لاستخدام /api/chat)", current);
  if (url === null) return;

  if (url.trim()) {
    localStorage.setItem("kadi_api_url", url.trim().replace(/\/$/, ""));
  } else {
    localStorage.removeItem("kadi_api_url");
  }
});

function addMessage(text, role) {
  const welcome = chat.querySelector(".welcome");
  if (welcome) welcome.remove();

  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.textContent = text;
  chat.append(message);
  chat.scrollTop = chat.scrollHeight;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";
  input.style.height = "auto";
  addMessage("جارٍ التفكير...", "assistant");

  try {
    const configuredUrl = localStorage.getItem("kadi_api_url");
    const apiUrl = configuredUrl ? `${configuredUrl}/api/chat` : "/api/chat";
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "تعذر الاتصال بالمساعد");

    chat.querySelector(".message.assistant:last-child").remove();
    addMessage(data.reply, "assistant");
  } catch (error) {
    chat.querySelector(".message.assistant:last-child")?.remove();
    addMessage(error.message || "تعذر الاتصال بالمساعد.", "assistant");
  }
});

input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 140)}px`;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
