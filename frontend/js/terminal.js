(function attachTerminal(global) {
  "use strict";

  const { pathToString } = global.LinuxPractice.virtualFs;

  function addSystemMessage(elements, message) {
    const entry = document.createElement("div");
    entry.className = "history-entry";

    const output = document.createElement("div");
    output.className = "history-output is-muted";
    output.textContent = message;

    entry.append(output);
    elements.terminalHistory.append(entry);
    scrollToBottom(elements);
  }

  function addHistoryEntry(elements, record) {
    const entry = document.createElement("div");
    entry.className = "history-entry";

    const commandLine = document.createElement("div");
    commandLine.className = "history-command";
    commandLine.textContent = `student:${pathToString(record.beforePath)}$ ${record.rawInput}`;
    entry.append(commandLine);

    if (record.result.output) {
      const output = document.createElement("div");
      output.className = record.result.ok
        ? "history-output"
        : "history-output is-error";
      output.textContent = record.result.output;
      entry.append(output);
    }

    elements.terminalHistory.append(entry);
    scrollToBottom(elements);
  }

  function clearHistory(elements) {
    elements.terminalHistory.innerHTML = "";
  }

  function renderPath(elements, currentPath) {
    const path = pathToString(currentPath);
    elements.pathLabel.textContent = path;
    elements.promptLabel.textContent = `student:${path}$`;
  }

  function scrollToBottom(elements) {
    elements.terminalHistory.scrollTop = elements.terminalHistory.scrollHeight;
  }

  global.LinuxPractice.terminal = {
    addHistoryEntry,
    addSystemMessage,
    clearHistory,
    renderPath,
  };
})(window);
