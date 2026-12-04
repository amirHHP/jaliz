import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "ثبت گیاه جدید",
  robots: {
    index: false,
    follow: false,
  },
}

export default function NewPlantLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
