import "./globals.css";

export const metadata = {
  title: { default: "Drifo", template: "%s | Drifo" },
  description: "Drifo music band",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
