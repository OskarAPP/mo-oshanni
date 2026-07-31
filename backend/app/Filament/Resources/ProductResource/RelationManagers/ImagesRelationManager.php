<?php

namespace App\Filament\Resources\ProductResource\RelationManagers;

use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;

class ImagesRelationManager extends RelationManager
{
    protected static string $relationship = 'images';

    protected static ?string $title = 'Galería de Imágenes';

    public function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('path')
                    ->label('URL de la Imagen')
                    ->placeholder('https://images.unsplash.com/...')
                    ->required()
                    ->columnSpanFull(),

                Forms\Components\TextInput::make('alt')
                    ->label('Texto Alt'),

                Forms\Components\TextInput::make('sort_order')
                    ->label('Orden de Despliegue')
                    ->numeric()
                    ->default(1),

                Forms\Components\Toggle::make('is_primary')
                    ->label('¿Imagen Principal?')
                    ->default(false),
            ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('path')
            ->columns([
                Tables\Columns\ImageColumn::make('path')
                    ->label('Vista previa'),

                Tables\Columns\TextColumn::make('alt')
                    ->label('Alt'),

                Tables\Columns\TextColumn::make('sort_order')
                    ->label('Orden')
                    ->sortable(),

                Tables\Columns\IconColumn::make('is_primary')
                    ->label('Principal')
                    ->boolean(),
            ])
            ->defaultSort('sort_order', 'asc')
            ->headerActions([
                Tables\Actions\CreateAction::make(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }
}
