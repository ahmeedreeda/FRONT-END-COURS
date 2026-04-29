import React from "react";
class RechercheComp extends React.Component {
  render() {
    return (
      <form>
        <input type="text" placeholder="taper le mot de recherche..." />
        <p>
          <input type="checkbox" />
          {' '}
          afficher uniquement les produits disponibles en stock
        </p>
      </form>
    );
  }
}
export default RechercheComp