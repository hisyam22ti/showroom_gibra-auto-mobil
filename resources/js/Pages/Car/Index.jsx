import Pagination from "@/Components/Pagination";
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from "@inertiajs/react";
import SelectInput from "@/Components/SelectInput";
import TextInput from "@/Components/TextInput";
import TableHeading from "@/Components/TableHeading";

export default function Index({ auth, cars, queryParams = null, success }) {
    queryParams = queryParams || {}
    const serachFieldChanged = (name, value) => {
        if (value) {
            queryParams[name] = value
        } else {
            delete queryParams[name]
        }
        router.get(route('car.index'), queryParams)
    };

    const onKeyPress = (name, e) => {
        if (e.key !== 'enter') return;
        serachFieldChanged(name, e.target.value);
    };

    const sortChanged = (name) => {
        if (name === queryParams.sort_field) {
            if (queryParams.sort_direction === 'asc') {
                queryParams.sort_direction = 'desc';
            } else {
                queryParams.sort_direction = 'asc';
            }
        } else {
            queryParams.sort_field = name;
            queryParams.sort_direction = 'asc';
        }
        router.get(route('car.index'), queryParams);
    };

    const deleteCar = (car) => {
        if (!window.confirm("Are you sure you want to delete the car")){
            return;
        }
        router.delete(route("car.destroy", car.id));
    }

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800
                    dark:text-gray-200 leading-tight">
                        Cars
                    </h2>
                    <Link
                        href={route("car.create")}
                        className="bg-emerald-500 py-1 px-3 text-white rounded shadow transition-all hover:bg-emerald-600">
                        Add New
                    </Link>
                </div>
            }
        >
            <Head title="Car" />

            <div className="py-12">
                <div className="max-w-7x1 mx-auto sm:px-6 lg:px-8">
                    {success && (
                        <div className="bg-emerald-500 py-2 px-4 text-white rounded mb-4" >
                            {success}
                        </div>
                    )}
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 
                        dark:text-gray-100">

                            <table className="w-full text-sm text-left rtl:text-right
                            text-gray-500 dark:text-gray-400">
                                <thead className="text-xs text-gray-700 uppercase
                                bg-gray-50 dark:bg-gray-700 dark:text-gray-400
                                border-b-2 border-gray-500">
                                    <tr className="text-nowrap">
                                        <TableHeading
                                            name="id"
                                            sort_field={queryParams.sort_field}
                                            sort_direction={queryParams.sort_direction}
                                            sortChanged={sortChanged}
                                        >
                                            ID
                                        </TableHeading>
                                        <TableHeading
                                            name="jenis"
                                            sort_field={queryParams.sort_field}
                                            sort_direction={queryParams.sort_direction}
                                            sortChanged={sortChanged}
                                        >
                                            JENIS
                                        </TableHeading>
                                        <TableHeading
                                            name="merk"
                                            sort_field={queryParams.sort_field}
                                            sort_direction={queryParams.sort_direction}
                                            sortChanged={sortChanged}
                                        >
                                            MERK
                                        </TableHeading>
                                        <th className="px-3 py-2">Foto</th>
                                        <TableHeading
                                            name="tahun_produksi"
                                            sort_field={queryParams.sort_field}
                                            sort_direction={queryParams.sort_direction}
                                            sortChanged={sortChanged}
                                        >
                                            TAHUN PRODUKSI
                                        </TableHeading>
                                        <TableHeading
                                            name="kondisi"
                                            sort_field={queryParams.sort_field}
                                            sort_direction={queryParams.sort_direction}
                                            sortChanged={sortChanged}
                                        >
                                            KONDISI
                                        </TableHeading>
                                        <TableHeading
                                            name="kilometer_rendah"
                                            sort_field={queryParams.sort_field}
                                            sort_direction={queryParams.sort_direction}
                                            sortChanged={sortChanged}
                                        >
                                            KILOMETER RENDAH
                                        </TableHeading>
                                        <TableHeading
                                            name="harga"
                                            sort_field={queryParams.sort_field}
                                            sort_direction={queryParams.sort_direction}
                                            sortChanged={sortChanged}
                                        >
                                            HARGA
                                        </TableHeading>
                                        <TableHeading
                                            name="metode_pembayaran"
                                            sort_field={queryParams.sort_field}
                                            sort_direction={queryParams.sort_direction}
                                            sortChanged={sortChanged}
                                        >
                                            METODE PEMBAYARAN
                                        </TableHeading>
                                        <th className="px-3 py-2">ACTION</th>
                                    </tr>
                                </thead>
                                <thead className="text-xs text-gray-700 uppercase
                                    bg-gray-50 dark:bg-gray-700 dark:text-gray-400
                                    border-b-2 border-gray-500">
                                        <tr className="text-nowrap">
                                            <th className="px-3 py-3"></th>
                                            <th className="px-3 py-3">
                                                <SelectInput
                                                    className="w-full"
                                                    defaultValue={queryParams.jenis}
                                                    onChange={e =>
                                                        serachFieldChanged('jenis', e.target.value)
                                                    }
                                                >
                                                    <option value="">Select Jenis</option>
                                                    <option value="sedan">Sedan</option>
                                                    <option value="suv">SUV</option>
                                                    <option value="mpv">MPV</option>
                                                    <option value="hatchback">Hatchback</option>
                                                </SelectInput>
                                            </th>
                                            <th className="px-3 py-3">
                                                <TextInput
                                                    className="w-full"
                                                    defaultValue={queryParams.merk}
                                                    placeholder="Merk"
                                                    onBlur={e =>
                                                        serachFieldChanged('merk', e.target.value)
                                                    }
                                                    onKeyPress={e => onKeyPress('merk', e)}
                                                />
                                            </th>
                                            <th className="px-3 py-3"></th>
                                            <th className="px-3 py-3">
                                                <TextInput
                                                    className="w-full"
                                                    defaultValue={queryParams.tahun_produksi}
                                                    placeholder="Tahun Produksi"
                                                    onBlur={e =>
                                                        serachFieldChanged('tahun_produksi', e.target.value)
                                                    }
                                                    onKeyPress={e => onKeyPress('tahun_produksi', e)}
                                                />
                                            </th>
                                            <th className="px-3 py-3">
                                                <TextInput
                                                    className="w-full"
                                                    defaultValue={queryParams.kondisi}
                                                    placeholder="Kondisi"
                                                    onBlur={e =>
                                                        serachFieldChanged('kondisi', e.target.value)
                                                    }
                                                    onKeyPress={e => onKeyPress('kondisi', e)}
                                                />
                                            </th>
                                            <th className="px-3 py-3">
                                                <TextInput
                                                    className="w-full"
                                                    defaultValue={queryParams.kilometer_rendah}
                                                    placeholder="Kilometer Rendah"
                                                    onBlur={e =>
                                                        serachFieldChanged('kilometer_rendah', e.target.value)
                                                    }
                                                    onKeyPress={e => onKeyPress('kilometer_rendah', e)}
                                                />
                                            </th>
                                            <th className="px-3 py-3">
                                                <TextInput
                                                    className="w-full"
                                                    defaultValue={queryParams.harga}
                                                    placeholder="Harga"
                                                    onBlur={e =>
                                                        serachFieldChanged('harga', e.target.value)
                                                    }
                                                    onKeyPress={e => onKeyPress('harga', e)}
                                                />
                                            </th>
                                            <th className="px-3 py-3">
                                                <SelectInput
                                                    className="w-full"
                                                    defaultValue={queryParams.metode_pembayaran}
                                                    onChange={e =>
                                                        serachFieldChanged('metode_pembayaran', e.target.value)
                                                    }
                                                >
                                                    <option value="">Select Metode Pembayaran</option>
                                                    <option value="cash">Cash</option>
                                                    <option value="kredit">Kredit</option>
                                                    <option value="cash/kredit">Cash/Kredit</option>
                                                </SelectInput>
                                            </th>
                                            <th className="px-3 py-3"></th>
                                        </tr>
                                    </thead>
                                <tbody>
                                    {cars.data.map((car) => (
                                        <tr key={car.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                            <td className="px-3 py-2 text-nowrap hover:underline">
                                                    <Link href={route('car.show', car.id)}>
                                                    {car.id}
                                                    </Link>
                                                </td>
                                            <td className="px-3 py-2">{car.jenis}</td>
                                            <td className="px-3 py-2">{car.merk}</td>
                                            <td className="px-3 py-2">
                                                <img src={car.foto} style={{ width: 60 }} />
                                            </td>
                                            <td className="px-3 py-2">{car.tahun_produksi}</td>
                                            <td className="px-3 py-2">{car.kondisi}</td>
                                            <td className="px-3 py-2">{car.kilometer_rendah}</td>
                                            <td className="px-3 py-2">{car.harga}</td>
                                            <td className="px-3 py-2">{car.metode_pembayaran}</td>
                                            <td className="px-3 py-2"><Link href={route('car.edit', car.id)}
                                                className="font-medium text-blue-600 
                                            dark:text-blue-500 hover:underline mx-1">
                                                Edit
                                            </Link>
                                            <button
                                                onClick={ (e) => deleteCar(car)}
                                                className="font-medium text-blue-600 dark:text-red-500 hover:underline mx-1">
                                                    Delete
                                            </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <Pagination links={cars.meta.links} />
                    </div>
                </div>
            </div>
            
            
        </AuthenticatedLayout>
    );
}
