"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import ArrayVisualizer from "./visualizers/array-visualizer"
import StackVisualizer from "./visualizers/stack-visualizer"
import LinkedListVisualizer from "./visualizers/linkedlist-visualizer"
import QueueVisualizer from "./visualizers/queue-visualizer"
import SortingVisualizer from "./visualizers/sorting-visualizer"
import SearchingVisualizer from "./visualizers/searching-visualizer"
import Graph from "./visualizers/graph-visualizer"
import DynamicProgramming from "./visualizers/dp-visualizer"
import Greedy from "./visualizers/greedy-visualizer"
import BacktrackingVisualizer from "./visualizers/backtracking-visualizer"
import TreeVisualizer from "./visualizers/tree-visualizer"
import MathVisualizer from "./visualizers/math-visualizer"

interface DataStructureDetailProps {
  category: string
  algorithm?: string | null
  onAlgorithmSelect: (algorithm: string) => void
}

export function DataStructureDetail({ category, algorithm, onAlgorithmSelect }: DataStructureDetailProps) {
  const [activeTab, setActiveTab] = useState("visualization")

  const renderContent = () => {
    switch (category) {
      case "arrays":
        return <ArrayVisualizer />
      case "stack":
        return <StackVisualizer />
      case "linkedlist":
        return <LinkedListVisualizer />
      case "queue":
        return <QueueVisualizer />
      case "sorting":
        return <SortingVisualizer />
      case "searching":
        return <SearchingVisualizer />
      case "graph":
        return <Graph />
      case "dp":
        return <DynamicProgramming />
      case "greedy":
        return <Greedy />
      case "backtracking":
        return <BacktrackingVisualizer />
      case "trees":
        return <TreeVisualizer />
      case "mathematical":
        return <MathVisualizer />
      default:
        return <div>Select a data structure or algorithm to visualize</div>
    }
  }

  const getCategoryTitle = () => {
    switch (category) {
      case "arrays":
        return "Arrays"
      case "stack":
        return "Stack"
      case "linkedlist":
        return "Linked List"
      case "queue":
        return "Queue"
      case "sorting":
        return "Sorting Algorithms"
      case "searching":
        return "Searching Algorithms"
      case "graph":
        return "Graph Algorithms"
      case "dp":
        return "Dynamic Programming"
      case "greedy":
        return "Greedy Algorithms"
      case "backtracking":
        return "Backtracking Algorithms"
      case "trees":
        return "Tree Data Structures"
      case "mathematical":
        return "Mathematical Algorithms"
      default:
        return "Data Structure & Algorithm Visualizer"
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{getCategoryTitle()}</h1>

      <Tabs defaultValue="visualization" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-4">
          <TabsTrigger value="visualization">Visualization</TabsTrigger>
          <TabsTrigger value="theory">Introduction & Properties</TabsTrigger>
          <TabsTrigger value="examples">Applications & Examples</TabsTrigger>
        </TabsList>

        <TabsContent value="visualization">
          <Card>
            <CardContent className="p-6">{renderContent()}</CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="theory">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Introduction & Properties</h2>
              <div className="prose dark:prose-invert">
                {/* Theory content based on category */}
                {category === "arrays" && (
                  <div>
                    <p>
                      An array is a collection of items stored at contiguous memory locations. The idea is to store
                      multiple items of the same type together.
                    </p>
                    <h3>Properties:</h3>
                    <ul>
                      <li>Arrays use indexed access, allowing O(1) access to elements</li>
                      <li>Arrays have a fixed size in many programming languages</li>
                      <li>Elements are stored in contiguous memory locations</li>
                      <li>Can store primitive data types or objects</li>
                    </ul>
                  </div>
                )}
                {category === "stack" && (
                  <div>
                    <p>
                      A stack is a linear data structure that follows the Last In First Out (LIFO) principle. The last
                      element added to the stack will be the first element removed.
                    </p>
                    <h3>Properties:</h3>
                    <ul>
                      <li>Follows LIFO (Last In First Out) principle</li>
                      <li>Only the top element is accessible at any time</li>
                      <li>Basic operations: push (add), pop (remove), peek (view top)</li>
                      <li>All operations have O(1) time complexity</li>
                    </ul>
                  </div>
                )}
                {category === "linkedlist" && (
                  <div>
                    <p>
                      A linked list is a linear data structure where elements are not stored at contiguous memory
                      locations. The elements are linked using pointers.
                    </p>
                    <h3>Properties:</h3>
                    <ul>
                      <li>Dynamic size (can grow or shrink during execution)</li>
                      <li>Efficient insertions and deletions (O(1) time if position is known)</li>
                      <li>Random access is not allowed (requires O(n) traversal)</li>
                      <li>Extra memory space for pointers</li>
                    </ul>
                  </div>
                )}
                {category === "queue" && (
                  <div>
                    <p>
                      A queue is a linear data structure that follows the First In First Out (FIFO) principle. The first
                      element added to the queue will be the first element removed.
                    </p>
                    <h3>Properties:</h3>
                    <ul>
                      <li>Follows FIFO (First In First Out) principle</li>
                      <li>Elements are added at the rear and removed from the front</li>
                      <li>Basic operations: enqueue (add), dequeue (remove), peek (view front)</li>
                      <li>All operations have O(1) time complexity</li>
                    </ul>
                  </div>
                )}
                {category === "sorting" && (
                  <div>
                    <p>
                      Sorting algorithms are used to rearrange a given array or list of elements according to a
                      comparison operator. The comparison operator is used to decide the new order of elements.
                    </p>
                    <h3>Common Sorting Algorithms:</h3>
                    <ul>
                      <li>Bubble Sort - O(n²) time complexity</li>
                      <li>Selection Sort - O(n²) time complexity</li>
                      <li>Insertion Sort - O(n²) time complexity</li>
                      <li>Merge Sort - O(n log n) time complexity</li>
                      <li>Quick Sort - O(n log n) average case time complexity</li>
                      <li>Heap Sort - O(n log n) time complexity</li>
                    </ul>
                  </div>
                )}
                {category === "searching" && (
                  <div>
                    <p>
                      Searching algorithms are designed to check for an element or retrieve an element from any data
                      structure where it is stored.
                    </p>
                    <h3>Common Searching Algorithms:</h3>
                    <ul>
                      <li>Linear Search - O(n) time complexity</li>
                      <li>Binary Search - O(log n) time complexity (requires sorted array)</li>
                      <li>Depth-First Search (DFS) - Used for graph/tree traversal</li>
                      <li>Breadth-First Search (BFS) - Used for graph/tree traversal</li>
                    </ul>
                  </div>
                )}
                {category === "graph" && (
                  <div>
                    <p>
                      A graph is a non-linear data structure consisting of nodes (vertices) and edges. The nodes are
                      sometimes also referred to as vertices and the edges are lines or arcs that connect any two nodes
                      in the graph.
                    </p>
                    <h3>Properties:</h3>
                    <ul>
                      <li>Can be directed or undirected</li>
                      <li>Can be weighted or unweighted</li>
                      <li>Can be cyclic or acyclic</li>
                      <li>Common representations: Adjacency Matrix, Adjacency List</li>
                    </ul>
                  </div>
                )}
                {category === "dp" && (
                  <div>
                    <p>
                      Dynamic Programming is a method for solving complex problems by breaking them down into simpler
                      subproblems. It is applicable to problems exhibiting the properties of overlapping subproblems and
                      optimal substructure.
                    </p>
                    <h3>Key Concepts:</h3>
                    <ul>
                      <li>Overlapping Subproblems: Same subproblems are solved multiple times</li>
                      <li>Optimal Substructure: Optimal solution contains optimal solutions to subproblems</li>
                      <li>Memoization: Top-down approach with caching</li>
                      <li>Tabulation: Bottom-up approach with iteration</li>
                    </ul>
                  </div>
                )}
                {category === "greedy" && (
                  <div>
                    <p>
                      Greedy algorithms make locally optimal choices at each step with the hope of finding a global
                      optimum. They are used for optimization problems where the goal is to find the maximum or minimum
                      solution.
                    </p>
                    <h3>Properties:</h3>
                    <ul>
                      <li>Makes the locally optimal choice at each step</li>
                      <li>Never reconsiders previous choices</li>
                      <li>Simple and efficient for certain problems</li>
                      <li>May not always yield the globally optimal solution</li>
                    </ul>
                  </div>
                )}
                {category === "backtracking" && (
                  <div>
                    <p>
                      Backtracking is an algorithmic technique for solving problems recursively by trying to build a
                      solution incrementally, one piece at a time, removing those solutions that fail to satisfy the
                      constraints of the problem at any point of time.
                    </p>
                    <h3>Properties:</h3>
                    <ul>
                      <li>Explores all possible solutions by building candidates incrementally</li>
                      <li>
                        Abandons a candidate ("backtracks") as soon as it determines the candidate cannot be valid
                      </li>
                      <li>Often implemented using recursion</li>
                      <li>Used for constraint satisfaction problems like N-Queens, Sudoku, etc.</li>
                    </ul>
                  </div>
                )}
                {category === "trees" && (
                  <div>
                    <p>
                      A tree is a hierarchical data structure consisting of nodes connected by edges. Each tree has a
                      root node, and each node can have multiple child nodes.
                    </p>
                    <h3>Properties:</h3>
                    <ul>
                      <li>Hierarchical structure with a single root node</li>
                      <li>No cycles (acyclic graph)</li>
                      <li>Common types: Binary Tree, Binary Search Tree, AVL Tree, Red-Black Tree</li>
                      <li>Traversal methods: Inorder, Preorder, Postorder, Level Order</li>
                    </ul>
                  </div>
                )}
                {category === "mathematical" && (
                  <div>
                    <p>
                      Mathematical algorithms involve numerical computations and mathematical concepts to solve problems
                      efficiently.
                    </p>
                    <h3>Common Mathematical Algorithms:</h3>
                    <ul>
                      <li>Prime Number Generation (Sieve of Eratosthenes)</li>
                      <li>GCD and LCM Calculation (Euclidean Algorithm)</li>
                      <li>Matrix Operations and Transformations</li>
                      <li>Numerical Integration and Differentiation</li>
                      <li>Fast Fourier Transform (FFT)</li>
                    </ul>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="examples">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Applications & Examples</h2>
              <div className="prose dark:prose-invert">
                {/* Examples content based on category */}
                {category === "arrays" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>Storing and accessing sequential data</li>
                      <li>Implementing matrices and other multi-dimensional data structures</li>
                      <li>Implementing other data structures like stacks, queues, heaps</li>
                      <li>Buffering data in applications</li>
                    </ul>
                    <h3>Code Example:</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// Array operations in JavaScript
const arr = [1, 2, 3, 4, 5];

// Accessing elements
console.log(arr[0]); // Output: 1

// Adding elements
arr.push(6); // Add to end
arr.unshift(0); // Add to beginning

// Removing elements
arr.pop(); // Remove from end
arr.shift(); // Remove from beginning

// Iterating
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

// Using higher-order functions
const doubled = arr.map(num => num * 2);
const sum = arr.reduce((total, num) => total + num, 0);`}
                      </code>
                    </pre>
                  </div>
                )}
                {category === "stack" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>Function call management (call stack)</li>
                      <li>Expression evaluation and syntax parsing</li>
                      <li>Undo mechanisms in text editors</li>
                      <li>Backtracking algorithms</li>
                    </ul>
                    <h3>Code Example:</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// Stack implementation in JavaScript
class Stack {
  constructor() {
    this.items = [];
  }
  
  push(element) {
    this.items.push(element);
  }
  
  pop() {
    if (this.isEmpty()) return "Underflow";
    return this.items.pop();
  }
  
  peek() {
    return this.items[this.items.length - 1];
  }
  
  isEmpty() {
    return this.items.length === 0;
  }
}

// Usage
const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack.peek()); // Output: 30
console.log(stack.pop());  // Output: 30
console.log(stack.peek()); // Output: 20`}
                      </code>
                    </pre>
                  </div>
                )}
                {category === "linkedlist" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>Dynamic memory allocation</li>
                      <li>Implementing stacks, queues, and graphs</li>
                      <li>Music playlists (next/previous song)</li>
                      <li>Hash tables (chaining for collision resolution)</li>
                    </ul>
                    <h3>Code Example:</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// Linked List implementation in JavaScript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }
  
  append(data) {
    const newNode = new Node(data);
    
    if (!this.head) {
      this.head = newNode;
      return;
    }
    
    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    
    current.next = newNode;
  }
  
  prepend(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
  }
  
  delete(data) {
    if (!this.head) return;
    
    if (this.head.data === data) {
      this.head = this.head.next;
      return;
    }
    
    let current = this.head;
    while (current.next && current.next.data !== data) {
      current = current.next;
    }
    
    if (current.next) {
      current.next = current.next.next;
    }
  }
}

// Usage
const list = new LinkedList();
list.append(10);
list.append(20);
list.prepend(5);
list.delete(10);`}
                      </code>
                    </pre>
                  </div>
                )}
                {category === "queue" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>CPU scheduling, Disk Scheduling</li>
                      <li>Handling of interrupts in real-time systems</li>
                      <li>Call center phone systems</li>
                      <li>Breadth-First Search algorithm</li>
                    </ul>
                    <h3>Code Example:</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// Queue implementation in JavaScript
class Queue {
  constructor() {
    this.items = [];
  }
  
  enqueue(element) {
    this.items.push(element);
  }
  
  dequeue() {
    if (this.isEmpty()) return "Underflow";
    return this.items.shift();
  }
  
  front() {
    if (this.isEmpty()) return "Queue is empty";
    return this.items[0];
  }
  
  isEmpty() {
    return this.items.length === 0;
  }
}

// Usage
const queue = new Queue();
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log(queue.front()); // Output: 10
console.log(queue.dequeue()); // Output: 10
console.log(queue.front()); // Output: 20`}
                      </code>
                    </pre>
                  </div>
                )}
                {category === "sorting" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>Database systems for efficient retrieval</li>
                      <li>Search engines for ranking results</li>
                      <li>Compression algorithms</li>
                      <li>Computer graphics and computational geometry</li>
                    </ul>
                    <h3>Code Example (Quick Sort):</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// Quick Sort implementation in JavaScript
function quickSort(arr, left = 0, right = arr.length - 1) {
  if (left < right) {
    const pivotIndex = partition(arr, left, right);
    quickSort(arr, left, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, right);
  }
  return arr;
}

function partition(arr, left, right) {
  const pivot = arr[right];
  let i = left - 1;
  
  for (let j = left; j < right; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  
  [arr[i + 1], arr[right]] = [arr[right], arr[i + 1]];
  return i + 1;
}

// Usage
const array = [10, 7, 8, 9, 1, 5];
console.log(quickSort(array)); // Output: [1, 5, 7, 8, 9, 10]`}
                      </code>
                    </pre>
                  </div>
                )}
                {category === "searching" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>Database systems for finding records</li>
                      <li>Search engines</li>
                      <li>Spell checkers</li>
                      <li>Pathfinding in games and navigation systems</li>
                    </ul>
                    <h3>Code Example (Binary Search):</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// Binary Search implementation in JavaScript
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
      return mid; // Target found
    }
    
    if (arr[mid] < target) {
      left = mid + 1; // Search in the right half
    } else {
      right = mid - 1; // Search in the left half
    }
  }
  
  return -1; // Target not found
}

// Usage
const sortedArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(binarySearch(sortedArray, 7)); // Output: 6 (index of 7)
console.log(binarySearch(sortedArray, 11)); // Output: -1 (not found)`}
                      </code>
                    </pre>
                  </div>
                )}
                {category === "graph" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>Social networks</li>
                      <li>Web page ranking (PageRank)</li>
                      <li>GPS and mapping</li>
                      <li>Network routing protocols</li>
                    </ul>
                    <h3>Code Example (Graph with BFS):</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// Graph implementation with BFS in JavaScript
class Graph {
  constructor() {
    this.adjacencyList = {};
  }
  
  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }
  
  addEdge(vertex1, vertex2) {
    this.adjacencyList[vertex1].push(vertex2);
    this.adjacencyList[vertex2].push(vertex1); // For undirected graph
  }
  
  bfs(start) {
    const queue = [start];
    const result = [];
    const visited = {};
    visited[start] = true;
    
    while (queue.length) {
      const currentVertex = queue.shift();
      result.push(currentVertex);
      
      this.adjacencyList[currentVertex].forEach(neighbor => {
        if (!visited[neighbor]) {
          visited[neighbor] = true;
          queue.push(neighbor);
        }
      });
    }
    
    return result;
  }
}

// Usage
const g = new Graph();
g.addVertex("A");
g.addVertex("B");
g.addVertex("C");
g.addVertex("D");
g.addEdge("A", "B");
g.addEdge("A", "C");
g.addEdge("B", "D");
g.addEdge("C", "D");

console.log(g.bfs("A")); // Output: ["A", "B", "C", "D"]`}
                      </code>
                    </pre>
                  </div>
                )}
                {category === "dp" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>Resource allocation and optimization</li>
                      <li>Sequence alignment in bioinformatics</li>
                      <li>Shortest path algorithms</li>
                      <li>Text processing and pattern matching</li>
                    </ul>
                    <h3>Code Example (Fibonacci with DP):</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// Fibonacci using Dynamic Programming in JavaScript

// Memoization (Top-down approach)
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 2) return 1;
  
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}

// Tabulation (Bottom-up approach)
function fibTab(n) {
  if (n <= 2) return 1;
  
  const dp = new Array(n + 1);
  dp[1] = 1;
  dp[2] = 1;
  
  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  
  return dp[n];
}

// Usage
console.log(fibMemo(40)); // Output: 102334155
console.log(fibTab(40));  // Output: 102334155`}
                      </code>
                    </pre>
                  </div>
                )}
                {category === "greedy" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>Huffman coding for data compression</li>
                      <li>Dijkstra's algorithm for shortest path</li>
                      <li>Prim's and Kruskal's algorithms for minimum spanning tree</li>
                      <li>Activity selection and job scheduling</li>
                    </ul>
                    <h3>Code Example (Activity Selection):</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// Activity Selection Problem using Greedy Algorithm
function activitySelection(start, finish) {
  // Activities are already sorted by finish time
  const n = start.length;
  let i = 0;
    {
  // Activities are already sorted by finish time
  const n = start.length;
  let i = 0;
  
  // Select first activity
  const selected = [0];
  
  // Consider rest of the activities
  for (let j = 1; j < n; j++) {
    // If this activity has start time greater than or
    // equal to the finish time of previously selected
    // activity, then select it
    if (start[j] >= finish[selected[selected.length - 1]]) {
      selected.push(j);
    }
  }
  
  return selected;
}

// Usage
const start = [1, 3, 0, 5, 8, 5];
const finish = [2, 4, 6, 7, 9, 9];
const selected = activitySelection(start, finish);
console.log("Selected activities:", selected);`}
                      </code>
                    </pre>
                  </div>
                )}
                {category === "backtracking" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>Puzzle solving (Sudoku, crosswords)</li>
                      <li>Combinatorial optimization problems</li>
                      <li>Path finding in mazes</li>
                      <li>Constraint satisfaction problems</li>
                    </ul>
                    <h3>Code Example (N-Queens Problem):</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// N-Queens Problem using Backtracking
function solveNQueens(n) {
  const result = [];
  const board = Array(n).fill().map(() => Array(n).fill('.'));
  
  function isSafe(row, col) {
    // Check this row on left side
    for (let i = 0; i < col; i++) {
      if (board[row][i] === 'Q') return false;
    }
    
    // Check upper diagonal on left side
    for (let i = row, j = col; i >= 0 && j >= 0; i--, j--) {
      if (board[i][j] === 'Q') return false;
    }
    
    // Check lower diagonal on left side
    for (let i = row, j = col; i < n && j >= 0; i++, j--) {
      if (board[i][j] === 'Q') return false;
    }
    
    return true;
  }
  
  function backtrack(col) {
    if (col === n) {
      result.push(board.map(row => row.join('')));
      return;
    }
    
    for (let row = 0; row < n; row++) {
      if (isSafe(row, col)) {
        board[row][col] = 'Q';
        backtrack(col + 1);
        board[row][col] = '.'; // Backtrack
      }
    }
  }
  
  backtrack(0);
  return result;
}

// Usage
console.log(solveNQueens(4));`}
                      </code>
                    </pre>
                  </div>
                )}
                {category === "trees" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>File systems organization</li>
                      <li>Database indexing</li>
                      <li>Syntax trees in compilers</li>
                      <li>Decision trees in machine learning</li>
                    </ul>
                    <h3>Code Example (Binary Search Tree):</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// Binary Search Tree implementation
class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }
  
  insert(data) {
    const newNode = new Node(data);
    
    if (this.root === null) {
      this.root = newNode;
      return;
    }
    
    function insertNode(node, newNode) {
      if (newNode.data < node.data) {
        if (node.left === null) {
          node.left = newNode;
        } else {
          insertNode(node.left, newNode);
        }
      } else {
        if (node.right === null) {
          node.right = newNode;
        } else {
          insertNode(node.right, newNode);
        }
      }
    }
    
    insertNode(this.root, newNode);
  }
  
  inOrderTraversal(node = this.root, result = []) {
    if (node !== null) {
      this.inOrderTraversal(node.left, result);
      result.push(node.data);
      this.inOrderTraversal(node.right, result);
    }
    return result;
  }
}

// Usage
const bst = new BinarySearchTree();
bst.insert(15);
bst.insert(10);
bst.insert(20);
bst.insert(8);
bst.insert(12);
bst.insert(17);
bst.insert(25);

console.log(bst.inOrderTraversal()); // Output: [8, 10, 12, 15, 17, 20, 25]`}
                      </code>
                    </pre>
                  </div>
                )}
                {category === "mathematical" && (
                  <div>
                    <h3>Applications:</h3>
                    <ul>
                      <li>Cryptography and security</li>
                      <li>Computer graphics and simulations</li>
                      <li>Financial modeling</li>
                      <li>Scientific computing</li>
                    </ul>
                    <h3>Code Example (Sieve of Eratosthenes):</h3>
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code>
                        {`// Sieve of Eratosthenes for finding prime numbers
function sieveOfEratosthenes(n) {
  // Create a boolean array "isPrime[0..n]" and initialize
  // all entries it as true. A value in isPrime[i] will
  // finally be false if i is Not a prime, else true.
  const isPrime = Array(n + 1).fill(true);
  
  isPrime[0] = isPrime[1] = false; // 0 and 1 are not prime
  
  for (let p = 2; p * p <= n; p++) {
    // If isPrime[p] is not changed, then it is a prime
    if (isPrime[p]) {
      // Update all multiples of p
      for (let i = p * p; i <= n; i += p) {
        isPrime[i] = false;
      }
    }
  }
  
  // Create a list of all prime numbers up to n
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (isPrime[i]) {
      primes.push(i);
    }
  }
  
  return primes;
}

// Usage
console.log(sieveOfEratosthenes(30)); 
// Output: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]`}
                      </code>
                    </pre>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

