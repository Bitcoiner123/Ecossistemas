export const metadata = {
  title: "Ecossistemas — Guia de Estudo",
  description: "App de estudo aprofundado sobre ecossistemas com teoria, simulações, quizzes e tutor IA.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, padding: 0, fontFamily: "system-ui, -apple-system, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
