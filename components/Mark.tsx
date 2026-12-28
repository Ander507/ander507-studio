/** The pixel "A" from Anders's GitHub picture. The square keeps its orange in both themes. */
export default function Mark({ width = 30 }: { width?: number }) {
  return (
    <svg className="mark" width={width} height={Math.round(width * 0.969)} viewBox="85 88 291 282" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M192 88H268V119H288V152H303V188H318V225H333V267H347V306H360V331H376V370H275V331H287V291H172V331H185V370H85V331H100V306H113V267H127V225H142V188H158V152H173V119H192ZM217 154H244V186H259V221H272V253H287V291H245V253H188V221H202V186H217Z"
      />
      <path fill="#ff8000" d="M249 255H284V290H249Z" />
    </svg>
  );
}
