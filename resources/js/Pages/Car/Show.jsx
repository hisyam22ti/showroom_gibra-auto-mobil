import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";

export default function Show({ auth, car }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
                    {`Car "${car.id}"`}
                </h2>
            }
        >
            <Head title={`Car "${car.id}"`}></Head>
            <div className="py-12">
                <div className="max-wp7xl mx-auto">
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="grid gap-1 grid-cols-2 mt-2">
                                <div>
                                    <div>
                                        <img src={car.foto} alt="" className="w-64 h-full object-contain" />
                                    </div>
                                </div>
                                <div>
                                    <div>
                                        <label className="font-bold text-lg">Car ID</label>
                                        <p className="mt-1">{car.id}</p>
                                    </div>
                                    <div className="mt-4">
                                        <label className="font-bold text-lg">Car Merk</label>
                                        <p className="mt-1">{car.merk}</p>
                                    </div>
                                    <div className="mt-4">
                                        <label className="font-bold text-lg">Car Tahun Produksi</label>
                                        <p className="mt-1">{car.tahun_produksi}</p>
                                    </div>
                                    <div>
                                        <label className="font-bold text-lg">Kondisi</label>
                                        <p className="mt-1">{car.kondisi}</p>
                                    </div>
                                    <div className="mt-4">
                                        <label className="font-bold text-lg">Kilometer Rendah</label>
                                        <p className="mt-1">{car.kilometer_rendah}</p>
                                    </div>
                                    <div className="mt-4">
                                        <label className="font-bold text-lg">Harga</label>
                                        <p className="mt-1">{car.harga}</p>
                                    </div>
                                    <div className="mt-4">
                                        <label className="font-bold text-lg">Metode Pembayaran</label>
                                        <p className="mt-1">{car.metode_pembayaran}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    )
}