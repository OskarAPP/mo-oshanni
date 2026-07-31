<?php

namespace App\Filament\Resources\ProductResource\RelationManagers;

use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;

class VariantsRelationManager extends RelationManager
{
    protected static string $relationship = 'variants';

    protected static ?string $title = 'Variantes de Color y Talla';

    public function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('sku')
                    ->label('SKU Único')
                    ->required(),

                Forms\Components\TextInput::make('color')
                    ->label('Color')
                    ->required(),

                Forms\Components\Select::make('size')
                    ->label('Tamaño')
                    ->options([
                        'mini'    => 'Mini',
                        'mediano' => 'Mediano',
                        'grande'  => 'Grande',
                    ])
                    ->required(),

                Forms\Components\TextInput::make('price_override')
                    ->label('Precio especial en centavos (Opcional)')
                    ->numeric(),

                Forms\Components\TextInput::make('stock')
                    ->label('Stock disponible')
                    ->numeric()
                    ->default(50)
                    ->required(),

                Forms\Components\Toggle::make('is_active')
                    ->label('Variante Activa')
                    ->default(true),
            ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('sku')
            ->columns([
                Tables\Columns\TextColumn::make('sku')->label('SKU'),
                Tables\Columns\TextColumn::make('color')->label('Color'),
                Tables\Columns\TextColumn::make('size')->label('Tamaño'),
                Tables\Columns\TextColumn::make('stock')->label('Stock'),
                Tables\Columns\IconColumn::make('is_active')->label('Activo')->boolean(),
            ])
            ->headerActions([
                Tables\Actions\CreateAction::make(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }
}
