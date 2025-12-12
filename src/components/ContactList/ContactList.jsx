import Contact from '../Contact/Contact'
import css from '../ContactList/ContactList.module.css'
export default function ContactList({list}) {
    return <div className={css.clContainer}>
        {list.map((elem) => (
            <Contact key={elem.id} name={elem.name} number={elem.number} />
        ))}
    </div>
}