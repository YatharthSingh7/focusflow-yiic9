// Pre-loaded realistic sample data for Class 12 & JEE / University CS students

export const INITIAL_TOPICS = [
  {
    id: 'cs-dp',
    subject: 'Computer Science',
    title: 'Dynamic Programming Basics',
    confidence: 38,
    priorityTag: 'Weak Topic',
    duration: 25,
    completedToday: false,
    questions: [
      {
        id: 'cs-q1',
        question: 'What is the fundamental architectural difference between memoization and tabulation in dynamic programming?',
        options: [
          'Tabulation is top-down recursion; memoization is strictly iterative with stacks',
          'Memoization is top-down recursion with lookup caching; tabulation is bottom-up iterative table-filling',
          'Memoization uses O(1) auxiliary space, whereas tabulation always requires O(N²)',
          'Tabulation cannot solve overlapping subproblems, only non-overlapping subproblems'
        ],
        correctIndex: 1,
        explanation: 'Memoization intercepts recursive calls by caching previously computed returns (top-down). Tabulation avoids recursion overhead by iteratively computing base cases first into an array or DP table (bottom-up).'
      },
      {
        id: 'cs-q2',
        question: 'Which condition is strictly mandatory for dynamic programming to yield an optimal global solution?',
        options: [
          'The problem must satisfy the greedy choice property at every step',
          'The problem must exhibit optimal substructure and overlapping subproblems',
          'The recurrence relation must have strictly linear time complexity O(N)',
          'The state transition graph must contain directed cycles'
        ],
        correctIndex: 1,
        explanation: 'Dynamic Programming applies when an optimal solution to the overall problem incorporates optimal solutions to its subproblems (optimal substructure) and the same subproblems are solved repeatedly (overlapping subproblems).'
      }
    ]
  },
  {
    id: 'phy-gauss',
    subject: 'Physics',
    title: "Electrostatics & Gauss's Law",
    confidence: 45,
    priorityTag: 'High Priority',
    duration: 25,
    completedToday: false,
    questions: [
      {
        id: 'phy-q1',
        question: 'According to Gauss’s Law, what is the net electric flux Φ_E through a closed Gaussian surface enclosing zero net charge?',
        options: [
          'It is infinite if an external charge is positioned right outside the surface',
          'It depends inversely on the dielectric constant of the exterior medium',
          'Strictly zero, because every external field line entering the surface must also exit it',
          'Equal to the surface area multiplied by the average external potential'
        ],
        correctIndex: 2,
        explanation: 'By Gauss’s Law: Φ_E = ∮ E · dA = Q_enclosed / ε₀. If Q_enclosed = 0, the net flux is strictly zero, even in the presence of strong external electric fields.'
      },
      {
        id: 'phy-q2',
        question: 'What is the electrostatic field E at any point inside the cavity of a charged hollow conducting sphere in electrostatic equilibrium?',
        options: [
          'Increases linearly with distance r from the geometric center',
          'E = 0 everywhere inside the conducting shell cavity',
          'E = k · Q / r² where Q is the total surface charge',
          'Oscillates sinusoidally with the dielectric frequency'
        ],
        correctIndex: 1,
        explanation: 'In electrostatic equilibrium, excess charges distribute exclusively over the outer conductor boundary. Constructing any concentric Gaussian surface inside the cavity encloses zero charge, yielding E = 0 everywhere within.'
      }
    ]
  },
  {
    id: 'math-integration',
    subject: 'Mathematics',
    title: 'Definite Integration Properties',
    confidence: 68,
    priorityTag: 'Completed Today',
    duration: 25,
    completedToday: true,
    questions: [
      {
        id: 'math-q1',
        question: 'What is the evaluated result of ∫_{-a}^{a} f(x) dx when f(x) is an odd function (f(-x) = -f(x))?',
        options: [
          '2 · ∫_{0}^{a} f(x) dx',
          '0',
          'a · f(a) - (-a) · f(-a)',
          'f(0) / 2'
        ],
        correctIndex: 1,
        explanation: 'By reflection property: ∫_{-a}^{a} f(x) dx = ∫_{0}^{a} [f(x) + f(-x)] dx. For odd functions f(-x) = -f(x), the integrand f(x) - f(x) = 0 identically, yielding 0.'
      },
      {
        id: 'math-q2',
        question: 'According to King’s Property of definite integrals, ∫_{a}^{b} f(x) dx is identically equal to which expression?',
        options: [
          '∫_{a}^{b} f(a + b - x) dx',
          '∫_{a}^{b} [f(b) - f(a)] dx',
          '1/2 · ∫_{a}^{b} f(x / 2) dx',
          '∫_{0}^{b - a} f(x + a) dx'
        ],
        correctIndex: 0,
        explanation: 'King’s Property states ∫_{a}^{b} f(x) dx = ∫_{a}^{b} f(a + b - x) dx. It is proven by substituting u = a + b - x, du = -dx, and inverting the integration limits.'
      }
    ]
  }
];

export const SUBJECT_PRESETS = {
  'Computer Science': [
    {
      title: 'Graph Traversal (BFS & DFS)',
      q1: 'What is the time complexity of BFS on a graph represented as an adjacency list with V vertices and E edges?',
      opts1: ['O(V · E)', 'O(V + E)', 'O(V²)', 'O(log V)'],
      ans1: 1,
      exp1: 'Each vertex is enqueued/dequeued at most once (O(V)) and every outgoing edge is examined once for directed or twice for undirected (O(E)), summing to O(V + E).'
    },
    {
      title: 'Binary Search Trees & Balancing',
      q1: 'In an AVL tree, what is the maximum allowed difference between heights of left and right subtrees of any node?',
      opts1: ['0', '1', '2', 'log₂(N)'],
      ans1: 1,
      exp1: 'An AVL tree enforces a strict balance factor ∈ {-1, 0, 1}. Any balance factor magnitude ≥ 2 triggers single or double rotation.'
    }
  ],
  'Physics': [
    {
      title: 'Rotational Dynamics & Moment of Inertia',
      q1: 'According to the Parallel Axis Theorem, what is the moment of inertia I about an axis parallel to a central axis?',
      opts1: ['I = I_cm - M·d²', 'I = I_cm + M·d²', 'I = (I_cm · d) / M', 'I = 2·I_cm + M·d'],
      ans1: 1,
      exp1: 'Parallel Axis Theorem: I = I_cm + M·d², where I_cm is moment of inertia through the center of mass and d is perpendicular separation.'
    },
    {
      title: 'Simple Harmonic Motion & Resonance',
      q1: 'In an undamped simple harmonic oscillator, at which point is kinetic energy at its absolute maximum?',
      opts1: ['At maximum displacement x = +A', 'At the equilibrium position x = 0', 'At x = A / √2', 'At maximum acceleration points'],
      ans1: 1,
      exp1: 'At the equilibrium position x = 0, potential energy is minimal (zero reference), and by conservation of mechanical energy, velocity and kinetic energy are maximal.'
    }
  ],
  'Mathematics': [
    {
      title: 'Matrices & Determinants Properties',
      q1: 'If A is an n × n square invertible matrix, what is det(k · A) in terms of det(A)?',
      opts1: ['k · det(A)', 'kⁿ · det(A)', 'n · k · det(A)', 'det(A) / k'],
      ans1: 1,
      exp1: 'Multiplying an n × n matrix by scalar k multiplies each of its n rows by k, so det(k · A) = kⁿ · det(A).'
    },
    {
      title: 'Vectors & 3D Geometry Lines',
      q1: 'What is the condition for two 3D vectors a and b to be strictly orthogonal (perpendicular)?',
      opts1: ['a × b = 0', 'a · b = 0', '|a| = |b|', 'a · b = 1'],
      ans1: 1,
      exp1: 'Since a · b = |a||b| cos(θ), when θ = 90°, cos(90°) = 0, making the scalar dot product identically zero.'
    }
  ]
};

export const STORAGE_KEYS = {
  TOPICS: 'focusflow_topics_v1',
  SPRINTS_COUNT: 'focusflow_sprints_v1',
  STREAK_DAYS: 'focusflow_streak_v1',
  LAST_ACTIVE_DATE: 'focusflow_last_date_v1'
};
