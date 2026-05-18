import React from 'react';


export default function AddPersonForm({id, firstName, lastName, age, onTextChange, onAddClick, isAdd, onUpdateClick, onCancelClick }) {

    return (
        <div className="row p-5 rounded" style={{ backgroundColor: '#E9ECEF' }}>
            <div className="col-md-3">
                <input value={firstName} onChange={onTextChange} name='firstName' type="text" className="form-control" placeholder="First Name" />
            </div>
            <div className="col-md-3">
                <input value={lastName} onChange={onTextChange} name='lastName' type="text" className="form-control" placeholder="Last Name" />
            </div>
            <div className="col-md-3">
                <input value={age} onChange={onTextChange} name='age' type="text" className="form-control" placeholder="Age" />
            </div>
            {isAdd && <div className="col-md-3">
                <button onClick={onAddClick} className='btn btn-primary w-100'>Add</button>
            </div>}
            {!isAdd && <div className="col-md-3">
                <button onClick={() => onUpdateClick({ id, firstName, lastName, age })} className='btn btn-info w-50'>Update</button>
                <button className='btn btn-outline-dark w-50' onClick={()=>onCancelClick() }>Cancel</button>
            </div>}
        </div>
    )
}