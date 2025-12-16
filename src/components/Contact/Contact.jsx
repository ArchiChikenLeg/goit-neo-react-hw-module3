import { FaPhone, FaUser } from "react-icons/fa6";
import css from '../Contact/Contact.module.css'

export default function Contact({contact: {id, name, number}, del}){
    return <div className={css.contactContainer}>
        <div>
            <p><FaUser /> {name}</p>
            <p><FaPhone /> {number}</p>
        </div>
        <button className={css.contactBtn} onClick={() => del(id)}>Delete</button>
    </div>
}