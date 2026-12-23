import "./globals.css";
import { OrderProvider } from "@/lib/order";
export const metadata = { title: "STVC New Year Treats" };
export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mitr:wght@500&family=Sarabun:wght@400;700&display=swap" /></head>
      <body>
        <header className="bg-berry px-4 py-4 text-center font-head text-lg text-butter">STVC New Year Treats</header>
        <main className="mx-auto max-w-md p-4 pb-10"><OrderProvider>{children}</OrderProvider></main>
      </body>
    </html>
  );
}
