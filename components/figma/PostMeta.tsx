/** "PROVIDIUSTECH . April 25th 2026 . 4 mins read", as in the blog design. */
export default function PostMeta({
  date,
  minutes,
  media = false,
  size,
}: {
  date: string;
  minutes: number;
  media?: boolean;
  size?: string;
}) {
  return (
    <p className="font-inter uppercase md:whitespace-nowrap" style={{ fontSize: size }}>
      <span className="font-semibold text-[#2563eb]">{media ? "Providiustech Media" : "Providiustech"}</span>
      <span className="text-[1.5em] leading-none">. </span>
      <span className={`font-medium tracking-[0.04em] ${media ? "text-[#9ca3af]" : "text-[#1e293b]"}`}>
        {date} .  {minutes} {minutes === 1 ? "min" : "mins"} read
      </span>
    </p>
  );
}
