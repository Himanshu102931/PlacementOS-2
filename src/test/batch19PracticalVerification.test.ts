/**
 * PlacementOS 2.0 - Batch 19 Practical Verification Test Suite (M4-A2 Task 04)
 *
 * Provides repeatable, automated verification receipts for practical, systems, and computational
 * examples taught across the third 20 canonical outcomes of Milestone M4-A2:
 * 1. CM-045-L01: Identify rows, columns, keys and table grain (CS-07, CS-Core)
 * 2. CM-045-L02: Explain NULL and referential integrity (CS-07, CS-Core)
 * 3. CM-045-L03: Find duplicate keys and inconsistent relationships (CS-07, CS-Core)
 * 4. CM-046-L02: Handle NULL, ordering and limiting results (CS-08, CS-Core)
 * 5. CM-046-L03: Predict SQL output for edge-case records (CS-08, CS-Core)
 * 6. CM-047-L01: Build joins and predict row multiplication (CS-09, CS-Core)
 * 7. CM-047-L02: Aggregate at the correct grain with GROUP BY (CS-09, CS-Core)
 * 8. CM-047-L03: Distinguish WHERE and HAVING in grouped queries (CS-09, CS-Core)
 * 9. CM-048-L01: Normalize a simple relational schema (CS-10, CS-Core)
 * 10. CM-048-L02: Explain index trade-offs with a query example (CS-10, CS-Core)
 * 11. CM-048-L03: Trace ACID properties and transaction anomalies (CS-10, CS-Core)
 * 12. CM-049-L01: Explain abstraction and encapsulation with code (CS-11, CS-Core)
 * 13. CM-049-L02: Compare composition and inheritance (CS-11, CS-Core)
 * 14. CM-049-L03: Reason about polymorphism and interface contracts (CS-11, CS-Core)
 * 15. CM-050-L01: Elicit requirements and identify acceptance criteria (CS-12, CS-Core)
 * 16. CM-060-L03: Convert a simple recursion to iteration (DSA-06, DSA)
 * 17. CM-061-L01: Implement stack and queue operations (DSA-07, DSA)
 * 18. CM-061-L02: Use linked structures and explain pointer updates (DSA-07, DSA)
 * 19. CM-061-L03: Solve a task using FIFO or LIFO behavior (DSA-07, DSA)
 * 20. CM-065-L01: Choose a plausible greedy ordering (DSA-11, DSA)
 * 21. Lesson Integrity Gate: Zero blocking issues across all 20 authored manuscripts
 */

import { describe, expect, it } from 'vitest'
import { DatabaseSync } from 'node:sqlite'
import { AUTHOR_LESSON_REGISTRY } from '../data/lessons/authorRegistry'
import { validateLessonIntegrity } from '../services/curriculum/lessonValidator'

describe('Batch 19 Practical, Systems, and Computational Verification (Author-Side QA)', () => {

  // 1. CM-045-L01: Identify rows, columns, keys and table grain
  it('1. CM-045-L01: verifies table grain, primary key uniqueness and composite keys in relational tables', () => {
    const db = new DatabaseSync(':memory:')
    // Orders table: grain is one row per customer order
    db.exec(`
      CREATE TABLE orders (
        order_id INTEGER PRIMARY KEY,
        customer_id INTEGER NOT NULL,
        order_date TEXT NOT NULL
      );
      CREATE TABLE order_items (
        order_id INTEGER NOT NULL,
        item_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        unit_price REAL NOT NULL,
        PRIMARY KEY (order_id, item_id)
      );
    `)

    db.exec(`INSERT INTO orders (order_id, customer_id, order_date) VALUES (101, 1, '2026-11-10');`)
    db.exec(`INSERT INTO order_items (order_id, item_id, quantity, unit_price) VALUES (101, 1, 2, 19.99);`)

    // Attempting duplicate primary key must fail
    expect(() => {
      db.exec(`INSERT INTO orders (order_id, customer_id, order_date) VALUES (101, 2, '2026-11-10');`)
    }).toThrow(/UNIQUE constraint failed/)

    // Attempting duplicate composite key on order_items must fail
    expect(() => {
      db.exec(`INSERT INTO order_items (order_id, item_id, quantity, unit_price) VALUES (101, 1, 5, 29.99);`)
    }).toThrow(/UNIQUE constraint failed/)

    db.close()
  })

  // 2. CM-045-L02: Explain NULL and referential integrity
  it('2. CM-045-L02: enforces Three-Valued Logic (3VL) NULL semantics and foreign key referential integrity', () => {
    const db = new DatabaseSync(':memory:')
    db.exec('PRAGMA foreign_keys = ON;')
    db.exec(`
      CREATE TABLE departments (
        dept_id INTEGER PRIMARY KEY,
        dept_name TEXT NOT NULL
      );
      CREATE TABLE employees (
        emp_id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        manager_id INTEGER,
        dept_id INTEGER NOT NULL,
        FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
      );
    `)

    db.exec(`INSERT INTO departments (dept_id, dept_name) VALUES (10, 'Engineering');`)
    db.exec(`INSERT INTO employees (emp_id, name, manager_id, dept_id) VALUES (1, 'Alice', NULL, 10);`)

    // 3VL: WHERE manager_id = NULL matches 0 rows because NULL = NULL evaluates to UNKNOWN (falsy in WHERE)
    const equalsNullRows = db.prepare('SELECT * FROM employees WHERE manager_id = NULL;').all()
    expect(equalsNullRows.length).toBe(0)

    // IS NULL correctly returns the row
    const isNullRows = db.prepare('SELECT * FROM employees WHERE manager_id IS NULL;').all()
    expect(isNullRows.length).toBe(1)

    // Foreign key violation when referencing non-existent department
    expect(() => {
      db.exec(`INSERT INTO employees (emp_id, name, manager_id, dept_id) VALUES (2, 'Bob', 1, 999);`)
    }).toThrow(/FOREIGN KEY constraint failed/)

    db.close()
  })

  // 3. CM-045-L03: Find duplicate keys and inconsistent relationships
  it('3. CM-045-L03: detects duplicate candidate keys and identifies orphaned foreign key references', () => {
    const db = new DatabaseSync(':memory:')
    // Without FK enforcement to simulate legacy imported dirty data
    db.exec(`
      CREATE TABLE staging_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL,
        account_status TEXT NOT NULL
      );
      CREATE TABLE profiles (
        profile_id INTEGER PRIMARY KEY,
        user_id INTEGER NOT NULL,
        bio TEXT
      );
    `)

    db.exec(`
      INSERT INTO staging_users (email, account_status) VALUES
        ('alice@example.com', 'active'),
        ('bob@example.com', 'active'),
        ('alice@example.com', 'pending');
      INSERT INTO profiles (profile_id, user_id, bio) VALUES
        (1, 1, 'Engineer'),
        (2, 99, 'Orphan profile');
    `)

    // Finding duplicate emails
    const duplicates = db.prepare(`
      SELECT email, COUNT(*) as count
      FROM staging_users
      GROUP BY email
      HAVING COUNT(*) > 1;
    `).all() as Array<{ email: string; count: number }>

    expect(duplicates).toHaveLength(1)
    expect(duplicates[0].email).toBe('alice@example.com')
    expect(duplicates[0].count).toBe(2)

    // Anti-join to identify orphaned records
    const orphans = db.prepare(`
      SELECT p.profile_id, p.user_id
      FROM profiles p
      LEFT JOIN staging_users u ON p.user_id = u.id
      WHERE u.id IS NULL;
    `).all() as Array<{ profile_id: number; user_id: number }>

    expect(orphans).toHaveLength(1)
    expect(orphans[0].profile_id).toBe(2)
    expect(orphans[0].user_id).toBe(99)

    db.close()
  })

  // 4. CM-046-L02: Handle NULL, ordering and limiting results
  it('4. CM-046-L02: verifies deterministic ordering, NULL handling, and pagination bounds', () => {
    const db = new DatabaseSync(':memory:')
    db.exec(`
      CREATE TABLE scores (
        id INTEGER PRIMARY KEY,
        player TEXT NOT NULL,
        points INTEGER
      );
      INSERT INTO scores (id, player, points) VALUES
        (1, 'Carol', 85),
        (2, 'Bob', NULL),
        (3, 'Alice', 95),
        (4, 'Dave', 70);
    `)

    // Deterministic pagination with NULLS LAST
    const page1 = db.prepare(`
      SELECT player, points
      FROM scores
      ORDER BY points DESC NULLS LAST, id ASC
      LIMIT 2 OFFSET 0;
    `).all() as Array<{ player: string; points: number | null }>

    expect(page1).toEqual([
      { player: 'Alice', points: 95 },
      { player: 'Carol', points: 85 }
    ])

    const page2 = db.prepare(`
      SELECT player, points
      FROM scores
      ORDER BY points DESC NULLS LAST, id ASC
      LIMIT 2 OFFSET 2;
    `).all() as Array<{ player: string; points: number | null }>

    expect(page2).toEqual([
      { player: 'Dave', points: 70 },
      { player: 'Bob', points: null }
    ])

    // NOT IN with NULL: 3VL prevents predicate from ever evaluating to TRUE
    db.exec(`CREATE TABLE exclusions (val INTEGER); INSERT INTO exclusions VALUES (70), (NULL);`)
    const notInNull = db.prepare(`SELECT * FROM scores WHERE points NOT IN (SELECT val FROM exclusions);`).all()
    expect(notInNull.length).toBe(0)

    db.close()
  })

  // 5. CM-046-L03: Predict SQL output for edge-case records
  it('5. CM-046-L03: predicts SQL behavior on edge cases including 3VL NOT IN, empty strings, and inclusive ranges', () => {
    const db = new DatabaseSync(':memory:')

    // 1. Precise 3VL evaluation of NOT IN with NULL
    // Case 1: 1 NOT IN (1, NULL) -> (1 != 1) AND (1 != NULL) -> FALSE AND UNKNOWN = FALSE (0)
    const falseCase = db.prepare('SELECT (1 NOT IN (1, NULL)) as res;').get() as { res: number | null }
    expect(falseCase.res).toBe(0)

    // Case 2: 2 NOT IN (1, NULL) -> (2 != 1) AND (2 != NULL) -> TRUE AND UNKNOWN = UNKNOWN (null)
    const unknownCase = db.prepare('SELECT (2 NOT IN (1, NULL)) as res;').get() as { res: number | null }
    expect(unknownCase.res).toBeNull()

    // Case 3: 1 NOT IN (2, 3) -> (1 != 2) AND (1 != 3) -> TRUE AND TRUE = TRUE (1)
    const trueCase = db.prepare('SELECT (1 NOT IN (2, 3)) as res;').get() as { res: number | null }
    expect(trueCase.res).toBe(1)

    // 2. Table test: WHERE requires TRUE, so both FALSE and UNKNOWN are discarded (0 rows)
    db.exec(`
      CREATE TABLE candidates (id INTEGER PRIMARY KEY, val INTEGER);
      CREATE TABLE blocked (val INTEGER);
      INSERT INTO candidates VALUES (1, 10), (2, 20), (3, 30);
      INSERT INTO blocked VALUES (10), (NULL);
    `)

    // id 1: 10 NOT IN (10, NULL) -> FALSE (discarded)
    // id 2: 20 NOT IN (10, NULL) -> UNKNOWN (discarded)
    // id 3: 30 NOT IN (10, NULL) -> UNKNOWN (discarded)
    const notInResult = db.prepare('SELECT * FROM candidates WHERE val NOT IN (SELECT val FROM blocked);').all()
    expect(notInResult).toHaveLength(0)

    // Robust alternative: NOT EXISTS is immune to NULLs in blocked set
    const notExistsResult = db.prepare(`
      SELECT * FROM candidates c
      WHERE NOT EXISTS (SELECT 1 FROM blocked b WHERE b.val = c.val);
    `).all() as Array<{ id: number; val: number }>
    expect(notExistsResult.map(r => r.val)).toEqual([20, 30])

    // 3. String edge cases and BETWEEN ranges
    db.exec(`
      CREATE TABLE inventory (
        id INTEGER PRIMARY KEY,
        sku TEXT NOT NULL,
        description TEXT,
        qty INTEGER NOT NULL
      );
      INSERT INTO inventory (id, sku, description, qty) VALUES
        (1, 'A-01', '', 0),
        (2, 'A-02', NULL, 15),
        (3, 'A-03', 'In Stock', 5);
    `)

    // In standard SQL, empty string is NOT null
    const emptyDesc = db.prepare(`SELECT id FROM inventory WHERE description = '';`).all()
    expect(emptyDesc).toHaveLength(1)
    expect((emptyDesc[0] as { id: number }).id).toBe(1)

    // NULL LIKE '%' evaluates to UNKNOWN (not matched); '' LIKE '%' evaluates to TRUE (matched)
    const likeWildcard = db.prepare(`SELECT id FROM inventory WHERE description LIKE '%';`).all() as Array<{ id: number }>
    expect(likeWildcard.map(r => r.id)).toEqual([1, 3])

    // BETWEEN is inclusive of both lower and upper endpoints
    const betweenQty = db.prepare(`SELECT id FROM inventory WHERE qty BETWEEN 5 AND 15 ORDER BY id ASC;`).all() as Array<{ id: number }>
    expect(betweenQty.map(r => r.id)).toEqual([2, 3])

    db.close()
  })

  // 6. CM-047-L01: Build joins and predict row multiplication
  it('6. CM-047-L01: predicts INNER and LEFT JOIN row multiplication and preserves unmatched parents', () => {
    const db = new DatabaseSync(':memory:')
    db.exec(`
      CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
      CREATE TABLE orders (order_id INTEGER PRIMARY KEY, customer_id INTEGER, amount REAL);

      INSERT INTO customers VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');
      -- Alice has 2 orders, Bob has 0, Charlie has 1
      INSERT INTO orders VALUES (101, 1, 50.0), (102, 1, 75.0), (103, 3, 20.0);
    `)

    // INNER JOIN produces row multiplication for Alice (2 rows), Charlie (1 row), drops Bob (0 rows)
    const innerRows = db.prepare(`
      SELECT c.name, o.order_id
      FROM customers c
      INNER JOIN orders o ON c.id = o.customer_id
      ORDER BY c.name, o.order_id;
    `).all() as Array<{ name: string; order_id: number }>

    expect(innerRows).toHaveLength(3)
    expect(innerRows).toEqual([
      { name: 'Alice', order_id: 101 },
      { name: 'Alice', order_id: 102 },
      { name: 'Charlie', order_id: 103 }
    ])

    // LEFT JOIN preserves Bob with NULL order_id
    const leftRows = db.prepare(`
      SELECT c.name, o.order_id
      FROM customers c
      LEFT JOIN orders o ON c.id = o.customer_id
      WHERE o.order_id IS NULL;
    `).all() as Array<{ name: string; order_id: number | null }>

    expect(leftRows).toHaveLength(1)
    expect(leftRows[0].name).toBe('Bob')

    db.close()
  })

  // 7. CM-047-L02: Aggregate at the correct grain with GROUP BY
  it('7. CM-047-L02: aggregates data at the specified group grain adhering to the Single-Value Rule', () => {
    const db = new DatabaseSync(':memory:')
    db.exec(`
      CREATE TABLE sales (
        region TEXT NOT NULL,
        rep TEXT NOT NULL,
        amount REAL NOT NULL
      );
      INSERT INTO sales VALUES
        ('East', 'Alice', 100),
        ('East', 'Alice', 150),
        ('East', 'Bob', 200),
        ('West', 'Carol', 300);
    `)

    // Grain: Region-level summary
    const regional = db.prepare(`
      SELECT region, COUNT(*) as count, SUM(amount) as total
      FROM sales
      GROUP BY region
      ORDER BY region ASC;
    `).all() as Array<{ region: string; count: number; total: number }>

    expect(regional).toEqual([
      { region: 'East', count: 3, total: 450 },
      { region: 'West', count: 1, total: 300 }
    ])

    db.close()
  })

  // 8. CM-047-L03: Distinguish WHERE and HAVING in grouped queries
  it('8. CM-047-L03: isolates row pre-filtering in WHERE from group post-filtering in HAVING', () => {
    const db = new DatabaseSync(':memory:')
    db.exec(`
      CREATE TABLE transactions (
        account_id INTEGER NOT NULL,
        type TEXT NOT NULL,
        amount REAL NOT NULL
      );
      INSERT INTO transactions VALUES
        (1, 'credit', 200),
        (1, 'fee', 10),
        (1, 'credit', 300),
        (2, 'credit', 50),
        (2, 'fee', 5),
        (3, 'credit', 1000);
    `)

    // WHERE excludes fees before aggregation; HAVING filters groups with total credit >= 400
    const results = db.prepare(`
      SELECT account_id, SUM(amount) as total_credit
      FROM transactions
      WHERE type = 'credit'
      GROUP BY account_id
      HAVING SUM(amount) >= 400
      ORDER BY account_id ASC;
    `).all() as Array<{ account_id: number; total_credit: number }>

    expect(results).toEqual([
      { account_id: 1, total_credit: 500 },
      { account_id: 3, total_credit: 1000 }
    ])

    db.close()
  })

  // 9. CM-048-L01: Normalize a simple relational schema
  it('9. CM-048-L01: separates repeating groups and transitive dependencies across normal forms (1NF, 2NF, 3NF)', () => {
    // 1NF: Atomic values (no multivalue string splitting inside a row)
    interface UnnormalizedRow { order_id: number; items: string }
    const unnormalized: UnnormalizedRow = { order_id: 1, items: 'Pen, Notebook, Eraser' }

    function to1NF(row: UnnormalizedRow): Array<{ order_id: number; item: string }> {
      return row.items.split(',').map(s => ({ order_id: row.order_id, item: s.trim() }))
    }

    const firstNF = to1NF(unnormalized)
    expect(firstNF).toHaveLength(3)
    expect(firstNF[0]).toEqual({ order_id: 1, item: 'Pen' })

    // 3NF: Transitive dependency removal (Employee -> DeptId -> DeptName)
    // In 3NF, DeptName is stored in Departments table, not repeatedly in Employees table
    interface DeptRecord { dept_id: number; dept_name: string }
    interface EmpRecord { emp_id: number; dept_id: number }

    const deptMap = new Map<number, DeptRecord>([[10, { dept_id: 10, dept_name: 'Engineering' }]])
    const emp: EmpRecord = { emp_id: 101, dept_id: 10 }

    expect(deptMap.get(emp.dept_id)?.dept_name).toBe('Engineering')
  })

  // 10. CM-048-L02: Explain index trade-offs with a query example
  it('10. CM-048-L02: demonstrates composite B-Tree index leftmost prefix optimization and write trade-offs', () => {
    const db = new DatabaseSync(':memory:')
    db.exec(`
      CREATE TABLE documents (
        doc_id INTEGER PRIMARY KEY,
        tenant_id INTEGER NOT NULL,
        status TEXT NOT NULL,
        title TEXT NOT NULL
      );
      CREATE INDEX idx_tenant_status ON documents(tenant_id, status);
    `)

    // Query Plan with tenant_id prefix uses index
    const planPrefixed = db.prepare(`
      EXPLAIN QUERY PLAN
      SELECT * FROM documents WHERE tenant_id = 42 AND status = 'published';
    `).all() as Array<{ detail: string }>

    const planPrefixedStr = JSON.stringify(planPrefixed)
    expect(planPrefixedStr).toContain('idx_tenant_status')

    // Query Plan filtering on status alone cannot use the composite index leading column
    const planSuffixOnly = db.prepare(`
      EXPLAIN QUERY PLAN
      SELECT * FROM documents WHERE status = 'published';
    `).all() as Array<{ detail: string }>

    const planSuffixStr = JSON.stringify(planSuffixOnly)
    expect(planSuffixStr).toContain('SCAN documents')

    db.close()
  })

  // 11. CM-048-L03: Trace ACID properties and transaction anomalies
  it('11. CM-048-L03: proves transaction atomicity and rollback safety during execution errors', () => {
    const db = new DatabaseSync(':memory:')
    db.exec(`
      CREATE TABLE accounts (
        id INTEGER PRIMARY KEY,
        balance REAL NOT NULL CHECK(balance >= 0)
      );
      INSERT INTO accounts VALUES (1, 100.0), (2, 50.0);
    `)

    function transfer(fromId: number, toId: number, amount: number) {
      db.exec('BEGIN TRANSACTION;')
      try {
        db.prepare('UPDATE accounts SET balance = balance - ? WHERE id = ?;').run(amount, fromId)
        db.prepare('UPDATE accounts SET balance = balance + ? WHERE id = ?;').run(amount, toId)
        db.exec('COMMIT;')
      } catch (err) {
        db.exec('ROLLBACK;')
        throw err
      }
    }

    // Attempt transfer that violates CHECK(balance >= 0) on account 1
    expect(() => transfer(1, 2, 200.0)).toThrow(/CHECK constraint failed/)

    // Balances must remain completely untouched (Atomic Rollback)
    const acc1 = db.prepare('SELECT balance FROM accounts WHERE id = 1;').get() as { balance: number }
    const acc2 = db.prepare('SELECT balance FROM accounts WHERE id = 2;').get() as { balance: number }
    expect(acc1.balance).toBe(100.0)
    expect(acc2.balance).toBe(50.0)

    db.close()
  })

  // 12. CM-049-L01: Explain abstraction and encapsulation with code
  it('12. CM-049-L01: enforces encapsulation invariants and protects internal object state', () => {
    class BankAccount {
      #balance: number

      constructor(initialBalance: number) {
        if (initialBalance < 0) throw new Error('Initial balance cannot be negative')
        this.#balance = initialBalance
      }

      get balance(): number {
        return this.#balance
      }

      deposit(amount: number): void {
        if (amount <= 0) throw new Error('Deposit amount must be strictly positive')
        this.#balance += amount
      }

      withdraw(amount: number): void {
        if (amount <= 0) throw new Error('Withdrawal amount must be strictly positive')
        if (amount > this.#balance) throw new Error('Insufficient funds')
        this.#balance -= amount
      }
    }

    const account = new BankAccount(50)
    account.deposit(25)
    expect(account.balance).toBe(75)

    expect(() => account.deposit(-10)).toThrow('Deposit amount must be strictly positive')
    expect(() => account.withdraw(100)).toThrow('Insufficient funds')
    expect(account.balance).toBe(75)
  })

  // 13. CM-049-L02: Compare composition and inheritance
  it('13. CM-049-L02: demonstrates composition over inheritance for flexible behavioral injection', () => {
    interface Logger {
      log(msg: string): void
    }

    class TestLogger implements Logger {
      public messages: string[] = []
      log(msg: string): void {
        this.messages.push(msg)
      }
    }

    class OrderService {
      readonly #logger: Logger

      constructor(logger: Logger) {
        this.#logger = logger
      }

      placeOrder(orderId: number): void {
        this.#logger.log(`Order ${orderId} placed`)
      }
    }

    const testLogger = new TestLogger()
    const service = new OrderService(testLogger)
    service.placeOrder(42)

    expect(testLogger.messages).toEqual(['Order 42 placed'])
  })

  // 14. CM-049-L03: Reason about polymorphism and interface contracts
  it('14. CM-049-L03: validates polymorphic dispatch adhering to Liskov Substitution Principle', () => {
    interface PaymentGateway {
      charge(amountCents: number): { success: boolean; transactionId: string }
    }

    class CardGateway implements PaymentGateway {
      charge(amountCents: number) {
        return { success: true, transactionId: `card_${amountCents}` }
      }
    }

    class WalletGateway implements PaymentGateway {
      charge(amountCents: number) {
        return { success: true, transactionId: `wallet_${amountCents}` }
      }
    }

    function checkout(gateway: PaymentGateway, cents: number): string {
      const res = gateway.charge(cents)
      if (!res.success) throw new Error('Payment failed')
      return res.transactionId
    }

    expect(checkout(new CardGateway(), 500)).toBe('card_500')
    expect(checkout(new WalletGateway(), 500)).toBe('wallet_500')
  })

  // 15. CM-050-L01: Elicit requirements and identify acceptance criteria
  it('15. CM-050-L01: evaluates Given-When-Then acceptance criteria against edge cases and boundaries', () => {
    interface Learner {
      completedModules: number
      isActive: boolean
    }

    function calculateScholarshipDiscount(learner: Learner, promoCode: string): { discountPercent: number; reason: string } {
      if (!learner.isActive) {
        return { discountPercent: 0, reason: 'Inactive account' }
      }
      if (promoCode === 'SCHOLAR25' && learner.completedModules >= 5) {
        return { discountPercent: 25, reason: 'Qualified high-effort learner' }
      }
      return { discountPercent: 0, reason: 'Criteria not met' }
    }

    // Scenario 1: Given active learner with 6 modules, When applying SCHOLAR25, Then 25% discount
    expect(calculateScholarshipDiscount({ completedModules: 6, isActive: true }, 'SCHOLAR25')).toEqual({
      discountPercent: 25,
      reason: 'Qualified high-effort learner'
    })

    // Scenario 2: Given active learner with 4 modules, When applying SCHOLAR25, Then reject
    expect(calculateScholarshipDiscount({ completedModules: 4, isActive: true }, 'SCHOLAR25')).toEqual({
      discountPercent: 0,
      reason: 'Criteria not met'
    })

    // Scenario 3: Given inactive learner with 10 modules, When applying SCHOLAR25, Then reject
    expect(calculateScholarshipDiscount({ completedModules: 10, isActive: false }, 'SCHOLAR25')).toEqual({
      discountPercent: 0,
      reason: 'Inactive account'
    })
  })

  // 16. CM-060-L03: Convert a simple recursion to iteration
  it('16. CM-060-L03: converts recursive algorithms to iteration, contrasting O(1) tail accumulators with O(depth) explicit heap stacks', () => {
    // A. Tail recursion -> O(1) auxiliary space loop accumulator
    function recursiveFactorial(n: number): number {
      if (n <= 1) return 1
      return n * recursiveFactorial(n - 1)
    }

    // Iterative factorial: scalar variable 'result' updated in-place -> strictly O(1) auxiliary space
    function iterativeFactorial(n: number): number {
      let result = 1
      for (let i = 2; i <= n; i++) {
        result *= i
      }
      return result
    }

    for (let i = 0; i <= 10; i++) {
      expect(iterativeFactorial(i)).toBe(recursiveFactorial(i))
    }

    // B. General non-tail recursion -> explicit heap stack with O(depth) auxiliary space
    // Notice: Auxiliary space excludes the input tree structure and the output result array!
    interface TreeNode {
      val: number
      left?: TreeNode
      right?: TreeNode
    }

    // Construct a binary tree with known height 5 (31 nodes complete tree)
    function buildBalancedTree(depth: number, nextVal = { current: 1 }): TreeNode | undefined {
      if (depth === 0) return undefined
      const node: TreeNode = { val: nextVal.current++ }
      node.left = buildBalancedTree(depth - 1, nextVal)
      node.right = buildBalancedTree(depth - 1, nextVal)
      return node
    }

    const treeDepth = 5
    const root = buildBalancedTree(treeDepth)!

    // Recursive in-order traversal: call stack consumes O(treeDepth) call frames
    function recursiveInOrder(node: TreeNode | undefined, out: number[] = []): number[] {
      if (!node) return out
      recursiveInOrder(node.left, out)
      out.push(node.val)
      recursiveInOrder(node.right, out)
      return out
    }

    // Iterative traversal using an explicit heap stack:
    // Avoids OS call-stack overflow, but auxiliary space is O(treeDepth), NOT O(1)!
    function iterativeInOrderWithStackDepth(treeRoot: TreeNode): { values: number[]; peakStackDepth: number } {
      const values: number[] = []
      const stack: TreeNode[] = []
      let peakStackDepth = 0
      let current: TreeNode | undefined = treeRoot

      while (current || stack.length > 0) {
        while (current) {
          stack.push(current)
          if (stack.length > peakStackDepth) {
            peakStackDepth = stack.length
          }
          current = current.left
        }
        current = stack.pop()!
        values.push(current.val)
        current = current.right
      }

      return { values, peakStackDepth }
    }

    const recursiveResult = recursiveInOrder(root)
    const { values: iterativeResult, peakStackDepth } = iterativeInOrderWithStackDepth(root)

    // Functional equivalence
    expect(iterativeResult).toEqual(recursiveResult)

    // Auxiliary space verification:
    // Peak stack depth equals tree depth (5), proving auxiliary space is O(height), NOT O(1).
    expect(peakStackDepth).toBe(treeDepth)
    expect(peakStackDepth).toBeGreaterThan(1)
  })

  // 17. CM-061-L01: Implement stack and queue operations
  it('17. CM-061-L01: implements Stack (LIFO) and efficient Queue (FIFO) operations', () => {
    class SimpleStack<T> {
      private items: T[] = []
      push(item: T): void { this.items.push(item) }
      pop(): T | undefined { return this.items.pop() }
      peek(): T | undefined { return this.items[this.items.length - 1] }
      get size(): number { return this.items.length }
    }

    const stack = new SimpleStack<number>()
    stack.push(10)
    stack.push(20)
    expect(stack.peek()).toBe(20)
    expect(stack.pop()).toBe(20)
    expect(stack.pop()).toBe(10)
    expect(stack.pop()).toBeUndefined()

    // Circular/Head-pointer queue avoiding O(n) array shift
    class EfficientQueue<T> {
      private items: T[] = []
      private head = 0
      enqueue(item: T): void { this.items.push(item) }
      dequeue(): T | undefined {
        if (this.head >= this.items.length) return undefined
        const item = this.items[this.head]
        this.head++
        return item
      }
      get size(): number { return this.items.length - this.head }
    }

    const queue = new EfficientQueue<string>()
    queue.enqueue('first')
    queue.enqueue('second')
    expect(queue.dequeue()).toBe('first')
    expect(queue.dequeue()).toBe('second')
    expect(queue.dequeue()).toBeUndefined()
  })

  // 18. CM-061-L02: Use linked structures and explain pointer updates
  it('18. CM-061-L02: updates linked node references in-place without auxiliary list allocation', () => {
    interface ListNode<T> {
      val: T
      next: ListNode<T> | null
    }

    function reverseList<T>(head: ListNode<T> | null): ListNode<T> | null {
      let prev: ListNode<T> | null = null
      let curr = head
      while (curr !== null) {
        const nextTemp = curr.next
        curr.next = prev
        prev = curr
        curr = nextTemp
      }
      return prev
    }

    // Construct 1 -> 2 -> 3
    const n3: ListNode<number> = { val: 3, next: null }
    const n2: ListNode<number> = { val: 2, next: n3 }
    const n1: ListNode<number> = { val: 1, next: n2 }

    const reversed = reverseList(n1)
    expect(reversed?.val).toBe(3)
    expect(reversed?.next?.val).toBe(2)
    expect(reversed?.next?.next?.val).toBe(1)
    expect(reversed?.next?.next?.next).toBeNull()
  })

  // 19. CM-061-L03: Solve a task using FIFO or LIFO behavior
  it('19. CM-061-L03: validates balanced nested delimiters using LIFO stack behavior', () => {
    function isBalanced(s: string): boolean {
      const stack: string[] = []
      const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' }

      for (const char of s) {
        if (char === '(' || char === '{' || char === '[') {
          stack.push(char)
        } else if (char === ')' || char === '}' || char === ']') {
          if (stack.length === 0 || stack.pop() !== pairs[char]) {
            return false
          }
        }
      }
      return stack.length === 0
    }

    expect(isBalanced('({[]})')).toBe(true)
    expect(isBalanced('()[]{}')).toBe(true)
    expect(isBalanced('([)]')).toBe(false)
    expect(isBalanced('(')).toBe(false)
    expect(isBalanced(']')).toBe(false)
  })

  // 20. CM-065-L01: Choose a plausible greedy ordering
  it('20. CM-065-L01: proves Earliest Finish Time (EFT) optimality in interval scheduling over counterexamples', () => {
    interface Interval {
      id: string
      start: number
      end: number
    }

    // Earliest Finish Time (EFT) optimal greedy algorithm
    function scheduleIntervalsEFT(intervals: Interval[]): Interval[] {
      const sorted = [...intervals].sort((a, b) => a.end - b.end)
      const selected: Interval[] = []
      let lastEnd = -Infinity

      for (const interval of sorted) {
        if (interval.start >= lastEnd) {
          selected.push(interval)
          lastEnd = interval.end
        }
      }
      return selected
    }

    // Counterexample showing Shortest Duration or Earliest Start fails:
    // Intervals: A [0, 10], B [1, 2], C [3, 4]
    // Earliest Start chooses A [0, 10] -> only 1 interval scheduled.
    // Optimal (EFT) chooses B [1, 2] and C [3, 4] -> 2 intervals scheduled.
    const intervals: Interval[] = [
      { id: 'A', start: 0, end: 10 },
      { id: 'B', start: 1, end: 2 },
      { id: 'C', start: 3, end: 4 }
    ]

    const result = scheduleIntervalsEFT(intervals)
    expect(result.map(i => i.id)).toEqual(['B', 'C'])
    expect(result.length).toBe(2)
  })

  // 21. Lesson Integrity Gate: Zero blocking issues across all 20 authored manuscripts
  it('21. Lesson Integrity Gate: verifies all 20 Task 04 manuscripts pass authoring integrity validation', () => {
    const task04LessonIds = [
      'CM-045-L01', 'CM-045-L02', 'CM-045-L03',
      'CM-046-L02', 'CM-046-L03',
      'CM-047-L01', 'CM-047-L02', 'CM-047-L03',
      'CM-048-L01', 'CM-048-L02', 'CM-048-L03',
      'CM-049-L01', 'CM-049-L02', 'CM-049-L03',
      'CM-050-L01',
      'CM-060-L03',
      'CM-061-L01', 'CM-061-L02', 'CM-061-L03',
      'CM-065-L01'
    ]

    expect(task04LessonIds).toHaveLength(20)

    for (const id of task04LessonIds) {
      const lesson = AUTHOR_LESSON_REGISTRY[id]
      expect(lesson, `Lesson ${id} must exist in AUTHOR_LESSON_REGISTRY`).toBeDefined()

      const validation = validateLessonIntegrity(lesson)
      expect(
        validation.blockingIssuesCount,
        `Lesson ${id} should have zero blocking issues. Found: ${JSON.stringify(validation.issues.filter(i => i.severity === 'error'))}`
      ).toBe(0)
      expect(validation.isValid, `Lesson ${id} should be valid`).toBe(true)
    }
  })
})
