import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM065_L01: LessonDefinition = {
  metadata: {
    id: 'CM-065-L01',
    moduleId: 'CM-065',
    moduleTitle: 'Greedy design',
    competencyId: 'DSA-11',
    competencyTitle: 'Choose a plausible greedy ordering',
    title: 'Greedy Algorithms: Candidate Orderings, Heuristics, and Counterexample Proving',
    family: 'DSA',
    level: 'Beginner',
    estimatedMinutes: 20,
    estimatedMinutesLabel: '15–20 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-024-L01',
        title: 'Choosing Appropriate Data Structures: Lists, Tuples, Sets, and Dictionaries',
        status: 'satisfied',
        detail: 'Sorting and data structures.',
      },
      {
        id: 'CM-049-L01',
        title: 'Object-Oriented Programming: Abstraction and Encapsulation in Practice',
        status: 'satisfied',
        detail: 'Modeling real-world problems in code.',
      },
    ],
    learningObjectives: [
      'Define a greedy algorithm as one that makes the locally optimal choice at each step with the hope of finding a global optimum.',
      'Formulate plausible candidate greedy orderings (such as earliest start time, shortest duration, or earliest end time in activity selection).',
      'Construct small, decisive counterexamples to prove that an intuitive greedy heuristic fails to produce the global optimum.',
      'Explain the difference between a greedy choice property (which can be proven optimal) and a heuristic approximation.',
      'Solve the Interval Scheduling (Activity Selection) problem using the proven Earliest Finish Time (EFT) greedy ordering in $O(N \\log N)$ time.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm065l01-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-065-L01',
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
        title: 'Kleinberg & Tardos. Algorithm Design (Chapter 4: Greedy Algorithms)',
        url: 'https://www.pearson.com/en-us/subject-catalog/p/algorithm-design/P200000003310',
        note: 'Classic chapter covering interval scheduling, exchange arguments, and greedy counterexample construction.',
      },
      {
        title: 'Cormen, Leiserson, Rivest, Stein (CLRS). Introduction to Algorithms (Chapter 16: Greedy Algorithms)',
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        note: 'Formal mathematical proofs of the greedy choice property and optimal substructure.',
      },
    ],
  },

  epigraph: {
    quote: 'A greedy algorithm is easy to invent, easy to code, and easy to fall in love with—until you find the counterexample that breaks its heart.',
    citation: 'Algorithm Design Maxim',
  },

  why: {
    context:
      'Many optimization problems ask: "What is the maximum number of tasks we can complete?", or "What is the minimum cost to connect a network?". Exhaustively searching all possible subsets takes exponential time ($O(2^N)$). Greedy algorithms propose a shortcut: sort the items by some plausible rule, pick the best item right now, and never look back.',
    importance:
      'The supreme danger of greedy algorithms is that intuitive, common-sense rules often fail completely! A software engineer must never assume a greedy strategy is optimal just because it sounds plausible. You must know how to brainstorm candidate orderings and systematically search for counterexamples.',
    successCriteria: [
      'Propose multiple candidate sorting criteria for an optimization problem.',
      'Construct a counterexample that disproves an incorrect greedy heuristic.',
      'Implement the Interval Scheduling algorithm using Earliest Finish Time.',
      'Recognize when a greedy choice requires dynamic programming instead.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic sorting: sorting pairs/tuples in Python using `sort(key=...)`.',
      'Concept of intervals with `start` and `end` times.',
    ],
    reassurance:
      'You do not need to write formal academic mathematical proofs to master greedy algorithms. The most effective tool is the counterexample: finding a simple 3-item scenario where a strategy fails.',
  },

  sections: [
    {
      id: 'sec-what-is-greedy',
      title: '1. What is a Greedy Algorithm? Local Choices vs. Global Truth',
      lead: 'A greedy algorithm makes the immediate best local choice without considering future consequences.',
      paragraphs: [
        'A **greedy algorithm** builds a solution piece by piece, always choosing the next piece that offers the most immediate benefit (the "local optimum"). It never backtracks or reconsiders past decisions.',
        '**When Greedy Works**:',
        'For certain special problems (like Activity Selection, Dijkstra\'s Shortest Path, Huffman Coding, and Minimum Spanning Trees), the locally optimal choice is mathematically guaranteed to lead to the global optimum. This is called the **Greedy Choice Property**.',
        '**When Greedy Fails**:',
        'For many other problems (like the 0/1 Knapsack problem or the Traveling Salesperson problem), greedy choices are short-sighted and lead directly into traps. Making the best immediate move early leaves you with terrible options later.',
      ],
      keyTerms: [
        {
          term: 'Greedy Choice Property',
          definition: 'A mathematical property of a problem where a global optimum can be reached by making locally optimal choices without backtracking.',
        },
        {
          term: 'Counterexample',
          definition: 'A specific, concrete input example that proves a proposed algorithm produces an incorrect or suboptimal result.',
        },
      ],
    },
    {
      id: 'sec-activity-selection-candidates',
      title: '2. Brainstorming Candidate Orderings: The Activity Selection Problem',
      lead: 'Faced with multiple plausible greedy orderings, we must test each one against potential counterexamples.',
      paragraphs: [
        '**The Problem**: A university has a single lecture hall. Multiple student clubs request to use the hall, each specifying a start time $s_i$ and finish time $f_i$: $[s_i, f_i)$. No two events can overlap. What is the **maximum number of events** you can schedule?',
        'Let us propose four candidate greedy orderings:',
        '1. **Strategy 1: Earliest Start Time**: Pick the event that starts earliest.',
        '   - *Counterexample*: An event runs from 8:00 AM to 10:00 PM $[0, 22)$. If you pick it first because it starts earliest, you block 10 other shorter events from 9:00 AM to 5:00 PM! **FAILS** (Result: 1 event instead of 10).',
        '2. **Strategy 2: Shortest Duration**: Pick the event with the shortest duration $(f_i - s_i)$.',
        '   - *Counterexample*: Event A is $[0, 10)$, Event B is $[9, 11)$ (duration 2), Event C is $[10, 20)$. Event B is shortest (duration 2). If you pick Event B, it conflicts with both A and C! You get 1 event instead of the optimal 2 events (A and C). **FAILS**!',
        '3. **Strategy 3: Fewest Conflicts**: Pick the event that overlaps with the fewest other events.',
        '   - *Counterexample*: While better, subtle 11-interval counterexamples exist where fewest conflicts fails to find the maximum set. **FAILS**!',
        '4. **Strategy 4: Earliest Finish Time (EFT)**: Pick the event that finishes earliest.',
        '   - By picking the event that finishes as early as possible, you leave the **maximum possible remaining time** in the lecture hall for all future events! This greedy choice can be mathematically proven optimal via an **exchange argument**.',
      ],
      codeBlocks: [
        {
          language: 'python',
          code: `# Interval Scheduling Algorithm using Earliest Finish Time (EFT):
def max_scheduled_intervals(intervals: list[tuple[int, int]]) -> list[tuple[int, int]]:
    if not intervals:
        return []

    # 1. Sort intervals by FINISH TIME ascending - O(N log N)
    sorted_intervals = sorted(intervals, key=lambda x: x[1])

    scheduled = [sorted_intervals[0]]
    last_finish_time = sorted_intervals[0][1]

    # 2. Greedily pick the next compatible interval:
    for start, finish in sorted_intervals[1:]:
        if start >= last_finish_time:
            # Compatible: no overlap!
            scheduled.append((start, finish))
            last_finish_time = finish

    return scheduled

# Testing the algorithm:
requests = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11)]
result = max_scheduled_intervals(requests)
print("Optimal Schedule:", result)
# Output: [(1, 4), (5, 7), (8, 11)] -> 3 events! (Provably optimal)`,
          caption: 'Earliest Finish Time interval scheduling algorithm in O(N log N) time.',
        },
      ],
    },
    {
      id: 'sec-counterexample-crafting',
      title: '3. The Craft of Finding Counterexamples',
      lead: 'To disprove a greedy proposal, design a scenario where the greedy choice blocks a superior combination.',
      paragraphs: [
        'When evaluating any new greedy idea, ask yourself these three stress-testing questions:',
        '1. **Can a long interval block multiple short intervals?** (Tests "Earliest Start Time").',
        '2. **Can a centrally located short item block two compatible items on either side?** (Tests "Shortest Duration").',
        '3. **Does picking the local highest-density item trap the algorithm in a corner?** (e.g. In the Coin Change problem, greedy choice using standard US coins [25, 10, 5, 1] works for any amount. But for coins [25, 20, 10, 1], greedy for amount 40 cents chooses 25 + 10 + 1 + 1 + 1 + 1 + 1 = 7 coins, whereas the optimal choice is $20 + 20 = 2$ coins!).',
      ],
      callout: {
        type: 'warning',
        title: 'Coin Change Counterexample',
        content:
          'Greedy coin change is NOT universally optimal! For denominations [25, 20, 10, 1], greedy for 40 cents chooses 25c + 10c + five 1c coins (7 coins total). The optimal answer is two 20c coins (2 coins). Coin change with arbitrary denominations requires Dynamic Programming.',
      },
    },
  ],

  workedExample: {
    id: 'ex-cm065-l01-disprove-heuristic',
    title: 'Disproving a Greedy Heuristic for Interval Scheduling',
    context: 'A student proposes: "Sort by shortest duration first to maximize total intervals scheduled."',
    scenario: 'Construct the smallest possible concrete counterexample that disproves this heuristic.',
    steps: [
      {
        stepNumber: 1,
        title: 'Formulate the heuristic proposal',
        action: 'Rule: Pick intervals with smallest (finish - start)',
        explanation: 'The hypothesis is that smaller intervals take up less space, leaving more room for other intervals.',
        codeOrStructure: 'Candidate: sort by (f_i - s_i) ascending',
        expectedOutcome: 'Hypothesis defined',
      },
      {
        stepNumber: 2,
        title: 'Construct a 3-interval trap',
        action: 'Place a short interval overlapping two longer, non-overlapping intervals',
        explanation: 'Interval A: [1, 5] (duration 4). Interval B: [4, 7] (duration 3). Interval C: [6, 10] (duration 4). Note that A and C do NOT overlap (A ends at 5, C starts at 6).',
        codeOrStructure: 'A=[1, 5], B=[4, 7], C=[6, 10]',
        expectedOutcome: 'Optimal solution can pick both A and C (2 intervals total)',
      },
      {
        stepNumber: 3,
        title: 'Evaluate the greedy heuristic',
        action: 'Apply shortest duration first',
        explanation: 'Interval B has duration 3 (shortest). The greedy heuristic picks B first. Because B spans [4, 7], it conflicts with A ([1, 5]) and C ([6, 10]). Both A and C are blocked! Greedy yields exactly 1 interval.',
        codeOrStructure: 'Greedy picks [B] (count = 1); Optimal picks [A, C] (count = 2)',
        expectedOutcome: 'Heuristic provably disproven by counterexample (1 < 2)',
      },
    ],
    takeaway: 'A short interval that straddles two compatible intervals disproves the shortest-duration greedy heuristic.',
  },

  misconceptions: [
    {
      id: 'misc-cm065-l01-greedy-always-best',
      misconception: 'If a greedy strategy passes 5 test cases, it is proven correct.',
      reality: 'Passing random test cases does NOT prove a greedy algorithm correct. A greedy strategy is only correct if backed by a formal mathematical proof (such as an exchange argument) showing that no counterexample can exist.',
      whyItMatters: 'Relying on intuition and a few green unit tests leads to shipping greedy heuristics that fail on customer edge cases.',
    },
    {
      id: 'misc-cm065-l01-greedy-is-dynamic-programming',
      misconception: 'Greedy and Dynamic Programming are interchangeable.',
      reality: 'Greedy makes one definitive, irreversible choice at each step without exploring alternatives. Dynamic Programming systematically explores and compares all sub-problem combinations, guaranteeing optimality even when greedy fails.',
      whyItMatters: 'When a greedy heuristic is disproven by a counterexample, switch to Dynamic Programming.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm065-l01',
    type: 'multiple-choice',
    title: 'Guided Understanding Check: Identifying Counterexamples to Greedy Orderings',
    prompt:
      'A software engineer proposes the following greedy algorithm to schedule the maximum number of non-overlapping meetings: *"Always pick the meeting that starts earliest (Earliest Start Time)."*\n\nWhich of the following meeting sets provides a decisive **counterexample** proving that this greedy strategy fails?',
    options: [
      {
        id: 'opt-a',
        text: 'Meeting 1: `[1, 2]`, Meeting 2: `[3, 4]`, Meeting 3: `[5, 6]`',
        isCorrect: false,
        explanation: 'Incorrect: Here, Earliest Start Time picks all 3 meetings, which is the optimal result (not a counterexample).',
      },
      {
        id: 'opt-b',
        text: 'Meeting 1: `[0, 10]`, Meeting 2: `[1, 3]`, Meeting 3: `[4, 6]`',
        isCorrect: true,
        explanation:
          'Correct! Earliest Start Time picks Meeting 1 `[0, 10]` because it starts at 0. Because Meeting 1 runs until 10, it conflicts with both Meeting 2 and Meeting 3. Greedy schedules only 1 meeting. But the optimal choice is to pick Meeting 2 and Meeting 3 (2 meetings total)! Since 1 < 2, this is a decisive counterexample.',
      },
      {
        id: 'opt-c',
        text: 'Meeting 1: `[1, 5]`, Meeting 2: `[6, 10]`',
        isCorrect: false,
        explanation: 'Incorrect: Both meetings can be scheduled, producing the optimal count of 2.',
      },
      {
        id: 'opt-d',
        text: 'Meeting 1: `[1, 2]`, Meeting 2: `[1, 2]`',
        isCorrect: false,
        explanation: 'Incorrect: Both start at the same time and only 1 can be chosen regardless of strategy.',
      },
    ],
    hint: 'Look for a scenario where the meeting that starts earliest is very long and blocks multiple shorter meetings.',
    evidenceNote: 'Verifies ability to identify counterexamples that disprove flawed greedy orderings.',
    version: '1.0.0',
    answerKeyRevision: 'cm065l01-rubric-v1',
  },

  independentPractice: {
    id: 'prac-cm065-l01',
    title: 'Independent Practice: Selecting the Provably Optimal Greedy Ordering for Interval Scheduling',
    scenario:
      'You are building a cloud batch processing scheduler. A compute node can run only one batch job at a time. Customers submit jobs with requested time windows: `[(start_1, end_1), (start_2, end_2), ...]`. You must schedule the maximum possible number of jobs without any overlapping runtime.',
    prompt:
      'Which sorting criterion is mathematically proven to produce the global optimal schedule using a greedy strategy in $O(N \\log N)$ time?',
    options: [
      {
        id: 'p-opt-a',
        text: 'Sort all jobs by **Earliest Finish Time** (`end` ascending). Iteratively pick the next job whose `start >= last_job.end`.',
        isCorrect: true,
        explanation:
          'Correct! Sorting by Earliest Finish Time (EFT) leaves the maximum remaining free time for future jobs. This greedy choice property is provably optimal via an exchange argument and runs in $O(N \\log N)$ time.',
      },
      {
        id: 'p-opt-b',
        text: 'Sort all jobs by **Shortest Duration** (`end - start` ascending). Pick the shortest jobs first.',
        isCorrect: false,
        explanation: 'Incorrect: Disproven by counterexample! A short job can straddle two compatible longer jobs, resulting in 1 job instead of 2.',
      },
      {
        id: 'p-opt-c',
        text: 'Sort all jobs by **Earliest Start Time** (`start` ascending). Pick the earliest starting jobs first.',
        isCorrect: false,
        explanation: 'Incorrect: Disproven by counterexample! A very long job starting early blocks multiple shorter jobs.',
      },
      {
        id: 'p-opt-d',
        text: 'Sort all jobs by **Latest Finish Time** (`end` descending).',
        isCorrect: false,
        explanation: 'Incorrect: This prioritizes jobs that run late into the timeline, causing severe blocking.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Selects Earliest Finish Time (EFT) sorting criterion as the provably optimal greedy ordering.',
        'Explains why alternative heuristics (shortest duration, earliest start) fail due to known counterexamples.',
        'Identifies the O(N log N) time complexity dominated by the initial sort.',
      ],
      evidenceMethod: 'Greedy ordering selection and counterexample justification evaluation',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote: 'Verifies mastery of selecting provably optimal greedy orderings and rejecting disproven heuristics.',
  },

  recap: {
    summaryPoints: [
      'A greedy algorithm makes the locally optimal choice at each step without backtracking.',
      'A greedy proposal is only a candidate hypothesis until proven optimal or disproven by a counterexample.',
      'Earliest Start Time and Shortest Duration both FAIL for Interval Scheduling.',
      'Earliest Finish Time (EFT) is provably optimal for Interval Scheduling in O(N log N) time.',
      'When greedy heuristics fail on counterexamples, switch to Dynamic Programming.',
    ],
    deliberatePracticePrompt:
      'Write a small script that tests the Coin Change problem on denominations [25, 20, 10, 1] for amount = 40. Verify that greedy chooses 7 coins while the optimal choice is 2 coins.',
    nextSuggestedOutcome: {
      id: 'CM-065-L02',
      title: 'Prove greedy optimality via exchange argument',
      status: 'Planned Outcome',
    },
  },
}
