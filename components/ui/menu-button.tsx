export function MenuButton({ expanded, onClick }: { expanded: boolean; onClick: () => void }) {
  return (
    <button className="site-burger" type="button" onClick={onClick}
      aria-label={expanded ? "Закрыть меню" : "Открыть меню навигации"}
      aria-controls="site-menu" aria-haspopup="dialog" aria-expanded={expanded}>
      <span aria-hidden="true"><i /><i /></span>
    </button>
  );
}
