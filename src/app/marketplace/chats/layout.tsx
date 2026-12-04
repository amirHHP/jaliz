import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "گفتگوهای بازارچه",
  robots: {
    index: false,
    follow: false,
  },
}

export default function MarketplaceChatsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
