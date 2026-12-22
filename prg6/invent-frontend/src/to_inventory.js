import React, { useState, useEffect } from "react";
import axios from "axios";

function Display_Inventory() {
    const [inventory, setInventory] = useState([]);

    const loadData = async () => {
        const response = await axios.get("http://localhost:8000");
        setInventory(response.data);
    };

    useEffect(() => {
        loadData();
    }, []);

    const deleteItem = async (id) => {
        await axios.delete(`http://localhost:8000/delete/${id}`);
        loadData();
    };

    return (
        <div>
            <h1>Inventory Management</h1>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {inventory.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.prodname}</td>
                            <td>{item.qty}</td>
                            <td>{item.price}</td>
                            <td>
                                <button type="button" onClick={() => deleteItem(item.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <AddInventory refresh={loadData} />
        </div>
    );
}

function AddInventory({ refresh }) {
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [qty, setQty] = useState("");
    const [price, setPrice] = useState("");

    const SubmitEvent = async (e) => {
        e.preventDefault();

        const data = {
            id: Number(id),
            prodname: name,
            qty: Number(qty),
            price: Number(price)
        };

        await axios.post("http://localhost:8000/add", data);

        refresh();

        setId("");
        setName("");
        setQty("");
        setPrice("");
    };

    return (
        <div>
            <h1>Inventory Management 1</h1>

            <form onSubmit={SubmitEvent}>
                <table>
                    <tbody>
                        <tr>
                            <td>ID</td>
                            <td>
                                <input
                                    type="number"
                                    value={id}
                                    onChange={(e) => setId(e.target.value)}
                                    required
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Product Name</td>
                            <td>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Quantity</td>
                            <td>
                                <input
                                    type="number"
                                    value={qty}
                                    onChange={(e) => setQty(e.target.value)}
                                    required
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Price</td>
                            <td>
                                <input
                                    type="number"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    required
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>
                                <button type="submit">Submit</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>
        </div>
    );
}

export { Display_Inventory, AddInventory };
