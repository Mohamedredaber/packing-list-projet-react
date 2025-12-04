
const Stats = ({items}) => {
  const countitems= items.length
  const countpackedfilter=items.filter((it)=>it.packed === true).length
  const pourcentage = countitems === 0 
    ? 0 
    : Math.floor((countpackedfilter / countitems) * 100);
  return (
      <footer className="stats">
          <p>you have {countitems} items and you already packed {countpackedfilter} pourcentage {pourcentage}</p>

      </footer>
  )
}
export default Stats