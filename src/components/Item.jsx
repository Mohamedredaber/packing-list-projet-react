const Item = ({ item, onDeleteItem, onTogglePacked, }) => {
  return (
    <li>
      <input type="checkbox" checked={item.packed} onChange={()=> onTogglePacked(item.id)} />
      <div className={item.packed && "isPackeed"}>
        <span >{item.quantity}    </span>
        <span>{item.description}</span>
      </div>
      <button type="button" onClick={() => onDeleteItem(item.id)}>
        x
      </button>
    </li>
  );
};

export default Item;
