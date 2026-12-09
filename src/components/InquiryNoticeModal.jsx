import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { Check, Copy, Info, X } from "lucide-react";
import { useFocusTrap } from "../utils/useFocusTrap";

const BookingNoticeContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export function useBookingNotice() {
  const ctx = useContext(BookingNoticeContext);
  if (!ctx) {
    throw new Error(
      "useBookingNotice must be used within a BookingNoticeProvider"
    );
  }
  return ctx;
}

export function BookingNoticeProvider({ children }) {
  const [noticeState, setNoticeState] = useState({
    isOpen: false,
    message: "",
  });
  const triggerRef = useRef(null);

  const openNotice = useCallback((message, triggerEl = null) => {
    triggerRef.current =
      triggerEl instanceof HTMLElement
        ? triggerEl
        : document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    setNoticeState({ isOpen: true, message: message || "" });
  }, []);

  const closeNotice = useCallback(() => {
    setNoticeState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <BookingNoticeContext.Provider value={{ openNotice, closeNotice }}>
      {children}
      <InquiryNoticeModal
        isOpen={noticeState.isOpen}
        message={noticeState.message}
        triggerRef={triggerRef}
        onClose={closeNotice}
      />
    </BookingNoticeContext.Provider>
  );
}

export function InquiryNoticeModal({ isOpen, message, triggerRef, onClose }) {
  const modalRef = useRef(null);
  const copyTimerRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const headingId = useId();
  const messageId = useId();

  useFocusTrap(isOpen, modalRef, triggerRef, onClose);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  async function handleCopy() {
    if (!message) return;

    let didCopy = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(message);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      try {
        const tempArea = document.createElement("textarea");
        tempArea.value = message;
        tempArea.setAttribute("readonly", "");
        tempArea.style.position = "fixed";
        tempArea.style.opacity = "0";
        document.body.appendChild(tempArea);
        tempArea.select();
        didCopy = document.execCommand("copy");
        document.body.removeChild(tempArea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
      >
        <div className="modal-header">
          <div className="modal-title-group">
            <Info size={20} className="modal-title-icon" aria-hidden="true" />
            <h2 id={headingId} className="modal-title">
              WhatsApp Inquiry Setup Required
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn modal-close-btn"
            aria-label="Close booking notice"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <p className="modal-notice-banner">
          Direct WhatsApp redirects are paused until{" "}
          <code>siteConfig.booking.whatsappNumber</code> in{" "}
          <code>src/config/siteConfig.js</code> is replaced with a valid
          international number (digits with country code, e.g.{" "}
          <code>9198XXXXXXXX</code>).
        </p>

        <div className="modal-preview-group">
          <label htmlFor={messageId} className="modal-preview-label">
            Generated Inquiry Message Preview
          </label>
          <textarea
            id={messageId}
            className="modal-preview-textarea"
            readOnly
            rows={6}
            value={message}
          />
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <Check size={16} aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={16} aria-hidden="true" />
                <span>Copy Inquiry Message</span>
              </>
            )}
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Close
          </button>
        </div>

        <p className="modal-disclaimer">
          WhatsApp links send a booking inquiry only and do not confirm a
          reservation.
        </p>
      </div>
    </div>
  );
}

export default InquiryNoticeModal;
