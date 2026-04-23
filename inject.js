(function () {
  console.log("🔥 Inject script running");

  window.onerror = function (message, source, lineno, colno, error) {
    console.log("✅ window.onerror triggered", message);

    window.postMessage(
      {
        type: "AI_DEBUGGER_ERROR",
        payload: {
          message,
          source,
          lineno,
          colno,
          stack: error?.stack || null
        }
      },
      "*"
    );
  };

  window.addEventListener("error", function (event) {
    console.log("✅ window error event triggered", event.message);

    window.postMessage(
      {
        type: "AI_DEBUGGER_ERROR",
        payload: {
          message: event.message,
          stack: event.error?.stack || null
        }
      },
      "*"
    );
  });

  window.addEventListener("unhandledrejection", function (event) {
    console.log("✅ promise rejection triggered");

    window.postMessage(
      {
        type: "AI_DEBUGGER_ERROR",
        payload: {
          message: event.reason?.message || "Unhandled rejection",
          stack: event.reason?.stack || null
        }
      },
      "*"
    );
  });
})();