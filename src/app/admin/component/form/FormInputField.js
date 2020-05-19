import React from 'react';
import './FormInputField.css'

export default ({
    name,
    value,
    type,
    validation,
    onChange,
    max,
    min,
    maxLength,
    placeholder,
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
            <input
                type={type}
                placeholder={placeholder ? placeholder : ''}
                value={value.value}
                className={`${customStyle.inputClassName}` +
                    (validation && validation.hasOwnProperty(name) ? ' input_error ' : '')}
                id={name}
                name={name}
                onChange={onChange}
                max={max}
                maxLength={maxLength}
                required={!!value.required}
                disabled={disabled}
            />
        </div>
    )