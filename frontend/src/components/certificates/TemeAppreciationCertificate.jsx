import { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  BadgeCheck,
  CalendarDays,
  CarFront,
  Gem,
  Handshake,
  Heart,
  ShieldCheck,
  UserRound,
  Wrench,
} from "lucide-react";
import certificateTemplate from "../../assets/tamplete.jpg";
import temeLogo from "../../assets/teme upholstery logo.jpg";
import ceoSignature from "../../assets/temesgen zeyede signiture.png";

const serviceTranslations = {
  "Dashboard Upholstery": "Dashboard Upholstery",
  "Door Upholstery": "Door Upholstery",
  "Seat Upholstery": "Seat Upholstery",
  "Floor / Carpet Upholstery": "Floor / Carpet Upholstery",
  "Roof Upholstery": "Roof Upholstery",
  "Steering Wheel": "Steering Wheel",
  "Full Upholstery": "Full Upholstery",
  "Gear Leather Wrap": "Gear Leather Wrap",
};

const ACTION_COPY = {
  en: {
    download: "Download PDF",
    print: "Print Certificate",
    share: "Share / Send PDF",
    preparing: "Preparing…",
    preparingPdf: "Preparing PDF…",
    downloaded: "PDF downloaded. Attach it to a message to send it to the customer.",
    pdfError: "Unable to create the certificate PDF",
    shareError: "Unable to share the certificate",
    previewError: "Certificate preview is not ready",
    imageError: "A certificate image could not be loaded",
  },
  am: {
    download: "ፒዲኤፍ ያውርዱ",
    print: "ሰርተፍኬቱን ያትሙ",
    share: "ፒዲኤፍ ያጋሩ / ይላኩ",
    preparing: "በማዘጋጀት ላይ…",
    preparingPdf: "ፒዲኤፍ በማዘጋጀት ላይ…",
    downloaded: "ፒዲኤፉ ወርዷል። ለደንበኛው ለመላክ በመልዕክት ያያይዙት።",
    pdfError: "የሰርተፍኬት ፒዲኤፍ መፍጠር አልተቻለም",
    shareError: "ሰርተፍኬቱን ማጋራት አልተቻለም",
    previewError: "የሰርተፍኬት ቅድመ እይታ አልተዘጋጀም",
    imageError: "የሰርተፍኬት ምስል መጫን አልተቻለም",
  },
};

function certificateDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function safeFileName(value) {
  return String(value || "customer")
    .replace(/[^a-z0-9-_]/gi, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}

async function renderCertificatePdf(element, fileName, text) {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);
  await document.fonts.ready;
  const images = Array.from(element.querySelectorAll("img"));
  await Promise.all(images.map(async (image) => {
    if (!image.complete) {
      await new Promise((resolve, reject) => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", () => reject(new Error(text.imageError)), { once: true });
      });
    }
    if (!image.naturalWidth) throw new Error(text.imageError);
  }));

  const canvas = await html2canvas(element, {
    backgroundColor: "#ffffff",
    scale: 3,
    useCORS: true,
    logging: false,
  });
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });
  pdf.addImage(canvas.toDataURL("image/jpeg", 0.96), "JPEG", 0, 0, 210, 297, undefined, "FAST");
  return {
    blob: pdf.output("blob"),
    fileName: `${safeFileName(fileName)}.pdf`,
  };
}

export default function TemeAppreciationCertificate({ membership, language = "en" }) {
  const sheetRef = useRef(null);
  const [busyAction, setBusyAction] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const text = ACTION_COPY[language] || ACTION_COPY.en;
  const firstService = membership.firstCompletedService || membership.serviceHistory?.[0] || {};
  const certificateService = membership.latestCompletedService || firstService;
  const services = (certificateService.services || []).map(
    (service) => serviceTranslations[service] || service,
  );
  const serviceHistoryUrl = `${window.location.origin}/?customerHistory=${encodeURIComponent(membership.qrToken)}`;
  const outputName = `teme-certificate-${membership.memberId || "customer"}`;

  async function createPdf() {
    if (!sheetRef.current) throw new Error(text.previewError);
    return renderCertificatePdf(sheetRef.current, outputName, text);
  }

  async function downloadPdf() {
    setBusyAction("download");
    setActionError("");
    setActionMessage("");
    try {
      const { blob, fileName } = await createPdf();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      setActionError(error.message || text.pdfError);
    } finally {
      setBusyAction("");
    }
  }

  async function sharePdf() {
    setBusyAction("share");
    setActionError("");
    setActionMessage("");
    try {
      const { blob, fileName } = await createPdf();
      const file = new File([blob], fileName, { type: "application/pdf" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "TEME Upholstery Customer Certificate",
          text: `Customer Appreciation & Membership Certificate for ${membership.name}.`,
        });
      } else {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        link.click();
        URL.revokeObjectURL(url);
        setActionMessage(text.downloaded);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        setActionError(error.message || text.shareError);
      }
    } finally {
      setBusyAction("");
    }
  }

  return (
    <div className="certificate-document">
      <article className="certificate-sheet" ref={sheetRef} aria-label="TEME customer appreciation certificate">
        <header
          className="certificate-hero"
          style={{ backgroundImage: `url("${certificateTemplate}")` }}
          role="img"
          aria-label="Premium TEME vehicle upholstery"
        >
          <div className="certificate-logo-frame"><img src={temeLogo} alt="TEME Upholstery logo" /></div>
          <div className="certificate-hero-caption">
            <span>TEME</span>
            <strong>UPHOLSTERY</strong>
            <small>DRIVE IN STYLE</small>
          </div>
        </header>

        <div className="certificate-body">
          <div className="certificate-heading">
            <h1>Customer Appreciation &amp;</h1>
            <h2>Membership Certificate</h2>
            <p><span />Thank you for trusting TEME Upholstery<span /></p>
          </div>

          <section className="certificate-details">
            <div className="certificate-detail-cell certificate-customer">
              <span className="certificate-icon"><UserRound size={25} /></span>
              <div><small>Customer Name</small><strong>{membership.name || "Customer"}</strong></div>
            </div>
            <div className="certificate-detail-cell certificate-member">
              <small>Membership ID</small>
              <strong>{membership.memberId}</strong>
            </div>
            <a className="certificate-qr" href={serviceHistoryUrl} aria-label="Open secure customer service history">
              <QRCodeSVG value={serviceHistoryUrl} size={86} level="H" includeMargin />
              <small>Scan for Service History</small>
            </a>

            <div className="certificate-detail-cell certificate-vehicle">
              <span className="certificate-icon"><CarFront size={27} /></span>
              <div><small>Vehicle Model / Brand</small><strong>{certificateService.vehicleModel || "—"}</strong></div>
            </div>
            <div className="certificate-detail-cell certificate-plate">
              <span className="certificate-icon certificate-plate-icon"><span>{certificateService.vehiclePlate || "—"}</span></span>
              <div><small>Vehicle Plate No.</small><strong>{certificateService.vehiclePlate || "—"}</strong></div>
            </div>

            <div className="certificate-detail-cell certificate-services">
              <span className="certificate-icon"><Wrench size={26} /></span>
              <div>
                <small>Service Provided</small>
                <strong>{services.length ? services.join(", ") : "Upholstery service"}</strong>
              </div>
            </div>
            <div className="certificate-detail-cell certificate-first-date">
              <span className="certificate-icon"><CalendarDays size={25} /></span>
              <div><small>First Service Date</small><strong>{certificateDate(membership.firstServiceAt || firstService.completedAt)}</strong></div>
            </div>
          </section>

          <p className="certificate-message">
            Your trust drives us to deliver excellence.<br />
            We truly appreciate you being part of the <strong>TEME Upholstery</strong> family.
          </p>
          <div className="certificate-thank-you">Thank You!</div>

          <section className="certificate-values" aria-label="TEME company values">
            <div><ShieldCheck /><strong>Quality<br />Workmanship</strong></div>
            <div><Handshake /><strong>Trusted<br />Service</strong></div>
            <div><Heart /><strong>Customer<br />First</strong></div>
            <div><Gem /><strong>Premium<br />Experience</strong></div>
          </section>

          <footer className="certificate-footer">
            <div className="certificate-signature">
              <img src={ceoSignature} alt="Temesgen Zeyede signature" />
              <strong>Temesgen Zeyede</strong>
              <small>CEO, TEME Upholstery</small>
            </div>
            <div className="certificate-priority"><BadgeCheck size={19} /><span>YOUR SATISFACTION<br />OUR PRIORITY</span></div>
          </footer>
        </div>
      </article>
      {(actionError || actionMessage) && (
        <div className={actionError ? "certificate-action-message error" : "certificate-action-message"} role={actionError ? "alert" : "status"}>
          {actionError || actionMessage}
        </div>
      )}
      <div className="certificate-actions">
        <button type="button" className="certificate-button certificate-button-primary" onClick={downloadPdf} disabled={Boolean(busyAction)}>
          {busyAction === "download" ? text.preparingPdf : text.download}
        </button>
        <button type="button" className="certificate-button" onClick={() => window.print()} disabled={Boolean(busyAction)}>
          {text.print}
        </button>
        <button type="button" className="certificate-button" onClick={sharePdf} disabled={Boolean(busyAction)}>
          {busyAction === "share" ? text.preparing : text.share}
        </button>
      </div>
    </div>
  );
}
