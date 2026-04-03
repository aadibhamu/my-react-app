
import React, { Component } from "react"

class Ten extends Component {

    constructor() {
        super();
        this.state = {
            count: 1000
        };
    }

    increase = () => {
        this.setState({ count: this.state.count + 1000 });
    };

    render() {
        return (
            <div>
                <h2>class components</h2>
                <h3>count:{this.state.count}</h3>
                <button onClick={this.increase}>Increase</button>
            </div>
        );
    }
}

export default Ten;