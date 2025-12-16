import { useId } from "react";

export default function SearchBox({input, setInput}) {

  const searchFieldId = useId();

  return <>
    <label htmlFor={searchFieldId}>Find contacts by name: </label>
    <br/>
    <input type="text" name="searchValue" id={searchFieldId} value={input} onChange={setInput}/>
  </>

}