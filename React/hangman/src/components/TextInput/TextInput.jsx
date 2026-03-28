function TextInput({label, placeholder="Enter something", type="text", onChangeHandler}) {
    return (
        <div>
            
                <label className="m-2" htmlFor="input">{label}</label>
                <input id="input" className="px-4 py-2 border border-gray-500 rounded-md w-full" type={type} placeholder={placeholder} onChange={onChangeHandler} />
            
        </div>
    )
}

export default TextInput;