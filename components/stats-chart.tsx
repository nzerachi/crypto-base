"use client"

export function StatsChart() {
  return (
    <div className="h-[300px] w-full flex items-end justify-start gap-2 px-4">
      <div className="flex flex-col items-center justify-end gap-2 flex-1">
        <div className="w-full bg-gradient-to-t from-primary to-primary/50 rounded" style={{height: "60px"}}></div>
        <span className="text-xs text-muted-foreground">Mar</span>
      </div>
      <div className="flex flex-col items-center justify-end gap-2 flex-1">
        <div className="w-full bg-gradient-to-t from-primary to-primary/50 rounded" style={{height: "75px"}}></div>
        <span className="text-xs text-muted-foreground">Apr</span>
      </div>
      <div className="flex flex-col items-center justify-end gap-2 flex-1">
        <div className="w-full bg-gradient-to-t from-primary to-primary/50 rounded" style={{height: "40px"}}></div>
        <span className="text-xs text-muted-foreground">May</span>
      </div>
      <div className="flex flex-col items-center justify-end gap-2 flex-1">
        <div className="w-full bg-gradient-to-t from-primary to-primary/50 rounded" style={{height: "80px"}}></div>
        <span className="text-xs text-muted-foreground">Jun</span>
      </div>
      <div className="flex flex-col items-center justify-end gap-2 flex-1">
        <div className="w-full bg-gradient-to-t from-primary to-primary/50 rounded" style={{height: "60px"}}></div>
        <span className="text-xs text-muted-foreground">Jul</span>
      </div>
      <div className="flex flex-col items-center justify-end gap-2 flex-1">
        <div className="w-full bg-gradient-to-t from-primary to-primary/50 rounded" style={{height: "50px"}}></div>
        <span className="text-xs text-muted-foreground">Aug</span>
      </div>
      <div className="flex flex-col items-center justify-end gap-2 flex-1">
        <div className="w-full bg-gradient-to-t from-primary to-primary/50 rounded" style={{height: "90px"}}></div>
        <span className="text-xs text-muted-foreground">Sep</span>
      </div>
      <div className="flex flex-col items-center justify-end gap-2 flex-1">
        <div className="w-full bg-gradient-to-t from-primary to-primary/50 rounded" style={{height: "100px"}}></div>
        <span className="text-xs text-muted-foreground">Oct</span>
      </div>
    </div>
  )
}
