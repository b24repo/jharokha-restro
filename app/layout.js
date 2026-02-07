import './globals.css'

export const metadata = {
  title: 'Jharokha - The Heritage Restro | Fine Dining in Jaipur',
  description: 'Experience heritage dining at Jharokha. 655 reviews, 4.7 stars. Traditional Rajasthani cuisine with royal ambiance.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
