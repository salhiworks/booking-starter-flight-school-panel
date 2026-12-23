/** The sign: an attitude indicator, blue side up. */
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path className="mark__sky" d="M0 16a16 16 0 0 1 32 0Z" />
      <path className="mark__ground" d="M0 16a16 16 0 0 0 32 0Z" />
      <path className="mark__wings" d="M4 16h7.500l4.500 4 4.500-4H28" />
    </svg>
  );
}
