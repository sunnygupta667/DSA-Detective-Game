export const dummyGames = [
  {
    id: "1",
    _id: "1",
    title: "The Vanishing Hacker",
    description:
      "A mysterious hacker has left encrypted clues. Can you decode them?",
    icon: "🕵️",
    badge: "String Decoder",
    difficulty: "Easy",
    isActive: true,
    puzzles: [
      {
        id: 1,
        scene:
          'You find a crumpled piece of paper with the text: "edoced_46esab". It looks like it\'s been reversed...',
        question: "Decode the original message by reversing the string.",
        answer: "base64_decode",
        hint: "Think about what happens when you read text backwards!",
        dsaType: "string",
      },
      {
        id: 2,
        scene:
          'The decoded message leads you to a café where you find a note: "Push: Coffee, Tea, Water. Pop the last item to find the next clue."',
        question:
          "What data structure is being described, and what would be popped?",
        answer: "Water",
        hint: "LIFO - Last In, First Out!",
        dsaType: "stack",
      },
      {
        id: 3,
        scene:
          'At the café, you discover a USB drive with an array: [5, 2, 8, 1, 9]. The barista whispers: "Find the smallest number to unlock the secret."',
        question: "What is the minimum value in the array?",
        answer: "1",
        hint: "Look through all the numbers and find the smallest one.",
        dsaType: "array",
      },
    ],
  },
  {
    id: "2",
    _id: "2",
    title: "The Stolen Algorithm",
    description:
      "Someone has stolen a precious sorting algorithm. Help recover it!",
    icon: "💾",
    badge: "Algorithm Hunter",
    difficulty: "Medium",
    isActive: true,
    puzzles: [
      {
        id: 1,
        scene:
          'The crime scene shows a whiteboard with numbers: [64, 34, 25, 12, 22, 11, 90]. A note says: "I was arranging these in ascending order when the thief struck!"',
        question:
          "Sort this array in ascending order. What is the final sorted array?",
        answer: "[11, 12, 22, 25, 34, 64, 90]",
        hint: "Arrange the numbers from smallest to largest.",
        dsaType: "sorting",
      },
      {
        id: 2,
        scene:
          'You find a torn piece of paper with: "FIFO Queue: Person1, Person2, Person3". Someone wrote "Who gets served first?"',
        question: "In a FIFO queue, who gets served first?",
        answer: "Person1",
        hint: "FIFO means First In, First Out!",
        dsaType: "queue",
      },
    ],
  },
  {
    id: "3",
    _id: "3",
    title: "The Recursive Letter",
    description:
      "A strange letter keeps referencing itself. Solve the recursive mystery!",
    icon: "📜",
    badge: "Recursion Master",
    difficulty: "Hard",
    isActive: true,
    puzzles: [
      {
        id: 1,
        scene:
          'You receive a letter that says: "To find the answer, calculate factorial of 5. The letter will reveal itself when you solve this."',
        question: "What is 5! (5 factorial)?",
        answer: "120",
        hint: "5! = 5 × 4 × 3 × 2 × 1",
        dsaType: "recursion",
      },
      {
        id: 2,
        scene:
          'The letter transforms and shows a binary tree with root 10, left child 5, and right child 15. A voice echoes: "Find my height!"',
        question: "What is the height of this binary tree?",
        answer: "2",
        hint: "Count the maximum number of edges from root to any leaf node.",
        dsaType: "tree",
      },
      {
        id: 3,
        scene:
          'The final page shows: "In the array [1, 3, 5, 7, 9, 11], I am hiding at index 4. Use binary search to verify!"',
        question: "What value is at index 4 in the array [1, 3, 5, 7, 9, 11]?",
        answer: "9",
        hint: "Remember that array indices start from 0!",
        dsaType: "searching",
      },
    ],
  },
  {
    id: "4",
    _id: "4",
    title: "The Graph Heist",
    description:
      "A network of suspects connected by lines. Can you trace the criminal’s shortest path?",
    icon: "🔗",
    badge: "Graph Solver",
    difficulty: "Hard",
    isActive: true,
    puzzles: [
      {
        id: 1,
        scene:
          'You see a map with cities connected by roads. It says: "Find the shortest path between City A and City D using Dijkstra."',
        question:
          "What algorithm would you use to find the shortest path in a weighted graph?",
        answer: "Dijkstra",
        hint: "It’s the go-to for shortest paths in weighted graphs.",
        dsaType: "graph",
      },
      {
        id: 2,
        scene:
          'There’s a list of computers connected in a network. Some connections are bidirectional, some not. "Can you detect a cycle?"',
        question: "Which algorithm helps detect a cycle in a directed graph?",
        answer: "DFS (Depth First Search)",
        hint: "Think recursion and visited stack!",
        dsaType: "graph",
      },
    ],
  },
  {
    id: "5",
    _id: "5",
    title: "The Dynamic Trap",
    description:
      "You fall into a trap room filled with puzzles that require optimal solutions.",
    icon: "🧠",
    badge: "DP Wizard",
    difficulty: "Very Hard",
    isActive: true,
    puzzles: [
      {
        id: 1,
        scene:
          'A voice says: "You can only climb 1 or 2 steps at a time. How many ways to reach the 5th step?"',
        question: "How many distinct ways can you climb to the 5th step?",
        answer: "8",
        hint: "It’s similar to Fibonacci!",
        dsaType: "dynamic programming",
      },
      {
        id: 2,
        scene:
          'You’re given coins of [1, 2, 5] and need to make amount 5. "How many combinations can you form?"',
        question: "How many combinations of coins [1,2,5] make amount 5?",
        answer: "4",
        hint: "Think of the coin change problem using DP.",
        dsaType: "dynamic programming",
      },
    ],
  },
  {
    id: "6",
    _id: "6",
    title: "The Backtracking Maze",
    description:
      "A maze where only recursion and choices can guide your way out!",
    icon: "🧩",
    badge: "Backtracking Hero",
    difficulty: "Extreme",
    isActive: true,
    puzzles: [
      {
        id: 1,
        scene:
          "You are in a maze represented by a grid. You can only move right or down. Find a way to reach the end.",
        question:
          "What algorithm helps you find all paths through a maze with constraints?",
        answer: "Backtracking",
        hint: "Try all possible paths and backtrack if you hit a wall.",
        dsaType: "backtracking",
      },
      {
        id: 2,
        scene:
          'A chessboard appears. A knight must visit every cell once. "Can you find such a tour?"',
        question:
          "Which problem-solving technique would you use for the Knight’s Tour?",
        answer: "Backtracking",
        hint: "It’s a famous puzzle requiring trial and error.",
        dsaType: "backtracking",
      },
    ],
  },
];
