import { cn } from "@/lib/utils"

// Deterministic pseudo-QR pattern (decorative, not a scannable code)
function buildMatrix(size: number, seed: number) {
  const cells: boolean[] = []
  let s = seed
  const rand = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return s / 0x7fffffff
  }
  for (let i = 0; i < size * size; i++) cells.push(rand() > 0.52)
  return cells
}

function isFinder(row: number, col: number, size: number) {
  const inTL = row < 7 && col < 7
  const inTR = row < 7 && col >= size - 7
  const inBL = row >= size - 7 && col < 7
  if (!inTL && !inTR && !inBL) return null
  const r = row < 7 ? row : row - (size - 7)
  const c = col < 7 ? col : col - (size - 7)
  const ring = r === 0 || r === 6 || c === 0 || c === 6
  const core = r >= 2 && r <= 4 && c >= 2 && c <= 4
  return ring || core
}

export function QrCode({ className }: { className?: string }) {
  const size = 25
  const matrix = buildMatrix(size, 20490117)

  return (
    <div
      className={cn(
        "grid aspect-square w-full gap-[2px] rounded-xl bg-white p-3",
        className,
      )}
      style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
      role="img"
      aria-label="Dynamic check-in QR pass"
    >
      {matrix.map((on, i) => {
        const row = Math.floor(i / size)
        const col = i % size
        const finder = isFinder(row, col, size)
        const filled = finder !== null ? finder : on
        return (
          <div
            key={i}
            className={cn("rounded-[1px]", filled ? "bg-neutral-900" : "bg-transparent")}
          />
        )
      })}
    </div>
  )
}
