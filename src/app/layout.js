import "./globals.css";
import ClientLayout from "@/client-layout";
import { ViewTransitions } from "next-view-transitions";

export const metadata = {
  title: "Card Compass | Credit Card Recommendations",
  description:
    "Find the right credit card with clear comparisons of rewards, fees, and perks.",
  icons: {
    icon: "/site-logo.svg",
    shortcut: "/site-logo.svg",
    apple: "/site-logo.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ViewTransitions>
          <ClientLayout>{children}</ClientLayout>
        </ViewTransitions>
      </body>
    </html>
  );
}
