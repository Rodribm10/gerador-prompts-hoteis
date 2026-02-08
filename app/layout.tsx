import "./globals.css";

export const metadata = {
  title: "Gerador de Prompts para Hotéis",
  description: "MVP para geração modular de prompts de hotelaria"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
