let logs = [];

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "CONSOLE_ERROR") {
    logs.push({
      ...message.payload,
      url: sender.tab?.url,
      timestamp: Date.now()
    });
  }

  if (message.type === "GET_LOGS") {
    sendResponse({ logs });
  }

  return true;
});
