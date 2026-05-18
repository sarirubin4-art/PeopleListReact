import React, { Component } from 'react';
import axios from 'axios';
import AddPersonForm from './AddPersonForm';

class PeopleTable extends Component {
    state = {
        people: [],
        currentPerson: {
            firstName: '',
            lastName: '',
            age: ''
        },
        selectedPpl: [],
        isAdd: true
    }

    loadPeople = () => {
        axios.get('/api/people/getall')
            .then(({ data }) => {
                this.setState({ people: data });
            });
    }

    onSelectAllClick = () => {
        this.setState({ selectedPpl: this.state.people })
        this.loadPeople()
    }

    onClearSelectionClick = () => {
        this.setState({selectedPpl:[]})
    }

    onCancelClick = () => {
        this.setState({
            currentPerson: {
                firstName: '',
                lastName: '',
                age: ''
            },
        }).then(() => { this.loadPeople() });
    }

    onTextChange = e => {
        const copy = { ...this.state.currentPerson };
        copy[e.target.name] = e.target.value;
        this.setState({ currentPerson: copy });
    }

    onAddClick = () => {
        axios.post('/api/people/add', this.state.currentPerson)
            .then(() => {
                this.setState({
                    currentPerson: {
                        firstName: '',
                        lastName: '',
                        age: ''
                    },
                });
                this.loadPeople();
            })
    }

    onDeleteClick = id => {
        axios.post(`/api/people/delete`, { id })
            .then(() => this.loadPeople())
    }

    onDeleteSelectedClick = ids => {
        if (!ids || ids.length === 0) return;
        axios.post('/api/people/deleteMany', { ids })
            .then(() => {
                this.setState({ selectedPpl: [] });
                this.loadPeople();
            })
    }

    onEditClick = person => {
        this.setState({ currentPerson: person, isAdd: false });
        return this.insertPersonForm(person);
    }

    onUpdateClick = updatedPerson => {
        axios.post('/api/people/update', updatedPerson)
            .then(() => this.loadPeople())
        this.setState({
            currentPerson: {
                firstName: '',
                lastName: '',
                age: ''
            },
            isAdd: true
        })
    }

    insertPersonForm({id, firstName, lastName, age }) {
        return <div className='row'>
            <AddPersonForm
                id={id}
                firstName={firstName}
                lastName={lastName}
                age={age}
                onTextChange={this.onTextChange}
                onAddClick={this.onAddClick}
                isAdd={this.state.isAdd}
                onUpdateClick={this.onUpdateClick}
                onCancelClick={this.onCancelClick }
            />
        </div>
    }

    componentDidMount() {
        this.loadPeople();
    }

    onSelectChange = id => {
        const { selectedPpl } = this.state;
        if (!selectedPpl.includes(id)) {
            this.setState({ selectedPpl: [...selectedPpl, id] });
        } else {
            this.setState({ selectedPpl: selectedPpl.filter(i => i !== id) });
        }
    }

    render() {
        return <div className='container mt-5'>
            {this.insertPersonForm(this.state.currentPerson)}

            <table className=' mt-5 table table-hover table-striped table-bordered'>
                <thead>
                    <tr>
                        <th>
                            <button
                                className="btn btn-outline-danger"
                                onClick={() => this.onDeleteSelectedClick(this.state.selectedPpl)}
                                disabled={this.state.selectedPpl.length === 0}
                            >
                                Delete Selected
                            </button>
                            <button
                                className="btn btn-outline-info"
                                onClick={() => this.onSelectAllClick()}
                                disabled={this.state.selectedPpl.length === this.state.people.length}
                            >
                                Select All
                            </button>
                            <button
                                className="btn btn-outline-warning"
                                onClick={() => this.onClearSelectionClick()}
                                disabled={this.state.selectedPpl.length === 0}
                            >
                                Clear Selection
                            </button>
                        </th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Age</th>
                    </tr>
                </thead>
                <tbody>
                    {this.state.people.map(p => <tr key={p.id}>
                        <td>
                            <input className='form-check-input'
                                type='checkbox'
                                onChange={() => this.onSelectChange(p.id)}
                                checked={this.state.selectedPpl.includes(p.id)}
                                style={{ transform: 'scale(1.5)' }}
                            />
                        </td>
                        <td>{p.firstName}</td>
                        <td>{p.lastName}</td>
                        <td>{p.age}</td>
                        <td>
                            <button className="btn btn-outline-warning"
                                onClick={() => this.onEditClick(p)}>
                                Edit
                            </button>
                            <button className="btn btn-outline-danger"
                                onClick={() => this.onDeleteClick(p.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>)}
                </tbody>
            </table>
        </div >
    }
}
export default PeopleTable;