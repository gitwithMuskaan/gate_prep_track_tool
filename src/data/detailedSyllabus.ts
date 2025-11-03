export interface SyllabusSubsection {
  id: string;
  title: string;
  subtopics: string[];
}

export interface SyllabusSection {
  id: string;
  title: string;
  subtopics: string[] | SyllabusSubsection[];
}

export interface DetailedSubject {
  id: string;
  name: string;
  sections: SyllabusSection[];
}

export interface DetailedSyllabus {
  gateCS: DetailedSubject[];
  gateDA: DetailedSubject[];
}

// GATE CS Detailed Syllabus
export const GATE_CS_DETAILED_SYLLABUS: DetailedSubject[] = [
  {
    id: 'cs-eng-math',
    name: 'Engineering Mathematics',
    sections: [
      {
        id: 'linear-algebra',
        title: 'Linear Algebra',
        subtopics: [
          {
            id: 'intro-foundations',
            title: 'Introduction & Foundations',
            subtopics: [
              'Motivation for Linear Algebra',
              'Applications in GATE & Interviews',
              'Linear Independence & Dependence',
              'Filling the Space (Span, Basis, Dimension)',
              'Matrix–Vector Multiplication & Linear Combinations'
            ]
          },
          {
            id: 'systems-equations',
            title: 'Systems of Linear Equations',
            subtopics: [
              'Writing as Ax=b and Geometric Interpretation',
              'Matrix–Matrix Multiplication',
              'Echelon Form & Pivot Columns',
              'Gaussian Elimination',
              'Rank, Nullity & Rank–Nullity Theorem',
              'Conditions for Unique / Infinite / No Solutions',
              'Row Reduced Echelon Form'
            ]
          },
          {
            id: 'determinants-inverse',
            title: 'Determinants & Matrix Inverse',
            subtopics: [
              'Properties of Determinants',
              'Inverse of a Matrix',
              'Cramer\'s Rule'
            ]
          },
          {
            id: 'eigen-concepts',
            title: 'Eigen Concepts',
            subtopics: [
              'Eigenvalues & Eigenvectors',
              'Characteristic Equation',
              'Repeated Eigenvalues & Linear Independence of Eigenvectors',
              'Symmetric Matrices & Special Properties',
              'Rank & Eigenvalues Relationship',
              'Cayley–Hamilton Theorem',
              'Eigenvalues of AB, BA, and Powers of A'
            ]
          },
          {
            id: 'advanced-matrix',
            title: 'Advanced Matrix Topics',
            subtopics: [
              'LU Decomposition',
              'Types of Matrices (Symmetric, Skew, Orthogonal, etc.)'
            ]
          },
          {
            id: 'practice-applications',
            title: 'Practice & Applications',
            subtopics: [
              'Conceptual and Numerical Problems on Linear Dependence/Independence',
              'Solutions of Ax=b',
              'Eigenvalue-based Questions'
            ]
          }
        ]
      },
      {
        id: 'probability',
        title: 'Probability & Statistics',
        subtopics: [
          'Basic Probability Concepts',
          'Conditional Probability',
          'Independent Events',
          'Random Variables',
          'Probability Density Function',
          'Binomial Distribution',
          'Poisson Distribution',
          'Normal Distribution',
          'Exponential Distribution',
          'Uniform Distribution',
          'Expectation and Variance',
          'Central Limit Theorem',
          'Hypothesis Testing',
          'Confidence Intervals'
        ]
      },
      {
        id: 'calculus',
        title: 'Calculus',
        subtopics: [
          'Limits and Continuity',
          'Differentiation',
          'Integration',
          'Definite Integral',
          'Maxima and Minima',
          'Polynomials',
          'Multivariable Calculus',
          'Partial Derivatives',
          'Multiple Integrals',
          'Vector Calculus'
        ]
      }
    ]
  },
  {
    id: 'cs-discrete-math',
    name: 'Discrete Mathematics',
    sections: [
      {
        id: 'combinatorics',
        title: 'Combinatorics',
        subtopics: [
          'Counting Principles',
          'Permutations and Combinations',
          'Balls in Bins',
          'Generating Functions',
          'Modular Arithmetic',
          'Pigeonhole Principle',
          'Recurrence Relations',
          'Summation Techniques'
        ]
      },
      {
        id: 'graph-theory',
        title: 'Graph Theory',
        subtopics: [
          'Graph Basics',
          'Graph Counting',
          'Degree of Graph',
          'Graph Coloring',
          'Graph Connectivity',
          'Graph Isomorphism',
          'Graph Matching',
          'Graph Planarity',
          'Trees and Forests',
          'Spanning Trees',
          'Shortest Path Algorithms',
          'Network Flow'
        ]
      },
      {
        id: 'mathematical-logic',
        title: 'Mathematical Logic',
        subtopics: [
          'Propositional Logic',
          'First Order Logic',
          'Logical Reasoning',
          'Proof Techniques',
          'Mathematical Induction',
          'Strong Induction',
          'Well-Ordering Principle'
        ]
      },
      {
        id: 'set-theory-algebra',
        title: 'Set Theory & Algebra',
        subtopics: [
          'Set Theory',
          'Relations',
          'Functions',
          'Binary Operations',
          'Group Theory',
          'Lattice Theory',
          'Partial Order',
          'Number Theory',
          'Countable & Uncountable Sets',
          'Polynomials'
        ]
      }
    ]
  },
  {
    id: 'cs-ds-algo',
    name: 'Data Structures & Algorithms',
    sections: [
      {
        id: 'data-structures',
        title: 'Data Structures',
        subtopics: [
          'Arrays and Strings',
          'Linked Lists',
          'Stacks and Queues',
          'Trees - Binary Trees',
          'Binary Search Trees',
          'AVL Trees',
          'Heaps - Binary Heaps',
          'Priority Queues',
          'Hash Tables',
          'Graphs - Representation',
          'Graphs - Traversal',
          'Infix/Prefix/Postfix Notation'
        ]
      },
      {
        id: 'algorithms',
        title: 'Algorithms',
        subtopics: [
          'Algorithm Design Techniques',
          'Asymptotic Notation',
          'Time and Space Complexity',
          'Sorting Algorithms',
          'Searching Algorithms',
          'Dynamic Programming',
          'Greedy Algorithms',
          'Graph Algorithms',
          'Shortest Path Algorithms',
          'Minimum Spanning Tree',
          'Strongly Connected Components',
          'Topological Sort',
          'Huffman Coding',
          'Matrix Chain Multiplication'
        ]
      }
    ]
  },
  {
    id: 'cs-os',
    name: 'Operating System',
    sections: [
      {
        id: 'process-management',
        title: 'Process Management',
        subtopics: [
          'Process Concepts',
          'Process Scheduling',
          'Context Switching',
          'Fork System Call',
          'Process Synchronization',
          'Semaphores',
          'Deadlock Prevention, Avoidance, Detection',
          'Resource Allocation',
          'Precedence Graphs'
        ]
      },
      {
        id: 'memory-management',
        title: 'Memory Management',
        subtopics: [
          'Memory Management Concepts',
          'Virtual Memory',
          'Page Replacement',
          'Memory Interfacing',
          'Cache Memory',
          'Memory Hierarchy'
        ]
      },
      {
        id: 'file-systems',
        title: 'File Systems & I/O',
        subtopics: [
          'File System Concepts',
          'Disk Scheduling',
          'Disk Management',
          'I/O Handling',
          'Interrupts',
          'System Calls',
          'Inter-Process Communication',
          'OS Protection',
          'Threads'
        ]
      }
    ]
  },
  {
    id: 'cs-networks',
    name: 'Computer Networks',
    sections: [
      {
        id: 'network-fundamentals',
        title: 'Network Fundamentals',
        subtopics: [
          'Network Layering',
          'OSI Model',
          'TCP/IP Model',
          'Network Protocols',
          'Application Layer Protocols',
          'Transport Layer Protocols',
          'Network Layer Protocols',
          'Data Link Layer Protocols',
          'Physical Layer Concepts'
        ]
      },
      {
        id: 'network-technologies',
        title: 'Network Technologies',
        subtopics: [
          'LAN Technologies',
          'Ethernet',
          'Wireless Networks',
          'Network Switching',
          'Bridges',
          'MAC Protocols',
          'CSMA/CD',
          'Token Ring'
        ]
      },
      {
        id: 'routing-addressing',
        title: 'Routing & Addressing',
        subtopics: [
          'IP Addressing',
          'Subnetting',
          'IP Packets',
          'Routing Algorithms',
          'Distance Vector Routing',
          'Link State Routing',
          'Network Flow',
          'Congestion Control'
        ]
      },
      {
        id: 'data-transmission',
        title: 'Data Transmission',
        subtopics: [
          'Error Detection',
          'CRC Polynomial',
          'Bit Stuffing',
          'Communication Protocols',
          'Sliding Window',
          'Stop and Wait',
          'TCP',
          'UDP',
          'Sockets',
          'Token Bucket'
        ]
      }
    ]
  },
  {
    id: 'cs-dbms',
    name: 'Database Management System',
    sections: [
      {
        id: 'database-design',
        title: 'Database Design',
        subtopics: [
          'Database Concepts',
          'ER Diagrams',
          'Relational Model',
          'Relational Algebra',
          'Relational Calculus',
          'Database Normalization',
          'Functional Dependencies',
          'Multivalued Dependencies',
          'Candidate Keys',
          'Referential Integrity'
        ]
      },
      {
        id: 'sql-queries',
        title: 'SQL & Queries',
        subtopics: [
          'SQL Basics',
          'DDL and DML',
          'Query Optimization',
          'Joins',
          'Natural Joins',
          'Subqueries',
          'Views',
          'Indexing',
          'B-Trees'
        ]
      },
      {
        id: 'transactions',
        title: 'Transactions & Concurrency',
        subtopics: [
          'Transaction Concepts',
          'ACID Properties',
          'Concurrency Control',
          'Conflict Serializable',
          'Locking Protocols',
          'Deadlock Handling',
          'Recovery Techniques'
        ]
      }
    ]
  },
  {
    id: 'cs-compiler',
    name: 'Compiler Design',
    sections: [
      {
        id: 'compilation-phases',
        title: 'Compilation Phases',
        subtopics: [
          'Lexical Analysis',
          'Syntax Analysis',
          'Semantic Analysis',
          'Intermediate Code Generation',
          'Code Optimization',
          'Code Generation',
          'Assembler',
          'Linker',
          'Macros'
        ]
      },
      {
        id: 'parsing',
        title: 'Parsing',
        subtopics: [
          'Grammar Concepts',
          'First and Follow Sets',
          'LR Parsing',
          'Operator Precedence',
          'Syntax Directed Translation',
          'Expression Evaluation'
        ]
      },
      {
        id: 'optimization',
        title: 'Code Optimization',
        subtopics: [
          'Code Optimization Techniques',
          'Live Variable Analysis',
          'Register Allocation',
          'Static Single Assignment',
          'Data Flow Analysis',
          'Loop Optimization'
        ]
      },
      {
        id: 'runtime',
        title: 'Runtime Environment',
        subtopics: [
          'Runtime Environment',
          'Parameter Passing',
          'Variable Scope',
          'Activation Records',
          'Stack Management',
          'Heap Management'
        ]
      }
    ]
  },
  {
    id: 'cs-architecture',
    name: 'Computer Organization & Architecture',
    sections: [
      {
        id: 'instruction-set',
        title: 'Instruction Set Architecture',
        subtopics: [
          'Instruction Format',
          'Addressing Modes',
          'Machine Instructions',
          'CISC & RISC Architecture',
          'Instruction Execution',
          'Data Path Design',
          'Control Unit Design'
        ]
      },
      {
        id: 'memory-systems',
        title: 'Memory Systems',
        subtopics: [
          'Memory Hierarchy',
          'Cache Memory',
          'Virtual Memory',
          'Memory Interfacing',
          'Memory Management',
          'Cache Coherence'
        ]
      },
      {
        id: 'pipelining',
        title: 'Pipelining & Performance',
        subtopics: [
          'Pipelining Concepts',
          'Pipeline Hazards',
          'Data Dependencies',
          'Control Hazards',
          'Pipeline Optimization',
          'Speedup Calculations'
        ]
      },
      {
        id: 'io-systems',
        title: 'I/O Systems',
        subtopics: [
          'I/O Handling',
          'Interrupts',
          'DMA',
          'I/O Controllers',
          'Device Drivers',
          'I/O Performance'
        ]
      }
    ]
  }
];

// GATE DA Detailed Syllabus
export const GATE_DA_DETAILED_SYLLABUS: DetailedSubject[] = [
  {
    id: 'da-math',
    name: 'Mathematics',
    sections: [
      {
        id: 'linear-algebra',
        title: 'Linear Algebra',
        subtopics: [
          'Vector Spaces',
          'Linear Independence',
          'Basis and Dimension',
          'Matrix Operations',
          'Determinants',
          'Eigenvalues and Eigenvectors',
          'Linear Transformations',
          'Orthogonal Matrices',
          'Singular Value Decomposition'
        ]
      },
      {
        id: 'calculus',
        title: 'Calculus',
        subtopics: [
          'Limits and Continuity',
          'Differentiation',
          'Integration',
          'Multivariable Calculus',
          'Partial Derivatives',
          'Multiple Integrals',
          'Vector Calculus',
          'Optimization',
          'Lagrange Multipliers'
        ]
      },
      {
        id: 'probability-statistics',
        title: 'Probability & Statistics',
        subtopics: [
          'Basic Probability',
          'Conditional Probability',
          'Random Variables',
          'Probability Distributions',
          'Descriptive Statistics',
          'Inferential Statistics',
          'Hypothesis Testing',
          'Regression Analysis',
          'ANOVA',
          'Time Series Analysis'
        ]
      },
      {
        id: 'optimization',
        title: 'Optimization',
        subtopics: [
          'Linear Programming',
          'Nonlinear Programming',
          'Convex Optimization',
          'Gradient Descent',
          'Newton\'s Method',
          'Constraint Optimization',
          'Duality Theory'
        ]
      }
    ]
  },
  {
    id: 'da-programming',
    name: 'Programming & Data Structures',
    sections: [
      {
        id: 'c-programming',
        title: 'C Programming',
        subtopics: [
          'Data Types and Variables',
          'Control Structures',
          'Functions',
          'Pointers',
          'Arrays and Strings',
          'Structures and Unions',
          'File Handling',
          'Memory Management',
          'Dynamic Memory Allocation'
        ]
      },
      {
        id: 'data-structures',
        title: 'Data Structures',
        subtopics: [
          'Arrays',
          'Linked Lists',
          'Stacks and Queues',
          'Trees',
          'Binary Trees',
          'Binary Search Trees',
          'AVL Trees',
          'Heaps',
          'Graphs',
          'Hash Tables'
        ]
      },
      {
        id: 'algorithms',
        title: 'Algorithms',
        subtopics: [
          'Sorting Algorithms',
          'Searching Algorithms',
          'Graph Algorithms',
          'Dynamic Programming',
          'Greedy Algorithms',
          'Divide and Conquer',
          'Backtracking',
          'Time and Space Complexity',
          'Algorithm Analysis'
        ]
      },
      {
        id: 'oop',
        title: 'Object-Oriented Programming',
        subtopics: [
          'Classes and Objects',
          'Inheritance',
          'Polymorphism',
          'Encapsulation',
          'Abstraction',
          'Design Patterns',
          'Exception Handling'
        ]
      }
    ]
  },
  {
    id: 'da-dbms',
    name: 'Database Management System',
    sections: [
      {
        id: 'database-concepts',
        title: 'Database Concepts',
        subtopics: [
          'Database Architecture',
          'Data Models',
          'ER Model',
          'Relational Model',
          'Database Design',
          'Normalization',
          'Functional Dependencies',
          'Database Constraints'
        ]
      },
      {
        id: 'sql',
        title: 'SQL',
        subtopics: [
          'DDL and DML',
          'Query Processing',
          'Joins',
          'Subqueries',
          'Views',
          'Indexing',
          'Query Optimization',
          'Stored Procedures',
          'Triggers'
        ]
      },
      {
        id: 'transactions',
        title: 'Transactions',
        subtopics: [
          'Transaction Management',
          'ACID Properties',
          'Concurrency Control',
          'Locking Protocols',
          'Deadlock Handling',
          'Recovery Techniques',
          'Database Backup',
          'Database Security'
        ]
      }
    ]
  },
  {
    id: 'da-ml',
    name: 'Machine Learning',
    sections: [
      {
        id: 'ml-fundamentals',
        title: 'Machine Learning Fundamentals',
        subtopics: [
          'Introduction to ML',
          'Types of Learning',
          'Supervised vs Unsupervised',
          'Training and Testing',
          'Cross-Validation',
          'Model Evaluation',
          'Bias-Variance Tradeoff',
          'Overfitting and Underfitting'
        ]
      },
      {
        id: 'supervised-learning',
        title: 'Supervised Learning',
        subtopics: [
          'Linear Regression',
          'Logistic Regression',
          'Decision Trees',
          'Random Forest',
          'Support Vector Machines',
          'Naive Bayes',
          'k-Nearest Neighbors',
          'Ensemble Methods',
          'Model Selection'
        ]
      },
      {
        id: 'unsupervised-learning',
        title: 'Unsupervised Learning',
        subtopics: [
          'Clustering',
          'k-Means Clustering',
          'Hierarchical Clustering',
          'DBSCAN',
          'Dimensionality Reduction',
          'Principal Component Analysis',
          't-SNE',
          'Feature Selection',
          'Feature Engineering'
        ]
      },
      {
        id: 'neural-networks',
        title: 'Neural Networks',
        subtopics: [
          'Perceptron',
          'Multi-layer Perceptron',
          'Backpropagation',
          'Activation Functions',
          'Deep Learning',
          'Convolutional Neural Networks',
          'Recurrent Neural Networks',
          'LSTM and GRU',
          'Transfer Learning'
        ]
      }
    ]
  },
  {
    id: 'da-ds',
    name: 'Data Science',
    sections: [
      {
        id: 'data-preprocessing',
        title: 'Data Preprocessing',
        subtopics: [
          'Data Cleaning',
          'Missing Data Handling',
          'Outlier Detection',
          'Data Transformation',
          'Feature Scaling',
          'Feature Engineering',
          'Data Integration',
          'Data Reduction'
        ]
      },
      {
        id: 'data-visualization',
        title: 'Data Visualization',
        subtopics: [
          'Matplotlib',
          'Seaborn',
          'Plotly',
          'Statistical Plots',
          'Interactive Visualizations',
          'Dashboard Creation',
          'Data Storytelling',
          'Visualization Best Practices'
        ]
      },
      {
        id: 'big-data',
        title: 'Big Data Technologies',
        subtopics: [
          'Hadoop Ecosystem',
          'MapReduce',
          'Apache Spark',
          'NoSQL Databases',
          'MongoDB',
          'Cassandra',
          'Data Lakes',
          'Stream Processing',
          'Real-time Analytics'
        ]
      },
      {
        id: 'data-mining',
        title: 'Data Mining',
        subtopics: [
          'Association Rules',
          'Classification',
          'Clustering',
          'Anomaly Detection',
          'Text Mining',
          'Natural Language Processing',
          'Sentiment Analysis',
          'Recommendation Systems'
        ]
      }
    ]
  }
];

export const DETAILED_SYLLABUS: DetailedSyllabus = {
  gateCS: GATE_CS_DETAILED_SYLLABUS,
  gateDA: GATE_DA_DETAILED_SYLLABUS
};
