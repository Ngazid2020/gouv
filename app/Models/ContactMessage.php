<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use OwenIt\Auditing\Auditable;
use OwenIt\Auditing\Contracts\Auditable as AuditableContract;

class ContactMessage extends Model implements AuditableContract
{
    use Auditable;

    /**
     * Les messages sont créés par des visiteurs anonymes : on ne trace que le
     * traitement côté back-office (changement de statut, réaffectation,
     * suppression). Le contenu et les coordonnées de l'expéditeur ne sont pas
     * recopiés dans le journal (minimisation des données personnelles).
     *
     * @var list<string>
     */
    protected $auditEvents = [
        'updated',
        'deleted',
    ];

    /** @var list<string> */
    protected $auditInclude = [
        'statut',
        'cabinet_member_id',
    ];

    protected $fillable = [
        'cabinet_member_id', 'nom', 'email', 'objet', 'message', 'statut',
    ];

    public function cabinetMember(): BelongsTo
    {
        return $this->belongsTo(CabinetMember::class);
    }
}
