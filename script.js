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

function inserts(value, root) {
  if (root === null) {
    return new Node(value);
  }

  if (value === undefined || value === root.data) {
    return;
  }
  if (value > root.data) {
    root.right = inserts(value, root.right);
  } else {
    root.left = inserts(value, root.left);
  }
  return root;
}

function successor(root) {
  let current = root.right;
  while (current !== null && current.left !== null) {
    current = current.left;
  }
  return current;
}

function deleteItem(value, root) {
  if (root === null) {
    return;
  }

  if (value < root.data) {
    root.left = deleteItem(value, root.left);
    return root;
  }

  if (value > root.data) {
    root.right = deleteItem(value, root.right);
    return root;
  }
  if (root.left === null) {
    return root.right;
  }

  if (root.right === null) {
    return root.left;
  }

  let newRoot = successor(root);
  root.data = newRoot.data;
  root.right = deleteItem(root.data, root.right);
  return root;
}

function leveledList(root) {
  if (root === null) return [];

  const result = [];
  const queue = [root];

  while (queue.length > 0) {
    const current = queue.shift();
    result.push(current.data);

    if (current.left) queue.push(current.left);
    if (current.right) queue.push(current.right);
  }

  return result;
}

function levelOrderForEach(callback, root) {
  if (callback === undefined) {
    return Error("Please provide a callback function");
  }
  const list = leveledList(root);
  for (let i = 0; i < list.length; i++) {
    callback(list[i]);
  }
}

function inOrderList(root, arr = []) {
  if (root === null) return arr;

  inOrderList(root.left, arr);
  arr.push(root.data);
  inOrderList(root.right, arr);

  return arr;
}

function inOrderForEach(callback, root) {
  if (callback === undefined) {
    return Error("Please provide a callback function");
  }
  const list = inOrderList(root);
  for (let i = 0; i < list.length; i++) {
    callback(list[i]);
  }
}

function preOrderList(root, arr = []) {
  if (root === null) return arr;

  arr.push(root.data);
  preOrderList(root.left, arr);
  preOrderList(root.right, arr);

  return arr;
}

function preOrderForEach(callback, root) {
  if (callback === undefined) {
    return Error("Please provide a callback function");
  }
  const list = preOrderList(root);
  for (let i = 0; i < list.length; i++) {
    callback(list[i]);
  }
}

function postOrderList(root, arr = []) {
  if (root === null) return arr;

  postOrderList(root.left, arr);
  postOrderList(root.right, arr);
  arr.push(root.data);

  return arr;
}

function postOrderForEach(callback, root) {
  if (callback === undefined) {
    return Error("Please provide a callback function");
  }
  const list = postOrderList(root);
  for (let i = 0; i < list.length; i++) {
    callback(list[i]);
  }
}

function height(value, root) {
  if (root === null) return null;

  function findNode(value, node) {
    if (node === null) return null;
    if (value === node.data) return node;
    if (value > node.data) return findNode(value, node.right);
    return findNode(value, node.left);
  }

  const target = findNode(value, root);
  if (target === null) return null;

  function getHeight(node) {
    if (node === null) return -1;
    return 1 + Math.max(getHeight(node.left), getHeight(node.right));
  }

  return getHeight(target);
}

function isBalanced(root) {
  if (root === null) return true;

  function check(node) {
    if (node === null) return 0;

    const leftHeight = check(node.left);
    if (leftHeight === -1) return -1;

    const rightHeight = check(node.right);
    if (rightHeight === -1) return -1;

    if (Math.abs(leftHeight - rightHeight) > 1) {
      return -1;
    }

    return 1 + Math.max(leftHeight, rightHeight);
  }

  return check(root) !== -1;
}

function rebalance(root) {
  if (root === null) return null;

  const sorted = inOrderList(root);
  return buildTree(sorted, 0, sorted.length - 1);
}

const tree1 = new Tree([3, 2, 3, 4, 5, 1, 6, 7, 8, 9, 10]);
prettyPrint(tree1.root);
