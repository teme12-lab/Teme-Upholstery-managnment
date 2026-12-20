import { createElement, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Camera,
  CarFront,
  Check,
  ChevronDown,
  CircleDollarSign,
  ClipboardList,
  Clock3,
  CircleStop,
  Gauge,
  LogOut,
  Mic,
  Menu,
  Phone,
  Plus,
  RotateCcw,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  UserRound,
  Video,
  X,
} from "lucide-react";
import AdminPortal from "./pages/AdminPortal.jsx";
import CustomerCertificates, { CertificateModal } from "./pages/CustomerCertificates.jsx";

const API_ORIGIN = (import.meta.env.VITE_API_URL || "http://localhost:5000")
  .replace(/\/+$/, "")
  .replace(/\/api$/, "");
const API_ROOT = `${API_ORIGIN}/api`;
const SERVICES = [
  "Dashboard Upholstery",
  "Door Upholstery",
  "Seat Upholstery",
  "Floor / Carpet Upholstery",
  "Roof Upholstery",
  "Steering Wheel",
  "Full Upholstery",
  "Gear Leather Wrap",
];
const TODAY = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const TOMORROW = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const TEXT = {
  en: {
    brand: "TEME UPHOLSTERY",
    subtitle: "ORDER MANAGEMENT",
    dashboard: "Overview",
    orders: "Orders",
    expenses: "Expenses",
    customerCards: "Certificates",
    customerCertificates: "Customer Appreciation Cards",
    customerCertificatesHint: "View customer memberships, completed-service history and certificates.",
    viewCertificate: "View certificate",
    newOrder: "Register order",
    newExpense: "Add expense",
    language: "Language",
    logout: "Sign out",
    welcome: "Good to see you",
    overview: "Workshop overview",
    overviewHint: "Here’s what’s happening with your upholstery orders.",
    totalOrders: "Total orders",
    pendingOrders: "Pending orders",
    pendingOrdersFoot: "waiting to be finished",
    orderFilterAll: "All",
    orderFilterPending: "Pending",
    orderFilterReceived: "New",
    orderFilterInProgress: "In progress",
    orderFilterCompleted: "Finished",
    orderFilterPaid: "Payments received",
    clearOrderFilter: "Clear filter",
    paymentsReceived: "Payments received",
    netIncome: "Net income",
    netIncomeFoot: "money received minus expenses",
    expensesTotal: "Expenses recorded",
    recentOrders: "Recent orders",
    viewAllOrders: "View all orders",
    workQueue: "Work queue",
    receivedOrders: "New orders",
    workingOrders: "In progress",
    finishedOrders: "Finished",
    noRecentOrders: "Your recent orders will appear here.",
    quickOrderHint: "Capture customer and vehicle details.",
    quickExpenseHint: "Record a workshop cost.",
    allOrders: "All orders",
    allOrdersPageHint: "Browse all recorded vehicle orders.",
    pendingOrdersPageHint: "Orders waiting to be completed.",
    newOrdersPageHint: "Orders that have been received and are ready to start.",
    inProgressOrdersPageHint: "Orders currently being worked on.",
    completedOrdersPageHint: "Orders that have been finished.",
    paidOrdersPageHint: "Orders with a recorded payment.",
    recentExpenses: "Recent expenses",
    viewExpenses: "View expenses",
    ordersHint: "Register vehicles, follow work progress and check delivery dates.",
    categoryOrders: "Vehicle orders",
    categoryOrdersHint: "Customer information, upholstery services, photos and payments.",
    categoryExpenses: "Workshop expenses",
    categoryExpensesHint: "Record spending with its reason, date and amount.",
    openOrders: "Open orders",
    openExpenses: "Open expenses",
    customer: "Customer",
    vehicle: "Vehicle",
    delivery: "Delivery",
    balance: "Balance",
    status: "Status",
    action: "Action",
    expenseName: "Expense",
    reason: "Reason",
    date: "Date",
    amount: "Amount",
    received: "Received",
    inProgress: "In progress",
    completed: "Completed",
    membershipId: "Membership ID",
    startWork: "Start work",
    finishOrder: "Finish order",
    noOrders: "No orders yet",
    noOrdersHint: "Register your first vehicle order to get started.",
    noExpenses: "No expenses recorded",
    noExpensesHint: "Add a workshop expense to start tracking costs.",
    orderTitle: "Register a vehicle order",
    orderHint: "Capture customer details, agreed services, payments and vehicle condition.",
    customerInfo: "Customer information",
    customerProfile: "Customer profile",
    newCustomerProfile: "Create a new customer profile",
    chooseCustomerProfile: "Choose an existing customer or create a new profile",
    customerProfileRequired: "Choose an existing customer ID or create a new profile.",
    customerProfilesLoading: "Loading customer profiles…",
    customerProfilesError: "Unable to load existing customer profiles.",
    customerName: "Customer name",
    phone: "Phone number",
    vehicleInfo: "Vehicle information",
    plate: "Car Targa / plate",
    model: "Car model / brand",
    requestedServices: "Requested services",
    preferences: "Color & design preferences",
    color: "Preferred color",
    design: "Design notes (optional)",
    payments: "Order & payment information",
    totalPrice: "Total agreed price (Birr)",
    advance: "Advance payment (Birr)",
    advanceQuestion: "Was an advance payment received?",
    paymentMethod: "Payment method",
    selectPaymentMethod: "Select payment method",
    yes: "Yes",
    no: "No",
    cash: "Cash",
    bankTransfer: "Bank transfer",
    deliveryDate: "Delivery date",
    today: "Today",
    tomorrow: "Tomorrow",
    property: "Customer property inside the vehicle",
    propertyHint: "List any belongings found inside the vehicle before accepting it.",
    propertyItem: "Property inside the vehicle",
    addProperty: "Add another property",
    removeProperty: "Remove property",
    beforePhotos: "Vehicle photos before acceptance",
    photoWarning: "Take at least one clear photo before accepting the vehicle.",
    choosePhotos: "Take a photo",
    selectedPhotos: "photos selected",
    photoLimit: "Photo limit reached (8)",
    removePhoto: "Remove photo",
    cancel: "Cancel",
    saveOrder: "Save order",
    saving: "Saving...",
    expenseTitle: "Record an expense",
    expenseHint: "Track workshop costs against your officer account.",
    expenseNameLabel: "Expense name",
    expenseReason: "Reason / details",
    saveExpense: "Save expense",
    finishTitle: "Finish this order",
    finishHint: "Add completion photos, confirm the remaining payment, and save any customer handover notes.",
    customerCallStep: "Contact the customer",
    customerCallHint: "Call the customer to confirm the vehicle handover. If they are already here, you can continue without calling.",
    callCustomer: "Call customer",
    continueToFinish: "Continue to finish order",
    customerAlreadyHere: "Customer is here",
    finishedPhotos: "Finished vehicle photos",
    finishConfirm: "Complete order",
    fullPaymentReceived: "Was the full payment received?",
    remainingPaymentReceived: "Was the remaining balance received?",
    completionPaymentHint: "Record the payment status before finishing this order.",
    remainingDue: "Remaining amount due",
    customerComment: "Customer comment",
    customerCommentPlaceholder: "Add the customer's feedback or handover notes...",
    customerInterview: "Customer video interview",
    customerInterviewHint: "Record an optional short customer handover or feedback interview. Ask for permission before recording.",
    interviewConsent: "I have the customer's permission to record this video and audio.",
    startRecording: "Start recording",
    startingRecording: "Opening camera...",
    stopRecording: "Stop recording",
    retakeInterview: "Record again",
    removeInterview: "Remove recording",
    recording: "Recording",
    recordingLimit: "Maximum recording length is 45 seconds.",
    recordingUnsupported: "Video recording is not supported in this browser.",
    recordingPermission: "Allow camera and microphone access to record the customer interview.",
    recordingFailed: "The recording could not be started. Check camera and microphone access and try again.",
    recordingTooLarge: "This recording is too large. Please record a shorter interview.",
    serviceRequired: "Choose at least one service.",
    photoRequired: "Please add at least one photo.",
    amountError: "Advance payment cannot be greater than the total price.",
    advanceRequired: "Enter the advance amount and payment method, or choose No.",
    paymentStatusRequired: "Choose whether the payment was received.",
    paymentMethodRequired: "Select how the payment was received.",
    dataError: "Could not load your records. Please try again.",
    search: "Search orders...",
    registration: "Create officer account",
    fullName: "Officer name",
    login: "Officer sign in",
    registerIntro: "Register with your phone number and the workshop admin secret.",
    loginIntro: "Sign in to manage your vehicle orders and expenses.",
    adminSecret: "Admin registration secret",
    password: "Password",
    confirmPassword: "Confirm password",
    createAccount: "Create account",
    signIn: "Sign in",
    haveAccount: "Already registered?",
    needAccount: "New officer?",
    passwordMismatch: "Passwords do not match.",
    passwordLength: "Password must be at least 8 characters.",
    authError: "We could not verify your account. Check your details and try again.",
    accountNote: "Officer accounts require the shared admin secret.",
    mainAdminLink: "Main administrator? Sign in here",
    officer: "Order officer",
    authEyebrow: "Built for the workshop",
    authHeadlineFirst: "Every vehicle,",
    authHeadlineSecond: "beautifully finished.",
    authDescription: "Keep customer details, craftsmanship, delivery dates and workshop spending together in one place.",
    authSecure: "Secure access for registered order officers",
    recordPrivacy: "Officer records are securely linked to your account",
    loadingRecords: "Loading records...",
    workspace: "WORKSPACE",
    orderRegister: "ORDER REGISTER",
    costTracker: "COST TRACKER",
    active: "active",
    birr: "Birr",
    serviceList: [
      "Dashboard Upholstery",
      "Door Upholstery",
      "Seat Upholstery",
      "Floor / Carpet Upholstery",
      "Roof Upholstery",
      "Steering Wheel",
      "Full Upholstery",
      "Gear Leather Wrap",
    ],
  },
  am: {
    brand: "ተሜ አፕሆልስተሪ",
    subtitle: "የትዕዛዝ አስተዳደር",
    dashboard: "አጠቃላይ እይታ",
    orders: "ትዕዛዞች",
    expenses: "ወጪዎች",
    customerCards: "ሰርተፍኬቶች",
    customerCertificates: "የደንበኛ አድናቆት ሰርተፍኬቶች",
    customerCertificatesHint: "የደንበኛ አባልነትን፣ የተጠናቀቁ አገልግሎቶችን እና ሰርተፍኬቶችን ይመልከቱ።",
    viewCertificate: "ሰርተፍኬቱን ይመልከቱ",
    newOrder: "ትዕዛዝ መዝግብ",
    newExpense: "ወጪ ጨምር",
    language: "ቋንቋ",
    logout: "ውጣ",
    welcome: "እንኳን ደህና መጡ",
    overview: "የስራ ቦታ አጠቃላይ እይታ",
    overviewHint: "የአፕሆልስተሪ ትዕዛዞችዎ ሁኔታ ይህን ይመስላል።",
    totalOrders: "ጠቅላላ ትዕዛዞች",
    pendingOrders: "ያልተጠናቀቁ ትዕዛዞች",
    pendingOrdersFoot: "ለመጠናቀቅ በመጠባበቅ ላይ",
    orderFilterAll: "ሁሉም",
    orderFilterPending: "ያልተጠናቀቁ",
    orderFilterReceived: "አዲስ",
    orderFilterInProgress: "በሂደት ላይ",
    orderFilterCompleted: "የተጠናቀቁ",
    orderFilterPaid: "የተቀበሉ ክፍያዎች",
    clearOrderFilter: "ማጣሪያውን አጽዳ",
    paymentsReceived: "የተቀበለ ክፍያ",
    netIncome: "የተጣራ ገቢ",
    netIncomeFoot: "የተቀበለ ገንዘብ ከወጪ በኋላ",
    expensesTotal: "ጠቅላላ ወጪ",
    recentOrders: "የቅርብ ጊዜ ትዕዛዞች",
    viewAllOrders: "ሁሉንም ትዕዛዞች ይመልከቱ",
    workQueue: "የስራ ዝርዝር",
    receivedOrders: "አዲስ ትዕዛዞች",
    workingOrders: "በሂደት ላይ",
    finishedOrders: "የተጠናቀቁ",
    noRecentOrders: "የቅርብ ጊዜ ትዕዛዞችዎ እዚህ ይታያሉ።",
    quickOrderHint: "የደንበኛና የተሽከርካሪ መረጃ ይመዝግቡ።",
    quickExpenseHint: "የስራ ቦታ ወጪ ይመዝግቡ።",
    allOrders: "ሁሉም ትዕዛዞች",
    allOrdersPageHint: "የተመዘገቡትን ሁሉንም የተሽከርካሪ ትዕዛዞች ይመልከቱ።",
    pendingOrdersPageHint: "ለመጠናቀቅ የሚጠባበቁ ትዕዛዞች።",
    newOrdersPageHint: "የተቀበሉ እና ስራ ለመጀመር ዝግጁ የሆኑ ትዕዛዞች።",
    inProgressOrdersPageHint: "በአሁኑ ጊዜ በስራ ላይ ያሉ ትዕዛዞች።",
    completedOrdersPageHint: "የተጠናቀቁ ትዕዛዞች።",
    paidOrdersPageHint: "ክፍያ የተመዘገበላቸው ትዕዛዞች።",
    recentExpenses: "የቅርብ ጊዜ ወጪዎች",
    viewExpenses: "ወጪዎችን ይመልከቱ",
    ordersHint: "ተሽከርካሪዎችን ይመዝግቡ፣ የስራ ሂደትን እና የማስረከቢያ ቀንን ይከታተሉ።",
    categoryOrders: "የተሽከርካሪ ትዕዛዞች",
    categoryOrdersHint: "የደንበኛ መረጃ፣ የአፕሆልስተሪ አገልግሎት፣ ፎቶዎች እና ክፍያዎች።",
    categoryExpenses: "የስራ ቦታ ወጪዎች",
    categoryExpensesHint: "ወጪዎችን ከምክንያት፣ ቀን እና መጠን ጋር ይመዝግቡ።",
    openOrders: "ትዕዛዞችን ክፈት",
    openExpenses: "ወጪዎችን ክፈት",
    customer: "ደንበኛ",
    vehicle: "ተሽከርካሪ",
    delivery: "የማስረከቢያ ቀን",
    balance: "ቀሪ ሂሳብ",
    status: "ሁኔታ",
    action: "እርምጃ",
    expenseName: "ወጪ",
    reason: "ምክንያት",
    date: "ቀን",
    amount: "መጠን",
    received: "ተቀብሏል",
    inProgress: "በሂደት ላይ",
    completed: "ተጠናቋል",
    membershipId: "የአባልነት መለያ",
    startWork: "ስራ ጀምር",
    finishOrder: "ትዕዛዝ ጨርስ",
    noOrders: "ገና ትዕዛዝ የለም",
    noOrdersHint: "ለመጀመር የመጀመሪያውን የተሽከርካሪ ትዕዛዝ ይመዝግቡ።",
    noExpenses: "የተመዘገበ ወጪ የለም",
    noExpensesHint: "ወጪዎችን ለመከታተል አዲስ ወጪ ይመዝግቡ።",
    orderTitle: "የተሽከርካሪ ትዕዛዝ ይመዝግቡ",
    orderHint: "የደንበኛ መረጃ፣ አገልግሎት፣ ክፍያ እና የተሽከርካሪ ሁኔታ ይመዝግቡ።",
    customerInfo: "የደንበኛ መረጃ",
    customerProfile: "የደንበኛ መገለጫ",
    newCustomerProfile: "አዲስ የደንበኛ መገለጫ ፍጠር",
    chooseCustomerProfile: "ነባር ደንበኛ ይምረጡ ወይም አዲስ መገለጫ ይፍጠሩ",
    customerProfileRequired: "ነባር የደንበኛ መለያ ይምረጡ ወይም አዲስ መገለጫ ይፍጠሩ።",
    customerProfilesLoading: "የደንበኛ መገለጫዎችን በመጫን ላይ…",
    customerProfilesError: "ነባር የደንበኛ መገለጫዎችን መጫን አልተቻለም።",
    customerName: "የደንበኛ ስም",
    phone: "ስልክ ቁጥር",
    vehicleInfo: "የተሽከርካሪ መረጃ",
    plate: "የመኪና ታርጋ",
    model: "የመኪና ሞዴል / ብራንድ",
    requestedServices: "የተጠየቁ አገልግሎቶች",
    preferences: "የቀለም እና ዲዛይን ምርጫ",
    color: "የተመረጠ ቀለም",
    design: "የዲዛይን ማስታወሻ (አማራጭ)",
    payments: "የትዕዛዝ እና ክፍያ መረጃ",
    totalPrice: "ጠቅላላ የተስማሙበት ዋጋ (ብር)",
    advance: "ቅድመ ክፍያ (ብር)",
    advanceQuestion: "ቅድመ ክፍያ ተቀብለዋል?",
    paymentMethod: "የክፍያ ዘዴ",
    selectPaymentMethod: "የክፍያ ዘዴ ይምረጡ",
    yes: "አዎ",
    no: "አይ",
    cash: "በጥሬ ገንዘብ",
    bankTransfer: "በባንክ ዝውውር",
    deliveryDate: "የማስረከቢያ ቀን",
    today: "ዛሬ",
    tomorrow: "ነገ",
    property: "በተሽከርካሪው ውስጥ የተገኘ ንብረት",
    propertyHint: "ተሽከርካሪውን ከመቀበልዎ በፊት ውስጡ የተገኙ እቃዎችን ይዘርዝሩ።",
    propertyItem: "በተሽከርካሪው ውስጥ የተገኘ ንብረት",
    addProperty: "ሌላ ንብረት ጨምር",
    removeProperty: "ንብረቱን አስወግድ",
    beforePhotos: "ከመቀበልዎ በፊት የተነሱ ፎቶዎች",
    photoWarning: "ተሽከርካሪውን ከመቀበልዎ በፊት ቢያንስ አንድ ግልጽ ፎቶ ያንሱ።",
    choosePhotos: "ፎቶ ያንሱ",
    selectedPhotos: "ፎቶዎች ተመርጠዋል",
    photoLimit: "የፎቶ ገደቡ ደርሷል (8)",
    removePhoto: "ፎቶውን አስወግድ",
    cancel: "ይቅር",
    saveOrder: "ትዕዛዝ መዝግብ",
    saving: "በመመዝገብ ላይ...",
    expenseTitle: "ወጪ ይመዝግቡ",
    expenseHint: "የስራ ቦታ ወጪዎችን ከሰራተኛ መለያዎ ጋር ይመዝግቡ።",
    expenseNameLabel: "የወጪ ስም",
    expenseReason: "ምክንያት / ዝርዝር",
    saveExpense: "ወጪ መዝግብ",
    finishTitle: "ይህን ትዕዛዝ ያጠናቅቁ",
    finishHint: "የተጠናቀቀውን ስራ ፎቶዎች ያክሉ፣ ቀሪ ክፍያውን ያረጋግጡ እና የማስረከቢያ ማስታወሻ ይመዝግቡ።",
    customerCallStep: "ደንበኛውን ያነጋግሩ",
    customerCallHint: "መኪናውን ለማስረከብ ከደንበኛው ጋር በስልክ ያረጋግጡ። ደንበኛው እዚህ ካለ ሳይደውሉ መቀጠል ይችላሉ።",
    callCustomer: "ለደንበኛው ይደውሉ",
    continueToFinish: "ወደ ማጠናቀቂያ ይቀጥሉ",
    customerAlreadyHere: "ደንበኛው እዚህ ነው",
    finishedPhotos: "የተጠናቀቀ ስራ ፎቶዎች",
    finishConfirm: "ትዕዛዝ አጠናቅቅ",
    fullPaymentReceived: "ሙሉ ክፍያ ተቀብለዋል?",
    remainingPaymentReceived: "ቀሪው ክፍያ ተቀብለዋል?",
    completionPaymentHint: "ትዕዛዙን ከመጨረስዎ በፊት የክፍያ ሁኔታውን ይመዝግቡ።",
    remainingDue: "የቀረ ክፍያ",
    customerComment: "የደንበኛ አስተያየት",
    customerCommentPlaceholder: "የደንበኛውን አስተያየት ወይም የማስረከቢያ ማስታወሻ ያስገቡ...",
    customerInterview: "የደንበኛ የቪዲዮ ቃለ መጠይቅ",
    customerInterviewHint: "አማራጭ አጭር የማስረከቢያ ወይም የአስተያየት ቪዲዮ ይቅረጹ። ከመቅረጽዎ በፊት ፈቃድ ይጠይቁ።",
    interviewConsent: "ይህን ቪዲዮና ድምጽ ለመቅረጽ የደንበኛውን ፈቃድ አግኝቻለሁ።",
    startRecording: "ቀረጻ ጀምር",
    startingRecording: "ካሜራውን በመክፈት ላይ...",
    stopRecording: "ቀረጻ አቁም",
    retakeInterview: "እንደገና ቅረጽ",
    removeInterview: "ቀረጻውን አስወግድ",
    recording: "በመቅረጽ ላይ",
    recordingLimit: "ከፍተኛው የቀረጻ ጊዜ 45 ሰከንድ ነው።",
    recordingUnsupported: "በዚህ አሳሽ ቪዲዮ መቅረጽ አይደገፍም።",
    recordingPermission: "የደንበኛ ቪዲዮ ለመቅረጽ የካሜራና ማይክሮፎን ፈቃድ ይስጡ።",
    recordingFailed: "ቀረጻውን መጀመር አልተቻለም። የካሜራና ማይክሮፎን ፈቃድን ያረጋግጡና ይሞክሩ።",
    recordingTooLarge: "ቪዲዮው በጣም ትልቅ ነው። አጭር ቪዲዮ እንደገና ይቅረጹ።",
    serviceRequired: "ቢያንስ አንድ አገልግሎት ይምረጡ።",
    photoRequired: "እባክዎ ቢያንስ አንድ ፎቶ ያክሉ።",
    amountError: "ቅድመ ክፍያው ከጠቅላላ ዋጋው መብለጥ የለበትም።",
    advanceRequired: "የቅድመ ክፍያ መጠኑንና ዘዴውን ያስገቡ ወይም አይ ይምረጡ።",
    paymentStatusRequired: "ክፍያው መቀበሉን ወይም አለመቀበሉን ይምረጡ።",
    paymentMethodRequired: "ክፍያው በምን ዘዴ እንደተቀበሉ ይምረጡ።",
    dataError: "መረጃዎችን መጫን አልተቻለም። እንደገና ይሞክሩ።",
    search: "ትዕዛዞችን ፈልግ...",
    registration: "የሰራተኛ መለያ ይፍጠሩ",
    fullName: "የሰራተኛ ሙሉ ስም",
    login: "የሰራተኛ መግቢያ",
    registerIntro: "በስልክ ቁጥርዎ እና በአስተዳዳሪው ሚስጥር ይመዝገቡ።",
    loginIntro: "የተሽከርካሪ ትዕዛዞችዎን እና ወጪዎችዎን ለማስተዳደር ይግቡ።",
    adminSecret: "የአስተዳዳሪ ምዝገባ ሚስጥር",
    password: "የይለፍ ቃል",
    confirmPassword: "የይለፍ ቃል ያረጋግጡ",
    createAccount: "መለያ ፍጠር",
    signIn: "ግባ",
    haveAccount: "አስቀድመው ተመዝግበዋል?",
    needAccount: "አዲስ ሰራተኛ?",
    passwordMismatch: "የይለፍ ቃሎች አይዛመዱም።",
    passwordLength: "የይለፍ ቃሉ ቢያንስ 8 ቁምፊዎች ይኑሩት።",
    authError: "መለያውን ማረጋገጥ አልተቻለም። መረጃዎን ይፈትሹ።",
    accountNote: "የሰራተኛ መለያ ለመፍጠር የአስተዳዳሪ ሚስጥር ያስፈልጋል።",
    mainAdminLink: "ዋና አስተዳዳሪ ነዎት? እዚህ ይግቡ",
    officer: "የትዕዛዝ ሰራተኛ",
    authEyebrow: "ለአውደ ጥናቱ የተዘጋጀ",
    authHeadlineFirst: "እያንዳንዱ መኪና፣",
    authHeadlineSecond: "በጥራት ይጠናቀቃል።",
    authDescription: "የደንበኛ መረጃ፣ የስራ ጥራት፣ የማስረከቢያ ቀን እና ወጪዎችን በአንድ ቦታ ይከታተሉ።",
    authSecure: "ለተመዘገቡ የትዕዛዝ ሰራተኞች የተጠበቀ መግቢያ",
    recordPrivacy: "የሰራተኛ መዝገቦች ከመለያዎ ጋር በደህና ተያይዘዋል",
    loadingRecords: "መረጃዎች በመጫን ላይ...",
    workspace: "የስራ ቦታ",
    orderRegister: "የትዕዛዝ መዝገብ",
    costTracker: "የወጪ መከታተያ",
    active: "ንቁ",
    birr: "ብር",
    serviceList: [
      "ዳሽቦርድ አፕሆልስተሪ",
      "የበር አፕሆልስተሪ",
      "የወንበር አፕሆልስተሪ",
      "የወለል / ምንጣፍ አፕሆልስተሪ",
      "የጣሪያ አፕሆልስተሪ",
      "መሪ",
      "ሙሉ አፕሆልስተሪ",
      "የማርሽ እጀታ",
    ],
  },
};

async function request(path, { token, ...options } = {}) {
  const headers = new Headers(options.headers || {});
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (!(options.body instanceof FormData) && options.body) {
    headers.set("Content-Type", "application/json");
  }
  const response = await fetch(`${API_ROOT}${path}`, { ...options, headers });
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an unreadable response");
  }
  if (!response.ok) throw new Error(result.message || "Request failed");
  return result;
}

function money(value, language = "en") {
  const locale = language === "am" ? "am-ET" : "en-US";
  const currency = language === "am" ? "ብር" : "Birr";
  return `${Number(value || 0).toLocaleString(locale)} ${currency}`;
}

function collectedFromOrder(order) {
  const total = Math.max(Number(order.totalPrice) || 0, 0);
  const historyTotal = Array.isArray(order.paymentHistory)
    ? order.paymentHistory.reduce((sum, payment) => sum + Number(payment.amount || 0), 0)
    : 0;
  const balanceBasedTotal = order.remainingBalance == null
    ? 0
    : Math.max(total - Number(order.remainingBalance || 0), 0);
  const recordedReceived = Math.max(
    Number(order.amountReceived || 0),
    Number(order.advancePayment || 0),
    historyTotal,
  );
  return Math.min(total, recordedReceived > 0 ? recordedReceived : balanceBasedTotal);
}

function balanceDue(order) {
  return Math.max(Number(order.totalPrice || 0) - collectedFromOrder(order), 0);
}

function hasAdvancePayment(order) {
  return Boolean(
    order.advanceAccepted ||
    Number(order.advancePayment || 0) > 0 ||
    (Array.isArray(order.paymentHistory) &&
      order.paymentHistory.some((payment) => payment.kind === "advance" && Number(payment.amount) > 0)),
  );
}

function localDate(value) {
  if (!value) return "—";
  const [year, month, day] = String(value).slice(0, 10).split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("teme-user") || "null");
  } catch {
    return null;
  }
}

function AuthScreen({ language, setLanguage, onAuthenticated }) {
  const t = (key) => TEXT[language][key];
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const phone = form.get("phone");
    const password = form.get("password");
    if (mode === "register") {
      if (password !== form.get("confirmPassword")) {
        setError(t("passwordMismatch"));
        return;
      }
      if (String(password).length < 8) {
        setError(t("passwordLength"));
        return;
      }
    }

    setLoading(true);
    try {
      const path = mode === "register" ? "/auth/register" : "/auth/login";
      const body = {
        phone,
        password,
        ...(mode === "register" ? { name, adminKey: form.get("adminSecret") } : {}),
      };
      const result = await request(path, {
        method: "POST",
        body: JSON.stringify(body),
      });
      if (result.user?.role === "admin") {
        window.location.replace("/admin");
        return;
      }
      if (result.user?.role !== "officer") {
        setError(t("authError"));
        return;
      }
      onAuthenticated(result);
    } catch (requestError) {
      setError(requestError.message || t("authError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-brand">
          <div className="brand-mark logo-mark"><img src="/logo.png" alt="Teme Upholstery" /></div>
          <div>
            <strong>{t("brand")}</strong>
            <span>{t("subtitle")}</span>
          </div>
        </div>
        <div className="auth-copy">
          <span className="eyebrow"><Sparkles size={15} /> {t("authEyebrow")}</span>
          <h1>{t("authHeadlineFirst")}<br /><em>{t("authHeadlineSecond")}</em></h1>
          <p>{t("authDescription")}</p>
        </div>
        <div className="auth-bottom"><ShieldCheck size={18} /> {t("authSecure")}</div>
      </section>
      <section className="auth-panel">
        <div className="auth-lang">
          <button type="button" className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
          <button type="button" className={language === "am" ? "active" : ""} onClick={() => setLanguage("am")}>አማ</button>
        </div>
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand"><div className="brand-mark logo-mark"><img src="/logo.png" alt="Teme Upholstery" /></div><strong>{t("brand")}</strong></div>
          <div className="auth-kicker">{mode === "login" ? t("login") : t("registration")}</div>
          <h2>{mode === "login" ? t("login") : t("registration")}</h2>
          <p className="muted">{mode === "login" ? t("loginIntro") : t("registerIntro")}</p>
          <form onSubmit={submit} className="auth-form">
            {mode === "register" && <label>{t("fullName")}<input name="name" type="text" autoComplete="name" maxLength={100} required /></label>}
            <label>{t("phone")}<input name="phone" type="tel" autoComplete="tel" required placeholder="+251 9..." /></label>
            <label>{t("password")}<input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} required /></label>
            {mode === "register" && <>
              <label>{t("confirmPassword")}<input name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required /></label>
              <label>{t("adminSecret")}<input name="adminSecret" type="password" autoComplete="off" required /></label>
            </>}
            {error && <div className="form-error" role="alert">{error}</div>}
            <button type="submit" className="button button-primary auth-submit" disabled={loading}>
              {loading ? t("saving") : mode === "login" ? t("signIn") : t("createAccount")}
            </button>
          </form>
          <p className="auth-switch">
            {mode === "login" ? t("needAccount") : t("haveAccount")}{" "}
            <button type="button" onClick={() => { setError(""); setMode(mode === "login" ? "register" : "login"); }}>
              {mode === "login" ? t("createAccount") : t("signIn")}
            </button>
          </p>
          <p className="auth-note"><ShieldCheck size={14} /> {t("accountNote")}</p>
          <a className="main-admin-link" href="/admin">{t("mainAdminLink")}</a>
        </div>
      </section>
    </main>
  );
}

function Modal({ title, hint, onClose, children, wide = false }) {
  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className={`modal-card${wide ? " modal-wide" : ""}`} role="dialog" aria-modal="true" aria-label={title}>
        <header className="modal-header">
          <div><h2>{title}</h2><p>{hint}</p></div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </header>
        {children}
      </section>
    </div>
  );
}

function PhotoPicker({ name, label, hint, files, setFiles, t, required = false }) {
  const atLimit = files.length >= 8;
  return (
    <div className="field photo-field">
      <span className="field-label">{label}{required && <span className="required-mark"> *</span>}</span>
      {hint && <p className="field-hint">{hint}</p>}
      <label className={`photo-drop${atLimit ? " photo-drop-disabled" : ""}`}>
        <Camera size={19} />
        <span>{atLimit ? t("photoLimit") : files.length ? `${files.length} ${t("selectedPhotos")} · ${t("choosePhotos")}` : t("choosePhotos")}</span>
        <input
          name={name}
          type="file"
          accept="image/*"
          capture="environment"
          disabled={atLimit}
          onChange={(event) => {
            const selected = Array.from(event.target.files || []);
            if (selected.length) {
              setFiles((current) => [...current, ...selected].slice(0, 8));
            }
            event.target.value = "";
          }}
        />
      </label>
      {files.length > 0 && <div className="photo-file-list">{files.map((file, index) => <span key={`${file.name}-${file.lastModified}-${index}`}>{file.name}<button type="button" aria-label={`${t("removePhoto")} ${file.name}`} onClick={() => setFiles((current) => current.filter((_, fileIndex) => fileIndex !== index))}><X size={12} /></button></span>)}</div>}
    </div>
  );
}

function OrderModal({ t, language, token, onClose, onSaved }) {
  const [photos, setPhotos] = useState([]);
  const [properties, setProperties] = useState([""]);
  const [services, setServices] = useState([]);
  const [customerProfiles, setCustomerProfiles] = useState([]);
  const [customerProfileChoice, setCustomerProfileChoice] = useState("");
  const [customerMemberId, setCustomerMemberId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [profilesLoading, setProfilesLoading] = useState(true);
  const [profilesError, setProfilesError] = useState("");
  const [advanceAccepted, setAdvanceAccepted] = useState(null);
  const [deliveryDate, setDeliveryDate] = useState(TODAY());
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    request("/customer-certificates/lookup", { token })
      .then((result) => {
        if (active) setCustomerProfiles(result.customers || []);
      })
      .catch(() => {
        if (active) setProfilesError(TEXT[language].customerProfilesError);
      })
      .finally(() => {
        if (active) setProfilesLoading(false);
      });
    return () => { active = false; };
  }, [language, token]);

  function toggleService(service) {
    setServices((current) => current.includes(service)
      ? current.filter((entry) => entry !== service)
      : [...current, service]);
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    if (!services.length) {
      setError(t("serviceRequired"));
      return;
    }
    if (!customerProfileChoice) {
      setError(t("customerProfileRequired"));
      return;
    }
    if (profilesLoading || profilesError) {
      setError(profilesError || t("customerProfilesLoading"));
      return;
    }
    if (!photos.length) {
      setError(t("photoRequired"));
      return;
    }
    const total = Number(form.get("totalPrice"));
    const advance = advanceAccepted ? Number(form.get("advancePayment")) : 0;
    const advanceMethod = form.get("advancePaymentMethod");
    if (advanceAccepted === null) {
      setError(t("advanceRequired"));
      return;
    }
    if (advanceAccepted && (!Number.isFinite(advance) || advance <= 0 || !advanceMethod)) {
      setError(t("advanceRequired"));
      return;
    }
    if (advance > total) {
      setError(t("amountError"));
      return;
    }

    const body = new FormData();
    [
      "customerName",
      "customerPhone",
      "vehiclePlate",
      "vehicleModel",
      "colorPreference",
      "designPreference",
      "totalPrice",
    ].forEach((key) => body.append(key, String(form.get(key) || "")));
    body.append("advanceAccepted", String(advanceAccepted));
    body.append("advancePayment", String(advance));
    body.append("advancePaymentMethod", advanceAccepted ? String(advanceMethod) : "");
    body.append("customerMemberId", customerMemberId);
    body.append("services", JSON.stringify(services));
    body.append("customerProperties", JSON.stringify(properties.map((property) => property.trim()).filter(Boolean)));
    body.append("deliveryDate", deliveryDate);
    photos.forEach((photo) => body.append("vehiclePhotos", photo));

    setSaving(true);
    try {
      await request("/orders", { method: "POST", token, body });
      onSaved();
    } catch (requestError) {
      setError(requestError.message || t("dataError"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title={t("orderTitle")} hint={t("orderHint")} onClose={onClose} wide>
      <form className="modal-form" onSubmit={submit}>
        <div className="form-section">
          <h3><UserRound size={17} /> {t("customerInfo")}</h3>
          <label className="field">{t("customerProfile")}
            <select
              value={customerProfileChoice}
              onChange={(event) => {
                const memberId = event.target.value === "new" ? "" : event.target.value;
                const profile = customerProfiles.find((item) => item.memberId === memberId);
                setCustomerProfileChoice(event.target.value);
                setCustomerMemberId(memberId);
                setCustomerName(profile?.name || "");
                setCustomerPhone(profile?.phone || "");
              }}
              required
            >
              <option value="" disabled>{t("chooseCustomerProfile")}</option>
              <option value="new">{t("newCustomerProfile")}</option>
              {customerProfiles.map((profile) => <option key={profile.memberId} value={profile.memberId}>
                {profile.memberId} · {profile.name} · {profile.phone}
              </option>)}
            </select>
          </label>
          {profilesLoading && <p className="field-hint">{t("customerProfilesLoading")}</p>}
          {profilesError && <p className="field-hint" role="status">{profilesError}</p>}
          <div className="form-grid">
            <label className="field">{t("customerName")}<input name="customerName" value={customerName} onChange={(event) => setCustomerName(event.target.value)} readOnly={Boolean(customerMemberId)} required /></label>
            <label className="field">{t("phone")}<input name="customerPhone" type="tel" value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} readOnly={Boolean(customerMemberId)} required /></label>
          </div>
        </div>
        <div className="form-section">
          <h3><CarFront size={17} /> {t("vehicleInfo")}</h3>
          <div className="form-grid">
            <label className="field">{t("plate")}<input name="vehiclePlate" required /></label>
            <label className="field">{t("model")}<input name="vehicleModel" required placeholder="e.g. Toyota Corolla" /></label>
          </div>
        </div>
        <div className="form-section">
          <h3><ClipboardList size={17} /> {t("requestedServices")}</h3>
          <div className="service-grid">
            {SERVICES.map((service, index) => <label key={service} className={`service-choice${services.includes(service) ? " selected" : ""}`}>
              <input type="checkbox" checked={services.includes(service)} onChange={() => toggleService(service)} />
              <span className="custom-check">{services.includes(service) && <Check size={13} />}</span>
              <span>{TEXT[language].serviceList[index]}</span>
            </label>)}
          </div>
        </div>
        <div className="form-section">
          <h3><Sparkles size={17} /> {t("preferences")}</h3>
          <div className="form-grid">
            <label className="field">{t("color")}<input name="colorPreference" required placeholder={language === "am" ? "ለምሳሌ ጥቁር" : "e.g. Black"} /></label>
            <label className="field">{t("design")}<input name="designPreference" /></label>
          </div>
        </div>
        <div className="form-section">
          <h3><CircleDollarSign size={17} /> {t("payments")}</h3>
          <div className="form-grid">
            <label className="field">{t("totalPrice")}<input name="totalPrice" type="number" min="0" step="0.01" required /></label>
            <fieldset className="field choice-fieldset">
              <legend>{t("advanceQuestion")}</legend>
              <div className="choice-toggle">
                <label className={advanceAccepted === true ? "chosen" : ""}><input type="radio" name="advanceAccepted" value="true" checked={advanceAccepted === true} onChange={() => setAdvanceAccepted(true)} />{t("yes")}</label>
                <label className={advanceAccepted === false ? "chosen" : ""}><input type="radio" name="advanceAccepted" value="false" checked={advanceAccepted === false} onChange={() => setAdvanceAccepted(false)} />{t("no")}</label>
              </div>
            </fieldset>
            {advanceAccepted && <>
              <label className="field">{t("advance")}<input name="advancePayment" type="number" min="0.01" step="0.01" required /></label>
              <label className="field">{t("paymentMethod")}<select name="advancePaymentMethod" defaultValue="" required><option value="" disabled>{t("selectPaymentMethod")}</option><option value="cash">{t("cash")}</option><option value="bank_transfer">{t("bankTransfer")}</option></select></label>
            </>}
            <div className="field"><span className="field-label">{t("deliveryDate")}</span>
              <div className="date-shortcuts">
                <button type="button" className={deliveryDate === TODAY() ? "chosen" : ""} onClick={() => setDeliveryDate(TODAY())}>{t("today")}</button>
                <button type="button" className={deliveryDate === TOMORROW() ? "chosen" : ""} onClick={() => setDeliveryDate(TOMORROW())}>{t("tomorrow")}</button>
              </div>
              <input aria-label={t("deliveryDate")} type="date" min={TODAY()} value={deliveryDate} onChange={(event) => setDeliveryDate(event.target.value)} required />
            </div>
          </div>
        </div>
        <div className="form-section">
          <h3><ReceiptText size={17} /> {t("property")}</h3>
          <p className="field-hint">{t("propertyHint")}</p>
          <div className="property-list">
            {properties.map((property, index) => <div className="property-row" key={index}>
              <label className="field">{t("propertyItem")} {index + 1}<input value={property} onChange={(event) => setProperties((current) => current.map((item, itemIndex) => itemIndex === index ? event.target.value : item))} placeholder={language === "am" ? "ለምሳሌ የስልክ ቻርጀር" : "e.g. phone charger"} /></label>
              {properties.length > 1 && <button type="button" className="icon-button remove-property" aria-label={t("removeProperty")} onClick={() => setProperties((current) => current.filter((_, itemIndex) => itemIndex !== index))}><X size={16} /></button>}
            </div>)}
            <button type="button" className="add-property-button" onClick={() => setProperties((current) => [...current, ""])}><Plus size={15} />{t("addProperty")}</button>
          </div>
        </div>
        <div className="form-section">
          <h3><Camera size={17} /> {t("beforePhotos")}</h3>
          <PhotoPicker name="vehiclePhotos" label={t("beforePhotos")} hint={t("photoWarning")} files={photos} setFiles={setPhotos} t={t} required />
        </div>
        {error && <div className="form-error" role="alert">{error}</div>}
        <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>{t("cancel")}</button><button type="submit" className="button button-primary" disabled={saving}>{saving ? t("saving") : t("saveOrder")}</button></div>
      </form>
    </Modal>
  );
}

function ExpenseModal({ t, token, onClose, onSaved }) {
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const body = Object.fromEntries(form.entries());
    try {
      await request("/expenses", { method: "POST", token, body: JSON.stringify(body) });
      onSaved();
    } catch (requestError) {
      setError(requestError.message || t("dataError"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title={t("expenseTitle")} hint={t("expenseHint")} onClose={onClose}>
      <form className="modal-form" onSubmit={submit}>
        <label className="field">{t("expenseNameLabel")}<input name="name" required /></label>
        <label className="field">{t("expenseReason")}<textarea name="reason" rows="3" required /></label>
        <label className="field">{t("date")}<input name="date" type="date" defaultValue={TODAY()} required /></label>
        <label className="field">{t("amount")} ({t("birr")})<input name="amount" type="number" min="0.01" step="0.01" required /></label>
        {error && <div className="form-error" role="alert">{error}</div>}
        <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>{t("cancel")}</button><button type="submit" className="button button-primary" disabled={saving}>{saving ? t("saving") : t("saveExpense")}</button></div>
      </form>
    </Modal>
  );
}

function CustomerInterviewRecorder({ t, onChange }) {
  const [consented, setConsented] = useState(false);
  const [recording, setRecording] = useState(false);
  const [starting, setStarting] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [error, setError] = useState("");
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const startedAtRef = useRef(0);
  const timerRef = useRef(null);
  const previewUrlRef = useRef("");
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      clearInterval(timerRef.current);
      if (recorderRef.current?.state === "recording") recorderRef.current.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  function clearPreview() {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = "";
    setPreviewUrl("");
    setElapsedSeconds(0);
    onChange(null);
  }

  async function startRecording() {
    if (starting || recording) return;
    setError("");
    if (!consented) {
      setError(t("interviewConsent"));
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError(t("recordingUnsupported"));
      return;
    }

    setStarting(true);
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      const supportedTypes = ["video/webm;codecs=vp8,opus", "video/webm", "video/mp4"];
      const mimeType = supportedTypes.find((type) => MediaRecorder.isTypeSupported(type));
      const recorder = new MediaRecorder(stream, {
        ...(mimeType ? { mimeType } : {}),
        videoBitsPerSecond: 600000,
        audioBitsPerSecond: 64000,
      });
      streamRef.current = stream;
      recorderRef.current = recorder;
      chunksRef.current = [];
      videoRef.current.srcObject = stream;
      setRecording(true);
      startedAtRef.current = Date.now();
      timerRef.current = setInterval(() => {
        const seconds = Math.floor((Date.now() - startedAtRef.current) / 1000);
        if (!mountedRef.current) return;
        setElapsedSeconds(seconds);
        if (seconds >= 45 && recorder.state === "recording") recorder.stop();
      }, 250);
      recorder.ondataavailable = (event) => {
        if (event.data.size) chunksRef.current.push(event.data);
      };
      recorder.onerror = () => {
        if (mountedRef.current) setError(t("recordingFailed"));
      };
      recorder.onstop = () => {
        clearInterval(timerRef.current);
        stream.getTracks().forEach((track) => track.stop());
        if (videoRef.current) videoRef.current.srcObject = null;
        if (!mountedRef.current) return;
        setRecording(false);

        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "video/webm" });
        if (!blob.size) {
          setError(t("recordingFailed"));
          return;
        }
        if (blob.size > 4.5 * 1024 * 1024) {
          setError(t("recordingTooLarge"));
          return;
        }
        const extension = blob.type.includes("mp4") ? "mp4" : "webm";
        const file = new File([blob], `customer-interview-${Date.now()}.${extension}`, { type: blob.type });
        const objectUrl = URL.createObjectURL(blob);
        if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = objectUrl;
        setPreviewUrl(objectUrl);
        onChange(file);
      };
      recorder.start(500);
    } catch (recordingError) {
      stream?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      recorderRef.current = null;
      setRecording(false);
      setError(recordingError.name === "NotAllowedError" || recordingError.name === "PermissionDeniedError"
        ? t("recordingPermission")
        : t("recordingFailed"));
    } finally {
      if (mountedRef.current) setStarting(false);
    }
  }

  function stopRecording() {
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }

  return (
    <section className="customer-interview">
      <div className="customer-interview-heading">
        <span className="customer-interview-icon"><Video size={18} /></span>
        <div><h3>{t("customerInterview")}</h3><p>{t("customerInterviewHint")}</p></div>
      </div>
      <label className="interview-consent">
        <input type="checkbox" checked={consented} onChange={(event) => setConsented(event.target.checked)} disabled={recording} />
        <span>{t("interviewConsent")}</span>
      </label>
      <video
        ref={videoRef}
        className={`interview-preview${recording || previewUrl ? " visible" : ""}`}
        src={previewUrl || undefined}
        autoPlay={recording}
        muted={recording}
        controls={Boolean(previewUrl)}
        playsInline
      />
      {recording && <div className="interview-recording-status"><i />{t("recording")} · 00:{String(elapsedSeconds).padStart(2, "0")} / 00:45</div>}
      {error && <div className="form-error" role="alert">{error}</div>}
      <div className="interview-actions">
        {!recording && !previewUrl && <button type="button" className="button button-outline" onClick={startRecording} disabled={!consented || starting}><Mic size={17} />{starting ? t("startingRecording") : t("startRecording")}</button>}
        {recording && <button type="button" className="button interview-stop-button" onClick={stopRecording}><CircleStop size={17} />{t("stopRecording")}</button>}
        {previewUrl && <>
          <button type="button" className="button button-outline" onClick={clearPreview}><X size={16} />{t("removeInterview")}</button>
          <button type="button" className="button button-outline" onClick={() => { clearPreview(); setError(""); }}><RotateCcw size={16} />{t("retakeInterview")}</button>
        </>}
      </div>
      {!previewUrl && <p className="interview-limit-note">{t("recordingLimit")}</p>}
    </section>
  );
}

function FinishOrderModal({ order, t, language, token, onClose, onSaved }) {
  const [photos, setPhotos] = useState([]);
  const [customerInterview, setCustomerInterview] = useState(null);
  const [step, setStep] = useState("contact");
  const [paymentReceived, setPaymentReceived] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const outstandingBalance = balanceDue(order);
  const hadAdvance = hasAdvancePayment(order);

  async function submit(event) {
    event.preventDefault();
    if (!photos.length) {
      setError(t("photoRequired"));
      return;
    }
    if (outstandingBalance > 0 && paymentReceived === null) {
      setError(t("paymentStatusRequired"));
      return;
    }
    const body = new FormData();
    body.append("status", "completed");
    body.append(
      "paymentReceived",
      String(outstandingBalance > 0 ? paymentReceived : false),
    );
    body.append("paymentMethod", paymentMethod);
    body.append("customerComment", String(new FormData(event.currentTarget).get("customerComment") || ""));
    photos.forEach((photo) => body.append("completionPhotos", photo));
    if (customerInterview) body.append("customerInterview", customerInterview);
    setSaving(true);
    setError("");
    try {
      const result = await request(`/orders/${order._id}/status`, { method: "PATCH", token, body });
      onSaved(result);
    } catch (requestError) {
      setError(requestError.message || t("dataError"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      title={step === "contact" ? t("customerCallStep") : t("finishTitle")}
      hint={step === "contact" ? t("customerCallHint") : t("finishHint")}
      onClose={onClose}
    >
      {step === "contact" ? <div className="customer-contact-step">
        <div className="customer-contact-card">
          <span className="customer-contact-icon"><Phone size={21} /></span>
          <div><small>{t("customer")}</small><strong>{order.customerName}</strong><span>{order.customerPhone}</span></div>
        </div>
        <div className="customer-contact-actions">
          {order.customerPhone && <a className="button button-primary customer-call-button" href={`tel:${String(order.customerPhone).replace(/[^\d+*#,;]/g, "")}`}>
            <Phone size={17} />{t("callCustomer")}
          </a>}
          <button type="button" className="button button-outline customer-continue-button" onClick={() => setStep("finish")}>
            {t("customerAlreadyHere")} · {t("continueToFinish")}
          </button>
        </div>
      </div> : <form className="modal-form" onSubmit={submit}>
        <div className="order-mini"><strong>{order.customerName}</strong><span>{order.vehiclePlate} · {order.vehicleModel}</span></div>
        {outstandingBalance > 0 && <div className="form-section">
          <h3><CircleDollarSign size={17} /> {t("payments")}</h3>
          <p className="field-hint">{t("completionPaymentHint")}</p>
          <div className="payment-due-card"><span>{t("remainingDue")}</span><strong>{money(outstandingBalance, language)}</strong></div>
          <fieldset className="field choice-fieldset">
            <legend>{t(hadAdvance ? "remainingPaymentReceived" : "fullPaymentReceived")}</legend>
            <div className="choice-toggle">
              <label className={paymentReceived === true ? "chosen" : ""}><input type="radio" name="paymentReceived" value="true" checked={paymentReceived === true} onChange={() => setPaymentReceived(true)} />{t("yes")}</label>
              <label className={paymentReceived === false ? "chosen" : ""}><input type="radio" name="paymentReceived" value="false" checked={paymentReceived === false} onChange={() => { setPaymentReceived(false); setPaymentMethod(""); }} />{t("no")}</label>
            </div>
          </fieldset>
          {paymentReceived && <label className="field">{t("paymentMethod")}<select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)} required><option value="" disabled>{t("selectPaymentMethod")}</option><option value="cash">{t("cash")}</option><option value="bank_transfer">{t("bankTransfer")}</option></select></label>}
        </div>}
        <PhotoPicker name="completionPhotos" label={t("finishedPhotos")} files={photos} setFiles={setPhotos} t={t} required />
        <CustomerInterviewRecorder t={t} onChange={setCustomerInterview} />
        <label className="field">{t("customerComment")}<textarea name="customerComment" rows="3" maxLength={1000} placeholder={t("customerCommentPlaceholder")} /></label>
        {error && <div className="form-error" role="alert">{error}</div>}
        <div className="modal-actions"><button type="button" className="button button-quiet" onClick={() => setStep("contact")}>{t("customerCallStep")}</button><button type="button" className="button button-quiet" onClick={onClose}>{t("cancel")}</button><button type="submit" className="button button-primary" disabled={saving}>{saving ? t("saving") : t("finishConfirm")}</button></div>
      </form>}
    </Modal>
  );
}

function OrderRow({ order, t, language, onStatus, onFinish, onCertificate, busy }) {
  const statusText = order.status === "completed" ? t("completed") : order.status === "in_progress" ? t("inProgress") : t("received");
  return (
    <tr>
      <td data-label={t("customer")}><div className="table-main">{order.customerName}</div><div className="table-sub">{order.customerPhone}</div></td>
      <td data-label={t("vehicle")}><div className="table-main">{order.vehiclePlate}</div><div className="table-sub">{order.vehicleModel}</div></td>
      <td data-label={t("delivery")}>{localDate(order.deliveryDate)}</td>
      <td data-label={t("balance")}>{money(balanceDue(order), language)}</td>
      <td data-label={t("status")}><span className={`status-pill status-${order.status}`}>{statusText}</span>{order.customerMemberId && <small className="customer-member-id">{t("membershipId")}: {order.customerMemberId}</small>}</td>
      <td data-label={t("action")}>{order.status === "received" && <button type="button" className="table-action table-action-start" disabled={busy} onClick={() => onStatus(order, "in_progress")}><ArrowUpRight size={14} />{busy ? t("saving") : t("startWork")}</button>}
        {order.status === "in_progress" && <button type="button" className="table-action table-action-finish" disabled={busy} onClick={() => onFinish(order)}><Check size={14} />{t("finishOrder")}</button>}
        {order.status === "completed" && <button type="button" className="table-action table-action-certificate" disabled={busy} onClick={() => onCertificate(order)}><BadgeCheck size={14} />{busy ? t("saving") : t("viewCertificate")}</button>}
      </td>
    </tr>
  );
}

function OfficerWorkspace() {
  const [language, setLanguage] = useState(() => localStorage.getItem("teme-language") || "en");
  const [token, setToken] = useState(() => localStorage.getItem("teme-token") || "");
  const [user, setUser] = useState(getStoredUser);
  const [customerHistoryToken, setCustomerHistoryToken] = useState(
    () => new URLSearchParams(window.location.search).get("customerHistory") || "",
  );
  const [activeTab, setActiveTab] = useState(
    () => new URLSearchParams(window.location.search).has("customerHistory") ? "certificates" : "dashboard",
  );
  const [orderFilter, setOrderFilter] = useState("all");
  const [orders, setOrders] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState("");
  const [modal, setModal] = useState(null);
  const [busyOrder, setBusyOrder] = useState("");
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = (key) => TEXT[language][key];

  useEffect(() => {
    localStorage.setItem("teme-language", language);
    document.documentElement.lang = language === "am" ? "am" : "en";
  }, [language]);

  const loadData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setDataError("");
    try {
      const [orderResult, expenseResult] = await Promise.all([
        request("/orders", { token }),
        request("/expenses", { token }),
      ]);
      setOrders(orderResult.orders || []);
      setExpenses(expenseResult.expenses || []);
    } catch (error) {
      setDataError(error.message || "Unable to load records");
      if (error.message && /session expired|authentication|required|account not found/i.test(error.message)) {
        signOut();
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  function signOut() {
    localStorage.removeItem("teme-token");
    localStorage.removeItem("teme-user");
    setToken("");
    setUser(null);
    setOrders([]);
    setExpenses([]);
  }

  function authenticated(result) {
    localStorage.setItem("teme-token", result.token);
    localStorage.setItem("teme-user", JSON.stringify(result.user));
    setToken(result.token);
    setUser(result.user);
    setDataError("");
  }

  async function changeStatus(order, status) {
    setBusyOrder(order._id);
    try {
      await request(`/orders/${order._id}/status`, {
        method: "PATCH",
        token,
        body: JSON.stringify({ status }),
      });
      await loadData();
    } catch (error) {
      setDataError(error.message || t("dataError"));
    } finally {
      setBusyOrder("");
    }
  }

  async function viewOrderCertificate(order) {
    setBusyOrder(order._id);
    setDataError("");
    try {
      const result = await request(`/customer-certificates/order/${order._id}`, { token });
      setModal({
        type: "certificate",
        membership: result.membership,
        historyUpdate: result.membership.serviceHistory.length > 1,
        notification: result.certificateGenerated
          ? (language === "am"
            ? "የደንበኛ አድናቆት ሰርተፍኬት ተዘጋጅቷል።"
            : "The TEME Customer Appreciation Certificate has been generated.")
          : "",
      });
      await loadData();
    } catch (error) {
      setDataError(error.message || t("dataError"));
    } finally {
      setBusyOrder("");
    }
  }

  function completedOrderSaved(result) {
    setModal({
      type: "certificate",
      membership: result.membership,
      historyUpdate: !result.certificateGenerated && result.membership.serviceHistory.length > 1,
      notification: result.certificateGenerated
        ? (language === "am"
          ? "ትዕዛዙ ተጠናቋል! የተሜ የደንበኛ አድናቆት ሰርተፍኬት ተዘጋጅቷል።"
          : "Order completed successfully! TEME Customer Appreciation Certificate has been generated.")
        : (language === "am"
          ? "ትዕዛዙ ተጠናቋል፤ የደንበኛው አባልነትና የአገልግሎት ታሪክ ተዘምኗል።"
          : "Order completed. The customer's membership and service history have been updated."),
    });
    loadData();
  }

  const totals = useMemo(() => ({
    pendingOrders: orders.filter((order) => order.status !== "completed").length,
    paymentsReceived: orders.reduce((sum, order) => sum + collectedFromOrder(order), 0),
    expenses: expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0),
  }), [orders, expenses]);
  const workflowTotals = useMemo(() => ({
    received: orders.filter((order) => order.status === "received").length,
    inProgress: orders.filter((order) => order.status === "in_progress").length,
    completed: orders.filter((order) => order.status === "completed").length,
  }), [orders]);
  const netIncome = totals.paymentsReceived - totals.expenses;

  const visibleOrders = useMemo(() => {
    const term = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesFilter = orderFilter === "all" ||
        (orderFilter === "pending" && order.status !== "completed") ||
        (orderFilter === "paid" && collectedFromOrder(order) > 0) ||
        order.status === orderFilter;
      const matchesSearch = !term || [
        order.customerName,
        order.customerPhone,
        order.vehiclePlate,
        order.vehicleModel,
      ].some((value) => String(value || "").toLowerCase().includes(term));
      return matchesFilter && matchesSearch;
    });
  }, [orderFilter, orders, search]);

  function showOrders(filter) {
    setOrderFilter(filter);
    setSearch("");
    setActiveTab("orders");
  }

  if (!token || !user) return <AuthScreen language={language} setLanguage={setLanguage} onAuthenticated={authenticated} />;

  const nav = [
    { key: "dashboard", label: t("dashboard"), icon: Gauge },
    { key: "orders", label: t("orders"), icon: ClipboardList, count: orders.length },
    { key: "expenses", label: t("expenses"), icon: ReceiptText },
    { key: "certificates", label: t("customerCards"), icon: BadgeCheck },
  ];
  const orderFilters = [
    { key: "all", title: "allOrders", hint: "allOrdersPageHint" },
    { key: "pending", title: "pendingOrders", hint: "pendingOrdersPageHint" },
    { key: "received", title: "receivedOrders", hint: "newOrdersPageHint" },
    { key: "in_progress", title: "workingOrders", hint: "inProgressOrdersPageHint" },
    { key: "completed", title: "finishedOrders", hint: "completedOrdersPageHint" },
    { key: "paid", title: "paymentsReceived", hint: "paidOrdersPageHint" },
  ];
  const selectedOrderPage = orderFilters.find((filter) => filter.key === orderFilter) || orderFilters[0];
  const pageTitle = activeTab === "orders"
    ? t(selectedOrderPage.title)
    : activeTab === "expenses"
      ? t("expenses")
      : activeTab === "certificates"
        ? t("customerCertificates")
        : t("overview");
  const pageHint = activeTab === "orders"
    ? t(selectedOrderPage.hint)
    : activeTab === "certificates"
      ? t("customerCertificatesHint")
      : t("expenseHint");

  return (
    <div className="app-shell">
      <aside className={`sidebar${menuOpen ? " sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark logo-mark"><img src="/logo.png" alt="Teme Upholstery" /></div>
          <div><strong>{t("brand")}</strong><span>{t("subtitle")}</span></div>
          <button type="button" className="icon-button sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={19} /></button>
        </div>
        <div className="sidebar-caption">{t("workspace")}</div>
        <nav className="side-nav" aria-label="Main navigation">
          {nav.map(({ key, label, icon, count }) => <button key={key} type="button" className={`nav-item${activeTab === key ? " active" : ""}`} onClick={() => { if (key === "orders") setOrderFilter("all"); setActiveTab(key); setMenuOpen(false); }}>
            {createElement(icon, { size: 19 })}<span>{label}</span>{count !== undefined && <span className="nav-count">{count}</span>}
          </button>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="officer-card"><div className="officer-avatar"><UserRound size={18} /></div><div className="officer-copy"><strong>{user.name || t("officer")}</strong><span>{user.phone}</span></div><ChevronDown size={16} /></div>
          <button type="button" className="signout-button" onClick={signOut}><LogOut size={17} />{t("logout")}</button>
          <div className="sidebar-footnote"><ShieldCheck size={14} /> {t("recordPrivacy")}</div>
        </div>
      </aside>
      {menuOpen && <button type="button" className="mobile-scrim" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {nav.map(({ key, label, icon }) => <button key={key} type="button" className={activeTab === key ? "active" : ""} onClick={() => { if (key === "orders") setOrderFilter("all"); setActiveTab(key); }}>
          {createElement(icon, { size: 19 })}<span>{label}</span>
        </button>)}
      </nav>
      <main className="main-panel">
        <header className="topbar">
          <img className="topbar-logo" src="/logo.png" alt="Teme Upholstery" />
          <div className="crumb"><span>{t("brand")}</span><span className="crumb-slash">/</span><strong>{pageTitle}</strong></div>
          <div className="topbar-actions">
            <div className="language-toggle" aria-label={t("language")}>
              <button type="button" className={language === "en" ? "selected" : ""} onClick={() => setLanguage("en")}>EN</button>
              <button type="button" className={language === "am" ? "selected" : ""} onClick={() => setLanguage("am")}>አማ</button>
            </div>
            <div className="top-user"><span className="top-user-dot" /><span>{user.phone}</span></div>
            <button type="button" className="icon-button menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
          </div>
        </header>
        <div className="content-area">
          {activeTab === "dashboard" && <section className="page-intro dashboard-intro">
            <div><div className="date-line"><Clock3 size={15} /> {new Date().toLocaleDateString(language === "am" ? "am-ET" : "en-US", { weekday: "long", month: "long", day: "numeric" })}</div><h1>{t("welcome")}, {user.name || user.phone}</h1><p>{t("overviewHint")}</p></div>
            <div className="intro-actions">
              <button type="button" className="button button-primary" onClick={() => setModal("order")}><Plus size={17} />{t("newOrder")}</button>
              <button type="button" className="button button-outline" onClick={() => setModal("expense")}><ReceiptText size={17} />{t("newExpense")}</button>
            </div>
          </section>}
          {activeTab !== "dashboard" && <section className="page-intro compact-intro">
            <div><div className="date-line"><Sparkles size={15} /> {t("brand")}</div><h1>{pageTitle}</h1><p>{pageHint}</p></div>
            <div className="intro-actions">{activeTab === "orders"
              ? <button type="button" className="button button-primary" onClick={() => setModal("order")}><Plus size={18} />{t("newOrder")}</button>
              : activeTab === "expenses"
                ? <button type="button" className="button button-primary" onClick={() => setModal("expense")}><Plus size={18} />{t("newExpense")}</button>
                : null}</div>
          </section>}
          {activeTab === "dashboard" && <section className="stat-grid" aria-label="Financial summary">
            <button type="button" className="stat-card stat-pink stat-card-action" onClick={() => showOrders("all")}><div className="stat-icon"><ClipboardList size={19} /></div><div className="stat-label">{t("totalOrders")}</div><strong>{orders.length}</strong><div className="stat-foot"><span>{t("orderRegister")}</span><ArrowUpRight size={15} /></div></button>
            <button type="button" className="stat-card stat-card-action" onClick={() => showOrders("pending")}><div className="stat-icon stat-icon-orange"><Clock3 size={19} /></div><div className="stat-label">{t("pendingOrders")}</div><strong>{totals.pendingOrders}</strong><div className="stat-foot"><span>{t("pendingOrdersFoot")}</span><ArrowUpRight size={15} /></div></button>
            <button type="button" className="stat-card stat-card-action" onClick={() => showOrders("paid")}><div className="stat-icon stat-icon-blue"><CircleDollarSign size={19} /></div><div className="stat-label">{t("paymentsReceived")}</div><strong>{money(totals.paymentsReceived, language)}</strong><div className="stat-foot"><span>{t("birr")}</span><ArrowUpRight size={15} /></div></button>
            <button type="button" className="stat-card stat-card-action" onClick={() => setActiveTab("expenses")}><div className="stat-icon stat-icon-purple"><ReceiptText size={19} /></div><div className="stat-label">{t("expensesTotal")}</div><strong>{money(totals.expenses, language)}</strong><div className="stat-foot"><span>{t("birr")}</span><ArrowUpRight size={15} /></div></button>
            <button type="button" className="stat-card stat-income stat-card-action" onClick={() => setActiveTab("expenses")}><div className="stat-icon stat-icon-green"><CircleDollarSign size={19} /></div><div className="stat-label">{t("netIncome")}</div><strong>{money(netIncome, language)}</strong><div className="stat-foot"><span>{t("netIncomeFoot")}</span><ArrowUpRight size={15} /></div></button>
          </section>}
          {dataError && <div className="global-error" role="alert"><span>{dataError}</span><button type="button" onClick={loadData}>{t("dataError")}</button></div>}
          {loading && <div className="loading-line"><span /> {t("loadingRecords")}</div>}
          {activeTab === "dashboard" && <section className="overview-grid">
            <section className="panel recent-orders-panel">
              <div className="panel-heading">
                <div><span className="panel-overline">{t("orderRegister")}</span><h2>{t("recentOrders")}</h2></div>
                <button type="button" className="overview-view-all" onClick={() => showOrders("all")}>{t("viewAllOrders")}<ArrowUpRight size={15} /></button>
              </div>
              {orders.length ? <div className="table-scroll"><table><thead><tr><th>{t("customer")}</th><th>{t("vehicle")}</th><th>{t("delivery")}</th><th>{t("balance")}</th><th>{t("status")}</th><th>{t("action")}</th></tr></thead><tbody>
                {orders.slice(0, 5).map((order) => <OrderRow key={order._id} order={order} t={t} language={language} busy={busyOrder === order._id} onStatus={changeStatus} onFinish={(item) => setModal({ type: "finish", order: item })} onCertificate={viewOrderCertificate} />)}
              </tbody></table></div> : <div className="overview-empty">{t("noRecentOrders")}</div>}
            </section>
            <aside className="overview-queue panel">
              <div className="panel-heading"><div><span className="panel-overline">{t("ordersHint")}</span><h2>{t("workQueue")}</h2></div><ClipboardList size={19} /></div>
              <div className="queue-list">
                <button type="button" className="queue-row" onClick={() => showOrders("received")}><span className="queue-status queue-status-new"><span />{t("receivedOrders")}</span><strong>{workflowTotals.received}<ArrowUpRight size={14} /></strong></button>
                <button type="button" className="queue-row" onClick={() => showOrders("in_progress")}><span className="queue-status queue-status-working"><span />{t("workingOrders")}</span><strong>{workflowTotals.inProgress}<ArrowUpRight size={14} /></strong></button>
                <button type="button" className="queue-row" onClick={() => showOrders("completed")}><span className="queue-status queue-status-done"><span />{t("finishedOrders")}</span><strong>{workflowTotals.completed}<ArrowUpRight size={14} /></strong></button>
              </div>
              <button type="button" className="button button-outline queue-button" onClick={() => showOrders("all")}>{t("openOrders")}<ArrowUpRight size={15} /></button>
            </aside>
          </section>}
          {activeTab === "orders" && <section className="panel orders-panel">
            <div className="panel-heading"><div><span className="panel-overline">{t("orderRegister")}</span><h2>{pageTitle}</h2></div>
              <div className="panel-actions"><label className="search-field"><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("search")} /><span>⌕</span></label></div>
            </div>
            {visibleOrders.length ? <div className="table-scroll"><table><thead><tr><th>{t("customer")}</th><th>{t("vehicle")}</th><th>{t("delivery")}</th><th>{t("balance")}</th><th>{t("status")}</th><th>{t("action")}</th></tr></thead><tbody>{visibleOrders.map((order) => <OrderRow key={order._id} order={order} t={t} language={language} busy={busyOrder === order._id} onStatus={changeStatus} onFinish={(item) => setModal({ type: "finish", order: item })} onCertificate={viewOrderCertificate} />)}</tbody></table></div> : <EmptyState icon={CarFront} title={t("noOrders")} hint={t("noOrdersHint")} actionLabel={t("newOrder")} onAction={() => setModal("order")} />}
          </section>}
          {activeTab === "expenses" && <section className="panel expenses-panel">
            <div className="panel-heading"><div><span className="panel-overline">{t("costTracker")}</span><h2>{t("expenses")}</h2></div><div className="expenses-total"><span>{t("expensesTotal")}</span><strong>{money(totals.expenses, language)}</strong></div></div>
            {expenses.length ? <div className="table-scroll"><table><thead><tr><th>{t("expenseName")}</th><th>{t("reason")}</th><th>{t("date")}</th><th>{t("amount")}</th></tr></thead><tbody>{expenses.map((expense) => <tr key={expense._id}><td data-label={t("expenseName")}><div className="table-main">{expense.name}</div></td><td data-label={t("reason")}><div className="reason-cell">{expense.reason}</div></td><td data-label={t("date")}>{localDate(expense.date)}</td><td data-label={t("amount")} className="amount-cell">{money(expense.amount, language)}</td></tr>)}</tbody></table></div> : <EmptyState icon={ReceiptText} title={t("noExpenses")} hint={t("noExpensesHint")} actionLabel={t("newExpense")} onAction={() => setModal("expense")} />}
          </section>}
          {activeTab === "certificates" && <CustomerCertificates
            language={language}
            token={token}
            request={request}
            historyToken={customerHistoryToken}
            onClearHistory={() => {
              setCustomerHistoryToken("");
              window.history.replaceState({}, "", window.location.pathname);
            }}
          />}
          <footer className="page-footer"><span>© {new Date().getFullYear()} Teme Upholstery</span><span>{user.name || t("officer")} · {user.phone}</span></footer>
        </div>
      </main>
      {modal === "order" && <OrderModal t={t} language={language} token={token} onClose={() => setModal(null)} onSaved={() => { setModal(null); loadData(); }} />}
      {modal === "expense" && <ExpenseModal t={t} token={token} onClose={() => setModal(null)} onSaved={() => { setModal(null); loadData(); }} />}
      {modal && typeof modal === "object" && modal.type === "finish" && <FinishOrderModal order={modal.order} t={t} language={language} token={token} onClose={() => setModal(null)} onSaved={completedOrderSaved} />}
      {modal && typeof modal === "object" && modal.type === "certificate" && <CertificateModal membership={modal.membership} notice={modal.notification} historyUpdate={modal.historyUpdate} language={language} onClose={() => setModal(null)} />}
    </div>
  );
}

function EmptyState({ icon, title, hint, actionLabel, onAction }) {
  return <div className="empty-state"><div className="empty-icon">{createElement(icon, { size: 24 })}</div><h3>{title}</h3><p>{hint}</p><button type="button" className="button button-outline" onClick={onAction}><Plus size={16} />{actionLabel}</button></div>;
}

function App() {
  const isAdminPath = window.location.pathname.replace(/\/+$/, "") === "/admin";
  if (!isAdminPath && getStoredUser()?.role === "admin") {
    window.location.replace("/admin");
    return null;
  }
  return isAdminPath ? <AdminPortal /> : <OfficerWorkspace />;
}

export default App;
