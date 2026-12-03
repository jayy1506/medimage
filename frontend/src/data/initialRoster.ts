export interface ManagedUser {
  id: string;
  email: string;
  full_name: string;
  username?: string;
  role: "student" | "faculty" | "admin";
  status: "active" | "disabled" | "pending_first_login";
  created_at: string;
  temporary_password?: string;
  force_password_change?: boolean;
}

export const mergeRosterLists = (primary: ManagedUser[], secondary: ManagedUser[]): ManagedUser[] => {
  const map = new Map<string, ManagedUser>();
  for (const u of secondary) {
    if (u?.email) map.set(u.email.toLowerCase().trim(), u);
  }
  for (const u of primary) {
    if (u?.email) map.set(u.email.toLowerCase().trim(), u);
  }
  return Array.from(map.values());
};

export const INITIAL_ROSTER_USERS: ManagedUser[] = [
  {
    id: "u-1",
    email: "jthakre62@gmail.com",
    full_name: "Jay Thakre",
    role: "admin",
    status: "active",
    created_at: "2026-10-29T10:00:00Z",
    temporary_password: "Jay@1523",
    force_password_change: false
  },
  {
    id: "u-2",
    email: "aryagawate5@gmail.com",
    full_name: "Arya Gawate",
    role: "admin",
    status: "active",
    created_at: "2026-11-24T10:00:00Z",
    temporary_password: "Arya@2006",
    force_password_change: false
  },
  {
    id: "u-3",
    email: "jaythakre128@gmail.com",
    full_name: "Dr. Jay Thakre",
    role: "faculty",
    status: "active",
    created_at: "2026-10-30T00:00:00Z",
    temporary_password: "JAY!@#$",
    force_password_change: false
  },
  {
    id: "u-4",
    email: "cheekuv1523@gmail.com",
    full_name: "Cheeku V",
    role: "student",
    status: "active",
    created_at: "2026-10-30T00:00:00Z",
    temporary_password: "Cheeku1523",
    force_password_change: false
  },
  { id: "u-101", email: "sohamgaul@gmail.com", full_name: "Soham Gaul", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-102", email: "daraut4118@gmail.com", full_name: "Darshan Raut", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-103", email: "sc2024fe00085@dmiher.edu.in", full_name: "Alfiya Anjum Qureshi", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-104", email: "gauravpohane2712@gmail.com", full_name: "Gaurav Pohane", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-105", email: "sc2024fe00089@dmiher.edu.in", full_name: "Daksh Dhanjode", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-106", email: "saadkamp21@gmail.com", full_name: "Saad Amin Rizwan", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-107", email: "ap7571762@gmail.com", full_name: "Anand tale", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-108", email: "krutikakale06@gmail.com", full_name: "Krutika Surendra Kale", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-109", email: "dhanshree1426@gmail.com", full_name: "Dhanshree Nardelwar", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-110", email: "saipraveenanulu17@gmail.com", full_name: "Saipraveena Nulu", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-111", email: "sc2024fe00173@dmiher.edu.in", full_name: "Tejaswini P. Khelkar", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-112", email: "freeu5306@gmail.com", full_name: "PRIYANSHU LOKHANDE", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-113", email: "bsawarbande@gmail.com", full_name: "Bhavini Murlidhar Sawarbande", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-114", email: "vasundhararatnaparkhi487@gmail.com", full_name: "Wasundhara Ratnaparkhi", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-115", email: "tejaswasuryawanshi@gmail.com", full_name: "Tejaswa Premkumar Suryawanshi", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-116", email: "thomaresayali@gmail.com", full_name: "Sayali Thomare", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-117", email: "sc2024fe00118@dmiher.edu.in", full_name: "Tushar Sanjay Agrawal", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-118", email: "ruthvikajampana@gmail.com", full_name: "Jampana Ruthvika", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-119", email: "anaskhan2006k@gmail.com", full_name: "Mohammad Anas Amanullah Khan", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-120", email: "palaknandane10@gmail.com", full_name: "Palak Vitthal Nandane", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-121", email: "yashpalsodkar@gmail.com", full_name: "Yash Palsodkar", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-122", email: "thakareharshal200@gmail.com", full_name: "Harshal Thakare", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-123", email: "sc2024fe00008@dmiher.edu.in", full_name: "Phalguni Pund", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-124", email: "devmaskar01@gmail.com", full_name: "Dev Maskar", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-124b", email: "dmet1222032.feat@dmiher.edu.in", full_name: "Dev Maskar (Institutional)", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-125", email: "sanikasakhale03@gmail.com", full_name: "Sanika Sakhale", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-126", email: "rg228321@gmail.com", full_name: "Rishabh Gupta", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-127", email: "sc2024fe00018@dmiher.edu.in", full_name: "Saloni Sawarkar", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-128", email: "thakareswaraj18@gmail.com", full_name: "Swaraj Rajendra Thakare", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-129", email: "amansheikh9451@gmail.com", full_name: "Aman Sheikh", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-130", email: "ishantpuri1312@gmail.com", full_name: "Ishant A Puri", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-131", email: "karandeaachal@gmail.com", full_name: "Aachal Karande", role: "student", status: "active", created_at: "2026-12-03T08:00:00Z", temporary_password: "Feat@123", force_password_change: true }
];
