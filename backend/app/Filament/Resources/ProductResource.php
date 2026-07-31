<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProductResource\Pages;
use App\Filament\Resources\ProductResource\RelationManagers;
use App\Models\Product;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Support\Str;

class ProductResource extends Resource
{
    protected static ?string $model = Product::class;

    protected static ?string $navigationIcon = 'heroicon-o-shopping-bag';

    protected static ?string $modelLabel = 'Producto';

    protected static ?string $pluralModelLabel = 'Productos';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make('Información Principal')
                    ->schema([
                        Forms\Components\Select::make('category_id')
                            ->relationship('category', 'name')
                            ->label('Categoría')
                            ->required(),

                        Forms\Components\TextInput::make('name')
                            ->label('Nombre del Producto')
                            ->required()
                            ->live(onBlur: true)
                            ->afterStateUpdated(fn (string $operation, $state, Forms\Set $set) => 
                                $operation === 'create' ? $set('slug', Str::slug($state)) : null
                            ),

                        Forms\Components\TextInput::make('slug')
                            ->label('Slug')
                            ->required()
                            ->unique(Product::class, 'slug', ignoreRecord: true),

                        Forms\Components\RichEditor::make('description')
                            ->label('Descripción')
                            ->required()
                            ->columnSpanFull(),
                    ])->columns(3),

                Forms\Components\Section::make('Precios y Atributos')
                    ->schema([
                        Forms\Components\TextInput::make('base_price')
                            ->label('Precio Base en Centavos (ej: 26900 = $269.00)')
                            ->numeric()
                            ->required()
                            ->prefix('¢'),

                        Forms\Components\TextInput::make('material')
                            ->label('Material')
                            ->placeholder('Satín italiano, Lino, Terciopelo...')
                            ->required(),

                        Forms\Components\Select::make('occasion')
                            ->label('Ocasión')
                            ->options([
                                'diario'    => 'Diario',
                                'fiesta'    => 'Fiesta',
                                'ceremonia' => 'Ceremonia',
                            ])
                            ->required(),

                        Forms\Components\Toggle::make('is_new')
                            ->label('¿Marcar como Nuevo?')
                            ->default(false),

                        Forms\Components\Toggle::make('is_active')
                            ->label('¿Producto Activo?')
                            ->default(true),
                    ])->columns(3),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->label('Producto')
                    ->searchable()
                    ->sortable(),

                Tables\Columns\TextColumn::make('category.name')
                    ->label('Categoría')
                    ->sortable(),

                Tables\Columns\TextColumn::make('base_price')
                    ->label('Precio (MXN)')
                    ->formatStateUsing(fn ($state) => '$' . number_format($state / 100, 2) . ' MXN')
                    ->sortable(),

                Tables\Columns\TextColumn::make('material')
                    ->label('Material'),

                Tables\Columns\TextColumn::make('occasion')
                    ->label('Ocasión')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'diario'    => 'info',
                        'fiesta'    => 'success',
                        'ceremonia' => 'warning',
                        default     => 'gray',
                    }),

                Tables\Columns\IconColumn::make('is_new')
                    ->label('Nuevo')
                    ->boolean(),

                Tables\Columns\IconColumn::make('is_active')
                    ->label('Activo')
                    ->boolean(),
            ])
            ->defaultSort('id', 'desc')
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            RelationManagers\VariantsRelationManager::class,
            RelationManagers\ImagesRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index'  => Pages\ListProducts::route('/'),
            'create' => Pages\CreateProduct::route('/create'),
            'edit'   => Pages\EditProduct::route('/{record}/edit'),
        ];
    }
}
