
import React, { Component } from 'react';

class RegistrationForm extends Component {

    constructor(props) {
        super(props);

        this.state = {
            name: '',
            email: '',
            password: '',
            errors: {},
            submitted: null
        };
    }


    handleChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value
        });
    };

    validate = () => {
        let errors = {};

        if (!/^[A-Za-z ]{3,}$/.test(this.state.name)) {
            errors.name = "Enter a valid name";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.state.email)) {
            errors.email = "Enter a valid email";
        }

        if (!/^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(this.state.password)) {
            errors.password = "Password must contain 6 characters, including a number";
        }

        this.setState({ errors });

        return Object.keys(errors).length === 0;
    };
    handleSubmit = (e) => {
        e.preventDefault();

        if (this.validate()) {
            this.setState({
                submitted: {
                    name: this.state.name,
                    email: this.state.email
                }
            });
            alert("Registration Successful!");
        } else {
            this.setState({ submitted: null });
        }
    };

    render() {
        return (
            <div className="form-box">
                <h2>Registration Form</h2>

                <form onSubmit={this.handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={this.state.name}
                        onChange={this.handleChange}
                    />
                    <p>{this.state.errors.name}</p>

                    <input
                        type="text"
                        name="email"
                        placeholder="Email"
                        value={this.state.email}
                        onChange={this.handleChange}
                    />
                    <p>{this.state.errors.email}</p>

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={this.state.password}
                        onChange={this.handleChange}
                    />
                    <p>{this.state.errors.password}</p>

                    <button type="submit">Register</button>

                </form>

                {this.state.submitted && (
                    <div className="result-box">
                        <p><strong>Registration Successful</strong></p>
                        <p>Name: {this.state.submitted.name}</p>
                        <p>Email: {this.state.submitted.email}</p>
                    </div>
                )}
            </div>
        );
    }
}

export default RegistrationForm;
