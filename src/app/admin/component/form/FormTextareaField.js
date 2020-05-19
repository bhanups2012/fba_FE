import React from 'react';
import './FormInputField.css'

export default ({
    name,
    value,
    validation,
    onChange,
    rows,
    cols,
    disabled,
    customStyle = {
        wrapperClassName: "form-input",
        labelClassName: "label",
        inputClassName: "input form-control"
    } }) => (
        <div className={customStyle.wrapperClassName}>
            {value && value.label &&
                <label htmlFor={name} className={customStyle.labelClassName}>
                    {value.label}
                    {value.required && <spam className="req-field">*</spam>} 
                </label>}
            <textarea 
                value={value.value}
                className={`${customStyle.inputClassName}` +
                    (validation && validation.hasOwnProperty(name) ? ' input_error ' : '')}
                id={name}
                rows={rows}
                cols={rows}
                name={name}
                onChange={onChange}
                required={!!value.required}
                disabled={disabled}
            />
        </div>
    )