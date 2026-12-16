import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { LoanGuidePage } from "./pages/LoanGuidePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TermsPage } from "./pages/TermsPage";

const pageMetadata: Record<string, {title: string;description: string;}> = {
  "/": {
    title: "Compare Loan Options and Estimate Payments | FinedayFunding",
    description: "Answer four questions to compare borrowing options and alternatives. Estimate monthly payments and total costs without an application or credit check."
  },
  "/emergency-cash": {
    title: "Emergency Cash Options Compared | FinedayFunding",
    description: "Compare fast cash options for car repairs, medical bills, and rent gaps—plus safer alternatives to payday loans."
  },
  "/planned-expenses": {
    title: "Personal Loans for Planned Expenses | FinedayFunding",
    description: "Compare personal loans, 0% intro APR cards, and consolidation options for planned expenses and choose the lowest total cost."
  },
  "/about": {
    title: "About FinedayFunding | Independent Cash Loan Education",
    description: "Learn how FinedayFunding helps people understand cash loan options, costs, and safer alternatives."
  },
  "/contact": {
    title: "Contact FinedayFunding",
    description: "Contact FinedayFunding about site content, accessibility, privacy, or corrections."
  },
  "/privacy": {
    title: "Privacy Policy | FinedayFunding",
    description: "Read how FinedayFunding handles email, technical information, cookies, advertising technology, and privacy requests."
  },
  "/terms": {
    title: "Terms of Use | FinedayFunding",
    description: "Review the terms for using FinedayFunding's educational cash loan content."
  }
};

export function App() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const metadata = pageMetadata[pathname] ?? { title: "Page Not Found | FinedayFunding", description: "The page you requested isn't available. Explore FinedayFunding's cash loan guides instead." };
    document.title = metadata.title;
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = metadata.description;
  }, [pathname]);

  useEffect(() => {
    window.requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });
  }, [pathname, hash, key]);

  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/emergency-cash" element={<LoanGuidePage kind="emergency" />} />
    <Route path="/planned-expenses" element={<LoanGuidePage kind="planned" />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/privacy" element={<PrivacyPage />} />
    <Route path="/terms" element={<TermsPage />} />
    <Route path="/dog-care" element={<Navigate to="/" replace />} />
    <Route path="/cat-care" element={<Navigate to="/" replace />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>;
}