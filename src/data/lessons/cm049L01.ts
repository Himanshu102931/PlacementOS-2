import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM049_L01: LessonDefinition = {
  metadata: {
    id: 'CM-049-L01',
    moduleId: 'CM-049',
    moduleTitle: 'OOP principles',
    competencyId: 'CS-11',
    competencyTitle: 'Explain abstraction and encapsulation with code',
    title: 'Object-Oriented Programming: Abstraction and Encapsulation in Practice',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-020-L01',
        title: 'Function Signatures and Pure Functions',
        status: 'satisfied',
        detail: 'Functions, parameters, and variable scope.',
      },
      {
        id: 'CM-024-L01',
        title: 'Choosing Appropriate Data Structures: Lists, Tuples, Sets, and Dictionaries',
        status: 'satisfied',
        detail: 'State representations in memory.',
      },
    ],
    learningObjectives: [
      'Define abstraction as hiding internal implementation complexity behind a clean, intuitive public interface.',
      'Define encapsulation as bundling state and the methods that operate on that state, while restricting direct external access.',
      'Implement private/protected state in code (using Python conventions `_var` and TypeScript/JS `#field` or `private`).',
      'Explain how encapsulation protects class invariants and prevents corrupt internal states.',
      'Distinguish genuine encapsulation from trivial getter/setter boilerplate that merely leaks private fields.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm049l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-049-L01',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-10',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Gamma, Helm, Johnson, Vlissides (GoF). Design Patterns: Elements of Reusable Object-Oriented Software',
        url: 'https://www.pearson.com/en-us/subject-catalog/p/design-patterns-elements-of-reusable-object-oriented-software/P200000009404',
        note: 'Classic reference establishing object-oriented principles, interface contracts, and encapsulation.',
      },
      {
        title: 'Martin, Robert C. Clean Code: A Handbook of Agile Software Craftsmanship (Chapter 6: Objects and Data Structures)',
        url: 'https://www.pearson.com/en-us/subject-catalog/p/clean-code-a-handbook-of-agile-software-craftsmanship/P200000009139',
        note: 'Definitive guide on distinguishing genuine abstraction from procedural data structures with getters and setters.',
      },
    ],
  },

  epigraph: {
    quote: 'Abstraction is the elimination of the irrelevant and the amplification of the essential.',
    citation: 'Robert C. Martin (Uncle Bob)',
  },

  why: {
    context:
      'As programs grow from simple 50-line scripts to complex 50,000-line systems, managing complexity becomes the central challenge of software engineering. Object-Oriented Programming (OOP) provides two foundational pillars—abstraction and encapsulation—to organize code into modular, maintainable components.',
    importance:
      'Without encapsulation, any part of a codebase can directly manipulate and corrupt another part\'s internal variables (e.g. setting an account balance to a negative number or corrupting a list length). Encapsulation creates clear boundaries that keep systems reliable.',
    successCriteria: [
      'Articulate the distinct difference between abstraction ("what it does") and encapsulation ("how it protects internal state").',
      'Write a class that maintains strict internal invariants through controlled public methods.',
      'Explain why public fields without validation represent an architectural risk.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic programming in Python or JavaScript: variables, functions, and dictionaries/objects.',
    ],
    reassurance:
      'We do not write complex inheritance hierarchies here. We focus on writing clean, self-contained objects that protect their own data.',
  },

  sections: [
    {
      id: 'sec-abstraction-concept',
      title: '1. Abstraction: Amplifying the Essential, Hiding the Complex',
      lead: 'Abstraction provides a simple conceptual model for using a component without knowing its internal plumbing.',
      paragraphs: [
        'Think of driving a car. You press the accelerator pedal to speed up, and the brake pedal to slow down. You do not need to understand fuel injection timing, hydraulic pressure ratios, or piston combustion cycles to drive.',
        'The pedals and steering wheel form an **abstraction**. They present a clean, high-level interface ("speed up", "stop", "turn") while hiding mechanical complexity.',
        'In software, **abstraction** means exposing clean public methods that express business intent (e.g. `bank_account.deposit(50.0)`) while hiding internal details (such as database connections, transaction logs, and internal ledger data structures).',
      ],
      keyTerms: [
        {
          term: 'Abstraction',
          definition: 'Hiding complex implementation details behind a simplified, declarative public interface.',
        },
        {
          term: 'Interface',
          definition: 'The set of public methods and properties through which outside code interacts with an object.',
        },
      ],
    },
    {
      id: 'sec-encapsulation-concept',
      title: '2. Encapsulation: Bundling Data with Rules and Protection',
      lead: 'Encapsulation binds data and behavior together while guarding the data against unauthorized direct tampering.',
      paragraphs: [
        '**Encapsulation** consists of two interconnected concepts:',
        '1. **Bundling**: Storing related data fields and the methods that operate on them together inside a single construct (a `class`).',
        '2. **Information Hiding & Access Control**: Restricting direct access to internal state so outside code cannot bypass validation rules.',
        '**Protecting Class Invariants**:',
        'A **class invariant** is a condition that must ALWAYS remain true for an object to be valid. For example: "A bank account balance must never be negative", or "A person\'s age must be between 0 and 150".',
        'If a field is public (`account.balance = -500`), outside code can corrupt the invariant. By making the field private (`account._balance`) and only permitting modification through a method (`account.withdraw(amount)`), the class enforces its rules at all times.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `class BankAccount:
    def __init__(self, owner: str, initial_deposit: float):
        if initial_deposit < 0:
            raise ValueError("Initial deposit cannot be negative.")
        self.owner = owner
        # Encapsulated state: private attribute preceded by underscore
        self._balance = float(initial_deposit)

    # Read-only property (Abstraction):
    @property
    def balance(self) -> float:
        return self._balance

    # Controlled behavior protecting the invariant (Encapsulation):
    def withdraw(self, amount: float) -> bool:
        if amount <= 0:
            raise ValueError("Withdrawal amount must be positive.")
        if amount > self._balance:
            return False  # Invariant protected: insufficient funds
        self._balance -= amount
        return True

    def deposit(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("Deposit amount must be positive.")
        self._balance += amount`,
          caption: 'Demonstrating abstraction and encapsulation with BankAccount class in Python.',
        },
      ],
    },
    {
      id: 'sec-getter-setter-trap',
      title: '3. The Getter/Setter Anti-Pattern: False Encapsulation',
      lead: 'Simply adding get_field() and set_field() without validation is not genuine encapsulation.',
      paragraphs: [
        'Beginners are often taught to make every field private and immediately write public `get_x()` and `set_x(value)` methods for every single field.',
        'If a `set_balance(new_val)` method blindly accepts any value without validation, **you have not achieved encapsulation**! You have merely replaced direct variable access with a more verbose syntax that offers zero protection.',
        'Genuine encapsulation exposes **meaningful domain operations** (`withdraw()`, `deposit()`, `charge_monthly_fee()`) rather than raw variable setters.',
      ],
      callout: {
        type: 'tip',
        title: 'Tell, Don\'t Ask Principle',
        content:
          'Rather than asking an object for its internal data, doing calculations yourself, and setting the data back, tell the object what task to accomplish: account.withdraw(50) instead of if account.get_balance() >= 50: account.set_balance(account.get_balance() - 50).',
      },
    },
  ],

  workedExample: {
    id: 'ex-cm049-l01-shopping-cart',
    title: 'Refactoring an Unprotected Data Bag into an Encapsulated Domain Object',
    context: 'A shopping cart service was experiencing negative totals and corrupted item quantities.',
    scenario: 'Refactor an open dictionary into a robust ShoppingCart class that guarantees non-negative quantities and valid discounts.',
    steps: [
      {
        stepNumber: 1,
        title: 'Identify unprotected state vulnerabilities',
        action: 'Review un-encapsulated code',
        explanation: 'The old code used cart = {"items": [], "discount_pct": 0}. External code directly ran cart["items"].append({"name": "Shirt", "qty": -5}) or set cart["discount_pct"] = 150.',
        codeOrStructure: 'cart["items"].append({"qty": -5})  # Corrupted state',
        expectedOutcome: 'Vulnerabilities: negative quantities, excessive discount percentage',
      },
      {
        stepNumber: 2,
        title: 'Define class with encapsulated state',
        action: 'Create private storage and validation methods',
        explanation: 'Store items in a private dictionary and validate every addition.',
        codeOrStructure: 'class ShoppingCart:\n    def __init__(self):\n        self._items = {}  # {item_id: quantity}\n        self._discount_pct = 0.0',
        expectedOutcome: 'State protected from direct external modification',
      },
      {
        stepNumber: 3,
        title: 'Expose domain behaviors',
        action: 'Implement add_item, apply_discount, and calculate_total',
        explanation: 'add_item validates qty > 0. apply_discount validates 0 <= pct <= 100.',
        codeOrStructure: 'def add_item(self, item_id: str, quantity: int):\n    if quantity <= 0: raise ValueError("Quantity must be positive")\n    self._items[item_id] = self._items.get(item_id, 0) + quantity',
        expectedOutcome: 'Class invariants 100% protected; zero negative quantities possible',
      },
    ],
    takeaway: 'Encapsulate state behind validated domain methods to make illegal states unrepresentable.',
  },

  misconceptions: [
    {
      id: 'misc-cm049-l01-python-private',
      misconception: 'The underscore in Python (e.g. self._balance) makes the attribute physically impossible to access from outside.',
      reality: 'Python relies on the "consenting adults" philosophy. An underscore is an explicit convention warning developers: "This is private internal state; touch it at your own peril." Python also supports double underscores (__var) for name mangling, but encapsulation in Python is primarily architectural, not security encryption.',
      whyItMatters: 'Understand that encapsulation is a software design tool to organize code and prevent bugs, not a security cryptography sandbox.',
    },
    {
      id: 'misc-cm049-l01-abstraction-vs-encapsulation',
      misconception: 'Abstraction and Encapsulation are the exact same thing.',
      reality: 'Abstraction is about hiding complexity (focusing on WHAT an object does). Encapsulation is about binding state with behavior and hiding internal representation (protecting HOW the object maintains its rules).',
      whyItMatters: 'Confusing the two terms prevents clear communication in system design reviews.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm049-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Genuine Encapsulation',
    prompt:
      'Consider the following two implementations of a Thermostat in Python:\n\n```python\n# Implementation A:\nclass ThermostatA:\n    def __init__(self):\n        self.temperature = 20.0\n\n# Implementation B:\nclass ThermostatB:\n    def __init__(self):\n        self._temp = 20.0\n    \n    def set_temperature(self, degrees: float) -> None:\n        if not (-50.0 <= degrees <= 100.0):\n            raise ValueError(f"Extreme temperature rejected: {degrees}")\n        self._temp = degrees\n        \n    def get_temperature(self) -> float:\n        return self._temp\n```\n\nWhy does Implementation B provide genuine encapsulation while Implementation A does not?',
    options: [
      {
        id: 'opt-a',
        text: 'Implementation B is shorter and uses fewer lines of code.',
        isCorrect: false,
        explanation: 'Incorrect: Implementation B has more lines of code.',
      },
      {
        id: 'opt-b',
        text: 'Implementation B protects the internal invariant that temperatures must stay within physical limits (-50 to 100), while Implementation A allows any code to set `thermostat.temperature = -999999`.',
        isCorrect: true,
        explanation:
          'Correct! Encapsulation is about protecting internal invariants. Implementation B restricts direct access and validates inputs before mutating state, preventing impossible or corrupt values from entering the object.',
      },
      {
        id: 'opt-c',
        text: 'Implementation B runs 10 times faster than Implementation A.',
        isCorrect: false,
        explanation: 'Incorrect: Method calls have a tiny overhead and do not run 10x faster than direct attribute access.',
      },
      {
        id: 'opt-d',
        text: 'Implementation B uses inheritance while Implementation A does not.',
        isCorrect: false,
        explanation: 'Incorrect: Neither implementation uses inheritance.',
      },
    ],
    hint: 'What happens if a rogue developer tries to assign -500 to the temperature? Which class stops them?',
    evidenceNote: 'Verifies comprehension of encapsulation as an invariant-protecting mechanism.',
    version: '1.0.0',
    answerKeyRevision: 'cm049l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm049-l01',
    title: 'Independent Practice: Designing an Encapsulated Password Manager Entry',
    scenario:
      'You are building a credential management module. A `PasswordCredential` object must store a username and a hashed password string. The object must enforce two invariants: (1) The username cannot be empty or whitespace-only, and (2) The password hash must never be returned in plaintext to external code; instead, the class must provide a `verify_password(candidate_password)` method that returns True or False.',
    prompt:
      'Which class implementation correctly fulfills these encapsulation and abstraction requirements?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\nimport hashlib\n\nclass PasswordCredential:\n    def __init__(self, username: str, password_plaintext: str):\n        clean_user = username.strip()\n        if not clean_user:\n            raise ValueError("Username cannot be empty.")\n        self.username = clean_user\n        self._hash = self._hash_pw(password_plaintext)\n\n    def _hash_pw(self, raw: str) -> str:\n        return hashlib.sha256(raw.encode("utf-8")).hexdigest()\n\n    def verify_password(self, candidate: str) -> bool:\n        return self._hash == self._hash_pw(candidate)\n```',
        isCorrect: true,
        explanation:
          'Correct! It validates the username invariant upon initialization, encapsulates the hashed password in a private attribute `_hash`, does not expose the hash directly, and provides a clean domain method `verify_password` for authentication.',
      },
      {
        id: 'p-opt-b',
        text: '```python\nclass PasswordCredential:\n    def __init__(self, username, password):\n        self.username = username\n        self.password = password\n```',
        isCorrect: false,
        explanation: 'Incorrect: Zero validation and completely leaks the plaintext password as a public attribute.',
      },
      {
        id: 'p-opt-c',
        text: '```python\nclass PasswordCredential:\n    def __init__(self, username, password):\n        self._username = username\n        self._password = password\n    def get_password(self):\n        return self._password\n```',
        isCorrect: false,
        explanation: 'Incorrect: Exposes a getter that leaks the secret password directly to external callers, defeating information hiding.',
      },
      {
        id: 'p-opt-d',
        text: '```python\nclass PasswordCredential:\n    pass\n```',
        isCorrect: false,
        explanation: 'Incorrect: Empty class.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Enforces constructor validation on the username invariant.',
        'Encapsulates sensitive internal state (hash) behind private naming convention.',
        'Implements behavior abstraction (verify_password) rather than leaking raw state.',
      ],
      evidenceMethod: 'Object-oriented class design and invariant protection evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies ability to implement encapsulated domain classes that protect invariants.',
  },

  recap: {
    summaryPoints: [
      'Abstraction hides implementation details behind a clean, intuitive public interface.',
      'Encapsulation bundles data with behavior and restricts direct access to internal state.',
      'Encapsulation protects class invariants from being corrupted by external code.',
      'Beware of trivial getter/setter boilerplate; prefer domain methods that reflect business behavior.',
    ],
    deliberatePracticePrompt:
      'Write a small Python class representing an authenticated user session with an expiration timestamp. Ensure that the session can only be renewed or checked for validity through methods.',
    nextSuggestedOutcome: {
      id: 'CM-049-L02',
      title: 'Compare composition and inheritance',
      status: 'Planned Outcome',
    },
  },
}
