(function attachVirtualFs(global) {
  "use strict";

  function createInitialFileSystem() {
    return {
      type: "dir",
      children: {
        home: {
          type: "dir",
          children: {
            student: {
              type: "dir",
              children: {
                docs: {
                  type: "dir",
                  children: {
                    "README.txt": {
                      type: "file",
                      content:
                        "Linux練習へようこそ。\nこのPOCでは、pwd / ls / cd / cat / mkdir / touch を試せます。",
                    },
                    "guide.txt": {
                      type: "file",
                      content:
                        "困ったら、今いる場所を pwd で確認して、ls で中身を見てみましょう。",
                    },
                  },
                },
                "memo.txt": {
                  type: "file",
                  content: "次の課題: docs ディレクトリに移動して README.txt を読む。",
                },
              },
            },
          },
        },
        tmp: {
          type: "dir",
          children: {},
        },
      },
    };
  }

  function pathToString(pathParts) {
    return `/${pathParts.join("/")}`;
  }

  function getNode(fileSystem, pathParts) {
    let node = fileSystem;

    for (const part of pathParts) {
      if (node.type !== "dir" || !node.children[part]) {
        return null;
      }

      node = node.children[part];
    }

    return node;
  }

  function resolvePath(inputPath, basePath) {
    if (!inputPath || inputPath === ".") {
      return [...basePath];
    }

    const parts = inputPath.startsWith("/")
      ? inputPath.split("/")
      : [...basePath, ...inputPath.split("/")];

    const resolved = [];

    for (const part of parts) {
      if (!part || part === ".") {
        continue;
      }

      if (part === "..") {
        resolved.pop();
        continue;
      }

      resolved.push(part);
    }

    return resolved;
  }

  function resolveParent(fileSystem, pathText, currentPath) {
    const resolved = resolvePath(pathText, currentPath);
    const name = resolved.at(-1);

    if (!name) {
      return { error: "ルート直下には作成できません。" };
    }

    const parentPath = resolved.slice(0, -1);
    const parent = getNode(fileSystem, parentPath);

    if (!parent || parent.type !== "dir") {
      return { error: `${pathText}: 親ディレクトリが見つかりません。` };
    }

    return { parent, name, fullPath: resolved };
  }

  global.LinuxPractice = global.LinuxPractice || {};
  global.LinuxPractice.virtualFs = {
    createInitialFileSystem,
    getNode,
    pathToString,
    resolveParent,
    resolvePath,
  };
})(window);
