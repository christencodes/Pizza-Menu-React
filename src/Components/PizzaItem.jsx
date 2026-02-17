export default function PizzaItem({
  name,
  ingredients,
  price,
  photoName,
  soldOut,
}) {
  return (
    <section className="main-container flex gap-10 p-6 border-2 border-white/50">
      <section className="photo-container">
        <img className="w-60 h-60" src={`src/${photoName}`} alt="" />
      </section>
      <section className="pizza-info-container">
        <section className="pizza-name-price flex flex-col gap-5">
          <section className="flex gap-4 items-center justify-start">
            <h2 className="text-4xl font-semibold">{name}</h2>
            <p className="text-2xl pt-1.5 italic">{`$ ${price}.00`}</p>
            <p
              className={`uppercase text-xl pt-1.5 underline underline-offset-4 ${soldOut ? "text-red-700" : "text-blue-300"}`}
            >
              {soldOut ? "Sold Out!" : "In stock!"}
            </p>
          </section>
        </section>
        <section className="pizza-ingredients">
          <ul className="p-6 text-xl">
            {ingredients.split(",").map((item, index) => (
              <li className="pb-2">
                {index + 1}. {item}
              </li>
            ))}
          </ul>
        </section>
      </section>
    </section>
  );
}
