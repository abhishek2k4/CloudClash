/**
 * Returns a two-character display monogram for a participant or host.
 * Keep this presentation helper shared so initials stay consistent across screens.
 */
export default function getInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "PL"
  );
}
