'use client'

import Link from 'next/link'
import { LockKeyhole } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'

// Shown instead of a chapter the visitor may not read yet because it requires a login.
// The blurred page behind the dialog is only placeholder blocks: nothing from the real chapter
// (title, text, story data) is rendered, so there is nothing to scrape or reveal by removing the blur.
export function ChapterLoginRequired({
  loginHref,
  storyHref,
  message,
}: {
  loginHref: string
  storyHref: string
  message: string
}) {
  return (
    <>
      <div aria-hidden="true" className="mx-auto w-full max-w-3xl px-4 py-8 blur-sm select-none">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="mt-3 h-4 w-1/3" />
        <div className="mt-8 space-y-3">
          {Array.from({ length: 14 }, (_, index) => (
            <Skeleton key={index} className={`h-4 ${index % 5 === 4 ? 'w-1/2' : 'w-full'}`} />
          ))}
        </div>
      </div>

      {/* Not dismissible: there is nothing to read behind it until the visitor logs in. */}
      <Dialog open onOpenChange={() => {}}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-background/40 supports-backdrop-filter:backdrop-blur-md"
          onEscapeKeyDown={(event) => event.preventDefault()}
          onPointerDownOutside={(event) => event.preventDefault()}
          onInteractOutside={(event) => event.preventDefault()}
          className="items-center gap-3 p-6 text-center sm:max-w-sm"
        >
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <LockKeyhole className="size-6" aria-hidden="true" />
          </span>
          <DialogHeader className="items-center">
            <DialogTitle className="text-xl font-extrabold">เข้าสู่ระบบเพื่ออ่านตอนนี้</DialogTitle>
            <DialogDescription>{message}</DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-2 flex-row flex-wrap justify-center gap-3">
            <Button asChild className="rounded-full px-5 font-extrabold">
              <Link href={loginHref}>เข้าสู่ระบบ</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-5 font-extrabold">
              <Link href={storyHref}>กลับไปหน้ารายละเอียดเรื่อง</Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
