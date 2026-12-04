import prisma from "@/lib/prisma"
import {
  SUBSCRIPTION_DESCRIPTION_FA,
  SUBSCRIPTION_PRICE_RIAL,
} from "@/lib/subscription"
import {
  getPaymentCallbackUrl,
  requestZarinpalPayment,
  zarinpalErrorMessageFa,
} from "@/lib/zarinpal"

export async function createPaymentRecordWithAutoHeal(
  paymentData: Parameters<typeof prisma.payment.create>[0]["data"],
  logPrefix = "Payment create",
): Promise<boolean> {
  try {
    await prisma.payment.create({
      data: paymentData,
    })
    return true
  } catch (err) {
    console.error(`${logPrefix} error, attempting auto-heal migration:`, err)
    try {
      const clientWithHeal = prisma as unknown as {
        ensureDatabaseSchema?: () => Promise<void>
      }
      if (typeof clientWithHeal?.ensureDatabaseSchema === "function") {
        await clientWithHeal.ensureDatabaseSchema()
      }
      await prisma.payment.create({
        data: paymentData,
      })
      return true
    } catch (retryErr) {
      console.error(`${logPrefix} retry failed:`, retryErr)
      return false
    }
  }
}

export type InitiateSubscriptionPaymentResult =
  | { ok: true; authority: string }
  | { ok: false; error: string }

/**
 * Validates user status (selecting only required fields, excluding large avatar blobs),
 * requests a ZarinPal payment authority, and persists the pending Payment record.
 */
export async function initiateSubscriptionPayment(input: {
  userId: string
  returnOrigin: string
}): Promise<InitiateSubscriptionPaymentResult> {
  const user = await prisma.user.findUnique({
    where: { id: input.userId },
    select: { isActive: true, email: true, phone: true },
  })
  if (!user || !user.isActive) {
    return { ok: false, error: "حساب کاربری معتبر نیست." }
  }

  const callbackUrl = getPaymentCallbackUrl()

  let zarinpal
  try {
    zarinpal = await requestZarinpalPayment({
      amountRial: SUBSCRIPTION_PRICE_RIAL,
      description: SUBSCRIPTION_DESCRIPTION_FA,
      callbackUrl,
      email: user.email,
      mobile: user.phone,
    })
  } catch (err) {
    console.error("ZarinPal request error:", err)
    return { ok: false, error: "ارتباط با درگاه پرداخت برقرار نشد. دوباره تلاش کنید." }
  }

  if (!zarinpal.ok) {
    console.error("ZarinPal request rejected:", zarinpal, "callback:", callbackUrl)
    return {
      ok: false,
      error: zarinpalErrorMessageFa(
        zarinpal.code,
        zarinpal.message || "درگاه پرداخت درخواست را رد کرد. دوباره تلاش کنید.",
      ),
    }
  }

  const created = await createPaymentRecordWithAutoHeal(
    {
      userId: input.userId,
      authority: zarinpal.authority,
      amount: SUBSCRIPTION_PRICE_RIAL,
      status: "pending",
      description: SUBSCRIPTION_DESCRIPTION_FA,
      buyerNotes: JSON.stringify({ returnOrigin: input.returnOrigin, kind: "subscription" }),
    },
    "Payment create",
  )

  if (!created) {
    return {
      ok: false,
      error: "جدول پرداخت هنوز روی دیتابیس آماده نیست. بعد از مایگریشن دوباره تلاش کنید.",
    }
  }

  return { ok: true, authority: zarinpal.authority }
}
