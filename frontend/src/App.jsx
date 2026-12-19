import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Camera,
  CarFront,
  Check,
  ChevronDown,
  CircleDollarSign,
  ClipboardList,
  Clock3,
  Gauge,
  LogOut,
  Menu,
  Plus,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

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
    newOrder: "Register order",
    newExpense: "Add expense",
    language: "Language",
    logout: "Sign out",
    welcome: "Good to see you",
    overview: "Workshop overview",
    overviewHint: "Here’s what’s happening with your upholstery orders.",
    totalOrders: "Total orders",
    agreedValue: "Agreed order value",
    advances: "Advance collected",
    expensesTotal: "Expenses recorded",
    recentOrders: "Recent orders",
    allOrders: "All orders",
    recentExpenses: "Recent expenses",
    viewExpenses: "View expenses",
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
    startWork: "Start work",
    finishOrder: "Finish order",
    noOrders: "No orders yet",
    noOrdersHint: "Register your first vehicle order to get started.",
    noExpenses: "No expenses recorded",
    noExpensesHint: "Add a workshop expense to start tracking costs.",
    orderTitle: "Register a vehicle order",
    orderHint: "Capture customer details, agreed services, payments and vehicle condition.",
    customerInfo: "Customer information",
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
    deliveryDate: "Delivery date",
    today: "Today",
    tomorrow: "Tomorrow",
    property: "Customer property inside the vehicle",
    propertyHint: "List any belongings found inside the vehicle before accepting it.",
    beforePhotos: "Vehicle photos before acceptance",
    photoWarning: "Take at least one clear photo before accepting the vehicle.",
    choosePhotos: "Choose photos",
    selectedPhotos: "photos selected",
    cancel: "Cancel",
    saveOrder: "Save order",
    saving: "Saving...",
    expenseTitle: "Record an expense",
    expenseHint: "Track workshop costs against your officer account.",
    expenseNameLabel: "Expense name",
    expenseReason: "Reason / details",
    saveExpense: "Save expense",
    finishTitle: "Finish this order",
    finishHint: "Add clear photos of the completed upholstery before marking it finished.",
    finishedPhotos: "Finished vehicle photos",
    finishConfirm: "Complete order",
    serviceRequired: "Choose at least one service.",
    photoRequired: "Please add at least one photo.",
    amountError: "Advance payment cannot be greater than the total price.",
    dataError: "Could not load your records. Please try again.",
    search: "Search orders...",
    registration: "Create officer account",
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
    officer: "Order officer",
    birr: "Birr",
    serviceList: [
      "Dashboard Upholstery",
      "Door Upholstery",
      "Seat Upholstery",
      "Floor / Carpet Upholstery",
      "Roof Upholstery",
      "Steering Wheel",
      "Full Upholstery",
    ],
  },
  am: {
    brand: "ጤሜ አፕሆልስተሪ",
    subtitle: "የትዕዛዝ አስተዳደር",
    dashboard: "አጠቃላይ እይታ",
    orders: "ትዕዛዞች",
    expenses: "ወጪዎች",
    newOrder: "ትዕዛዝ መዝግብ",
    newExpense: "ወጪ ጨምር",
    language: "ቋንቋ",
    logout: "ውጣ",
    welcome: "እንኳን ደህና መጡ",
    overview: "የስራ ቦታ አጠቃላይ እይታ",
    overviewHint: "የአፕሆልስተሪ ትዕዛዞችዎ ሁኔታ ይህን ይመስላል።",
    totalOrders: "ጠቅላላ ትዕዛዞች",
    agreedValue: "የተስማሙበት ዋጋ",
    advances: "የተቀበለ ቅድመ ክፍያ",
    expensesTotal: "ጠቅላላ ወጪ",
    recentOrders: "የቅርብ ጊዜ ትዕዛዞች",
    allOrders: "ሁሉም ትዕዛዞች",
    recentExpenses: "የቅርብ ጊዜ ወጪዎች",
    viewExpenses: "ወጪዎችን ይመልከቱ",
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
    startWork: "ስራ ጀምር",
    finishOrder: "ትዕዛዝ ጨርስ",
    noOrders: "ገና ትዕዛዝ የለም",
    noOrdersHint: "ለመጀመር የመጀመሪያውን የተሽከርካሪ ትዕዛዝ ይመዝግቡ።",
    noExpenses: "የተመዘገበ ወጪ የለም",
    noExpensesHint: "ወጪዎችን ለመከታተል አዲስ ወጪ ይመዝግቡ።",
    orderTitle: "የተሽከርካሪ ትዕዛዝ ይመዝግቡ",
    orderHint: "የደንበኛ መረጃ፣ አገልግሎት፣ ክፍያ እና የተሽከርካሪ ሁኔታ ይመዝግቡ።",
    customerInfo: "የደንበኛ መረጃ",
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
    deliveryDate: "የማስረከቢያ ቀን",
    today: "ዛሬ",
    tomorrow: "ነገ",
    property: "በተሽከርካሪው ውስጥ የተገኘ ንብረት",
    propertyHint: "ተሽከርካሪውን ከመቀበልዎ በፊት ውስጡ የተገኙ እቃዎችን ይዘርዝሩ።",
    beforePhotos: "ከመቀበልዎ በፊት የተነሱ ፎቶዎች",
    photoWarning: "ተሽከርካሪውን ከመቀበልዎ በፊት ቢያንስ አንድ ግልጽ ፎቶ ያንሱ።",
    choosePhotos: "ፎቶዎችን ይምረጡ",
    selectedPhotos: "ፎቶዎች ተመርጠዋል",
    cancel: "ይቅር",
    saveOrder: "ትዕዛዝ መዝግብ",
    saving: "በመመዝገብ ላይ...",
    expenseTitle: "ወጪ ይመዝግቡ",
    expenseHint: "የስራ ቦታ ወጪዎችን ከሰራተኛ መለያዎ ጋር ይመዝግቡ።",
    expenseNameLabel: "የወጪ ስም",
    expenseReason: "ምክንያት / ዝርዝር",
    saveExpense: "ወጪ መዝግብ",
    finishTitle: "ይህን ትዕዛዝ ያጠናቅቁ",
    finishHint: "ትዕዛዙን እንደተጠናቀቀ ከማድረግዎ በፊት የተጠናቀቀውን ስራ ፎቶ ያክሉ።",
    finishedPhotos: "የተጠናቀቀ ስራ ፎቶዎች",
    finishConfirm: "ትዕዛዝ አጠናቅቅ",
    serviceRequired: "ቢያንስ አንድ አገልግሎት ይምረጡ።",
    photoRequired: "እባክዎ ቢያንስ አንድ ፎቶ ያክሉ።",
    amountError: "ቅድመ ክፍያው ከጠቅላላ ዋጋው መብለጥ የለበትም።",
    dataError: "መረጃዎችን መጫን አልተቻለም። እንደገና ይሞክሩ።",
    search: "ትዕዛዞችን ፈልግ...",
    registration: "የሰራተኛ መለያ ይፍጠሩ",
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
    officer: "የትዕዛዝ ሰራተኛ",
    birr: "ብር",
    serviceList: [
      "ዳሽቦርድ አፕሆልስተሪ",
      "የበር አፕሆልስተሪ",
      "የወንበር አፕሆልስተሪ",
      "የወለል / ምንጣፍ አፕሆልስተሪ",
      "የጣሪያ አፕሆልስተሪ",
      "ስቲሪንግ ዊል",
      "ሙሉ አፕሆልስተሪ",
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

function money(value) {
  return `${Number(value || 0).toLocaleString("en-US")} Birr`;
}

function localDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString(undefined, {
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
        ...(mode === "register" ? { adminKey: form.get("adminSecret") } : {}),
      };
      const result = await request(path, {
        method: "POST",
        body: JSON.stringify(body),
      });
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
          <div className="brand-mark"><CarFront size={25} /></div>
          <div>
            <strong>{t("brand")}</strong>
            <span>{t("subtitle")}</span>
          </div>
        </div>
        <div className="auth-copy">
          <span className="eyebrow"><Sparkles size={15} /> Built for the workshop</span>
          <h1>Every vehicle,<br /><em>beautifully finished.</em></h1>
          <p>Keep customer details, craftsmanship, delivery dates and workshop spending together in one place.</p>
        </div>
        <div className="auth-bottom"><ShieldCheck size={18} /> Secure access for registered order officers</div>
      </section>
      <section className="auth-panel">
        <div className="auth-lang">
          <button type="button" className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
          <button type="button" className={language === "am" ? "active" : ""} onClick={() => setLanguage("am")}>አማ</button>
        </div>
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand"><div className="brand-mark"><CarFront size={23} /></div><strong>{t("brand")}</strong></div>
          <div className="auth-kicker">{mode === "login" ? t("login") : t("registration")}</div>
          <h2>{mode === "login" ? t("login") : t("registration")}</h2>
          <p className="muted">{mode === "login" ? t("loginIntro") : t("registerIntro")}</p>
          <form onSubmit={submit} className="auth-form">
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

function PhotoPicker({ name, label, hint, files, setFiles, multiple = true, required = false }) {
  return (
    <div className="field photo-field">
      <span className="field-label">{label}{required && <span className="required-mark"> *</span>}</span>
      {hint && <p className="field-hint">{hint}</p>}
      <label className="photo-drop">
        <Camera size={19} />
        <span>{files.length ? `${files.length} ${TEXT.en.selectedPhotos}` : TEXT.en.choosePhotos}</span>
        <input
          name={name}
          type="file"
          accept="image/*"
          multiple={multiple}
          required={required}
          onChange={(event) => setFiles(Array.from(event.target.files || []))}
        />
      </label>
      {files.length > 0 && <div className="photo-file-list">{files.map((file) => <span key={`${file.name}-${file.lastModified}`}>{file.name}</span>)}</div>}
    </div>
  );
}

function OrderModal({ t, language, token, onClose, onSaved }) {
  const [photos, setPhotos] = useState([]);
  const [services, setServices] = useState([]);
  const [deliveryDate, setDeliveryDate] = useState(TODAY());
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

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
    if (!photos.length) {
      setError(t("photoRequired"));
      return;
    }
    const total = Number(form.get("totalPrice"));
    const advance = Number(form.get("advancePayment"));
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
      "advancePayment",
      "customerProperty",
    ].forEach((key) => body.append(key, String(form.get(key) || "")));
    body.append("services", JSON.stringify(services));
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
          <div className="form-grid">
            <label className="field">{t("customerName")}<input name="customerName" required /></label>
            <label className="field">{t("phone")}<input name="customerPhone" type="tel" required /></label>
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
          <div className="form-grid three-col">
            <label className="field">{t("totalPrice")}<input name="totalPrice" type="number" min="0" step="0.01" required /></label>
            <label className="field">{t("advance")}<input name="advancePayment" type="number" min="0" step="0.01" defaultValue="0" required /></label>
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
          <label className="field"><textarea name="customerProperty" rows="2" placeholder={language === "am" ? "የተገኙ እቃዎች..." : "Items found in the vehicle..."} /></label>
        </div>
        <div className="form-section">
          <h3><Camera size={17} /> {t("beforePhotos")}</h3>
          <PhotoPicker name="vehiclePhotos" label={t("beforePhotos")} hint={t("photoWarning")} files={photos} setFiles={setPhotos} required />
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

function FinishOrderModal({ order, t, token, onClose, onSaved }) {
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (!photos.length) {
      setError(t("photoRequired"));
      return;
    }
    const body = new FormData();
    body.append("status", "completed");
    photos.forEach((photo) => body.append("completionPhotos", photo));
    setSaving(true);
    setError("");
    try {
      await request(`/orders/${order._id}/status`, { method: "PATCH", token, body });
      onSaved();
    } catch (requestError) {
      setError(requestError.message || t("dataError"));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title={t("finishTitle")} hint={t("finishHint")} onClose={onClose}>
      <form className="modal-form" onSubmit={submit}>
        <div className="order-mini"><strong>{order.customerName}</strong><span>{order.vehiclePlate} · {order.vehicleModel}</span></div>
        <PhotoPicker name="completionPhotos" label={t("finishedPhotos")} files={photos} setFiles={setPhotos} required />
        {error && <div className="form-error" role="alert">{error}</div>}
        <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>{t("cancel")}</button><button type="submit" className="button button-primary" disabled={saving}>{saving ? t("saving") : t("finishConfirm")}</button></div>
      </form>
    </Modal>
  );
}

function OrderRow({ order, t, onStatus, onFinish, busy }) {
  const statusText = order.status === "completed" ? t("completed") : order.status === "in_progress" ? t("inProgress") : t("received");
  return (
    <tr>
      <td><div className="table-main">{order.customerName}</div><div className="table-sub">{order.customerPhone}</div></td>
      <td><div className="table-main">{order.vehiclePlate}</div><div className="table-sub">{order.vehicleModel}</div></td>
      <td>{localDate(order.deliveryDate)}</td>
      <td>{money(order.remainingBalance)}</td>
      <td><span className={`status-pill status-${order.status}`}>{statusText}</span></td>
      <td>{order.status === "received" && <button type="button" className="table-action" disabled={busy} onClick={() => onStatus(order, "in_progress")}>{t("startWork")} <ArrowUpRight size={14} /></button>}
        {order.status === "in_progress" && <button type="button" className="table-action" disabled={busy} onClick={() => onFinish(order)}>{t("finishOrder")} <Check size={14} /></button>}
        {order.status === "completed" && <span className="done-mark"><Check size={15} /></span>}
      </td>
    </tr>
  );
}

function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem("teme-language") || "en");
  const [token, setToken] = useState(() => localStorage.getItem("teme-token") || "");
  const [user, setUser] = useState(getStoredUser);
  const [activeTab, setActiveTab] = useState("dashboard");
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
      setDataError(error.message || t("dataError"));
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

  const totals = useMemo(() => ({
    agreed: orders.reduce((sum, order) => sum + Number(order.totalPrice || 0), 0),
    advances: orders.reduce((sum, order) => sum + Number(order.advancePayment || 0), 0),
    remaining: orders.reduce((sum, order) => sum + Number(order.remainingBalance || 0), 0),
    expenses: expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0),
  }), [orders, expenses]);

  const visibleOrders = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = activeTab === "dashboard" ? orders.slice(0, 6) : orders;
    return term ? list.filter((order) => [order.customerName, order.customerPhone, order.vehiclePlate, order.vehicleModel].some((value) => String(value || "").toLowerCase().includes(term))) : list;
  }, [orders, search, activeTab]);

  if (!token || !user) return <AuthScreen language={language} setLanguage={setLanguage} onAuthenticated={authenticated} />;

  const nav = [
    { key: "dashboard", label: t("dashboard"), icon: Gauge },
    { key: "orders", label: t("orders"), icon: ClipboardList, count: orders.length },
    { key: "expenses", label: t("expenses"), icon: ReceiptText },
  ];
  const pageTitle = activeTab === "orders" ? t("allOrders") : activeTab === "expenses" ? t("expenses") : t("overview");

  return (
    <div className="app-shell">
      <aside className={`sidebar${menuOpen ? " sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark"><CarFront size={24} /></div>
          <div><strong>{t("brand")}</strong><span>{t("subtitle")}</span></div>
          <button type="button" className="icon-button sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={19} /></button>
        </div>
        <div className="sidebar-caption">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {nav.map(({ key, label, icon: Icon, count }) => <button key={key} type="button" className={`nav-item${activeTab === key ? " active" : ""}`} onClick={() => { setActiveTab(key); setMenuOpen(false); }}>
            <Icon size={19} /><span>{label}</span>{count !== undefined && <span className="nav-count">{count}</span>}
          </button>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="officer-card"><div className="officer-avatar"><UserRound size={18} /></div><div className="officer-copy"><strong>{t("officer")}</strong><span>{user.phone}</span></div><ChevronDown size={16} /></div>
          <button type="button" className="signout-button" onClick={signOut}><LogOut size={17} />{t("logout")}</button>
          <div className="sidebar-footnote"><ShieldCheck size={14} /> Officer records are securely linked to your account</div>
        </div>
      </aside>
      {menuOpen && <button type="button" className="mobile-scrim" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
      <main className="main-panel">
        <header className="topbar">
          <button type="button" className="icon-button menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21} /></button>
          <div className="crumb"><span>Teme Upholstery</span><span className="crumb-slash">/</span><strong>{pageTitle}</strong></div>
          <div className="topbar-actions">
            <div className="language-toggle" aria-label={t("language")}>
              <button type="button" className={language === "en" ? "selected" : ""} onClick={() => setLanguage("en")}>EN</button>
              <button type="button" className={language === "am" ? "selected" : ""} onClick={() => setLanguage("am")}>አማ</button>
            </div>
            <div className="top-user"><span className="top-user-dot" /><span>{user.phone}</span></div>
            <button type="button" className="icon-button top-signout" onClick={signOut} aria-label={t("logout")}><LogOut size={18} /></button>
          </div>
        </header>
        <div className="content-area">
          {activeTab === "dashboard" && <section className="page-intro">
            <div><div className="date-line"><Clock3 size={15} /> {new Date().toLocaleDateString(language === "am" ? "am-ET" : "en-US", { weekday: "long", month: "long", day: "numeric" })}</div><h1>{t("welcome")}, {user.phone}</h1><p>{t("overviewHint")}</p></div>
            <div className="intro-actions"><button type="button" className="button button-outline" onClick={() => setModal("expense")}><Plus size={17} />{t("newExpense")}</button><button type="button" className="button button-primary" onClick={() => setModal("order")}><Plus size={18} />{t("newOrder")}</button></div>
          </section>}
          {activeTab !== "dashboard" && <section className="page-intro compact-intro">
            <div><div className="date-line"><Sparkles size={15} /> {t("brand")}</div><h1>{pageTitle}</h1><p>{activeTab === "orders" ? t("overviewHint") : t("expenseHint")}</p></div>
            <div className="intro-actions">{activeTab === "orders" ? <button type="button" className="button button-primary" onClick={() => setModal("order")}><Plus size={18} />{t("newOrder")}</button> : <button type="button" className="button button-primary" onClick={() => setModal("expense")}><Plus size={18} />{t("newExpense")}</button>}</div>
          </section>}
          <section className="stat-grid" aria-label="Financial summary">
            <article className="stat-card stat-pink"><div className="stat-icon"><ClipboardList size={19} /></div><div className="stat-label">{t("totalOrders")}</div><strong>{orders.length}</strong><div className="stat-foot"><span>{orders.filter((order) => order.status !== "completed").length} active</span><ArrowUpRight size={15} /></div></article>
            <article className="stat-card"><div className="stat-icon stat-icon-purple"><CircleDollarSign size={19} /></div><div className="stat-label">{t("agreedValue")}</div><strong>{money(totals.agreed)}</strong><div className="stat-foot"><span>{t("birr")}</span><ArrowUpRight size={15} /></div></article>
            <article className="stat-card"><div className="stat-icon stat-icon-green"><ArrowDownLeft size={19} /></div><div className="stat-label">{t("advances")}</div><strong>{money(totals.advances)}</strong><div className="stat-foot"><span>{t("balance")}: {money(totals.remaining)}</span><ArrowUpRight size={15} /></div></article>
            <article className="stat-card"><div className="stat-icon stat-icon-orange"><ArrowUpRight size={19} /></div><div className="stat-label">{t("expensesTotal")}</div><strong>{money(totals.expenses)}</strong><div className="stat-foot"><span>{t("birr")}</span><ArrowUpRight size={15} /></div></article>
          </section>
          {dataError && <div className="global-error" role="alert"><span>{dataError}</span><button type="button" onClick={loadData}>{t("dataError")}</button></div>}
          {loading && <div className="loading-line"><span /> Loading records...</div>}
          {(activeTab === "dashboard" || activeTab === "orders") && <section className="panel orders-panel">
            <div className="panel-heading"><div><span className="panel-overline">{activeTab === "dashboard" ? "WORKSHOP ACTIVITY" : "ORDER REGISTER"}</span><h2>{activeTab === "dashboard" ? t("recentOrders") : t("allOrders")}</h2></div>
              <div className="panel-actions">{activeTab === "orders" && <label className="search-field"><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("search")} /><span>⌕</span></label>}{activeTab === "dashboard" && <button type="button" className="text-button" onClick={() => setActiveTab("orders")}>{t("allOrders")} <ArrowUpRight size={15} /></button>}</div>
            </div>
            {visibleOrders.length ? <div className="table-scroll"><table><thead><tr><th>{t("customer")}</th><th>{t("vehicle")}</th><th>{t("delivery")}</th><th>{t("balance")}</th><th>{t("status")}</th><th>{t("action")}</th></tr></thead><tbody>{visibleOrders.map((order) => <OrderRow key={order._id} order={order} t={t} busy={busyOrder === order._id} onStatus={changeStatus} onFinish={(item) => setModal({ type: "finish", order: item })} />)}</tbody></table></div> : <EmptyState icon={CarFront} title={t("noOrders")} hint={t("noOrdersHint")} actionLabel={t("newOrder")} onAction={() => setModal("order")} />}
          </section>}
          {activeTab === "expenses" && <section className="panel expenses-panel">
            <div className="panel-heading"><div><span className="panel-overline">COST TRACKER</span><h2>{t("recentExpenses")}</h2></div><div className="expenses-total"><span>{t("expensesTotal")}</span><strong>{money(totals.expenses)}</strong></div></div>
            {expenses.length ? <div className="table-scroll"><table><thead><tr><th>{t("expenseName")}</th><th>{t("reason")}</th><th>{t("date")}</th><th>{t("amount")}</th></tr></thead><tbody>{expenses.map((expense) => <tr key={expense._id}><td><div className="table-main">{expense.name}</div></td><td><div className="reason-cell">{expense.reason}</div></td><td>{localDate(expense.date)}</td><td className="amount-cell">{money(expense.amount)}</td></tr>)}</tbody></table></div> : <EmptyState icon={ReceiptText} title={t("noExpenses")} hint={t("noExpensesHint")} actionLabel={t("newExpense")} onAction={() => setModal("expense")} />}
          </section>}
          {activeTab === "dashboard" && <section className="bottom-grid">
            <div className="panel mini-panel"><div className="panel-heading"><div><span className="panel-overline">COST TRACKER</span><h2>{t("recentExpenses")}</h2></div><button type="button" className="text-button" onClick={() => setActiveTab("expenses")}>{t("viewExpenses")} <ArrowUpRight size={15} /></button></div>
              {expenses.length ? <div className="mini-list">{expenses.slice(0, 4).map((expense) => <div className="mini-row" key={expense._id}><div className="mini-icon"><ReceiptText size={17} /></div><div className="mini-copy"><strong>{expense.name}</strong><span>{localDate(expense.date)}</span></div><b>{money(expense.amount)}</b></div>)}</div> : <div className="mini-empty">{t("noExpensesHint")}</div>}
            </div>
            <div className="workshop-card"><div className="workshop-card-icon"><UsersRound size={20} /></div><span className="panel-overline">TEME WORKSHOP</span><h2>Craft with care.<br />Keep every detail.</h2><p>Order photos, customer belongings and payments stay attached to each vehicle record.</p><div className="workshop-card-line"><ShieldCheck size={16} /> Personal officer workspace</div></div>
          </section>}
          <footer className="page-footer"><span>© {new Date().getFullYear()} Teme Upholstery</span><span>{t("officer")} · {user.phone}</span></footer>
        </div>
      </main>
      {modal === "order" && <OrderModal t={t} language={language} token={token} onClose={() => setModal(null)} onSaved={() => { setModal(null); loadData(); }} />}
      {modal === "expense" && <ExpenseModal t={t} token={token} onClose={() => setModal(null)} onSaved={() => { setModal(null); loadData(); }} />}
      {modal && typeof modal === "object" && modal.type === "finish" && <FinishOrderModal order={modal.order} t={t} token={token} onClose={() => setModal(null)} onSaved={() => { setModal(null); loadData(); }} />}
    </div>
  );
}

function EmptyState({ icon: Icon, title, hint, actionLabel, onAction }) {
  return <div className="empty-state"><div className="empty-icon"><Icon size={24} /></div><h3>{title}</h3><p>{hint}</p><button type="button" className="button button-outline" onClick={onAction}><Plus size={16} />{actionLabel}</button></div>;
}

export default App;
