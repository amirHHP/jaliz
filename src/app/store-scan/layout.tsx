import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "اسکن گیاه در فروشگاه",
  robots: {
    index: false,
    follow: false,
  },
}

export default function StoreScanLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
