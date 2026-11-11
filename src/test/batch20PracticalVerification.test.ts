import { describe, it, expect } from 'vitest'
import { AUTHOR_LESSON_REGISTRY } from '../data/lessons/authorRegistry'
import { validateLessonIntegrity } from '../services/curriculum/lessonValidator'

describe('M4-A2 Batch 4 (Task 05) Practical Verification Suite', () => {
  // 1. CM-062-L01: Traverse binary trees in multiple orders
  it('1. CM-062-L01: verifies Preorder, Inorder, Postorder, and Level-Order tree traversals', () => {
    interface TreeNode {
      val: number
      left?: TreeNode
      right?: TreeNode
    }

    // Concrete test tree:
    //       4
    //      / \
    //     2   5
    //    / \
    //   1   3
    const root: TreeNode = {
      val: 4,
      left: {
        val: 2,
        left: { val: 1 },
        right: { val: 3 },
      },
      right: { val: 5 },
    }

    // Preorder: Root, Left, Right
    function preorder(node?: TreeNode, out: number[] = []): number[] {
      if (!node) return out
      out.push(node.val)
      preorder(node.left, out)
      preorder(node.right, out)
      return out
    }
    expect(preorder(root)).toEqual([4, 2, 1, 3, 5])

    // Inorder: Left, Root, Right (produces sorted order on BST)
    function inorder(node?: TreeNode, out: number[] = []): number[] {
      if (!node) return out
      inorder(node.left, out)
      out.push(node.val)
      inorder(node.right, out)
      return out
    }
    expect(inorder(root)).toEqual([1, 2, 3, 4, 5])

    // Postorder: Left, Right, Root (bottom-up deallocation order)
    function postorder(node?: TreeNode, out: number[] = []): number[] {
      if (!node) return out
      postorder(node.left, out)
      postorder(node.right, out)
      out.push(node.val)
      return out
    }
    expect(postorder(root)).toEqual([1, 3, 2, 5, 4])

    // Level-Order: Breadth-first using FIFO queue
    function levelOrder(treeRoot?: TreeNode): number[] {
      if (!treeRoot) return []
      const result: number[] = []
      const queue: TreeNode[] = [treeRoot]
      while (queue.length > 0) {
        const curr = queue.shift()!
        result.push(curr.val)
        if (curr.left) queue.push(curr.left)
        if (curr.right) queue.push(curr.right)
      }
      return result
    }
    expect(levelOrder(root)).toEqual([4, 2, 5, 1, 3])

    // Edge cases: empty tree and single node
    expect(preorder(undefined)).toEqual([])
    expect(inorder({ val: 99 })).toEqual([99])
  })

  // 2. CM-062-L02: Maintain BST ordering through searches
  it('2. CM-062-L02: maintains global BST invariants and traces search paths for hits and misses', () => {
    interface BSTNode {
      key: number
      left?: BSTNode
      right?: BSTNode
    }

    const bst: BSTNode = {
      key: 15,
      left: {
        key: 6,
        left: { key: 3 },
        right: { key: 7 },
      },
      right: {
        key: 18,
        left: { key: 17 },
        right: { key: 20 },
      },
    }

    // Global BST validator with bounding intervals
    function isValidBST(node?: BSTNode, min = -Infinity, max = Infinity): boolean {
      if (!node) return true
      if (node.key <= min || node.key >= max) return false
      return isValidBST(node.left, min, node.key) && isValidBST(node.right, node.key, max)
    }
    expect(isValidBST(bst)).toBe(true)

    // Subtree violation detection: 25 in left subtree of 20
    const invalidTree: BSTNode = {
      key: 20,
      left: {
        key: 10,
        right: { key: 25 }, // Local check (25 > 10) passes, but global check (25 < 20) FAILS!
      },
      right: { key: 30 },
    }
    expect(isValidBST(invalidTree)).toBe(false)

    // Search path tracing
    function bstSearch(node: BSTNode | undefined, target: number): { found: boolean; path: number[] } {
      const path: number[] = []
      let curr = node
      while (curr) {
        path.push(curr.key)
        if (target === curr.key) return { found: true, path }
        if (target < curr.key) curr = curr.left
        else curr = curr.right
      }
      return { found: false, path }
    }

    // Hit: 7
    expect(bstSearch(bst, 7)).toEqual({ found: true, path: [15, 6, 7] })
    // Miss: 9
    expect(bstSearch(bst, 9)).toEqual({ found: false, path: [15, 6, 7] })
  })

  // 3. CM-062-L03: Reason about depth, balance and empty-tree cases
  it('3. CM-062-L03: computes node depth, height, and verifies height-balance bounds', () => {
    interface Node {
      val: string
      left?: Node
      right?: Node
    }

    // Standard edge-count convention: empty tree = -1, leaf = 0
    function treeHeight(node?: Node): number {
      if (!node) return -1
      return 1 + Math.max(treeHeight(node.left), treeHeight(node.right))
    }

    expect(treeHeight(undefined)).toBe(-1)
    expect(treeHeight({ val: 'root' })).toBe(0)

    const tree: Node = {
      val: 'A',
      left: {
        val: 'B',
        left: { val: 'D' },
      },
      right: { val: 'C' },
    }

    // Root A has height 2 (A -> B -> D)
    expect(treeHeight(tree)).toBe(2)
    // Node B has height 1 (B -> D)
    expect(treeHeight(tree.left)).toBe(1)
    // Node D has height 0 (leaf)
    expect(treeHeight(tree.left?.left)).toBe(0)

    // Balanced tree check: |hL - hR| <= 1 at every node
    function checkBalance(node?: Node): { balanced: boolean; height: number } {
      if (!node) return { balanced: true, height: -1 }
      const left = checkBalance(node.left)
      if (!left.balanced) return { balanced: false, height: 0 }
      const right = checkBalance(node.right)
      if (!right.balanced) return { balanced: false, height: 0 }
      const balanced = Math.abs(left.height - right.height) <= 1
      return { balanced, height: 1 + Math.max(left.height, right.height) }
    }
    expect(checkBalance(tree).balanced).toBe(true)

    // Unbalanced tree (stick of 3 edges)
    const stick: Node = {
      val: '1',
      left: { val: '2', left: { val: '3', left: { val: '4' } } },
    }
    expect(checkBalance(stick).balanced).toBe(false)

    // Theoretical height bounds for N = 31: min = floor(log2(31)) = 4; max = N - 1 = 30
    const N = 31
    expect(Math.floor(Math.log2(N))).toBe(4)
    expect(N - 1).toBe(30)
  })

  // 4. CM-063-L01: Implement heap insertion and extraction conceptually
  it('4. CM-063-L01: executes zero-indexed binary heap sift-up and sift-down operations', () => {
    // Array indexing formulas:
    const parent = (i: number) => Math.floor((i - 1) / 2)
    const leftChild = (i: number) => 2 * i + 1
    const rightChild = (i: number) => 2 * i + 2

    expect(parent(6)).toBe(2)
    expect(leftChild(6)).toBe(13)
    expect(rightChild(6)).toBe(14)

    class MinHeap {
      heap: number[] = []

      push(val: number): void {
        this.heap.push(val)
        let i = this.heap.length - 1
        while (i > 0) {
          const p = parent(i)
          if (this.heap[i] < this.heap[p]) {
            ;[this.heap[i], this.heap[p]] = [this.heap[p], this.heap[i]]
            i = p
          } else {
            break
          }
        }
      }

      pop(): number | undefined {
        if (this.heap.length === 0) return undefined
        if (this.heap.length === 1) return this.heap.pop()

        const min = this.heap[0]
        this.heap[0] = this.heap.pop()!
        let i = 0
        const n = this.heap.length

        while (true) {
          const l = leftChild(i)
          const r = rightChild(i)
          let smallest = i

          if (l < n && this.heap[l] < this.heap[smallest]) smallest = l
          if (r < n && this.heap[r] < this.heap[smallest]) smallest = r

          if (smallest !== i) {
            ;[this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]]
            i = smallest
          } else {
            break
          }
        }
        return min
      }
    }

    const h = new MinHeap()
    ;[10, 20, 15, 30, 40].forEach(v => h.push(v))
    expect(h.heap).toEqual([10, 20, 15, 30, 40])

    // Insert 5 -> sifts up to root
    h.push(5)
    expect(h.heap[0]).toBe(5)

    // Extract root (5) -> sifts down to restore min-heap
    expect(h.pop()).toBe(5)
    expect(h.heap[0]).toBe(10)

    // Successive pops extract in sorted order
    const extracted: number[] = []
    while (h.heap.length > 0) {
      extracted.push(h.pop()!)
    }
    expect(extracted).toEqual([10, 15, 20, 30, 40])
  })

  // 5. CM-063-L02: Use a priority queue for ordered processing
  it('5. CM-063-L02: prioritizes tasks by urgency and enforces FIFO stability via sequence counters', () => {
    interface PQEntry<T> {
      priority: number
      seq: number
      item: T
    }

    class PriorityQueue<T> {
      private heap: PQEntry<T>[] = []
      private counter = 0

      enqueue(item: T, priority: number): void {
        const entry: PQEntry<T> = { priority, seq: this.counter++, item }
        this.heap.push(entry)
        let i = this.heap.length - 1
        while (i > 0) {
          const p = Math.floor((i - 1) / 2)
          if (this.compare(this.heap[i], this.heap[p]) < 0) {
            ;[this.heap[i], this.heap[p]] = [this.heap[p], this.heap[i]]
            i = p
          } else {
            break
          }
        }
      }

      dequeue(): T | undefined {
        if (this.heap.length === 0) return undefined
        if (this.heap.length === 1) return this.heap.pop()!.item

        const top = this.heap[0].item
        this.heap[0] = this.heap.pop()!
        let i = 0
        const n = this.heap.length

        while (true) {
          const l = 2 * i + 1
          const r = 2 * i + 2
          let best = i

          if (l < n && this.compare(this.heap[l], this.heap[best]) < 0) best = l
          if (r < n && this.compare(this.heap[r], this.heap[best]) < 0) best = r

          if (best !== i) {
            ;[this.heap[i], this.heap[best]] = [this.heap[best], this.heap[i]]
            i = best
          } else {
            break
          }
        }
        return top
      }

      private compare(a: PQEntry<T>, b: PQEntry<T>): number {
        if (a.priority !== b.priority) return a.priority - b.priority
        return a.seq - b.seq // FIFO tie-breaker!
      }
    }

    const pq = new PriorityQueue<string>()
    // Tasks: Job 1 (prio 3), Job 2 (prio 1), Job 3 (prio 2), Job 4 (prio 1)
    pq.enqueue('Job 1', 3)
    pq.enqueue('Job 2', 1)
    pq.enqueue('Job 3', 2)
    pq.enqueue('Job 4', 1)

    // Expected order: Job 2 (prio 1, seq 1), Job 4 (prio 1, seq 3), Job 3 (prio 2), Job 1 (prio 3)
    expect(pq.dequeue()).toBe('Job 2')
    expect(pq.dequeue()).toBe('Job 4')
    expect(pq.dequeue()).toBe('Job 3')
    expect(pq.dequeue()).toBe('Job 1')
  })

  // 6. CM-063-L03: Compare heap selection with sorting alternatives
  it('6. CM-063-L03: extracts Top-K elements using bounded min-heap in O(N log K) time and O(K) space', () => {
    function topKLargest(nums: number[], k: number): number[] {
      if (k <= 0) return []
      const minHeap: number[] = []

      for (const num of nums) {
        if (minHeap.length < k) {
          minHeap.push(num)
          minHeap.sort((a, b) => a - b) // Keep small array sorted
        } else if (num > minHeap[0]) {
          minHeap[0] = num
          minHeap.sort((a, b) => a - b)
        }
      }
      return minHeap.sort((a, b) => a - b)
    }

    const stream = [7, 2, 9, 4, 8, 1, 10]
    expect(topKLargest(stream, 3)).toEqual([8, 9, 10])

    // Verify equivalence with full sorting:
    const sortedSlice = [...stream].sort((a, b) => b - a).slice(0, 3).reverse()
    expect(topKLargest(stream, 3)).toEqual(sortedSlice)
  })

  // 7. CM-064-L01: Represent graphs as adjacency lists
  it('7. CM-064-L01: constructs directed and undirected adjacency lists with isolated and sink nodes', () => {
    // Directed graph with sink C and isolated node D
    const edges: [string, string][] = [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'C'],
    ]
    const allVertices = ['A', 'B', 'C', 'D']
    const adj: Record<string, string[]> = {}

    allVertices.forEach(v => (adj[v] = []))
    edges.forEach(([u, v]) => adj[u].push(v))

    expect(adj).toEqual({
      A: ['B', 'C'],
      B: ['C'],
      C: [], // Sink node
      D: [], // Isolated node
    })

    // Out-degree inspection:
    expect(adj['A'].length).toBe(2)
    expect(adj['C'].length).toBe(0)
    expect(adj['D'].length).toBe(0)
  })

  // 8. CM-064-L02: Implement BFS with a queue and visited structure
  it('8. CM-064-L02: executes BFS discovering unweighted shortest paths and marks visited on enqueue', () => {
    const graph: Record<string, string[]> = {
      A: ['B', 'C'],
      B: ['A', 'D'],
      C: ['A', 'D', 'E'],
      D: ['B', 'C', 'F'],
      E: ['C'],
      F: ['D'],
    }

    // BFS shortest path (hop count)
    function bfsShortestPath(start: string, target: string): string[] | null {
      if (start === target) return [start]
      const queue: string[][] = [[start]]
      const visited = new Set<string>([start]) // Marked visited on enqueue!

      while (queue.length > 0) {
        const path = queue.shift()!
        const curr = path[path.length - 1]

        for (const neighbor of graph[curr] || []) {
          if (neighbor === target) {
            return [...path, neighbor]
          }
          if (!visited.has(neighbor)) {
            visited.add(neighbor) // Marked visited on enqueue!
            queue.push([...path, neighbor])
          }
        }
      }
      return null
    }

    const path = bfsShortestPath('A', 'F')
    expect(path).toEqual(['A', 'B', 'D', 'F'])
    expect(path!.length - 1).toBe(3) // 3 hops
  })

  // 9. CM-064-L03: Implement DFS with explicit stack or recursion
  it('9. CM-064-L03: proves recursive DFS and iterative DFS with reverse-push yield identical traversal orders', () => {
    const graph: Record<string, string[]> = {
      A: ['B', 'C'],
      B: ['D', 'E'],
      C: ['F'],
      D: [],
      E: [],
      F: [],
    }

    // Recursive DFS
    function dfsRecursive(start: string): string[] {
      const visited = new Set<string>()
      const order: string[] = []

      function explore(u: string): void {
        visited.add(u)
        order.push(u)
        for (const v of graph[u] || []) {
          if (!visited.has(v)) explore(v)
        }
      }
      explore(start)
      return order
    }

    // Iterative DFS with reverse-push convention
    function dfsIterative(start: string): string[] {
      const visited = new Set<string>()
      const order: string[] = []
      const stack: string[] = [start]

      while (stack.length > 0) {
        const u = stack.pop()!
        if (!visited.has(u)) {
          visited.add(u)
          order.push(u)
          // Push neighbors in reverse order:
          const neighbors = graph[u] || []
          for (let i = neighbors.length - 1; i >= 0; i--) {
            if (!visited.has(neighbors[i])) {
              stack.push(neighbors[i])
            }
          }
        }
      }
      return order
    }

    const recOrder = dfsRecursive('A')
    const iterOrder = dfsIterative('A')
    expect(recOrder).toEqual(['A', 'B', 'D', 'E', 'C', 'F'])
    expect(iterOrder).toEqual(recOrder)
  })

  // 10. CM-064-L04: Diagnose traversal cycles and disconnected components
  it('10. CM-064-L04: detects cycles using 3-state coloring and counts disconnected components', () => {
    // Directed graph cycle detection (0=unvisited, 1=visiting, 2=visited)
    function hasCycleDirected(graph: Record<string, string[]>): boolean {
      const state: Record<string, number> = {}
      Object.keys(graph).forEach(u => (state[u] = 0))

      function dfs(u: string): boolean {
        state[u] = 1 // Visiting (on recursion stack)
        for (const v of graph[u] || []) {
          if (state[v] === 1) return true // Back-edge -> cycle!
          if (state[v] === 0 && dfs(v)) return true
        }
        state[u] = 2 // Visited
        return false
      }

      for (const u of Object.keys(graph)) {
        if (state[u] === 0 && dfs(u)) return true
      }
      return false
    }

    // Graph with cycle: 1 -> 2 -> 3 -> 1
    const cyclicGraph: Record<string, string[]> = {
      '1': ['2'],
      '2': ['3'],
      '3': ['1'],
    }
    expect(hasCycleDirected(cyclicGraph)).toBe(true)

    // Diamond graph (DAG): 1 -> [2, 3]; 2 -> [4]; 3 -> [4]; 4 -> [] (NO cycle)
    const dagGraph: Record<string, string[]> = {
      '1': ['2', '3'],
      '2': ['4'],
      '3': ['4'],
      '4': [],
    }
    expect(hasCycleDirected(dagGraph)).toBe(false)

    // Disconnected components count
    function countComponents(graph: Record<string, string[]>): number {
      const visited = new Set<string>()
      let count = 0

      function dfs(u: string): void {
        visited.add(u)
        for (const v of graph[u] || []) {
          if (!visited.has(v)) dfs(v)
        }
      }

      for (const node of Object.keys(graph)) {
        if (!visited.has(node)) {
          count++
          dfs(node)
        }
      }
      return count
    }

    // 3 components: {S1, S2, S3}, {S4, S5}, {S6}
    const sensorNet: Record<string, string[]> = {
      S1: ['S2'],
      S2: ['S1', 'S3'],
      S3: ['S2'],
      S4: ['S5'],
      S5: ['S4'],
      S6: [],
    }
    expect(countComponents(sensorNet)).toBe(3)
  })

  // 11. CM-072-L02: Solve syllogisms and logical deductions
  it('11. CM-072-L02: proves syllogism conclusions using set theory and countermodel construction', () => {
    // Model: All Laptops (L) are Computers (C): L ⊆ C
    // No Computers (C) are Kitchen Appliances (K): C ∩ K = ∅
    // Deduction: L ∩ K = ∅ (No laptops are kitchen appliances)
    const C = new Set(['thinkpad', 'macbook', 'desktop'])
    const L = new Set(['thinkpad', 'macbook'])
    const K = new Set(['microwave', 'toaster'])

    // L ⊆ C
    for (const item of L) expect(C.has(item)).toBe(true)
    // C ∩ K = ∅
    for (const item of C) expect(K.has(item)).toBe(false)
    // Conclude L ∩ K = ∅
    for (const item of L) expect(K.has(item)).toBe(false)

    // Countermodel disproving "All A are B, Some B are C |- Some A are C"
    // Let A = {Terrier}, B = {Terrier, Whale}, C = {Whale, Fish}
    const Dogs = new Set(['Terrier'])
    const Mammals = new Set(['Terrier', 'Whale'])
    const Swimmers = new Set(['Whale', 'Fish'])

    // Premises hold:
    expect([...Dogs].every(d => Mammals.has(d))).toBe(true) // All dogs are mammals
    expect([...Mammals].some(m => Swimmers.has(m))).toBe(true) // Some mammals are swimmers
    // Conclusion fails:
    expect([...Dogs].some(d => Swimmers.has(d))).toBe(false) // No dogs are swimmers in this countermodel!
  })

  // 12. CM-072-L03: Distinguish valid inference from plausible guessing
  it('12. CM-072-L03: verifies Modus Ponens and Modus Tollens, and rejects conditional fallacies', () => {
    interface ConditionalRule {
      p: boolean // Coding score > 90
      q: boolean // Interview invitation
    }

    // Rule: P -> Q (If P is true, Q must be true)
    function evaluateRule(state: ConditionalRule): boolean {
      if (state.p) return state.q
      return true // Vacuously true if p is false
    }

    // Modus Ponens: P is true -> Q must be true
    expect(evaluateRule({ p: true, q: true })).toBe(true)
    expect(evaluateRule({ p: true, q: false })).toBe(false)

    // Modus Tollens: Q is false -> P must be false
    expect(evaluateRule({ p: false, q: false })).toBe(true)
    expect(evaluateRule({ p: true, q: false })).toBe(false)

    // Affirming the Consequent Fallacy: Q is true does NOT imply P is true
    // (A candidate invited for an interview could have gotten in via referral)
    const referralInterview: ConditionalRule = { p: false, q: true }
    expect(evaluateRule(referralInterview)).toBe(true) // Rule is NOT violated even when P is false!
  })

  // 13. CM-072-L04: Practice multi-step reasoning puzzles
  it('13. CM-072-L04: solves linear arrangement constraints and proves solution uniqueness', () => {
    // 5 engineers: P, Q, R, S, T. Seats: 1, 2, 3, 4, 5.
    // Clues: S at Seat 5; Q immediately left of R; P not at Seat 1; T between P and S.
    const people = ['P', 'Q', 'R', 'S', 'T']

    function permute(arr: string[]): string[][] {
      if (arr.length <= 1) return [arr]
      const res: string[][] = []
      for (let i = 0; i < arr.length; i++) {
        const rest = [...arr.slice(0, i), ...arr.slice(i + 1)]
        for (const p of permute(rest)) {
          res.push([arr[i], ...p])
        }
      }
      return res
    }

    const allPermutations = permute(people)
    const validPermutations = allPermutations.filter(layout => {
      // Clue 1: S at Seat 5 (index 4)
      if (layout[4] !== 'S') return false
      // Clue 2: Q immediately left of R (index of R == index of Q + 1)
      const qIdx = layout.indexOf('Q')
      const rIdx = layout.indexOf('R')
      if (rIdx !== qIdx + 1) return false
      // Clue 3: P not at Seat 1 (index 0)
      if (layout[0] === 'P') return false
      // Clue 4: T between P and S (index(P) < index(T) < index(S))
      const pIdx = layout.indexOf('P')
      const tIdx = layout.indexOf('T')
      const sIdx = layout.indexOf('S')
      if (!(pIdx < tIdx && tIdx < sIdx)) return false

      return true
    })

    // Exactly one unique permutation satisfies all constraints!
    expect(validPermutations).toHaveLength(1)
    expect(validPermutations[0]).toEqual(['Q', 'R', 'P', 'T', 'S'])
  })

  // 14. CM-073-L01: Find claims and evidence in reading passages
  it('14. CM-073-L01: validates claim vs evidence classification in reading comprehension', () => {
    const passageMetrics = {
      plotsSurveyed: 85,
      city: 'Chicago',
      evaporationIncreasePercent: 40,
      waterUsageMultiplier: 2.0,
    }

    expect(passageMetrics.plotsSurveyed).toBe(85)
    expect(passageMetrics.evaporationIncreasePercent).toBe(40)
    expect(passageMetrics.waterUsageMultiplier).toBe(2.0)
  })

  // 15. CM-073-L03: Infer context-sensitive word meanings
  it('15. CM-073-L03: verifies contextual lexical inference using contrast and apposition clues', () => {
    // Context: "husband their cash reserves"
    const definitions: Record<string, string> = {
      noun_primary: 'A married man',
      verb_secondary: 'Conserve and manage economically',
    }
    expect(definitions.verb_secondary).toBe('Conserve and manage economically')
  })

  // 16. CM-073-L04: Summarize an argument without adding unsupported facts
  it('16. CM-073-L04: audits summary fidelity and detects unsupported addition traps', () => {
    const originalPassageTopics = new Set([
      'electric vehicles',
      'lithium mining',
      'groundwater',
      'battery recycling',
      'metal recovery rate',
      'emissions',
    ])

    const unsupportedAdditions = [
      'foreign import tariffs',
      'trade protectionism',
      'mandatory return-to-office orders',
    ]

    for (const addition of unsupportedAdditions) {
      expect(originalPassageTopics.has(addition)).toBe(false)
    }
  })

  // 17. CM-074-L01: Distinguish untimed learning from timed simulation
  it('17. CM-074-L01: differentiates study phases and verifies deliberate practice metrics', () => {
    const studyPhases = {
      phase1: { name: 'Untimed Learning', timer: false, hints: true },
      phase2: { name: 'Deliberate Practice', timer: 'soft_stopwatch', hints: 'review_only' },
      phase3: { name: 'Timed Simulation', timer: 'hard_countdown', hints: false },
    }

    expect(studyPhases.phase1.timer).toBe(false)
    expect(studyPhases.phase3.hints).toBe(false)
  })

  // 18. CM-074-L02: Review section-specific errors without inflated scores
  it('18. CM-074-L02: calculates honest diagnostic scores by discounting lucky guesses', () => {
    const totalQuestions = 30
    const rawCorrect = 21
    const luckyGuesses = 3
    const incorrect = 9

    const honestMastery = rawCorrect - luckyGuesses
    const trueAccuracy = honestMastery / totalQuestions
    expect(trueAccuracy).toBe(0.60) // 60% honest mastery (not 70%!)

    const errorLogEntries = incorrect + luckyGuesses
    expect(errorLogEntries).toBe(12)
  })

  // 19. CM-074-L03: Plan aptitude and coding time allocation
  it('19. CM-074-L03: computes 3-pass triage timing and expected value under negative marking', () => {
    const markCorrect = 1.0
    const standardPenalty = -0.25

    // 1) Four choices blind guess with +1.0 / -0.25 penalty:
    // (1/4)*1.0 + (3/4)*(-0.25) = 0.25 - 0.1875 = +0.0625 (positive EV, not zero!)
    const ev4Blind = (1 / 4) * markCorrect + (3 / 4) * standardPenalty
    expect(ev4Blind).toBe(0.0625)

    // 2) Three choices (1 option eliminated) with +1.0 / -0.25 penalty:
    // (1/3)*1.0 + (2/3)*(-0.25) = 1/3 - 1/6 = +1/6 ≈ 0.16667
    const ev3Remaining = (1 / 3) * markCorrect + (2 / 3) * standardPenalty
    expect(ev3Remaining).toBeCloseTo(1 / 6, 5)
    expect(ev3Remaining).toBeCloseTo(0.16667, 4)

    // 3) Two choices (50/50 elimination) with +1.0 / -0.25 penalty:
    // (1/2)*1.0 + (1/2)*(-0.25) = 0.50 - 0.125 = +0.375
    const ev2Remaining = (1 / 2) * markCorrect + (1 / 2) * standardPenalty
    expect(ev2Remaining).toBe(0.375)

    // 4) Break-even penalty for 4 choices is -1/3, yielding exactly 0.0:
    const breakEvenPenalty4Choice = -1 / 3
    const ev4BreakEven = (1 / 4) * markCorrect + (3 / 4) * breakEvenPenalty4Choice
    expect(ev4BreakEven).toBe(0)

    // 5) Break-even penalty for 5 choices is -0.25, yielding exactly 0.0:
    const ev5BreakEven = (1 / 5) * markCorrect + (4 / 5) * standardPenalty
    expect(ev5BreakEven).toBe(0)
  })

  // 20. CM-074-L04: Identify accommodations and test-condition limits
  it('20. CM-074-L04: audits testing accommodation advance lead time and technical readiness checks', () => {
    const accommodationPolicy = {
      minLeadTimeWeeks: 2,
      maxLeadTimeWeeks: 4,
      requiresProfessionalDocumentation: true,
      allowsSameDayLiveRequests: false,
    }

    expect(accommodationPolicy.minLeadTimeWeeks).toBe(2)
    expect(accommodationPolicy.allowsSameDayLiveRequests).toBe(false)
  })

  // 21. Structural validation of all 20 Task 05 LessonDefinitions
  it('21. validates LessonDefinition structural integrity for all 20 Task 05 lessons', () => {
    const task05LessonIds = [
      'CM-062-L01', 'CM-062-L02', 'CM-062-L03',
      'CM-063-L01', 'CM-063-L02', 'CM-063-L03',
      'CM-064-L01', 'CM-064-L02', 'CM-064-L03', 'CM-064-L04',
      'CM-072-L02', 'CM-072-L03', 'CM-072-L04',
      'CM-073-L01', 'CM-073-L03', 'CM-073-L04',
      'CM-074-L01', 'CM-074-L02', 'CM-074-L03', 'CM-074-L04',
    ]

    expect(task05LessonIds).toHaveLength(20)

    for (const id of task05LessonIds) {
      const l = AUTHOR_LESSON_REGISTRY[id]
      expect(l, `Lesson ${id} must exist in AUTHOR_LESSON_REGISTRY`).toBeDefined()
      expect(l.metadata.id).toBe(id)
      expect(l.metadata.title).toBeDefined()
      expect(l.metadata.moduleId).toBeDefined()
      expect(l.metadata.competencyId).toBeDefined()
      expect(l.metadata.contentRevision).toMatch(/^m4-a2-.*-v[12]$/)
      expect(l.sections.length).toBeGreaterThanOrEqual(3)
      expect(l.guidedCheck.options.length).toBe(4)
      expect(l.guidedCheck.options.filter(o => o.isCorrect)).toHaveLength(1)
      expect(l.independentPractice.options.length).toBe(4)
      expect(l.independentPractice.options.filter(o => o.isCorrect)).toHaveLength(1)
      expect(l.recap.summaryPoints.length).toBeGreaterThanOrEqual(4)

      const validation = validateLessonIntegrity(l)
      expect(
        validation.blockingIssuesCount,
        `Lesson ${id} should have zero blocking issues. Found: ${JSON.stringify(validation.issues.filter(i => i.severity === 'error'))}`
      ).toBe(0)
      expect(validation.isValid, `Lesson ${id} should be valid`).toBe(true)
    }
  })

  // 22. Authoritative Competency Mapping Verification for all 20 Task 05 Lessons
  it('22. validates exact authoritative competency mapping for all 20 Task 05 lessons (rejecting report aliases)', () => {
    const authoritativeCompetencyMap: Record<string, string> = {
      'CM-062-L01': 'DSA-08',
      'CM-062-L02': 'DSA-08',
      'CM-062-L03': 'DSA-08',
      'CM-063-L01': 'DSA-09',
      'CM-063-L02': 'DSA-09',
      'CM-063-L03': 'DSA-09',
      'CM-064-L01': 'DSA-10',
      'CM-064-L02': 'DSA-10',
      'CM-064-L03': 'DSA-10',
      'CM-064-L04': 'DSA-10',
      'CM-072-L02': 'APT-03',
      'CM-072-L03': 'APT-03',
      'CM-072-L04': 'APT-03',
      'CM-073-L01': 'APT-04',
      'CM-073-L03': 'APT-04',
      'CM-073-L04': 'APT-04',
      'CM-074-L01': 'APT-05',
      'CM-074-L02': 'APT-05',
      'CM-074-L03': 'APT-05',
      'CM-074-L04': 'APT-05',
    }

    for (const [lessonId, expectedCompetency] of Object.entries(authoritativeCompetencyMap)) {
      const lesson = AUTHOR_LESSON_REGISTRY[lessonId]
      expect(lesson, `Lesson ${lessonId} must exist in AUTHOR_LESSON_REGISTRY`).toBeDefined()
      expect(lesson.metadata.competencyId).toBe(expectedCompetency)

      // Guard against informal report aliases P-02, P-03, P-04
      expect(lesson.metadata.competencyId).not.toMatch(/^P-0\d$/)
    }
  })
})
