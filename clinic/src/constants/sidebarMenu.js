import {
  FiGrid,
  FiUsers,
  FiUser,
  FiCalendar,
  FiActivity,
  FiStar,
  FiCreditCard,
  FiMessageCircle,
} from "react-icons/fi";

const sidebarMenu = [
  {
    id: 1,
    title: "Dashboard",
    href: "/dashboard",
    icon: FiGrid,
  },
  {
    id: 2,
    title: "Patients",
    href: "/patients",
    icon: FiUsers,
  },
  {
    id: 3,
    title: "Doctors",
    href: "/doctors",
    icon: FiUser,
  },
  {
    id: 4,
    title: "Appointments",
    href: "/appointments",
    icon: FiCalendar,
  },
  {
    id: 5,
    title: "Surgery Schedule",
    href: "/surgery",
    icon: FiActivity,
  },
  {
    id: 6,
    title: "Treatments",
    href: "/treatments",
    icon: FiActivity,
  },
  {
    id: 7,
    title: "Reviews",
    href: "/reviews",
    icon: FiStar,
  },
  {
    id: 8,
    title: "Payments",
    href: "/payments",
    icon: FiCreditCard,
  },
  {
    id: 9,
    title: "Messages",
    href: "/messages",
    icon: FiMessageCircle,
    badge: 6,
  },
];

export default sidebarMenu;