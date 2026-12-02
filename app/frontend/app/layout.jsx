import { ThemeProvider } from "../src/App";
import "../src/styles.css";

export const metadata = {
  title: "Tridip Pramanick — Software Engineer",
  description: "Tridip Pramanick — Software Engineer building reliable, high-performance applications.",
};

export const viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return <html lang="en">
    <body><ThemeProvider>{children}</ThemeProvider></body>
  </html>;
}
