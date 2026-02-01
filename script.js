document.addEventListener("DOMContentLoaded", function () {
  window.showTab = function (tabId, btn) {
    const tabs = document.querySelectorAll(".tab");
    tabs.forEach(tab => tab.classList.remove("active")); // Hide all tabs

    const selected = document.getElementById(tabId);
    if (selected) selected.classList.add("active"); // Show clicked tab

    // Highlight active button
    const buttons = document.querySelectorAll(".me button");
    buttons.forEach(b => b.classList.remove("active-btn"));
    if (btn) btn.classList.add("active-btn");
  };
});
