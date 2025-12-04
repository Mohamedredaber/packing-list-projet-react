import { useState } from "react";
import Item from "./Item";

const PackingList = ({ items, passed }) => {
  const [sortBy, setSortBy] = useState("input");

  let sortedItems = items.slice();
  if (sortBy === "description") {
    sortedItems = items.slice().sort((a, b) =>
      a.description.localeCompare(b.description)
    );
  }

  if (sortBy === "packed") {

    sortedItems = items.slice().sort((a, b) => a.packed - b.packed);
  }
  const { onClearList } = passed || {};
  return (
    <div className="list">
      <div className="actions">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Par ordre d'ajout</option>
          <option value="description">Par description</option>
          <option value="packed">Par statut</option>
        </select>

        <button type="button" onClick={onClearList}>
          Clear list
        </button>
      </div>

      <ul>
        {sortedItems.map((item) => (
          <Item key={item.id} item={item} {...(passed || {})} />
        ))}
      </ul>
    </div>
  );
};

export default PackingList;


