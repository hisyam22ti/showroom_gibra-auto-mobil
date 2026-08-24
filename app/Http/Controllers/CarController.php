<?php

namespace App\Http\Controllers;

use App\Models\Car;
use App\Http\Requests\StoreCarRequest;
use App\Http\Requests\UpdateCarRequest;
use App\Http\Resources\CarResource;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class CarController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $query = Car::query();

        $sortField = request("sort_field", 'created_at');
        $sortDirection = request("sort_direction", "desc");

        if(request("jenis")){
            $query->where("jenis", "like", "%". request("jenis") .  "%");
        }

        if(request("merk")){
            $query->where("merk", "like", "%". request("merk") .  "%");
        }
        
        if(request("tahun_produksi")){
            $query->where("tahun_produksi", "like", "%". request("tahun_produksi") .  "%");
        }
        
        if(request("kondisi")){
            $query->where("kondisi", "like", "%". request("kondisi") .  "%");
        }
        
        if(request("kilometer_rendah")){
            $query->where("kilometer_rendah", "like", "%". request("kilometer_rendah") .  "%");
        }
        
        if(request("harga")){
            $query->where("harga", "like", "%". request("harga") .  "%");
        }
        
        if(request("metode_pembayaran")){
            $query->where("metode_pembayaran", "like", "%". request("metode_pembayaran") .  "%");
        }
        
        $cars = $query->orderBy($sortField, $sortDirection)->paginate(10);
        return inertia("Car/Index", [
            "cars" => CarResource::collection($cars),
            'queryParams' => request()->query() ?: null,
            'success' => session('success'),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return inertia("Car/Create");
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCarRequest $request)
    {
        $data = $request->validated();
        $foto = $data['foto'] ?? null;
        if ($foto){
            $data['foto'] = $foto->store('car/'.Str::random(), 'public');
        }
        Car::create($data);

        return to_route('car.index')->with('success', 'Car was created');
    }

    /**
     * Display the specified resource.
     */
    public function show(Car $car)
    {
        return inertia('Car/Show', [
            'car' => new CarResource($car),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Car $car)
    {
        return inertia('Car/Edit', [
            'car' => new CarResource($car),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCarRequest $request, Car $car)
    {
        $data = $request->validated();
        $id = $car->id;
        $foto = $data['foto'] ?? null;
        if ($foto){
            if ($car->foto){
                Storage::disk('public')->delete($car->foto);
            }
            $data['foto'] = $foto->store('car/'.Str::random(), 'public');
        } else {
            // Jangan atur kolom foto jika tidak ada foto baru
            unset($data['foto']);
        }
    
        $car->update($data);

        return to_route('car.index')->with('success', "Car \"$id\" was updated");
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Car $car)
    {
        $id = $car->id;
        $car->delete();
        if ($car->foto){
            Storage::disk('public')->delete($car->foto);
        }

        return to_route('car.index')->with('success', "Car \"$id\" was deleted");
    }
}
