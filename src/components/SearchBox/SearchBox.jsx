    import { useId } from "react";
import { Formik, Form, Field } from "formik";

export default function SearchBox() {

  const searchFieldId = useId();

  const handleSubmit = (values, actions) => {
    console.log(values);
    actions.resetForm();
  };

    return <Formik initialValues={{}} onSubmit={handleSubmit}>
        <Form>
            <label htmlFor={searchFieldId}>Find contacts by name: </label>
            <Field type="text" name="searchValue" id={searchFieldId}/>
        </Form>
    </Formik>
}