import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "عضویت در باشگاه مشتریان فروشگاه",
  robots: {
    index: false,
    follow: false,
  },
}

export default function JoinShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
