import Button from "../Button/Button";
import TextInput from "../TextInput/TextInput";

function TextInputForm({
  inputType,
  handleInputChange,
  handleSubmit,
  handleShowHide,
}) {
  return (
    <form onClick={handleSubmit}>
      <TextInput
        type={inputType}
        label="Enter a word"
        onChangeHandler={handleInputChange}
      />
      <div>
        <Button
          onClickHandler={handleShowHide}
          styleType="warning"
          text={inputType === "password" ? "Show" : "Hide"}
        />
      </div>
      <div>
        <Button styleType="success" text="Submit" type="submit" />
      </div>
    </form>
  );
}

export default TextInputForm;
