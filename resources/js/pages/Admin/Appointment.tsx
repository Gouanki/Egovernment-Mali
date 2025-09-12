import AppointmentForm from '@/components/Admin/appointment/AppointmentForm';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import Layout from './Layout/Layout';
import { Table } from './Layout/Table';
import { TableHeading } from './Layout/TableHeading';
const th = ['N', 'patient', 'doctor', 'appointment_date', 'status', 'action'];
const Appointment = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    return (
        <>
            <Head title="Appointments" />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        <TableHeading />
                        {isOpen ? (
                            <AppointmentForm setIsOpen={setIsOpen} />
                        ) : (
                            <Table tableHead={th} toggleBtn="Add Appointment" tableTitle="Appointments List" isOpen={isOpen} setIsOpen={setIsOpen} />
                        )}
                    </div>
                </main>
            </Layout>
        </>
    );
};

export default Appointment;
