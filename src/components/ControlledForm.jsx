import { useSelector, useDispatch } from "react-redux";
import { setControlled } from "../formReducer";

function ControlledForm() {
  const value = useSelector((state) => state.form.controlledValue);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Controlled (через Redux)</h3>
      <input
        type="text"
        value={value}
        onChange={(e) => dispatch(setControlled(e.target.value))}
        placeholder="Введіть ім'я"
      />
      <p>Ти ввів: {value}</p>
    </div>
  );
}

export default ControlledForm;
