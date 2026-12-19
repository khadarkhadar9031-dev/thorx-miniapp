const tg = window.Telegram?.WebApp;

if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor("#090912");
  tg.setBackgroundColor("#090912");

  const user = tg.initDataUnsafe?.user;

  if (user) {
    document.getElementById("userName").textContent =
      user.first_name || "THORX MEMBER";
  }
}

function showSection(section) {
  document.querySelectorAll(".panel").forEach(panel => {
    panel.classList.add("hidden");
  });

  const target = document.getElementById(section);

  if (target) {
    target.classList.remove("hidden");
    target.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  if (tg) {
    tg.HapticFeedback.impactOccurred("light");
  }
}

function contactSupport() {
  if (tg) {
    tg.openTelegramLink("https://t.me/Spidycheats14");
  } else {
    window.open("https://t.me/Spidycheats14", "_blank");
  }
}
