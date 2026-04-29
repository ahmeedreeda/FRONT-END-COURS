import Item from "./ItemCo";
function Concat() {
  return (
    <table style={{ border: "2px solid pink" }}>
      <tr>
        <td>nom</td>
        <td>prenom</td>
        <td>tel</td>
      </tr>
      <tr>
        <Item tt={t} />
      </tr>
    </table>
  );
}
const t = [
  { nom: "khalifa", prenom: "bayane", tel: "0633333333" },
  { nom: "mokhtar", prenom: "omar", tel: "0633333333" },
];
export default Concat;
