import type {
  Announcement,
  Assignment,
  AttendanceRecord,
  BranchCode,
  Department,
  Note,
  Quiz,
  Semester,
  StudentAssignmentView,
  Subject,
  SubjectWithProgress,
  Submission,
  TimetableSlot,
  Unit,
  User,
} from '../types/lms'
import { addDaysISO } from '../lib/utils'

// ---------------------------------------------------------------- Departments
export const departments: Department[] = [
  { id: 'dept_cse', code: 'CSE', name: 'Computer Science & Engineering', shortName: 'CSE', color: '#2563EB' },
  { id: 'dept_aids', code: 'AIDS', name: 'Artificial Intelligence & Data Science', shortName: 'AI & DS', color: '#7C3AED' },
  { id: 'dept_civil', code: 'CIVIL', name: 'Civil Engineering', shortName: 'Civil', color: '#0891B2' },
  { id: 'dept_mech', code: 'MECH', name: 'Mechanical Engineering', shortName: 'Mech', color: '#EA580C' },
  { id: 'dept_ee', code: 'EE', name: 'Electrical Engineering', shortName: 'Electrical', color: '#F59E0B' },
  { id: 'dept_ece', code: 'ECE', name: 'Electronics & Communication', shortName: 'ECE', color: '#DB2777' },
]

export const semesters: Semester[] = Array.from({ length: 8 }, (_, i) => ({
  id: `sem_${i + 1}`,
  label: `Sem ${i + 1}`,
  number: i + 1,
}))

// ---------------------------------------------------------------- Users
export const users: User[] = [
  // Admin / HOD
  { id: 'u_admin', role: 'admin', name: 'Dr. Rajesh Choudhary', email: 'hod.cse@sbnitm.ac.in', designation: 'Professor & HOD, CSE', avatarColor: '#1E3A8A' },
  { id: 'u_admin2', role: 'admin', name: 'Dr. Meena Sharma', email: 'dean.academics@sbnitm.ac.in', designation: 'Dean Academics', avatarColor: '#7C3AED' },

  // Faculty
  { id: 'u_f1', role: 'faculty', name: 'Prof. Anil Verma', email: 'anil.verma@sbnitm.ac.in', facultyId: 'FAC-101', designation: 'Associate Professor, CSE', branch: 'CSE', avatarColor: '#2563EB' },
  { id: 'u_f2', role: 'faculty', name: 'Dr. Priya Rathore', email: 'priya.rathore@sbnitm.ac.in', facultyId: 'FAC-102', designation: 'Assistant Professor, CSE', branch: 'CSE', avatarColor: '#DB2777' },
  { id: 'u_f3', role: 'faculty', name: 'Prof. Sandeep Kulkarni', email: 'sandeep.k@sbnitm.ac.in', facultyId: 'FAC-103', designation: 'Assistant Professor, CSE', branch: 'CSE', avatarColor: '#0891B2' },
  { id: 'u_f4', role: 'faculty', name: 'Dr. Neha Gupta', email: 'neha.gupta@sbnitm.ac.in', facultyId: 'FAC-104', designation: 'Associate Professor, AIDS', branch: 'AIDS', avatarColor: '#7C3AED' },
  { id: 'u_f5', role: 'faculty', name: 'Prof. Rohan Jain', email: 'rohan.jain@sbnitm.ac.in', facultyId: 'FAC-105', designation: 'Assistant Professor, CIVIL', branch: 'CIVIL', avatarColor: '#EA580C' },

  // Students (CSE Sem 5) — primary demo student
  { id: 'u_s1', role: 'student', name: 'Aarav Sharma', email: 'aarav.sharma@sbnitm.ac.in', rollNo: '23SCSE05', branch: 'CSE', semester: 5, section: 'A', avatarColor: '#2563EB' },
  { id: 'u_s2', role: 'student', name: 'Ananya Verma', email: 'ananya.verma@sbnitm.ac.in', rollNo: '23SCSE06', branch: 'CSE', semester: 5, section: 'A', avatarColor: '#DB2777' },
  { id: 'u_s3', role: 'student', name: 'Vivaan Mehta', email: 'vivaan.mehta@sbnitm.ac.in', rollNo: '23SCSE07', branch: 'CSE', semester: 5, section: 'A', avatarColor: '#0891B2' },
  { id: 'u_s4', role: 'student', name: 'Ishita Rao', email: 'ishita.rao@sbnitm.ac.in', rollNo: '23SCSE08', branch: 'CSE', semester: 5, section: 'A', avatarColor: '#7C3AED' },
  { id: 'u_s5', role: 'student', name: 'Kabir Singh', email: 'kabir.singh@sbnitm.ac.in', rollNo: '23SCSE09', branch: 'CSE', semester: 5, section: 'A', avatarColor: '#F59E0B' },
  { id: 'u_s6', role: 'student', name: 'Saanvi Patel', email: 'saanvi.patel@sbnitm.ac.in', rollNo: '23SCSE10', branch: 'CSE', semester: 5, section: 'A', avatarColor: '#10B981' },
  { id: 'u_s7', role: 'student', name: 'Advait Joshi', email: 'advait.joshi@sbnitm.ac.in', rollNo: '23SCSE11', branch: 'CSE', semester: 5, section: 'A', avatarColor: '#EA580C' },
  { id: 'u_s8', role: 'student', name: 'Myra Agarwal', email: 'myra.agarwal@sbnitm.ac.in', rollNo: '23SCSE12', branch: 'CSE', semester: 5, section: 'A', avatarColor: '#0F766E' },
  // CSE Sem 1 (for semester filter demo)
  { id: 'u_s9', role: 'student', name: 'Diya Nair', email: 'diya.nair@sbnitm.ac.in', rollNo: '25SCSE01', branch: 'CSE', semester: 1, section: 'B', avatarColor: '#6366F1' },
  { id: 'u_s10', role: 'student', name: 'Reyansh Gupta', email: 'reyansh.g@sbnitm.ac.in', rollNo: '25SCSE02', branch: 'CSE', semester: 1, section: 'B', avatarColor: '#DC2626' },
]

// ---------------------------------------------------------------- Subjects
export const subjects: Subject[] = [
  { id: 'sub_dbms', code: '5CS4-01', name: 'Database Management Systems', shortName: 'DBMS', branch: 'CSE', semester: 5, credits: 3, facultyId: 'u_f1', color: '#2563EB', totalClasses: 42 },
  { id: 'sub_os', code: '5CS4-02', name: 'Operating Systems', shortName: 'OS', branch: 'CSE', semester: 5, credits: 3, facultyId: 'u_f2', color: '#DB2777', totalClasses: 40 },
  { id: 'sub_cn', code: '5CS4-03', name: 'Computer Networks', shortName: 'CN', branch: 'CSE', semester: 5, credits: 3, facultyId: 'u_f3', color: '#0891B2', totalClasses: 38 },
  { id: 'sub_se', code: '5CS4-04', name: 'Software Engineering', shortName: 'SE', branch: 'CSE', semester: 5, credits: 3, facultyId: 'u_f1', color: '#7C3AED', totalClasses: 36 },
  { id: 'sub_da', code: '5CS4-05', name: 'Design & Analysis of Algorithms', shortName: 'DAA', branch: 'CSE', semester: 5, credits: 3, facultyId: 'u_f2', color: '#F59E0B', totalClasses: 40 },
  { id: 'sub_cnlab', code: '5CS5-22', name: 'Computer Networks Lab', shortName: 'CN Lab', branch: 'CSE', semester: 5, credits: 2, facultyId: 'u_f3', color: '#0F766E', totalClasses: 18 },
  { id: 'sub_em3', code: '5CS4-31', name: 'Elective: Machine Learning', shortName: 'ML (Elective)', branch: 'CSE', semester: 5, credits: 3, facultyId: 'u_f4', color: '#6366F1', totalClasses: 30 },
  // Sem 1 CSE
  { id: 'sub_math1', code: '1CS4-01', name: 'Engineering Mathematics - I', shortName: 'Maths-I', branch: 'CSE', semester: 1, credits: 4, facultyId: 'u_f5', color: '#0EA5E9', totalClasses: 44 },
  { id: 'sub_phy1', code: '1CS4-02', name: 'Engineering Physics', shortName: 'Physics', branch: 'CSE', semester: 1, credits: 3, facultyId: 'u_f4', color: '#A855F7', totalClasses: 40 },
  { id: 'sub_python', code: '1CS4-03', name: 'Programming for Problem Solving (C)', shortName: 'PPS / C', branch: 'CSE', semester: 1, credits: 3, facultyId: 'u_f2', color: '#22C55E', totalClasses: 42 },
  // AIDS Sem 3
  { id: 'sub_ds', code: '3AD3-01', name: 'Data Structures', shortName: 'DS', branch: 'AIDS', semester: 3, credits: 3, facultyId: 'u_f4', color: '#7C3AED', totalClasses: 38 },
  { id: 'sub_coa', code: '3AD3-02', name: 'Computer Organization & Architecture', shortName: 'COA', branch: 'AIDS', semester: 3, credits: 3, facultyId: 'u_f1', color: '#F97316', totalClasses: 36 },
]

// ---------------------------------------------------------------- Units (RTU 5-unit structure)
export const units: Unit[] = [
  // DBMS
  { id: 'un_dbms1', subjectId: 'sub_dbms', unitNumber: 1, title: 'Introduction to DBMS & ER Model', weightage: '20%', topics: ['DBMS vs File Systems', 'Three-Schema Architecture', 'Entity Types & Attributes', 'Keys & Mapping Cardinalities', 'E-R Diagrams'] },
  { id: 'un_dbms2', subjectId: 'sub_dbms', unitNumber: 2, title: 'Relational Model & SQL', weightage: '20%', topics: ['Relational Algebra', 'Tuple & Domain Calculus', 'SQL DDL/DML', 'Joins & Views', 'Nested Queries'] },
  { id: 'un_dbms3', subjectId: 'sub_dbms', unitNumber: 3, title: 'Normalization & Indexing', weightage: '20%', topics: ['Functional Dependencies', '1NF–BCNF & 4NF', 'Decomposition & Lossless Join', 'B+ Trees', 'Hashing'] },
  { id: 'un_dbms4', subjectId: 'sub_dbms', unitNumber: 4, title: 'Transactions & Concurrency', weightage: '20%', topics: ['ACID Properties', 'Serializability', 'Two-Phase Locking', 'Deadlock Handling', 'Recovery: Log & Checkpoint'] },
  { id: 'un_dbms5', subjectId: 'sub_dbms', unitNumber: 5, title: 'Storage & Distributed DBMS', weightage: '20%', topics: ['File Organization', 'Distributed Architecture', 'Query Processing', 'NoSQL Intro', 'Object-Relational DBMS'] },
  // OS
  { id: 'un_os1', subjectId: 'sub_os', unitNumber: 1, title: 'Introduction & System Structures', weightage: '20%', topics: ['OS Services', 'System Calls', 'Kernel Structures', 'Process Concepts', 'PCB'] },
  { id: 'un_os2', subjectId: 'sub_os', unitNumber: 2, title: 'CPU Scheduling & Synchronization', weightage: '20%', topics: ['FCFS, SJF, RR', 'Priority & Multilevel', 'Critical Section', 'Mutex & Semaphores', 'Monitors'] },
  { id: 'un_os3', subjectId: 'sub_os', unitNumber: 3, title: 'Deadlocks & Memory Management', weightage: '20%', topics: ['Deadlock Characterization', 'Banker\u2019s Algorithm', 'Paging & Segmentation', 'Virtual Memory', 'Page Replacement (LRU, FIFO)'] },
  { id: 'un_os4', subjectId: 'sub_os', unitNumber: 4, title: 'File Systems & I/O', weightage: '20%', topics: ['File Concepts & Access', 'Directory Structures', 'Disk Scheduling (SSTF, SCAN)', 'File Allocation', 'I/O Hardware'] },
  { id: 'un_os5', subjectId: 'sub_os', unitNumber: 5, title: 'Security & Case Studies', weightage: '20%', topics: ['Protection & Security', 'Access Matrix', 'Linux Case Study', 'Windows Architecture', 'Virtual Machines'] },
  // CN
  { id: 'un_cn1', subjectId: 'sub_cn', unitNumber: 1, title: 'Introduction & Physical Layer', weightage: '20%', topics: ['Network Topologies', 'OSI & TCP/IP Models', 'Guided & Unguided Media', 'Switching (Circuit/Packet)', 'Transmission Impairments'] },
  { id: 'un_cn2', subjectId: 'sub_cn', unitNumber: 2, title: 'Data Link Layer', weightage: '20%', topics: ['Framing & Error Detection (CRC)', 'Stop-and-Wait & Sliding Window', 'HDLC & PPP', 'Ethernet & IEEE 802.11', 'MAC Protocols (ALOHA, CSMA)'] },
  { id: 'un_cn3', subjectId: 'sub_cn', unitNumber: 3, title: 'Network Layer & IP', weightage: '20%', topics: ['IPv4 Addressing & Subnetting', 'IPv6 Header', 'ARP & RARP', 'Routing: Distance Vector & Link State', 'NAT & ICMP'] },
  { id: 'un_cn4', subjectId: 'sub_cn', unitNumber: 4, title: 'Transport Layer', weightage: '20%', topics: ['TCP & UDP', 'Three-Way Handshake', 'Flow & Congestion Control', 'TCP Timers & Retransmission', 'QoS'] },
  { id: 'un_cn5', subjectId: 'sub_cn', unitNumber: 5, title: 'Application Layer', weightage: '20%', topics: ['DNS & FTP', 'HTTP/HTTPS', 'SMTP & POP3/IMAP', 'DHCP', 'Network Security Basics'] },
  // SE
  { id: 'un_se1', subjectId: 'sub_se', unitNumber: 1, title: 'Software Engineering Fundamentals', weightage: '20%', topics: ['SDLC Models', 'Waterfall vs Agile', 'Requirement Engineering', 'SRS Document', 'Feasibility Analysis'] },
  { id: 'un_se2', subjectId: 'sub_se', unitNumber: 2, title: 'Design & Architecture', weightage: '20%', topics: ['Cohesion & Coupling', 'Data Flow Diagrams', 'Structure Charts', 'Design Patterns', 'Architectural Styles'] },
  { id: 'un_se3', subjectId: 'sub_se', unitNumber: 3, title: 'Coding & Testing', weightage: '20%', topics: ['Coding Standards', 'White-box & Black-box', 'Unit / Integration Testing', 'Regression & Smoke', 'Test Cases Design'] },
  { id: 'un_se4', subjectId: 'sub_se', unitNumber: 4, title: 'Software Maintenance & Metrics', weightage: '20%', topics: ['Corrective & Preventive Maintenance', 'Software Metrics (LOC, FP)', 'Cyclomatic Complexity', 'Quality Models (CMMI)', 'Risk Management'] },
  { id: 'un_se5', subjectId: 'sub_se', unitNumber: 5, title: 'Project Management & Reuse', weightage: '20%', topics: ['PERT & CPM', 'Cost Estimation (COCOMO)', 'Software Reuse', 'CASE Tools', 'Agile Practices'] },
  // DAA
  { id: 'un_da1', subjectId: 'sub_da', unitNumber: 1, title: 'Asymptotic Analysis & Recurrences', weightage: '20%', topics: ['Big-O / Ω / Θ', 'Master Theorem', 'Recursion Trees', 'Divide & Conquer', 'Substitution Method'] },
  { id: 'un_da2', subjectId: 'sub_da', unitNumber: 2, title: 'Greedy & Dynamic Programming', weightage: '20%', topics: ['Fractional Knapsack', 'Activity Selection', '0/1 Knapsack DP', 'LCS & Matrix Chain', 'Optimal BST'] },
  { id: 'un_da3', subjectId: 'sub_da', unitNumber: 3, title: 'Graph Algorithms', weightage: '20%', topics: ['BFS & DFS', 'Kruskal & Prim', 'Dijkstra & Bellman-Ford', 'Floyd-Warshall', 'Topological Sort'] },
  { id: 'un_da4', subjectId: 'sub_da', unitNumber: 4, title: 'Backtracking & Branch-and-Bound', weightage: '20%', topics: ['N-Queens', 'Graph Coloring', 'Hamiltonian Cycle', 'TSP Branch-and-Bound', 'Subset Sum'] },
  { id: 'un_da5', subjectId: 'sub_da', unitNumber: 5, title: 'NP-Completeness & Approximation', weightage: '20%', topics: ['P vs NP', 'NP-Complete Reductions', 'Approximation Algorithms', 'Vertex Cover', 'Set Cover'] },
  // CN Lab
  { id: 'un_clab1', subjectId: 'sub_cnlab', unitNumber: 1, title: 'Socket Programming & Packet Analysis', weightage: '25%', topics: ['TCP/UDP Sockets', 'Wireshark Intro', 'Packet Capture'] },
  { id: 'un_clab2', subjectId: 'sub_cnlab', unitNumber: 2, title: 'Network Simulation (Cisco Packet Tracer)', weightage: '25%', topics: ['Topology Building', 'Static & Dynamic Routing', 'VLAN Configuration'] },
  { id: 'un_clab3', subjectId: 'sub_cnlab', unitNumber: 3, title: 'Subnetting & IP Configuration', weightage: '25%', topics: ['Subnet Mask Design', 'Classful Addressing', 'Practical Lab Files'] },
  { id: 'un_clab4', subjectId: 'sub_cnlab', unitNumber: 4, title: 'HTTP & DNS Client Programs', weightage: '25%', topics: ['HTTP Client', 'DNS Resolver', 'Mini Project'] },
  // Maths
  { id: 'un_m1', subjectId: 'sub_math1', unitNumber: 1, title: 'Matrices & Determinants', weightage: '20%', topics: ['Rank & Echelon Form', 'Eigenvalues', 'Cayley-Hamilton', 'Linear Systems'] },
  { id: 'un_m2', subjectId: 'sub_math1', unitNumber: 2, title: 'Differential Calculus', weightage: '20%', topics: ['Limits & Continuity', 'Mean Value Theorems', 'Maxima/Minima', 'Taylor Series'] },
  { id: 'un_m3', subjectId: 'sub_math1', unitNumber: 3, title: 'Integral Calculus', weightage: '20%', topics: ['Definite Integrals', 'Beta-Gamma Functions', 'Multiple Integrals', 'Applications'] },
  { id: 'un_m4', subjectId: 'sub_math1', unitNumber: 4, title: 'Infinite Series', weightage: '20%', topics: ['Convergence Tests', 'Power Series', 'Fourier Series Intro'] },
  { id: 'un_m5', subjectId: 'sub_math1', unitNumber: 5, title: 'Vector Calculus', weightage: '20%', topics: ['Gradient & Divergence', 'Line & Surface Integrals', 'Green / Stokes / Gauss'] },
  // Physics
  { id: 'un_p1', subjectId: 'sub_phy1', unitNumber: 1, title: 'Interference & Diffraction', weightage: '20%', topics: ['Newton\u2019s Rings', 'Thin Films', 'Diffraction Grating', 'Resolving Power'] },
  { id: 'un_p2', subjectId: 'sub_phy1', unitNumber: 2, title: 'Polarization & Lasers', weightage: '20%', topics: ['Brewster\u2019s Law', 'Double Refraction', 'Ruby & He-Ne Lasers', 'Optical Fibers'] },
  { id: 'un_p3', subjectId: 'sub_phy1', unitNumber: 3, title: 'Quantum Mechanics', weightage: '20%', topics: ['Blackbody Radiation', 'Photoelectric Effect', 'Schrodinger Equation', 'Particle in a Box'] },
  { id: 'un_p4', subjectId: 'sub_phy1', unitNumber: 4, title: 'Electromagnetism', weightage: '20%', topics: ['Maxwell\u2019s Equations', 'EM Waves', 'Poynting Vector'] },
  { id: 'un_p5', subjectId: 'sub_phy1', unitNumber: 5, title: 'Crystallography & Semiconductors', weightage: '20%', topics: ['Crystal Structures', 'X-Ray Diffraction', 'p-n Junctions'] },
  // Python / C
  { id: 'un_c1', subjectId: 'sub_python', unitNumber: 1, title: 'Introduction to C & Algorithms', weightage: '20%', topics: ['Flowcharts', 'Identifiers & Data Types', 'Operators', 'Input/Output'] },
  { id: 'un_c2', subjectId: 'sub_python', unitNumber: 2, title: 'Control Structures & Arrays', weightage: '20%', topics: ['if-else & Switch', 'Loops', '1D/2D Arrays', 'String Handling'] },
  { id: 'un_c3', subjectId: 'sub_python', unitNumber: 3, title: 'Functions & Pointers', weightage: '20%', topics: ['Functions & Recursion', 'Pointers & Arrays', 'Dynamic Memory', 'Storage Classes'] },
  { id: 'un_c4', subjectId: 'sub_python', unitNumber: 4, title: 'Structures & File Handling', weightage: '20%', topics: ['Structures & Unions', 'File Modes', 'fread/fwrite', 'Preprocessor'] },
  { id: 'un_c5', subjectId: 'sub_python', unitNumber: 5, title: 'Introduction to Python', weightage: '20%', topics: ['Python Basics', 'Lists & Tuples', 'Dictionaries', 'OOP Intro'] },
  // AIDS DS
  { id: 'un_ds1', subjectId: 'sub_ds', unitNumber: 1, title: 'Linear Data Structures', weightage: '20%', topics: ['Arrays', 'Linked Lists (Singly/Doubly)', 'Stacks', 'Queues & Deque'] },
  { id: 'un_ds2', subjectId: 'sub_ds', unitNumber: 2, title: 'Trees & BST', weightage: '20%', topics: ['Binary Trees', 'BST Operations', 'AVL Trees', 'Threaded Trees'] },
  { id: 'un_ds3', subjectId: 'sub_ds', unitNumber: 3, title: 'Graphs & Traversals', weightage: '20%', topics: ['Adjacency Matrix/List', 'BFS & DFS', 'Spanning Trees', 'Shortest Path'] },
  { id: 'un_ds4', subjectId: 'sub_ds', unitNumber: 4, title: 'Hashing & Searching', weightage: '20%', topics: ['Hash Functions', 'Collision Resolution', 'Linear & Binary Search', 'Interpolation Search'] },
  { id: 'un_ds5', subjectId: 'sub_ds', unitNumber: 5, title: 'Sorting & Applications', weightage: '20%', topics: ['Quick & Merge Sort', 'Heap Sort & Heaps', 'Radix Sort', 'Pattern Matching'] },
  // COA
  { id: 'un_coa1', subjectId: 'sub_coa', unitNumber: 1, title: 'Digital Logic & Number Systems', weightage: '20%', topics: ['Boolean Algebra', 'K-Maps', 'Combinational Circuits', 'Flip-Flops & Counters'] },
  { id: 'un_coa2', subjectId: 'sub_coa', unitNumber: 2, title: 'CPU & Instruction Set', weightage: '20%', topics: ['Register Organization', 'Instruction Formats', 'Addressing Modes', 'RISC vs CISC'] },
  { id: 'un_coa3', subjectId: 'sub_coa', unitNumber: 3, title: 'Memory Organization', weightage: '20%', topics: ['Memory Hierarchy', 'Cache Mapping', 'Virtual Memory', 'Associative Memory'] },
  { id: 'un_coa4', subjectId: 'sub_coa', unitNumber: 4, title: 'I/O & Pipeline', weightage: '20%', topics: ['I/O Interfacing', 'DMA & Interrupts', 'Pipelining Hazards', 'Vector Processing'] },
  { id: 'un_coa5', subjectId: 'sub_coa', unitNumber: 5, title: 'Multiprocessors', weightage: '20%', topics: ['Multiprocessor Systems', 'Cache Coherence', 'Shared Memory', 'Multicore Trends'] },
]

// ---------------------------------------------------------------- Notes
export const notes: Note[] = [
  { id: 'n1', subjectId: 'sub_dbms', unitNumber: 1, title: 'Unit 1 — ER Model Lecture Notes', type: 'pdf', url: '#', uploadedBy: 'Prof. Anil Verma', uploadedAt: addDaysISO(-8) + 'T10:00:00', size: '2.4 MB' },
  { id: 'n2', subjectId: 'sub_dbms', unitNumber: 2, title: 'Unit 2 — Relational Algebra Slides', type: 'ppt', url: '#', uploadedBy: 'Prof. Anil Verma', uploadedAt: addDaysISO(-6) + 'T11:30:00', size: '4.1 MB' },
  { id: 'n3', subjectId: 'sub_dbms', unitNumber: 3, title: 'Unit 3 — Normalization Handout', type: 'pdf', url: '#', uploadedBy: 'Prof. Anil Verma', uploadedAt: addDaysISO(-4) + 'T09:15:00', size: '1.8 MB' },
  { id: 'n4', subjectId: 'sub_dbms', unitNumber: 4, title: 'Unit 4 — Transactions Reference', type: 'pdf', url: '#', uploadedBy: 'Prof. Anil Verma', uploadedAt: addDaysISO(-2) + 'T14:00:00', size: '3.2 MB' },
  { id: 'n5', subjectId: 'sub_dbms', unitNumber: 5, title: 'Unit 5 — Distributed DBMS Extra Reading', type: 'link', url: '#', uploadedBy: 'Prof. Anil Verma', uploadedAt: addDaysISO(-1) + 'T16:20:00', size: 'External link' },
  { id: 'n6', subjectId: 'sub_os', unitNumber: 1, title: 'Unit 1 — OS Structures (Silberschatz Ch.1-2)', type: 'pdf', url: '#', uploadedBy: 'Dr. Priya Rathore', uploadedAt: addDaysISO(-9) + 'T10:00:00', size: '3.0 MB' },
  { id: 'n7', subjectId: 'sub_os', unitNumber: 2, title: 'Unit 2 — Scheduling Algorithm Walkthrough', type: 'ppt', url: '#', uploadedBy: 'Dr. Priya Rathore', uploadedAt: addDaysISO(-5) + 'T12:00:00', size: '5.6 MB' },
  { id: 'n8', subjectId: 'sub_os', unitNumber: 3, title: 'Unit 3 — Deadlock & Paging Notes', type: 'pdf', url: '#', uploadedBy: 'Dr. Priya Rathore', uploadedAt: addDaysISO(-3) + 'T10:30:00', size: '2.2 MB' },
  { id: 'n9', subjectId: 'sub_cn', unitNumber: 1, title: 'Unit 1 — Network Models & Media', type: 'pdf', url: '#', uploadedBy: 'Prof. Sandeep Kulkarni', uploadedAt: addDaysISO(-7) + 'T09:00:00', size: '2.8 MB' },
  { id: 'n10', subjectId: 'sub_cn', unitNumber: 2, title: 'Unit 2 — Data Link Layer Slides', type: 'ppt', url: '#', uploadedBy: 'Prof. Sandeep Kulkarni', uploadedAt: addDaysISO(-3) + 'T13:00:00', size: '6.3 MB' },
  { id: 'n11', subjectId: 'sub_se', unitNumber: 1, title: 'Unit 1 — SDLC & Agile Overview', type: 'pdf', url: '#', uploadedBy: 'Prof. Anil Verma', uploadedAt: addDaysISO(-6) + 'T15:00:00', size: '1.5 MB' },
  { id: 'n12', subjectId: 'sub_da', unitNumber: 1, title: 'Unit 1 — Asymptotic Analysis Notes', type: 'pdf', url: '#', uploadedBy: 'Dr. Priya Rathore', uploadedAt: addDaysISO(-4) + 'T11:00:00', size: '2.1 MB' },
  { id: 'n13', subjectId: 'sub_math1', unitNumber: 1, title: 'Unit 1 — Matrices & Determinants', type: 'pdf', url: '#', uploadedBy: 'Prof. Rohan Jain', uploadedAt: addDaysISO(-10) + 'T09:30:00', size: '3.4 MB' },
  { id: 'n14', subjectId: 'sub_python', unitNumber: 1, title: 'Unit 1 — Intro to C Programming', type: 'ppt', url: '#', uploadedBy: 'Dr. Priya Rathore', uploadedAt: addDaysISO(-8) + 'T12:30:00', size: '4.8 MB' },
]

// ---------------------------------------------------------------- Assignments
export const assignments: Assignment[] = [
  { id: 'a1', subjectId: 'sub_dbms', title: 'Assignment 1: ER Diagram Design', description: 'Design a complete E-R diagram for the "College Course Registration" scenario given in class. Include all entities, relationships, cardinality and keys. Draw neatly or use a tool.', dueDate: addDaysISO(3) + 'T23:59:00', maxMarks: 20, createdAt: addDaysISO(-6), unitNumber: 1 },
  { id: 'a2', subjectId: 'sub_dbms', title: 'Assignment 2: SQL Queries on Joins', description: 'Write and execute SQL queries for the Library Management schema (students, books, issue). Cover inner/outer joins, sub-queries, group by and views.', dueDate: addDaysISO(-2) + 'T23:59:00', maxMarks: 15, createdAt: addDaysISO(-12), unitNumber: 2 },
  { id: 'a3', subjectId: 'sub_os', title: 'Assignment 1: CPU Scheduling Simulation', description: 'Implement FCFS, SJF and Round Robin in C/Python for the given process table. Submit code + Gantt chart screenshots + wait/turnaround tables.', dueDate: addDaysISO(5) + 'T23:59:00', maxMarks: 20, createdAt: addDaysISO(-5), unitNumber: 2 },
  { id: 'a4', subjectId: 'sub_os', title: 'Assignment 2: Banker\u2019s Algorithm', description: 'Simulate Banker\u2019s algorithm for the resource allocation state given. Determine safe sequence or report deadlock. Show all work.', dueDate: addDaysISO(-4) + 'T23:59:00', maxMarks: 10, createdAt: addDaysISO(-14), unitNumber: 3 },
  { id: 'a5', subjectId: 'sub_cn', title: 'Assignment 1: Subnetting Design', description: 'Design an IPv4 subnet plan for a campus of 5 departments (min 60 hosts each) from 192.168.10.0/24. Show each subnet address, mask, usable range.', dueDate: addDaysISO(2) + 'T23:59:00', maxMarks: 15, createdAt: addDaysISO(-4), unitNumber: 3 },
  { id: 'a6', subjectId: 'sub_cn', title: 'Assignment 2: CRC Error Detection', description: 'Compute CRC for given data and generator polynomial. Write a short program to verify remainder on a corrupted frame.', dueDate: addDaysISO(-3) + 'T23:59:00', maxMarks: 10, createdAt: addDaysISO(-13), unitNumber: 2 },
  { id: 'a7', subjectId: 'sub_se', title: 'Assignment 1: SRS for Hostel Portal', description: 'Prepare a complete SRS (Software Requirements Specification) for the SBNITM Hostel Allotment Portal following IEEE 830 format.', dueDate: addDaysISO(6) + 'T23:59:00', maxMarks: 20, createdAt: addDaysISO(-3), unitNumber: 1 },
  { id: 'a8', subjectId: 'sub_da', title: 'Assignment 1: DP — LCS & Knapsack', description: 'Implement LCS and 0/1 Knapsack using dynamic programming with memo tables. Analyse time complexity in your report.', dueDate: addDaysISO(1) + 'T23:59:00', maxMarks: 15, createdAt: addDaysISO(-4), unitNumber: 2 },
  { id: 'a9', subjectId: 'sub_math1', title: 'Tutorial 1: Matrices', description: 'Solve problems 1.1–1.15 from the prescribed text on rank, echelon form and eigenvalues.', dueDate: addDaysISO(-1) + 'T23:59:00', maxMarks: 10, createdAt: addDaysISO(-9), unitNumber: 1 },
  { id: 'a10', subjectId: 'sub_python', title: 'Lab 1: C Fundamentals', description: 'Write C programs for arithmetic operations, leap-year check and grade calculator. Submit .c files + output screenshots.', dueDate: addDaysISO(4) + 'T23:59:00', maxMarks: 10, createdAt: addDaysISO(-5), unitNumber: 1 },
]

// ---------------------------------------------------------------- Submissions
export const submissions: Submission[] = [
  // Student 1 (Aarav) — the default demo student
  { id: 's1', assignmentId: 'a2', studentId: 'u_s1', submittedAt: addDaysISO(-3) + 'T18:12:00', fileName: 'aarav_sql_joins.sql', fileSize: '8 KB', content: 'SQL queries covering all join types with explanatory comments.', marks: 14, feedback: 'Excellent use of outer joins. Watch GROUP BY grouping on non-key columns.', gradedAt: addDaysISO(-1) + 'T10:00:00' },
  { id: 's2', assignmentId: 'a4', studentId: 'u_s1', submittedAt: addDaysISO(-5) + 'T20:41:00', fileName: 'bankers_algorithm.py', fileSize: '12 KB', content: 'Simulation with safe-sequence detection and step-by-step output.', marks: 9, feedback: 'Correct safe sequence. Add deadlock trace for full marks.', gradedAt: addDaysISO(-3) + 'T15:30:00' },
  { id: 's3', assignmentId: 'a6', studentId: 'u_s1', submittedAt: addDaysISO(-4) + 'T17:05:00', fileName: 'crc_check.c', fileSize: '6 KB', content: 'CRC-CCITT implementation with frame corruption test.', marks: 9, feedback: 'Solid. Try burst-error detection next time.', gradedAt: addDaysISO(-2) + 'T09:45:00' },
  // Other students (for faculty review queue)
  { id: 's4', assignmentId: 'a2', studentId: 'u_s2', submittedAt: addDaysISO(-3) + 'T19:02:00', fileName: 'ananya_joins.sql', fileSize: '9 KB', content: 'All queries working with documented results.', marks: 15, feedback: 'Perfect score. Neat formatting.', gradedAt: addDaysISO(-1) + 'T10:02:00' },
  { id: 's5', assignmentId: 'a2', studentId: 'u_s3', submittedAt: addDaysISO(-2) + 'T21:30:00', fileName: 'vivaan_dbms.sql', fileSize: '7 KB', content: 'Queries attempt all join types; one view query incorrect.', marks: 11, feedback: 'Fix the view definition — missing GROUP BY. Resubmit optional.', gradedAt: addDaysISO(-1) + 'T12:00:00' },
  { id: 's6', assignmentId: 'a2', studentId: 'u_s4', submittedAt: addDaysISO(-2) + 'T22:15:00', fileName: 'ishita_db.sql', fileSize: '11 KB', content: 'Complete with additional practice queries.', marks: 13, feedback: 'Good. Try correlated subqueries for bonus.', gradedAt: addDaysISO(-1) + 'T12:10:00' },
  { id: 's7', assignmentId: 'a2', studentId: 'u_s5', submittedAt: addDaysISO(-1) + 'T16:40:00', fileName: 'kabir_sql.sql', fileSize: '5 KB', content: 'Submission includes partial work — Q1-3 only.', marks: undefined, feedback: undefined },
  { id: 's8', assignmentId: 'a2', studentId: 'u_s6', submittedAt: addDaysISO(-1) + 'T18:55:00', fileName: 'saanvi_queries.sql', fileSize: '10 KB', content: 'Full coverage with execution screenshots.', marks: undefined, feedback: undefined },
  { id: 's9', assignmentId: 'a2', studentId: 'u_s7', submittedAt: addDaysISO(-1) + 'T20:20:00', fileName: 'advait_dbms.sql', fileSize: '6 KB', content: 'Submitted for grading.', marks: undefined, feedback: undefined },
  { id: 's10', assignmentId: 'a4', studentId: 'u_s3', submittedAt: addDaysISO(-3) + 'T19:11:00', fileName: 'bankers_vivaan.py', fileSize: '13 KB', content: 'Working simulation.', marks: undefined, feedback: undefined },
  { id: 's11', assignmentId: 'a4', studentId: 'u_s5', submittedAt: addDaysISO(-3) + 'T20:33:00', fileName: 'kabir_bankers.py', fileSize: '9 KB', content: 'Submitted for grading.', marks: undefined, feedback: undefined },
  { id: 's12', assignmentId: 'a6', studentId: 'u_s4', submittedAt: addDaysISO(-3) + 'T21:48:00', fileName: 'ishita_crc.c', fileSize: '5 KB', content: 'Correct remainder check.', marks: undefined, feedback: undefined },
]

// ---------------------------------------------------------------- Attendance (last ~10 class dates per subject)
function buildAttendance(): AttendanceRecord[] {
  const recs: AttendanceRecord[] = []
  const studentIds = ['u_s1', 'u_s2', 'u_s3', 'u_s4', 'u_s5', 'u_s6', 'u_s7', 'u_s8']
  // Deterministic-ish pattern per student so some are below 75%
  const patterns: Record<string, string> = {
    u_s1: 'PPPPAPPPPP PPPPALPPPP PPPPPPLPPP PPPPAPPPPP',
    u_s2: 'PPPPPPPPPP PPPPPPPPPP PPPPPPPPPP PPPPPPPPPP',
    u_s3: 'PPAPPLPPAP PPPALPPAPP PPPAPLPPAP PPPAPPLPPA',
    u_s4: 'PPPPPPPPPP PPPALPPPPP PPPPPPPPLP PPPPPPPPPP',
    u_s5: 'PPAPPLAPPA PPPAPPLAPP APPAPPLAPP APPPALAPPA',
    u_s6: 'PPPPALPPPP PPPPPPPPPA PPPPPLPPPP PPPPPPPPPP',
    u_s7: 'PPAPPLPPAP APPAPPLPAP PPAPPLPAPP APPPAPPLAP',
    u_s8: 'PPPPPPPPPP PPPPPPPPPP PPPPPPPPPP PPPPPPPPPP',
  }
  // Build 40 class dates going back from ~2 days ago
  const dates: string[] = []
  let d = new Date()
  d.setDate(d.getDate() - 2)
  while (dates.length < 40) {
    const day = d.getDay()
    if (day !== 0) dates.unshift(d.toISOString().slice(0, 10))
    d.setDate(d.getDate() - 1)
  }
  const subjectIds = ['sub_dbms', 'sub_os', 'sub_cn', 'sub_se', 'sub_da', 'sub_cnlab']
  // Each subject gets a subset of dates (staggered) to mimic real timetable
  let idx = 0
  for (const subId of subjectIds) {
    const step = subId === 'sub_cnlab' ? 5 : 2
    const subDates = dates.filter((_, i) => i % step === 0).slice(0, 18)
    for (const studentId of studentIds) {
      const pat = patterns[studentId].replace(/ /g, '')
      let p = idx % pat.length
      for (const date of subDates) {
        const ch = pat[p % pat.length]
        p++
        if (ch === ' ') continue
        const status = ch === 'P' ? 'present' : ch === 'A' ? 'absent' : 'leave'
        recs.push({ id: `att_${subId}_${studentId}_${date}`, subjectId: subId, studentId, date, status })
      }
      idx++
    }
  }
  return recs
}
export const attendanceRecords: AttendanceRecord[] = buildAttendance()

// ---------------------------------------------------------------- Quizzes
export const quizzes: Quiz[] = [
  {
    id: 'q1', subjectId: 'sub_dbms', title: 'Internal Test 1 — ER Model & Relational Algebra', durationMinutes: 12, totalMarks: 10,
    openFrom: addDaysISO(-5) + 'T09:00:00', openUntil: addDaysISO(3) + 'T23:59:00',
    questions: [
      { id: 'qq1', text: 'Which of the following is NOT a property of the relational model?', options: ['Tuple ordering is significant', 'Attribute values are atomic', 'Relation is a set of tuples', 'Each attribute has a domain'], correctIndex: 0, unitNumber: 2 },
      { id: 'qq2', text: 'A super key is: ', options: ['A set of attributes that uniquely identifies a tuple', 'The minimal candidate key', 'Always a single attribute', 'A foreign key with no constraint'], correctIndex: 0, unitNumber: 1 },
      { id: 'qq3', text: 'Which operation is used to combine rows of two relations that have the same attribute values?', options: ['Projection', 'Natural Join', 'Cartesian Product', 'Division'], correctIndex: 1, unitNumber: 2 },
      { id: 'qq4', text: 'In the three-schema architecture, the view level is described by the:', options: ['Physical schema', 'Logical schema', 'External schema', 'Internal schema'], correctIndex: 2, unitNumber: 1 },
      { id: 'qq5', text: 'A relation is in 2NF if it is in 1NF and:', options: ['Every non-key attribute is fully dependent on the primary key', 'It has no transitive dependency', 'Every determinant is a candidate key', 'All attributes are atomic'], correctIndex: 0, unitNumber: 3 },
      { id: 'qq6', text: 'Which SQL clause filters groups created by GROUP BY?', options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'], correctIndex: 1, unitNumber: 2 },
      { id: 'qq7', text: 'The result of performing an equijoin between R(A,B) and S(B,C) has how many columns?', options: ['2', '3', '4', '5'], correctIndex: 1, unitNumber: 2 },
      { id: 'qq8', text: 'A weak entity set is identified by:', options: ['Its own primary key', 'A discriminator + owner\u2019s key', 'A surrogate key alone', 'Any candidate key'], correctIndex: 1, unitNumber: 1 },
      { id: 'qq9', text: 'Which operator returns tuples that are in R but not in S?', options: ['Union', 'Set Difference', 'Intersection', 'Cross Product'], correctIndex: 1, unitNumber: 2 },
      { id: 'qq10', text: 'The process of decomposing a relation to remove redundancy is called:', options: ['Normalization', 'Indexing', 'Serialization', 'Encapsulation'], correctIndex: 0, unitNumber: 3 },
    ],
  },
  {
    id: 'q2', subjectId: 'sub_os', title: 'Internal Test 1 — Scheduling & Synchronization', durationMinutes: 10, totalMarks: 10,
    openFrom: addDaysISO(-4) + 'T09:00:00', openUntil: addDaysISO(6) + 'T23:59:00',
    questions: [
      { id: 'qq11', text: 'In Round Robin scheduling, the parameter that controls responsiveness is:', options: ['Priority', 'Time quantum', 'Burst time', 'Arrival time'], correctIndex: 1, unitNumber: 2 },
      { id: 'qq12', text: 'Which scheduling algorithm can cause starvation?', options: ['Round Robin', 'FCFS', 'Priority scheduling', 'SJF (non-preemptive, equal arrival)'], correctIndex: 2, unitNumber: 2 },
      { id: 'qq13', text: 'The critical section problem requires that:', options: ['At most one process is in CS at a time', 'All processes enter CS in fixed order', 'No process ever waits', 'Processes run forever'], correctIndex: 0, unitNumber: 2 },
      { id: 'qq14', text: 'A semaphore initialized to 1 is called a:', options: ['Counting semaphore', 'Binary semaphore / mutex', 'Monitors', 'Spinlock only'], correctIndex: 1, unitNumber: 2 },
      { id: 'qq15', text: 'The PCB does NOT contain:', options: ['Process state', 'Program counter', 'System clock time', 'CPU registers'], correctIndex: 2, unitNumber: 1 },
      { id: 'qq16', text: 'Which of the following is a system call for process creation?', options: ['fork()', 'exit()', 'wait()', 'exec()'], correctIndex: 0, unitNumber: 1 },
      { id: 'qq17', text: 'A race condition occurs when:', options: ['Two processes share no data', 'Multiple processes access shared data concurrently', 'A process terminates early', 'The CPU is idle'], correctIndex: 1, unitNumber: 2 },
      { id: 'qq18', text: 'In SJF, the process chosen next has:', options: ['Smallest burst time', 'Largest burst time', 'Smallest arrival time', 'Highest priority'], correctIndex: 0, unitNumber: 2 },
      { id: 'qq19', text: 'The average waiting time is minimized by:', options: ['FCFS', 'LJF', 'SJF', 'Random'], correctIndex: 2, unitNumber: 2 },
      { id: 'qq20', text: 'A thread shares which of the following with its process?', options: ['Stack', 'Registers', 'Address space & global data', 'Program counter'], correctIndex: 2, unitNumber: 1 },
    ],
  },
  {
    id: 'q3', subjectId: 'sub_cn', title: 'Internal Test 1 — Network Fundamentals', durationMinutes: 10, totalMarks: 10,
    openFrom: addDaysISO(-3) + 'T09:00:00', openUntil: addDaysISO(7) + 'T23:59:00',
    questions: [
      { id: 'qq21', text: 'Which layer of the OSI model is responsible for end-to-end delivery?', options: ['Network', 'Transport', 'Data Link', 'Session'], correctIndex: 1, unitNumber: 1 },
      { id: 'qq22', text: 'Which topology requires a central hub?', options: ['Star', 'Ring', 'Bus', 'Mesh'], correctIndex: 0, unitNumber: 1 },
      { id: 'qq23', text: 'The TCP/IP model has how many layers?', options: ['3', '4', '5', '7'], correctIndex: 1, unitNumber: 1 },
      { id: 'qq24', text: 'CRC is used for:', options: ['Flow control', 'Error detection', 'Framing', 'Addressing'], correctIndex: 1, unitNumber: 2 },
      { id: 'qq25', text: 'In CSMA/CD, CD stands for:', options: ['Collision Detection', 'Channel Distribution', 'Carrier Delay', 'Code Division'], correctIndex: 0, unitNumber: 2 },
      { id: 'qq26', text: 'The default subnet mask for a Class C network is:', options: ['255.0.0.0', '255.255.0.0', '255.255.255.0', '255.255.255.255'], correctIndex: 2, unitNumber: 3 },
      { id: 'qq27', text: 'Which protocol provides connection-oriented reliable transport?', options: ['UDP', 'TCP', 'IP', 'ARP'], correctIndex: 1, unitNumber: 4 },
      { id: 'qq28', text: 'The three-way handshake establishes a:', options: ['UDP connection', 'TCP connection', 'IP session', 'ARP cache'], correctIndex: 1, unitNumber: 4 },
      { id: 'qq29', text: 'Which protocol resolves IP to MAC address?', options: ['DNS', 'DHCP', 'ARP', 'ICMP'], correctIndex: 2, unitNumber: 3 },
      { id: 'qq30', text: 'Which is an application-layer protocol?', options: ['TCP', 'HTTP', 'IP', 'Ethernet'], correctIndex: 1, unitNumber: 5 },
    ],
  },
  {
    id: 'q4', subjectId: 'sub_se', title: 'Internal Test 1 — SDLC & Requirements', durationMinutes: 10, totalMarks: 10,
    openFrom: addDaysISO(-2) + 'T09:00:00', openUntil: addDaysISO(8) + 'T23:59:00',
    questions: [
      { id: 'qq31', text: 'The waterfall model is best suited when:', options: ['Requirements are clear and stable', 'Requirements change often', 'The project is exploratory', 'Users are not involved'], correctIndex: 0, unitNumber: 1 },
      { id: 'qq32', text: 'An SRS primarily specifies:', options: ['The design of modules', 'Functional and non-functional requirements', 'The test plan', 'The budget'], correctIndex: 1, unitNumber: 1 },
      { id: 'qq33', text: 'Agile development emphasizes:', options: ['Comprehensive documentation', 'Individuals and interactions over processes', 'Big-bang delivery', 'Fixed requirements'], correctIndex: 1, unitNumber: 1 },
      { id: 'qq34', text: 'Feasibility analysis is done during the:', options: ['Requirements phase', 'Maintenance phase', 'Testing phase', 'Coding phase'], correctIndex: 0, unitNumber: 1 },
      { id: 'qq35', text: 'Which is NOT a functional requirement?', options: ['The system must process 1000 orders/hr', 'The UI must use brand colors', 'Login must verify credentials', 'Reports must be printable'], correctIndex: 1, unitNumber: 1 },
      { id: 'qq36', text: 'A use case diagram shows:', options: ['Class relationships', 'Actors and system functions', 'State transitions', 'Sequence of messages'], correctIndex: 1, unitNumber: 1 },
    ],
  },
]

// ---------------------------------------------------------------- Attempts
export const quizAttempts = [
  { id: 'qa1', quizId: 'q1', studentId: 'u_s1', answers: [0, 0, 1, 2, 0, 1, 1, 1, 1, 0], score: 10, total: 10, submittedAt: addDaysISO(-2) + 'T10:30:00', timeTakenSec: 486 },
  { id: 'qa2', quizId: 'q2', studentId: 'u_s1', answers: [1, 2, 0, 1, 2, 0, 1, 0, 2, 2], score: 8, total: 10, submittedAt: addDaysISO(-1) + 'T11:05:00', timeTakenSec: 402 },
  { id: 'qa3', quizId: 'q3', studentId: 'u_s1', answers: [1, 0, 1, 1, 0, 2, 1, 1, 2, 1], score: 7, total: 10, submittedAt: addDaysISO(-1) + 'T14:20:00', timeTakenSec: 455 },
  { id: 'qa4', quizId: 'q1', studentId: 'u_s2', answers: [0, 0, 1, 2, 0, 1, 1, 1, 1, 0], score: 10, total: 10, submittedAt: addDaysISO(-2) + 'T10:31:00', timeTakenSec: 470 },
  { id: 'qa5', quizId: 'q1', studentId: 'u_s3', answers: [0, 0, 1, 2, 1, 1, 1, 1, 1, 0], score: 9, total: 10, submittedAt: addDaysISO(-2) + 'T10:34:00', timeTakenSec: 512 },
  { id: 'qa6', quizId: 'q1', studentId: 'u_s4', answers: [0, 0, 1, 2, 0, 1, 0, 1, 1, 0], score: 9, total: 10, submittedAt: addDaysISO(-2) + 'T10:29:00', timeTakenSec: 498 },
  { id: 'qa7', quizId: 'q1', studentId: 'u_s5', answers: [0, 0, 1, 2, 0, 1, 1, 2, 1, 0], score: 9, total: 10, submittedAt: addDaysISO(-2) + 'T10:36:00', timeTakenSec: 505 },
]

// ---------------------------------------------------------------- Announcements
export const announcements: Announcement[] = [
  { id: 'an1', title: 'RTU End-Semester Exam Time Table Released', body: 'The RTU B.Tech 5th-semester end-semester exams begin from 5th January. Download the detailed date sheet from the exam cell portal. Hall tickets will be available 7 days prior.', category: 'exam', target: 'CSE Sem 5', postedBy: 'Dr. Meena Sharma', postedAt: addDaysISO(-1) + 'T09:00:00', pinned: true, approved: true, branch: 'CSE', semester: 5 },
  { id: 'an2', title: 'Internal Test 2 Schedule for CSE Sem 5', body: 'Internal Test 2 for all 5th-semester subjects will be held in the last week of December. Units 4 and 5 will be the focus. Bring your own answer sheets.', category: 'exam', target: 'CSE Sem 5', postedBy: 'Dr. Rajesh Choudhary', postedAt: addDaysISO(-2) + 'T11:30:00', pinned: true, approved: true, branch: 'CSE', semester: 5 },
  { id: 'an3', title: 'TechnoFest 2026 — Registration Open', body: 'Annual technical fest "SBNITM TechnoVerse 2026" is scheduled for 15–17 March. Registrations open for coding, robotics and circuit design events. Contact the student council for details.', category: 'event', target: 'All Students', postedBy: 'Student Council', postedAt: addDaysISO(-3) + 'T14:00:00', approved: true },
  { id: 'an4', title: 'Attendance Below 75% — Mandatory Counselling', body: 'Students with attendance below 75% in any subject are required to attend counselling with the HOD on Friday. Bring a guardian letter for exemption review.', category: 'academic', target: 'CSE Sem 5', postedBy: 'Dr. Rajesh Choudhary', postedAt: addDaysISO(-4) + 'T10:15:00', approved: true, branch: 'CSE', semester: 5 },
  { id: 'an5', title: 'Library Extended Hours During Exams', body: 'The central library will remain open from 8 AM to 10 PM starting next week to support exam preparation.', category: 'general', target: 'All Students', postedBy: 'Librarian', postedAt: addDaysISO(-5) + 'T16:45:00', approved: true },
  { id: 'an6', title: 'Campus Placement Drive — TechCorp', body: 'TechCorp Solutions will conduct an on-campus drive for 2027 batch. Pre-placement talk on 22 Dec, 10 AM, Seminar Hall B. Register by 20 Dec.', category: 'event', target: 'All Students', postedBy: 'Training & Placement Cell', postedAt: addDaysISO(-6) + 'T12:00:00', approved: true },
  { id: 'an7', title: 'Pending: Sports Meet Notice', body: 'Annual sports meet — inter-department. This notice is awaiting HOD approval.', category: 'event', target: 'All Students', postedBy: 'Prof. Rohan Jain', postedAt: addDaysISO(-1) + 'T18:00:00', approved: false },
]

// ---------------------------------------------------------------- Timetable (CSE Sem 5, Mon-Sat)
export const timetable: TimetableSlot[] = [
  { id: 'tt1', day: 0, start: '09:00', end: '10:00', subjectId: 'sub_dbms', type: 'lecture', room: 'CR-201' },
  { id: 'tt2', day: 0, start: '10:15', end: '11:15', subjectId: 'sub_os', type: 'lecture', room: 'CR-202' },
  { id: 'tt3', day: 0, start: '11:30', end: '12:30', subjectId: 'sub_cn', type: 'lecture', room: 'CR-203' },
  { id: 'tt4', day: 0, start: '13:30', end: '14:30', subjectId: 'sub_se', type: 'lecture', room: 'CR-201' },
  { id: 'tt5', day: 0, start: '14:45', end: '15:45', subjectId: 'sub_da', type: 'lecture', room: 'CR-204' },
  { id: 'tt6', day: 1, start: '09:00', end: '10:00', subjectId: 'sub_os', type: 'lecture', room: 'CR-202' },
  { id: 'tt7', day: 1, start: '10:15', end: '11:15', subjectId: 'sub_dbms', type: 'lecture', room: 'CR-201' },
  { id: 'tt8', day: 1, start: '11:30', end: '13:30', subjectId: 'sub_cnlab', type: 'lab', room: 'CL-2' },
  { id: 'tt9', day: 1, start: '14:00', end: '15:00', subjectId: 'sub_da', type: 'lecture', room: 'CR-204' },
  { id: 'tt10', day: 1, start: '15:15', end: '16:15', subjectId: 'sub_se', type: 'lecture', room: 'CR-201' },
  { id: 'tt11', day: 2, start: '09:00', end: '10:00', subjectId: 'sub_cn', type: 'lecture', room: 'CR-203' },
  { id: 'tt12', day: 2, start: '10:15', end: '11:15', subjectId: 'sub_da', type: 'lecture', room: 'CR-204' },
  { id: 'tt13', day: 2, start: '11:30', end: '12:30', subjectId: 'sub_dbms', type: 'lecture', room: 'CR-201' },
  { id: 'tt14', day: 2, start: '13:30', end: '14:30', subjectId: 'sub_em3', type: 'lecture', room: 'CR-205' },
  { id: 'tt15', day: 2, start: '14:45', end: '15:45', subjectId: 'sub_os', type: 'lecture', room: 'CR-202' },
  { id: 'tt16', day: 3, start: '09:00', end: '11:00', subjectId: 'sub_cnlab', type: 'lab', room: 'CL-2' },
  { id: 'tt17', day: 3, start: '11:15', end: '12:15', subjectId: 'sub_se', type: 'lecture', room: 'CR-201' },
  { id: 'tt18', day: 3, start: '13:30', end: '14:30', subjectId: 'sub_cn', type: 'lecture', room: 'CR-203' },
  { id: 'tt19', day: 3, start: '14:45', end: '15:45', subjectId: 'sub_dbms', type: 'lecture', room: 'CR-201' },
  { id: 'tt20', day: 4, start: '09:00', end: '10:00', subjectId: 'sub_da', type: 'lecture', room: 'CR-204' },
  { id: 'tt21', day: 4, start: '10:15', end: '11:15', subjectId: 'sub_cn', type: 'lecture', room: 'CR-203' },
  { id: 'tt22', day: 4, start: '11:30', end: '12:30', subjectId: 'sub_os', type: 'lecture', room: 'CR-202' },
  { id: 'tt23', day: 4, start: '14:00', end: '15:00', subjectId: 'sub_em3', type: 'lecture', room: 'CR-205' },
  { id: 'tt24', day: 4, start: '15:15', end: '16:15', subjectId: 'sub_se', type: 'lecture', room: 'CR-201' },
  { id: 'tt25', day: 5, start: '09:00', end: '10:00', subjectId: 'sub_dbms', type: 'lecture', room: 'CR-201' },
  { id: 'tt26', day: 5, start: '10:15', end: '11:15', subjectId: 'sub_da', type: 'lecture', room: 'CR-204' },
  { id: 'tt27', day: 5, start: '11:30', end: '12:30', subjectId: 'sub_se', type: 'lecture', room: 'CR-201' },
]

// ---------------------------------------------------------------- Derivation helpers (used by store + views)
export function getSubjectById(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id)
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id)
}

export function studentSubjects(user: User): Subject[] {
  return subjects.filter((s) => s.branch === user.branch && s.semester === user.semester)
}

export function facultySubjects(facultyId: string): Subject[] {
  return subjects.filter((s) => s.facultyId === facultyId)
}

export function subjectUnits(subjectId: string, unitSource: Unit[] = units): Unit[] {
  return unitSource.filter((u) => u.subjectId === subjectId).sort((a, b) => a.unitNumber - b.unitNumber)
}

export function subjectNotes(subjectId: string, noteSource: Note[] = notes): Note[] {
  return noteSource.filter((n) => n.subjectId === subjectId)
}

export function subjectAssignments(subjectId: string, assignmentSource: Assignment[] = assignments): Assignment[] {
  return assignmentSource.filter((a) => a.subjectId === subjectId)
}

export function subjectQuizzes(subjectId: string, quizSource: Quiz[] = quizzes): Quiz[] {
  return quizSource.filter((q) => q.subjectId === subjectId)
}

export function buildStudentSubjectProgress(
  studentId: string,
  branch: BranchCode,
  semester: number,
  records: AttendanceRecord[] = attendanceRecords,
): SubjectWithProgress[] {
  const subs = subjects.filter((s) => s.branch === branch && s.semester === semester)
  return subs.map((sub) => {
    const recs = records.filter((r) => r.subjectId === sub.id && r.studentId === studentId)
    const attended = recs.length
    const present = recs.filter((r) => r.status === 'present').length
    const absent = recs.filter((r) => r.status === 'absent').length
    const leave = recs.filter((r) => r.status === 'leave').length
    const percentage = attended
      ? Math.round((present / attended) * 100)
      : 0
    // classes needed to reach 75%: solve (p + x)/(n + x) >= 0.75
    let classesToReach75 = 0
    if (percentage < 75) {
      classesToReach75 = Math.max(0, Math.ceil((0.75 * attended - present) / 0.25))
    }
    return { ...sub, attended, present, absent, leave, percentage, classesToReach75 }
  })
}

export function buildStudentAssignments(
  studentId: string,
  branch: BranchCode,
  semester: number,
  assignmentSource: Assignment[] = assignments,
  submissionSource: Submission[] = submissions,
): StudentAssignmentView[] {
  const subs = subjects.filter((s) => s.branch === branch && s.semester === semester)
  const list: StudentAssignmentView[] = []
  for (const sub of subs) {
    for (const a of assignmentSource.filter((x) => x.subjectId === sub.id)) {
      const submission = submissionSource.find((s) => s.assignmentId === a.id && s.studentId === studentId)
      const status = submission ? (submission.marks !== undefined ? 'graded' : 'submitted') : 'pending'
      list.push({
        ...a,
        subjectName: sub.name,
        subjectCode: sub.code,
        submission,
        status,
        daysLeft: Math.ceil((new Date(a.dueDate).getTime() - Date.now()) / 86400000),
      })
    }
  }
  return list.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
}
