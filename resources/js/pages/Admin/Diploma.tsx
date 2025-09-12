import DiplomaForm from '@/components/Admin/diploma/DiplomaForm';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import Layout from './Layout/Layout';
import { Table } from './Layout/Table';
import { TableHeading } from './Layout/TableHeading';
const th = ['N', 'user', 'diploma_type', 'year', 'serial_number', 'action'];
const Diploma = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    return (
        <>
            <Head title="Diplomas" />
            <Layout>
                <main id="main-container">
                    <div className="content">
                        <TableHeading />
                        {isOpen ? (
                            <DiplomaForm setIsOpen={setIsOpen} />
                        ) : (
                            <Table tableHead={th} toggleBtn="Add Diploma" tableTitle="Diplomas List" isOpen={isOpen} setIsOpen={setIsOpen} />
                        )}
                    </div>
                </main>
            </Layout>
        </>
    );
};

export default Diploma;
