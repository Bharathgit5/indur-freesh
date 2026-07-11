const categoryImages = {
  all: 'https://loremflickr.com/400/300/fruits,vegetables?lock=201',
  vegetable: 'https://loremflickr.com/400/300/vegetables?lock=202',
  fruit: 'https://loremflickr.com/400/300/fruits?lock=203',
  leafy: 'https://loremflickr.com/400/300/leafygreens,herbs?lock=204',
}

export default function Categories({ categories, active, onSelect }) {
  return (
    <div className="category-row">
      {categories.map((c) => (
        <button
          key={c.id}
          className={`category-card${active === c.id ? ' active' : ''}`}
          onClick={() => onSelect(c.id)}
          style={{ backgroundImage: `url(${categoryImages[c.id]})` }}
        >
          <span>{c.label}</span>
        </button>
      ))}
    </div>
  )
}
