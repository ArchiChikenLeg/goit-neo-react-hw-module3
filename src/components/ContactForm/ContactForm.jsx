import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from "yup";
import { useId } from "react";
import css from '../ContactForm/ContactForm.module.css'


const FeedbackSchema = Yup.object().shape({
    name: Yup.string().min(3, "Too Short!").max(50, "Too Long!").required("Required"),
    number: Yup.string().min(3, "Too Short!").max(50, "Too Long!").required("Required")
});


export default function ContactForm({handleSubmit}) {
    const nameFieldId = useId();
    const numberFieldId = useId();
    return <Formik initialValues={{name: "", number: ""}} onSubmit={handleSubmit} validationSchema={FeedbackSchema}>
        <Form className={css.form}>
            <label htmlFor={nameFieldId}>Name</label>
            <Field type="text" name="name" id={nameFieldId} />
            <ErrorMessage name="name" component="span" className={css.error}/>

            <label htmlFor={numberFieldId}>Number</label>
            <Field type="text" name="number" id={numberFieldId} />
            <ErrorMessage name="number" component="span" className={css.error} />

            <button type="submit" className={css.formBtn}>Add Contact</button>
        </Form>
    </Formik>
}