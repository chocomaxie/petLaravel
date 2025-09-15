<?php

use App\Http\Controllers\ShelterController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdoptionController;
use App\Http\Controllers\ProfileController;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/about', function() {
    return Inertia::render('public/about');
})->name('about');

Route::get('/adoption', [AdoptionController::class, 'index'])->name('adoption.index');
Route::get('/shelter', [ShelterController::class, 'index'])->name('shelter.index');


Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    Route::get('/profile', [ProfileController::class, 'index'])->name('profile.index');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
