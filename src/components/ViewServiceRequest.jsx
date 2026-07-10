import React, { useEffect, useState } from 'react'
import Navigation from './Navigation'
import axios from 'axios'

const ViewServiceRequest = () => {

    const [data, changeData] = useState([])

    const fetchData = () => {

        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/main/service_requests.json").then(

            (response) => {

                changeData(response.data)
            }

        ).catch()
    }

    useEffect(

        () => {
            fetchData()
        }
    )

    return (
        <div>
            <Navigation />
            <table class="table table-warning table-hover w-75 mx-auto mt-4" align="center" >
                <thead>
                    <tr>
                        <th scope="col">Service ID</th>
                        <th scope="col">Owner Name</th>
                        <th scope="col">Vehicle Number</th>
                        <th scope="col">Brand</th>
                        <th scope="col">Model</th>
                        <th scope="col">Service Type</th>
                        <th scope="col">Advisor</th>
                        <th scope="col">Status</th>
                        <th scope="col">Mobile</th>

                    </tr>
                </thead>
                <tbody>

                    {data.map(

                        (value, index) => {

                            return (
                                <tr>

                                    <td>{value.serviceId}</td>
                                    <td>{value.ownerName}</td>
                                    <td>{value.vehicleNo}</td>
                                    <td>{value.brand}</td>
                                    <td>{value.model}</td>
                                    <td>{value.serviceType}</td>
                                    <td>{value.advisor}</td>
                                    <td>{value.status}</td>
                                    <td>{value.mobile}</td>


                                </tr>
                            )
                        }


                    )}




                </tbody>
            </table>

        </div>
    )
}

export default ViewServiceRequest