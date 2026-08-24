<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCarRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            "jenis" => ['required'],
            "merk" => ['required'],
            "foto" => ['nullable', 'image'],
            "tahun_produksi" => ['required', 'integer'],
            "kondisi" => ['required'],
            "kilometer_rendah" => ['required', 'integer'],
            "harga" => ['required', 'integer'],
            "metode_pembayaran" => ['required', Rule::in([
                'cash', 'kredit', 'cash/kredit'
            ])],
        ];
    }
}
