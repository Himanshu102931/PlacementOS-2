import type { LessonDefinition } from '../../types/lesson'

export const LESSON_CM013_L01: LessonDefinition = {
  metadata: {
    id: 'CM-013-L01',
    moduleId: 'CM-013',
    moduleTitle: 'Data descriptions',
    competencyId: 'MATH-05',
    competencyTitle: 'Compute descriptive statistics, interpret data distributions, and evaluate spread',
    title: 'Calculating Mean, Median, Mode, and Measures of Spread',
    family: 'Math',
    level: 'Beginner',
    estimatedMinutes: 15,
    estimatedMinutesLabel: '12–15 minutes (estimated)',
    prerequisites: [
      {
        id: 'NONE',
        title: 'Basic arithmetic and numerical ordering',
        status: 'satisfied',
        detail: 'Assumes ability to sum numbers, divide, and sort lists in ascending order.',
      },
    ],
    learningObjectives: [
      'Compute the three measures of central tendency: arithmetic mean ($\\bar{x}$), median, and mode.',
      'Explain the algorithmic difference between odd and even sample sizes when computing the median.',
      'Calculate measures of spread: range, interquartile range (IQR = $Q_3 - Q_1$), and sample variance ($s^2$).',
      'Compute sample standard deviation ($s = \\sqrt{s^2}$) using Bessel’s correction ($n - 1$).',
      'Explain why the median and IQR are resistant (robust) to extreme outliers, while the mean and standard deviation are sensitive.',
    ],
    status: 'READY_FOR_PILOT',
    version: '1.0.0',
    contentRevision: 'm4-a2-cm013l01-v2',
    qaStatus: 'published',
    provenanceDetails: {
      canonicalId: 'CM-013-L01',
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
        title: 'Freedman, D., Pisani, R., & Purves, R.: Statistics (4th Edition, Chapters 3 & 4)',
        url: 'https://wwnorton.com/',
        note: 'The definitive intuitive textbook on descriptive statistics, the average, and standard deviation.',
      },
      {
        title: 'ACM/IEEE CS2023 Curriculum Guidelines: Data Science & Statistics Fundamentals',
        url: 'https://csed.acm.org/',
        note: 'Foundations of exploratory data analysis, spread estimation, and telemetry summarization.',
      },
      {
        title: 'Tukey, John W.: Exploratory Data Analysis (1977)',
        url: 'https://archive.org/details/exploratorydataa00tuke',
        note: 'The landmark work introducing the five-number summary, quartiles, and boxplots.',
      },
    ],
  },

  epigraph: {
    quote: 'Never cross a river just because it has an average depth of four feet.',
    citation: 'Milton Friedman (Statistical Maxim)',
  },

  why: {
    context:
      'When monitoring server response times, measuring user latency, or analyzing employee salaries, summarizing thousands of numbers into a few key metrics is essential. However, relying on a single average without measuring spread or checking the median can lead to disastrous decisions: a server with an "average response time" of 200 ms might be timing out for 10% of users.',
    importance:
      'Descriptive statistics are the bedrock of performance engineering, benchmarking, A/B testing, and data science. Software engineers must know how to compute central tendency and spread correctly and recognize which metric is appropriate for a given dataset.',
    successCriteria: [
      'Accurately calculate the mean, median, mode, range, and IQR for a discrete dataset.',
      'Explain the difference between population variance ($N$) and sample variance ($n - 1$).',
      'Explain why a single extreme value distorts the mean but leaves the median unchanged.',
    ],
  },

  beforeYouBegin: {
    assumedKnowledge: [
      'Basic arithmetic: addition, subtraction, division, square roots.',
      'Sorting a list of numbers from smallest to largest.',
    ],
    reassurance:
      'We use small, friendly datasets (7 to 10 numbers) so you can calculate every step by hand and build complete intuition for the formulas.',
  },

  sections: [
    {
      id: 'sec-central-tendency',
      title: '1. Measures of Central Tendency: Mean, Median, and Mode',
      lead: 'Central tendency identifies the single "center" value that best represents a distribution.',
      paragraphs: [
        'Given a dataset of $n$ numbers $\\{x_1, x_2, \\dots, x_n\\}$:',
        '1. **Arithmetic Mean (Average, $\\bar{x}$)**:\n   Sum all numbers and divide by the count $n$:\n   $$\\bar{x} = \\frac{\\sum_{i=1}^n x_i}{n} = \\frac{x_1 + x_2 + \\dots + x_n}{n}$$\n   The mean is the "balance point" of the data. However, it is **sensitive**: a single massive number pulls the mean toward it.',
        '2. **Median (Middle Value)**:\n   First sort the numbers in ascending order:\n   • If $n$ is **odd**, the median is the exact middle value at position $\\frac{n + 1}{2}$.\n   • If $n$ is **even**, the median is the arithmetic average of the two middle values at positions $\\frac{n}{2}$ and $\\frac{n}{2} + 1$.\n   The median is **robust (resistant)**: it represents the 50th percentile regardless of how extreme the maximum or minimum values are.',
        '3. **Mode (Most Frequent)**:\n   The value that appears with the highest frequency. A dataset can be unimodal (one mode), bimodal (two modes), multimodal, or have no mode if all values appear equally.',
      ],
      keyTerms: [
        {
          term: 'Mean ($\\bar{x}$)',
          definition: 'The sum of all values in a dataset divided by the total number of values.',
        },
        {
          term: 'Median',
          definition: 'The middle value in a sorted dataset, separating the higher half from the lower half.',
        },
        {
          term: 'Mode',
          definition: 'The value or values that appear most frequently in a dataset.',
        },
      ],
      callout: {
        type: 'analogy',
        title: 'Analogy: The Bar Full of Regular Customers',
        content:
          'Suppose ten people are sitting in a local cafe, each earning $50,000 per year. The mean income is $50,000, and the median is $50,000. Now, billionaire tech founder walks into the cafe earning $100,000,000 per year. The mean income instantly skyrockets to over $9,000,000! Yet nobody in the cafe became richer. The median, however, remains exactly $50,000. The median truthfully represents the typical person; the mean was distorted by a single extreme outlier.',
        limitation:
          'While the median is robust to outliers, the mean has valuable algebraic properties that make it easier to manipulate in calculus and formal statistical models.',
      },
    },
    {
      id: 'sec-measures-of-spread',
      title: '2. Measures of Spread: Range, IQR, Variance, and Standard Deviation',
      lead: 'Two datasets can have the exact same mean but drastically different variability.',
      paragraphs: [
        'Consider two servers: Server A has response times of $\\{98, 100, 102\\}$ ms (mean = 100). Server B has response times of $\\{10, 100, 190\\}$ ms (mean = 100). While their means are identical, Server B is erratic and unpredictable. To measure this, we use measures of spread:',
        '1. **Range**: $\\text{Max} - \\text{Min}$. Simple, but completely dominated by extreme values.',
        '2. **Interquartile Range (IQR)**: The spread of the middle 50% of the data. Divide sorted data into four quarters:\n   • $Q_1$ (First Quartile): 25th percentile.\n   • $Q_3$ (Third Quartile): 75th percentile.\n   $$\\text{IQR} = Q_3 - Q_1$$\n   Like the median, IQR is robust against extreme outliers.',
        '3. **Sample Variance ($s^2$)**: The average squared distance of data points from the mean. For a sample of size $n$:\n   $$s^2 = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})^2}{n - 1}$$\n   We divide by $n - 1$ instead of $n$ (Bessel\'s correction) to ensure the sample variance is an unbiased estimator of the true population variance.',
        '4. **Sample Standard Deviation ($s$)**: The square root of variance:\n   $$s = \\sqrt{s^2}$$\n   Standard deviation is expressed in the **exact same units** as the original data (e.g. milliseconds, dollars), making it directly interpretable.',
        '**Quartile Convention Note**: To find $Q_1$ and $Q_3$ for small discrete datasets, PlacementOS uses the standard Moore-McCabe / Tukey exclusive median split convention: when sample size $n$ is odd, the median is excluded from both halves, and $Q_1$ and $Q_3$ are the medians of the lower and upper halves respectively. Other statistical packages (such as Excel `QUARTILE.INC` or R Type 7) use continuous percentile interpolation which can yield slightly different fractional values on small samples.',
      ],
      keyTerms: [
        {
          term: 'Sample Standard Deviation ($s$)',
          definition: 'A measure of the typical distance between data points and the mean, computed as the square root of sample variance.',
        },
        {
          term: 'Interquartile Range (IQR)',
          definition: 'The difference between the third quartile (75th percentile) and the first quartile (25th percentile): IQR = Q3 - Q1.',
        },
        {
          term: 'Bessel’s Correction ($n - 1$)',
          definition: 'Using n - 1 in the sample variance denominator to correct for the inherent downward bias of estimating a population mean from a sample.',
        },
      ],
    },
  ],

  diagram: {
    id: 'dia-cm013-spread-bell',
    type: 'ascii-flow',
    title: 'Figure 13.1 — Five-Number Summary and Dispersion Metrics',
    caption:
      'The five-number summary (Min, Q1, Median, Q3, Max) with IQR measuring the middle 50% spread.',
    ariaLabel:
      'Box plot diagram showing Min, Q1 (25%), Median (50%), Q3 (75%), and Max, highlighting the IQR box spanning from Q1 to Q3.',
    plateLabelEditorial: 'Plate 13.1 — Quartile Boundaries and Measures of Dispersion',
  },

  workedExample: {
    id: 'ex-cm013-complete-stats',
    title: 'Worked Example: Complete Calculation of Mean, Median, IQR, and Standard Deviation',
    context:
      'A software tester records the latency of 7 database queries (in milliseconds): `[40, 42, 45, 45, 48, 50, 80]`.',
    scenario:
      'We compute the Mean, Median, Mode, Range, IQR, and Sample Standard Deviation step by step.',
    steps: [
      {
        stepNumber: 1,
        title: 'Calculate the Arithmetic Mean',
        action: 'Sum values and divide by n = 7',
        explanation:
          'Sum = $40 + 42 + 45 + 45 + 48 + 50 + 80 = 350$.\nMean: $\\bar{x} = \\frac{350}{7} = 50.0$ ms.',
        codeOrStructure: 'Mean: 350 / 7 = 50.0 ms',
        expectedOutcome: 'Mean = 50.0 ms.',
      },
      {
        stepNumber: 2,
        title: 'Find Median and Mode',
        action: 'Locate middle element and most frequent value in sorted list',
        explanation:
          'Sorted: `[40, 42, 45, 45, 48, 50, 80]` ($n = 7$, odd).\nMiddle element is at position $(7 + 1) / 2 = 4$.\n4th element is **45 ms**.\nMode: 45 appears twice (all others appear once). Mode = **45 ms**.',
        codeOrStructure: 'Median: 45 ms | Mode: 45 ms',
        expectedOutcome: 'Median = 45 ms, Mode = 45 ms.',
      },
      {
        stepNumber: 3,
        title: 'Calculate Range and IQR',
        action: 'Find Q1, Q3, and subtract',
        explanation:
          'Range = $80 - 40 = 40$ ms.\nLower half: `[40, 42, 45]`. Middle is $Q_1 = 42$.\nUpper half: `[48, 50, 80]`. Middle is $Q_3 = 50$.\n$\\text{IQR} = Q_3 - Q_1 = 50 - 42 = 8.0$ ms.',
        codeOrStructure: 'Range: 80 - 40 = 40 ms | IQR: 50 - 42 = 8.0 ms',
        expectedOutcome: 'Range = 40 ms, IQR = 8.0 ms.',
      },
      {
        stepNumber: 4,
        title: 'Calculate Sample Variance and Standard Deviation',
        action: 'Compute squared deviations from mean (50.0) and divide by n - 1 = 6',
        explanation:
          'Deviations $(x_i - 50)^2$:\n• $(40 - 50)^2 = (-10)^2 = 100$\n• $(42 - 50)^2 = (-8)^2 = 64$\n• $(45 - 50)^2 = (-5)^2 = 25$\n• $(45 - 50)^2 = (-5)^2 = 25$\n• $(48 - 50)^2 = (-2)^2 = 4$\n• $(50 - 50)^2 = (0)^2 = 0$\n• $(80 - 50)^2 = (30)^2 = 900$\nSum of squared deviations = $100 + 64 + 25 + 25 + 4 + 0 + 900 = 1,118$.\nSample Variance: $s^2 = \\frac{1,118}{7 - 1} = \\frac{1,118}{6} \\approx 186.33$.\nStandard Deviation: $s = \\sqrt{186.33} \\approx 13.65$ ms.',
        codeOrStructure: 's^2 = 1118 / 6 = 186.33 => s = sqrt(186.33) = 13.65 ms',
        expectedOutcome: 'Sample Std Dev = 13.65 ms.',
      },
    ],
    takeaway:
      'Notice how the outlier 80 ms pulled the mean up to 50 ms and inflated the standard deviation to 13.65 ms, while the median (45 ms) and IQR (8 ms) remained tight around the bulk of the queries.',
  },

  misconceptions: [
    {
      id: 'misc-cm013-1-1',
      misconception: 'Standard deviation can be negative if values are below the mean.',
      reality:
        'Standard deviation is the square root of squared distances; it is mathematically impossible for variance or standard deviation to be negative ($s \\ge 0$). A standard deviation of zero occurs only when all numbers in the dataset are identical.',
      whyItMatters:
        'Negative variance indicates an algebraic error in deviation signs.',
    },
    {
      id: 'misc-cm013-1-2',
      misconception: 'The mean is always the best measure of a typical value.',
      reality:
        'The mean is severely skewed by extreme values (such as server latency spikes or wealth distributions). For skewed data, the median is a far more truthful representation of the typical experience.',
      whyItMatters:
        'Reporting mean latency in system Service Level Objectives (SLOs) hides poor performance suffered by users in the 95th and 99th percentiles.',
    },
    {
      id: 'misc-cm013-1-3',
      misconception: 'Sample variance divides by n just like the mean.',
      reality:
        'When working with a sample, dividing by $n - 1$ (Bessel’s correction) is required to correct for the fact that sample spread systematically underestimates population spread.',
      whyItMatters:
        'Dividing by $n$ instead of $n - 1$ produces biased sample variance.',
    },
  ],

  guidedCheck: {
    id: 'chk-cm013-l01',
    type: 'multiple-choice',
    version: '1.0.0',
    answerKeyRevision: '2026-11-05',
    title: 'Guided Understanding Check: Even-Sample Median Calculation',
    prompt:
      'A monitoring tool records the following 6 CPU usage percentages during a benchmark run:\n`[12%, 15%, 18%, 22%, 30%, 35%]`\nWhat is the exact median CPU usage for this sample?',
    options: [
      {
        id: 'opt-a',
        text: '20.0%',
        isCorrect: true,
        explanation:
          'Correct! The dataset has $n = 6$ (even number of elements). When $n$ is even, the median is the arithmetic average of the two middle elements (the 3rd and 4th values in the sorted list). The 3rd value is 18%, and the 4th value is 22%. Median = $\\frac{18 + 22}{2} = \\frac{40}{2} = 20.0%$.',
      },
      {
        id: 'opt-b',
        text: '18.0%',
        isCorrect: false,
        explanation:
          'Incorrect: 18% is only the 3rd element. When $n$ is even, you must take the average of the two middle elements (18 and 22).',
      },
      {
        id: 'opt-c',
        text: '22.0%',
        isCorrect: false,
        explanation:
          'Incorrect: 22% is only the 4th element.',
      },
      {
        id: 'opt-d',
        text: '23.0%',
        isCorrect: false,
        explanation:
          'Incorrect: 23% is the arithmetic mean ((12+15+18+22+30+35)/6 = 132/6 = 22), not the median.',
      },
    ],
    hint: 'Because $n = 6$ is an even number, find the two middle elements (3rd and 4th) and calculate their arithmetic average.',
    evidenceNote:
      'Formative understanding check. Evaluates accurate median calculation for even-sized sample datasets.',
  },

  independentPractice: {
    id: 'prac-cm013-l01',
    version: '1.0.0',
    rubricRevision: '2026-11-05',
    title: 'Independent Practice: Telemetry Outlier Impact on Central Tendency and Spread',
    scenario:
      'An API endpoint has five recorded response times (in ms): `[20, 22, 24, 26, 28]`.\n• Mean = 24.0 ms\n• Median = 24.0 ms\n• IQR = 6.0 ms\n• Std Dev = 3.16 ms\n\nSuddenly, a network glitch causes a 6th request to take `200` ms, resulting in the new dataset: `[20, 22, 24, 26, 28, 200]`.',
    prompt:
      'Calculate the new Mean and new Median of the 6-element dataset, and explain which metric changed drastically versus which metric remained stable.',
    options: [
      {
        id: 'p-opt-a',
        text: 'New Mean = $\\frac{20+22+24+26+28+200}{6} = \\frac{320}{6} \\approx 53.33$ ms.\nNew Median = $\\frac{24 + 26}{2} = 25.0$ ms.\nThe mean more than doubled (from 24 to 53.33 ms) because it incorporates the magnitude of the 200 ms outlier. The median shifted by only 1.0 ms (from 24 to 25 ms) because the median is rank-based and resistant to extreme values.',
        isCorrect: true,
        explanation:
          'Correct! The mean jumped from 24 to 53.33 ms because every number contributes directly to the numerator. The median only moved from 24 to the average of 24 and 26 (25.0 ms). This illustrates why latency SLAs in production systems rely on percentiles and medians rather than averages.',
      },
      {
        id: 'p-opt-b',
        text: 'New Mean = 25.0 ms, New Median = 53.33 ms.',
        isCorrect: false,
        explanation:
          'Incorrect: Mean and median calculations are swapped.',
      },
      {
        id: 'p-opt-c',
        text: 'Both Mean and Median remain exactly 24.0 ms because outliers are automatically ignored by mathematical formulas.',
        isCorrect: false,
        explanation:
          'Incorrect: Outliers are not automatically ignored in standard sample statistics; the mean includes all numbers.',
      },
      {
        id: 'p-opt-d',
        text: 'New Mean = 200.0 ms because the maximum value always replaces the mean.',
        isCorrect: false,
        explanation:
          'Incorrect: The mean sums all values and divides by 6.',
      },
    ],
    rubric: {
      observableCriteria: [
        'Calculates new mean accurately ($320 / 6 \\approx 53.33$ ms).',
        'Calculates new median accurately by averaging 3rd and 4th elements ($24 + 26) / 2 = 25.0$ ms).',
        'Contrasts the sensitivity of the mean with the robustness of the median.',
      ],
      evidenceMethod: 'Unfamiliar worked response with comparative statistical robustness rubric',
      targetDepth: 'INDEPENDENT_PRACTICE (Formative, session-evaluated)',
    },
    evidenceNote:
      'Session-evaluated formative practice. Measures understanding of outlier distortion on mean vs median.',
  },

  recap: {
    summaryPoints: [
      'Mean ($\\bar{x}$) sums all elements and divides by $n$; it is sensitive to extreme outliers.',
      'Median is the middle value of sorted data; it is resistant to extreme outliers.',
      'For even $n$, the median is the average of the two middle elements.',
      'Interquartile Range (IQR = $Q_3 - Q_1$) measures the spread of the central 50% of the data.',
      'Sample Standard Deviation ($s = \\sqrt{s^2}$) uses Bessel’s correction ($n - 1$) and is expressed in the original units of the data.',
    ],
    deliberatePracticePrompt:
      'Take the numbers: 2, 4, 4, 4, 6, 8, 14. Compute the Mean, Median, and Mode by hand. Does the outlier 14 pull the mean above the median?',
    nextSuggestedOutcome: {
      id: 'CM-013-L02',
      title: 'Recognize outliers and distribution shape in charts',
      status: 'Planned Outcome',
    },
  },
}
