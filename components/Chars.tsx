/* Renders text as per-letter masked spans so <Motion/> can animate each letter. */
export default function Chars({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((c, i) =>
        c === " " ? (
          " "
        ) : (
          <span key={i} className="ch" aria-hidden="true">
            <span className={c === "-" ? "ci dash" : "ci"}>{c}</span>
          </span>
        )
      )}
    </>
  );
}
