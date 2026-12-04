import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "برنامه آبیاری و مراقبت",
  robots: {
    index: false,
    follow: false,
  },
}

export default function ScheduleLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
