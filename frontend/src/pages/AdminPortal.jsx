import { createElement, useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  CarFront,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Download,
  Eye,
  LayoutDashboard,
  LogOut,
  ReceiptText,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { CertificateModal } from "./CustomerCertificates.jsx";
import "./admin.css";

const API_ORIGIN = (import.meta.env.VITE_API_URL || "http://localhost:5000")
  .replace(/\/+$/, "")
  .replace(/\/api$/, "");
const API_ROOT = `${API_ORIGIN}/api`;
const COPY = {
  en: {
    brand: "TEME UPHOLSTERY",
    portal: "MAIN ADMINISTRATION",
    loginTitle: "Main administrator sign in",
    loginHint: "Review workshop performance, orders, and officer expenses.",
    registerTitle: "Create main admin account",
    registerHint: "Set up the main administrator account for this workshop.",
    fullName: "Full name",
    phone: "Phone number",
    password: "Password",
    confirmPassword: "Confirm password",
    secret: "Main admin secret key",
    signIn: "Sign in securely",
    createAccount: "Create admin account",
    switchRegister: "First time here? Create the main admin account",
    switchLogin: "Already registered? Sign in",
    officerLogin: "Go to officer sign in",
    language: "Language",
    passwordMismatch: "The passwords do not match.",
    passwordLength: "Use a password with at least 8 characters.",
    adminOnly: "This account does not have main-admin access.",
    authRequired: "Main administrator sign-in is required.",
    loading: "Loading accounting records…",
    loadError: "Unable to load main admin records.",
    overview: "Overview",
    orders: "All orders",
    expenses: "All expenses",
    officers: "Officers",
    customers: "Customers",
    reports: "Reports",
    reportTitle: "Workshop performance report",
    reportHint: "Review each officer’s orders, payments, remaining balance, expenses, and net gain.",
    officerDirectory: "Officer directory",
    officerDirectoryHint: "Review each officer’s current period performance and records.",
    customerRecords: "Customer records",
    customerHint: "Search repeat customers and review their complete order and photo history.",
    customerHistory: "Customer history",
    viewCustomer: "View history",
    viewCertificate: "View certificate",
    certificateLoading: "Loading certificate…",
    customerCount: "Customers",
    membershipId: "Membership ID",
    membershipPending: "Assigned after the first completed service",
    lastVisit: "Last order",
    deleteCustomer: "Delete customer",
    deleteCustomerTitle: "Permanently delete this customer?",
    deleteCustomerPrompt: "This permanently deletes the customer’s membership ID, linked orders, and all before/after photos. This cannot be undone.",
    customerDeleted: "Customer, membership ID, and linked order history were deleted.",
    customerSearch: "Search name, phone, plate, or vehicle…",
    orderHistory: "Order history",
    archivedService: "Archived completed service",
    noCustomers: "No customer records found.",
    noCustomerOrders: "This customer has no linked orders.",
    auditBy: "Closed by",
    activeOfficers: "Active accounts",
    formerOfficer: "Former officer",
    removeOfficer: "Remove account",
    removeOfficerTitle: "Remove this officer account?",
    removeOfficerPrompt: "This permanently deletes the officer account, all linked orders and expenses, and all order photos. Closed audit summaries remain in reports. This cannot be undone.",
    removeOfficerConfirm: "Remove account",
    cancel: "Cancel",
    viewOfficerRecords: "View officer records",
    viewDetails: "View details",
    orderCount: "Orders",
    expenseCount: "Expense entries",
    agreedValue: "Agreed order value",
    outstanding: "Outstanding balance",
    currentPeriod: "Current period",
    currentPeriodHint: "Activity since the last closed audit. Unpaid balances are carried forward separately.",
    auditDate: "Audit close date",
    closeAudit: "Close audit",
    auditPrompt: "Close this officer’s current accounting period. The dated summary will be kept in audit history, and new activity will start in a fresh period. Orders, expenses, and customer history are not deleted; unpaid balances carry forward.",
    auditHistory: "Closed audit history",
    auditClosed: "Audit closed. The officer’s new accounting period has started.",
    noAudits: "No closed audits yet.",
    deleteAudit: "Delete report",
    deleteAuditTitle: "Permanently delete this report and its records?",
    deleteAuditPrompt: "This permanently deletes the audit, orders registered during its period or with a payment received during it (including earlier orders), their photos and videos, and expenses recorded during the period. Customer membership IDs remain, and later audit summaries are recalculated. This cannot be undone.",
    auditDeleted: "Audit report deleted. {orders} orders and {expenses} expenses were removed; later audit summaries were recalculated.",
    periodStart: "Period start",
    openingBalance: "Opening balance",
    closingBalance: "Closing balance",
    auditSnapshots: "Audit snapshots",
    period: "Report period",
    periodAll: "All time",
    periodMonth: "This month",
    periodYear: "This year",
    reportOrders: "Orders by officer",
    collectedVsExpenses: "Received payments vs expenses",
    expenseBreakdown: "Expense breakdown",
    expenseItems: "Entries",
    exportCsv: "Download CSV",
    noReportData: "No records for this report period.",
    viewOrder: "Full order",
    fullOrder: "Full order record",
    customerInfo: "Customer information",
    vehicleInfo: "Vehicle information",
    vehicleModel: "Car model / brand",
    serviceInfo: "Requested services",
    customerProperties: "Items found in vehicle",
    orderTimeline: "Order timeline",
    createdAt: "Registered",
    completedAt: "Finished",
    remainingDue: "Remaining due",
    noPhotos: "No photos recorded",
    expenseReason: "Expense reason",
    no: "No",
    accountRemoved: "Officer account, orders, expenses, and order photos were deleted. Audit summaries were retained.",
    accountNotFound: "The officer account could not be found. Refresh the list and retry if records remain.",
    endpointNotAvailable: "The deployed server returned 404. Deploy the updated backend API, then refresh and try again.",
    overviewEyebrow: "WORKSHOP ACCOUNTING",
    welcome: "Workshop at a glance",
    welcomeHint: "A live view of officer activity, orders, and recorded spending.",
    totalOrders: "Total orders",
    pendingOrders: "Open orders",
    completedOrders: "Completed",
    officersCount: "Officers",
    collected: "Payments received",
    expensesTotal: "Total expenses",
    netIncome: "Net collected",
    netHint: "Payments received minus recorded expenses",
    officerActivity: "Officer performance",
    officerActivityHint: "Current-period totals for each officer; unpaid balances from earlier periods remain visible.",
    recentOrders: "Recent orders",
    orderRecords: "Order records",
    expenseRecords: "Expense records",
    allOfficers: "All officers",
    filterOfficer: "Filter by officer",
    search: "Search records…",
    officer: "Officer",
    customer: "Customer",
    vehicle: "Vehicle",
    services: "Services",
    received: "Received",
    totalPrice: "Agreed total",
    balance: "Balance",
    status: "Status",
    delivery: "Delivery",
    orderDate: "Registered",
    expense: "Expense",
    reason: "Reason",
    date: "Date",
    amount: "Amount",
    phoneLabel: "Phone",
    ordersLabel: "Orders",
    open: "Open",
    finished: "Finished",
    net: "Net",
    noOfficers: "No officer accounts yet",
    noOrders: "No order records found",
    noExpenses: "No expense records found",
    noActivity: "No officer activity yet.",
    unknownOfficer: "Unknown officer",
    refresh: "Refresh records",
    signOut: "Sign out",
    officerWorkspace: "Officer workspace",
    all: "All",
    receivedStatus: "Received",
    inProgress: "In progress",
    completed: "Completed",
    paymentMethod: "Payment method",
    yes: "Yes",
    cash: "Cash",
    bankTransfer: "Bank transfer",
    details: "Full order record",
    color: "Color preference",
    design: "Design notes",
    property: "Items found in vehicle",
    beforePhotos: "Vehicle intake photos",
    finishedPhotos: "Completion photos",
    customerComment: "Customer comment",
    customerInterview: "Customer video interview",
    noInterview: "No customer interview recorded.",
    paymentHistory: "Payment history",
    advancePayment: "Advance",
    finalPayment: "Final payment",
    viewPhoto: "Open photo",
    photoPreview: "Photo preview",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    expenseOverview: "Expenses",
    accountCreated: "Admin account created. You are signed in.",
  },
  am: {
    brand: "ተሜ አፕሆልስተሪ",
    portal: "ዋና አስተዳደር",
    loginTitle: "የዋና አስተዳዳሪ መግቢያ",
    loginHint: "የስራ ቦታውን አፈጻጸም፣ ትዕዛዞችን እና ወጪዎችን ይመልከቱ።",
    registerTitle: "የዋና አስተዳዳሪ መለያ ይፍጠሩ",
    registerHint: "ለዚህ የስራ ቦታ የዋና አስተዳዳሪ መለያ ያዘጋጁ።",
    fullName: "ሙሉ ስም",
    phone: "ስልክ ቁጥር",
    password: "የይለፍ ቃል",
    confirmPassword: "የይለፍ ቃሉን ያረጋግጡ",
    secret: "የዋና አስተዳዳሪ ሚስጥር ቁልፍ",
    signIn: "በደህና ይግቡ",
    createAccount: "የአስተዳዳሪ መለያ ይፍጠሩ",
    switchRegister: "የመጀመሪያ ጊዜ ነው? ዋና አስተዳዳሪ ይፍጠሩ",
    switchLogin: "ቀድሞ ተመዝግበዋል? ይግቡ",
    officerLogin: "ወደ ሰራተኛ መግቢያ ይመለሱ",
    language: "ቋንቋ",
    passwordMismatch: "የይለፍ ቃሎቹ አይዛመዱም።",
    passwordLength: "ቢያንስ 8 ቁምፊ ያለው የይለፍ ቃል ይጠቀሙ።",
    adminOnly: "ይህ መለያ የዋና አስተዳዳሪ ፈቃድ የለውም።",
    authRequired: "የዋና አስተዳዳሪ መግቢያ ያስፈልጋል።",
    loading: "የሂሳብ መረጃዎች በመጫን ላይ…",
    loadError: "የዋና አስተዳዳሪ መረጃዎችን መጫን አልተቻለም።",
    overview: "አጠቃላይ እይታ",
    orders: "ሁሉም ትዕዛዞች",
    expenses: "ሁሉም ወጪዎች",
    officers: "ሰራተኞች",
    customers: "ደንበኞች",
    reports: "ሪፖርቶች",
    reportTitle: "የስራ ቦታ አፈጻጸም ሪፖርት",
    reportHint: "የእያንዳንዱን ሰራተኛ ትዕዛዞች፣ የተቀበለ ክፍያ፣ ቀሪ ሂሳብ፣ ወጪና የተጣራ ገቢ ይመልከቱ።",
    officerDirectory: "የሰራተኞች ዝርዝር",
    officerDirectoryHint: "የእያንዳንዱን ሰራተኛ የአሁኑ ጊዜ አፈጻጸምና መዝገቦች ይመልከቱ።",
    customerRecords: "የደንበኞች መዝገብ",
    customerHint: "ተመላሽ ደንበኞችን ይፈልጉ እና ሙሉ የትዕዛዝና የፎቶ ታሪካቸውን ይመልከቱ።",
    customerHistory: "የደንበኛ ታሪክ",
    viewCustomer: "ታሪክ ይመልከቱ",
    viewCertificate: "ሰርተፍኬት ይመልከቱ",
    certificateLoading: "ሰርተፍኬቱን በመጫን ላይ…",
    customerCount: "ደንበኞች",
    membershipId: "የአባልነት መለያ",
    membershipPending: "የመጀመሪያ አገልግሎት ሲጠናቀቅ ይመደባል",
    lastVisit: "የመጨረሻ ትዕዛዝ",
    deleteCustomer: "ደንበኛን ሰርዝ",
    deleteCustomerTitle: "ይህን ደንበኛ ሙሉ በሙሉ ይሰርዙ?",
    deleteCustomerPrompt: "የደንበኛውን የአባልነት መለያ፣ ተያያዥ ትዕዛዞችና ከመጀመሪያ/ከመጨረሻ የተነሱ ፎቶዎችን በቋሚነት ይሰርዛል። ይህን መቀልበስ አይቻልም።",
    customerDeleted: "ደንበኛው፣ የአባልነት መለያውና ተያያዥ የትዕዛዝ ታሪኩ ተሰርዟል።",
    customerSearch: "ስም፣ ስልክ፣ ታርጋ ወይም መኪና ይፈልጉ…",
    orderHistory: "የትዕዛዝ ታሪክ",
    archivedService: "የተቀመጠ የተጠናቀቀ አገልግሎት",
    noCustomers: "የደንበኛ መዝገብ አልተገኘም።",
    noCustomerOrders: "ይህ ደንበኛ የተያያዙ ትዕዛዞች የሉትም።",
    auditBy: "የዘጋው",
    activeOfficers: "ንቁ መለያዎች",
    formerOfficer: "የቀድሞ ሰራተኛ",
    removeOfficer: "መለያ አስወግድ",
    removeOfficerTitle: "የዚህን ሰራተኛ መለያ ያስወግዱ?",
    removeOfficerPrompt: "የሰራተኛውን መለያ፣ ተያያዥ ትዕዛዞች፣ ወጪዎችና የትዕዛዝ ፎቶዎችን በቋሚነት ይሰርዛል። የተዘጉ የኦዲት ማጠቃለያዎች በሪፖርት ውስጥ ይቆያሉ። ይህን መቀልበስ አይቻልም።",
    removeOfficerConfirm: "መለያ አስወግድ",
    cancel: "ይቅር",
    viewOfficerRecords: "የሰራተኛ መዝገቦችን ይመልከቱ",
    viewDetails: "ዝርዝር ይመልከቱ",
    orderCount: "ትዕዛዞች",
    expenseCount: "የወጪ መዝገቦች",
    agreedValue: "የተስማሙበት የትዕዛዝ ዋጋ",
    outstanding: "ያልተከፈለ ቀሪ ሂሳብ",
    currentPeriod: "የአሁኑ ጊዜ",
    currentPeriodHint: "ከመጨረሻው ኦዲት ጀምሮ ያለ እንቅስቃሴ። ያልተከፈሉ ሂሳቦች በተለይ ይተላለፋሉ።",
    auditDate: "የኦዲት መዝጊያ ቀን",
    closeAudit: "ኦዲት ዝጋ",
    auditPrompt: "የዚህን ሰራተኛ የአሁኑን የሂሳብ ጊዜ ይዝጉ። በቀን የተመዘገበው ማጠቃለያ በኦዲት ታሪክ ይቀመጣል፣ አዲስ እንቅስቃሴም በአዲስ ጊዜ ይጀምራል። ትዕዛዞች፣ ወጪዎችና የደንበኛ ታሪክ አይሰረዙም፤ ያልተከፈሉ ሂሳቦች ይተላለፋሉ።",
    auditHistory: "የተዘጉ ኦዲቶች ታሪክ",
    auditClosed: "ኦዲቱ ተዘግቷል። የሰራተኛው አዲስ የሂሳብ ጊዜ ተጀምሯል።",
    noAudits: "የተዘጋ ኦዲት የለም።",
    deleteAudit: "ሪፖርቱን ሰርዝ",
    deleteAuditTitle: "ይህን ሪፖርትና ተያያዥ መዝገቦቹን በቋሚነት ይሰርዙ?",
    deleteAuditPrompt: "ኦዲቱን፣ በዚህ ጊዜ የተመዘገቡ ወይም ክፍያ የተቀበሉ ትዕዛዞችን (ከዚህ በፊት የተመዘገቡትንም ጨምሮ)፣ ፎቶዎችንና ቪዲዮዎችን እና በዚህ ጊዜ የተመዘገቡ ወጪዎችን በቋሚነት ይሰርዛል። የደንበኛ መለያዎች ይቀመጣሉ፣ ቀጣይ የኦዲት ማጠቃለያዎችም እንደገና ይሰላሉ። ይህን መቀልበስ አይቻልም።",
    auditDeleted: "የኦዲት ሪፖርቱ ተሰርዟል። {orders} ትዕዛዞችና {expenses} ወጪዎች ተወግደዋል፤ ቀጣይ የኦዲት ማጠቃለያዎች እንደገና ተሰልተዋል።",
    periodStart: "የጊዜው መጀመሪያ",
    openingBalance: "የመክፈቻ ቀሪ ሂሳብ",
    closingBalance: "የመዝጊያ ቀሪ ሂሳብ",
    auditSnapshots: "የኦዲት ማጠቃለያዎች",
    period: "የሪፖርት ጊዜ",
    periodAll: "ሁሉም ጊዜ",
    periodMonth: "ይህ ወር",
    periodYear: "ይህ ዓመት",
    reportOrders: "ትዕዛዞች በሰራተኛ",
    collectedVsExpenses: "የተቀበለ ክፍያ ከወጪ ጋር",
    expenseBreakdown: "የወጪ ዝርዝር ትንተና",
    expenseItems: "መዝገቦች",
    exportCsv: "CSV ያውርዱ",
    noReportData: "በዚህ የሪፖርት ጊዜ መዝገብ የለም።",
    viewOrder: "ሙሉ ትዕዛዝ",
    fullOrder: "ሙሉ የትዕዛዝ መዝገብ",
    customerInfo: "የደንበኛ መረጃ",
    vehicleInfo: "የተሽከርካሪ መረጃ",
    vehicleModel: "የመኪና ሞዴል / ብራንድ",
    serviceInfo: "የተጠየቁ አገልግሎቶች",
    customerProperties: "በተሽከርካሪው የተገኙ እቃዎች",
    orderTimeline: "የትዕዛዝ ታሪክ",
    createdAt: "የተመዘገበበት",
    completedAt: "የተጠናቀቀበት",
    remainingDue: "የቀረ ክፍያ",
    noPhotos: "የፎቶ መዝገብ የለም",
    expenseReason: "የወጪ ምክንያት",
    no: "አይ",
    accountRemoved: "የሰራተኛ መለያ፣ ትዕዛዞች፣ ወጪዎችና ፎቶዎች ተሰርዘዋል። የኦዲት ማጠቃለያዎች ተጠብቀዋል።",
    accountNotFound: "የሰራተኛው መለያ አልተገኘም። ዝርዝሩን ያድሱና መዝገቦች ካሉ እንደገና ይሞክሩ።",
    endpointNotAvailable: "በተሰማራው አገልጋይ 404 ተመልሷል። የተዘመነውን backend API ካሰማሩ በኋላ ያድሱና እንደገና ይሞክሩ።",
    overviewEyebrow: "የስራ ቦታ ሂሳብ",
    welcome: "የስራ ቦታው አጠቃላይ እይታ",
    welcomeHint: "የሰራተኞች ስራ፣ ትዕዛዞች እና የተመዘገቡ ወጪዎች ማጠቃለያ።",
    totalOrders: "ጠቅላላ ትዕዛዞች",
    pendingOrders: "ክፍት ትዕዛዞች",
    completedOrders: "የተጠናቀቁ",
    officersCount: "ሰራተኞች",
    collected: "የተቀበለ ክፍያ",
    expensesTotal: "ጠቅላላ ወጪ",
    netIncome: "የተጣራ ገቢ",
    netHint: "የተቀበለ ክፍያ ከተመዘገበ ወጪ በኋላ",
    officerActivity: "የሰራተኛ አፈጻጸም",
    officerActivityHint: "የእያንዳንዱ ሰራተኛ የአሁኑ ጊዜ ማጠቃለያ፤ ከቀድሞ ጊዜ ያልተከፈሉ ሂሳቦች ይታያሉ።",
    recentOrders: "የቅርብ ጊዜ ትዕዛዞች",
    orderRecords: "የትዕዛዝ መዝገቦች",
    expenseRecords: "የወጪ መዝገቦች",
    allOfficers: "ሁሉም ሰራተኞች",
    filterOfficer: "በሰራተኛ ይምረጡ",
    search: "መዝገቦችን ይፈልጉ…",
    officer: "ሰራተኛ",
    customer: "ደንበኛ",
    vehicle: "ተሽከርካሪ",
    services: "አገልግሎቶች",
    received: "የተቀበለ",
    totalPrice: "የተስማሙበት ዋጋ",
    balance: "ቀሪ ሂሳብ",
    status: "ሁኔታ",
    delivery: "ማስረከቢያ",
    orderDate: "የተመዘገበበት",
    expense: "ወጪ",
    reason: "ምክንያት",
    date: "ቀን",
    amount: "መጠን",
    phoneLabel: "ስልክ",
    ordersLabel: "ትዕዛዞች",
    open: "ክፍት",
    finished: "የተጠናቀቀ",
    net: "የተጣራ",
    noOfficers: "የሰራተኛ መለያዎች የሉም",
    noOrders: "የትዕዛዝ መዝገብ አልተገኘም",
    noExpenses: "የወጪ መዝገብ አልተገኘም",
    noActivity: "የሰራተኛ እንቅስቃሴ የለም።",
    unknownOfficer: "ያልታወቀ ሰራተኛ",
    refresh: "መረጃዎችን ያድሱ",
    signOut: "ውጣ",
    officerWorkspace: "የሰራተኛ መድረክ",
    all: "ሁሉም",
    receivedStatus: "ተቀብሏል",
    inProgress: "በሂደት ላይ",
    completed: "ተጠናቋል",
    paymentMethod: "የክፍያ ዘዴ",
    yes: "አዎ",
    cash: "በጥሬ ገንዘብ",
    bankTransfer: "በባንክ ዝውውር",
    details: "ሙሉ የትዕዛዝ መዝገብ",
    color: "የቀለም ምርጫ",
    design: "የዲዛይን ማስታወሻ",
    property: "በተሽከርካሪው የተገኙ እቃዎች",
    beforePhotos: "ተሽከርካሪው ሲቀበል የተነሱ ፎቶዎች",
    finishedPhotos: "የተጠናቀቀ ስራ ፎቶዎች",
    customerComment: "የደንበኛ አስተያየት",
    customerInterview: "የደንበኛ የቪዲዮ ቃለ መጠይቅ",
    noInterview: "የደንበኛ ቃለ መጠይቅ አልተቀረጸም።",
    paymentHistory: "የክፍያ ታሪክ",
    advancePayment: "ቅድመ ክፍያ",
    finalPayment: "የመጨረሻ ክፍያ",
    viewPhoto: "ፎቶ ይክፈቱ",
    photoPreview: "የፎቶ ቅድመ እይታ",
    previousPhoto: "ያለፈው ፎቶ",
    nextPhoto: "ቀጣዩ ፎቶ",
    expenseOverview: "ወጪዎች",
    accountCreated: "የአስተዳዳሪ መለያ ተፈጥሯል። ገብተዋል።",
  },
};

async function request(path, { token, ...options } = {}) {
  const headers = new Headers(options.headers || {});
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (!(options.body instanceof FormData) && options.body) {
    headers.set("Content-Type", "application/json");
  }
  const response = await fetch(`${API_ROOT}${path}`, { ...options, headers });
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    if (!response.ok) throw new Error(`Request failed (${response.status})`);
    throw new Error("The server returned an unreadable response");
  }
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error(`The server returned an unreadable response (${response.status})`);
  }
  if (!response.ok) throw new Error(result.message || `Request failed (${response.status})`);
  return result;
}

function storedAdmin() {
  try {
    return JSON.parse(localStorage.getItem("teme-admin-user") || "null");
  } catch {
    return null;
  }
}

function money(value, language) {
  return `${Number(value || 0).toLocaleString(language === "am" ? "am-ET" : "en-US")} ${language === "am" ? "ብር" : "Birr"}`;
}

function dateLabel(value, language) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(language === "am" ? "am-ET" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function officerId(value) {
  if (!value) return "";
  return typeof value === "object" ? String(value._id || "") : String(value);
}

function officerFilterId(value) {
  return officerId(value) || "__unknown__";
}

function receivedAmount(order) {
  const total = Math.max(Number(order.totalPrice) || 0, 0);
  const historyTotal = Array.isArray(order.paymentHistory)
    ? order.paymentHistory.reduce((sum, payment) => sum + Number(payment.amount || 0), 0)
    : 0;
  const recorded = Math.max(
    Number(order.amountReceived || 0),
    Number(order.advancePayment || 0),
  );
  const inferred = order.remainingBalance == null
    ? 0
    : Math.max(total - Number(order.remainingBalance || 0), 0);
  return Math.min(total, Math.max(recorded, historyTotal) || inferred);
}

function balanceAmount(order) {
  return Math.max(Number(order.totalPrice || 0) - receivedAmount(order), 0);
}

function matchesReportPeriod(value, period) {
  if (period === "all" || period === "current") return true;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return false;
  const now = new Date();
  return period === "month"
    ? date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth()
    : date.getFullYear() === now.getFullYear();
}

function dateAfter(value, boundary) {
  if (!boundary) return true;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date > new Date(boundary);
}

function paymentAmountInPeriod(order, period, periodStart) {
  const paymentHistory = Array.isArray(order.paymentHistory) ? order.paymentHistory : [];
  if (paymentHistory.length) {
    return paymentHistory.reduce((sum, payment) => {
      const paidAt = payment.receivedAt || order.createdAt;
      return dateAfter(paidAt, periodStart) && matchesReportPeriod(paidAt, period)
        ? sum + Number(payment.amount || 0)
        : sum;
    }, 0);
  }
  return dateAfter(order.createdAt, periodStart) && matchesReportPeriod(order.createdAt, period)
    ? receivedAmount(order)
    : 0;
}

function ethiopianToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Addis_Ababa",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return parts;
}

function csvCell(value) {
  const text = String(value ?? "").replace(/\r?\n/g, " ");
  const protectedText = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${protectedText.replace(/"/g, '""')}"`;
}

function AdminAuth({ language, setLanguage, onAuthenticated }) {
  const t = useCallback((key) => COPY[language][key], [language]);
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") || "");
    if (mode === "register") {
      if (password !== form.get("confirmPassword")) {
        setError(t("passwordMismatch"));
        return;
      }
      if (password.length < 8) {
        setError(t("passwordLength"));
        return;
      }
    }

    setLoading(true);
    try {
      const path = mode === "register" ? "/auth/admin/register" : "/auth/login";
      const body = {
        phone: form.get("phone"),
        password,
        ...(mode === "register"
          ? {
              name: form.get("name"),
              adminKey: form.get("mainAdminSecret"),
            }
          : {}),
      };
      const result = await request(path, {
        method: "POST",
        body: JSON.stringify(body),
      });
      if (result.user?.role !== "admin") {
        setError(t("adminOnly"));
        return;
      }
      onAuthenticated(result);
    } catch (requestError) {
      setError(requestError.message === "Request failed (404)"
        ? COPY[language].endpointNotAvailable
        : requestError.message || COPY[language].loadError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-auth">
      <section className="admin-auth-story">
        <div className="admin-brand">
          <img src="/logo.png" alt="Teme Upholstery" />
          <span>{t("brand")}</span>
        </div>
        <div className="admin-story-copy">
          <span className="admin-eyebrow"><Activity size={15} /> {t("portal")}</span>
          <h1>{t("welcome")}<br /><em>{t("expensesTotal")}</em></h1>
          <p>{t("loginHint")}</p>
        </div>
        <div className="admin-story-foot"><ShieldCheck size={17} /> {t("portal")}</div>
      </section>
      <section className="admin-auth-panel">
        <div className="admin-auth-top">
          <a href="/" className="admin-back-link">{t("officerLogin")}</a>
          <div className="admin-language" aria-label={t("language")}>
            <button type="button" className={language === "en" ? "selected" : ""} onClick={() => setLanguage("en")}>EN</button>
            <button type="button" className={language === "am" ? "selected" : ""} onClick={() => setLanguage("am")}>አማ</button>
          </div>
        </div>
        <div className="admin-auth-form">
          <div className="admin-auth-kicker"><ShieldCheck size={15} /> {t("portal")}</div>
          <h2>{mode === "login" ? t("loginTitle") : t("registerTitle")}</h2>
          <p>{mode === "login" ? t("loginHint") : t("registerHint")}</p>
          <form onSubmit={submit}>
            {mode === "register" && <label>{t("fullName")}<input name="name" autoComplete="name" maxLength={100} required /></label>}
            <label>{t("phone")}<input name="phone" type="tel" autoComplete="tel" placeholder="+251 9..." required /></label>
            <label>{t("password")}<input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} required /></label>
            {mode === "register" && <>
              <label>{t("confirmPassword")}<input name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required /></label>
              <label>{t("secret")}<input name="mainAdminSecret" type="password" autoComplete="off" required /></label>
            </>}
            {error && <div className="admin-auth-error" role="alert">{error}</div>}
            <button type="submit" className="admin-primary-button" disabled={loading}>
              {loading ? t("loading") : mode === "login" ? t("signIn") : t("createAccount")}
            </button>
          </form>
          <button type="button" className="admin-auth-switch" onClick={() => { setError(""); setMode(mode === "login" ? "register" : "login"); }}>
            {mode === "login" ? t("switchRegister") : t("switchLogin")}
          </button>
        </div>
      </section>
    </main>
  );
}

function AdminPortal() {
  const [language, setLanguage] = useState(() => localStorage.getItem("teme-language") || "en");
  const [token, setToken] = useState(() => localStorage.getItem("teme-admin-token") || "");
  const [user, setUser] = useState(storedAdmin);
  const [officers, setOfficers] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [audits, setAudits] = useState([]);
  const [tab, setTab] = useState("overview");
  const [selectedOfficer, setSelectedOfficer] = useState("");
  const [reportPeriod, setReportPeriod] = useState("current");
  const [recordPeriod, setRecordPeriod] = useState("current");
  const [officerToRemove, setOfficerToRemove] = useState(null);
  const [deletingOfficer, setDeletingOfficer] = useState("");
  const [customerToRemove, setCustomerToRemove] = useState(null);
  const [deletingCustomer, setDeletingCustomer] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [loadingCertificate, setLoadingCertificate] = useState("");
  const [auditOfficer, setAuditOfficer] = useState(null);
  const [auditDate, setAuditDate] = useState(ethiopianToday);
  const [auditingOfficer, setAuditingOfficer] = useState("");
  const [auditToDelete, setAuditToDelete] = useState(null);
  const [deletingAudit, setDeletingAudit] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const t = useCallback((key) => COPY[language][key], [language]);

  useEffect(() => {
    localStorage.setItem("teme-language", language);
    document.documentElement.lang = language === "am" ? "am" : "en";
  }, [language]);

  const signOut = useCallback(() => {
    localStorage.removeItem("teme-admin-token");
    localStorage.removeItem("teme-admin-user");
    setToken("");
    setUser(null);
    setOfficers([]);
    setCustomers([]);
    setOrders([]);
    setExpenses([]);
    setAudits([]);
  }, []);

  const loadRecords = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const [officerResult, orderResult, expenseResult, customerResult, auditResult] = await Promise.all([
        request("/admin/officers", { token }),
        request("/orders", { token }),
        request("/expenses", { token }),
        request("/admin/customers", { token }),
        request("/admin/audits", { token }),
      ]);
      setOfficers(officerResult.officers || []);
      setOrders(orderResult.orders || []);
      setExpenses(expenseResult.expenses || []);
      setCustomers(customerResult.customers || []);
      setAudits(auditResult.audits || []);
    } catch (requestError) {
      setError(requestError.message || COPY[language].loadError);
      if (/session expired|authentication|required|account not found|administrator access/i.test(requestError.message || "")) {
        signOut();
      }
    } finally {
      setLoading(false);
    }
  }, [language, signOut, token]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  function authenticated(result) {
    localStorage.setItem("teme-admin-token", result.token);
    localStorage.setItem("teme-admin-user", JSON.stringify(result.user));
    setToken(result.token);
    setUser(result.user);
    setError("");
  }

  async function removeOfficer() {
    if (!officerToRemove) return;
    setDeletingOfficer(String(officerToRemove._id));
    setError("");
    try {
      await request(`/admin/officers/${officerToRemove._id}`, {
        method: "DELETE",
        token,
      });
      if (selectedOfficer === String(officerToRemove._id)) setSelectedOfficer("");
      setOfficerToRemove(null);
      setError("");
      setMessage(t("accountRemoved"));
      await loadRecords();
    } catch (requestError) {
      setError(requestError.message === "Request failed (404)"
        ? t("endpointNotAvailable")
        : requestError.message || t("loadError"));
    } finally {
      setDeletingOfficer("");
    }
  }

  async function closeOfficerAudit() {
    if (!auditOfficer) return;
    setAuditingOfficer(String(auditOfficer._id));
    setError("");
    try {
      await request(`/admin/officers/${auditOfficer._id}/audits`, {
        method: "POST",
        token,
        body: JSON.stringify({ closedAt: auditDate }),
      });
      setAuditOfficer(null);
      setReportPeriod("current");
      setRecordPeriod("current");
      setMessage(t("auditClosed"));
      await loadRecords();
    } catch (requestError) {
      setError(requestError.message || t("loadError"));
    } finally {
      setAuditingOfficer("");
    }
  }

  async function deleteOfficerAudit() {
    if (!auditToDelete) return;
    setDeletingAudit(String(auditToDelete._id));
    setError("");
    try {
      const result = await request(`/admin/audits/${auditToDelete._id}`, {
        method: "DELETE",
        token,
      });
      setAuditToDelete(null);
      setMessage(t("auditDeleted")
        .replace("{orders}", String(result.deletedOrders || 0))
        .replace("{expenses}", String(result.deletedExpenses || 0)));
      await loadRecords();
    } catch (requestError) {
      setError(requestError.message === "Request failed (404)"
        ? t("endpointNotAvailable")
        : requestError.message || t("loadError"));
    } finally {
      setDeletingAudit("");
    }
  }

  async function deleteCustomer() {
    if (!customerToRemove) return;
    setDeletingCustomer(true);
    setError("");
    try {
      await request(`/admin/customers/${customerToRemove.customerKey}`, {
        method: "DELETE",
        token,
      });
      setCustomerToRemove(null);
      setSelectedCustomer(null);
      setMessage(t("customerDeleted"));
      await loadRecords();
    } catch (requestError) {
      setError(requestError.message === "Request failed (404)"
        ? t("endpointNotAvailable")
        : requestError.message || t("loadError"));
    } finally {
      setDeletingCustomer(false);
    }
  }

  async function viewCustomerCertificate(customer) {
    if (!customer.memberId) return;
    setLoadingCertificate(customer.customerKey);
    setError("");
    try {
      const result = await request(
        `/admin/customers/${encodeURIComponent(customer.customerKey)}/certificate`,
        { token },
      );
      setSelectedCertificate(result.membership);
    } catch (requestError) {
      setError(requestError.message || t("loadError"));
    } finally {
      setLoadingCertificate("");
    }
  }

  const latestAuditByOfficer = useMemo(() => {
    const latest = new Map();
    [...audits]
      .sort((left, right) => new Date(right.closedAt) - new Date(left.closedAt))
      .forEach((audit) => {
        const key = String(audit.officerId || "");
        if (key && !latest.has(key)) latest.set(key, audit);
      });
    return latest;
  }, [audits]);

  const officerDirectory = useMemo(() => {
    const records = new Map(
      officers.map((officer) => [
        String(officer._id),
        { ...officer, isFormer: false },
      ]),
    );
    const addFormerOfficer = (id, name, phone) => {
      const key = officerId(id);
      if (!key || records.has(key)) return;
      records.set(key, {
        _id: key,
        name: name || t("formerOfficer"),
        phone: phone || "",
        role: "former",
        isFormer: true,
      });
    };
    orders.forEach((order) => addFormerOfficer(
      order.receivedBy,
      order.receivedByName,
      order.receivedByPhone,
    ));
    expenses.forEach((expense) => addFormerOfficer(
      expense.recordedBy,
      expense.recordedByName,
      expense.recordedByPhone,
    ));
    if (
      orders.some((order) => !officerId(order.receivedBy)) ||
      expenses.some((expense) => !officerId(expense.recordedBy))
    ) {
      records.set("__unknown__", {
        _id: "__unknown__",
        name: t("unknownOfficer"),
        phone: "",
        role: "former",
        isFormer: true,
      });
    }
    audits.forEach((audit) => addFormerOfficer(
      audit.officerId,
      audit.officerName,
      audit.officerPhone,
    ));
    return Array.from(records.values()).sort((left, right) =>
      String(left.name || left.phone).localeCompare(String(right.name || right.phone)),
    );
  }, [audits, expenses, officers, orders, t]);

  const officerNames = useMemo(
    () => new Map(officerDirectory.map((officer) => [String(officer._id), officer.name || officer.phone])),
    [officerDirectory],
  );
  const periodOrders = useMemo(() => orders.filter((order) =>
    recordPeriod === "all" ||
    dateAfter(order.createdAt, latestAuditByOfficer.get(officerFilterId(order.receivedBy))?.closedAt) ||
    balanceAmount(order) > 0,
  ), [latestAuditByOfficer, orders, recordPeriod]);
  const periodExpenses = useMemo(() => expenses.filter((expense) =>
    recordPeriod === "all" ||
    dateAfter(expense.createdAt || expense.date, latestAuditByOfficer.get(officerFilterId(expense.recordedBy))?.closedAt),
  ), [expenses, latestAuditByOfficer, recordPeriod]);
  const officerRecordCounts = useMemo(() => new Map(officerDirectory.map((officer) => {
    const key = String(officer._id);
    return [key, {
      orders: periodOrders.filter((order) => officerFilterId(order.receivedBy) === key).length,
      expenses: periodExpenses.filter((expense) => officerFilterId(expense.recordedBy) === key).length,
    }];
  })), [officerDirectory, periodExpenses, periodOrders]);
  const visibleOrders = useMemo(() => {
    const term = search.trim().toLowerCase();
    return periodOrders.filter((order) => {
      const matchesOfficer = !selectedOfficer || officerFilterId(order.receivedBy) === selectedOfficer;
      const text = [
        order.customerName,
        order.customerPhone,
        order.vehiclePlate,
        order.vehicleModel,
        order.receivedByName,
        officerNames.get(officerId(order.receivedBy)),
      ].join(" ").toLowerCase();
      return matchesOfficer && (!term || text.includes(term));
    });
  }, [officerNames, periodOrders, search, selectedOfficer]);
  const visibleExpenses = useMemo(() => {
    const term = search.trim().toLowerCase();
    return periodExpenses.filter((expense) => {
      const matchesOfficer = !selectedOfficer || officerFilterId(expense.recordedBy) === selectedOfficer;
      const text = [
        expense.name,
        expense.reason,
        expense.recordedByName,
        officerNames.get(officerId(expense.recordedBy)),
      ].join(" ").toLowerCase();
      return matchesOfficer && (!term || text.includes(term));
    });
  }, [officerNames, periodExpenses, search, selectedOfficer]);
  const expenseGroups = useMemo(() => {
    const groups = new Map();
    for (const expense of visibleExpenses) {
      const key = officerFilterId(expense.recordedBy);
      const group = groups.get(key) || {
        key,
        name: officerNames.get(key) || t("unknownOfficer"),
        expenses: [],
        total: 0,
      };
      group.expenses.push(expense);
      group.total += Number(expense.amount || 0);
      groups.set(key, group);
    }
    return Array.from(groups.values()).sort((left, right) => left.name.localeCompare(right.name));
  }, [officerNames, t, visibleExpenses]);
  const visibleCustomers = useMemo(() => {
    const term = search.trim().toLowerCase();
    return customers.filter((customer) => {
      if (!term) return true;
      const history = customer.orders.map((order) => [
        order.vehiclePlate,
        order.vehicleModel,
        order.services?.join(" "),
      ].join(" ")).concat((customer.archivedServices || []).map((service) => [
        service.vehiclePlate,
        service.vehicleModel,
        service.services?.join(" "),
      ].join(" "))).join(" ");
      return `${customer.memberId || ""} ${customer.name} ${customer.phone} ${history}`.toLowerCase().includes(term);
    });
  }, [customers, search]);

  const officerStats = useMemo(() => officerDirectory.map((officer) => {
    const officerOrders = orders.filter((order) => officerFilterId(order.receivedBy) === String(officer._id));
    const officerExpenses = expenses.filter((expense) => officerFilterId(expense.recordedBy) === String(officer._id));
    const latestAudit = latestAuditByOfficer.get(String(officer._id));
    const periodOrders = officerOrders.filter((order) => dateAfter(order.createdAt, latestAudit?.closedAt));
    const periodExpenses = officerExpenses.filter((expense) =>
      dateAfter(expense.createdAt || expense.date, latestAudit?.closedAt),
    );
    const collected = officerOrders.reduce(
      (sum, order) => sum + paymentAmountInPeriod(order, "current", latestAudit?.closedAt),
      0,
    );
    const expenseTotal = periodExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
    return {
      ...officer,
      orderCount: periodOrders.length,
      openCount: periodOrders.filter((order) => order.status !== "completed").length,
      completedCount: periodOrders.filter((order) => order.status === "completed").length,
      agreedTotal: periodOrders.reduce((sum, order) => sum + Number(order.totalPrice || 0), 0),
      collected,
      outstanding: officerOrders.reduce((sum, order) => sum + balanceAmount(order), 0),
      openingBalance: latestAudit?.closingBalance || 0,
      expenseCount: periodExpenses.length,
      expenseTotal,
      net: collected - expenseTotal,
    };
  }), [expenses, latestAuditByOfficer, officerDirectory, orders]);

  const visibleOfficerStats = selectedOfficer
    ? officerStats.filter((officer) => String(officer._id) === selectedOfficer)
    : officerStats;
  const periodReportOrders = orders.filter((order) =>
    reportPeriod === "current"
      ? dateAfter(order.createdAt, latestAuditByOfficer.get(officerFilterId(order.receivedBy))?.closedAt)
      : matchesReportPeriod(order.createdAt, reportPeriod),
  );
  const periodReportExpenses = expenses.filter((expense) =>
    reportPeriod === "current"
      ? dateAfter(expense.createdAt || expense.date, latestAuditByOfficer.get(officerFilterId(expense.recordedBy))?.closedAt)
      : matchesReportPeriod(expense.date, reportPeriod),
  );
  const reportOrders = periodReportOrders.filter((order) =>
    !selectedOfficer || officerFilterId(order.receivedBy) === selectedOfficer,
  );
  const reportExpenses = periodReportExpenses.filter((expense) =>
    !selectedOfficer || officerFilterId(expense.recordedBy) === selectedOfficer,
  );
  const reportStats = officerDirectory
    .filter((officer) => !selectedOfficer || String(officer._id) === selectedOfficer)
    .map((officer) => {
      const officerOrders = reportOrders.filter((order) => officerFilterId(order.receivedBy) === String(officer._id));
      const officerExpenses = reportExpenses.filter((expense) => officerFilterId(expense.recordedBy) === String(officer._id));
      const periodStart = reportPeriod === "current"
        ? latestAuditByOfficer.get(String(officer._id))?.closedAt
        : null;
      const collectedTotal = orders
        .filter((order) => officerFilterId(order.receivedBy) === String(officer._id))
        .reduce((sum, order) => sum + paymentAmountInPeriod(order, reportPeriod, periodStart), 0);
      const expenseTotal = officerExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
      return {
        ...officer,
        orderCount: officerOrders.length,
        agreedTotal: officerOrders.reduce((sum, order) => sum + Number(order.totalPrice || 0), 0),
        collected: collectedTotal,
        outstanding: orders
          .filter((order) => officerFilterId(order.receivedBy) === String(officer._id))
          .reduce((sum, order) => sum + balanceAmount(order), 0),
        openingBalance: reportPeriod === "current"
          ? latestAuditByOfficer.get(String(officer._id))?.closingBalance || 0
          : 0,
        expenseCount: officerExpenses.length,
        expenseTotal,
        net: collectedTotal - expenseTotal,
      };
    });
  const reportCollected = reportStats.reduce((sum, officer) => sum + officer.collected, 0);
  const reportExpenseTotal = reportExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const reportAgreed = reportOrders.reduce((sum, order) => sum + Number(order.totalPrice || 0), 0);
  const reportOutstanding = reportStats.reduce((sum, officer) => sum + officer.outstanding, 0);
  const reportOpeningBalance = reportStats.reduce((sum, officer) => sum + officer.openingBalance, 0);
  const reportOfficerCounts = new Map(officerDirectory.map((officer) => {
    const key = String(officer._id);
    return [key, {
      orders: periodReportOrders.filter((order) => officerFilterId(order.receivedBy) === key).length,
      expenses: periodReportExpenses.filter((expense) => officerFilterId(expense.recordedBy) === key).length,
    }];
  }));
  const selectedReportOfficer = selectedOfficer && reportStats.length === 1 ? reportStats[0] : null;
  const reportAudits = audits.filter((audit) => !selectedOfficer || String(audit.officerId) === selectedOfficer);
  const expenseBreakdown = Array.from(reportExpenses.reduce((groups, expense) => {
    const name = expense.name || t("expense");
    const group = groups.get(name) || { name, count: 0, total: 0 };
    group.count += 1;
    group.total += Number(expense.amount || 0);
    groups.set(name, group);
    return groups;
  }, new Map()).values()).sort((left, right) => right.total - left.total);
  const currentVisibleOrders = visibleOrders.filter((order) =>
    dateAfter(order.createdAt, latestAuditByOfficer.get(officerFilterId(order.receivedBy))?.closedAt),
  );
  const collected = visibleOfficerStats.reduce((sum, officer) => sum + officer.collected, 0);
  const expenseTotal = visibleOfficerStats.reduce((sum, officer) => sum + officer.expenseTotal, 0);
  const netIncome = collected - expenseTotal;
  const pendingCount = currentVisibleOrders.filter((order) => order.status !== "completed").length;
  const completedCount = currentVisibleOrders.filter((order) => order.status === "completed").length;

  if (!token || !user) {
    return <AdminAuth language={language} setLanguage={setLanguage} onAuthenticated={authenticated} />;
  }

  const nav = [
    { key: "overview", label: t("overview"), icon: LayoutDashboard },
    { key: "orders", label: t("orders"), icon: CarFront, count: orders.length },
    { key: "expenses", label: t("expenses"), icon: ReceiptText },
    { key: "officers", label: t("officers"), icon: Users },
    { key: "customers", label: t("customers"), icon: Users },
    { key: "reports", label: t("reports"), icon: BarChart3 },
  ];
  const pageTitle = tab === "orders"
    ? t("orderRecords")
    : tab === "expenses"
      ? t("expenseRecords")
      : tab === "officers"
        ? t("officerDirectory")
        : tab === "customers"
          ? t("customerRecords")
        : tab === "reports"
          ? t("reportTitle")
          : t("overview");
  const statusLabel = (status) => status === "completed" ? t("completed") : status === "in_progress" ? t("inProgress") : t("receivedStatus");
  const officerLabel = (id) => officerNames.get(officerId(id)) || t("unknownOfficer");

  function exportReport() {
    const reportPeriodLabel = reportPeriod === "current"
      ? t("currentPeriod")
      : t(reportPeriod === "month" ? "periodMonth" : reportPeriod === "year" ? "periodYear" : "periodAll");
    const rows = [
      [t("reportTitle"), reportPeriodLabel],
      [t("officer"), t("orderCount"), t("agreedValue"), t("collected"), t("openingBalance"), t("outstanding"), t("expenseCount"), t("expensesTotal"), t("net")],
      ...reportStats.map((officer) => [
        officer.name || officer.phone,
        officer.orderCount,
        officer.agreedTotal,
        officer.collected,
        officer.openingBalance,
        officer.outstanding,
        officer.expenseCount,
        officer.expenseTotal,
        officer.net,
      ]),
      [],
      [t("orderRecords"), t("customer"), t("phoneLabel"), t("vehicle"), t("services"), t("orderDate"), t("totalPrice"), t("received"), t("balance"), t("status"), t("officer")],
      ...reportOrders.map((order) => [
        t("orders"),
        order.customerName,
        order.customerPhone,
        `${order.vehiclePlate || ""} ${order.vehicleModel || ""}`.trim(),
        Array.isArray(order.services) ? order.services.join(", ") : "",
        order.createdAt || "",
        order.totalPrice,
        receivedAmount(order),
        balanceAmount(order),
        statusLabel(order.status),
        officerLabel(order.receivedBy),
      ]),
      [],
      [t("expenseRecords"), t("officer"), t("expense"), t("expenseReason"), t("date"), t("amount")],
      ...reportExpenses.map((expense) => [
        t("expenses"),
        officerLabel(expense.recordedBy),
        expense.name,
        expense.reason,
        expense.date || "",
        expense.amount,
      ]),
    ];
    const csv = `\uFEFF${rows.map((row) => row.map(csvCell).join(",")).join("\r\n")}`;
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `teme-workshop-report-${reportPeriod}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="admin-app">
      <aside className="admin-sidebar">
        <a className="admin-sidebar-brand" href="/admin">
          <img src="/logo.png" alt="" />
          <span><strong>{t("brand")}</strong><small>{t("portal")}</small></span>
        </a>
        <div className="admin-side-label">{t("portal")}</div>
        <nav className="admin-side-nav" aria-label={t("portal")}>
          {nav.map(({ key, label, icon: Icon, count }) => (
            <button key={key} type="button" className={tab === key ? "active" : ""} onClick={() => { setTab(key); setSearch(""); }}>
              {createElement(Icon, { size: 18 })}<span>{label}</span>{count !== undefined && <b>{count}</b>}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <div className="admin-user-chip">
            <span className="admin-user-avatar">{(user.name || "A").slice(0, 1).toUpperCase()}</span>
            <span><strong>{user.name || t("portal")}</strong><small>{user.phone}</small></span>
          </div>
          <button type="button" className="admin-signout" onClick={signOut}><LogOut size={17} />{t("signOut")}</button>
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-breadcrumb">{t("brand")} <span>/</span> <strong>{pageTitle}</strong></div>
          <div className="admin-top-actions">
            <div className="admin-language" aria-label={t("language")}>
              <button type="button" className={language === "en" ? "selected" : ""} onClick={() => setLanguage("en")}>EN</button>
              <button type="button" className={language === "am" ? "selected" : ""} onClick={() => setLanguage("am")}>አማ</button>
            </div>
            <button type="button" className="admin-icon-button" onClick={loadRecords} disabled={loading} aria-label={t("refresh")} title={t("refresh")}><RefreshCw size={17} /></button>
            <a className="admin-workspace-link" href="/">{t("officerWorkspace")}</a>
          </div>
        </header>
        <div className="admin-content">
          {["overview", "officers"].includes(tab) && <section className="admin-page-heading">
            <div>
              <span className="admin-eyebrow"><Sparkles size={14} /> {t("overviewEyebrow")}</span>
              <h1>{tab === "overview" ? t("welcome") : pageTitle}</h1>
              <p>{tab === "overview" ? t("welcomeHint") : t("officerDirectoryHint")}</p>
            </div>
            <label className="admin-filter">
              <span>{t("filterOfficer")}</span>
              <select value={selectedOfficer} onChange={(event) => setSelectedOfficer(event.target.value)}>
                <option value="">{t("allOfficers")}</option>
                {officerDirectory.map((officer) => <option key={officer._id} value={String(officer._id)}>{officer.name || officer.phone}{officer.isFormer ? ` · ${t("formerOfficer")}` : ""}</option>)}
              </select>
            </label>
          </section>}
          {tab === "overview" && <section className="admin-metric-grid" aria-label={t("overview")}>
            <Metric icon={CarFront} label={t("totalOrders")} value={currentVisibleOrders.length} accent="blue" hint={t("currentPeriodHint")} />
            <Metric icon={Clock3} label={t("pendingOrders")} value={pendingCount} accent="amber" hint={`${completedCount} ${t("completedOrders").toLowerCase()}`} />
            <Metric icon={Users} label={t("officersCount")} value={selectedOfficer ? 1 : officerDirectory.length} accent="violet" />
            <Metric icon={CircleDollarSign} label={t("collected")} value={money(collected, language)} accent="green" />
            <Metric icon={ReceiptText} label={t("expensesTotal")} value={money(expenseTotal, language)} accent="rose" />
            <Metric icon={Activity} label={t("netIncome")} value={money(netIncome, language)} accent="teal" hint={t("netHint")} />
          </section>}

          {error && <div className="admin-alert" role="alert"><span>{error}</span><button type="button" onClick={loadRecords}>{t("refresh")}</button></div>}
          {message && <div className="admin-success" role="status">{message}<button type="button" onClick={() => setMessage("")} aria-label={t("cancel")}><X size={15} /></button></div>}
          {loading && <div className="admin-loading"><span />{t("loading")}</div>}

          {tab === "overview" && <>
            <section className="admin-panel">
              <div className="admin-panel-heading">
                <div><span className="admin-overline">{t("officers")}</span><h2>{t("officerActivity")}</h2><p>{t("officerActivityHint")}</p></div>
                <span className="admin-panel-count"><Users size={15} /> {visibleOfficerStats.length}</span>
              </div>
              {visibleOfficerStats.length ? <div className="admin-table-scroll">
                <table className="admin-table">
                  <thead><tr><th>{t("officer")}</th><th>{t("phoneLabel")}</th><th>{t("ordersLabel")}</th><th>{t("open")}</th><th>{t("finished")}</th><th>{t("collected")}</th><th>{t("expenseOverview")}</th><th>{t("openingBalance")}</th><th>{t("net")}</th></tr></thead>
                  <tbody>{visibleOfficerStats.map((officer) => <tr key={officer._id}>
                    <td data-label={t("officer")}><div className="admin-person"><span>{(officer.name || "O").slice(0, 1).toUpperCase()}</span><strong>{officer.name || t("unknownOfficer")}</strong></div></td>
                    <td data-label={t("phoneLabel")}>{officer.phone}</td>
                    <td data-label={t("ordersLabel")}>{officer.orderCount}</td>
                    <td data-label={t("open")}>{officer.openCount}</td>
                    <td data-label={t("finished")}>{officer.completedCount}</td>
                    <td data-label={t("collected")}>{money(officer.collected, language)}</td>
                    <td data-label={t("expenseOverview")}>{money(officer.expenseTotal, language)}</td>
                    <td data-label={t("openingBalance")}>{money(officer.openingBalance, language)}</td>
                    <td data-label={t("net")} className="admin-amount">{money(officer.net, language)}</td>
                  </tr>)}</tbody>
                </table>
              </div> : <EmptyState icon={Users} title={t("noOfficers")} hint={t("noActivity")} />}
            </section>
            <section className="admin-panel">
              <div className="admin-panel-heading">
                <div><span className="admin-overline">{t("orders")}</span><h2>{t("recentOrders")}</h2></div>
                <button type="button" className="admin-text-button" onClick={() => setTab("orders")}>{t("orders")} <ArrowUpRight size={15} /></button>
              </div>
              {visibleOrders.length ? <div className="admin-table-scroll">
                <table className="admin-table">
                  <thead><tr><th>{t("customer")}</th><th>{t("officer")}</th><th>{t("vehicle")}</th><th>{t("delivery")}</th><th>{t("balance")}</th><th>{t("status")}</th></tr></thead>
                  <tbody>{visibleOrders.slice(0, 6).map((order) => <tr key={order._id}>
                    <td data-label={t("customer")}><strong>{order.customerName}</strong><small>{order.customerPhone}</small></td>
                    <td data-label={t("officer")}>{officerLabel(order.receivedBy)}</td>
                    <td data-label={t("vehicle")}><strong>{order.vehiclePlate}</strong><small>{order.vehicleModel}</small></td>
                    <td data-label={t("delivery")}>{dateLabel(order.deliveryDate, language)}</td>
                    <td data-label={t("balance")}>{money(balanceAmount(order), language)}</td>
                    <td data-label={t("status")}><StatusPill status={order.status} label={statusLabel(order.status)} /></td>
                  </tr>)}</tbody>
                </table>
              </div> : <EmptyState icon={CarFront} title={t("noOrders")} hint={t("noActivity")} />}
            </section>
          </>}

          {tab === "orders" && <section className="admin-panel admin-orders-panel">
            <div className="admin-panel-heading">
              <div><span className="admin-overline">{t("orders")}</span><h2>{t("orderRecords")}</h2></div>
              <div className="admin-orders-tools">
                <div className="admin-record-period-toggle" role="group" aria-label={t("period")}>
                  <button type="button" className={recordPeriod === "current" ? "active" : ""} aria-pressed={recordPeriod === "current"} onClick={() => setRecordPeriod("current")}>{t("currentPeriod")}</button>
                  <button type="button" className={recordPeriod === "all" ? "active" : ""} aria-pressed={recordPeriod === "all"} onClick={() => setRecordPeriod("all")}>{t("periodAll")}</button>
                </div>
                <SearchField value={search} onChange={setSearch} placeholder={t("search")} />
              </div>
            </div>
            <OfficerFilterButtons
              officers={officerDirectory}
              counts={officerRecordCounts}
              selectedOfficer={selectedOfficer}
              onSelect={setSelectedOfficer}
              countKey="orders"
              allCount={periodOrders.length}
              allLabel={t("allOfficers")}
              ariaLabel={t("filterOfficer")}
              t={t}
            />
            {visibleOrders.length ? <div className="admin-table-scroll">
              <table className="admin-table admin-orders-table">
                <thead><tr><th>{t("officer")}</th><th>{t("customer")}</th><th>{t("vehicle")}</th><th>{t("services")}</th><th>{t("orderDate")}</th><th>{t("delivery")}</th><th>{t("totalPrice")}</th><th>{t("received")}</th><th>{t("balance")}</th><th>{t("status")}</th></tr></thead>
                <tbody>{visibleOrders.map((order) => <tr key={order._id}>
                <td data-label={t("officer")}>{officerLabel(order.receivedBy)}</td>
                <td data-label={t("customer")}><strong>{order.customerName}</strong><small>{order.customerPhone}</small><button type="button" className="admin-view-order" onClick={() => setSelectedOrder(order)}><Eye size={14} />{t("viewOrder")}</button></td>
                  <td data-label={t("vehicle")}><strong>{order.vehiclePlate}</strong><small>{order.vehicleModel}</small></td>
                  <td data-label={t("services")} className="admin-services">{Array.isArray(order.services) ? order.services.join(", ") : "—"}</td>
                  <td data-label={t("orderDate")}>{dateLabel(order.createdAt, language)}</td>
                  <td data-label={t("delivery")}>{dateLabel(order.deliveryDate, language)}</td>
                  <td data-label={t("totalPrice")}>{money(order.totalPrice, language)}</td>
                  <td data-label={t("received")}>{money(receivedAmount(order), language)}</td>
                  <td data-label={t("balance")}>{money(balanceAmount(order), language)}</td>
                  <td data-label={t("status")}><StatusPill status={order.status} label={statusLabel(order.status)} /></td>
                </tr>)}</tbody>
              </table>
            </div> : <EmptyState icon={CarFront} title={t("noOrders")} hint={t("noActivity")} />}
          </section>}

          {tab === "expenses" && <section className="admin-expenses-page">
            <div className="admin-panel admin-expense-filter-panel">
              <div className="admin-panel-heading">
                <div><span className="admin-overline">{t("expenses")}</span><h2>{t("expenseRecords")}</h2></div>
                <div className="admin-orders-tools">
                  <div className="admin-record-period-toggle" role="group" aria-label={t("period")}>
                    <button type="button" className={recordPeriod === "current" ? "active" : ""} aria-pressed={recordPeriod === "current"} onClick={() => setRecordPeriod("current")}>{t("currentPeriod")}</button>
                    <button type="button" className={recordPeriod === "all" ? "active" : ""} aria-pressed={recordPeriod === "all"} onClick={() => setRecordPeriod("all")}>{t("periodAll")}</button>
                  </div>
                  <SearchField value={search} onChange={setSearch} placeholder={t("search")} />
                </div>
              </div>
              <OfficerFilterButtons
                officers={officerDirectory}
                counts={officerRecordCounts}
                selectedOfficer={selectedOfficer}
                onSelect={setSelectedOfficer}
                countKey="expenses"
                allCount={periodExpenses.length}
                allLabel={t("allOfficers")}
                ariaLabel={t("filterOfficer")}
                t={t}
              />
            </div>
            {expenseGroups.length ? expenseGroups.map((group) => <section className="admin-panel admin-expense-group" key={group.key}>
              <header className="admin-expense-group-heading">
                <div className="admin-expense-officer">
                  <span><Users size={17} /></span>
                  <div><small>{t("officer")}</small><h3>{group.name}</h3><p>{group.expenses.length} {t("expenseCount").toLowerCase()}</p></div>
                </div>
                <div className="admin-expense-group-total"><small>{t("expensesTotal")}</small><strong>{money(group.total, language)}</strong></div>
              </header>
              <div className="admin-table-scroll">
                <table className="admin-table">
                  <thead><tr><th>{t("expense")}</th><th>{t("reason")}</th><th>{t("date")}</th><th>{t("amount")}</th></tr></thead>
                  <tbody>{group.expenses.map((expense) => <tr key={expense._id}>
                    <td data-label={t("expense")}><strong>{expense.name}</strong></td>
                    <td data-label={t("reason")} className="admin-reason">{expense.reason}</td>
                    <td data-label={t("date")}>{dateLabel(expense.date, language)}</td>
                    <td data-label={t("amount")} className="admin-amount">{money(expense.amount, language)}</td>
                  </tr>)}</tbody>
                </table>
              </div>
            </section>) : <EmptyState icon={ReceiptText} title={t("noExpenses")} hint={t("noActivity")} />}
          </section>}

          {tab === "customers" && <section className="admin-customer-page">
            <div className="admin-panel-heading">
              <div><span className="admin-overline">{customers.length} {t("customerCount")}</span><h2>{t("customerRecords")}</h2><p>{t("customerHint")}</p></div>
              <SearchField value={search} onChange={setSearch} placeholder={t("customerSearch")} />
            </div>
            {visibleCustomers.length ? <div className="admin-customer-grid">
              {visibleCustomers.map((customer) => {
                const latestService = (customer.serviceHistory || []).reduce((latest, service) =>
                  !latest || new Date(service.completedAt) > new Date(latest.completedAt)
                    ? service
                    : latest, null);
                const currentOrder = customer.orders[0];
                const latestOrder = latestService
                  && (!currentOrder || new Date(latestService.completedAt) > new Date(currentOrder.createdAt))
                  ? latestService
                  : currentOrder;
                const latestOrderDate = latestOrder?.completedAt || latestOrder?.createdAt;
                return <article className="admin-customer-card" key={customer.customerKey}>
                <header>
                  <span className="admin-person-avatar">{(customer.name || "C").slice(0, 1).toUpperCase()}</span>
                  <div><h2>{customer.name || t("customer")}</h2><p>{customer.phone}</p></div>
                  <span className="admin-customer-count">{customer.orderCount} {t("orderCount").toLowerCase()}</span>
                </header>
                <div className={`admin-customer-membership${customer.memberId ? "" : " pending"}`}>
                  <span className="admin-customer-id-mark">ID</span>
                  <div><small>{t("membershipId")}</small><strong>{customer.memberId || t("membershipPending")}</strong></div>
                </div>
                <div className="admin-customer-metrics">
                  <div><small>{t("agreedValue")}</small><strong>{money(customer.agreedTotal, language)}</strong></div>
                  <div><small>{t("collected")}</small><strong>{money(customer.collectedTotal, language)}</strong></div>
                  <div><small>{t("outstanding")}</small><strong>{money(customer.outstandingTotal, language)}</strong></div>
                  <div><small>{t("lastVisit")}</small><strong>{dateLabel(customer.lastOrderAt, language)}</strong></div>
                </div>
                <div className="admin-customer-last-order">
                  <span>{latestOrder?.vehiclePlate || "—"}</span>
                  <small>{latestOrder?.vehicleModel || "—"} · {dateLabel(latestOrderDate, language)}</small>
                  <span className="admin-customer-photo-count"><Eye size={14} /> {customer.orders.reduce((count, order) => count + (order.beforePhotos?.length || 0) + (order.completionPhotos?.length || 0), 0)}</span>
                </div>
                <footer>
                  <button type="button" className="admin-primary-button" onClick={() => setSelectedCustomer(customer)}><Eye size={15} />{t("viewCustomer")}</button>
                  {customer.memberId && <button
                    type="button"
                    className="admin-primary-button"
                    disabled={loadingCertificate === customer.customerKey}
                    onClick={() => viewCustomerCertificate(customer)}
                  >
                    <BadgeCheck size={15} />
                    {loadingCertificate === customer.customerKey ? t("certificateLoading") : t("viewCertificate")}
                  </button>}
                  <button type="button" className="admin-remove-button" onClick={() => setCustomerToRemove(customer)}><Trash2 size={15} />{t("deleteCustomer")}</button>
                </footer>
              </article>;
              })}
            </div> : <EmptyState icon={Users} title={t("noCustomers")} hint={t("customerHint")} />}
          </section>}

          {tab === "officers" && <section className="admin-directory-grid">
            {visibleOfficerStats.length ? visibleOfficerStats.map((officer) => (
              <article className={`admin-officer-card${officer.isFormer ? " former" : ""}`} key={officer._id}>
                <div className="admin-officer-card-head">
                  <span className="admin-person-avatar">{(officer.name || "O").slice(0, 1).toUpperCase()}</span>
                  <div><h2>{officer.name || t("unknownOfficer")}</h2><p>{officer.phone || "—"}</p></div>
                  <span className={`admin-account-state${officer.isFormer ? " former" : ""}`}>{officer.isFormer ? t("formerOfficer") : t("activeOfficers")}</span>
                </div>
                <div className="admin-officer-metrics">
                  <div><small>{t("orderCount")}</small><strong>{officer.orderCount}</strong></div>
                  <div><small>{t("open")} / {t("finished")}</small><strong>{officer.openCount} / {officer.completedCount}</strong></div>
                  <div><small>{t("agreedValue")}</small><strong>{money(officer.agreedTotal, language)}</strong></div>
                  <div><small>{t("collected")}</small><strong>{money(officer.collected, language)}</strong></div>
                  <div><small>{t("outstanding")}</small><strong>{money(officer.outstanding, language)}</strong></div>
                  <div><small>{t("expenseCount")}</small><strong>{officer.expenseCount} · {money(officer.expenseTotal, language)}</strong></div>
                </div>
                <div className="admin-officer-card-actions">
                  <button type="button" className="admin-primary-button" onClick={() => { setSelectedOfficer(String(officer._id)); setTab("orders"); setSearch(""); }}>
                    <Eye size={15} />{t("viewOfficerRecords")}
                  </button>
                  {!officer.isFormer && <button type="button" className="admin-remove-button" onClick={() => setOfficerToRemove(officer)}><Trash2 size={15} />{t("removeOfficer")}</button>}
                </div>
              </article>
            )) : <EmptyState icon={Users} title={t("noOfficers")} hint={t("noActivity")} />}
          </section>}

          {tab === "reports" && <section className="admin-report-page">
            <div className="admin-report-toolbar">
              <div><span className="admin-overline">{t("reportTitle")}</span><p>{t("reportHint")}</p>{reportPeriod === "current" && <p>{t("currentPeriodHint")}</p>}</div>
              <div className="admin-report-actions">
                <label className="admin-filter"><span>{t("period")}</span><select value={reportPeriod} onChange={(event) => setReportPeriod(event.target.value)}>
                  <option value="current">{t("currentPeriod")}</option><option value="all">{t("periodAll")}</option><option value="month">{t("periodMonth")}</option><option value="year">{t("periodYear")}</option>
                </select></label>
                <button type="button" className="admin-primary-button" onClick={exportReport}><Download size={16} />{t("exportCsv")}</button>
              </div>
            </div>
            <OfficerFilterButtons
              officers={officerDirectory}
              counts={reportOfficerCounts}
              selectedOfficer={selectedOfficer}
              onSelect={setSelectedOfficer}
              countKey="orders"
              allCount={periodReportOrders.length}
              allLabel={t("allOfficers")}
              ariaLabel={t("filterOfficer")}
              t={t}
            />
            <div className="admin-report-summary">
              <Metric icon={CarFront} label={t("orderCount")} value={reportOrders.length} accent="blue" />
              <Metric icon={CircleDollarSign} label={t("agreedValue")} value={money(reportAgreed, language)} accent="violet" />
              <Metric icon={Activity} label={t("collected")} value={money(reportCollected, language)} accent="green" />
              <Metric icon={Clock3} label={t("outstanding")} value={money(reportOutstanding, language)} accent="amber" />
              <Metric icon={ReceiptText} label={t("expensesTotal")} value={money(reportExpenseTotal, language)} accent="rose" />
              <Metric icon={CircleDollarSign} label={t("net")} value={money(reportCollected - reportExpenseTotal, language)} accent="teal" />
            </div>
            {reportPeriod === "current" && <div className="admin-report-opening-note">
              <span>{t("openingBalance")}</span><strong>{money(reportOpeningBalance, language)}</strong>
            </div>}

            {selectedReportOfficer ? <>
              <section className="admin-report-officer-heading">
                <div><span className="admin-overline">{t("officer")}</span><h2>{selectedReportOfficer.name || selectedReportOfficer.phone}</h2><p>{selectedReportOfficer.phone || t("formerOfficer")}</p></div>
                {!selectedReportOfficer.isFormer && <button type="button" className="admin-audit-button" onClick={() => { setAuditDate(ethiopianToday()); setAuditOfficer(selectedReportOfficer); }}><ShieldCheck size={15} />{t("closeAudit")}</button>}
              </section>
              <div className="admin-report-columns">
                <section className="admin-panel">
                  <div className="admin-panel-heading"><div><span className="admin-overline">{t("orderCount")}: {selectedReportOfficer.orderCount}</span><h2>{t("reportOrders")}</h2></div></div>
                  {reportOrders.length ? <div className="admin-report-table-wrap">
                    <table className="admin-table">
                      <thead><tr><th>{t("orderDate")}</th><th>{t("customer")}</th><th>{t("vehicle")}</th><th>{t("services")}</th><th>{t("totalPrice")}</th><th>{t("received")}</th><th>{t("balance")}</th></tr></thead>
                      <tbody>{reportOrders.map((order) => <tr key={order._id}>
                        <td data-label={t("orderDate")}>{dateLabel(order.createdAt, language)}</td>
                        <td data-label={t("customer")}><strong>{order.customerName}</strong><small>{order.customerPhone}</small></td>
                        <td data-label={t("vehicle")}><strong>{order.vehiclePlate}</strong><small>{order.vehicleModel}</small></td>
                        <td data-label={t("services")} className="admin-services">{Array.isArray(order.services) ? order.services.join(", ") : "—"}</td>
                        <td data-label={t("totalPrice")}>{money(order.totalPrice, language)}</td>
                        <td data-label={t("received")}>{money(receivedAmount(order), language)}</td>
                        <td data-label={t("balance")}>{money(balanceAmount(order), language)}</td>
                      </tr>)}</tbody>
                    </table>
                  </div> : <EmptyState icon={CarFront} title={t("noOrders")} hint={t("noReportData")} />}
                </section>
                <section className="admin-panel">
                  <div className="admin-panel-heading"><div><span className="admin-overline">{selectedReportOfficer.expenseCount} {t("expenseCount").toLowerCase()} · {money(selectedReportOfficer.expenseTotal, language)}</span><h2>{t("expenses")}</h2></div></div>
                  {expenseBreakdown.length > 0 && <div className="admin-breakdown-list">{expenseBreakdown.map((item) => <div key={item.name}>
                    <span><strong>{item.name}</strong><small>{item.count} {t("expenseItems")}</small></span><b>{money(item.total, language)}</b>
                  </div>)}</div>}
                  {reportExpenses.length ? <div className="admin-report-table-wrap">
                    <table className="admin-table">
                      <thead><tr><th>{t("expense")}</th><th>{t("reason")}</th><th>{t("date")}</th><th>{t("amount")}</th></tr></thead>
                      <tbody>{reportExpenses.map((expense) => <tr key={expense._id}>
                        <td data-label={t("expense")}><strong>{expense.name}</strong></td>
                        <td data-label={t("reason")} className="admin-reason">{expense.reason}</td>
                        <td data-label={t("date")}>{dateLabel(expense.date, language)}</td>
                        <td data-label={t("amount")} className="admin-amount">{money(expense.amount, language)}</td>
                      </tr>)}</tbody>
                    </table>
                  </div> : <EmptyState icon={ReceiptText} title={t("noExpenses")} hint={t("noReportData")} />}
                </section>
              </div>
            </> : <section className="admin-panel">
              <div className="admin-panel-heading"><div><span className="admin-overline">{t("allOfficers")}</span><h2>{t("reportOrders")}</h2><p>{t("reportHint")}</p></div></div>
              {reportStats.length ? <div className="admin-report-officer-grid">
                {reportStats.map((officer) => <article className="admin-report-officer-card" key={officer._id}>
                  <header><span className="admin-person-avatar">{(officer.name || "O").slice(0, 1).toUpperCase()}</span><div><h3>{officer.name || officer.phone}</h3><p>{officer.isFormer ? t("formerOfficer") : officer.phone}</p></div></header>
                  <div className="admin-report-officer-metrics">
                    <div><small>{t("orderCount")}</small><strong>{officer.orderCount} · {money(officer.agreedTotal, language)}</strong></div>
                    <div><small>{t("collected")}</small><strong>{money(officer.collected, language)}</strong></div>
                    <div><small>{t("outstanding")}</small><strong>{money(officer.outstanding, language)}</strong></div>
                    <div><small>{t("expenseCount")}</small><strong>{officer.expenseCount} · {money(officer.expenseTotal, language)}</strong></div>
                    <div className="admin-report-net"><small>{t("net")}</small><strong>{money(officer.net, language)}</strong></div>
                  </div>
                  <button type="button" className="admin-primary-button" onClick={() => setSelectedOfficer(String(officer._id))}><Eye size={15} />{t("viewDetails")}</button>
                </article>)}
              </div> : <EmptyState icon={BarChart3} title={t("noReportData")} hint={t("reportHint")} />}
            </section>}

            <section className="admin-panel">
              <div className="admin-panel-heading"><div><span className="admin-overline">{t("auditSnapshots")}</span><h2>{t("auditHistory")}</h2></div></div>
              {reportAudits.length ? <div className="admin-audit-history-grid">
                {reportAudits.map((audit) => <article className="admin-audit-history-card" key={audit._id}>
                  <header>
                    <div><h3>{audit.officerName}</h3><p>{t("periodStart")}: {dateLabel(audit.periodStart, language)} · {t("auditDate")}: {dateLabel(audit.closedAt, language)}</p></div>
                    <div className="admin-audit-history-actions">
                      <ShieldCheck size={18} />
                      <button
                        type="button"
                        className="admin-audit-delete-button"
                        aria-label={`${t("deleteAudit")}: ${audit.officerName}`}
                        title={t("deleteAudit")}
                        onClick={() => setAuditToDelete(audit)}
                      ><Trash2 size={15} /></button>
                    </div>
                  </header>
                  <div className="admin-audit-history-metrics">
                    <div><small>{t("orderCount")}</small><strong>{audit.orderCount}</strong></div>
                    <div><small>{t("agreedValue")}</small><strong>{money(audit.agreedTotal, language)}</strong></div>
                    <div><small>{t("collected")}</small><strong>{money(audit.collectedTotal, language)}</strong></div>
                    <div><small>{t("expenseCount")}</small><strong>{audit.expenseCount} · {money(audit.expenseTotal, language)}</strong></div>
                    <div><small>{t("openingBalance")}</small><strong>{money(audit.openingBalance, language)}</strong></div>
                    <div><small>{t("closingBalance")}</small><strong>{money(audit.closingBalance, language)}</strong></div>
                    <div className="admin-report-net"><small>{t("net")}</small><strong>{money(audit.netTotal, language)}</strong></div>
                  </div>
                  <footer>{t("auditBy")}: {audit.closedByName || "—"}</footer>
                </article>)}
              </div> : <EmptyState icon={ShieldCheck} title={t("noAudits")} hint={t("auditPrompt")} />}
            </section>
          </section>}

          <footer className="admin-footer"><span>© {new Date().getFullYear()} {t("brand")}</span><span>{user.name} · {t("portal")}</span></footer>
        </div>
      </main>
      <nav className="admin-mobile-nav" aria-label={t("portal")}>
        {nav.map(({ key, label, icon: Icon }) => <button key={key} type="button" className={tab === key ? "active" : ""} onClick={() => { setTab(key); setSearch(""); }}>
          {createElement(Icon, { size: 19 })}<span>{label}</span>
        </button>)}
      </nav>
      {selectedCustomer && <CustomerDetailsModal
        customer={selectedCustomer}
        language={language}
        t={t}
        onClose={() => setSelectedCustomer(null)}
        onDelete={() => setCustomerToRemove(selectedCustomer)}
        onOpenOrder={setSelectedOrder}
      />}
      {selectedCertificate && <CertificateModal
        membership={selectedCertificate}
        language={language}
        onClose={() => setSelectedCertificate(null)}
      />}
      {selectedOrder && <OrderDetailModal order={selectedOrder} language={language} t={t} onClose={() => setSelectedOrder(null)} officerLabel={officerLabel} statusLabel={statusLabel} />}
      {officerToRemove && <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !deletingOfficer) setOfficerToRemove(null); }}>
        <section className="admin-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="remove-officer-title">
          <button type="button" className="admin-modal-close" onClick={() => setOfficerToRemove(null)} aria-label={t("cancel")}><X size={20} /></button>
          <span className="admin-confirm-icon"><Trash2 size={22} /></span>
          <h2 id="remove-officer-title">{t("removeOfficerTitle")}</h2>
          <p>{t("removeOfficerPrompt")}</p>
          <div className="admin-confirm-actions">
            <button type="button" className="admin-secondary-button" onClick={() => setOfficerToRemove(null)} disabled={Boolean(deletingOfficer)}>{t("cancel")}</button>
            <button type="button" className="admin-remove-button" onClick={removeOfficer} disabled={Boolean(deletingOfficer)}><Trash2 size={15} />{deletingOfficer ? t("loading") : t("removeOfficerConfirm")}</button>
          </div>
        </section>
      </div>}
      {customerToRemove && <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !deletingCustomer) setCustomerToRemove(null); }}>
        <section className="admin-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="remove-customer-title">
          <button type="button" className="admin-modal-close" onClick={() => setCustomerToRemove(null)} aria-label={t("cancel")}><X size={20} /></button>
          <span className="admin-confirm-icon"><Trash2 size={22} /></span>
          <h2 id="remove-customer-title">{t("deleteCustomerTitle")}</h2>
          <p>{t("deleteCustomerPrompt")}</p>
          <div className="admin-confirm-actions">
            <button type="button" className="admin-secondary-button" onClick={() => setCustomerToRemove(null)} disabled={deletingCustomer}>{t("cancel")}</button>
            <button type="button" className="admin-remove-button" onClick={deleteCustomer} disabled={deletingCustomer}><Trash2 size={15} />{deletingCustomer ? t("loading") : t("deleteCustomer")}</button>
          </div>
        </section>
      </div>}
      {auditToDelete && <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !deletingAudit) setAuditToDelete(null); }}>
        <section className="admin-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="delete-audit-title">
          <button type="button" className="admin-modal-close" onClick={() => setAuditToDelete(null)} aria-label={t("cancel")} disabled={Boolean(deletingAudit)}><X size={20} /></button>
          <span className="admin-confirm-icon"><Trash2 size={22} /></span>
          <h2 id="delete-audit-title">{t("deleteAuditTitle")}</h2>
          <p>{t("deleteAuditPrompt")}</p>
          <div className="admin-confirm-actions">
            <button type="button" className="admin-secondary-button" onClick={() => setAuditToDelete(null)} disabled={Boolean(deletingAudit)}>{t("cancel")}</button>
            <button type="button" className="admin-remove-button" onClick={deleteOfficerAudit} disabled={Boolean(deletingAudit)}><Trash2 size={15} />{deletingAudit ? t("loading") : t("deleteAudit")}</button>
          </div>
        </section>
      </div>}
      {auditOfficer && <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !auditingOfficer) setAuditOfficer(null); }}>
        <section className="admin-confirm-modal admin-audit-modal" role="dialog" aria-modal="true" aria-labelledby="close-audit-title">
          <button type="button" className="admin-modal-close" onClick={() => setAuditOfficer(null)} aria-label={t("cancel")}><X size={20} /></button>
          <span className="admin-confirm-icon admin-audit-icon"><ShieldCheck size={22} /></span>
          <h2 id="close-audit-title">{t("closeAudit")}: {auditOfficer.name}</h2>
          <p>{t("auditPrompt")}</p>
          <label className="admin-audit-date"><span>{t("auditDate")}</span><input type="date" max={ethiopianToday()} value={auditDate} onChange={(event) => setAuditDate(event.target.value)} required /></label>
          <div className="admin-confirm-actions">
            <button type="button" className="admin-secondary-button" onClick={() => setAuditOfficer(null)} disabled={Boolean(auditingOfficer)}>{t("cancel")}</button>
            <button type="button" className="admin-primary-button" onClick={closeOfficerAudit} disabled={Boolean(auditingOfficer) || !auditDate}><ShieldCheck size={15} />{auditingOfficer ? t("loading") : t("closeAudit")}</button>
          </div>
        </section>
      </div>}
    </div>
  );
}

function Metric({ icon: Icon, label, value, accent, hint }) {
  return (
    <article className={`admin-metric admin-metric-${accent}`}>
      <div className="admin-metric-top"><span>{label}</span><i>{createElement(Icon, { size: 19 })}</i></div>
      <strong>{value}</strong>
      {hint && <small>{hint}</small>}
    </article>
  );
}

function SearchField({ value, onChange, placeholder }) {
  return <label className="admin-search"><Search size={16} /><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} /></label>;
}

function OfficerFilterButtons({
  officers,
  counts,
  selectedOfficer,
  onSelect,
  countKey,
  allCount,
  allLabel,
  ariaLabel,
  t,
}) {
  return (
    <div className="admin-officer-filters" role="group" aria-label={ariaLabel}>
      <button type="button" className={!selectedOfficer ? "active" : ""} aria-pressed={!selectedOfficer} onClick={() => onSelect("")}>
        <span className="admin-filter-all-icon"><Users size={15} /></span><strong>{allLabel}</strong><b>{allCount}</b>
      </button>
      {officers.map((officer) => {
        const id = String(officer._id);
        const count = counts.get(id)?.[countKey] || 0;
        const selected = selectedOfficer === id;
        return <button key={id} type="button" className={selected ? "active" : ""} aria-pressed={selected} onClick={() => onSelect(id)}>
          <span className="admin-filter-avatar">{(officer.name || officer.phone || "?").slice(0, 1).toUpperCase()}</span>
          <span className="admin-filter-name">{officer.name || officer.phone || t("unknownOfficer")}{officer.isFormer && <small>{t("formerOfficer")}</small>}</span>
          <b>{count}</b>
        </button>;
      })}
    </div>
  );
}

function StatusPill({ status, label }) {
  return <span className={`admin-status admin-status-${status || "received"}`}><i />{label}</span>;
}

function EmptyState({ icon: Icon, title, hint }) {
  return <div className="admin-empty"><span>{createElement(Icon, { size: 22 })}</span><strong>{title}</strong><p>{hint}</p></div>;
}

function CustomerDetailsModal({ customer, language, t, onClose, onDelete, onOpenOrder }) {
  const archivedServices = customer.archivedServices || [];
  return (
    <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="admin-customer-modal" role="dialog" aria-modal="true" aria-labelledby="customer-history-title">
        <header className="admin-order-modal-header">
          <div><span className="admin-overline">{t("customerHistory")}</span><h2 id="customer-history-title">{customer.name || t("customer")}</h2><p>{customer.phone}</p></div>
          <button type="button" className="admin-modal-close" onClick={onClose} aria-label={t("cancel")}><X size={20} /></button>
        </header>
        {customer.memberId && <div className="admin-customer-modal-membership"><small>{t("membershipId")}</small><strong>{customer.memberId}</strong></div>}
        <div className="admin-customer-modal-summary">
          <Metric icon={CarFront} label={t("orderCount")} value={customer.orderCount} accent="blue" />
          <Metric icon={CircleDollarSign} label={t("agreedValue")} value={money(customer.agreedTotal, language)} accent="violet" />
          <Metric icon={Activity} label={t("collected")} value={money(customer.collectedTotal, language)} accent="green" />
          <Metric icon={Clock3} label={t("outstanding")} value={money(customer.outstandingTotal, language)} accent="amber" />
        </div>
        <div className="admin-customer-history-list">
          <div className="admin-customer-history-heading"><h3>{t("orderHistory")}</h3><span>{customer.orderCount}</span></div>
          {customer.orders.map((order) => <article key={order._id}>
            <div className="admin-customer-order-copy">
              <strong>{order.vehiclePlate || "—"} · {order.vehicleModel || "—"}</strong>
              <span>{dateLabel(order.createdAt, language)} · {Array.isArray(order.services) ? order.services.join(", ") : "—"}</span>
              <small>{money(order.totalPrice, language)} · {t("received")}: {money(receivedAmount(order), language)} · {t("balance")}: {money(balanceAmount(order), language)}</small>
            </div>
            <div className="admin-customer-order-actions">
              <span className="admin-customer-photo-count"><Eye size={14} /> {(order.beforePhotos?.length || 0) + (order.completionPhotos?.length || 0)}</span>
              <button type="button" className="admin-view-order" onClick={() => onOpenOrder(order)}><Eye size={14} />{t("viewOrder")}</button>
            </div>
          </article>)}
          {archivedServices.map((service) => <article key={service.orderId}>
            <div className="admin-customer-order-copy">
              <strong>{service.vehiclePlate || "—"} · {service.vehicleModel || "—"}</strong>
              <span>{dateLabel(service.completedAt, language)} · {(service.services || []).join(", ") || "—"}</span>
              <small>{t("archivedService")}{service.officerName ? ` · ${service.officerName}` : ""}</small>
            </div>
          </article>)}
          {!customer.orders.length && !archivedServices.length && <EmptyState icon={CarFront} title={t("noCustomerOrders")} hint={t("customerHint")} />}
        </div>
        <footer className="admin-customer-modal-footer">
          <button type="button" className="admin-remove-button" onClick={onDelete}><Trash2 size={15} />{t("deleteCustomer")}</button>
          <button type="button" className="admin-secondary-button" onClick={onClose}>{t("cancel")}</button>
        </footer>
      </section>
    </div>
  );
}

function OrderDetailModal({ order, language, t, onClose, officerLabel, statusLabel }) {
  const [photoPreview, setPhotoPreview] = useState(null);
  const paymentHistory = Array.isArray(order.paymentHistory) ? order.paymentHistory : [];
  const properties = Array.isArray(order.customerProperties) && order.customerProperties.length
    ? order.customerProperties
    : String(order.customerProperty || "").split("\n").filter(Boolean);

  useEffect(() => {
    if (!photoPreview) return undefined;
    function handlePreviewKeys(event) {
      if (event.key === "Escape") setPhotoPreview(null);
      if (photoPreview.photos.length < 2) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPhotoPreview((current) => ({ ...current, index: (current.index - 1 + current.photos.length) % current.photos.length }));
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setPhotoPreview((current) => ({ ...current, index: (current.index + 1) % current.photos.length }));
      }
    }
    window.addEventListener("keydown", handlePreviewKeys);
    return () => window.removeEventListener("keydown", handlePreviewKeys);
  }, [photoPreview]);

  function photoGallery(photos, label) {
    return Array.isArray(photos) && photos.length ? <div className="admin-photo-gallery">
      {photos.map((photo, index) => <button key={`${photo}-${index}`} type="button" aria-label={`${t("viewPhoto")} ${index + 1}`} onClick={() => setPhotoPreview({ photos, index, label })}>
        <img src={photo} alt={`${label} ${index + 1}`} loading="lazy" />
        <span>{t("viewPhoto")} {index + 1}</span>
      </button>)}
    </div> : <p className="admin-modal-muted">{t("noPhotos")}</p>;
  }

  return (
    <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="admin-order-modal" role="dialog" aria-modal="true" aria-labelledby="admin-order-title">
        <header className="admin-order-modal-header">
          <div><span className="admin-overline">{t("fullOrder")}</span><h2 id="admin-order-title">{order.customerName || "—"}</h2><p>{order.vehiclePlate || "—"} · {order.vehicleModel || "—"}</p></div>
          <button type="button" className="admin-modal-close" onClick={onClose} aria-label={t("cancel")}><X size={20} /></button>
        </header>
        <div className="admin-order-modal-body">
          <div className="admin-order-modal-status"><StatusPill status={order.status} label={statusLabel(order.status)} /><span>{t("officer")}: <strong>{officerLabel(order.receivedBy)}</strong></span></div>
          <div className="admin-detail-grid">
            <section><h3>{t("customerInfo")}</h3><dl><dt>{t("customer")}</dt><dd>{order.customerName || "—"}</dd><dt>{t("phoneLabel")}</dt><dd>{order.customerPhone || "—"}</dd></dl></section>
            <section><h3>{t("vehicleInfo")}</h3><dl><dt>{t("vehicle")}</dt><dd>{order.vehiclePlate || "—"}</dd><dt>{t("vehicleModel")}</dt><dd>{order.vehicleModel || "—"}</dd><dt>{t("delivery")}</dt><dd>{dateLabel(order.deliveryDate, language)}</dd></dl></section>
            <section><h3>{t("serviceInfo")}</h3><div className="admin-service-tags">{Array.isArray(order.services) && order.services.length ? order.services.map((service) => <span key={service}>{service}</span>) : "—"}</div><dl><dt>{t("color")}</dt><dd>{order.colorPreference || "—"}</dd><dt>{t("design")}</dt><dd>{order.designPreference || "—"}</dd></dl></section>
            <section><h3>{t("paymentHistory")}</h3><dl>
              <dt>{t("totalPrice")}</dt><dd>{money(order.totalPrice, language)}</dd>
              <dt>{t("advancePayment")}</dt><dd>{order.advanceAccepted ? money(order.advancePayment, language) : t("no")}</dd>
              {order.advanceAccepted && <><dt>{t("paymentMethod")}</dt><dd>{order.advancePaymentMethod === "bank_transfer" ? t("bankTransfer") : t("cash")}</dd></>}
              <dt>{t("received")}</dt><dd>{money(receivedAmount(order), language)}</dd>
              <dt>{t("remainingDue")}</dt><dd>{money(balanceAmount(order), language)}</dd>
              <dt>{t("finalPayment")}</dt><dd>{order.finalPaymentReceived ? `${t("yes")} · ${order.finalPaymentMethod === "bank_transfer" ? t("bankTransfer") : t("cash")}` : t("no")}</dd>
              {paymentHistory.length ? <><dt>{t("paymentHistory")}</dt><dd className="admin-payment-history">{paymentHistory.map((payment, index) => <span className="admin-payment-entry" key={`${payment.kind}-${payment.receivedAt}-${index}`}>
                <strong>{payment.kind === "advance" ? t("advancePayment") : t("finalPayment")} · {money(payment.amount, language)}</strong><small>{payment.method === "bank_transfer" ? t("bankTransfer") : t("cash")} · {dateLabel(payment.receivedAt, language)}</small>
              </span>)}</dd></> : null}
            </dl></section>
            <section><h3>{t("customerProperties")}</h3>{properties.length ? <ul className="admin-property-list">{properties.map((property, index) => <li key={`${property}-${index}`}>{property}</li>)}</ul> : <p className="admin-modal-muted">—</p>}</section>
            <section><h3>{t("orderTimeline")}</h3><dl><dt>{t("createdAt")}</dt><dd>{dateLabel(order.createdAt, language)}</dd><dt>{t("completedAt")}</dt><dd>{dateLabel(order.completedAt, language)}</dd><dt>{t("status")}</dt><dd><StatusPill status={order.status} label={statusLabel(order.status)} /></dd></dl></section>
          </div>
          <section className="admin-modal-photo-section"><h3>{t("beforePhotos")}</h3>{photoGallery(order.beforePhotos, t("beforePhotos"))}</section>
          <section className="admin-modal-photo-section"><h3>{t("finishedPhotos")}</h3>{photoGallery(order.completionPhotos, t("finishedPhotos"))}</section>
          <section className="admin-modal-comment">
            <h3>{t("customerInterview")}</h3>
            {order.customerInterviewUrl
              ? <video className="admin-customer-interview-video" src={order.customerInterviewUrl} controls playsInline preload="metadata" />
              : <p className="admin-modal-muted">{t("noInterview")}</p>}
            <h3>{t("customerComment")}</h3>
            <p>{order.customerComment || "—"}</p>
          </section>
        </div>
      </section>
      {photoPreview && <div className="admin-photo-lightbox" role="dialog" aria-modal="true" aria-label={t("photoPreview")} onMouseDown={(event) => { if (event.target === event.currentTarget) setPhotoPreview(null); }}>
        <button type="button" className="admin-lightbox-close" onClick={() => setPhotoPreview(null)} aria-label={t("cancel")}><X size={21} /></button>
        {photoPreview.photos.length > 1 && <>
          <button type="button" className="admin-lightbox-nav previous" onClick={() => setPhotoPreview((current) => ({ ...current, index: (current.index - 1 + current.photos.length) % current.photos.length }))} aria-label={t("previousPhoto")}><ChevronLeft size={25} /></button>
          <button type="button" className="admin-lightbox-nav next" onClick={() => setPhotoPreview((current) => ({ ...current, index: (current.index + 1) % current.photos.length }))} aria-label={t("nextPhoto")}><ChevronRight size={25} /></button>
        </>}
        <figure>
          <img src={photoPreview.photos[photoPreview.index]} alt={`${photoPreview.label} ${photoPreview.index + 1}`} />
          <figcaption>{photoPreview.label} · {photoPreview.index + 1} / {photoPreview.photos.length}</figcaption>
        </figure>
      </div>}
    </div>
  );
}

export default AdminPortal;
