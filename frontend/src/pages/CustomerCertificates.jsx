import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  CarFront,
  ChevronRight,
  Clock3,
  Search,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import TemeAppreciationCertificate from "../components/certificates/TemeAppreciationCertificate.jsx";
import "./customer-certificates.css";

const COPY = {
  en: {
    title: "Customer Appreciation Cards",
    hint: "Celebrate completed services and reprint customer certificates.",
    totalCustomers: "Registered customers",
    issued: "Certificates issued",
    newCustomers: "New customers",
    returning: "Returning customers",
    search: "Search name, phone or membership ID",
    memberId: "Membership ID",
    firstService: "First service",
    services: "completed services",
    newCustomer: "New customer",
    returningCustomer: "Returning customer",
    viewHistory: "View history",
    viewCertificate: "View certificate",
    noCustomers: "No completed-service customers yet",
    noCustomersHint: "A customer certificate will appear here after an order is finished.",
    loading: "Loading customer certificates…",
    profile: "Customer service history",
    back: "Back to cards",
    vehicles: "Registered vehicles",
    history: "Completed service history",
    noHistory: "No completed services are recorded.",
    vehicle: "Vehicle",
    plate: "Plate",
    date: "Service date",
    officer: "Order officer",
    secure: "Secure history — available to authorized officers only.",
    generated: "Order completed successfully! TEME Customer Appreciation Certificate has been generated.",
    historyUpdated: "Membership retained · {count} completed services on record.",
    latestService: "Latest service",
    certificateTitle: "Customer Appreciation Certificate",
    close: "Close",
    notFound: "Customer history could not be found or you are not authorized to view it.",
    dataError: "Unable to load customer certificates.",
    dashboardError: "Certificate action failed.",
  },
  am: {
    title: "የደንበኛ አድናቆት ሰርተፍኬቶች",
    hint: "የተጠናቀቁ አገልግሎቶችን ያክብሩ እና የደንበኛ ሰርተፍኬቶችን እንደገና ያትሙ።",
    totalCustomers: "የተመዘገቡ ደንበኞች",
    issued: "የተሰጡ ሰርተፍኬቶች",
    newCustomers: "አዲስ ደንበኞች",
    returning: "ተመላሽ ደንበኞች",
    search: "በስም፣ ስልክ ወይም የአባልነት መለያ ይፈልጉ",
    memberId: "የአባልነት መለያ",
    firstService: "የመጀመሪያ አገልግሎት",
    services: "የተጠናቀቁ አገልግሎቶች",
    newCustomer: "አዲስ ደንበኛ",
    returningCustomer: "ተመላሽ ደንበኛ",
    viewHistory: "ታሪክ ይመልከቱ",
    viewCertificate: "ሰርተፍኬቱን ይመልከቱ",
    noCustomers: "እስካሁን የተጠናቀቀ አገልግሎት የላቸውም",
    noCustomersHint: "ትዕዛዝ ከተጠናቀቀ በኋላ የደንበኛው ሰርተፍኬት እዚህ ይታያል።",
    loading: "የደንበኛ ሰርተፍኬቶችን በመጫን ላይ…",
    profile: "የደንበኛ አገልግሎት ታሪክ",
    back: "ወደ ሰርተፍኬቶች ተመለስ",
    vehicles: "የተመዘገቡ ተሽከርካሪዎች",
    history: "የተጠናቀቁ አገልግሎቶች ታሪክ",
    noHistory: "የተጠናቀቀ አገልግሎት አልተመዘገበም።",
    vehicle: "ተሽከርካሪ",
    plate: "ታርጋ",
    date: "የአገልግሎት ቀን",
    officer: "የትዕዛዝ ኦፊሰር",
    secure: "የተጠበቀ ታሪክ — ለተፈቀደላቸው ኦፊሰሮች ብቻ።",
    generated: "ትዕዛዙ ተጠናቋል! የተሜ የደንበኛ አድናቆት ሰርተፍኬት ተዘጋጅቷል።",
    historyUpdated: "አባልነቱ ተጠብቋል · {count} የተጠናቀቁ አገልግሎቶች ተመዝግበዋል።",
    latestService: "የቅርብ ጊዜ አገልግሎት",
    certificateTitle: "የደንበኛ አድናቆት ሰርተፍኬት",
    close: "ዝጋ",
    notFound: "የደንበኛ ታሪኩ አልተገኘም ወይም ለማየት ፈቃድ የለዎትም።",
    dataError: "የደንበኛ ሰርተፍኬቶችን መጫን አልተቻለም።",
    dashboardError: "የሰርተፍኬት እርምጃ አልተሳካም።",
  },
};

function formatDate(value, language) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(language === "am" ? "am-ET" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function vehicleList(membership) {
  const unique = new Map();
  for (const service of membership.serviceHistory || []) {
    const key = `${service.vehicleModel || ""}\u0000${service.vehiclePlate || ""}`;
    if (!unique.has(key)) unique.set(key, service);
  }
  return Array.from(unique.values());
}

function CertificateModal({ membership, notice, historyUpdate = false, language, onClose }) {
  const text = COPY[language] || COPY.en;
  const serviceHistory = membership.serviceHistory || [];
  const latestService = serviceHistory[serviceHistory.length - 1];
  return (
    <div className="certificate-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="certificate-modal" role="dialog" aria-modal="true" aria-label={text.certificateTitle}>
        <header className="certificate-modal-header">
          <div><span className="certificate-modal-kicker"><BadgeCheck size={15} /> TEME UPHOLSTERY</span><h2>{text.certificateTitle}</h2></div>
          <button type="button" onClick={onClose} aria-label={text.close}>×</button>
        </header>
        {notice && <div className="certificate-success-notice"><ShieldCheck size={18} /><span>{notice}</span></div>}
        {historyUpdate && latestService && <div className="certificate-returning-summary">
          <strong>{text.historyUpdated.replace("{count}", String(serviceHistory.length))}</strong>
          <span>{text.latestService}: {(latestService.services || []).join(", ")} · {latestService.vehicleModel || "—"} · {latestService.vehiclePlate || "—"}</span>
        </div>}
        <div className="certificate-modal-scroll">
          <TemeAppreciationCertificate membership={membership} language={language} />
        </div>
      </section>
    </div>
  );
}

export { CertificateModal };

export default function CustomerCertificates({
  language = "en",
  token,
  request,
  historyToken = "",
  onClearHistory,
}) {
  const text = COPY[language] || COPY.en;
  const [memberships, setMemberships] = useState([]);
  const [summary, setSummary] = useState({});
  const [historyMembership, setHistoryMembership] = useState(null);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [selectedMembership, setSelectedMembership] = useState(null);
  const [search, setSearch] = useState("");
  const [loadState, setLoadState] = useState({ key: "", loading: true, error: "" });
  const requestKey = historyToken
    ? `history:${historyToken}`
    : "memberships";
  const loading = loadState.key !== requestKey || loadState.loading;
  const error = loadState.key === requestKey ? loadState.error : "";

  useEffect(() => {
    let active = true;
    const path = historyToken
      ? `/customer-certificates/history/${encodeURIComponent(historyToken)}`
      : "/customer-certificates";

    request(path, { token })
      .then((result) => {
        if (!active) return;
        if (historyToken) {
          setHistoryMembership(result.membership);
        } else {
          setMemberships(result.memberships || []);
          setSummary(result);
        }
        setLoadState({ key: requestKey, loading: false, error: "" });
      })
      .catch((requestError) => {
        if (!active) return;
        setLoadState({
          key: requestKey,
          loading: false,
          error: historyToken ? text.notFound : requestError.message || text.dataError,
        });
      });

    return () => { active = false; };
  }, [historyToken, request, requestKey, text.dataError, text.notFound, token]);

  const visibleMemberships = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return memberships;
    return memberships.filter((membership) => [
      membership.name,
      membership.phone,
      membership.memberId,
    ].some((value) => String(value || "").toLowerCase().includes(term)));
  }, [memberships, search]);

  const profileMembership = historyToken ? historyMembership : selectedProfile;
  if (historyToken || selectedProfile) {
    const history = profileMembership?.serviceHistory || [];
    const vehicles = profileMembership ? vehicleList(profileMembership) : [];
    return (
      <section className="customer-certificates-page customer-history-page">
        <div className="customer-certificates-heading">
          <div>
            <button type="button" className="customer-history-back" onClick={historyToken ? onClearHistory : () => setSelectedProfile(null)}><ArrowLeft size={16} />{text.back}</button>
            <div className="customer-certificates-eyebrow"><ShieldCheck size={15} />{text.secure}</div>
            <h2>{text.profile}</h2>
          </div>
          {profileMembership && <button type="button" className="customer-certificate-primary" onClick={() => setSelectedMembership(profileMembership)}>{text.viewCertificate}<ChevronRight size={17} /></button>}
        </div>

        {historyToken && loading && <div className="customer-certificates-loading"><span />{text.loading}</div>}
        {historyToken && error && <div className="customer-certificates-error" role="alert">{error}</div>}
        {profileMembership && <>
          <section className="customer-profile-card">
            <div className="customer-profile-avatar"><UsersRound size={24} /></div>
            <div><span>{text.memberId}</span><strong>{profileMembership.memberId}</strong></div>
            <div><span>{text.profile}</span><strong>{profileMembership.name}</strong></div>
            <div><span>{text.firstService}</span><strong>{formatDate(profileMembership.firstServiceAt, language)}</strong></div>
          </section>

          <section className="customer-history-section">
            <div className="customer-history-section-title"><CarFront size={19} /><h3>{text.vehicles}</h3></div>
            <div className="customer-vehicle-grid">
              {vehicles.map((vehicle) => <article key={`${vehicle.vehiclePlate}-${vehicle.vehicleModel}`} className="customer-vehicle-card">
                <CarFront size={19} /><div><strong>{vehicle.vehicleModel || "—"}</strong><span>{text.plate}: {vehicle.vehiclePlate || "—"}</span></div>
              </article>)}
            </div>
          </section>

          <section className="customer-history-section">
            <div className="customer-history-section-title"><Clock3 size={19} /><h3>{text.history}</h3></div>
            {history.length ? <div className="customer-history-list">
              {history.map((service) => <article key={service.orderId} className="customer-history-item">
                <div className="customer-history-date"><CalendarDays size={16} />{formatDate(service.completedAt, language)}</div>
                <div><strong>{(service.services || []).join(", ") || "Upholstery service"}</strong><span>{service.vehicleModel || "—"} · {service.vehiclePlate || "—"}</span></div>
                {service.officerName && <small>{text.officer}: {service.officerName}</small>}
              </article>)}
            </div> : <p className="customer-history-empty">{text.noHistory}</p>}
          </section>
        </>}
        {selectedMembership && <CertificateModal membership={selectedMembership} language={language} onClose={() => setSelectedMembership(null)} />}
      </section>
    );
  }

  return (
    <section className="customer-certificates-page">
      <div className="customer-certificates-heading">
        <div><div className="customer-certificates-eyebrow"><BadgeCheck size={15} />TEME UPHOLSTERY</div><h2>{text.title}</h2><p>{text.hint}</p></div>
        <label className="customer-certificate-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={text.search} /></label>
      </div>

      <div className="customer-certificate-stats">
        <article><span><UsersRound size={18} /></span><small>{text.totalCustomers}</small><strong>{summary.totalCustomers || 0}</strong></article>
        <article><span><BadgeCheck size={18} /></span><small>{text.issued}</small><strong>{summary.issuedCertificates || 0}</strong></article>
        <article><span><CarFront size={18} /></span><small>{text.newCustomers}</small><strong>{summary.newCustomers || 0}</strong></article>
        <article><span><Clock3 size={18} /></span><small>{text.returning}</small><strong>{summary.returningCustomers || 0}</strong></article>
      </div>

      {loading && <div className="customer-certificates-loading"><span />{text.loading}</div>}
      {error && <div className="customer-certificates-error" role="alert">{error}</div>}
      {!loading && !error && visibleMemberships.length === 0 && (
        <div className="customer-certificates-empty"><div><BadgeCheck size={24} /></div><h3>{text.noCustomers}</h3><p>{text.noCustomersHint}</p></div>
      )}
      {visibleMemberships.length > 0 && <div className="customer-certificate-list">
        {visibleMemberships.map((membership) => {
          const returning = membership.serviceHistory.length > 1;
          return <article className="customer-certificate-card" key={membership._id}>
            <div className="customer-certificate-card-main">
              <span className="customer-certificate-avatar"><UsersRound size={20} /></span>
              <div className="customer-certificate-name"><h3>{membership.name}</h3><span>{membership.phone}</span></div>
              <span className={`customer-kind-badge${returning ? " returning" : ""}`}>{returning ? text.returningCustomer : text.newCustomer}</span>
            </div>
            <div className="customer-certificate-card-details">
              <div><small>{text.memberId}</small><strong>{membership.memberId}</strong></div>
              <div><small>{text.firstService}</small><strong>{formatDate(membership.firstServiceAt, language)}</strong></div>
              <div><small>{text.services}</small><strong>{membership.serviceHistory.length}</strong></div>
            </div>
            <div className="customer-certificate-card-actions">
              <button type="button" className="customer-certificate-secondary" onClick={() => setSelectedProfile(membership)}>{text.viewHistory}</button>
              <button type="button" className="customer-certificate-primary" onClick={() => setSelectedMembership(membership)}>{text.viewCertificate}<ChevronRight size={17} /></button>
            </div>
          </article>;
        })}
      </div>}

      {selectedMembership && <CertificateModal membership={selectedMembership} language={language} onClose={() => setSelectedMembership(null)} />}
    </section>
  );
}
