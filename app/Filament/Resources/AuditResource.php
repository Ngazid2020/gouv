<?php

declare(strict_types=1);

namespace App\Filament\Resources;

use App\Filament\Resources\AuditResource\Pages;
use App\Models\AgendaEvent;
use App\Models\Article;
use App\Models\CabinetMember;
use App\Models\Commune;
use App\Models\ContactMessage;
use App\Models\Elu;
use App\Models\Media;
use App\Models\Prefecture;
use App\Models\User;
use App\Settings\GoverneurSettings;
use Filament\Actions\ViewAction;
use Filament\Infolists\Components\TextEntry;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\HtmlString;
use Illuminate\Support\Str;
use OwenIt\Auditing\Models\Audit;

/**
 * Journal d'audit : consultation en lecture seule, réservée au super-administrateur.
 * Aucune création, modification ni suppression possible depuis le back-office.
 */
class AuditResource extends Resource
{
    protected static ?string $model = Audit::class;

    /** Pas de majuscule à chaque mot (convention anglaise) : libellés en français. */
    protected static bool $hasTitleCaseModelLabel = false;

    protected static \BackedEnum|string|null $navigationIcon = 'heroicon-o-shield-check';

    protected static \UnitEnum|string|null $navigationGroup = 'Administration';

    protected static ?int $navigationSort = 2;

    protected static ?string $slug = 'journal-audit';

    protected static ?string $label = "Entrée du journal d'audit";

    protected static ?string $pluralLabel = "Journal d'audit";

    /** @var array<string, string> */
    private const EVENTS = [
        'created' => 'Création',
        'updated' => 'Modification',
        'deleted' => 'Suppression',
        'restored' => 'Restauration',
        'roles_updated' => 'Rôles modifiés',
        'settings_updated' => 'Réglages modifiés',
    ];

    /** @var array<class-string, string> */
    private const TYPES = [
        User::class => 'Utilisateur',
        Article::class => 'Article',
        AgendaEvent::class => 'Agenda',
        CabinetMember::class => 'Membre du cabinet',
        Commune::class => 'Commune',
        Prefecture::class => 'Préfecture',
        Elu::class => 'Élu',
        Media::class => 'Média',
        ContactMessage::class => 'Message de contact',
        GoverneurSettings::class => 'Contenus du Gouverneur',
    ];

    public static function canAccess(): bool
    {
        return (bool) auth()->user()?->hasRole('super-administrateur');
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function canEdit(Model $record): bool
    {
        return false;
    }

    public static function canDelete(Model $record): bool
    {
        return false;
    }

    public static function canDeleteAny(): bool
    {
        return false;
    }

    public static function infolist(Schema $schema): Schema
    {
        return $schema->schema([
            Section::make()->schema([
                TextEntry::make('created_at')->label('Date')->dateTime('d/m/Y H:i:s'),
                TextEntry::make('user.name')->label('Auteur')->default('Système / inconnu'),
                TextEntry::make('event')->label('Action')->badge()
                    ->formatStateUsing(fn (string $state): string => self::eventLabel($state))
                    ->color(fn (string $state): string => self::eventColor($state)),
                TextEntry::make('auditable_type')->label('Élément')
                    ->formatStateUsing(fn (Audit $record): string => self::subjectLabel($record)),
                TextEntry::make('ip_address')->label('Adresse IP')->placeholder('—'),
                TextEntry::make('url')->label('URL')->placeholder('—'),
                TextEntry::make('user_agent')->label('Navigateur')->placeholder('—')->columnSpanFull(),
            ])->columns(2),

            Section::make('Changements')->schema([
                TextEntry::make('changes')
                    ->hiddenLabel()
                    ->state(fn (Audit $record): HtmlString => self::changesTable($record))
                    ->html()
                    ->columnSpanFull(),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('created_at')
                    ->label('Date')
                    ->dateTime('d/m/Y H:i')
                    ->sortable(),

                Tables\Columns\TextColumn::make('user.name')
                    ->label('Auteur')
                    ->default('Système / inconnu'),

                Tables\Columns\TextColumn::make('event')
                    ->label('Action')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => self::eventLabel($state))
                    ->color(fn (string $state): string => self::eventColor($state)),

                Tables\Columns\TextColumn::make('auditable_type')
                    ->label('Élément')
                    ->formatStateUsing(fn (Audit $record): string => self::subjectLabel($record)),

                Tables\Columns\TextColumn::make('ip_address')
                    ->label('Adresse IP')
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                Tables\Filters\SelectFilter::make('event')
                    ->label('Action')
                    ->options(self::EVENTS),

                Tables\Filters\SelectFilter::make('auditable_type')
                    ->label('Élément')
                    ->options(self::TYPES),

                Tables\Filters\SelectFilter::make('user_id')
                    ->label('Auteur')
                    ->options(fn () => User::orderBy('name')->pluck('name', 'id')),
            ])
            ->recordActions([
                ViewAction::make(),
            ])
            ->toolbarActions([]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListAudits::route('/'),
        ];
    }

    public static function eventLabel(string $event): string
    {
        return self::EVENTS[$event] ?? $event;
    }

    private static function eventColor(string $event): string
    {
        return match ($event) {
            'created' => 'success',
            'deleted' => 'danger',
            'roles_updated' => 'warning',
            default => 'info',
        };
    }

    public static function subjectLabel(Audit $audit): string
    {
        $type = self::TYPES[$audit->auditable_type] ?? class_basename($audit->auditable_type);

        return (int) $audit->auditable_id === 0 ? $type : "{$type} #{$audit->auditable_id}";
    }

    /**
     * Tableau champ / avant / après. Toutes les valeurs sont échappées : elles
     * proviennent de contenus saisis (et peuvent contenir du HTML).
     */
    public static function changesTable(Audit $audit): HtmlString
    {
        $old = (array) ($audit->old_values ?? []);
        $new = (array) ($audit->new_values ?? []);
        $fields = array_unique([...array_keys($old), ...array_keys($new)]);

        if ($fields === []) {
            return new HtmlString('<p>Aucun détail enregistré.</p>');
        }

        $rows = '';
        foreach ($fields as $field) {
            $rows .= '<tr>'
                .'<td style="padding:.4rem .6rem;font-weight:600;vertical-align:top">'.e((string) $field).'</td>'
                .'<td style="padding:.4rem .6rem;vertical-align:top;word-break:break-word">'.e(self::formatValue($old[$field] ?? null)).'</td>'
                .'<td style="padding:.4rem .6rem;vertical-align:top;word-break:break-word">'.e(self::formatValue($new[$field] ?? null)).'</td>'
                .'</tr>';
        }

        return new HtmlString(
            '<table style="width:100%;border-collapse:collapse;font-size:.875rem;text-align:left">'
            .'<thead><tr>'
            .'<th style="padding:.4rem .6rem">Champ</th>'
            .'<th style="padding:.4rem .6rem">Avant</th>'
            .'<th style="padding:.4rem .6rem">Après</th>'
            .'</tr></thead><tbody>'.$rows.'</tbody></table>'
        );
    }

    private static function formatValue(mixed $value): string
    {
        if ($value === null || $value === '' || $value === []) {
            return '—';
        }

        if (is_bool($value)) {
            return $value ? 'oui' : 'non';
        }

        if (is_array($value)) {
            $value = array_is_list($value) && array_filter($value, 'is_scalar') === $value
                ? implode(', ', $value)
                : json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        }

        return Str::limit((string) $value, 400);
    }
}
