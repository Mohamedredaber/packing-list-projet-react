import "./App.css";
import Logo from "./components/Logo";
import Form from "./components/Form";
import PackingList from "./components/PackingList";
import Stats from "./components/Stats";
import {  useState } from "react";
function App() {
  const [items, setitems] = useState([]);
  function handleAddItems(item) {
    setitems((prev) => [...prev, item]);
  }

  function onDeleteItem(key) {
    setitems((prev) => prev.filter((it) => it.id !== key));
  }
  function onTogglePacked(id) {
    setitems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, packed: !it.packed } : it))
    );
  }
  function onClearList() {
    setitems([]);
  }
  const passed = {
    onDeleteItem: onDeleteItem,
    onTogglePacked: onTogglePacked,
    onClearList: onClearList,
  };
  return (
    <div className="app">
      <Logo />
      <Form handleAddItems={handleAddItems} />
      <PackingList items={items} passed={passed} />
      <Stats items ={items}/>
    </div>
  );
}

export default App;
