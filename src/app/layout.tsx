import './styles/design-tokens.css';
import './styles/globals.css';

export const metadata = {
  title: 'BaraAction — Municipality of Lidlidda',
  description: 'Community Complaint Handling System',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  )
}
