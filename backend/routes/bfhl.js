const express = require('express');
const router = express.Router();

const USER_ID = "darshan_benedict_13092005";
const EMAIL_ID = "darshanbfhl@gmail.com";
const COLLEGE_ROLL_NUMBER = "RA23010";

router.post('/', (req, res) => {
  try {
    const { data } = req.body;
    if (!Array.isArray(data)) {
      return res.status(400).json({ error: "Invalid data format. Expected an array." });
    }

    const invalid_entries = [];
    const duplicate_edges = [];
    const seenEdges = new Set();
    const uniqueDuplicates = new Set();

    const parsedEdges = [];

    for (let str of data) {
      if (typeof str !== 'string') {
        invalid_entries.push(String(str));
        continue;
      }
      str = str.trim();
      const match = str.match(/^([A-Z])->([A-Z])$/);
      if (!match || match[1] === match[2]) {
        invalid_entries.push(str);
      } else {
        const u = match[1];
        const v = match[2];
        const edgeKey = `${u}->${v}`;

        if (seenEdges.has(edgeKey)) {
          if (!uniqueDuplicates.has(edgeKey)) {
            uniqueDuplicates.add(edgeKey);
            duplicate_edges.push(str);
          }
        } else {
          seenEdges.add(edgeKey);
          parsedEdges.push({ u, v });
        }
      }
    }

    const parentMap = new Map();
    const adj = {};
    const allNodes = new Set();

    for (const { u, v } of parsedEdges) {
      allNodes.add(u);
      allNodes.add(v);

      if (parentMap.has(v)) {
        continue;
      }
      parentMap.set(v, u);
      if (!adj[u]) adj[u] = [];
      adj[u].push(v);
    }
    for (const node of allNodes) {
      if (!adj[node]) adj[node] = [];
    }

    const undirected = {};
    for (const node of allNodes) undirected[node] = [];
    for (const child of parentMap.keys()) {
      const parent = parentMap.get(child);
      undirected[parent].push(child);
      undirected[child].push(parent);
    }

    const visited = new Set();
    const components = [];

    for (const node of allNodes) {
      if (!visited.has(node)) {
        const comp = new Set();
        const q = [node];
        visited.add(node);
        comp.add(node);
        while (q.length > 0) {
          const curr = q.shift();
          for (const neighbor of undirected[curr]) {
            if (!visited.has(neighbor)) {
              visited.add(neighbor);
              comp.add(neighbor);
              q.push(neighbor);
            }
          }
        }
        components.push(comp);
      }
    }

    const hierarchies = [];
    let total_trees = 0;
    let total_cycles = 0;
    let largest_tree_root = "";
    let maxDepth = -1;

    for (const comp of components) {
      const compNodes = Array.from(comp).sort();
      const roots = compNodes.filter(n => !parentMap.has(n));
      let root = roots.length > 0 ? roots[0] : compNodes[0];

      let has_cycle = false;
      const state = {};
      for (const n of compNodes) state[n] = 0;

      function checkCycle(n) {
        state[n] = 1;
        for (const child of adj[n]) {
          if (state[child] === 1) {
            has_cycle = true;
          } else if (state[child] === 0) {
            checkCycle(child);
          }
        }
        state[n] = 2;
      }

      for (const n of compNodes) {
        if (state[n] === 0 && !has_cycle) {
          checkCycle(n);
        }
      }

      if (has_cycle) {
        hierarchies.push({
          root,
          tree: {},
          has_cycle: true
        });
        total_cycles++;
      } else {
        function buildTree(n) {
          const obj = {};
          for (const child of adj[n]) {
            obj[child] = buildTree(child);
          }
          return obj;
        }

        const treeObj = {};
        treeObj[root] = buildTree(root);

        function getDepth(n) {
          if (adj[n].length === 0) return 1;
          let d = 0;
          for (const child of adj[n]) {
            d = Math.max(d, getDepth(child));
          }
          return d + 1;
        }

        const depth = getDepth(root);
        hierarchies.push({
          root,
          tree: treeObj,
          depth
        });
        total_trees++;

        if (depth > maxDepth) {
          maxDepth = depth;
          largest_tree_root = root;
        } else if (depth === maxDepth) {
          if (root < largest_tree_root) {
            largest_tree_root = root;
          }
        }
      }
    }

    const summary = {
      total_trees,
      total_cycles,
      largest_tree_root
    };

    return res.json({
      user_id: USER_ID,
      email_id: EMAIL_ID,
      college_roll_number: COLLEGE_ROLL_NUMBER,
      hierarchies,
      invalid_entries,
      duplicate_edges,
      summary
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
