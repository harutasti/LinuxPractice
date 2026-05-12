(function attachCommands(global) {
  "use strict";

  const { getNode, pathToString, resolveParent, resolvePath } =
    global.LinuxPractice.virtualFs;

  function parseCommand(rawInput) {
    const trimmed = rawInput.trim();

    if (!trimmed) {
      return { command: "", args: [] };
    }

    const [command, ...args] = trimmed.split(/\s+/);
    return { command, args };
  }

  function executeCommand(rawInput, state) {
    const { command, args } = parseCommand(rawInput);

    if (!command) {
      return null;
    }

    const beforePath = [...state.currentPath];
    let result;

    switch (command) {
      case "pwd":
        result = runPwd(state);
        break;
      case "ls":
        result = runLs(args, state);
        break;
      case "cd":
        result = runCd(args, state);
        break;
      case "cat":
        result = runCat(args, state);
        break;
      case "mkdir":
        result = runMkdir(args, state);
        break;
      case "touch":
        result = runTouch(args, state);
        break;
      default:
        result = {
          ok: false,
          output: `${command}: コマンドが見つかりません。使えるコマンド: pwd, ls, cd, cat, mkdir, touch`,
        };
    }

    return {
      command,
      args,
      rawInput,
      ok: result.ok,
      beforePath,
      afterPath: [...state.currentPath],
      result,
    };
  }

  function runPwd(state) {
    return {
      ok: true,
      output: pathToString(state.currentPath),
    };
  }

  function runLs(args, state) {
    const targetPath = resolvePath(args[0], state.currentPath);
    const node = getNode(state.fileSystem, targetPath);

    if (!node) {
      return {
        ok: false,
        output: `${args[0]}: そのようなファイルやディレクトリはありません。`,
      };
    }

    if (node.type === "file") {
      return {
        ok: true,
        output: targetPath.at(-1) || "",
      };
    }

    const names = Object.keys(node.children).sort((a, b) => a.localeCompare(b));

    return {
      ok: true,
      output: names.length ? names.join("  ") : "(空)",
    };
  }

  function runCd(args, state) {
    const target = args[0] || "/home/student";
    const targetPath = resolvePath(target, state.currentPath);
    const node = getNode(state.fileSystem, targetPath);

    if (!node) {
      return {
        ok: false,
        output: `${target}: そのようなディレクトリはありません。`,
      };
    }

    if (node.type !== "dir") {
      return {
        ok: false,
        output: `${target}: ディレクトリではありません。`,
      };
    }

    state.currentPath = targetPath;

    return {
      ok: true,
      output: "",
    };
  }

  function runCat(args, state) {
    if (!args[0]) {
      return {
        ok: false,
        output: "cat: ファイル名を指定してください。",
      };
    }

    const targetPath = resolvePath(args[0], state.currentPath);
    const node = getNode(state.fileSystem, targetPath);

    if (!node) {
      return {
        ok: false,
        output: `${args[0]}: そのようなファイルはありません。`,
      };
    }

    if (node.type !== "file") {
      return {
        ok: false,
        output: `${args[0]}: ディレクトリです。`,
      };
    }

    return {
      ok: true,
      output: node.content,
      resolvedPath: targetPath,
    };
  }

  function runMkdir(args, state) {
    if (!args[0]) {
      return {
        ok: false,
        output: "mkdir: ディレクトリ名を指定してください。",
      };
    }

    const result = resolveParent(state.fileSystem, args[0], state.currentPath);

    if (result.error) {
      return {
        ok: false,
        output: result.error,
      };
    }

    if (result.parent.children[result.name]) {
      return {
        ok: false,
        output: `${args[0]}: すでに存在します。`,
      };
    }

    result.parent.children[result.name] = {
      type: "dir",
      children: {},
    };

    return {
      ok: true,
      output: "",
      createdPath: result.fullPath,
    };
  }

  function runTouch(args, state) {
    if (!args[0]) {
      return {
        ok: false,
        output: "touch: ファイル名を指定してください。",
      };
    }

    const result = resolveParent(state.fileSystem, args[0], state.currentPath);

    if (result.error) {
      return {
        ok: false,
        output: result.error,
      };
    }

    const existing = result.parent.children[result.name];

    if (existing && existing.type === "dir") {
      return {
        ok: false,
        output: `${args[0]}: ディレクトリです。`,
      };
    }

    if (!existing) {
      result.parent.children[result.name] = {
        type: "file",
        content: "",
      };
    }

    return {
      ok: true,
      output: "",
      createdPath: result.fullPath,
    };
  }

  global.LinuxPractice.commands = {
    executeCommand,
    parseCommand,
  };
})(window);
