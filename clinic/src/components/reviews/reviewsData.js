const reviewsData = [
  {
    id: "RV-001",
    patient: "Daniel Evans",
    doctor: "Dr. Lawson",
    treatment: "Microdermabrasion",
    date: "Wednesday, 20 Sep 2028",
    time: "11:45 AM",
    rating: 5,
    archived: false,
    avatar:
      "https://randomuser.me/api/portraits/men/62.jpg",
    review:
      "The microdermabrasion treatment was amazing! My skin feels so much smoother now. I highly recommend Dr. Lawson for anyone looking to refresh their skin.",
  },
  {
    id: "RV-002",
    patient: "Emma Wilson",
    doctor: "Dr. Clark",
    treatment: "Chemical Peels",
    date: "Tuesday, 19 Sep 2028",
    time: "2:15 PM",
    rating: 4,
    archived: false,
    avatar:
      "https://randomuser.me/api/portraits/women/61.jpg",
    review:
      "The chemical peel worked wonders on my skin, though the recovery took a few days. I'm really pleased with the outcome, and Dr. Clark was supportive throughout the process.",
  },
  {
    id: "RV-003",
    patient: "Grace Parker",
    doctor: "Dr. Olivia",
    treatment:
      "Scar Removal Surgery",
    date: "Monday, 18 Sep 2028",
    time: "10:30 AM",
    rating: 5,
    archived: false,
    avatar:
      "https://randomuser.me/api/portraits/women/58.jpg",
    review:
      "Dr. Olivia is the best. She explained everything about my upcoming scar removal surgery. I feel reassured and confident in her expertise, and I'm looking forward to the results!",
  },
  {
    id: "RV-004",
    patient: "Hannah Lee",
    doctor: "Dr. Ross",
    treatment:
      "Acne Treatment",
    date: "Saturday, 16 Sep 2028",
    time: "1:00 PM",
    rating: 4,
    archived: false,
    avatar:
      "https://randomuser.me/api/portraits/women/56.jpg",
    review:
      "Effective acne treatment, though a bit of skin sensitivity after. Overall, I'm happy with the results. Dr. Ross was very patient and took the time to explain the aftercare in detail.",
  },
  {
    id: "RV-005",
    patient: "Ethan Hughes",
    doctor: "Dr. Foster",
    treatment:
      "Tattoo Removal",
    date: "Friday, 15 Sep 2028",
    time: "5:00 PM",
    rating: 5,
    archived: false,
    avatar:
      "https://randomuser.me/api/portraits/men/41.jpg",
    review:
      "Excellent service! The tattoo removal process was smooth and professional. I was a bit nervous going in, but Dr. Foster explained everything in detail, which made me feel confident.",
  },
  {
    id: "RV-006",
    patient:
      "Claire Thompson",
    doctor: "Dr. Grant",
    treatment: "Lip Fillers",
    date: "Thursday, 14 Sep 2028",
    time: "3:30 PM",
    rating: 4,
    archived: false,
    avatar:
      "https://randomuser.me/api/portraits/women/45.jpg",
    review:
      "Great experience, though some swelling post treatment. Dr. Grant was very attentive. She made sure I was comfortable throughout the procedure and checked in on me during recovery.",
  },
  {
    id: "RV-007",
    patient: "Sarah Miller",
    doctor: "Dr. Olivia",
    treatment:
      "Facial Rejuvenation",
    date: "Tuesday, 12 Sep 2028",
    time: "2:00 PM",
    rating: 5,
    archived: false,
    avatar:
      "https://randomuser.me/api/portraits/women/32.jpg",
    review:
      "Dr. Olivia is amazing! My skin feels rejuvenated and looks better than ever. The results are more than I expected, and the clinic's atmosphere is so relaxing. I will definitely come back for more treatments.",
  },
];

export default reviewsData;

export const treatmentOptions = [
  "All Treatments",
  "Microdermabrasion",
  "Chemical Peels",
  "Scar Removal Surgery",
  "Acne Treatment",
  "Tattoo Removal",
  "Lip Fillers",
  "Facial Rejuvenation",
];

export const ratingOptions = [
  "All Ratings",
  "5 Stars",
  "4 Stars",
  "3 Stars",
  "2 Stars",
  "1 Star",
];