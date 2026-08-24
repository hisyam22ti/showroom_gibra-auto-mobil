<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class CarResource extends JsonResource
{
    public static $wrap = false;
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return[
            'id' => $this->id,
            'jenis' => $this->jenis,
            'merk' => $this->merk,
            'foto' => $this->foto ?
                Storage::url($this->foto) : '',
            'tahun_produksi' => $this->tahun_produksi,
            'kondisi' => $this->kondisi,
            'kilometer_rendah' => $this->kilometer_rendah,
            'harga' => $this->harga,
            'metode_pembayaran' => $this->metode_pembayaran,
            'created_at' => ($this->created_at)->format('Y-m-d'),
            'updated_at' => ($this->updated_at)->format('Y-m-d'),
        ];
    }
}
