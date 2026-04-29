import Header from './Header';
import Footer from './Footer';
import { useState } from 'react';
import PostsList from './PostsList';
import AddPostForm from './AddPostForm';


function App1() {

    const [items, setItems] = useState([
        { id: 1, checked: false, item: "item1" },
        { id: 2, checked: false, item: "item2" },
        { id: 3, checked: false, item: "item3" },
    ]);

    const handleCheck = (id) => {
        const listItems = items.map((item) => item.id === id ? { ...item, checked: !item.checked } : item);
        setItems(listItems);
        localStorage.setItem('shoppingList', JSON.stringify(listItems));
    }
    const handleDelete = (id) => {

        const listItems = items.filter((item) => item.id !== id);
        setItems(listItems);
        localStorage.setItem('shoppingList', JSON.stringify(listItems));
    }


    return (
        <main className="App">
            <Header />
            <AddPostForm/>
            <PostsList />
            <Footer />
        </main>
    );
}

export default App1;
