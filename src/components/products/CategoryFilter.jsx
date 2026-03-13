export default function CategoryFilter({ categorias, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          selected === null
            ? "bg-primary text-white"
            : "bg-white border border-border text-foreground hover:bg-muted"
        }`}
      >
        Todos
      </button>
      {categorias.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selected === cat.id
              ? "bg-primary text-white"
              : "bg-white border border-border text-foreground hover:bg-muted"
          }`}
        >
          {cat.nombre}
        </button>
      ))}
    </div>
  );
}
