import React, { useState } from 'react'
import Navigation from './Navigation'

const ViewServiceRequest = () => {

    const [data, changeData] = useState(

        [
            {
                "serviceId": "SR101",
                "ownerName": "Arun Kumar",
                "vehicleNo": "KL05AB1234",
                "brand": "Hyundai",
                "model": "Creta",
                "serviceType": "Periodic Service",
                "advisor": "John",
                "status": "Completed",
                "mobile": "9876543210"
            },
            {
                "serviceId": "SR102",
                "ownerName": "Anjali Nair",
                "vehicleNo": "KL07CD4567",
                "brand": "Honda",
                "model": "City",
                "serviceType": "Oil Change",
                "advisor": "Rahul",
                "status": "In Progress",
                "mobile": "9876543211"
            },
            {
                "serviceId": "SR103",
                "ownerName": "Vishnu Prasad",
                "vehicleNo": "KL08EF7890",
                "brand": "Toyota",
                "model": "Innova",
                "serviceType": "Wheel Alignment",
                "advisor": "Arun",
                "status": "Pending",
                "mobile": "9876543212"
            },
            {
                "serviceId": "SR104",
                "ownerName": "Keerthana S",
                "vehicleNo": "KL01GH2345",
                "brand": "Maruti",
                "model": "Baleno",
                "serviceType": "Engine Check",
                "advisor": "Thomas",
                "status": "Completed",
                "mobile": "9876543213"
            },
            {
                "serviceId": "SR105",
                "ownerName": "Nikhil Menon",
                "vehicleNo": "KL03JK6789",
                "brand": "Kia",
                "model": "Seltos",
                "serviceType": "Battery Replacement",
                "advisor": "John",
                "status": "In Progress",
                "mobile": "9876543214"
            },
            {
                "serviceId": "SR106",
                "ownerName": "Sneha Roy",
                "vehicleNo": "KL10LM1122",
                "brand": "Mahindra",
                "model": "XUV700",
                "serviceType": "Brake Service",
                "advisor": "Rahul",
                "status": "Completed",
                "mobile": "9876543215"
            },
            {
                "serviceId": "SR107",
                "ownerName": "Akhil Das",
                "vehicleNo": "KL11NP3344",
                "brand": "Tata",
                "model": "Nexon",
                "serviceType": "AC Service",
                "advisor": "Thomas",
                "status": "Pending",
                "mobile": "9876543216"
            },
            {
                "serviceId": "SR108",
                "ownerName": "Priya Thomas",
                "vehicleNo": "KL12QR5566",
                "brand": "MG",
                "model": "Hector",
                "serviceType": "General Inspection",
                "advisor": "Arun",
                "status": "Completed",
                "mobile": "9876543217"
            }
        ]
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