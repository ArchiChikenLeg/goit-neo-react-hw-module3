import Contact from '../Contact/Contact'
import css from '../ContactList/ContactList.module.css'
export default function ContactList({list, del}) {
    return <div className={css.clContainer}>
        {list.map((elem) => (
            <Contact key={elem.id} contact={elem} del={del}/>
        ))}
    </div>
}