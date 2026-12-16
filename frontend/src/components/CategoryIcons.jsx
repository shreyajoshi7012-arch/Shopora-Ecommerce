export default function CategoryIcons() {
  const categories = [
    "Fashion", "Makeup", "Skincare", "Jewellery",
    "Perfumes", "Electronics", "Toys", "Footwear", "Bags"
  ];

  return (
    <div className="icons">
      {categories.map((c) => (
        <div className="icon">{c}</div>
      ))}
    </div>
  );
}
