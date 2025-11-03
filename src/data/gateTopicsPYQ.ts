import { Exam, Subject } from '../types';

// GATE CS PYQ Topics
const gateCSPYQSubjects: Subject[] = [
  {
    id: 'cs-eng-math-pyq',
    name: 'Engineering Mathematics PYQ',
    topics: [
      // Linear Algebra PYQ
      { id: 'cs-eng-math-pyq-1', name: 'Linear Algebra PYQ - Introduction & Foundations', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-2', name: 'Linear Algebra PYQ - Systems of Linear Equations', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-3', name: 'Linear Algebra PYQ - Determinants & Matrix Inverse', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-4', name: 'Linear Algebra PYQ - Eigen Concepts', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-5', name: 'Linear Algebra PYQ - Advanced Matrix Topics', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-6', name: 'Linear Algebra PYQ - Practice & Applications', completed: false, revised: false },

      // Probability PYQ
      { id: 'cs-eng-math-pyq-7', name: 'Probability PYQ - Binomial Distribution', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-8', name: 'Probability PYQ - Conditional Probability', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-9', name: 'Probability PYQ - Continuous Distribution', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-10', name: 'Probability PYQ - Expectation', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-11', name: 'Probability PYQ - Exponential Distribution', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-12', name: 'Probability PYQ - Independent Events', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-13', name: 'Probability PYQ - Normal Distribution', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-14', name: 'Probability PYQ - Poisson Distribution', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-15', name: 'Probability PYQ - Probability', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-16', name: 'Probability PYQ - Probability Density Function', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-17', name: 'Probability PYQ - Random Variable', completed: false, revised: false },

      // Statistics PYQ
      { id: 'cs-eng-math-pyq-18', name: 'Statistics PYQ - Uniform Distribution', completed: false, revised: false },

      // Calculus PYQ
      { id: 'cs-eng-math-pyq-19', name: 'Calculus PYQ - Continuity', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-20', name: 'Calculus PYQ - Definite Integral', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-21', name: 'Calculus PYQ - Differentiation', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-22', name: 'Calculus PYQ - Integration', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-23', name: 'Calculus PYQ - Limits', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-24', name: 'Calculus PYQ - Maxima Minima', completed: false, revised: false },
      { id: 'cs-eng-math-pyq-25', name: 'Calculus PYQ - Polynomials', completed: false, revised: false }
    ],
    totalTopics: 0,
    completedTopics: 0,
    progress: 0
  },
  {
    id: 'cs-ds-algo-pyq',
    name: 'Data Structures & Algorithms PYQ',
    topics: [
      // Arrays PYQ
      { id: 'cs-ds-pyq-1', name: 'Arrays PYQ - Array Operations', completed: false, revised: false },
      { id: 'cs-ds-pyq-2', name: 'Arrays PYQ - Dynamic Arrays', completed: false, revised: false },
      { id: 'cs-ds-pyq-3', name: 'Arrays PYQ - Multi-dimensional Arrays', completed: false, revised: false },
      { id: 'cs-ds-pyq-4', name: 'Arrays PYQ - Array Searching', completed: false, revised: false },

      // Trees PYQ
      { id: 'cs-ds-pyq-5', name: 'Trees PYQ - Binary Trees', completed: false, revised: false },
      { id: 'cs-ds-pyq-6', name: 'Trees PYQ - BST Operations', completed: false, revised: false },
      { id: 'cs-ds-pyq-7', name: 'Trees PYQ - Tree Traversal', completed: false, revised: false },
      { id: 'cs-ds-pyq-8', name: 'Trees PYQ - AVL Trees', completed: false, revised: false },
      { id: 'cs-ds-pyq-9', name: 'Trees PYQ - Heap Operations', completed: false, revised: false },

      // Graphs PYQ
      { id: 'cs-ds-pyq-10', name: 'Graphs PYQ - Graph Representation', completed: false, revised: false },
      { id: 'cs-ds-pyq-11', name: 'Graphs PYQ - BFS/DFS', completed: false, revised: false },
      { id: 'cs-ds-pyq-12', name: 'Graphs PYQ - Shortest Path', completed: false, revised: false },
      { id: 'cs-ds-pyq-13', name: 'Graphs PYQ - Minimum Spanning Tree', completed: false, revised: false },
      { id: 'cs-ds-pyq-14', name: 'Graphs PYQ - Topological Sort', completed: false, revised: false },

      // Sorting PYQ
      { id: 'cs-ds-pyq-15', name: 'Sorting PYQ - Comparison Sorts', completed: false, revised: false },
      { id: 'cs-ds-pyq-16', name: 'Sorting PYQ - Non-comparison Sorts', completed: false, revised: false },
      { id: 'cs-ds-pyq-17', name: 'Sorting PYQ - Stability Analysis', completed: false, revised: false },

      // Hashing PYQ
      { id: 'cs-ds-pyq-18', name: 'Hashing PYQ - Hash Functions', completed: false, revised: false },
      { id: 'cs-ds-pyq-19', name: 'Hashing PYQ - Collision Resolution', completed: false, revised: false },
      { id: 'cs-ds-pyq-20', name: 'Hashing PYQ - Hash Tables', completed: false, revised: false }
    ],
    totalTopics: 0,
    completedTopics: 0,
    progress: 0
  },
  {
    id: 'cs-os-pyq',
    name: 'Operating System PYQ',
    topics: [
      // Process Management PYQ
      { id: 'cs-os-pyq-1', name: 'Process Management PYQ - Context Switch', completed: false, revised: false },
      { id: 'cs-os-pyq-2', name: 'Process Management PYQ - Process Scheduling', completed: false, revised: false },
      { id: 'cs-os-pyq-3', name: 'Process Management PYQ - Process Synchronization', completed: false, revised: false },
      { id: 'cs-os-pyq-4', name: 'Process Management PYQ - Inter Process Communication', completed: false, revised: false },
      { id: 'cs-os-pyq-5', name: 'Process Management PYQ - Threads', completed: false, revised: false },
      { id: 'cs-os-pyq-6', name: 'Process Management PYQ - Semaphore', completed: false, revised: false },

      // Memory Management PYQ
      { id: 'cs-os-pyq-7', name: 'Memory Management PYQ - Virtual Memory', completed: false, revised: false },
      { id: 'cs-os-pyq-8', name: 'Memory Management PYQ - Page Replacement', completed: false, revised: false },
      { id: 'cs-os-pyq-9', name: 'Memory Management PYQ - Memory Allocation', completed: false, revised: false },

      // File Systems PYQ
      { id: 'cs-os-pyq-10', name: 'File Systems PYQ - File Operations', completed: false, revised: false },
      { id: 'cs-os-pyq-11', name: 'File Systems PYQ - Directory Structure', completed: false, revised: false },
      { id: 'cs-os-pyq-12', name: 'File Systems PYQ - Disk Scheduling', completed: false, revised: false },

      // Deadlocks PYQ
      { id: 'cs-os-pyq-13', name: 'Deadlocks PYQ - Deadlock Prevention', completed: false, revised: false },
      { id: 'cs-os-pyq-14', name: 'Deadlocks PYQ - Deadlock Avoidance', completed: false, revised: false },
      { id: 'cs-os-pyq-15', name: 'Deadlocks PYQ - Deadlock Detection', completed: false, revised: false },

      // I/O Systems PYQ
      { id: 'cs-os-pyq-16', name: 'I/O Systems PYQ - IO Handling', completed: false, revised: false },
      { id: 'cs-os-pyq-17', name: 'I/O Systems PYQ - Interrupts', completed: false, revised: false },
      { id: 'cs-os-pyq-18', name: 'I/O Systems PYQ - System Call', completed: false, revised: false }
    ],
    totalTopics: 0,
    completedTopics: 0,
    progress: 0
  },
  {
    id: 'cs-networks-pyq',
    name: 'Computer Networks PYQ',
    topics: [
      // Network Layers PYQ
      { id: 'cs-net-pyq-1', name: 'Network Layers PYQ - OSI Model', completed: false, revised: false },
      { id: 'cs-net-pyq-2', name: 'Network Layers PYQ - TCP/IP Model', completed: false, revised: false },
      { id: 'cs-net-pyq-3', name: 'Network Layers PYQ - Physical Layer', completed: false, revised: false },
      { id: 'cs-net-pyq-4', name: 'Network Layers PYQ - Data Link Layer', completed: false, revised: false },
      { id: 'cs-net-pyq-5', name: 'Network Layers PYQ - Network Layer', completed: false, revised: false },
      { id: 'cs-net-pyq-6', name: 'Network Layers PYQ - Transport Layer', completed: false, revised: false },

      // TCP/IP PYQ
      { id: 'cs-net-pyq-7', name: 'TCP/IP PYQ - TCP Protocol', completed: false, revised: false },
      { id: 'cs-net-pyq-8', name: 'TCP/IP PYQ - UDP Protocol', completed: false, revised: false },
      { id: 'cs-net-pyq-9', name: 'TCP/IP PYQ - IP Addressing', completed: false, revised: false },
      { id: 'cs-net-pyq-10', name: 'TCP/IP PYQ - Subnetting', completed: false, revised: false },

      // Routing PYQ
      { id: 'cs-net-pyq-11', name: 'Routing PYQ - Static Routing', completed: false, revised: false },
      { id: 'cs-net-pyq-12', name: 'Routing PYQ - Dynamic Routing', completed: false, revised: false },
      { id: 'cs-net-pyq-13', name: 'Routing PYQ - Routing Algorithms', completed: false, revised: false },

      // Security PYQ
      { id: 'cs-net-pyq-14', name: 'Security PYQ - Cryptography', completed: false, revised: false },
      { id: 'cs-net-pyq-15', name: 'Security PYQ - Network Security', completed: false, revised: false },
      { id: 'cs-net-pyq-16', name: 'Security PYQ - Firewalls', completed: false, revised: false }
    ],
    totalTopics: 0,
    completedTopics: 0,
    progress: 0
  },
  {
    id: 'cs-dbms-pyq',
    name: 'Database Management System PYQ',
    topics: [
      // ER Model PYQ
      { id: 'cs-db-pyq-1', name: 'ER Model PYQ - Entity Relationship', completed: false, revised: false },
      { id: 'cs-db-pyq-2', name: 'ER Model PYQ - Attributes', completed: false, revised: false },
      { id: 'cs-db-pyq-3', name: 'ER Model PYQ - Relationships', completed: false, revised: false },
      { id: 'cs-db-pyq-4', name: 'ER Model PYQ - Cardinality', completed: false, revised: false },

      // SQL PYQ
      { id: 'cs-db-pyq-5', name: 'SQL PYQ - DDL Commands', completed: false, revised: false },
      { id: 'cs-db-pyq-6', name: 'SQL PYQ - DML Commands', completed: false, revised: false },
      { id: 'cs-db-pyq-7', name: 'SQL PYQ - DCL Commands', completed: false, revised: false },
      { id: 'cs-db-pyq-8', name: 'SQL PYQ - Joins', completed: false, revised: false },
      { id: 'cs-db-pyq-9', name: 'SQL PYQ - Subqueries', completed: false, revised: false },

      // Normalization PYQ
      { id: 'cs-db-pyq-10', name: 'Normalization PYQ - 1NF', completed: false, revised: false },
      { id: 'cs-db-pyq-11', name: 'Normalization PYQ - 2NF', completed: false, revised: false },
      { id: 'cs-db-pyq-12', name: 'Normalization PYQ - 3NF', completed: false, revised: false },
      { id: 'cs-db-pyq-13', name: 'Normalization PYQ - BCNF', completed: false, revised: false },

      // Transactions PYQ
      { id: 'cs-db-pyq-14', name: 'Transactions PYQ - ACID Properties', completed: false, revised: false },
      { id: 'cs-db-pyq-15', name: 'Transactions PYQ - Concurrency Control', completed: false, revised: false },
      { id: 'cs-db-pyq-16', name: 'Transactions PYQ - Locking', completed: false, revised: false },
      { id: 'cs-db-pyq-17', name: 'Transactions PYQ - Deadlock', completed: false, revised: false }
    ],
    totalTopics: 0,
    completedTopics: 0,
    progress: 0
  },
  {
    id: 'cs-compiler-pyq',
    name: 'Compiler Design PYQ',
    topics: [
      // Lexical Analysis PYQ
      { id: 'cs-comp-pyq-1', name: 'Lexical Analysis PYQ - Regular Expressions', completed: false, revised: false },
      { id: 'cs-comp-pyq-2', name: 'Lexical Analysis PYQ - Finite Automata', completed: false, revised: false },
      { id: 'cs-comp-pyq-3', name: 'Lexical Analysis PYQ - Token Recognition', completed: false, revised: false },

      // Parsing PYQ
      { id: 'cs-comp-pyq-4', name: 'Parsing PYQ - Context Free Grammar', completed: false, revised: false },
      { id: 'cs-comp-pyq-5', name: 'Parsing PYQ - Top Down Parsing', completed: false, revised: false },
      { id: 'cs-comp-pyq-6', name: 'Parsing PYQ - Bottom Up Parsing', completed: false, revised: false },
      { id: 'cs-comp-pyq-7', name: 'Parsing PYQ - LR Parsing', completed: false, revised: false },

      // Code Generation PYQ
      { id: 'cs-comp-pyq-8', name: 'Code Generation PYQ - Intermediate Code', completed: false, revised: false },
      { id: 'cs-comp-pyq-9', name: 'Code Generation PYQ - Target Code', completed: false, revised: false },
      { id: 'cs-comp-pyq-10', name: 'Code Generation PYQ - Register Allocation', completed: false, revised: false },

      // Optimization PYQ
      { id: 'cs-comp-pyq-11', name: 'Optimization PYQ - Local Optimization', completed: false, revised: false },
      { id: 'cs-comp-pyq-12', name: 'Optimization PYQ - Global Optimization', completed: false, revised: false },
      { id: 'cs-comp-pyq-13', name: 'Optimization PYQ - Loop Optimization', completed: false, revised: false }
    ],
    totalTopics: 0,
    completedTopics: 0,
    progress: 0
  },
  {
    id: 'cs-architecture-pyq',
    name: 'Computer Organization & Architecture PYQ',
    topics: [
      // Instruction Set PYQ
      { id: 'cs-coa-pyq-1', name: 'Instruction Set PYQ - Instruction Formats', completed: false, revised: false },
      { id: 'cs-coa-pyq-2', name: 'Instruction Set PYQ - Addressing Modes', completed: false, revised: false },
      { id: 'cs-coa-pyq-3', name: 'Instruction Set PYQ - Instruction Types', completed: false, revised: false },

      // Memory Systems PYQ
      { id: 'cs-coa-pyq-4', name: 'Memory Systems PYQ - Cache Memory', completed: false, revised: false },
      { id: 'cs-coa-pyq-5', name: 'Memory Systems PYQ - Virtual Memory', completed: false, revised: false },
      { id: 'cs-coa-pyq-6', name: 'Memory Systems PYQ - Memory Hierarchy', completed: false, revised: false },
      { id: 'cs-coa-pyq-7', name: 'Memory Systems PYQ - Memory Management', completed: false, revised: false },

      // Pipelining PYQ
      { id: 'cs-coa-pyq-8', name: 'Pipelining PYQ - Pipeline Hazards', completed: false, revised: false },
      { id: 'cs-coa-pyq-9', name: 'Pipelining PYQ - Pipeline Performance', completed: false, revised: false },
      { id: 'cs-coa-pyq-10', name: 'Pipelining PYQ - Superscalar', completed: false, revised: false },

      // I/O Systems PYQ
      { id: 'cs-coa-pyq-11', name: 'I/O Systems PYQ - I/O Interfaces', completed: false, revised: false },
      { id: 'cs-coa-pyq-12', name: 'I/O Systems PYQ - DMA', completed: false, revised: false },
      { id: 'cs-coa-pyq-13', name: 'I/O Systems PYQ - Interrupts', completed: false, revised: false }
    ],
    totalTopics: 0,
    completedTopics: 0,
    progress: 0
  }
];

// Helper function to ensure all topics have revision field
const ensureRevisionFields = (subjects: Subject[]): Subject[] => {
  return subjects.map(subject => ({
    ...subject,
    topics: subject.topics.map(topic => ({
      id: topic.id,
      name: topic.name,
      completed: topic.completed,
      completedDate: topic.completedDate,
      revised: (topic as any).revised || false
    }))
  }));
};

// Calculate totals and progress for subjects
const calculateSubjectProgress = (subjects: Subject[]): Subject[] => {
  return subjects.map(subject => {
    const totalTopics = subject.topics.length;
    const completedTopics = subject.topics.filter(topic => topic.completed).length;
    const progress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
    
    return {
      ...subject,
      totalTopics,
      completedTopics,
      progress
    };
  });
};

// Calculate totals and progress for exams
const calculateExamProgress = (subjects: Subject[]): Exam => {
  const totalTopics = subjects.reduce((sum, subject) => sum + subject.topics.length, 0);
  const completedTopics = subjects.reduce((sum, subject) => 
    sum + subject.topics.filter(topic => topic.completed).length, 0);
  const progress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  
  return {
    id: subjects[0]?.id.split('-')[0] || 'unknown',
    name: subjects[0]?.id.startsWith('da-') ? 'GATE DA PYQ' : 'GATE CS PYQ',
    code: subjects[0]?.id.startsWith('da-') ? 'GATE DA PYQ' : 'GATE CS PYQ',
    subjects: calculateSubjectProgress(subjects),
    totalTopics,
    completedTopics,
    progress
  };
};

export const GATE_CS_PYQ: Exam = calculateExamProgress(ensureRevisionFields(gateCSPYQSubjects));
