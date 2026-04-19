import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function ProductCardSkeleton() {
  return (
    <Card className="overflow-hidden border-border/80">
      <Skeleton className="aspect-square w-full rounded-none rounded-t-xl" />
      <CardContent className="space-y-2 p-4">
        <Skeleton className="h-4 w-[85%]" />
        <Skeleton className="h-4 w-1/3" />
      </CardContent>
      <CardFooter className="border-t border-border/60 p-4 pt-0">
        <Skeleton className="h-8 w-full rounded-lg" />
      </CardFooter>
    </Card>
  )
}
