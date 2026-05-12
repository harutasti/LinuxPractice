(function startApp(global) {
  "use strict";

  const { executeCommand } = global.LinuxPractice.commands;
  const {
    createInitialProgress,
    getCompletedTaskIds,
    tasks,
    updateProgress,
  } = global.LinuxPractice.lessons;
  const {
    addHistoryEntry,
    addSystemMessage,
    clearHistory,
    renderPath,
  } = global.LinuxPractice.terminal;
  const { createInitialFileSystem } = global.LinuxPractice.virtualFs;

  const elements = {
    pathLabel: document.querySelector("#currentPathLabel"),
    promptLabel: document.querySelector("#promptLabel"),
    terminalHistory: document.querySelector("#terminalHistory"),
    commandForm: document.querySelector("#commandForm"),
    commandInput: document.querySelector("#commandInput"),
    taskList: document.querySelector("#taskList"),
    progressText: document.querySelector("#progressText"),
    progressBar: document.querySelector("#progressBar"),
    resetButton: document.querySelector("#resetButton"),
  };

  let state;

  function createInitialState() {
    return {
      fileSystem: createInitialFileSystem(),
      currentPath: ["home", "student"],
      historyCommands: [],
      progress: createInitialProgress(),
    };
  }

  function resetState() {
    state = createInitialState();
    clearHistory(elements);
    addSystemMessage(
      elements,
      "Linux練習ターミナルです。まずは pwd を入力して Enter を押してください。"
    );
    render();
  }

  function handleCommand(rawInput) {
    const record = executeCommand(rawInput, state);

    if (!record) {
      return;
    }

    state.historyCommands.push(record);
    updateProgress(state.progress, record);
    addHistoryEntry(elements, record);
    render();
  }

  function renderTasks() {
    const completed = getCompletedTaskIds(state.progress);
    const nextTask = tasks.find((task) => !completed.includes(task.id));

    elements.taskList.innerHTML = "";

    for (const [index, task] of tasks.entries()) {
      const item = document.createElement("li");
      const isComplete = completed.includes(task.id);
      const isActive = nextTask?.id === task.id;

      item.className = "task-item";

      if (isComplete) {
        item.classList.add("is-complete");
      }

      if (isActive) {
        item.classList.add("is-active");
      }

      const marker = document.createElement("span");
      marker.className = "task-marker";
      marker.textContent = isComplete ? "✓" : String(index + 1);

      const body = document.createElement("div");

      const title = document.createElement("p");
      title.className = "task-title";
      title.textContent = task.title;

      const description = document.createElement("p");
      description.className = "task-desc";
      description.textContent = task.description;

      const command = document.createElement("code");
      command.className = "task-command";
      command.textContent = task.command;

      body.append(title, description, command);
      item.append(marker, body);
      elements.taskList.append(item);
    }
  }

  function renderProgress() {
    const completedCount = getCompletedTaskIds(state.progress).length;
    const percent = (completedCount / tasks.length) * 100;

    elements.progressText.textContent = `${completedCount}/${tasks.length}`;
    elements.progressBar.style.width = `${percent}%`;
  }

  function render() {
    renderTasks();
    renderProgress();
    renderPath(elements, state.currentPath);
  }

  elements.commandForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const rawInput = elements.commandInput.value;
    elements.commandInput.value = "";
    handleCommand(rawInput);
  });

  elements.resetButton.addEventListener("click", () => {
    resetState();
    elements.commandInput.focus();
  });

  elements.terminalHistory.addEventListener("click", () => {
    elements.commandInput.focus();
  });

  resetState();
})(window);
