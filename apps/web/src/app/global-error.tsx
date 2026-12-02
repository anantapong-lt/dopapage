'use client'

import { useEffect } from 'react'
import { notoSansThai } from '@/lib/fonts'
import './globals.css'

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string }
  unstable_retry: () => void
}) {
  useEffect(() => {
    // Most of these errors come from a short API outage (restart/deploy), so retry once automatically.
    // The 30 second guard stops an endless loop when the error is real.
    try {
      const lastRetry = Number(window.sessionStorage.getItem('global-error-retried-at') ?? 0)
      if (Date.now() - lastRetry < 30_000) return
      window.sessionStorage.setItem('global-error-retried-at', String(Date.now()))
    } catch {
      return
    }
    const timer = window.setTimeout(() => unstable_retry(), 1500)
    return () => window.clearTimeout(timer)
  }, [unstable_retry])

  return (
    <html lang="th">
      <body className={`${notoSansThai.variable} font-sans antialiased`}>
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
          <h1 className="text-xl font-bold text-foreground">เกิดข้อผิดพลาดบางอย่าง</h1>
          <p className="max-w-md text-sm text-muted-foreground">
            หน้าเว็บโหลดไม่สำเร็จ กรุณาลองอีกครั้งหรือกลับไปหน้าแรก
          </p>
          {error?.message && (
            <p className="max-w-md rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">
              {error.message}
            </p>
          )}
          <div className="mt-2 flex gap-3">
            <button
              type="button"
              onClick={() => unstable_retry()}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              ลองอีกครั้ง
            </button>
            <button
              type="button"
              onClick={() => {
                window.location.href = '/'
              }}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              กลับหน้าแรก
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
