class Node {
  constructor(data = null, left = null, right = null) {
    this.data = data;
    this.left = left;
    this.right = right;
  }
}

function buildTree(arr, start, end) {
  if (start > end) {
    return null;
  }

  let mid = Math.floor((end + start) / 2);
  const setLeft = buildTree(arr, start, mid - 1);
  const setRight = buildTree(arr, mid + 1, end);
  const root = new Node(arr[mid], setLeft, setRight);
  return root;
}

class Tree {
  #arr;
  #length;
  root;

  constructor(arr) {
    const filtered = arr.filter((value, index) => arr.indexOf(value) === index);
    filtered.sort((a, b) => a - b);
    this.#arr = filtered;
    this.#length = filtered.length;

    this.root = buildTree(this.#arr, 0, this.#length - 1);
  }
}

const tree1 = new Tree([3, 2, 3, 4, 5, 1, 6, 7, 8, 9, 10]);

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

function includes(value, root) {
  if (root === null || value === undefined) {
    return false;
  }
  if (value === root.data) {
    return true;
  }
  if (value > root.data) {
    return includes(value, root.right);
  }
  return includes(value, root.left);
}

function insert(value) {}
