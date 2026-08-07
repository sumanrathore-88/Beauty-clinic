export const summaryCards = [
  {
    id: 1,
    title: "Total Invoice",
    value: 815,
    change: "+2.45%",
    trend: "up",
    color: "pink",
  },
  {
    id: 2,
    title: "Paid Invoice",
    value: 430,
    change: "+3.68%",
    trend: "up",
    color: "green",
  },
  {
    id: 3,
    title: "Pending",
    value: 205,
    change: "-1.20%",
    trend: "down",
    color: "pink",
  },
  {
    id: 4,
    title: "Overdue",
    value: 180,
    change: "+0.84%",
    trend: "up",
    color: "green",
  },
];

export const customerOptions = [
  "All Customer",
  "Sarah Miller",
  "Claire Thompson",
  "Ethan Hughes",
  "Hannah Lee",
  "Grace Parker",
  "Emma Wilson",
  "Daniel Evans",
  "Victor Ramirez",
  "Julia Watson",
  "Maurice Galley",
];

export const statusOptions = [
  "All Status",
  "Paid",
  "Pending",
  "Overdue",
];

export const paymentMethodOptions = [
  "Credit Card",
  "Paypal",
  "Bank Transfer",
];

const paymentsData = [
  {
    id: "BT-INV-001",
    patient: "Sarah Miller",
    treatment: "Facial Rejuvenation",
    paymentMethod: "Credit Card",
    amount: 300,
    date: "2028-09-20",
    status: "Paid",
    image:
      "https://randomuser.me/api/portraits/women/32.jpg",
  },
  {
    id: "BT-INV-002",
    patient: "Claire Thompson",
    treatment: "Lip Fillers",
    paymentMethod: "Credit Card",
    amount: 250,
    date: "2028-09-22",
    status: "Paid",
    image:
      "https://randomuser.me/api/portraits/women/45.jpg",
  },
  {
    id: "BT-INV-003",
    patient: "Ethan Hughes",
    treatment: "Tattoo Removal",
    paymentMethod: "Paypal",
    amount: 500,
    date: "2028-09-23",
    status: "Paid",
    image:
      "https://randomuser.me/api/portraits/men/41.jpg",
  },
  {
    id: "BT-INV-004",
    patient: "Hannah Lee",
    treatment: "Acne Treatment",
    paymentMethod: "Credit Card",
    amount: 150,
    date: "2028-09-24",
    status: "Pending",
    image:
      "https://randomuser.me/api/portraits/women/56.jpg",
  },
  {
    id: "BT-INV-005",
    patient: "Grace Parker",
    treatment: "Scar Removal Surgery",
    paymentMethod: "Credit Card",
    amount: 700,
    date: "2028-09-25",
    status: "Paid",
    image:
      "https://randomuser.me/api/portraits/women/58.jpg",
  },
  {
    id: "BT-INV-006",
    patient: "Emma Wilson",
    treatment: "Chemical Peels",
    paymentMethod: "Bank Transfer",
    amount: 200,
    date: "2028-09-26",
    status: "Paid",
    image:
      "https://randomuser.me/api/portraits/women/61.jpg",
  },
  {
    id: "BT-INV-007",
    patient: "Daniel Evans",
    treatment: "Microdermabrasion",
    paymentMethod: "Credit Card",
    amount: 350,
    date: "2028-09-27",
    status: "Pending",
    image:
      "https://randomuser.me/api/portraits/men/62.jpg",
  },
  {
    id: "BT-INV-008",
    patient: "Victor Ramirez",
    treatment: "Body Contouring",
    paymentMethod: "Paypal",
    amount: 800,
    date: "2028-09-28",
    status: "Pending",
    image:
      "https://randomuser.me/api/portraits/men/63.jpg",
  },
  {
    id: "BT-INV-009",
    patient: "Julia Watson",
    treatment: "Botox Injections",
    paymentMethod: "Credit Card",
    amount: 280,
    date: "2028-09-29",
    status: "Pending",
    image:
      "https://randomuser.me/api/portraits/women/64.jpg",
  },
  {
    id: "BT-INV-010",
    patient: "Maurice Galley",
    treatment: "Laser Hair Removal",
    paymentMethod: "Bank Transfer",
    amount: 450,
    date: "2028-09-30",
    status: "Paid",
    image:
      "https://randomuser.me/api/portraits/men/65.jpg",
  },
];

export default paymentsData;