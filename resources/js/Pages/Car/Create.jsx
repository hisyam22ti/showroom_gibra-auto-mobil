import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import SelectInput from "@/Components/SelectInput";
import TextInput from "@/Components/TextInput";
import TextAreaInput from "@/Components/TextAreaInput";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";
export default function Create ({auth}) {
    const { csrf_token } = usePage().props;

    const {data, setData, post, errors, reset} = useForm ({
        jenis: '',
        merk: '',
        foto: '',
        tahun_produksi: '',
        kondisi: '',
        kilometer_rendah: '',
        harga: '',
        metode_pembayaran: '',
        _token: csrf_token
    })

    const onSubmit = (e) => {
        e.preventDefault();

        post(route('car.store'))
    }
    return (
        <AuthenticatedLayout 
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 
                    dark:text-gray-200 leading-tight">
                        Create New Car
                    </h2>

                </div>
            }
        >
            <Head title="Car" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-black dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <form onSubmit={onSubmit} className="p-4 sm:p-8 bg-white dark:bg-gray-800 shadow sm:rounded-lg">
                            <div>
                                <InputLabel htmlFor="car_foto" value="Car Image" />
                                <TextInput
                                    id="car_foto"
                                    type="file"
                                    name="foto"
                                    className="mt-1 block w-full"
                                    onChange={e => setData('foto', e.target.files[0])}
                                />
                                <InputError message={errors.foto} className="mt-2" />
                            </div>
                            <div className="mt-4">
                                <InputLabel htmlFor ="car_jenis" value="Car Jenis"/>
                                <SelectInput
                                    id="car_jenis"
                                    name="jenis"
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData("jenis", e.target.value)}
                                >
                                    <option value="">Select Jenis</option>
                                    <option value="sedan">Sedan</option>
                                    <option value="suv">SUV</option>
                                    <option value="mpv">MPV</option>
                                    <option value="hatchback">Hatchback</option>
                                </SelectInput>
                                <InputError message={errors.jenis} className="mt-2"/>
                            </div>
                            <div className="mt-4">
                                <InputLabel htmlFor ="car_merk" value="Car Merk"/>
                                <TextInput
                                    id="car_merk"
                                    type="text"
                                    name="merk"
                                    value={data.merk}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData("merk", e.target.value)}
                                />
                                <InputError message={errors.merk} className="mt-2"/>
                            </div>
                            <div className="mt-4">
                                <InputLabel htmlFor ="car_tahun_produksi" value="Car Tahun Produksi"/>
                                <TextInput
                                    id="car_tahun_produksi"
                                    type="text"
                                    name="tahun_produksi"
                                    value={data.tahun_produksi}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData("tahun_produksi", e.target.value)}
                                />
                                <InputError message={errors.tahun_produksi} className="mt-2"/>
                            </div>
                            <div className="mt-4">
                                <InputLabel htmlFor ="car_kondisi" value="Car Kondisi"/>
                                <TextInput
                                    id="car_kondisi"
                                    type="text"
                                    name="kondisi"
                                    value={data.kondisi}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData("kondisi", e.target.value)}
                                />
                                <InputError message={errors.kondisi} className="mt-2"/>
                            </div>
                            <div className="mt-4">
                                <InputLabel htmlFor ="car_kilometer_rendah" value="Car Kilometer Rendah"/>
                                <TextInput
                                    id="car_kilometer_rendah"
                                    type="text"
                                    name="kilometer_rendah"
                                    value={data.kilometer_rendah}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData("kilometer_rendah", e.target.value)}
                                />
                                <InputError message={errors.kilometer_rendah} className="mt-2"/>
                            </div>
                            <div className="mt-4">
                                <InputLabel htmlFor ="car_harga" value="Car Harga"/>
                                <TextInput
                                    id="car_harga"
                                    type="text"
                                    name="harga"
                                    value={data.harga}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData("harga", e.target.value)}
                                />
                                <InputError message={errors.harga} className="mt-2"/>
                            </div>
                            <div className="mt-4">
                                <InputLabel htmlFor ="car_metode_pembayaran" value="Car Metode Pembayaran"/>
                                <SelectInput
                                    id="car_metode_pembayaran"
                                    name="metode_pembayaran"
                                    className="mt-1 block w-full"
                                    onChange={(e) => setData("metode_pembayaran", e.target.value)}
                                >
                                    <option value="">Select Metode Pembayaran</option>
                                    <option value="cash">Cash</option>
                                    <option value="kredit">Kredit</option>
                                    <option value="cash/kredit">Cash/Kredit</option>
                                </SelectInput>
                                <InputError message={errors.metode_pembayaran} className="mt-2"/>
                            </div>
                            <div className="mt-4 text-right">
                                <Link href={route('car.index')} className="bg-gray-100 py-1 px-3 text-gray-800 rounded shadow transition-all hover:bg-emerald-600">
                                    Cancel
                                </Link>
                                <button className="bg-emerald-500 py-1 px-3 text-black rounded shadow transition-all hover:bg-emerald-600">
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>           
        </AuthenticatedLayout>
    )
}