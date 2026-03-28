import getStylingButton from "./getStylingButton";

function Button({text, type="button", onClickHandler, styleType = "primary"}) {
    return <button type={type} className={`px-2 py-4 m-2 ${getStylingButton(styleType)} cursor-pointer`} onClick={onClickHandler}>{text}</button>
}

export default Button;