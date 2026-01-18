type Props = {
  label: string;
  value: string;
  status?: "ok" | "warn" | "down";
};

const statusColor = {
  ok: "bg-emerald-500",
  warn: "bg-yellow-400",
  down: "bg-red-500",
};

export default function StatusMetric({ label, value, status = "ok" }: Props) {
  return (
    <div className="flex items-center gap-3">
      <span className={`h-2.5 w-2.5 rounded-full ${statusColor[status]}`} />
      <div>
        <div className="text-xs uppercase text-neutral-500">{label}</div>
        <div className="font-mono text-sm">{value}</div>
      </div>
    </div>
  );
}
