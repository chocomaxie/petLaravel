<?php

namespace App\Http\Controllers;
use Inertia\Inertia;
use Illuminate\Http\Request;

class AdoptionController extends Controller
{
    public function index() {
        return Inertia::render('Adoption/Index', []);
    }
}
