import './global.css';

export const metadata = {
  title: 'GeoWizr — Learn the world by its clues',
  description: 'An interactive field guide for recognizing the world.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
