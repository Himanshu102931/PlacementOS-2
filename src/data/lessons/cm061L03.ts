import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM061_L03: LessonDefinition = {
  metadata: {
    id: 'CM-061-L03',
    moduleId: 'CM-061',
    moduleTitle: 'Lists, stacks and queues',
    competencyId: 'DSA-07',
    competencyTitle: 'Solve a task using FIFO or LIFO behavior',
    title: 'Applied Problem Solving: LIFO Stack and FIFO Queue Real-World Challenges',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-061-L01',
        title: 'Linear Data Structures: Implementing Stack (LIFO) and Queue (FIFO) Operations',
        status: 'satisfied',
        detail: 'Stack and queue mechanics and collections.deque.',
      },
    ],
    learningObjectives: [
      'Analyze algorithmic problem statements to determine whether LIFO (stack) or FIFO (queue) access order is required.',
      'Solve the Balanced Parentheses matching problem using a LIFO stack in $O(N)$ time.',
      'Solve breadth-first level exploration (such as a multi-step task queue) using a FIFO queue in $O(N)$ time.',
      'Explain how stacks solve nested scoping problems (HTML tag validation, JSON parser grammar).',
      'Diagnose and prevent edge-case failures (empty stack underflow, leftover open brackets).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm061l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-061-L03',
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
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Chapter 10: Stacks and Queues Applications)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Classic applications: parenthesis matching, arithmetic parsing, and breadth-first search queues.',
      },
      {
        title: 'Skiena, Steven S. The Algorithm Design Manual (Section 3.1: Stacks and Queues)',
        url: 'https://www.algorist.com/',
        note: 'Heuristics for selecting LIFO vs FIFO based on problem structure: nested symmetry vs order of arrival.',
      },
    ],
  },

  epigraph: {
    quote: 'When problems have nested symmetry (like parentheses or recursion), choose a Stack. When problems require fair processing in order of arrival, choose a Queue.',
    citation: 'Algorithm Design Rule of Thumb',
  },

  why: {
    context:
      'Knowing the definitions of a stack and a queue is only the first step. The true test of a software engineer is recognizing which data structure fits an unfamiliar problem. Stacks solve problems involving nested scopes and reversals; queues solve problems involving fair buffering and level-by-level exploration.',
    importance:
      'From compiling code and parsing HTML to processing webhooks and routing print jobs, stacks and queues are the workhorses of system architecture. Selecting the correct structure turns complex, bug-prone algorithms into elegant, 15-line linear solutions.',
    successCriteria: [
      'Identify whether a problem requires LIFO (stack) or FIFO (queue) from the problem description.',
      'Implement an error-free balanced brackets validator in Python.',
      'Implement an orderly batch processing queue using `collections.deque`.',
      'Trace edge cases: unmatched openers, early closers, and empty inputs.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Stack LIFO mechanics (`append`, `pop`) and Queue FIFO mechanics (`deque.append`, `deque.popleft`) from CM-061-L01.',
      'Basic dictionary lookups.',
    ],
    reassurance:
      'We will see how a simple stack turns the seemingly tricky problem of matching brackets across nested strings into a completely straightforward, predictable exercise.',
  },

  sections: [
    {
      id: 'sec-choosing-stack-vs-queue',
      title: '1. The Decision Matrix: Stack or Queue?',
      lead: 'Use the problem structure to determine whether to reach for a Stack or a Queue.',
      paragraphs: [
        'When reading a problem description, use this decision framework:',
        '**Choose a STACK (LIFO) when**:',
        '- **Nested structure**: Sub-problems open and close inside other sub-problems (e.g. `<div><span></span></div>`, `((3 + 2) * 4)`). The most recently opened item must be the first one closed.',
        '- **Reversal**: You need to reverse order or trace history backwards (e.g. Undo button, browser Back button).',
        '- **Depth-first exploration**: You want to explore down one single branch as far as possible before backtracking.',
        '**Choose a QUEUE (FIFO) when**:',
        '- **Order of arrival matters**: Items must be served fairly in the exact sequence they arrived (e.g. ticket queue, printer jobs).',
        '- **Breadth-first exploration**: You want to explore all immediate neighbors at level 1 before exploring level 2.',
        '- **Buffering & Rate Limiting**: Decoupling a fast producer from a slower consumer.',
      ],
    },
    {
      id: 'sec-balanced-brackets-algorithm',
      title: '2. Classic Stack Problem: Balanced Parentheses & Brackets',
      lead: 'Every opening bracket pushes onto the stack; every closing bracket pops and matches.',
      paragraphs: [
        'Consider verifying whether a string of brackets like `"{[()()]}"` is valid. A string is valid if every open bracket is closed by the same type of bracket in the correct nested order.',
        '**The Stack Algorithm**:',
        '1. Initialize an empty stack: `stack = []`.',
        '2. Define a matching map: `matches = {")": "(", "}": "{", "]": "["}`.',
        '3. Traverse each character in the string:',
        '   - If it is an **opening bracket** (`(`, `{`, `[`), **push** it onto the stack.',
        '   - If it is a **closing bracket** (`)`, `}`, `]`):',
        '     - If the stack is **empty**, return `False` (closing bracket has no matching opener!).',
        '     - **Pop** the top item from the stack. If it does not match `matches[char]`, return `False` (mismatched brackets like `(]`!).',
        '4. After the entire string is processed: if the stack is **empty**, return `True` (all brackets balanced). If the stack still contains items, return `False` (unclosed opening brackets like `(((`!).',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `def is_valid_brackets(s: str) -> bool:
    stack = []
    matching = {')': '(', '}': '{', ']': '['}

    for char in s:
        if char in matching.values():
            # Opening bracket: push to stack
            stack.append(char)
        elif char in matching:
            # Closing bracket: check underflow and matching opener
            if not stack or stack.pop() != matching[char]:
                return False
        # Ignore non-bracket characters if any

    # Valid only if ALL opened brackets were successfully matched and popped:
    return len(stack) == 0

# Test cases:
assert is_valid_brackets("{[()]}") == True
assert is_valid_brackets("{[(])}") == False  # Interleaved / wrong order
assert is_valid_brackets("(((") == False      # Unclosed openers
assert is_valid_brackets("]") == False        # Closer without opener`,
          caption: 'Complete, robust balanced brackets validator in O(N) time and O(N) space.',
        },
      ],
    },
    {
      id: 'sec-job-queue-fifo-problem',
      title: '3. Classic Queue Problem: Asynchronous Task Processing',
      lead: 'Queues ensure asynchronous jobs are processed in fair order without starvation.',
      paragraphs: [
        'Imagine a print server or email notification dispatcher. If 10 users send print jobs, the system must not print the 10th user\'s document first while user 1 waits indefinitely.',
        'By buffering tasks in a `collections.deque`, the system guarantees fair $O(1)$ FIFO processing:',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `from collections import deque

class TaskDispatcher:
    def __init__(self):
        self._queue = deque()

    def submit_task(self, task_name: str, payload: dict) -> None:
        """Enqueue new task at the back - O(1) time."""
        self._queue.append({"name": task_name, "data": payload})

    def process_next_task(self) -> str | None:
        """Process earliest arrival first (FIFO) - O(1) time."""
        if not self._queue:
            return None
        task = self._queue.popleft()
        return f"Completed {task['name']}"

dispatcher = TaskDispatcher()
dispatcher.submit_task("WelcomeEmail", {"user": "Alice"})
dispatcher.submit_task("PasswordReset", {"user": "Bob"})

# Alice was submitted first, so Alice is processed first:
assert dispatcher.process_next_task() == "Completed WelcomeEmail"
assert dispatcher.process_next_task() == "Completed PasswordReset"`,
          caption: 'FIFO task dispatcher implementation with collections.deque.',
        },
      ],
    },
  ],

  workedExample: {
    id: 'ex-cm061-l03-html-tag-validator',
    title: 'Validating HTML Tag Nesting with a Stack',
    context: 'A markdown parser needs to verify that custom HTML tags are properly nested.',
    scenario: 'Given a list of tags ["<div>", "<p>", "</p>", "</div>"], verify whether tags are closed in valid LIFO order.',
    steps: [
      {
        stepNumber: 1,
        title: 'Initialize Stack',
        action: 'stack = []',
        explanation: 'We track open tags so the most recent open tag is on top.',
        codeOrStructure: 'stack = []',
        expectedOutcome: 'Empty stack initialized',
      },
      {
        stepNumber: 2,
        title: 'Process Opening Tags',
        action: 'Read "<div>", then "<p>"',
        explanation: 'Both are opening tags. Push them onto the stack. Stack is now ["div", "p"].',
        codeOrStructure: 'stack.append("div"); stack.append("p")',
        expectedOutcome: 'Stack has ["div", "p"]',
      },
      {
        stepNumber: 3,
        title: 'Process Closing Tag "</p>"',
        action: 'Pop from stack and verify match',
        explanation: 'Tag "</p>" expects top of stack to be "p". stack.pop() returns "p" -> MATCH. Stack is now ["div"].',
        codeOrStructure: 'expected = stack.pop(); assert expected == "p"',
        expectedOutcome: '"p" tag matched and closed',
      },
      {
        stepNumber: 4,
        title: 'Process Closing Tag "</div>"',
        action: 'Pop from stack and verify match',
        explanation: 'Tag "</div>" expects top of stack to be "div". stack.pop() returns "div" -> MATCH. Stack is now empty.',
        codeOrStructure: 'expected = stack.pop(); assert expected == "div"',
        expectedOutcome: 'Stack is empty -> Document is valid!',
      },
    ],
    takeaway: 'Stacks naturally model nested document structures and closing tag symmetry.',
  },

  misconceptions: [
    {
      id: 'misc-cm061-l03-count-is-enough',
      misconception: 'To check if brackets are balanced, you can just count the number of "(" and ")". If the counts are equal, it is valid.',
      reality: 'Counting ignores ordering and interleaving! In ")(" or "([)]", the counts of openers and closers are equal, but both strings are completely invalid!',
      whyItMatters: 'A counter cannot verify nested LIFO symmetry; only a stack tracks which specific bracket was opened most recently.',
    },
    {
      id: 'misc-cm061-l03-queue-for-undo',
      misconception: 'Queues can be used for Undo features.',
      reality: 'If you use a FIFO queue for Undo, clicking Undo will undo the action you took 2 hours ago when you first opened the app, rather than the typing you did 2 seconds ago! Undo must always be LIFO (stack).',
      whyItMatters: 'Always map user mental models (most recent vs earliest) to the correct structure.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm061-l03',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Failures in Bracket Validation',
    prompt:
      'We run the `is_valid_brackets` algorithm on the input string `"(()"`. At what step and why does the algorithm determine that this string is invalid?',
    options: [
      {
        id: 'opt-a',
        text: 'It fails inside the loop on the first character because `(` is an invalid bracket.',
        isCorrect: false,
        explanation: 'Incorrect: `(` is a standard valid opening bracket.',
      },
      {
        id: 'opt-b',
        text: 'It fails inside the loop on the third character because `)` causes a stack underflow.',
        isCorrect: false,
        explanation: 'Incorrect: The stack has two `(`s when `)` is reached, so `stack.pop()` succeeds without underflow.',
      },
      {
        id: 'opt-c',
        text: 'It processes all characters without error, but fails the final check `len(stack) == 0` because one unclosed `(` remains on the stack.',
        isCorrect: true,
        explanation:
          'Correct! The algorithm pushes `(`, pushes `(`, then pops one `(` when encountering `)`. When the loop finishes, the stack still contains `["("]`. Because `len(stack) == 1 != 0`, the function correctly returns `False`!',
      },
      {
        id: 'opt-d',
        text: 'It returns `True` because there is at least one matching pair.',
        isCorrect: false,
        explanation: 'Incorrect: An unbalanced string containing an unclosed bracket must evaluate to `False`.',
      },
    ],
    hint: 'Trace the stack: push "(", push "(", pop "(". What is left on the stack at the end of the string?',
    evidenceNote: 'Verifies ability to trace final stack state and detect unclosed opening bracket anomalies.',
    version: '1.0.0',
    answerKeyRevision: 'cm061l03-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm061-l03',
    title: 'Independent Practice: Implementing a Call Center Waitlist with FIFO Queue',
    scenario:
      'You are building a customer support dispatch system for an airline. Callers are placed in a waitlist in the order they call. Support agents answer callers on a First-Come, First-Served basis. If a caller hangs up before being answered, they are removed from the waitlist.',
    prompt:
      'Which data structure and method combination correctly implements this call center waitlist with optimal time complexity?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Use `collections.deque`: Add incoming calls with `queue.append(caller_id)` in $O(1)$ time, and answer the next caller with `queue.popleft()` in $O(1)$ time.',
        isCorrect: true,
        explanation:
          'Correct! A FIFO queue guarantees callers are served fairly in the exact order they arrived (first-come, first-served), and `collections.deque` provides guaranteed $O(1)$ constant time for both enqueue (`append`) and dequeue (`popleft`).',
      },
      {
        id: 'p-opt-b',
        text: 'Use a Python `list` as a LIFO stack: Add callers with `stack.append(caller_id)` and answer with `stack.pop()`.',
        isCorrect: false,
        explanation: 'Incorrect: LIFO stack means the person who just called 1 second ago gets answered immediately, while the person who has been waiting on hold for 40 minutes NEVER gets answered!',
      },
      {
        id: 'p-opt-c',
        text: 'Use a Python `list`: Add callers with `list.append(caller_id)` and answer with `list.pop(0)`.',
        isCorrect: false,
        explanation: 'Incorrect: While FIFO, `list.pop(0)` is $O(N)$ linear time and will degrade call center performance under high volume.',
      },
      {
        id: 'p-opt-d',
        text: 'Use a Python `set` to store callers.',
        isCorrect: false,
        explanation: 'Incorrect: A set is completely unordered and cannot preserve order of arrival.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Selects FIFO queue semantics for first-come, first-served customer service.',
        'Uses collections.deque to achieve O(1) constant-time enqueue and dequeue operations.',
        'Explains why LIFO stacks and unordered sets are inappropriate for fair queuing.',
      ],
      evidenceMethod: 'Data structure selection and behavioral access pattern evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of applying FIFO queues to solve fair scheduling and waiting line problems.',
  },

  recap: {
    summaryPoints: [
      'Use a Stack (LIFO) for nested symmetry, bracket validation, and reversals.',
      'Use a Queue (FIFO) for order of arrival, task dispatching, and level exploration.',
      'Counting brackets is insufficient; only a stack verifies nested ordering.',
      'Always check the final stack state (len(stack) == 0) to detect unclosed opening brackets.',
    ],
    deliberatePracticePrompt:
      'Write a function that uses a Stack to evaluate a Reverse Polish Notation (Postfix) expression like ["2", "1", "+", "3", "*"] -> (2 + 1) * 3 = 9.',
    nextSuggestedOutcome: {
      id: 'CM-065-L01',
      title: 'Choose a plausible greedy ordering',
      status: 'Planned Outcome',
    },
  },
}
