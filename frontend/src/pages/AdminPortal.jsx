import { createElement, useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  CarFront,
  CircleDollarSign,
  Clock3,
  LayoutDashboard,
  LogOut,
  ReceiptText,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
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
    officerActivityHint: "Order and expense totals for each registered officer.",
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
    cash: "Cash",
    bankTransfer: "Bank transfer",
    details: "Full order record",
    color: "Color preference",
    design: "Design notes",
    property: "Items found in vehicle",
    beforePhotos: "Vehicle intake photos",
    finishedPhotos: "Completion photos",
    customerComment: "Customer comment",
    paymentHistory: "Payment history",
    advancePayment: "Advance",
    finalPayment: "Final payment",
    viewPhoto: "Open photo",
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
    officerActivityHint: "ለእያንዳንዱ ሰራተኛ የትዕዛዝና የወጪ ማጠቃለያ።",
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
    cash: "በጥሬ ገንዘብ",
    bankTransfer: "በባንክ ዝውውር",
    details: "ሙሉ የትዕዛዝ መዝገብ",
    color: "የቀለም ምርጫ",
    design: "የዲዛይን ማስታወሻ",
    property: "በተሽከርካሪው የተገኙ እቃዎች",
    beforePhotos: "ተሽከርካሪው ሲቀበል የተነሱ ፎቶዎች",
    finishedPhotos: "የተጠናቀቀ ስራ ፎቶዎች",
    customerComment: "የደንበኛ አስተያየት",
    paymentHistory: "የክፍያ ታሪክ",
    advancePayment: "ቅድመ ክፍያ",
    finalPayment: "የመጨረሻ ክፍያ",
    viewPhoto: "ፎቶ ይክፈቱ",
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
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an unreadable response");
  }
  if (!response.ok) throw new Error(result.message || "Request failed");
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

function receivedAmount(order) {
  return Math.max(
    Number(order.amountReceived || 0),
    Number(order.advancePayment || 0),
  );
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
      setError(requestError.message || COPY[language].loadError);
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
  const [orders, setOrders] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [tab, setTab] = useState("overview");
  const [selectedOfficer, setSelectedOfficer] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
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
    setOrders([]);
    setExpenses([]);
  }, []);

  const loadRecords = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const [officerResult, orderResult, expenseResult] = await Promise.all([
        request("/admin/officers", { token }),
        request("/orders", { token }),
        request("/expenses", { token }),
      ]);
      setOfficers(officerResult.officers || []);
      setOrders(orderResult.orders || []);
      setExpenses(expenseResult.expenses || []);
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

  const officerNames = useMemo(
    () => new Map(officers.map((officer) => [String(officer._id), officer.name || officer.phone])),
    [officers],
  );
  const visibleOrders = useMemo(() => {
    const term = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesOfficer = !selectedOfficer || officerId(order.receivedBy) === selectedOfficer;
      const text = [
        order.customerName,
        order.customerPhone,
        order.vehiclePlate,
        order.vehicleModel,
        officerNames.get(officerId(order.receivedBy)),
      ].join(" ").toLowerCase();
      return matchesOfficer && (!term || text.includes(term));
    });
  }, [officerNames, orders, search, selectedOfficer]);
  const visibleExpenses = useMemo(() => {
    const term = search.trim().toLowerCase();
    return expenses.filter((expense) => {
      const matchesOfficer = !selectedOfficer || officerId(expense.recordedBy) === selectedOfficer;
      const text = [
        expense.name,
        expense.reason,
        officerNames.get(officerId(expense.recordedBy)),
      ].join(" ").toLowerCase();
      return matchesOfficer && (!term || text.includes(term));
    });
  }, [expenses, officerNames, search, selectedOfficer]);

  const officerStats = useMemo(() => officers.map((officer) => {
    const officerOrders = orders.filter((order) => officerId(order.receivedBy) === String(officer._id));
    const officerExpenses = expenses.filter((expense) => officerId(expense.recordedBy) === String(officer._id));
    const collected = officerOrders.reduce((sum, order) => sum + receivedAmount(order), 0);
    const expenseTotal = officerExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
    return {
      ...officer,
      orderCount: officerOrders.length,
      openCount: officerOrders.filter((order) => order.status !== "completed").length,
      completedCount: officerOrders.filter((order) => order.status === "completed").length,
      collected,
      expenseTotal,
      net: collected - expenseTotal,
    };
  }), [expenses, officers, orders]);

  const visibleOfficerStats = selectedOfficer
    ? officerStats.filter((officer) => String(officer._id) === selectedOfficer)
    : officerStats;
  const collected = visibleOrders.reduce((sum, order) => sum + receivedAmount(order), 0);
  const expenseTotal = visibleExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const netIncome = collected - expenseTotal;
  const pendingCount = visibleOrders.filter((order) => order.status !== "completed").length;
  const completedCount = visibleOrders.filter((order) => order.status === "completed").length;

  if (!token || !user) {
    return <AdminAuth language={language} setLanguage={setLanguage} onAuthenticated={authenticated} />;
  }

  const nav = [
    { key: "overview", label: t("overview"), icon: LayoutDashboard },
    { key: "orders", label: t("orders"), icon: CarFront, count: orders.length },
    { key: "expenses", label: t("expenses"), icon: ReceiptText },
  ];
  const pageTitle = tab === "orders" ? t("orderRecords") : tab === "expenses" ? t("expenseRecords") : t("overview");
  const statusLabel = (status) => status === "completed" ? t("completed") : status === "in_progress" ? t("inProgress") : t("receivedStatus");
  const officerLabel = (id) => officerNames.get(officerId(id)) || t("unknownOfficer");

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
          <section className="admin-page-heading">
            <div>
              <span className="admin-eyebrow"><Sparkles size={14} /> {t("overviewEyebrow")}</span>
              <h1>{tab === "overview" ? t("welcome") : pageTitle}</h1>
              <p>{t("welcomeHint")}</p>
            </div>
            <label className="admin-filter">
              <span>{t("filterOfficer")}</span>
              <select value={selectedOfficer} onChange={(event) => setSelectedOfficer(event.target.value)}>
                <option value="">{t("allOfficers")}</option>
                {officers.map((officer) => <option key={officer._id} value={String(officer._id)}>{officer.name || officer.phone}</option>)}
              </select>
            </label>
          </section>
          <section className="admin-metric-grid" aria-label={t("overview")}>
            <Metric icon={CarFront} label={t("totalOrders")} value={visibleOrders.length} accent="blue" />
            <Metric icon={Clock3} label={t("pendingOrders")} value={pendingCount} accent="amber" hint={`${completedCount} ${t("completedOrders").toLowerCase()}`} />
            <Metric icon={Users} label={t("officersCount")} value={selectedOfficer ? 1 : officers.length} accent="violet" />
            <Metric icon={CircleDollarSign} label={t("collected")} value={money(collected, language)} accent="green" />
            <Metric icon={ReceiptText} label={t("expensesTotal")} value={money(expenseTotal, language)} accent="rose" />
            <Metric icon={Activity} label={t("netIncome")} value={money(netIncome, language)} accent="teal" hint={t("netHint")} />
          </section>

          {error && <div className="admin-alert" role="alert"><span>{error}</span><button type="button" onClick={loadRecords}>{t("refresh")}</button></div>}
          {loading && <div className="admin-loading"><span />{t("loading")}</div>}

          {tab === "overview" && <>
            <section className="admin-panel">
              <div className="admin-panel-heading">
                <div><span className="admin-overline">{t("officers")}</span><h2>{t("officerActivity")}</h2><p>{t("officerActivityHint")}</p></div>
                <span className="admin-panel-count"><Users size={15} /> {visibleOfficerStats.length}</span>
              </div>
              {visibleOfficerStats.length ? <div className="admin-table-scroll">
                <table className="admin-table">
                  <thead><tr><th>{t("officer")}</th><th>{t("phoneLabel")}</th><th>{t("ordersLabel")}</th><th>{t("open")}</th><th>{t("finished")}</th><th>{t("collected")}</th><th>{t("expenseOverview")}</th><th>{t("net")}</th></tr></thead>
                  <tbody>{visibleOfficerStats.map((officer) => <tr key={officer._id}>
                    <td data-label={t("officer")}><div className="admin-person"><span>{(officer.name || "O").slice(0, 1).toUpperCase()}</span><strong>{officer.name || t("unknownOfficer")}</strong></div></td>
                    <td data-label={t("phoneLabel")}>{officer.phone}</td>
                    <td data-label={t("ordersLabel")}>{officer.orderCount}</td>
                    <td data-label={t("open")}>{officer.openCount}</td>
                    <td data-label={t("finished")}>{officer.completedCount}</td>
                    <td data-label={t("collected")}>{money(officer.collected, language)}</td>
                    <td data-label={t("expenseOverview")}>{money(officer.expenseTotal, language)}</td>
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
                    <td data-label={t("balance")}>{money(order.remainingBalance, language)}</td>
                    <td data-label={t("status")}><StatusPill status={order.status} label={statusLabel(order.status)} /></td>
                  </tr>)}</tbody>
                </table>
              </div> : <EmptyState icon={CarFront} title={t("noOrders")} hint={t("noActivity")} />}
            </section>
          </>}

          {tab === "orders" && <section className="admin-panel">
            <div className="admin-panel-heading">
              <div><span className="admin-overline">{t("orders")}</span><h2>{t("orderRecords")}</h2></div>
              <SearchField value={search} onChange={setSearch} placeholder={t("search")} />
            </div>
            {visibleOrders.length ? <div className="admin-table-scroll">
              <table className="admin-table admin-orders-table">
                <thead><tr><th>{t("officer")}</th><th>{t("customer")}</th><th>{t("vehicle")}</th><th>{t("services")}</th><th>{t("orderDate")}</th><th>{t("delivery")}</th><th>{t("totalPrice")}</th><th>{t("received")}</th><th>{t("balance")}</th><th>{t("status")}</th></tr></thead>
                <tbody>{visibleOrders.map((order) => <tr key={order._id}>
                <td data-label={t("officer")}>{officerLabel(order.receivedBy)}</td>
                <td data-label={t("customer")}><strong>{order.customerName}</strong><small>{order.customerPhone}</small><OrderDetails order={order} language={language} t={t} /></td>
                  <td data-label={t("vehicle")}><strong>{order.vehiclePlate}</strong><small>{order.vehicleModel}</small></td>
                  <td data-label={t("services")} className="admin-services">{Array.isArray(order.services) ? order.services.join(", ") : "—"}</td>
                  <td data-label={t("orderDate")}>{dateLabel(order.createdAt, language)}</td>
                  <td data-label={t("delivery")}>{dateLabel(order.deliveryDate, language)}</td>
                  <td data-label={t("totalPrice")}>{money(order.totalPrice, language)}</td>
                  <td data-label={t("received")}>{money(receivedAmount(order), language)}</td>
                  <td data-label={t("balance")}>{money(order.remainingBalance, language)}</td>
                  <td data-label={t("status")}><StatusPill status={order.status} label={statusLabel(order.status)} /></td>
                </tr>)}</tbody>
              </table>
            </div> : <EmptyState icon={CarFront} title={t("noOrders")} hint={t("noActivity")} />}
          </section>}

          {tab === "expenses" && <section className="admin-panel">
            <div className="admin-panel-heading">
              <div><span className="admin-overline">{t("expenses")}</span><h2>{t("expenseRecords")}</h2></div>
              <SearchField value={search} onChange={setSearch} placeholder={t("search")} />
            </div>
            {visibleExpenses.length ? <div className="admin-table-scroll">
              <table className="admin-table">
                <thead><tr><th>{t("officer")}</th><th>{t("expense")}</th><th>{t("reason")}</th><th>{t("date")}</th><th>{t("amount")}</th></tr></thead>
                <tbody>{visibleExpenses.map((expense) => <tr key={expense._id}>
                  <td data-label={t("officer")}>{officerLabel(expense.recordedBy)}</td>
                  <td data-label={t("expense")}><strong>{expense.name}</strong></td>
                  <td data-label={t("reason")} className="admin-reason">{expense.reason}</td>
                  <td data-label={t("date")}>{dateLabel(expense.date, language)}</td>
                  <td data-label={t("amount")} className="admin-amount">{money(expense.amount, language)}</td>
                </tr>)}</tbody>
              </table>
            </div> : <EmptyState icon={ReceiptText} title={t("noExpenses")} hint={t("noActivity")} />}
          </section>}

          <footer className="admin-footer"><span>© {new Date().getFullYear()} {t("brand")}</span><span>{user.name} · {t("portal")}</span></footer>
        </div>
      </main>
      <nav className="admin-mobile-nav" aria-label={t("portal")}>
        {nav.map(({ key, label, icon: Icon }) => <button key={key} type="button" className={tab === key ? "active" : ""} onClick={() => { setTab(key); setSearch(""); }}>
          {createElement(Icon, { size: 19 })}<span>{label}</span>
        </button>)}
      </nav>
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

function StatusPill({ status, label }) {
  return <span className={`admin-status admin-status-${status || "received"}`}><i />{label}</span>;
}

function EmptyState({ icon: Icon, title, hint }) {
  return <div className="admin-empty"><span>{createElement(Icon, { size: 22 })}</span><strong>{title}</strong><p>{hint}</p></div>;
}

function OrderDetails({ order, language, t }) {
  const paymentHistory = Array.isArray(order.paymentHistory) ? order.paymentHistory : [];
  const properties = Array.isArray(order.customerProperties) && order.customerProperties.length
    ? order.customerProperties
    : String(order.customerProperty || "").split("\n").filter(Boolean);

  function photoLinks(photos) {
    return Array.isArray(photos) && photos.length
      ? photos.map((photo, index) => <a key={`${photo}-${index}`} href={photo} target="_blank" rel="noreferrer">{t("viewPhoto")} {index + 1}</a>)
      : "—";
  }

  return (
    <details className="admin-record-details">
      <summary>{t("details")}</summary>
      <dl>
        <dt>{t("color")}</dt><dd>{order.colorPreference || "—"}</dd>
        <dt>{t("design")}</dt><dd>{order.designPreference || "—"}</dd>
        <dt>{t("property")}</dt><dd>{properties.length ? properties.join(", ") : "—"}</dd>
        <dt>{t("paymentHistory")}</dt>
        <dd>{paymentHistory.length
          ? paymentHistory.map((payment, index) => (
            <span className="admin-payment-entry" key={`${payment.kind}-${payment.receivedAt}-${index}`}>
              {payment.kind === "advance" ? t("advancePayment") : t("finalPayment")} · {money(payment.amount, language)} · {payment.method === "bank_transfer" ? t("bankTransfer") : t("cash")}
            </span>
          ))
          : money(receivedAmount(order), language)}</dd>
        <dt>{t("beforePhotos")}</dt><dd className="admin-photo-links">{photoLinks(order.beforePhotos)}</dd>
        <dt>{t("finishedPhotos")}</dt><dd className="admin-photo-links">{photoLinks(order.completionPhotos)}</dd>
        <dt>{t("customerComment")}</dt><dd>{order.customerComment || "—"}</dd>
      </dl>
    </details>
  );
}

export default AdminPortal;
