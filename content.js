// Inject script into page
alert("Content script loaded");
const script = document.createElement("script");
script.src = chrome.runtime.getURL("inject.js");
script.async = false;
script.onload = function () {
  this.remove();
};
(document.head || document.documentElement).appendChild(script);

// Listen for messages from injected script
console.log("Content script loaded");

window.addEventListener("message", (event) => {
  console.log("Message received in content:", event.data);

  if (event.source !== window) return;

  if (event.data.type === "AI_DEBUGGER_ERROR") {
    console.log("Forwarding to background");

    chrome.runtime.sendMessage({
      type: "CONSOLE_ERROR",
      payload: event.data.payload
    });
  }
});