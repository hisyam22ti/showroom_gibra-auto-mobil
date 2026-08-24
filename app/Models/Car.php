<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Car extends Model
{
    use HasFactory;

    protected $fillable = ['jenis', 'merk', 'foto', 'tahun_produksi', 'kondisi', 'kilometer_rendah', 'harga', 'metode_pembayaran'];
    
}
