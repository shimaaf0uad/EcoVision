import { Alexandria, Cairo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from '@/contexts/LanguageContext'; 

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-alexandria",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cairo",
});

export const metadata = {
  title: "Carbon Emission - Track Your Carbon Footprint",
  description: "Track and manage your company's carbon emissions",
  icons: {
    icon: '/Logo.jpg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html 
      lang="ar" 
      dir="rtl" 
      className={`${alexandria.variable} ${cairo.variable}`} 
      suppressHydrationWarning>
      <body className="antialiased">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

// import "./globals.css";
// import { LanguageProvider } from '@/contexts/LanguageContext'; 

// import { LanguageProvider } from '@/contexts/LanguageContext';

// const alexandria = Alexandria({
//   subsets: ["arabic", "latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-alexandria",
// });

// const cairo = Cairo({
//   subsets: ["arabic", "latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-cairo",
// });

// export const metadata = {
//   title: "Carbon Emission - Track Your Carbon Footprint",
//   description: "Track and manage your company's carbon emissions",
//   icons: {
//     icon: '/Logo.jpg',
//   },
// };

// export default function RootLayout({ children }) {
//   return (
//     <html 
//       lang="ar" 
//       dir="rtl" 
//       className={`${alexandria.variable} ${cairo.variable}`} 
//       suppressHydrationWarning>
//       <body>
//         <LanguageProvider>
//           {children}
//         </LanguageProvider>
//       </body>
//     </html>
//   );
// }