import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM049_L03: LessonDefinition = {
  metadata: {
    id: 'CM-049-L03',
    moduleId: 'CM-049',
    moduleTitle: 'OOP principles',
    competencyId: 'CS-11',
    competencyTitle: 'Reason about polymorphism and interface contracts',
    title: 'Object-Oriented Design: Polymorphism, Dynamic Dispatch, and Interface Contracts',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-049-L01',
        title: 'Object-Oriented Programming: Abstraction and Encapsulation in Practice',
        status: 'satisfied',
        detail: 'Class definitions and public interfaces.',
      },
      {
        id: 'CM-049-L02',
        title: 'Object-Oriented Design: Composition over Inheritance',
        status: 'satisfied',
        detail: 'Delegation and interchangeable components.',
      },
    ],
    learningObjectives: [
      'Define polymorphism as the ability of different types to respond to the same method invocation with type-specific behavior.',
      'Explain dynamic method dispatch and how runtime method resolution operates.',
      'Define explicit interface contracts (using Python `abc.ABC` / `typing.Protocol` and TypeScript `interface`).',
      'Explain and apply the Liskov Substitution Principle (LSP): subtypes must be substitutable for their base types without altering program correctness.',
      'Replace brittle type-checking (`isinstance` / `typeof` cascades) with polymorphic method dispatch.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm049l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-049-L03',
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
        title: 'Liskov, B. (1987). Data Abstraction and Hierarchy (Keynote address on behavioral subtyping)',
        url: 'https://dl.acm.org/doi/10.1145/62138.62141',
        note: 'Foundational paper introducing the Liskov Substitution Principle (LSP) for object hierarchies.',
      },
      {
        title: 'Martin, Robert C. Design Principles and Design Patterns (SOLID: Interface Segregation and Liskov Substitution)',
        url: 'https://web.archive.org/web/20150906155800/http://www.objectmentor.com/resources/articles/lsp.pdf',
        note: 'Definitive engineering guide on behavioral subtyping and preventing type-inspection anti-patterns.',
      },
    ],
  },

  epigraph: {
    quote: 'If it looks like a duck and quacks like a duck, but needs batteries, you probably have the wrong abstraction.',
    citation: 'Liskov Substitution Principle Paraphrase',
  },

  why: {
    context:
      'Imagine an e-commerce checkout system supporting CreditCard, PayPal, ApplePay, and Crypto payments. A novice writes a 200-line `if/elif` chain checking the payment type. Every time a new payment provider is added, that giant `if/elif` block must be modified, introducing bugs and violating the Open-Closed Principle.',
    importance:
      'Polymorphism allows code to operate on high-level contracts rather than concrete implementations. By defining a common interface contract (`process_payment()`), adding a new payment method requires creating a new class with zero changes to existing checkout code.',
    successCriteria: [
      'Explain how dynamic dispatch routes method calls to concrete classes at runtime.',
      'Define an interface contract using `typing.Protocol` or `abc.ABC`.',
      'Refactor brittle `if isinstance(...)` branches into polymorphic method calls.',
      'Identify violations of the Liskov Substitution Principle (such as subclasses throwing unexpected exceptions).',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Classes, methods, and composition from CM-049-L01 and CM-049-L02.',
    ],
    reassurance:
      'Polymorphism literally means "many forms" (poly = many, morph = form). In code, it simply means that different classes can share the exact same method name, and Python or JavaScript knows which one to call based on the object in hand.',
  },

  sections: [
    {
      id: 'sec-what-is-polymorphism',
      title: '1. What is Polymorphism? Uniform Call, Diverse Behavior',
      lead: 'Polymorphism allows a client function to interact with different objects through a shared interface.',
      paragraphs: [
        'Suppose you have a function that renders documents: `render(doc)`. Whether `doc` is a `MarkdownDocument`, an `HTMLDocument`, or a `PDFDocument`, the caller simply invokes `doc.render()`.',
        'The caller does not care *how* Markdown parses text or *how* PDF draws vector paths. It only cares that each document type satisfies the contract: having a `render()` method that returns formatted output.',
        'At runtime, the programming language inspects the actual object and invokes the correct method version. This runtime routing is called **dynamic method dispatch**.',
      ],
      keyTerms: [
        {
          term: 'Polymorphism',
          definition: 'The ability of different objects to respond to the same method invocation, each executing its own type-specific logic.',
        },
        {
          term: 'Dynamic Dispatch',
          definition: 'The runtime process of selecting which implementation of a polymorphic method to execute based on the object\'s actual type.',
        },
      ],
    },
    {
      id: 'sec-interface-contracts-lsp',
      title: '2. Interface Contracts and the Liskov Substitution Principle',
      lead: 'An interface contract defines an explicit agreement; subtypes must uphold that agreement.',
      paragraphs: [
        'In typed languages (like TypeScript or Python with type hints), we declare explicit **interface contracts**:',
        '- In Python: using `typing.Protocol` (structural subtyping / duck typing) or `abc.ABC` (abstract base classes).',
        '- In TypeScript: using `interface PaymentProcessor { process(amount: number): boolean; }`.',
        '**The Liskov Substitution Principle (LSP)**:',
        'Formulated by Turing Award laureate Barbara Liskov in 1987, the rule states: *Subtypes must be substitutable for their base types without altering the correctness of the program.*',
        '**How to violate LSP**:',
        '1. **Throwing unexpected exceptions**: If the base contract says `save()` returns a boolean, but a subclass throws `NotImplementedError`, it violates LSP!',
        '2. **Strengthening preconditions**: If the base contract accepts any positive number, but a subclass requires numbers greater than 100, callers expecting the base contract will break.',
        '3. **Weakening postconditions**: If the base contract guarantees returning a non-empty string, but a subclass returns `None`, callers will crash with `AttributeError`.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `from typing import Protocol

# 1. Define the formal interface contract:
class PaymentProcessor(Protocol):
    def process_payment(self, amount: float) -> bool:
        """Charge the specified amount. Returns True on success, False on decline."""
        ...

# 2. Implementations that fulfill the contract:
class CreditCardProcessor:
    def process_payment(self, amount: float) -> bool:
        print(f"Charging \${amount:.2f} to credit card gateway.")
        return True

class PayPalProcessor:
    def process_payment(self, amount: float) -> bool:
        print(f"Authorizing \${amount:.2f} via PayPal OAuth token.")
        return True

# 3. Client function: works with ANY PaymentProcessor polymorphically!
def checkout(cart_total: float, processor: PaymentProcessor) -> None:
    if processor.process_payment(cart_total):
        print("Order confirmed!")
    else:
        print("Payment failed. Please retry.")`,
          caption: 'Defining an interface contract with typing.Protocol and polymorphic implementations.',
        },
      ],
    },
    {
      id: 'sec-eliminating-type-switches',
      title: '3. Replacing Type-Inspection Anti-Patterns with Polymorphism',
      lead: 'Cascading if isinstance() checks indicate a missing polymorphic abstraction.',
      paragraphs: [
        'Look at this common beginner anti-pattern:',
        '```python\ndef calculate_area(shape):\n    if isinstance(shape, Circle):\n        return 3.14159 * shape.radius ** 2\n    elif isinstance(shape, Rectangle):\n        return shape.width * shape.height\n    elif isinstance(shape, Triangle):\n        return 0.5 * shape.base * shape.height\n```',
        'Why is this an anti-pattern? Every time you add a `Hexagon`, you must find and update every single `if isinstance(...)` function across the entire project!',
        '**The Polymorphic Solution**: Move `area()` into the classes themselves (`circle.area()`, `rectangle.area()`). Then the client function becomes one clean line: `return shape.area()`. Adding a `Hexagon` requires zero changes to existing code!',
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm049-l03-export-pipeline',
    title: 'Building a Polymorphic Multi-Format Data Exporter',
    context: 'An analytics platform needs to export report data to JSON, CSV, and Plain Text.',
    scenario: 'Implement a ReportExporter protocol and three concrete formatters without using type-checking branches.',
    steps: [
      {
        stepNumber: 1,
        title: 'Define the Exporter Protocol',
        action: 'Declare the contract in Python',
        explanation: 'Every exporter must implement format(data: dict) -> str.',
        codeOrStructure: 'class Exporter(Protocol):\n    def format(self, data: dict) -> str: ...',
        expectedOutcome: 'Clear interface contract defined',
      },
      {
        stepNumber: 2,
        title: 'Implement concrete polymorphic formatters',
        action: 'Write JsonExporter and CsvExporter',
        explanation: 'Each class implements format() with its own specific formatting logic.',
        codeOrStructure: 'class JsonExporter:\n    def format(self, data: dict) -> str:\n        return json.dumps(data)\n\nclass CsvExporter:\n    def format(self, data: dict) -> str:\n        return ",".join(f"{k}:{v}" for k, v in data.items())',
        expectedOutcome: 'Two classes implementing the identical contract',
      },
      {
        stepNumber: 3,
        title: 'Execute with client function',
        action: 'Pass formatters polymorphically',
        explanation: 'The client function exports data without checking what kind of exporter it received.',
        codeOrStructure: 'def publish_report(data: dict, exporter: Exporter):\n    content = exporter.format(data)\n    print(content)',
        expectedOutcome: 'Dynamic dispatch routes to the correct format() at runtime',
      },
    ],
    takeaway: 'Code against interface contracts, not concrete implementations.',
  },

  misconceptions: [
    {
      id: 'misc-cm049-l03-duck-typing-unsafe',
      misconception: 'Duck typing in Python means you cannot have contracts or type safety.',
      reality: 'Modern Python provides typing.Protocol, which performs static type checking (via mypy/pyright) on structural interface contracts while retaining Python\'s dynamic flexibility.',
      whyItMatters: 'You can enjoy the safety of formal interface contracts in Python without needing heavyweight Java-style interface declarations.',
    },
    {
      id: 'misc-cm049-l03-lsp-subclass-only',
      misconception: 'If a subclass inherits from a base class without syntax errors, it automatically satisfies LSP.',
      reality: 'LSP is about BEHAVIORAL correctness, not syntax. If a Bird base class has a fly() method, and Penguin inherits from Bird but raises NotImplementedError("Penguins cannot fly!"), it violates LSP and will crash code expecting all Birds to fly.',
      whyItMatters: 'A subclass must honor the behavioral promises of its base contract.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm049-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Detecting Liskov Substitution Principle Violations',
    prompt:
      'Consider the classic Rectangle and Square problem:\n\n```python\nclass Rectangle:\n    def __init__(self, width: float, height: float):\n        self.width = width\n        self.height = height\n    def set_width(self, w: float): self.width = w\n    def set_height(self, h: float): self.height = h\n    def area(self) -> float: return self.width * self.height\n\nclass Square(Rectangle):\n    def __init__(self, side: float):\n        super().__init__(side, side)\n    def set_width(self, w: float):\n        self.width = w\n        self.height = w  # Enforce square sides are equal\n    def set_height(self, h: float):\n        self.width = h\n        self.height = h  # Enforce square sides are equal\n```\n\nWhy does making `Square` inherit from `Rectangle` violate the Liskov Substitution Principle (LSP)?',
    options: [
      {
        id: 'opt-a',
        text: 'Because squares and rectangles cannot be drawn in 2D space.',
        isCorrect: false,
        explanation: 'Incorrect: Both are standard 2D geometric shapes.',
      },
      {
        id: 'opt-b',
        text: 'Because in math, a square is not a rectangle.',
        isCorrect: false,
        explanation: 'Incorrect: In geometry, a square is technically a rectangle; but in object behavior, it violates the contract!',
      },
      {
        id: 'opt-c',
        text: 'Because a client function expecting a `Rectangle` might run `rect.set_width(5); rect.set_height(4)` and expect the area to be $5 \\times 4 = 20$. If passed a `Square`, setting height to 4 silently overwrites the width to 4, producing an area of 16 and breaking client expectations!',
        isCorrect: true,
        explanation:
          'Correct! The `Rectangle` contract promises that changing the height does NOT modify the width. `Square` breaks this behavioral contract. Therefore, `Square` is NOT safely substitutable for `Rectangle`, violating LSP!',
      },
      {
        id: 'opt-d',
        text: 'Because Python does not support overriding methods in subclasses.',
        isCorrect: false,
        explanation: 'Incorrect: Python fully supports method overriding.',
      },
    ],
    hint: 'If you have a function that sets width to 5 and height to 4, what area does it expect? What does Square actually do?',
    evidenceNote: 'Verifies understanding of behavioral subtyping and the classic Liskov Substitution Principle violation.',
    version: '1.0.0',
    answerKeyRevision: 'cm049l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm049-l03',
    title: 'Independent Practice: Refactoring Type Inspection into Polymorphic Dynamic Dispatch',
    scenario:
      'A shipping logistics module calculates shipping costs using a procedural function with type inspection:\n\n```python\ndef calculate_shipping(package):\n    if package.transport_mode == "AIR":\n        return package.weight * 15.0 + 50.0\n    elif package.transport_mode == "GROUND":\n        return package.weight * 5.0 + 10.0\n    elif package.transport_mode == "SEA":\n        return package.weight * 2.0 + 100.0\n```\n\nYou are asked to refactor this code to follow polymorphic object-oriented design so new shipping modes can be added without modifying existing code.',
    prompt:
      'Which refactored design correctly implements polymorphic dynamic dispatch?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\nfrom typing import Protocol\n\nclass ShippingStrategy(Protocol):\n    def calculate_cost(self, weight: float) -> float: ...\n\nclass AirShipping:\n    def calculate_cost(self, weight: float) -> float:\n        return weight * 15.0 + 50.0\n\nclass GroundShipping:\n    def calculate_cost(self, weight: float) -> float:\n        return weight * 5.0 + 10.0\n\nclass SeaShipping:\n    def calculate_cost(self, weight: float) -> float:\n        return weight * 2.0 + 100.0\n\nclass Package:\n    def __init__(self, weight: float, strategy: ShippingStrategy):\n        self.weight = weight\n        self.strategy = strategy\n        \n    def get_shipping_cost(self) -> float:\n        return self.strategy.calculate_cost(self.weight)\n```',
        isCorrect: true,
        explanation:
          'Correct! Replaces the procedural `if/elif` chain with a formal `ShippingStrategy` protocol and concrete polymorphic strategy classes. Adding `DroneShipping` in the future requires creating a new class with zero edits to `Package` or `calculate_cost`.',
      },
      {
        id: 'p-opt-b',
        text: '```python\ndef calculate_shipping(package):\n    match package.transport_mode:\n        case "AIR": return package.weight * 15.0 + 50.0\n        case "GROUND": return package.weight * 5.0 + 10.0\n        case "SEA": return package.weight * 2.0 + 100.0\n```',
        isCorrect: false,
        explanation: 'Incorrect: Replacing `if/elif` with a `match/case` statement is still procedural type inspection and still violates the Open-Closed Principle.',
      },
      {
        id: 'p-opt-c',
        text: '```python\nclass Package:\n    def calculate_air(self): return self.weight * 15.0\n    def calculate_ground(self): return self.weight * 5.0\n    def calculate_sea(self): return self.weight * 2.0\n```',
        isCorrect: false,
        explanation: 'Incorrect: Bloats the Package class with all possible transport modes, increasing coupling.',
      },
      {
        id: 'p-opt-d',
        text: '```python\ndef calculate_shipping(package):\n    return 50.0\n```',
        isCorrect: false,
        explanation: 'Incorrect: Hardcoded constant that discards business calculation rules.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Defines an interface contract for the polymorphic behavior (ShippingStrategy).',
        'Implements individual concrete strategy classes encapsulating rate calculations.',
        'Eliminates procedural conditional branches (if/elif or match/case) in favor of dynamic dispatch.',
      ],
      evidenceMethod: 'Polymorphic design refactoring and interface contract validation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of replacing procedural type inspection with polymorphic strategy dispatch.',
  },

  recap: {
    summaryPoints: [
      'Polymorphism allows different objects to respond to the same method invocation with type-specific behavior.',
      'Dynamic method dispatch resolves which implementation to execute at runtime.',
      'Define clear interface contracts using typing.Protocol in Python or interface in TypeScript.',
      'The Liskov Substitution Principle (LSP) requires subtypes to honor the behavioral promises of their base types.',
      'Eliminate cascading isinstance() checks by moving behavior into polymorphic classes.',
    ],
    deliberatePracticePrompt:
      'Look for a function in a project that uses if/elif based on an object\'s "type" or "role" attribute. Refactor it into a polymorphic method on those objects.',
    nextSuggestedOutcome: {
      id: 'CM-050-L01',
      title: 'Elicit requirements and identify acceptance criteria',
      status: 'Planned Outcome',
    },
  },
}
