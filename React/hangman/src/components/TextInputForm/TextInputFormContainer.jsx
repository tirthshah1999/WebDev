import { useState } from "react";
import TextInputForm from "./TextInputForm";

function TextInputFormContainer() {
    const [inputType, setInputType] = useState("password");

    function handleSubmit(e){
        e.preventDefault();
        console.log("Form Submitted");
    }

    function handleInputChange(e){
        console.log(e.target.value);
    }

    function handleShowHide() {
        if(inputType === "password"){
            setInputType("text");
        }else {
            setInputType("password");
        }
    }

    return <TextInputForm inputType={inputType} handleShowHide={handleShowHide} handleInputChange={handleInputChange} handleSubmit={handleSubmit} />
}

export default TextInputFormContainer;