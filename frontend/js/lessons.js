(function attachLessons(global) {
  "use strict";

  const { pathToString } = global.LinuxPractice.virtualFs;

  const tasks = [
    {
      id: "pwd",
      title: "現在地を確認する",
      description: "まずは pwd を実行して、今いる場所を表示します。",
      command: "pwd",
    },
    {
      id: "moveDocs",
      title: "docs ディレクトリへ移動する",
      description: "ls で中身を見てから、cd docs で docs に移動します。",
      command: "ls -> cd docs",
    },
    {
      id: "readReadme",
      title: "README.txt を読む",
      description: "docs の中で cat README.txt を実行します。",
      command: "cat README.txt",
    },
    {
      id: "createPractice",
      title: "練習用ディレクトリを作る",
      description: "ホームへ戻り、mkdir practice で新しいディレクトリを作ります。",
      command: "cd .. -> mkdir practice",
    },
  ];

  function createInitialProgress() {
    return {
      ranPwd: false,
      listedHome: false,
      visitedDocs: false,
      readReadme: false,
      createdPractice: false,
    };
  }

  function updateProgress(progress, record) {
    if (!record.ok) {
      return;
    }

    if (record.command === "pwd") {
      progress.ranPwd = true;
    }

    if (
      record.command === "ls" &&
      !record.args[0] &&
      pathToString(record.beforePath) === "/home/student"
    ) {
      progress.listedHome = true;
    }

    if (
      record.command === "cd" &&
      pathToString(record.afterPath) === "/home/student/docs"
    ) {
      progress.visitedDocs = true;
    }

    if (
      record.command === "cat" &&
      pathToString(record.result.resolvedPath || []) === "/home/student/docs/README.txt"
    ) {
      progress.readReadme = true;
    }

    if (
      record.command === "mkdir" &&
      pathToString(record.result.createdPath || []) === "/home/student/practice"
    ) {
      progress.createdPractice = true;
    }
  }

  function getCompletedTaskIds(progress) {
    const completed = [];

    if (progress.ranPwd) {
      completed.push("pwd");
    }

    if (progress.listedHome && progress.visitedDocs) {
      completed.push("moveDocs");
    }

    if (progress.readReadme) {
      completed.push("readReadme");
    }

    if (progress.createdPractice) {
      completed.push("createPractice");
    }

    return completed;
  }

  global.LinuxPractice.lessons = {
    createInitialProgress,
    getCompletedTaskIds,
    tasks,
    updateProgress,
  };
})(window);
