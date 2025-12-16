import { useState, useEffect } from 'react'
import './App.css'
import ContactForm from './components/ContactForm/ContactForm'
import SearchBox from './components/SearchBox/SearchBox'
import ContactList from './components/ContactList/ContactList'
import { nanoid } from 'nanoid'

function App() {
  const [contactList, setContactList] = useState(()=>{
    const savedContacts = JSON.parse(window.localStorage.getItem("saved-contacts"));
    if (savedContacts !== null) {
      return savedContacts;
    }
    return [
    { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
    { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
    { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
    { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' }
  ];
  })


  const [inputValue, setInputValue] = useState("");

  const visibleContacts = contactList.filter((contact) =>
    contact.name.toLowerCase().includes(inputValue.toLowerCase())
  );

  const handleChange = (evt) => {
    setInputValue(evt.target.value);
  };

  const handleSubmit = (values, actions) => {
    let temp = {
      id: nanoid(),
      name: values.name,
      number: values.number
    };

    setContactList((prevContacts) => {
      return [...prevContacts, temp];
    });

    actions.resetForm();
  };

  const handleDelete = (Id) => {
    setContactList((prevContacts) => {
      return prevContacts.filter((contact) => contact.id !== Id);
    });
  };

   useEffect(() => {
    window.localStorage.setItem("saved-contacts", JSON.stringify(contactList));
  }, [contactList]);

  return (
    <div>
      <h1>Phonebook</h1>
      <ContactForm handleSubmit={handleSubmit} />
      <SearchBox input={inputValue} setInput={handleChange} />
      <ContactList list={visibleContacts} del={handleDelete}/>
    </div>
  )

}

export default App
