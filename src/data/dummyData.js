// Dummy Users Data
export const DUMMY_USERS = {
  'admin@insure.com': {
    id: 1,
    name: 'Admin User',
    email: 'admin@insure.com',
    password: 'admin',
    role: 'admin',
    joinDate: '2024-01-15'
  },
  'agent@insure.com': {
    id: 2,
    name: 'Agent Smith',
    email: 'agent@insure.com',
    password: 'agent',
    role: 'agent',
    assignedCustomers: [3, 4],
    joinDate: '2024-02-20'
  },
  'customer1@insure.com': {
    id: 3,
    name: 'Alice Johnson',
    email: 'customer1@insure.com',
    password: 'customer',
    role: 'customer',
    joinDate: '2024-03-10'
  },
  'customer2@insure.com': {
    id: 4,
    name: 'Bob Williams',
    email: 'customer2@insure.com',
    password: 'customer',
    role: 'customer',
    joinDate: '2024-03-15'
  },
  'customer3@insure.com': {
    id: 5,
    name: 'Carol Davis',
    email: 'customer3@insure.com',
    password: 'customer',
    role: 'customer',
    joinDate: '2024-04-01'
  }
};

// Dummy Policies Data
export const DUMMY_POLICIES = [
  {
    id: 1,
    name: 'Comprehensive Health Shield',
    category: 'Health',
    premium: 1200,
    coverage: 500000,
    description: 'Extensive health coverage for you and your family with worldwide protection.',
    features: ['Dental & Vision', 'Emergency Coverage', 'Preventive Care', 'Prescription Drugs'],
    popularity: 95
  },
  {
    id: 2,
    name: 'SecureDrive Auto Plan',
    category: 'Auto',
    premium: 800,
    coverage: 100000,
    description: 'Complete protection for your vehicle against all odds with 24/7 roadside assistance.',
    features: ['Collision Coverage', 'Liability Protection', 'Comprehensive', 'Rental Car'],
    popularity: 88
  },
  {
    id: 3,
    name: 'HomeGuard Plus',
    category: 'Home',
    premium: 1500,
    coverage: 1000000,
    description: 'Protect your home and belongings from unforeseen events with premium coverage.',
    features: ['Property Damage', 'Liability', 'Natural Disasters', 'Personal Property'],
    popularity: 92
  },
  {
    id: 4,
    name: 'TravelSafe Voyager',
    category: 'Travel',
    premium: 300,
    coverage: 50000,
    description: 'Worry-free travel with our comprehensive travel insurance for all your adventures.',
    features: ['Trip Cancellation', 'Medical Emergency', 'Baggage Loss', 'Travel Delay'],
    popularity: 78
  },
  {
    id: 5,
    name: 'LifeGuard Pro',
    category: 'Life',
    premium: 2000,
    coverage: 2000000,
    description: 'Secure your family\'s future with our comprehensive life insurance plan.',
    features: ['Term Life', 'Whole Life', 'Critical Illness', 'Accidental Death'],
    popularity: 85
  }
];

// Dummy Customer Data
export const DUMMY_CUSTOMER_DATA = {
  3: {
    policies: [
      {
        policyId: 1,
        purchaseDate: '2023-05-10',
        status: 'Active',
        nextDueDate: '2025-10-05',
        premium: 1200,
        coverage: 500000
      },
      {
        policyId: 2,
        purchaseDate: '2023-08-15',
        status: 'Active',
        nextDueDate: '2025-09-15',
        premium: 800,
        coverage: 100000
      }
    ],
    claims: [
      {
        claimId: 101,
        policyId: 1,
        claimDate: '2024-01-20',
        amount: 25000,
        status: 'Approved',
        description: 'Hospitalization for minor surgery.',
        type: 'Medical'
      },
      {
        claimId: 102,
        policyId: 2,
        claimDate: '2024-03-22',
        amount: 5000,
        status: 'Pending',
        description: 'Minor dent repair after parking lot incident.',
        type: 'Auto'
      }
    ]
  },
  4: {
    policies: [
      {
        policyId: 3,
        purchaseDate: '2023-02-01',
        status: 'Active',
        nextDueDate: '2026-02-01',
        premium: 1500,
        coverage: 1000000
      }
    ],
    claims: [
      {
        claimId: 103,
        policyId: 3,
        claimDate: '2024-06-15',
        amount: 12000,
        status: 'Processing',
        description: 'Water damage repair from pipe burst.',
        type: 'Home'
      }
    ]
  },
  5: {
    policies: [
      {
        policyId: 4,
        purchaseDate: '2024-01-15',
        status: 'Active',
        nextDueDate: '2025-01-15',
        premium: 300,
        coverage: 50000
      },
      {
        policyId: 5,
        purchaseDate: '2024-02-20',
        status: 'Active',
        nextDueDate: '2025-02-20',
        premium: 2000,
        coverage: 2000000
      }
    ],
    claims: [
      {
        claimId: 104,
        policyId: 4,
        claimDate: '2024-07-10',
        amount: 8000,
        status: 'Approved',
        description: 'Trip cancellation due to medical emergency.',
        type: 'Travel'
      }
    ]
  }
};

// Dummy Notifications Data
export const DUMMY_NOTIFICATIONS = {
  'admin': [
    {
      id: 1,
      text: 'Agent Smith just approved a claim worth $5,000.',
      time: '10m ago',
      type: 'claim'
    },
    {
      id: 2,
      text: 'New policy "LifeGuard Pro" has been created successfully.',
      time: '1h ago',
      type: 'policy'
    },
    {
      id: 3,
      text: 'System maintenance scheduled for tonight at 2:00 AM.',
      time: '3h ago',
      type: 'system'
    },
    {
      id: 4,
      text: 'New user registration: Carol Davis',
      time: '5h ago',
      type: 'user'
    }
  ],
  'agent': [
    {
      id: 1,
      text: 'Claim #102 from Alice Johnson is pending your review.',
      time: '30m ago',
      type: 'claim'
    },
    {
      id: 2,
      text: 'Bob Williams policy is up for renewal in 15 days.',
      time: '2d ago',
      type: 'policy'
    },
    {
      id: 3,
      text: 'New sales commission report for Q2 is available.',
      time: '5d ago',
      type: 'system'
    },
    {
      id: 4,
      text: 'You have 3 new client inquiries this week.',
      time: '1w ago',
      type: 'client'
    }
  ],
  'customer': [
    {
      id: 1,
      text: 'Your premium for SecureDrive Auto Plan is due on 2025-09-15.',
      time: '1d ago',
      type: 'policy'
    },
    {
      id: 2,
      text: 'Your claim #101 has been approved! Payment processed.',
      time: '3d ago',
      type: 'claim'
    },
    {
      id: 3,
      text: 'Check out our new TravelSafe Voyager policy with 20% discount!',
      time: '7d ago',
      type: 'policy'
    },
    {
      id: 4,
      text: 'Policy renewal reminder: HomeGuard Plus expires in 30 days.',
      time: '2w ago',
      type: 'reminder'
    }
  ]
};

// Dummy Claims Data
export const claims = [
  {
    id: 101,
    customerId: 3,
    customerName: 'Alice Johnson',
    policyId: 1,
    policyName: 'Comprehensive Health Shield',
    claimDate: '2024-01-20',
    amount: 25000,
    status: 'Approved',
    description: 'Hospitalization for minor surgery',
    type: 'Medical'
  },
  {
    id: 102,
    customerId: 3,
    customerName: 'Alice Johnson',
    policyId: 2,
    policyName: 'SecureDrive Auto Plan',
    claimDate: '2024-03-22',
    amount: 5000,
    status: 'Pending',
    description: 'Minor dent repair after parking lot incident',
    type: 'Auto'
  },
  {
    id: 103,
    customerId: 4,
    customerName: 'Bob Williams',
    policyId: 3,
    policyName: 'HomeGuard Plus',
    claimDate: '2024-06-15',
    amount: 12000,
    status: 'Processing',
    description: 'Water damage repair from pipe burst',
    type: 'Home'
  },
  {
    id: 104,
    customerId: 5,
    customerName: 'Carol Davis',
    policyId: 4,
    policyName: 'TravelSafe Voyager',
    claimDate: '2024-07-10',
    amount: 8000,
    status: 'Approved',
    description: 'Trip cancellation due to medical emergency',
    type: 'Travel'
  }
];

// Dummy Analytics Data
export const ANALYTICS_DATA = {
  sales: [
    { label: 'Jan', value: 65 },
    { label: 'Feb', value: 59 },
    { label: 'Mar', value: 80 },
    { label: 'Apr', value: 81 },
    { label: 'May', value: 56 },
    { label: 'Jun', value: 75 },
  ],
  policyDistribution: [
    { label: 'Health', value: 45, color: '#3b82f6' },
    { label: 'Auto', value: 25, color: '#8b5cf6' },
    { label: 'Home', value: 20, color: '#10b981' },
    { label: 'Travel', value: 10, color: '#f59e0b' },
  ],
  revenue: [
    { label: 'Q1', value: 125000 },
    { label: 'Q2', value: 150000 },
    { label: 'Q3', value: 175000 },
    { label: 'Q4', value: 200000 },
  ],
  userGrowth: [
    { label: 'Jan', value: 100 },
    { label: 'Feb', value: 150 },
    { label: 'Mar', value: 200 },
    { label: 'Apr', value: 280 },
    { label: 'May', value: 350 },
    { label: 'Jun', value: 420 },
  ]
};

// Dummy Users Data (alternative export)
export const users = Object.values(DUMMY_USERS);

// Dummy Policies Data (alternative export)
export const policies = DUMMY_POLICIES;

// Export everything as default
export default {
  DUMMY_USERS,
  DUMMY_POLICIES,
  DUMMY_CUSTOMER_DATA,
  DUMMY_NOTIFICATIONS,
  claims,
  users,
  policies,
  ANALYTICS_DATA
};