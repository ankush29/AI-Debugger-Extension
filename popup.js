document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("getLogs");
  const output = document.getElementById("output");

  if (!btn || !output) {
    console.error("Elements not found");
    return;
  }

  btn.addEventListener("click", () => {
    chrome.runtime.sendMessage({ type: "GET_LOGS" }, (response) => {
      output.textContent = JSON.stringify(response.logs || [], null, 2);
    });
  });
});