"use client";

export default function PrintButton() {
  return <button className="admin-primary" onClick={() => window.print()}>Print / Save PDF</button>;
}
