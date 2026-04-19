import Link from "next/link"
import type { ComponentProps, ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { JOB_PATHS } from "../api/job-paths"

type JobsLinkProps = {
  variant?: ComponentProps<typeof Button>["variant"]
  size?: ComponentProps<typeof Button>["size"]
  className?: string
  children?: ReactNode
}

export function JobsLink({
  variant = "secondary",
  size = "default",
  className,
  children = "View open roles",
}: JobsLinkProps) {
  return (
    <Button asChild variant={variant} size={size} className={cn(className)}>
      <Link href={JOB_PATHS.list}>{children}</Link>
    </Button>
  )
}
