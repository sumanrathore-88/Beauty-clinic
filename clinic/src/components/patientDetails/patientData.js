const patientData = {
  id: "PB-001",

  // Profile
  image: "https://randomuser.me/api/portraits/women/32.jpg",
  name: "Emma Watson",
  age: 28,
  gender: "Female",
  bloodGroup: "O+",
  status: "Active",

  phone: "+1 (234) 567-890",
  email: "emma.watson@example.com",

  // Personal Information
  dob: "15 March 1996",
  address: "221B Baker Street, New York",
  nationality: "American",
  occupation: "Software Engineer",
  maritalStatus: "Single",
  emergencyContact: "+1 (987) 654-321",

  // Medical Information
  height: "172 cm",
  weight: "68 kg",
  allergies: "Penicillin, Dust",
  conditions: "Hypertension",
  medications: "Amlodipine 5mg",

  // Treatment
  treatment: {
    name: "Laser Skin Rejuvenation",
    doctor: "Dr. Olivia Grant",
    startDate: "12 Aug 2028",
    endDate: "12 Sep 2028",
    status: "In Progress",
    progress: 72,
  },

  // Assigned Doctor
  assignedDoctor: {
    id: "DB-001",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Dr. Olivia Grant",
    specialization: "Dermatologist",
    experience: "12 Years",
    rating: 4.9,
    phone: "+1 (555) 123-4567",
    email: "olivia@clinic.com",
  },

  // Notes
  notes: [
    {
      id: 1,
      doctor: "Dr. Olivia Grant",
      date: "12 Sep 2028",
      text:
        "Patient is recovering well. Continue moisturizer twice daily.",
    },
    {
      id: 2,
      doctor: "Dr. David Carter",
      date: "18 Sep 2028",
      text:
        "Schedule follow-up appointment after 2 weeks.",
    },
  ],

  // Reports
  reports: [
    {
      id: 1,
      title: "Blood Test",
      type: "PDF",
      size: "2.1 MB",
      date: "12 Sep 2028",
    },
    {
      id: 2,
      title: "MRI Scan",
      type: "PDF",
      size: "7.8 MB",
      date: "18 Sep 2028",
    },
  ],

  // Billing
  billing: [
    {
      id: "INV-001",
      date: "12 Sep 2028",
      amount: "$320",
      status: "Paid",
    },
    {
      id: "INV-002",
      date: "22 Sep 2028",
      amount: "$180",
      status: "Pending",
    },
  ],

  // Recovery Chart
  recovery: [20, 35, 48, 62, 78, 92],
};

export default patientData;