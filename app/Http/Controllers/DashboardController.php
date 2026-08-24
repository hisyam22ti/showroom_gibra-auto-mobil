<?php

namespace App\Http\Controllers;

use App\Models\Car;
use App\Http\Resources\CarResource;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $cars = Car::all();
        return Inertia::render('Dashboard', [
            "cars" => CarResource::collection($cars),
        ]);
    }
    
    public function index2()
    {
        $cars = Car::all();
        return Inertia::render('Dashboard2', [
            "cars" => CarResource::collection($cars),
        ]);
    }

}