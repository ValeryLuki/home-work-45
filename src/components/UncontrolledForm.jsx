import { useSelector, useDispatch } from "react-redux";
import { setUncontrolled } from "../formReducer";

function UncontrolledForm() {
  const dispatch = useDispatch();
  const value = useSelector((state) => state.form.uncontrolledValue);

  const handleSave = (e) => {
    dispatch(setUncontrolled(e.target.previousSibling.value));
  };

  return (
    <div>
      <h3>Uncontrolled (через Redux)</h3>
      <input type="text" placeholder="Введіть щось" />
      <button onClick={handleSave}>Зберегти</button>
      {value && <p>Ти ввів: {value}</p>}
    </div>
  );
}

export default UncontrolledForm;
