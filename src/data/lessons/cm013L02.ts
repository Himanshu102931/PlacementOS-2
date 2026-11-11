import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM013_L02: LessonDefinition = {
  metadata: {
    id: 'CM-013-L02',
    moduleId: 'CM-013',
    moduleTitle: 'Data descriptions',
    competencyId: 'MATH-05',
    competencyTitle: 'Compute descriptive statistics, interpret data distributions, and evaluate spread',
    title: 'Recognizing Outliers and Distribution Shape in Charts',
    family: 'Math',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-013-L01',
        title: 'Calculating Mean, Median, Mode, and Measures of Spread',
        status: 'satisfied',
        detail: 'Assumes understanding of mean, median, quartiles, and IQR.',
      },
    ],
    learningObjectives: [
      'Classify distribution shapes from histograms and density curves: symmetric (bell-shaped), right-skewed (positively skewed), and left-skewed (negatively skewed).',
      'Predict the relative positions of mean, median, and mode based on distribution skewness.',
      'Apply Tukey’s $1.5 \\times \\text{IQR}$ rule to mathematically detect lower and upper outlier fences.',
      'Interpret boxplots (box-and-whisker plots), reading whiskers, quartiles, and outlier markers.',
      'Distinguish measurement errors (sensor glitch, bad input) from genuine rare real-world phenomena (traffic spikes, tail latency).',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm013l02-v2',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-013-L02',
      sourceDocumentRef: 'docs/research-baseline/02_SPECIFICATIONS/data/CURRICULUM_427_LEAF_OUTLINES.csv',
      authoringMethod: 'structured_manual',
      license: 'CC-BY-4.0 (Original Educational Material)',
      rightsAttribution: 'PlacementOS Curriculum Working Group',
    },
    lastReviewed: '2026-11-05',
    author: 'PlacementOS Curriculum Working Group',
    license: 'CC-BY-4.0 (Original Educational Material)',
    references: [
      {
        title: 'Tukey, John W.: Exploratory Data Analysis (Chapter 2: Boxplots & Fences)',
        url: 'https://archive.org/details/exploratorydataa00tuke',
        note: 'The original mathematical specification of 1.5 * IQR outlier detection.',
      },
      {
        title: 'Wickham, H., & Grolemund, G.: R for Data Science (Exploratory Data Analysis)',
        url: 'https://r4ds.had.co.nz/',
        note: 'Modern principles for visualizing distributions, histograms, and skewness.',
      },
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Data Visualization and Telemetry Analysis',
        url: 'https://csed.acm.org/',
        note: 'Visualizing systems metrics, tails, and service level indicators in software engineering.',
      },
    ],
  },

  epigraph: {
    quote: 'The tail wags the mean: where the tail stretches, the mean follows like an obedient shadow.',
    citation: 'Exploratory Data Analysis Maxim',
  },

  why: {
    context:
      'Looking at a table of 10,000 numbers is impossible for the human brain. Plotting data as a histogram or boxplot reveals its shape: is it balanced like a bell, or does it have a long tail dragging to one side? Understanding distribution shape tells you whether the mean is trustworthy or completely misleading.',
    importance:
      'In web engineering, API latency is almost always right-skewed: most requests finish in 15 ms, but database locks cause a long tail stretching to 5,000 ms. If you don\'t recognize skewness, you will misjudge the performance of your systems.',
    successCriteria: [
      'Identify whether a chart is right-skewed, left-skewed, or symmetric.',
      'State whether Mean > Median, Mean < Median, or Mean ≈ Median based on distribution shape.',
      'Calculate Tukey’s outlier fences: $Q_1 - 1.5 \\times \\text{IQR}$ and $Q_3 + 1.5 \\times \\text{IQR}$.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Quartiles ($Q_1, Q_3$) and Interquartile Range (IQR) from CM-013-L01.',
      'Basic ability to read bar charts and histograms.',
    ],
    reassurance:
      'We use simple visual diagrams and clear rules of thumb. You will learn to diagnose the health of a dataset in seconds by glancing at its shape.',
  },

  sections: [
    {
      id: 'sec-distribution-shapes',
      title: '1. Distribution Shapes: Symmetric, Right-Skewed, and Left-Skewed',
      lead: 'The shape of a distribution describes how data points cluster and where the tails extend.',
      paragraphs: [
        'When data is plotted on a histogram (values on the horizontal axis, frequency on the vertical axis), it forms one of three classic shapes:',
        '1. **Symmetric (Bell-Shaped / Normal)**:\n   • The left and right halves are mirror images.\n   • The peak sits in the exact center.\n   • **Relationship**: $\\text{Mean} \\approx \\text{Median} \\approx \\text{Mode}$.\n   *Examples*: Heights of adult populations, manufacturing tolerances, thermal noise.',
        '2. **Right-Skewed (Positively Skewed)**:\n   • The bulk of data clusters on the left (low values), while a long tail stretches to the **right** toward high values.\n   • Because the mean is sensitive to extreme values, the high tail pulls the mean to the right.\n   • **Relationship**: $\\text{Mean} > \\text{Median} > \\text{Mode}$.\n   *Examples*: Server response latency, income distributions, webpage file sizes.',
        '3. **Left-Skewed (Negatively Skewed)**:\n   • The bulk of data clusters on the right (high values), while a long tail stretches to the **left** toward low values.\n   • The low tail pulls the mean down to the left.\n   • **Relationship**: $\\text{Mean} < \\text{Median} < \\text{Mode}$.\n   *Examples*: Age of retirement, scores on an easy exam where most students get 90+.',
      ],
      keyTerms: [
        {
          term: 'Skewness',
          definition: 'A measure of the asymmetry of a probability distribution or dataset about its mean.',
        },
        {
          term: 'Right-Skewed (Positive Skew)',
          definition: 'A distribution with a long tail extending toward higher positive values; Mean > Median.',
        },
        {
          term: 'Left-Skewed (Negative Skew)',
          definition: 'A distribution with a long tail extending toward lower negative values; Mean < Median.',
        },
      ],
      callout: {
        type: 'tip',
        title: 'Memory Trick: The Direction of the Tail',
        content:
          'Skewness is named after the direction of the **tail**, not the peak! If the long skinny tail points to the RIGHT (toward positive infinity), it is right-skewed. The mean always follows the tail.',
      },
    },
    {
      id: 'sec-tukey-fences',
      title: '2. Tukey’s 1.5 × IQR Rule for Outlier Detection',
      lead: 'An outlier is a data point located outside the fence defined by 1.5 times the IQR.',
      paragraphs: [
        'How do we mathematically decide if a number is an outlier rather than just a normal extreme value? Statistician John Tukey established standard **fencing rules** based on the Interquartile Range ($\\text{IQR} = Q_3 - Q_1$):',
        '1. **Inner Fences ($1.5 \\times \\text{IQR}$ — Mild / Standard Outliers)**:\n   • Lower Inner Fence = $Q_1 - 1.5 \\times \\text{IQR}$\n   • Upper Inner Fence = $Q_3 + 1.5 \\times \\text{IQR}$\n   Any data point outside the inner fences is classified as a statistical outlier (or mild outlier). In standard software boxplots, whiskers extend to the furthest observations within these inner fences.',
        '2. **Outer Fences ($3.0 \\times \\text{IQR}$ — Extreme Outliers)**:\n   • Lower Outer Fence = $Q_1 - 3.0 \\times \\text{IQR}$\n   • Upper Outer Fence = $Q_3 + 3.0 \\times \\text{IQR}$\n   Any data point outside the outer fences is classified as an **extreme outlier** (or "far out" observation). Extreme outliers often signal sensor malfunction, corrupted records, or severe operational anomalies.',
        '**Quartile Convention Note**: When calculating quartiles for small discrete samples, statistical packages follow slightly different conventions. PlacementOS follows the standard textbook convention (Tukey’s hinges / Moore-McCabe exclusive median split): when $n$ is odd, the median is excluded from both halves, and $Q_1$ and $Q_3$ are the medians of the lower and upper halves respectively. Other software (such as Excel `QUARTILE.INC` or R Type 7) may use continuous interpolation yielding slightly different decimal values for small $n$.',
      ],
      keyTerms: [
        {
          term: 'Outlier',
          definition: 'An observation that lies an abnormal distance from other values in a random sample from a population.',
        },
        {
          term: 'Tukey’s Inner Fences',
          definition: 'Cutoff thresholds defined as Q1 - 1.5*IQR and Q3 + 1.5*IQR used to identify standard/mild outliers.',
        },
        {
          term: 'Tukey’s Outer Fences',
          definition: 'Cutoff thresholds defined as Q1 - 3.0*IQR and Q3 + 3.0*IQR used to identify extreme outliers.',
        },
      ],
    },
    {
      id: 'sec-boxplots',
      title: '3. Reading Boxplots (Box-and-Whisker Plots)',
      lead: 'A boxplot visualizes the five-number summary and highlights outliers as distinct points.',
      paragraphs: [
        'A boxplot translates the five-number summary into a compact visual:',
        '• **The Central Box**: The left (or bottom) edge is $Q_1$. The right (or top) edge is $Q_3$. The width of the box is the **IQR** (the middle 50% of data).',
        '• **The Center Line**: A line drawn inside the box indicates the **Median** ($Q_2$).',
        '• **The Whiskers**: Lines extend from the box to the smallest and largest data points that fall *inside* the Tukey fences.',
        '• **Outlier Dots**: Any data point located outside the whiskers is plotted individually as a separate dot or asterisk.',
      ],
      keyTerms: [
        {
          term: 'Boxplot (Box-and-Whisker Plot)',
          definition: 'A standardized graphical display showing the minimum, Q1, median, Q3, maximum, and individual outliers.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm013-skew-shapes',
    type: 'ascii-flow',
    title: 'Figure 13.2 — Distribution Shapes and Boxplot Mapping',
    caption:
      'Comparison of Left-Skewed, Symmetric, and Right-Skewed distributions with their corresponding boxplots and mean/median ordering.',
    ariaLabel:
      'Diagram comparing three distribution curves: Left-Skewed (Mean < Median), Symmetric (Mean = Median), Right-Skewed (Mean > Median), each paired with its boxplot.',
    plateLabelEditorial: 'Plate 13.2 — Visual Topography of Skewness and Boxplot Envelopes',
  },

  workedExample: {
    id: 'ex-cm013-fence-calculation',
    title: 'Worked Example: Detecting Network Latency Outliers via Tukey Fences',
    context:
      'A network monitoring tool records nine server response times (in ms): `[10, 12, 14, 15, 16, 18, 20, 22, 50]`.',
    scenario:
      'We calculate the quartiles, find the Tukey fences, and determine whether 50 ms is a formal outlier.',
    steps: [
      {
        stepNumber: 1,
        title: 'Find Quartiles Q1, Median, and Q3',
        action: 'Partition sorted list of n = 9 elements',
        explanation:
          'Sorted: `[10, 12, 14, 15, 16, 18, 20, 22, 50]`.\nMedian (5th element) = 16 ms.\nLower half: `[10, 12, 14, 15]`. Middle is $Q_1 = \\frac{12 + 14}{2} = 13.0$ ms.\nUpper half: `[18, 20, 22, 50]`. Middle is $Q_3 = \\frac{20 + 22}{2} = 21.0$ ms.',
        codeOrStructure: 'Q1 = 13.0 ms | Median = 16.0 ms | Q3 = 21.0 ms',
        expectedOutcome: 'Quartiles established.',
      },
      {
        stepNumber: 2,
        title: 'Calculate IQR and the 1.5x Multiplier',
        action: 'Compute IQR and fence step',
        explanation:
          '$\\text{IQR} = Q_3 - Q_1 = 21.0 - 13.0 = 8.0$ ms.\nStep: $1.5 \\times \\text{IQR} = 1.5 \\times 8.0 = 12.0$ ms.',
        codeOrStructure: 'IQR = 8.0 ms | Step = 12.0 ms',
        expectedOutcome: 'Step = 12.0 ms.',
      },
      {
        stepNumber: 3,
        title: 'Calculate Lower and Upper Fences',
        action: 'Apply boundary formulas',
        explanation:
          'Lower Fence: $Q_1 - 12.0 = 13.0 - 12.0 = 1.0$ ms.\nUpper Fence: $Q_3 + 12.0 = 21.0 + 12.0 = 33.0$ ms.',
        codeOrStructure: 'Lower Fence = 1.0 ms | Upper Fence = 33.0 ms',
        expectedOutcome: 'Fences: [1.0 ms, 33.0 ms].',
      },
      {
        stepNumber: 4,
        title: 'Test Data Points Against Fences',
        action: 'Identify points outside the bounds',
        explanation:
          'The data point `50` ms is strictly greater than the Upper Fence of `33.0` ms ($50 > 33.0$). All other points fall between 1.0 and 33.0 ms.\nTherefore, 50 ms is a confirmed statistical outlier.',
        codeOrStructure: 'Outlier detected: 50 ms',
        expectedOutcome: '50 ms is a formal outlier.',
      },
    ],
    takeaway:
      'Tukey’s fences provide an objective, mathematical cutoff (33.0 ms) that proves 50 ms is an outlier rather than a subjective opinion.',
  },

  misconceptions: [
    {
      id: 'misc-cm013-2-1',
      misconception: 'Outliers should always be automatically deleted from datasets.',
      reality:
        'In computing and science, outliers are frequently the most critical data points! A 5,000 ms outlier in an API latency log represents a real user experiencing a frozen screen or timeout. Automatically deleting outliers conceals critical performance defects.',
      whyItMatters:
        'Deleting outliers blinds engineers to tail latency and security anomalies.',
    },
    {
      id: 'misc-cm013-2-2',
      misconception: 'In a right-skewed distribution, the mean is smaller than the median.',
      reality:
        'In a right-skewed distribution, the long tail extends to the high side. The extreme high numbers pull the mean upward, making Mean > Median. In left-skewed distributions, Mean < Median.',
      whyItMatters:
        'Inverting the mean/median relationship leads to incorrect interpretations of economic and performance data.',
    },
    {
      id: 'misc-cm013-2-3',
      misconception: 'A boxplot whisker always extends to the minimum and maximum data values.',
      reality:
        'Whiskers extend only to the furthest data points that fall *inside* the 1.5 * IQR fences. Any points beyond the fences are plotted as detached outlier dots.',
      whyItMatters:
        'Understanding whisker limits is necessary to read standard engineering telemetry dashboards correctly.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm013-l02',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Skewness and Central Tendency Ordering',
    prompt:
      'A software company analyzes user session durations on their website. The histogram shows a massive peak between 1 and 2 minutes, with a long, thin tail stretching out to 45 minutes.\nWhat is the shape of this distribution, and what is the relative order of the Mean and Median?',
    options: [
      {
        id: 'opt-a',
        text: 'Right-skewed (positively skewed); Mean > Median.',
        isCorrect: true,
        explanation:
          'Correct! The long tail extends to the right (toward larger numbers, up to 45 minutes). The extreme high session lengths pull the arithmetic mean upward, so Mean > Median.',
      },
      {
        id: 'opt-b',
        text: 'Left-skewed (negatively skewed); Mean < Median.',
        isCorrect: false,
        explanation:
          'Incorrect: A left-skewed distribution has a long tail pointing to the left (toward zero or negative values).',
      },
      {
        id: 'opt-c',
        text: 'Symmetric (normal); Mean == Median.',
        isCorrect: false,
        explanation:
          'Incorrect: The distribution is heavily asymmetric with a long tail on one side.',
      },
      {
        id: 'opt-d',
        text: 'Bimodal; Mean is undefined.',
        isCorrect: false,
        explanation:
          'Incorrect: Bimodal distributions have two distinct peaks; this distribution has a single peak and a long right tail.',
      },
    ],
    hint: 'Which direction does the long tail stretch: toward larger numbers (right) or smaller numbers (left)? Which metric gets pulled by the tail?',
    evidenceNote:
      'Formative understanding check. Evaluates classification of distribution skewness and prediction of mean/median ordering.',
  },

  independentPractice: {
    id: 'prac-cm013-l02',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Calculating Outlier Fences for Memory Usage',
    scenario:
      'A telemetry agent records the memory usage (in megabytes) of background worker processes:\n• $Q_1 = 120$ MB\n• $\\text{Median} = 150$ MB\n• $Q_3 = 180$ MB\n\nTwo suspicious worker processes are detected: Process A uses `280` MB, and Process B uses `300` MB.',
    prompt:
      'Compute the Interquartile Range (IQR) and the Upper Inner Fence using Tukey’s $1.5 \\times \\text{IQR}$ rule, and determine which of the two processes (if any) are formal statistical outliers.',
    options: [
      {
        id: 'p-opt-a',
        text: '$\\text{IQR} = 180 - 120 = 60$ MB.\nUpper Fence = $Q_3 + 1.5 \\times \\text{IQR} = 180 + (1.5 \\times 60) = 180 + 90 = 270$ MB.\nBoth Process A (280 MB > 270 MB) and Process B (300 MB > 270 MB) exceed the Upper Fence and are formal statistical outliers.',
        isCorrect: true,
        explanation:
          'Correct! $\\text{IQR} = 180 - 120 = 60$ MB. The upper fence threshold is $180 + 1.5(60) = 180 + 90 = 270$ MB. Because both 280 MB and 300 MB exceed 270 MB, both processes qualify as statistical outliers.',
      },
      {
        id: 'p-opt-b',
        text: '$\\text{IQR} = 60$ MB. Upper Fence = $180 + 60 = 240$ MB. Only Process B is an outlier.',
        isCorrect: false,
        explanation:
          'Incorrect: Tukey’s rule multiplies the IQR by 1.5 ($1.5 \\times 60 = 90$), not 1.0.',
      },
      {
        id: 'p-opt-c',
        text: '$\\text{IQR} = 30$ MB. Upper Fence = 195 MB. Neither is an outlier.',
        isCorrect: false,
        explanation:
          'Incorrect: $\\text{IQR} = Q_3 - Q_1 = 180 - 120 = 60$, not 30.',
      },
      {
        id: 'p-opt-d',
        text: 'Upper Fence = 350 MB. Neither is an outlier because 300 MB is less than 350 MB.',
        isCorrect: false,
        explanation:
          'Incorrect: The upper fence calculation is $180 + 90 = 270$ MB, not 350 MB.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Computes IQR accurately: $Q_3 - Q_1 = 180 - 120 = 60$ MB.',
        'Calculates the 1.5x step: $1.5 \\times 60 = 90$ MB.',
        'Computes Upper Fence accurately: $180 + 90 = 270$ MB.',
        'Classifies both Process A (280 MB) and Process B (300 MB) as outliers exceeding the fence.',
      ],
      evidenceMethod: 'Unfamiliar worked response with Tukey fence calculation rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures application of Tukey’s outlier fences to system telemetry monitoring.',
  },

  recap: {
    summaryPoints: [
      'Symmetric distributions: Mean $\\approx$ Median $\\approx$ Mode.',
      'Right-skewed distributions have a long right tail; Mean > Median.',
      'Left-skewed distributions have a long left tail; Mean < Median.',
      'Tukey’s fences: Lower = $Q_1 - 1.5 \\times \\text{IQR}$; Upper = $Q_3 + 1.5 \\times \\text{IQR}$. Points outside are outliers.',
      'Boxplots visualize the five-number summary and plot individual outliers beyond the whiskers.',
    ],
    deliberatePracticePrompt:
      'Given $Q_1 = 20$ and $Q_3 = 50$, calculate the IQR, Lower Fence, and Upper Fence. Is a value of 100 an outlier?',
    nextSuggestedOutcome: {
      id: 'CM-013-L03',
      title: 'Compare distributions without misleading summary statistics',
      status: 'Planned Outcome',
    },
  },
}
