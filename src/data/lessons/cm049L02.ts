import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM049_L02: LessonDefinition = {
  metadata: {
    id: 'CM-049-L02',
    moduleId: 'CM-049',
    moduleTitle: 'OOP principles',
    competencyId: 'CS-11',
    competencyTitle: 'Compare composition and inheritance',
    title: 'Object-Oriented Design: Composition over Inheritance',
    family: 'CS-Core',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-049-L01',
        title: 'Object-Oriented Programming: Abstraction and Encapsulation in Practice',
        status: 'satisfied',
        detail: 'Classes, methods, and encapsulation.',
      },
    ],
    learningObjectives: [
      'Define inheritance ("is-a" relationship) and trace subclassing mechanics (base class, derived class, super calls).',
      'Define composition ("has-a" relationship) and demonstrate delegating tasks to internal component objects.',
      'Analyze the fragile base class problem and tight coupling risks caused by deep inheritance hierarchies.',
      'Explain the Gang of Four design maxim: "Favor object composition over class inheritance."',
      'Refactor an inflexible inheritance hierarchy into a modular, testable composed architecture.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm049l02-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-049-L02',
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
        title: 'Gamma, Helm, Johnson, Vlissides (GoF). Design Patterns (Chapter 1: Favor Object Composition Over Class Inheritance)',
        url: 'https://www.pearson.com/en-us/subject-catalog/p/design-patterns-elements-of-reusable-object-oriented-software/P200000009404',
        note: 'Authoritative text formalizing the architectural principle of composition over inheritance.',
      },
      {
        title: 'Bloch, Joshua. Effective Java (Item 18: Favor composition over inheritance)',
        url: 'https://www.pearson.com/en-us/subject-catalog/p/effective-java/P200000000305',
        note: 'Practical guide detailing the fragile base class problem and broken encapsulation across inheritance.',
      },
    ],
  },

  epigraph: {
    quote: 'Favor object composition over class inheritance.',
    citation: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides (Gang of Four)',
  },

  why: {
    context:
      'When new programmers learn Object-Oriented Programming, inheritance is often the first tool they reach for to reuse code. However, building deep inheritance trees is one of the most common architecture traps in software engineering, leading to rigid, brittle codebases where changing a single parent class breaks dozens of unrelated subclasses.',
    importance:
      'Mastering composition over inheritance is the turning point from a novice programmer to a professional software designer. Composition allows programs to stay flexible, easy to test, and adaptable to changing business requirements.',
    successCriteria: [
      'Contrast "is-a" (inheritance) with "has-a" (composition) relationships.',
      'Explain why modifying a base class can silently break derived subclasses (the fragile base class problem).',
      'Refactor a rigid inheritance tree into composed, interchangeable components.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic class definitions, constructors, and methods from CM-049-L01.',
    ],
    reassurance:
      'Composition is actually simpler than inheritance! Instead of learning complex method resolution orders or multiple inheritance rules, you simply give an object another helper object to do work for it.',
  },

  sections: [
    {
      id: 'sec-inheritance-vs-composition',
      title: '1. "Is-A" vs. "Has-A": The Conceptual Difference',
      lead: 'Inheritance models taxonomic classification ("is-a"); composition models assembly ("has-a").',
      paragraphs: [
        'To decide whether to use inheritance or composition, look at the conceptual relationship between the entities:',
        '- **Inheritance ("Is-A")**: A derived class is a specialized subtype of a base class. A `Dog` *is an* `Animal`. A `Circle` *is a* `Shape`. The subclass inherits all public and protected attributes and methods of the parent class.',
        '- **Composition ("Has-A")**: An object contains references to other objects and delegates work to them. A `Car` *has an* `Engine`. A `User` *has an* `Address`. A `Document` *has a* `Printer`.',
      ],
      keyTerms: [
        {
          term: 'Class Inheritance',
          definition: 'A mechanism where a child class inherits properties and behaviors from a parent class ("is-a" relationship).',
        },
        {
          term: 'Object Composition',
          definition: 'A design approach where complex objects are assembled by combining simpler, independent objects ("has-a" relationship).',
        },
      ],
    },
    {
      id: 'sec-fragile-base-class',
      title: '2. The Fragile Base Class Problem and Tight Coupling',
      lead: 'Inheritance breaks encapsulation because a subclass is tightly coupled to the internal implementation of its parent.',
      paragraphs: [
        'Why does the software engineering industry prefer composition? Because inheritance introduces **tight coupling** and the **fragile base class problem**:',
        '1. **White-Box Reuse**: Inheritance exposes internal details of the parent class to the child. If the author of the base class alters an internal method implementation in a patch, subclasses across the entire system can unexpectedly break.',
        '2. **Class Explosion**: Imagine you have classes `Car` and `Truck`. You need electric and gas versions of both, so you make `ElectricCar`, `GasCar`, `ElectricTruck`, `GasTruck`. Now you need autonomous versions: `AutonomousElectricCar`, `AutonomousGasTruck`! Every new feature multiplies the number of classes.',
        '3. **Inflexibility at Runtime**: With inheritance, an object\'s behavior is permanently fixed at compile-time. A `GasCar` cannot magically become an `ElectricCar` at runtime. With composition, you can simply swap `car.engine = ElectricEngine()` at any time!',
      ],
    },
    {
      id: 'sec-composition-in-code',
      title: '3. Composition in Code: Delegation in Action',
      lead: 'Instead of inheriting from a base class, pass a component into the constructor and delegate work to it.',
      paragraphs: [
        'Consider a notification system. A beginner might create `class EmailNotifier` and `class SMSNotifier` through inheritance.',
        'With composition, we create a single `NotificationService` that *has a* sender strategy:',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# 1. Pluggable sender components (Composition):
class EmailSender:
    def send(self, recipient: str, message: str) -> None:
        print(f"Sending Email to {recipient}: {message}")

class SMSSender:
    def send(self, recipient: str, message: str) -> None:
        print(f"Sending SMS to {recipient}: {message}")

# 2. Composed class: delegates delivery to whatever sender it has
class NotificationService:
    def __init__(self, sender):
        self._sender = sender  # "Has-a" sender

    def notify(self, user_contact: str, message: str) -> None:
        # Pre-processing logic (rate limiting, logging):
        formatted = f"[ALERT] {message}"
        # Delegation:
        self._sender.send(user_contact, formatted)

# Usage: Swap sender behavior cleanly without touching NotificationService!
email_service = NotificationService(EmailSender())
email_service.notify("alex@example.com", "Server disk 90% full")

sms_service = NotificationService(SMSSender())
sms_service.notify("+15550199", "Security verification code: 4921")`,
          caption: 'Flexible, testable design using object composition and delegation.',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm049-l02-refactor-inheritance',
    title: 'Refactoring a Rigid Logger Hierarchy to Composition',
    context: 'A reporting service uses inheritance to add logging to various database classes.',
    scenario: 'Refactor UserService(Logger) so that UserService does not inherit from Logger, but instead has a Logger component.',
    steps: [
      {
        stepNumber: 1,
        title: 'Diagnose the flawed inheritance',
        action: 'Inspect class declaration',
        explanation: 'class UserService(Logger) claims that a UserService IS A Logger. That violates the "is-a" rule: a user service manages users; it is not a log file!',
        codeOrStructure: 'class UserService(Logger):  # Flawed: is-a relationship violated',
        expectedOutcome: 'Identified inheritance misuse',
      },
      {
        stepNumber: 2,
        title: 'Inject Logger via constructor',
        action: 'Change to has-a composition',
        explanation: 'UserService takes a logger instance in __init__ and stores it in self._logger.',
        codeOrStructure: 'class UserService:\n    def __init__(self, logger):\n        self._logger = logger',
        expectedOutcome: 'UserService can now use ConsoleLogger, FileLogger, or MockLogger for testing',
      },
      {
        stepNumber: 3,
        title: 'Delegate logging calls',
        action: 'Call self._logger.log() inside user methods',
        explanation: 'UserService focuses on user business logic and delegates logging to its component.',
        codeOrStructure: 'def register_user(self, name):\n    self._logger.log(f"Registering {name}")',
        expectedOutcome: 'Zero tight coupling; trivial unit testing with mock loggers',
      },
    ],
    takeaway: 'If an object uses a tool to do its job, compose that tool; do not inherit from it.',
  },

  misconceptions: [
    {
      id: 'misc-cm049-l02-inheritance-is-bad',
      misconception: 'Inheritance is completely evil and should never be used anywhere in any programming language.',
      reality: 'Inheritance is appropriate when there is a true, immutable subtyping relationship where the Liskov Substitution Principle holds (e.g. specialized UI controls like class Button(UIWidget), or built-in exception hierarchies).',
      whyItMatters: 'Avoid dogmatic extremes: use inheritance for genuine taxonomies, but prefer composition for code reuse and behavioral variation.',
    },
    {
      id: 'misc-cm049-l02-composition-more-code',
      misconception: 'Composition is worse because writing delegation methods takes more typing than writing class Child(Parent).',
      reality: 'A few lines of explicit delegation save days of debugging subtle fragile base class bugs and tight coupling tangles.',
      whyItMatters: 'Prioritize long-term maintainability and testability over short-term keystroke savings.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm049-l02',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Selecting Between Composition and Inheritance',
    prompt:
      'You are building a game with different character types (Warrior, Mage, Archer). Characters can use different attack styles (MeleeAttack, FireballAttack, BowAttack) and movement styles (Walking, Flying, Teleporting). Characters can also change their attack or movement style during gameplay by equipping magical items.\n\nWhich architectural approach is superior for this system?',
    options: [
      {
        id: 'opt-a',
        text: 'A deep inheritance tree: `FlyingFireballMage` inheriting from `FireballMage`, which inherits from `Mage`, which inherits from `Character`.',
        isCorrect: false,
        explanation: 'Incorrect: This leads to class explosion (dozens of combinations) and cannot change attack styles dynamically at runtime.',
      },
      {
        id: 'opt-b',
        text: 'Composition: A `Character` class that *has-a* `MovementStrategy` and *has-a* `AttackStrategy`, allowing behaviors to be swapped at runtime via assignment (`character.attack_strategy = FireballAttack()`).',
        isCorrect: true,
        explanation:
          'Correct! Composition prevents class explosion by separating independent axes of variation (movement vs attack). Furthermore, because components are references, strategies can be swapped dynamically at runtime when items are equipped!',
      },
      {
        id: 'opt-c',
        text: 'Multiple inheritance: Every character class inherits from 10 different base classes simultaneously.',
        isCorrect: false,
        explanation: 'Incorrect: Multiple inheritance creates diamond dependency traps and confusing method resolution orders.',
      },
      {
        id: 'opt-d',
        text: 'Store all game logic in a single 5,000-line function with a giant switch statement.',
        isCorrect: false,
        explanation: 'Incorrect: Unmaintainable procedural anti-pattern.',
      },
    ],
    hint: 'If behaviors need to be swapped at runtime during gameplay, can inheritance do that? Or does composition make it trivial?',
    evidenceNote: 'Verifies understanding of composition over inheritance to prevent class explosion and enable runtime flexibility.',
    version: '1.0.0',
    answerKeyRevision: 'cm049l02-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm049-l02',
    title: 'Independent Practice: Refactoring Inheritance to Composition with Dependency Injection',
    scenario:
      'A report generator was implemented using inheritance: `class PDFReportGenerator(DatabaseConnection)`. This tightly couples report generation to a specific production PostgreSQL database, making it impossible to unit-test the report generator without running a live database server.',
    prompt:
      'How should this design be refactored to follow the "composition over inheritance" principle and enable easy unit testing?',
    options: [
      {
        id: 'p-opt-a',
        text: '```python\nclass ReportGenerator:\n    def __init__(self, data_source):\n        self._data_source = data_source  # Composition\n\n    def generate_report(self) -> str:\n        records = self._data_source.fetch_records()\n        return f"Report containing {len(records)} items"\n```',
        isCorrect: true,
        explanation:
          'Correct! `ReportGenerator` no longer inherits from a database connection. Instead, it accepts any `data_source` component via its constructor. In production, a real database connection is passed; in unit tests, a lightweight in-memory fake or mock is passed cleanly.',
      },
      {
        id: 'p-opt-b',
        text: '```python\nclass ReportGenerator(DatabaseConnection, EmailClient, PDFRenderer):\n    pass\n```',
        isCorrect: false,
        explanation: 'Incorrect: Adding more parent classes makes the tight coupling and fragile base class problem three times worse!',
      },
      {
        id: 'p-opt-c',
        text: '```python\nclass ReportGenerator:\n    def generate_report(self):\n        db = DatabaseConnection()\n        db.connect()\n```',
        isCorrect: false,
        explanation: 'Incorrect: Hardcoding `db = DatabaseConnection()` inside the method still prevents injecting a test double or swapping databases.',
      },
      {
        id: 'p-opt-d',
        text: '```python\nclass DatabaseConnection(ReportGenerator):\n    pass\n```',
        isCorrect: false,
        explanation: 'Incorrect: Inverts the inheritance but remains flawed; a database connection is not a report generator.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Eliminates class inheritance from infrastructure components (DatabaseConnection).',
        'Implements object composition by accepting a data_source dependency in __init__.',
        'Enables dependency injection for modularity and isolated unit testing.',
      ],
      evidenceMethod: 'Architecture refactoring and dependency injection design evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies ability to refactor inheritance anti-patterns into testable, composed architectures.',
  },

  recap: {
    summaryPoints: [
      'Inheritance models "is-a" relationships; composition models "has-a" relationships.',
      'Favor object composition over class inheritance to prevent tight coupling and class explosion.',
      'The fragile base class problem occurs when base class modifications inadvertently break derived classes.',
      'Composition enables runtime behavioral changes and makes unit testing trivial through dependency injection.',
    ],
    deliberatePracticePrompt:
      'Find an inheritance example in a tutorial or codebase. Sketch how to rewrite it using composition where the child holds a reference to the helper component.',
    nextSuggestedOutcome: {
      id: 'CM-049-L03',
      title: 'Reason about polymorphism and interface contracts',
      status: 'Planned Outcome',
    },
  },
}
