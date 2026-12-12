import "./public-theme.css";
import "./logo-blend.css";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import "@/components/layout/shared-chrome.css";
import "./responsive.css";

export default function PublicLayout({ children }) {
  return <div className="public-site"><PublicHeader />{children}<PublicFooter /></div>;
}
