import { useState } from "react";

const Form = ({handleAddItems}) => {
  const numbers = [];
  for (let i = 1; i <= 20; i++) {
    numbers.push(i);
  }
  
  const [description, setdescription] = useState("");
  const [quantity, setquantity] = useState(1);

  const habdlesubmit = (e) => {
    e.preventDefault();
    if (!description && !quantity) return;
    const new_item = { description, quantity, packed: false, id: Date.now() };
    handleAddItems(new_item)
    setdescription('')
    setquantity(0)
  };
  return (
    <div>
      <form action="" className="add-form" onSubmit={habdlesubmit}>
        <select
          name=""
          id=""
          value={quantity}
          onChange={(e) => setquantity(e.target.value)}
        >
          {numbers.map((elem, index) => (
            <option key={index} value={elem}>
              {elem}
            </option>
          ))}
        </select>

        <input
          type="text"
          value={description}
          onChange={(e) => setdescription(e.target.value)}
        />
        <button type="submit">add</button>
          
      </form>

    </div>
  );
};

export default Form;
