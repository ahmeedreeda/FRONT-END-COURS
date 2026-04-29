'use strict';

const e = React.createElement;

class LikeButton extends React.Component {
  constructor(props) {
    super(props);
    this.state = { liked: false };
  }

  render() {
    if (this.state.liked) {
      return 'You liked this.';
    }

    return e(
      'button',
      { onClick: () => this.setState({ liked: true }) },
      'Like'
    );
  }
}


function ActionLink() {
  function handleClick(e) {    
    e.preventDefault();    
   alert('Le lien a été cliqué.');  
  }
  return (
    <a href="#" onClick={handleClick}>      Clique ici  </a>
  );
}

const domContainer = document.querySelector('#like_button_container');
ReactDOM.render(e(ActionLink), domContainer);
