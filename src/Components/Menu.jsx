import PizzaItem from "./PizzaItem";
import { pizzaData } from "../data";

export default function Menu() {
  return (
    <div className="grid grid-cols-2 gap-9 p-10">
      {pizzaData.map((pizza, index) => (
        <PizzaItem key={index} {...pizza} />
      ))}
    </div>
  );
}
