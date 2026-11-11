import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM013_L03: LessonDefinition = {
  metadata: {
    id: 'CM-013-L03',
    moduleId: 'CM-013',
    moduleTitle: 'Data descriptions',
    competencyId: 'MATH-05',
    competencyTitle: 'Compute descriptive statistics, interpret data distributions, and evaluate spread',
    title: 'Comparing Distributions Without Misleading Summary Statistics',
    family: 'Math',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'CM-013-L01',
        title: 'Calculating Mean, Median, Mode, and Measures of Spread',
        status: 'satisfied',
        detail: 'Assumes understanding of mean, median, standard deviation, and IQR.',
      },
      {
        id: 'CM-013-L02',
        title: 'Recognizing Outliers and Distribution Shape in Charts',
        status: 'satisfied',
        detail: 'Assumes ability to recognize skewness, bimodal shapes, and boxplots.',
      },
    ],
    learningObjectives: [
      'Explain how identical summary statistics (mean and variance) can mask drastically different underlying distributions (Anscombe’s Quartet).',
      'Identify bimodal and multimodal distributions where a single mean or median fails to represent any real cluster.',
      'Select appropriate summary metric pairs: Mean and Standard Deviation for symmetric data vs. Median and IQR for skewed data.',
      'Evaluate tail latency percentiles (p50, p95, p99) to detect system performance degradation.',
      'Audit comparative data claims in benchmarks and telemetry reports for selective aggregation bias.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm013l03-v1',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-013-L03',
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
        title: 'Anscombe, F. J.: Graphs in Statistical Analysis (The American Statistician, 1973)',
        url: 'https://www.tandfonline.com/doi/abs/10.1080/00031305.1973.10478966',
        note: 'The seminal paper introducing Anscombe’s Quartet demonstrating the necessity of plotting data.',
      },
      {
        title: 'Google Site Reliability Engineering (SRE) Book: Monitoring Distributed Systems',
        url: 'https://sre.google/sre-book/monitoring-distributed-systems/',
        note: 'Why percentiles (p95, p99) are used in production telemetry instead of averages.',
      },
      {
        title: 'Huff, Darrell: How to Lie with Statistics (Classic Epistemology)',
        url: 'https://wwnorton.com/books/How-to-Lie-with-Statistics/',
        note: 'Foundational guide to recognizing deceptive data aggregations and misleading averages.',
      },
    ],
  },

  epigraph: {
    quote: 'Summary statistics are like a swimsuit: what they reveal is suggestive, but what they conceal is vital.',
    citation: 'Aaron Levenstein (Statistical Adage)',
  },

  why: {
    context:
      'Imagine two candidate database architectures, Alpha and Beta. Both report an identical "average latency" of 50 ms. You deploy Alpha, only to discover that 10% of your users experience 5,000 ms timeouts while the rest experience 1 ms. Alpha was bimodal and broken, but the single average hidden in the report made it look identical to Beta. Summary statistics alone can lie.',
    importance:
      'Professional engineers do not rely on raw averages. They inspect distribution shapes, examine percentiles (p50, p95, p99), and pair appropriate spread metrics with central tendencies to make sound architectural decisions.',
    successCriteria: [
      'Explain the core lesson of Anscombe’s Quartet in your own words.',
      'Explain why the mean of a bimodal distribution is a "phantom center" that represents no actual user.',
      'Pair central tendency and spread metrics appropriately based on skewness.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Mean, median, and standard deviation from CM-013-L01.',
      'Skewness and histograms from CM-013-L02.',
    ],
    reassurance:
      'We visualize real-world telemetry comparisons to show why plotting data and using percentiles prevents costly engineering mistakes.',
  },

  sections: [
    {
      id: 'sec-anscombes-quartet',
      title: '1. The Cautionary Tale of Anscombe’s Quartet',
      lead: 'Datasets with identical numerical summaries can have completely different structures.',
      paragraphs: [
        'In 1973, statistician Francis Anscombe constructed four synthetic datasets known as **Anscombe’s Quartet**. All four datasets have exactly 11 data points and share the exact same statistical properties:',
        '• Mean of $X = 9.0$ (identical in all 4)\n• Mean of $Y = 7.50$ (identical in all 4)\n• Sample variance of $X = 11.0$ (identical in all 4)\n• Sample variance of $Y = 4.125$ (identical in all 4)\n• Linear regression line: $Y = 3.0 + 0.5X$ (identical in all 4)',
        'If an engineer inspected only the summary statistics in a spreadsheet, they would conclude all four datasets are virtually identical.',
        'Yet when plotted on a scatter plot:\n• Dataset 1 is a clean, standard linear relationship with normal scatter.\n• Dataset 2 is a smooth, perfect curved parabola (completely non-linear!).\n• Dataset 3 is a straight line with a single vertical outlier pulling the regression line.\n• Dataset 4 is a vertical cluster of points with a single extreme leverage point on the far right.',
        '**The Moral**: Never trust summary statistics alone without visualizing the distribution!',
      ],
      keyTerms: [
        {
          term: 'Anscombe’s Quartet',
          definition: 'Four datasets that have nearly identical descriptive statistics, yet appear completely different when graphed, demonstrating the necessity of data visualization.',
        },
        {
          term: 'Exploratory Data Analysis (EDA)',
          definition: 'An approach to analyzing data sets to summarize their main characteristics, often using visual graphics before applying formal statistical models.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Average Shoe Size of Men and Women',
        content:
          'Suppose a shoe store stocks sizes based on the average customer shoe size of US Men (size 10.5) and US Women (size 8.5). The average of the two groups is size 9.5. If the store only stocks size 9.5 shoes because "that is the average", the store will go bankrupt! Most men find them too small, and most women find them too large. The average is a phantom number that fits almost nobody.',
        limitation:
          'In unimodal bell-shaped distributions, the average fits many individuals. It is specifically in bimodal or multimodal populations that the average fails to represent anyone.',
      },
    },
    {
      id: 'sec-bimodal-phantom-center',
      title: '2. Bimodal Distributions and the "Phantom Center"',
      lead: 'A distribution with two peaks cannot be summarized by a single number.',
      paragraphs: [
        'A **bimodal distribution** has two distinct peaks (local modes). Common examples in computer science include:',
        '• **Cache Hits vs. Cache Misses**: Memory requests that hit a cache return in 1 ms (Peak 1). Requests that miss the cache and read from a remote disk take 100 ms (Peak 2).',
        '• **Global Commute Traffic**: Website traffic spikes at 9:00 AM (morning peak) and 6:00 PM (evening peak).',
        'If you calculate the mean response time for the cache, you get $(1 + 100)/2 \\approx 50$ ms. But **zero requests actually took 50 ms**! Reporting 50 ms describes a "phantom center" that does not exist in reality.',
        'When data is bimodal, you must report the two clusters separately (e.g., "Cache hits: median 1 ms; Cache misses: median 100 ms; Hit ratio: 85%").',
      ],
      keyTerms: [
        {
          term: 'Bimodal Distribution',
          definition: 'A continuous probability distribution or dataset characterized by two distinct peaks (modes).',
        },
        {
          term: 'Phantom Center',
          definition: 'An arithmetic mean or median of a multimodal distribution that falls in a low-frequency valley between peaks, representing virtually no real data points.',
        },
      ],
    },
    {
      id: 'sec-pairing-metrics-percentiles',
      title: '3. Matching Metric Pairs and Tail Percentiles (p50, p95, p99)',
      lead: 'Pair metrics according to distribution shape, and use percentiles for service level telemetry.',
      paragraphs: [
        'To communicate data truthfully without misleading your team, follow the **Metric Pairing Rule**:',
        '• **For Symmetric, Bell-Shaped Data**: Report the **Mean and Standard Deviation** ($\\bar{x} \\pm s$). In a normal distribution, approximately 68% of data falls within $\\pm 1s$, and 95% falls within $\\pm 2s$.',
        '• **For Skewed or Outlier-Prone Data**: Report the **Median and Interquartile Range** (Median & IQR), or the complete Five-Number Summary.',
        '• **In Production Telemetry and SRE**: Report **Percentiles**:\n  - **p50 (Median)**: The experience of the 50th percentile user.\n  - **p95**: 95% of users experience equal or faster performance; 5% suffer worse.\n  - **p99**: The extreme tail representing the slowest 1% of users (often users with huge accounts, complex queries, or edge-case network latency).',
      ],
      keyTerms: [
        {
          term: 'Percentile (p-th percentile)',
          definition: 'The value below which a given percentage p of observations in a group of observations falls (e.g. p95 is the 95th percentile).',
        },
        {
          term: 'Tail Latency',
          definition: 'The small percentage of high-latency response times (p95, p99) that take significantly longer than the typical request.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm013-anscombe-bimodal',
    type: 'ascii-flow',
    title: 'Figure 13.3 — The Danger of Unimodal Summaries on Bimodal Data',
    caption:
      'A bimodal distribution has two peaks at 1ms and 100ms; the mean (50ms) falls in the valley where zero requests exist.',
    ariaLabel:
      'Histogram showing two distinct peaks at 1ms (cache hit) and 100ms (cache miss), with the mean marked at 50ms in the empty valley labeled Phantom Center.',
    plateLabelEditorial: 'Plate 13.3 — Bimodal Distribution Valleys and Tail Latency Envelopes',
  },

  workedExample: {
    id: 'ex-cm013-sla-audit',
    title: 'Worked Example: Auditing a Cloud API Service Level Agreement (SLA)',
    context:
      'A cloud provider claims in their marketing brochure: "Our API delivers an average response time of 30 ms with a standard deviation of 15 ms." A customer benchmark records 1,000 real requests.',
    scenario:
      'The benchmark telemetry produces:\n• p50 (Median) = 15 ms\n• Mean = 45 ms\n• p90 = 25 ms\n• p99 = 2,500 ms (2.5 seconds!)\nWe analyze why the marketing brochure was misleading.',
    steps: [
      {
        stepNumber: 1,
        title: 'Compare p50 (Median) and Mean',
        action: 'Inspect difference between p50 (15 ms) and Mean (45 ms)',
        explanation:
          'Because Mean (45 ms) > Median (15 ms), the distribution is heavily right-skewed with a long tail of slow requests.',
        expectedOutcome: 'Confirmed right-skewed distribution.',
      },
      {
        stepNumber: 2,
        title: 'Evaluate the Tail Latency (p99)',
        action: 'Inspect p99 percentile',
        explanation:
          'While 90% of requests finish in under 25 ms, 1% of requests take 2,500 ms (2.5 full seconds!). In an e-commerce checkout flow handling 100,000 purchases, that 1% tail means 1,000 paying customers experienced a 2.5-second lag.',
        expectedOutcome: '1,000 users suffer severe delays.',
      },
      {
        stepNumber: 3,
        title: 'Identify Why the Average Was Deceptive',
        action: 'Explain why the mean hid the problem',
        explanation:
          'Averaging thousands of 15 ms requests with a few 2,500 ms requests yielded 45 ms. The average made the service look reasonably fast while completely hiding the severe tail latency problem.',
        expectedOutcome: 'Deceptive aggregation identified.',
      },
      {
        stepNumber: 4,
        title: 'Formulate the Truthful Telemetry Report',
        action: 'Report percentiles instead of a single mean',
        explanation:
          'Report: "p50: 15 ms, p90: 25 ms, p99: 2,500 ms. Recommendation: Investigate database lock contention causing 1% tail latency spikes."',
        expectedOutcome: 'Accurate, actionable engineering report produced.',
      },
    ],
    takeaway:
      'A single mean smoothed away the critical 2.5-second latency spikes. Reporting p50, p90, and p99 exposed the real user experience.',
  },

  misconceptions: [
    {
      id: 'misc-cm013-3-1',
      misconception: 'If two datasets have the same mean and standard deviation, their histograms must look the same.',
      reality:
        'Anscombe’s Quartet proves that datasets with identical means and standard deviations can have completely different visual shapes (straight lines, parabolas, clusters with outliers). Always visualize your data.',
      whyItMatters:
        'Relying solely on summary tables blinds developers to nonlinear relationships and data clusters.',
    },
    {
      id: 'misc-cm013-3-2',
      misconception: 'The 99th percentile (p99) only affects 1% of requests, so it is unimportant.',
      reality:
        'A single modern web page makes 50 to 100 API calls in parallel. If each call has a 1% chance of hitting the p99 latency, the probability that the user experiences at least one slow request is $1 - (0.99)^{50} \\approx 39.5\\%$! Tail latency affects a huge portion of users in distributed systems.',
      whyItMatters:
        'Underestimating p99 latency leads to slow, sluggish web applications.',
    },
    {
      id: 'misc-cm013-3-3',
      misconception: 'You should always report the Mean and Standard Deviation for all data.',
      reality:
        'Mean and standard deviation are designed for symmetric, normal distributions. For skewed or outlier-heavy data, you must report Median and IQR (or percentiles) to avoid misleading your audience.',
      whyItMatters:
        'Choosing the wrong summary metrics distorts business decisions and architectural benchmarks.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm013-l03',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Bimodal Telemetry Interpretation',
    prompt:
      'A server engineer measures database query latency and finds that 900 queries take approximately 2 ms (cache hits), while 100 queries take approximately 100 ms (cache misses). The arithmetic mean is approximately 11.8 ms.\nWhy is reporting "Average query latency is 11.8 ms" a misleading summary statistic for this system?',
    options: [
      {
        id: 'opt-a',
        text: 'Because 11.8 ms represents a "phantom center" in the valley between the two peaks; virtually zero queries actually took 11.8 ms. It falsely implies consistent 12 ms performance instead of exposing the fast cache vs slow disk reality.',
        isCorrect: true,
        explanation:
          'Correct! The distribution is bimodal. 90% of requests are blazing fast (2 ms) and 10% are slow (100 ms). An average of 11.8 ms gives a false impression of consistent 12 ms performance when in reality no request ever took that duration.',
      },
      {
        id: 'opt-b',
        text: 'Because the average was calculated incorrectly; the real average is 51 ms.',
        isCorrect: false,
        explanation:
          'Incorrect: The weighted mean is $(900 \\times 2 + 100 \\times 100) / 1000 = (1800 + 10000) / 1000 = 11,800 / 1000 = 11.8$ ms. The math was correct, but the summary metric itself is misleading.',
      },
      {
        id: 'opt-c',
        text: 'Because database queries can never be measured in milliseconds.',
        isCorrect: false,
        explanation:
          'Incorrect: Milliseconds is the standard unit of latency measurement.',
      },
      {
        id: 'opt-d',
        text: 'Because standard deviation was not multiplied by 2.',
        isCorrect: false,
        explanation:
          'Incorrect: The issue is the bimodal nature of the population, not a missing multiplier.',
      },
    ],
    hint: 'How many real queries actually took around 11.8 ms? Does an average capture two distinct peaks?',
    evidenceNote:
      'Formative understanding check. Evaluates recognition of misleading single-metric summaries on bimodal distributions.',
  },

  independentPractice: {
    id: 'prac-cm013-l03',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Selecting Truthful Metric Pairs for Performance Reports',
    scenario:
      'You are presenting an annual engineering performance report for two distinct systems:\n• System A (Internal Clock Sync): Measurements of synchronization drift are symmetric and bell-shaped around 0 microseconds with no outliers.\n• System B (Payment Gateway Processing Time): 95% of payments clear in 150 ms, but 5% of payments undergo manual anti-fraud review taking up to 30,000 ms (heavily right-skewed).',
    prompt:
      'Assign the most truthful, appropriate pair of summary statistics to System A and System B, and justify why using System A’s metric pair on System B would produce a deceptive report.',
    options: [
      {
        id: 'p-opt-a',
        text: 'System A -> Mean and Standard Deviation (appropriate for symmetric bell-shaped data where ±1s and ±2s have standard meaning). System B -> Median and Interquartile Range (or p50/p95/p99 percentiles). Using Mean and Standard Deviation on System B would be deceptive because the 30,000 ms fraud review tail will heavily inflate the mean and explode the standard deviation, obscuring the normal 150 ms user experience while failing to describe the tail accurately.',
        isCorrect: true,
        explanation:
          'Correct! The Metric Pairing Rule dictates Mean ± Std Dev for symmetric distributions (System A) and Median/IQR/Percentiles for skewed distributions (System B). Applying Mean/Std Dev to skewed data creates a meaningless average and massive variance that distorts both the typical experience and the extreme tail.',
      },
      {
        id: 'p-opt-b',
        text: 'System A -> Mode only; System B -> Range only.',
        isCorrect: false,
        explanation:
          'Incorrect: Mode provides zero information about spread, and Range on System B would only report 30,000 ms, telling nothing about typical behavior.',
      },
      {
        id: 'p-opt-c',
        text: 'Both systems should use Mean and Standard Deviation because standard deviation is always superior to IQR regardless of data shape.',
        isCorrect: false,
        explanation:
          'Incorrect: Standard deviation is sensitive to outliers and assumes symmetry; using it on skewed data produces misleading reports.',
      },
      {
        id: 'p-opt-d',
        text: 'System A -> Maximum only; System B -> Minimum only.',
        isCorrect: false,
        explanation:
          'Incorrect: Extrema alone provide zero summary of central tendency or distribution shape.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Selects Mean and Standard Deviation for the symmetric distribution (System A).',
        'Selects Median and IQR / Percentiles for the right-skewed distribution (System B).',
        'Articulates the mathematical distortion caused by applying Mean/Std Dev to heavily skewed tail data.',
      ],
      evidenceMethod: 'Unfamiliar worked response with statistical metric selection justification rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures real-world selection of truthful descriptive metrics and telemetry reporting.',
  },

  recap: {
    summaryPoints: [
      'Anscombe’s Quartet proves that identical summary statistics can hide completely different distribution shapes; always graph your data.',
      'A bimodal distribution has two peaks; reporting a single mean creates a "phantom center" that represents no actual user.',
      'Metric Pairing Rule: Use Mean and Standard Deviation for symmetric data; use Median and IQR (or percentiles) for skewed data.',
      'In production engineering, monitor percentiles (p50, p95, p99) to capture both the typical experience and the extreme tail latency.',
      'Be vigilant against selective aggregation bias in benchmarks and marketing claims.',
    ],
    deliberatePracticePrompt:
      'Think of your daily commute or a frequent web app you use. Is the time it takes symmetric, or is it right-skewed with a long tail of bad days? Why would reporting median commute time be more helpful than the mean?',
    nextSuggestedOutcome: {
      id: 'CM-017-L03',
      title: 'Explain mutability, aliasing and references with examples',
      status: 'Planned Outcome',
    },
  },
}
