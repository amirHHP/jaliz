import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "پنل فروشگاه",
  robots: {
    index: false,
    follow: false,
  },
}

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
