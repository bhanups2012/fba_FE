import React from 'react';
import './FormInputField.css'
// import {RATING_ANSWERS_TITLE} from '../../../../services/props'
import '@fortawesome/fontawesome-free/css/all.min.css';

export default ({
    name,
    value,
    items,
    onChange,
    disabled = false,
    required = false,
    customStyle = {
        wrapperClassName: "form-input",
        labelClassName: "label",
        inputClassName: "input form-control"
    } }) => (
        <div className={customStyle.wrapperClassName}>
            <div className="row"><b>
            {value && value.label &&
                <label htmlFor={name} className={customStyle.labelClassName}>
                    {value.required && <spam className="req-field">*</spam>}
                    {value.label}
                    
                </label>
            }</b>
            </div>
            {Object.keys(items).map((k, i) => {
                return (
                    <React.Fragment key={i}>

                        <div class="custom-control custom-radio custom-control-inline">
                            <input
                                type="radio"
                                value={k}
                                className={"custom-control-input"}
                                id={name+"_"+i}
                                name={name}
                                onChange={onChange}
                                required={required}
                                disabled={disabled}
                                checked={value.value && items[k] === items[value.value]}
                            />
                            <label class="custom-control-label" for={name+"_"+i}>
                                {items[k]==="Not Aware"&& <React.Fragment><i className='far fa-meh-rolling-eyes color'/><b className="text-dark">{items[k]}</b></React.Fragment>}
                                {items[k]==="Very Poor"&& <React.Fragment><i className='far fa-angry color'/><b className="text-danger">{items[k]}</b></React.Fragment>}
                                {items[k]==="Poor"&& <React.Fragment><i className='far fa-frown color'/><b className="Info link">{items[k]}</b></React.Fragment>}
                                {items[k]==="Average"&& <React.Fragment><i className='far fa-meh color'/><b className="text-primary">{items[k]}</b></React.Fragment>}
                                {items[k]==="Good"&& <React.Fragment><i className='far fa-grin color'/><b className="text-warning">{items[k]}</b></React.Fragment>}
                                {items[k]==="Excellent"&& <React.Fragment> <i className='far fa-grin-stars color'/><b className="text-success">{items[k]}</b></React.Fragment>}
                                
                            </label>
                        </div>
                    </React.Fragment>
                )
            })}
        </div>
    )
